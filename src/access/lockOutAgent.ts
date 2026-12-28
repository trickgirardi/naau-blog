import type { SanitizedConfig } from 'payload'

import { isAgentUser } from './roles'

/**
 * Nega ao agente de IA todo acesso via REST/GraphQL, em todas as coleções e globals.
 * A chave dele só serve para `POST /api/posts/ai-draft` e para o MCP, que gravam com
 * `overrideAccess` depois de validar o papel.
 *
 * Roda sobre a config já sanitizada, para cobrir também o que plugins e o Payload criam
 * (formulários, redirects, pastas, jobs) e o que vier a ser adicionado.
 */
export const lockOutAgent = (config: SanitizedConfig): SanitizedConfig => {
  for (const { access } of [...config.collections, ...config.globals]) {
    const rules = access as unknown as Record<string, (args: any) => unknown> // eslint-disable-line @typescript-eslint/no-explicit-any
    for (const [operation, rule] of Object.entries(rules)) {
      // `admin` (entrar no painel) já é restrito em Users.
      if (operation === 'admin' || typeof rule !== 'function') continue
      rules[operation] = (args) => (isAgentUser(args.req.user) ? false : rule(args))
    }
  }
  return config
}
