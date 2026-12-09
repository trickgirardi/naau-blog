/**
 * Slug para português: transliterar (á→a, ç→c, ã→a) em vez de descartar a letra.
 * O padrão do Payload remove caracteres acentuados ("mínimo" vira "mnimo").
 */
export const ptSlugify = ({ valueToSlugify }: { valueToSlugify?: unknown }): string | undefined => {
  if (typeof valueToSlugify !== 'string') return undefined
  return valueToSlugify
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
