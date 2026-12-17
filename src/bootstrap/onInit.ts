import type { Payload } from 'payload'

import { ensureAdmin } from './ensureAdmin'
import { seedContent } from './seedContent'

/**
 * Preparação na inicialização do app, só em produção em execução (não no `next build`, que
 * inicializa o Payload em vários workers ao mesmo tempo). As migrations já rodaram (connect).
 * Falha aqui não derruba o site: o erro vai para o log.
 */
export async function onInit(payload: Payload) {
  if (process.env.NODE_ENV !== 'production') return
  if (process.env.NEXT_PHASE === 'phase-production-build') return

  try {
    await ensureAdmin(payload)
    await seedContent(payload)
  } catch (err) {
    payload.logger.error({ err }, 'Falha na preparação inicial (admin/conteúdo)')
  }
}
