import type { CollectionConfig } from 'payload'

import { adminOnlyField, isAdmin } from '../../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    // O agente de IA autentica por API key mas nunca abre o painel.
    admin: ({ req: { user } }) => {
      const role = (user as { role?: string } | null)?.role
      return role === 'admin' || role === 'reviewer'
    },
    create: isAdmin,
    delete: isAdmin,
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user }, id }) => {
      if (!user) return false
      return (user as { role?: string }).role === 'admin' || user.id === id
    },
  },
  admin: {
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  auth: {
    // Chave de API usada pelo pipeline de IA (usuário com papel "agent").
    useAPIKey: true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nome',
    },
    {
      name: 'role',
      type: 'select',
      label: 'Papel',
      required: true,
      defaultValue: 'reviewer',
      saveToJWT: true,
      options: [
        { label: 'Administrador', value: 'admin' },
        { label: 'Revisor (cliente)', value: 'reviewer' },
        { label: 'Agente de IA', value: 'agent' },
      ],
      access: {
        create: adminOnlyField,
        update: adminOnlyField,
      },
    },
  ],
  hooks: {
    beforeValidate: [
      // O primeiro usuário criado (onboarding do painel) vira admin.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({
          collection: 'users',
          overrideAccess: true,
        })
        if (totalDocs === 0) return { ...data, role: 'admin' }
        return data
      },
    ],
  },
  timestamps: true,
}
