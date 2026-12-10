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
/** Neutral beige fallback with no invented product artwork or promotional text. */
export function getProductFallbackImage(_product: Pick<Product, 'brand' | 'name'>): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100" viewBox="0 0 900 1100"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#faf7f1"/><stop offset="1" stop-color="#eee5d9"/></linearGradient></defs><rect width="900" height="1100" fill="url(#bg)"/><circle cx="450" cy="510" r="112" fill="none" stroke="#cbbba8" stroke-width="8" opacity=".45"/><path d="M530 590l78 78" stroke="#cbbba8" stroke-width="8" stroke-linecap="round" opacity=".45"/></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char] || char)
}
