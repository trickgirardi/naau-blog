/**
 * Marca como dado: nome e textos de identidade ficam aqui, não espalhados em componentes.
 * Cores e fontes ficam nos tokens de `src/app/(frontend)/globals.css`.
 */
export const brand = {
  name: 'Naau',
  /** Sufixo padrão dos títulos de página: "Título | Naau" */
  titleSuffix: ' | Naau',
  /** Descrição curta usada em metadados da home. REVISAR o texto. */
  description: 'Guias práticos sobre tecnologia e atenção, sem enrolação.',
  home: {
    eyebrow: 'Blog',
    /** REVISAR: texto provisório da página inicial. */
    headline: 'Tecnologia com menos atrito e mais atenção ao que importa.',
    lead: 'Guias diretos, testados e em português, para usar o celular e o computador a seu favor.',
    primaryCta: 'Ver todos os posts',
    latestTitle: 'Últimos posts',
    latestLimit: 6,
    empty: 'Ainda não há posts publicados. Volte em breve.',
  },
} as const
