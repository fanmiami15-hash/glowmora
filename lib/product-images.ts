'import type { Product } from './types'

/**
 * Returns a short, ordered list of alternate gallery assets for the same product.
 * The supplied catalogue image is always tried first; fallbacks only use the
 * same Sephora/Ulta product asset identifiers, never another product.
 */
export function getSecondaryImageCandidates(product: Pick<Product, 'image' | 'secondaryImage'>): string[] {
  const candidates: string[] = []
  const add = (url?: string) => {
    if (url && url !== product.image && !candidates.includes(url)) candidates.push(url)
  }

  add(product.secondaryImage)

  const source = product.secondaryImage || product.image
  if (source.includes('media.sephora.eu/content/')) {
    const [path, query = ''] = source.split('?')
    const suffix = query ? `?${query}` : ''
    const file = path.split('/').pop() || ''
    const extension = file.match(/\.(?:jpe?g|png|webp)$/i)?.[0] || '.jpg'
    const variants = [
      'media_1', 'media_1-0', 'media_1-1', 'media_1-2',
      'media_2', 'media_2-0', 'media_2-1',
      'media_principal', 'media_principal-0', 'media_principal-1',
    ]
    for (const variant of variants) {
      const nextFile = file.replace(/media_(?:1(?:-\d+)?|2(?:-\d+)?|principal(?:-\d+)?|swatch(?:-\d+)?)(?=\.(?:jpe?g|png|webp)$)/i, variant)
      if (nextFile !== file) add(path.slice(0, path.length - file.length) + nextFile + suffix)
    }
  }

  if (source.includes('media.ulta.com/i/ulta/')) {
    const [path, query = ''] = source.split('?')
    const suffix = query ? `?${query}` : ''
    for (const n of ['02', '03', '04']) {
      const next = path.replace(/_alt0?\d+$/i, `_alt${n}`)
      if (next !== path) add(next + suffix)
    }
  }

  if (product.image.includes('sephora.com/productimages/sku/')) {
    const base = product.image.split('?')[0].replace('-main-zoom.jpg', '')
    for (let n = 1; n <= 9; n += 1) add(`${base}-av-${n}-zoom.jpg?imwidth=315`)
  }

  return candidates
}
