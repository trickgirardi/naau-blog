import type { CollectionBeforeChangeHook } from 'payload'
import { APIError } from 'payload'

import { isAgentUser } from '../../../access/roles'

/**
 * Regras do fluxo de conteúdo gerado por IA — valem para qualquer caminho
 * (painel, REST, Local API, publicação agendada):
 *
 * 1. O agente de IA só produz rascunhos marcados como `ai_draft`.
 * 2. Post de origem IA só vai ao ar com revisão "Aprovado" (humano no circuito).
 */
export const aiWorkflow: CollectionBeforeChangeHook = ({ data, originalDoc, req }) => {
  if (isAgentUser(req.user)) {
    data._status = 'draft'
    data.aiMeta = { ...(data.aiMeta ?? {}), origin: 'ai', reviewStatus: 'ai_draft' }
  }

  const origin = data.aiMeta?.origin ?? originalDoc?.aiMeta?.origin
  const reviewStatus = data.aiMeta?.reviewStatus ?? originalDoc?.aiMeta?.reviewStatus

  if (data._status === 'published' && origin === 'ai' && reviewStatus !== 'approved') {
    throw new APIError(
      'Post gerado por IA precisa estar com a revisão "Aprovado" antes de ser publicado.',
      400,
      undefined,
      true,
    )
  }

  return data
}
