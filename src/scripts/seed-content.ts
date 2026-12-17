/**
 * Seed de conteúdo (produção e dev): `pnpm seed:content`
 * Cria os posts de `content/posts.ts` e as páginas de `content/pages.ts` (Sobre, Contato,
 * Privacidade) já publicados, e preenche o menu/rodapé SE estiverem vazios.
 * Idempotente: pula quem já existe pelo slug e nunca sobrescreve edição feita no painel. Não cria usuários (para isso: spike-seed.ts, só dev).
 * Rode depois de `payload migrate` e ANTES de `next build` (ou reinicie o app depois),
 * pois aqui a revalidação do Next fica desligada.
 */
import { getPayload } from 'payload'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'

import config from '@payload-config'
import { posts } from './content/posts'
import { contactFormDef, footerLinks, headerLinks, pages } from './content/pages'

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

  // --- Páginas institucionais ---
  const text = (t: string) => ({ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: t, version: 1 })
  const lexicalRoot = (children: unknown[]) => ({
    root: { type: 'root', children, direction: null, format: '', indent: 0, version: 1 },
  })
  const para = (t: string) =>
    ({ type: 'paragraph', children: [text(t)], direction: null, format: '', indent: 0, textFormat: 0, version: 1 })

  let formId: number | string | undefined
  if (pages.some((p) => p.contactForm)) {
    const form = await payload.find({
      collection: 'forms',
      where: { title: { equals: contactFormDef.title } },
      limit: 1,
    })
    if (form.docs[0]) {
      formId = form.docs[0].id
    } else {
      const created = await payload.create({
        collection: 'forms',
        data: {
          title: contactFormDef.title,
          submitButtonLabel: contactFormDef.submitButtonLabel,
          confirmationType: 'message',
          confirmationMessage: lexicalRoot([para(contactFormDef.confirmationMessage)]),
          fields: contactFormDef.fields.map((f) => ({ ...f, blockName: f.name })),
          // sem e-mails: o adaptador de e-mail ainda não existe; as mensagens ficam em "Envios de formulário"
          emails: [],
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any)
      formId = created.id
      payload.logger.info('Formulário de contato criado')
    }
  }

  for (const pg of pages) {
    const exists = await payload.find({
      collection: 'pages',
      where: { slug: { equals: pg.slug } },
      limit: 1,
      draft: true,
    })
    if (exists.docs[0]) {
      payload.logger.info(`Página já existe, pulando: ${pg.slug}`)
      continue
    }
    // O bloco de conteúdo só aceita h2–h4: o título (h1) vai no hero "baixo impacto".
    const body = pg.markdown.replace(/^# .*\n+/, '')
    const layout = pg.contactForm
      ? [
          {
            blockType: 'formBlock',
            form: formId,
            enableIntro: true,
            introContent: lexicalRoot([para(contactFormDef.intro)]),
          },
        ]
      : [
          {
            blockType: 'content',
            columns: [
              {
                size: 'full',
                enableLink: false,
                richText: convertMarkdownToLexical({ editorConfig, markdown: body }),
              },
            ],
          },
        ]
    await payload.create({
      collection: 'pages',
      context: { disableRevalidate: true },
      data: {
        title: pg.title,
        slug: pg.slug,
        hero: {
          type: 'lowImpact',
          richText: convertMarkdownToLexical({ editorConfig, markdown: `# ${pg.title}` }),
        },
        layout,
        _status: 'published',
        publishedAt: new Date().toISOString(),
        meta: { title: pg.title, description: pg.description },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any,
    })
    payload.logger.info(`Página criada: ${pg.slug}`)
  }

  // --- Menu e rodapé: só preenche se estiverem vazios ---
  for (const [slug, links] of [
    ['header', headerLinks],
    ['footer', footerLinks],
  ] as const) {
    const current = await payload.findGlobal({ slug })
    if (current.navItems && current.navItems.length > 0) {
      payload.logger.info(`Navegação "${slug}" já preenchida, pulando`)
      continue
    }
    await payload.updateGlobal({
      slug,
      context: { disableRevalidate: true },
      data: {
        navItems: links.map((l) => ({ link: { type: 'custom', label: l.label, url: l.url } })),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any,
    })
    payload.logger.info(`Navegação "${slug}" criada`)
  }

  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error(e)
  process.exit(1)
}
