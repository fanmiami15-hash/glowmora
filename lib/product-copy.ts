import type { Lang, Product } from './types'

const CATEGORY_COPY: Record<string, Record<Lang, string>> = {
  makeup: {
    fr: 'Un essentiel maquillage à découvrir et à intégrer à votre routine beauté.',
    en: 'A makeup essential to discover and add to your beauty routine.',
  },
  skincare: {
    fr: 'Un soin visage à intégrer à votre rituel quotidien selon les besoins de votre peau.',
    en: 'A face-care product to add to your daily ritual according to your skin needs.',
  },
  fragrance: {
    fr: 'Une création parfumée pour apporter une signature olfactive à votre quotidien.',
    en: 'A fragrance creation to add a distinctive scent to your everyday routine.',
  },
  haircare: {
    fr: 'Un essentiel capillaire pour compléter votre routine de soin des cheveux.',
    en: 'A haircare essential to complete your hair routine.',
  },
  body: {
    fr: 'Un essentiel de soin corps pour compléter votre rituel beauté.',
    en: 'A body-care essential to complete your beauty ritual.',
  },
  'gift-sets': {
    fr: 'Un coffret beauté à offrir ou à découvrir, réunissant une sélection de la marque.',
    en: 'A beauty gift set to give or discover, featuring a selection from the brand.',
  },
}

function trimDescription(value: string, limit: number): string {
  const clean = value.replace(/\s+/g, ' ').trim()
  if (clean.length <= limit) return clean
  const firstSentence = clean.match(/^.{35,}?\.(?=\s|$)/)?.[0]
  if (firstSentence && firstSentence.length <= limit) return firstSentence
  const shortened = clean.slice(0, limit - 1)
  const lastSpace = shortened.lastIndexOf(' ')
  return `${shortened.slice(0, lastSpace > limit * 0.65 ? lastSpace : shortened.length).replace(/[,:;\-–—]+$/, '')}…`
}

/** A compact, localized description for every item in the 437-product catalogue. */
export function getShortProductDescription(product: Product, lang: Lang): string {
  const source = product.description?.[lang] || product.description?.fr || product.description?.en || ''
  const genericSource = /product from Sephora France|produit de Sephora France|a skincare product|a makeup product|a fragrance product|a haircare product|a body.?care product/i.test(source)
  const fallback = CATEGORY_COPY[product.categoryId]?.[lang] ?? CATEGORY_COPY.makeup[lang]
  if (!source || genericSource) {
    const localizedName = product.name.trim()
    const localizedBrand = product.brand.trim()
    const lead = lang === 'fr'
      ? `${localizedName} de ${localizedBrand} : `
      : `${localizedName} by ${localizedBrand}: `
    return trimDescription(lead + fallback, 150)
  }
  return trimDescription(source, 150)
}
