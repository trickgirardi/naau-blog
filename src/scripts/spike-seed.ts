/**
 * Seed do spike: `pnpm payload run src/scripts/spike-seed.ts`
 * Cria 3 usuários (admin, revisor/cliente, agente de IA com API key) e 3 posts humanos publicados.
 */
import { getPayload } from 'payload'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'

import config from '@payload-config'

const AGENT_API_KEY = 'spike-agent-api-key-0123456789abcdef'

const para = (t: string, n = 3) => Array(n).fill(t).join('\n\n')

const posts = [
  {
    title: 'Por que bloquear no DNS é só o primeiro passo',
    md: `## O que o DNS filtrado resolve\n\n${para('Um resolvedor com filtro corta a maior parte do ruído sem custo de atrito no dia a dia: o site simplesmente não resolve. Não exige app novo, serve para todos os dispositivos da rede e é fácil de desfazer — o que, num projeto de controle digital, é ao mesmo tempo virtude e fraqueza.')}\n\n## Onde ele falha\n\n${para('Quem quer contornar troca o resolvedor, usa DNS sobre HTTPS no navegador ou liga uma VPN. Por isso o DNS funciona como primeira camada, não como muro.')}\n\n- Resolver na rede\n- Resolver no dispositivo\n- Política no roteador\n\n## Próximo passo\n\n${para('Combine o filtro com remoção de apps e com regras no próprio sistema.')}`,
  },
  {
    title: 'Atrito mínimo no uso, máximo no desbloqueio',
    md: `## O princípio\n\n${para('O desenho certo é o inverso do que os apps de vício fazem: o que você quer fazer deve ser fácil; o que você quer evitar deve exigir esforço deliberado.')}\n\n## Exemplos práticos\n\n${para('Navegador único e sem extensões de terceiros, loja de apps curada, configurações sem a opção de trocar o DNS. Cada decisão tira uma saída fácil.')}\n\n1. Reduza as portas de entrada\n2. Aumente o custo de abrir uma\n3. Mantenha o resto sem fricção`,
  },
  {
    title: 'Guia rápido: limpar o Android sem perder o telefone',
    md: `## Comece pelo leve\n\n${para('Remova os aplicativos que mais puxam atenção, desative notificações e use DNS filtrado. Só depois pense em gerenciamento mais rígido do dispositivo.')}\n\n## Quando endurecer\n\n${para('Se o modo leve não segura, um gerenciador de dispositivos permite travar o que pode ser instalado e aberto. É a opção mais difícil de desfazer, e é por isso que ela existe.')}\n\n> Escolha o nível de rigidez pensando no você de um dia ruim, não no de um dia bom.`,
  },
]

async function run() {
  const payload = await getPayload({ config })
  const editorConfig = await editorConfigFactory.default({ config: payload.config })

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

  for (const p of posts) {
    const exists = await payload.find({ collection: 'posts', where: { title: { equals: p.title } }, limit: 1 })
    if (exists.docs[0]) continue
    await payload.create({
      collection: 'posts',
      context: { disableRevalidate: true },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: {
        title: p.title,
        content: convertMarkdownToLexical({ editorConfig, markdown: p.md }),
        _status: 'published',
        publishedAt: new Date().toISOString(),
        meta: { description: p.title },
      } as any,
    })
  }

  payload.logger.info('Spike seed concluído')
  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error(e)
  process.exit(1)
}
