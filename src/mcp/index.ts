import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { UnauthorizedError } from 'payload'
import { z } from 'zod'

import { isAgentUser } from '../access/roles'
import { type AiDraftInput, createAiDraft } from '../endpoints/aiDraft'

/**
 * Servidor MCP em `POST /api/mcp`, para agentes de IA criarem posts como rascunho.
 *
 * - Autenticação: a mesma API key do usuário com papel `agent`
 *   (`Authorization: users API-Key <chave>`). Revogar a chave no painel corta o acesso.
 * - Nenhuma coleção é exposta: só a ferramenta `criarRascunho`, com as mesmas regras
 *   de `POST /api/posts/ai-draft`.
 */
export const mcp = mcpPlugin({
  overrideAuth: (req) => {
    if (!isAgentUser(req.user)) throw new UnauthorizedError()
    return { user: req.user!, 'payload-mcp-tool': { criarRascunho: true } }
  },
  // O plugin cria uma coleção de chaves própria. Ela fica fechada: uma chave dali
  // autenticaria na API REST como "usuário logado".
  overrideApiKeyCollection: (collection) => ({
    ...collection,
    access: { create: () => false, delete: () => false, read: () => false, update: () => false },
    admin: { ...collection.admin, hidden: true },
  }),
  mcp: {
    serverOptions: { serverInfo: { name: 'blog-rascunhos', version: '1.0.0' } },
    tools: [
      {
        name: 'criarRascunho',
        description:
          'Cria um post do blog como RASCUNHO, para revisão humana no painel. Não publica. Escreva em português do Brasil e informe as fontes usadas.',
        parameters: {
          title: z.string().min(1).describe('Título do post'),
          markdown: z
            .string()
            .min(1)
            .describe('Corpo do post em Markdown, sem repetir o título (h1)'),
          sources: z
            .array(z.object({ url: z.string().url(), title: z.string().optional() }))
            .min(1)
            .describe('Fontes consultadas; ao menos uma'),
          description: z.string().optional().describe('Resumo curto para SEO'),
          model: z.string().optional().describe('Modelo de IA que escreveu o texto'),
          briefVersion: z.string().optional().describe('Versão do brief editorial'),
        },
        handler: async (args, req) => {
          const result = await createAiDraft(req, args as AiDraftInput)
          const text = result.draft ? JSON.stringify(result.draft) : `Erro: ${result.error}`
          return { content: [{ type: 'text', text }] }
        },
      },
    ],
  },
})
