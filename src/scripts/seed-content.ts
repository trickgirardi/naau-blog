/**
 * Seed de conteúdo manual: `pnpm seed:content` (usado no CI antes do build).
 * Em produção o app também roda isto sozinho ao iniciar (ver src/bootstrap/onInit.ts).
 * Idempotente. Não cria usuários (admin: ADMIN_EMAIL/ADMIN_PASSWORD no ambiente ou `pnpm create-admin`).
 */
import { getPayload } from 'payload'

import config from '@payload-config'
import { seedContent } from '../bootstrap/seedContent'

try {
  await seedContent(await getPayload({ config }))
  process.exit(0)
} catch (e) {
  console.error(e)
  process.exit(1)
}
