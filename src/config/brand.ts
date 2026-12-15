/**
 * Marca como dado: nome e textos de identidade ficam aqui, não espalhados em componentes.
 * Cores e fontes ficam nos tokens de `src/app/(frontend)/globals.css`.
 */
export const brand = {
  name: 'Naau',
  /** Sufixo padrão dos títulos de página: "Título | Naau" */
  titleSuffix: ' | Naau',
  /** Descrição curta usada em metadados da home. REVISAR o texto. */
  description: 'Guias práticos para vencer vícios digitais e recuperar a sua atenção.',
  home: {
    eyebrow: 'Vícios digitais e atenção',
    /** REVISAR: texto provisório da página inicial. */
    headline: 'Vença os vícios digitais e recupere a sua atenção.',
    lead: 'Guias diretos, em português, para reduzir o uso compulsivo do celular e usar a tecnologia com mais intenção, com menos atrito no que ajuda e mais atrito no que vicia.',
    primaryCta: 'Ver todos os posts',
    latestTitle: 'Últimos posts',
    latestLimit: 6,
    empty: 'Ainda não há posts publicados. Volte em breve.',
  },
} as const
