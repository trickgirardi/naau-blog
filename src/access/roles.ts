import type { Access, FieldAccess } from 'payload'

export type Role = 'admin' | 'reviewer' | 'agent'

const roleOf = (user: unknown): Role | undefined =>
  (user as { role?: Role } | null | undefined)?.role

/** Dono da plataforma (você). */
export const isAdmin: Access = ({ req: { user } }) => roleOf(user) === 'admin'

/** Quem usa o painel: admin ou revisor (o cliente). O agente de IA nunca entra no painel. */
export const isStaff: Access = ({ req: { user } }) => {
  const role = roleOf(user)
  return role === 'admin' || role === 'reviewer'
}

/** Pode alterar posts existentes (o agente só cria rascunhos). */
export const canEditPosts: Access = ({ req: { user } }) => {
  const role = roleOf(user)
  return role === 'admin' || role === 'reviewer'
}

/** Campo editável só pelo admin. */
export const adminOnlyField: FieldAccess = ({ req: { user } }) => roleOf(user) === 'admin'

/** Campo visível só para admin (ex.: texto original da IA, modelo, versão do brief). */
export const adminOnlyReadField: FieldAccess = ({ req: { user } }) => roleOf(user) === 'admin'

export const isAgentUser = (user: unknown): boolean => roleOf(user) === 'agent'
