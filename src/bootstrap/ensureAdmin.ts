import type { Payload } from 'payload'

/**
 * Cria o admin a partir de ADMIN_EMAIL / ADMIN_PASSWORD (+ ADMIN_NAME opcional) se esse e-mail
 * ainda não existir. Se já existir, não toca em nada (senha trocada no painel é preservada).
 * Sem as variáveis, não faz nada.
 */
export async function ensureAdmin(payload: Payload) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password) return

  if (password.length < 12) {
    payload.logger.error('ADMIN_PASSWORD precisa ter ao menos 12 caracteres; admin não criado.')
    return
  }

  const found = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) return

  await payload.create({
    collection: 'users',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: { email, password, name: process.env.ADMIN_NAME?.trim() || 'Admin', role: 'admin' } as any,
  })
  payload.logger.info(`Admin criado a partir do ambiente: ${email}`)
}
