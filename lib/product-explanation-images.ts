import type { Lang, Product, ProductGalleryImage } from './types'

function xml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char] || char)
}

function visual(title: string, eyebrow: string, body: string, index: number): string {
  const safeTitle = xml(title.slice(0, 54))
  const safeBody = xml(body.slice(0, 180))
  const accents = ['#a88d70', '#8e9a83', '#b58c88']
  const accent = accents[index % accents.length]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100" viewBox="0 0 900 1100"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fbf8f2"/><stop offset="1" stop-color="#e9dfd1"/></linearGradient></defs><rect width="900" height="1100" fill="url(#bg)"/><circle cx="730" cy="190" r="170" fill="${accent}" opacity=".10"/><circle cx="160" cy="930" r="210" fill="${accent}" opacity=".08"/><rect x="72" y="72" width="756" height="956" rx="28" fill="#fff" opacity=".58" stroke="#d9cbbb" stroke-width="2"/><text x="120" y="170" font-family="Arial,sans-serif" font-size="25" letter-spacing="7" fill="#8b7864">GLOWMORA · BEAUTY GUIDE</text><rect x="120" y="235" width="82" height="7" rx="4" fill="${accent}"/><text x="120" y="330" font-family="Arial,sans-serif" font-size="29" letter-spacing="4" fill="${accent}">${xml(eyebrow.toUpperCase())}</text><text x="120" y="425" font-family="Georgia,serif" font-size="48" fill="#3f352c">${safeTitle}</text><foreignObject x="120" y="490" width="660" height="360"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Arial,sans-serif;font-size:30px;line-height:1.55;color:#66594d;overflow-wrap:anywhere">${safeBody}</div></foreignObject><text x="120" y="930" font-family="Arial,sans-serif" font-size="20" letter-spacing="2" fill="#9a8875">INFORMATIONS INDICATIVES · VÉRIFIER L’ÉTIQUETTE</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

/** Three clearly labelled explanatory visuals generated from each product's own catalogue data. */
export function getProductExplanationImages(product: Product, lang: Lang): ProductGalleryImage[] {
  const fr = lang === 'fr'
  const skinNames = (product.skinTypes ?? []).map((type) => ({ oily: fr ? 'grasse' : 'oily', dry: fr ? 'sèche' : 'dry', sensitive: fr ? 'sensible' : 'sensitive', combination: fr ? 'mixte' : 'combination' })[type])
  const skinInfo = skinNames.length ? (fr ? 'Types de peau indiqués au catalogue : ' : 'Catalogue skin types: ') + skinNames.join(', ') + '.' : (fr ? 'Types de peau : non précisés pour cette référence.' : 'Skin types: not specified for this item.')
  const formulaInfo = product.ingredientsINCI ? (fr ? 'Une liste INCI est disponible dans la fiche détaillée. La formule peut varier selon le pays et le lot : vérifiez l’emballage reçu.' : 'An INCI list is available in the product details. Formulas may vary by country and batch; check the received package.') : (fr ? 'La liste INCI exacte n’est pas disponible pour cette référence. Elle n’est pas inventée : vérifiez la liste imprimée sur l’emballage.' : 'The exact INCI list is not available for this item. It is not fabricated; check the list printed on the packaging.')
  const originInfo = product.countryOfOrigin ? (fr ? 'Pays d’origine indiqué au catalogue : ' : 'Catalogue country of origin: ') + product.countryOfOrigin + '.' : (fr ? 'Pays d’origine : non communiqué.' : 'Country of origin: not provided.')
  const sizeInfo = product.size ? (fr ? 'Format : ' : 'Size: ') + product.size + '.' : ''
  const cards = [
    { eyebrow: fr ? 'À DÉCOUVRIR' : 'OVERVIEW', label: fr ? 'Présentation' : 'Overview', body: product.description[lang] || (fr ? 'Description non communiquée.' : 'Description not provided.') },
    { eyebrow: fr ? 'GESTE BEAUTÉ' : 'HOW TO USE', label: fr ? 'Conseils d’utilisation' : 'How to use', body: product.howToUse?.[lang] || (fr ? 'Les instructions propres à cette référence ne sont pas confirmées. Suivez les indications figurant sur l’emballage.' : 'Directions for this exact item are not verified. Follow the instructions on the packaging.') },
    { eyebrow: fr ? 'COMPOSITION & PEAU' : 'FORMULA & SKIN', label: fr ? 'Composition & types de peau' : 'Formula & skin types', body: skinInfo + ' ' + originInfo + ' ' + sizeInfo + ' ' + formulaInfo },
  ]
  return cards.map((card, index) => ({ src: visual(product.name, card.eyebrow, card.body, index), alt: { fr: `${product.name} — ${card.label}`, en: `${product.name} — ${card.label}` }, label: { fr: card.label, en: card.label } }))
}