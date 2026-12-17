/**
 * Seed de conteúdo (produção e dev): `pnpm seed:content`
 * Cria os posts de `content/posts.ts` já publicados. Idempotente: pula quem já existe pelo slug
 * e nunca sobrescreve edição feita no painel. Não cria usuários (para isso: spike-seed.ts, só dev).
 * Rode depois de `payload migrate` e ANTES de `next build` (ou reinicie o app depois),
 * pois aqui a revalidação do Next fica desligada.
 */
import { getPayload } from 'payload'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'

import config from '@payload-config'
import { posts } from './content/posts'

async function run() {
  const payload = await getPayload({ config })
  const editorConfig = await editorConfigFactory.default({ config: payload.config })

  for (const p of posts) {
    const exists = await payload.find({
      collection: 'posts',
      where: { slug: { equals: p.slug } },
      limit: 1,
      draft: true,
    })
    if (exists.docs[0]) {
      payload.logger.info(`Post já existe, pulando: ${p.slug}`)
      continue
    }
    await payload.create({
      collection: 'posts',
      context: { disableRevalidate: true },
      data: {
        title: p.title,
        slug: p.slug,
        content: convertMarkdownToLexical({ editorConfig, markdown: p.markdown }),
        _status: 'published',
        publishedAt: new Date().toISOString(),
        meta: { title: p.title, description: p.description },
      },
    })
    payload.logger.info(`Post criado: ${p.slug}`)
  }

  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error(e)
  process.exit(1)
}
