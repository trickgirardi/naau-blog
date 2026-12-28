import type { Endpoint, PayloadRequest } from 'payload'

import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'

type Source = { title?: string; url: string }

export type AiDraftInput = {
  title?: string
  markdown?: string
  description?: string
  sources?: Source[]
  model?: string
  briefVersion?: string
}

const fail = (status: number, error: string) => Response.json({ error }, { status })

/**
 * Valida e grava um rascunho de IA. Usado pelo endpoint REST e pela ferramenta MCP
 * (`src/mcp`): só os campos abaixo são gravados. Quem chama já restringiu o papel.
 */
export const createAiDraft = async (req: PayloadRequest, body: AiDraftInput) => {
  const title = body.title?.trim()
  const markdown = body.markdown?.trim()
  const sources = (body.sources ?? []).filter((s) => typeof s?.url === 'string' && s.url)

  if (!title) return { error: '`title` é obrigatório' }
  if (!markdown) return { error: '`markdown` é obrigatório' }
  // Regra editorial: nenhum rascunho de IA entra sem fonte.
  if (sources.length === 0) return { error: 'Informe ao menos uma fonte em `sources`' }

  const editorConfig = await editorConfigFactory.default({ config: req.payload.config })
  const content = convertMarkdownToLexical({ editorConfig, markdown })

  const doc = await req.payload.create({
    collection: 'posts',
    draft: true,
    // Seguro: o papel já foi restringido e só os campos da lista abaixo são gravados.
    overrideAccess: true,
    req,
    data: {
      title,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      content: content as any,
      meta: body.description ? { description: body.description } : undefined,
      aiMeta: {
        origin: 'ai',
        reviewStatus: 'ai_draft',
        aiOriginalMarkdown: markdown,
        model: body.model,
        briefVersion: body.briefVersion,
        generatedAt: new Date().toISOString(),
        sources: sources.map((s) => ({ title: s.title, url: s.url })),
      },
      _status: 'draft',
    },
  })

  return { draft: { id: doc.id, slug: doc.slug, status: doc._status } }
}

/**
 * POST /api/posts/ai-draft
 * Autenticação: header `Authorization: users API-Key <chave>` de um usuário com papel `agent`.
 *
 * É a única porta de entrada do pipeline de IA: o corpo é validado e só os campos da
 * lista abaixo são gravados — o agente não escolhe status, papel nem datas.
 */
export const aiDraftEndpoint: Endpoint = {
  path: '/ai-draft',
  method: 'post',
  handler: async (req) => {
    const role = (req.user as { role?: string } | null)?.role
    if (!req.user || (role !== 'agent' && role !== 'admin')) return fail(403, 'Forbidden')

    let body: AiDraftInput
    try {
      body = (await req.json!()) as AiDraftInput
    } catch {
      return fail(400, 'JSON inválido')
    }

    const result = await createAiDraft(req, body)
    if (!result.draft) return fail(422, result.error)

    return Response.json(result.draft, { status: 201 })
  },
}
