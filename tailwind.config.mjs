/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--foreground)',
              '--tw-prose-headings': 'var(--foreground)',
              '--tw-prose-links': 'var(--primary)',
              '--tw-prose-bold': 'var(--foreground)',
              '--tw-prose-quote-borders': 'var(--primary)',
              '--tw-prose-counters': 'var(--muted-foreground)',
              '--tw-prose-bullets': 'var(--muted-foreground)',
              '--tw-prose-hr': 'var(--border)',
              a: {
                textDecorationThickness: '1px',
                textUnderlineOffset: '0.2em',
                '&:hover': { textDecorationThickness: '2px' },
              },
              h1: {
                fontWeight: 600,
                letterSpacing: '-0.025em',
                lineHeight: '1.1',
                marginBottom: '0.25em',
              },
              'h2, h3, h4': {
                letterSpacing: '-0.015em',
                lineHeight: '1.25',
              },
              // Sem as crases que o plugin de tipografia adiciona ao redor do código inline
              'code::before': { content: 'none' },
              'code::after': { content: 'none' },
              code: {
                backgroundColor: 'var(--muted)',
                borderRadius: '0.25rem',
                padding: '0.125rem 0.3rem',
                fontWeight: 500,
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },
}

export default config
