import { APIError, type CollectionBeforeChangeHook } from 'payload'

/**
 * Proteção contra spam do formulário de contato, sem serviço externo (sem captcha, sem cookies):
 *  1. honeypot: campo `_hp` escondido que humanos não preenchem;
 *  2. tempo mínimo: `_elapsed` (ms entre abrir e enviar) < MIN_MS indica robô;
 *  3. limite por IP: máx. MAX_PER_HOUR envios por hora (memória do processo: serve a uma instância);
 *  4. tamanho máximo dos campos.
 * Só vale para a API REST (formulário do site); scripts e Local API passam direto.
 * Quem posta direto na API sem `_hp`/`_elapsed` é recusado.
 */
const MIN_MS = 2500
const MAX_PER_HOUR = 5
const MAX_LEN = 5000
const HOUR = 60 * 60 * 1000

const hits = new Map<string, number[]>()

const refuse = () => new APIError('Não foi possível enviar a mensagem. Tente novamente.', 400, undefined, true)

const clientIp = (headers: Headers): string =>
  headers.get('cf-connecting-ip') ||
  headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
  headers.get('x-real-ip') ||
  'desconhecido'

export const formAntiSpam: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation !== 'create' || req.payloadAPI !== 'REST') return data

  const entries: { field: string; value?: unknown }[] = Array.isArray(data?.submissionData)
    ? data.submissionData
    : []
  const take = (name: string) => entries.find((e) => e.field === name)?.value

  const honeypot = take('_hp')
  const elapsed = Number(take('_elapsed'))

  // `_hp` precisa existir (vazio) e `_elapsed` precisa ser um tempo plausível
  if (honeypot !== '' || !Number.isFinite(elapsed) || elapsed < MIN_MS) throw refuse()

  const clean = entries.filter((e) => e.field !== '_hp' && e.field !== '_elapsed')
  if (clean.some((e) => typeof e.value !== 'string' || e.value.length > MAX_LEN)) throw refuse()

  const ip = clientIp(req.headers)
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < HOUR)
  if (recent.length >= MAX_PER_HOUR) {
    throw new APIError('Muitos envios. Tente de novo mais tarde.', 429, undefined, true)
  }
  recent.push(now)
  hits.set(ip, recent)
  // evita crescimento sem limite
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > HOUR) hits.delete(k)

  return { ...data, submissionData: clean }
}
