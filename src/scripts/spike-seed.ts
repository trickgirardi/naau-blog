/**
 * Seed do spike: `pnpm payload run src/scripts/spike-seed.ts`
 * Cria 3 usuários (admin, revisor/cliente, agente de IA com API key). Não cria posts.
 */
import { getPayload } from 'payload'

import config from '@payload-config'

const AGENT_API_KEY = 'spike-agent-api-key-0123456789abcdef'

async function run() {
  const payload = await getPayload({ config })

  const ensureUser = async (email: string, data: Record<string, unknown>) => {
    const found = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
    if (found.docs[0]) return found.docs[0]
    return payload.create({
      collection: 'users',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: { email, password: 'password123', ...data } as any,
    })
  }

  await ensureUser('admin@athanor.test', { name: 'Admin', role: 'admin' })
  await ensureUser('cliente@athanor.test', { name: 'Cliente', role: 'reviewer' })
  await ensureUser('agente@athanor.test', {
    name: 'Agente de IA',
    role: 'agent',
    enableAPIKey: true,
    apiKey: AGENT_API_KEY,
  })

  payload.logger.info('Spike seed concluído')
  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error(e)
  process.exit(1)
}
