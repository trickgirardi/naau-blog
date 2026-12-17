import type { CollectionConfig } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { adminOnlyReadField, canEditPosts, isStaff } from '../../access/roles'
import { aiDraftEndpoint } from '../../endpoints/aiDraft'
import { aiWorkflow } from './hooks/aiWorkflow'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'
import { ptSlugify } from '../../utilities/slugify'

export const Posts: CollectionConfig<'posts'> = {
  slug: 'posts',
  access: {
    create: authenticated,
    delete: isStaff,
    read: authenticatedOrPublished,
    update: canEditPosts,
  },
  // This config controls what's populated by default when a post is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'posts'>
  defaultPopulate: {
    title: true,
    slug: true,
    categories: true,
    heroImage: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'posts',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'posts',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: true,
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            {
              name: 'relatedPosts',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              filterOptions: ({ id }) => {
                return {
                  id: {
                    not_in: [id],
                  },
                }
              },
              hasMany: true,
              relationTo: 'posts',
            },
            {
              name: 'categories',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              hasMany: true,
              relationTo: 'categories',
            },
          ],
          label: 'Meta',
        },
        {
          name: 'aiMeta',
          label: 'Revisão (IA)',
          fields: [
            {
              name: 'origin',
              type: 'select',
              label: 'Origem',
              defaultValue: 'human',
              options: [
                { label: 'Humano', value: 'human' },
                { label: 'Gerado por IA', value: 'ai' },
              ],
              access: { update: () => false },
              admin: { readOnly: true },
            },
            {
              name: 'reviewStatus',
              type: 'select',
              label: 'Status da revisão',
              defaultValue: 'in_review',
              options: [
                { label: 'Rascunho da IA', value: 'ai_draft' },
                { label: 'Em revisão', value: 'in_review' },
                { label: 'Ajustes pedidos', value: 'changes_requested' },
                { label: 'Aprovado', value: 'approved' },
              ],
              admin: {
                description: 'Posts gerados por IA só podem ser publicados quando estiverem "Aprovado".',
              },
            },
            {
              name: 'reviewNotes',
              type: 'textarea',
              label: 'Notas da revisão',
            },
            {
              name: 'sources',
              type: 'array',
              label: 'Fontes',
              fields: [
                { name: 'title', type: 'text', label: 'Título' },
                { name: 'url', type: 'text', label: 'URL', required: true },
              ],
            },
            {
              name: 'generatedAt',
              type: 'date',
              label: 'Gerado em',
              access: { update: () => false },
              admin: { readOnly: true },
            },
            {
              name: 'model',
              type: 'text',
              label: 'Modelo',
              access: { read: adminOnlyReadField, update: () => false },
              admin: { readOnly: true },
            },
            {
              name: 'briefVersion',
              type: 'text',
              label: 'Versão do brief',
              access: { read: adminOnlyReadField, update: () => false },
              admin: { readOnly: true },
            },
            {
              name: 'aiOriginalMarkdown',
              type: 'textarea',
              label: 'Texto original da IA (snapshot)',
              access: { read: adminOnlyReadField, update: () => false },
              admin: { readOnly: true },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: 'authors',
      type: 'relationship',
      admin: {
        position: 'sidebar',
      },
      hasMany: true,
      relationTo: 'users',
    },
    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema
    {
      name: 'populatedAuthors',
      type: 'array',
      access: {
        update: () => false,
      },
      admin: {
        disabled: true,
        readOnly: true,
      },
      fields: [
        {
          name: 'id',
          type: 'text',
        },
        {
          name: 'name',
          type: 'text',
        },
      ],
    },
    slugField({ slugify: ptSlugify }),
  ],
  endpoints: [aiDraftEndpoint],
  hooks: {
    beforeChange: [aiWorkflow],
    afterChange: [revalidatePost],
    afterRead: [populateAuthors],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
