import type { Product } from './types'

/**
 * Build fallback URLs from the same product's own retailer gallery.
 * Prefer explicitly curated images, then try known alternate views exposed
 * by Sephora/Ulta CDNs. The UI filters failed URLs before showing thumbnails.
 */
export function getSecondaryImageCandidates(product: Pick<Product, 'image' | 'secondaryImage' | 'galleryImages'>): string[] {
  const candidates: string[] = []
  const add = (url?: string) => {
    if (url && url !== product.image && !candidates.includes(url)) candidates.push(url)
  }

  add(product.secondaryImage)
  product.galleryImages?.forEach((image) => add(image.src))

  const addSephoraGalleryVariants = (url: string) => {
    if (!url.includes('media.sephora.eu/content/')) return
    const [path, query = ''] = url.split('?')
    const suffix = query ? `?${query}` : ''
    const file = path.split('/').pop() || ''
    // Sephora France catalogues frequently use media_swatch as the first
    // listing image while the same product gallery is stored as media_1/2/3.
    const variants = [
      'media_1', 'media_1-0', 'media_1-1', 'media_1-2',
      'media_2', 'media_2-0', 'media_2-1', 'media_3', 'media_4', 'media_5',
      'media_principal', 'media_principal-0', 'media_principal-1',
    ]
    for (const variant of variants) {
      const nextFile = file.replace(
        /media_(?:1(?:-\d+)?|2(?:-\d+)?|principal(?:-\d+)?|swatch(?:-\d+)?)(?=\.(?:jpe?g|png|webp)$)/i,
        variant,
      )
      if (nextFile !== file) add(path.slice(0, path.length - file.length) + nextFile + suffix)
    }
  }

  const addUltaGalleryVariants = (url: string) => {
    if (!url.includes('media.ulta.com/i/ulta/')) return
    const [path, query = ''] = url.split('?')
    const suffix = query ? `?${query}` : ''
    for (const n of ['02', '03', '04', '05', '06', '07', '08']) {
      const next = path.replace(/_alt0?\d+$/i, `_alt${n}`)
      if (next !== path) add(next + suffix)
    }
  }

  if (product.secondaryImage) {
    addSephoraGalleryVariants(product.secondaryImage)
    addUltaGalleryVariants(product.secondaryImage)
  }
  addSephoraGalleryVariants(product.image)
  addUltaGalleryVariants(product.image)

  if (product.image.includes('sephora.com/productimages/sku/')) {
    const base = product.image.split('?')[0].replace('-main-zoom.jpg', '')
    for (let n = 1; n <= 9; n += 1) add(`${base}-av-${n}-zoom.jpg?imwidth=315`)
  }

  return candidates
}


/** A clearly illustrative branded visual used only after every real product image fails. */
export function getProductFallbackImage(product: Pick<Product, 'brand' | 'name'>): string {
  const brand = escapeXml(product.brand)
  const name = escapeXml(product.name)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100" viewBox="0 0 900 1100">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8f5ef"/><stop offset="1" stop-color="#e9dfd1"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#d7c7b4" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient></defs>
    <rect width="900" height="1100" fill="url(#bg)"/>
    <ellipse cx="450" cy="825" rx="205" ry="34" fill="#8c7864" opacity=".14"/>
    <rect x="300" y="300" width="300" height="500" rx="62" fill="url(#glass)" stroke="#c8b8a5" stroke-width="5"/>
    <rect x="365" y="230" width="170" height="90" rx="18" fill="#b6a18a"/>
    <rect x="385" y="190" width="130" height="55" rx="12" fill="#8e7964"/>
    <rect x="325" y="430" width="250" height="180" rx="8" fill="#f8f5ef" opacity=".88"/>
    <text x="450" y="485" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" letter-spacing="6" fill="#8b7864">GLOWMORA</text>
    <text x="450" y="535" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#8b7864">PRODUCT VISUAL</text>
    <text x="450" y="930" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" fill="#6f5d4c">${brand}</text>
    <text x="450" y="975" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#6f5d4c">${name.slice(0,70)}</text>
    <text x="450" y="1030" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="#9a8875">ILLUSTRATION — PHOTO À AJOUTER</text>
  </svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char] || char)
}
