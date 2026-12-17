/**
 * Cria (ou promove) o administrador. Uso:
 *   ADMIN_EMAIL=voce@exemplo.com ADMIN_PASSWORD='...' pnpm create-admin
 * ADMIN_NAME é opcional. Roda no servidor/CI com acesso ao banco; a senha não fica gravada em arquivo.
 * Substitui o antigo hook "primeiro usuário vira admin" (inseguro num deploy público).
 */
import { getPayload } from 'payload'

import config from '@payload-config'

async function run() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  const name = process.env.ADMIN_NAME?.trim() || 'Admin'

  if (!email || !password) {
    console.error('Defina ADMIN_EMAIL e ADMIN_PASSWORD.')
    process.exit(1)
  }
  if (password.length < 12) {
    console.error('ADMIN_PASSWORD precisa ter ao menos 12 caracteres.')
    process.exit(1)
  }

  const payload = await getPayload({ config })

  const found = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })

  if (found.docs[0]) {
    await payload.update({
      collection: 'users',
      id: found.docs[0].id,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: { role: 'admin', password } as any,
    })
    payload.logger.info(`Usuário existente promovido a admin: ${email}`)
  } else {
    await payload.create({
      collection: 'users',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: { email, password, name, role: 'admin' } as any,
    })
    payload.logger.info(`Admin criado: ${email}`)
  }

}

// `payload run` encerra quando o módulo termina de carregar: é preciso aguardar aqui.
try {
  await run()
  process.exit(0)
} catch (e) {
  console.error(e)
  process.exit(1)
}
