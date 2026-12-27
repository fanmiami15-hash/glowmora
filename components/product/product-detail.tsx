'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronRight, Heart, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { PageLoading, PageMessage } from '@/components/page-state'
import { ProductCard } from '@/components/product-card'
import { Stars } from '@/components/stars'
import { ReviewSection } from '@/components/product/review-section'
import { ProductImage } from '@/components/product/product-image'
import { formatPrice, useT } from '@/lib/i18n'
import { getProductFallbackImage, getSecondaryImageCandidates } from '@/lib/product-images'
import { addToCart, getDisplayRating, useDB, useHydrated } from '@/lib/store'
import type { Product, ProductGalleryImage, SkinType } from '@/lib/types'
import { getSkincarePurpose } from '@/lib/skincare-purpose'
import { getShortProductDescription } from '@/lib/product-copy'

export function ProductDetail({ id }: { id: string }) {
  const { t, l, lang } = useT()
  const router = useRouter()
  const hydrated = useHydrated()
  const { products, categories, reviews, countryName, countryCode } = useDB()
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [deliveryWindow, setDeliveryWindow] = useState('')
  const [skinType, setSkinType] = useState<SkinType | ''>('')
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [databaseProduct, setDatabaseProduct] = useState<Product | null>(null)

  useEffect(() => {
    let active = true
    fetch(`/api/catalog/products?id=${encodeURIComponent(id)}`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Product lookup failed')
        return response.json()
      })
      .then((rows: Array<Record<string, unknown>>) => {
        const row = Array.isArray(rows) ? rows[0] : null
        if (!active || !row) return
        const description = (row.description && typeof row.description === 'object' ? row.description : {}) as { fr?: string; en?: string }
        const gallery = Array.isArray(row.gallery_images) ? row.gallery_images : []
        const galleryImages: ProductGalleryImage[] = gallery.map((item, index) => {
          if (typeof item === 'string') return { src: item, alt: { fr: String(row.name || ''), en: String(row.name || '') }, label: { fr: `Image ${index + 3}`, en: `Image ${index + 3}` } }
          const image = item as Record<string, unknown>
          return { src: String(image.src || ''), alt: (image.alt as ProductGalleryImage['alt']) || { fr: String(row.name || ''), en: String(row.name || '') }, label: (image.label as ProductGalleryImage['label']) || { fr: 'Détail', en: 'Detail' } }
        }).filter((image) => image.src)
        setDatabaseProduct({
          id: String(row.id), name: String(row.name || ''), brand: String(row.brand || ''), categoryId: String(row.category_id || ''),
          subCategory: row.sub_category === 'skincare' || row.sub_category === 'haircare' ? row.sub_category : undefined,
          price: Number(row.price || 0), oldPrice: row.old_price == null ? undefined : Number(row.old_price),
          description: { fr: String(description.fr || ''), en: String(description.en || description.fr || '') },
          image: String(row.image || '/placeholder.svg'), secondaryImage: row.secondary_image ? String(row.secondary_image) : undefined,
          galleryImages, ingredientsINCI: row.ingredients_inci ? String(row.ingredients_inci) : undefined,
          ingredientsNote: row.ingredients_note as Product['ingredientsNote'], skinTypes: Array.isArray(row.skin_types) ? row.skin_types as Product['skinTypes'] : [],
          size: row.size ? String(row.size) : undefined, countryOfOrigin: row.country_of_origin ? String(row.country_of_origin) : undefined,
          howToUse: row.how_to_use as Product['howToUse'], stock: Number(row.stock || 0), isNew: Boolean(row.is_new), isBestseller: Boolean(row.is_bestseller),
          createdAt: String(row.created_at || new Date(0).toISOString()),
        })
      })
      .catch(() => {})
    return () => { active = false }
  }, [id])

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('glowmora_wishlist') || '[]') as string[]
      setIsWishlisted(saved.includes(id))
    } catch {
      setIsWishlisted(false)
    }
  }, [id])

  useEffect(() => {
    const saved = window.localStorage.getItem('glowmora_skin_type')
    if (saved === 'oily' || saved === 'dry' || saved === 'sensitive' || saved === 'combination') setSkinType(saved)
  }, [])

  useEffect(() => {
    const code = countryCode.toUpperCase()
    const normalized = countryName.toLowerCase()
    const days = code === 'MA' || /morocco|maroc/.test(normalized) ? [2, 5] : ['FR', 'DE', 'ES', 'IT', 'BE', 'NL', 'PT', 'IE', 'AT'].includes(code) ? [3, 6] : code === 'GB' || /united kingdom|royaume-uni/.test(normalized) ? [4, 7] : ['US', 'CA'].includes(code) ? [7, 12] : ['AE', 'SA', 'QA', 'KW', 'BH', 'OM'].includes(code) ? [4, 8] : [7, 14]
    const addBusinessDays = (start: Date, count: number) => {
      const date = new Date(start)
      let added = 0
      while (added < count) { date.setDate(date.getDate() + 1); if (date.getDay() !== 0 && date.getDay() !== 6) added += 1 }
      return date
    }
    const formatter = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short' })
    setDeliveryWindow(formatter.format(addBusinessDays(new Date(), days[0])) + ' – ' + formatter.format(addBusinessDays(new Date(), days[1])))
  }, [countryName, countryCode, lang])

  const product = products.find((p) => p.id === id) ?? databaseProduct
  if (!product) {
    if (!hydrated) return <PageLoading />
    return <PageMessage title={t('productNotFound')} href="/shop" cta={t('backToShop')} />
  }

  const category = categories.find((c) => c.id === product.categoryId)
  const hasProductDetails = true
  const requiresSkinType = product.categoryId === 'skincare' || (product.categoryId === 'korean-routine' && product.subCategory === 'skincare')
  const { avg, count, isSample } = getDisplayRating(reviews, product.id, product.demoRating ?? 0)
  const productName = product.name.toLowerCase()
  const isCleanser = /cleanser|nettoyant|cleansing|gel lavant/.test(productName)
  const complementary = isCleanser ? products.filter((p) => p.id !== product.id && p.brand.toLowerCase() === product.brand.toLowerCase() && /moistur|hydrat|cream|lotion|baume/.test(p.name.toLowerCase())) : []
  const related = [...complementary, ...products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id && !complementary.some((c) => c.id === p.id))].slice(0, 4)
  const soldOut = product.stock <= 0
  const inferredSize = product.name.match(/\b\d+(?:[.,]\d+)?\s?(?:ml|mL|l|g|kg|oz|fl\.?\s?oz|pcs?|pack|unités?)\b/i)?.[0]
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const alternateCandidates = getSecondaryImageCandidates(product)
  const galleryImages = [
    { src: product.image, alt: product.name, label: lang === 'fr' ? 'Emballage' : 'Packaging' },
    ...(product.galleryImages ?? []).map((image) => ({ src: image.src, alt: l(image.alt), label: l(image.label) })),
    ...alternateCandidates.map((src, index) => ({
      src,
      alt: `${product.name} — ${lang === 'fr' ? 'vue complémentaire' : 'alternate view'} ${index + 1}`,
      label: lang === 'fr' ? `Vue complémentaire ${index + 1}` : `Additional view ${index + 1}`,
    })),
  ].filter((image, index, all) => all.findIndex((candidate) => candidate.src === image.src) === index).slice(0, 6)
  const hasAlternate = galleryImages.length > 1
  const selectedImage = galleryImages[Math.min(activeImage, galleryImages.length - 1)] ?? galleryImages[0]

  const toggleWishlist = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('glowmora_wishlist') || '[]') as string[]
      const next = isWishlisted ? saved.filter((savedId) => savedId !== product.id) : [...saved.filter((savedId) => savedId !== product.id), product.id]
      window.localStorage.setItem('glowmora_wishlist', JSON.stringify(next))
      setIsWishlisted(!isWishlisted)
      toast.success(lang === 'fr' ? (isWishlisted ? 'Retiré des favoris' : 'Ajouté aux favoris') : (isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'))
    } catch {
      toast.error(lang === 'fr' ? 'Impossible de mettre à jour les favoris.' : 'Could not update wishlist.')
    }
  }

  const add = (goToCart = false) => {
    if (requiresSkinType && !skinType) {
      toast.error(lang === 'fr' ? 'Veuillez sélectionner votre type de peau avant de continuer.' : 'Please select your skin type before continuing.')
      return
    }
    if (requiresSkinType && skinType) window.localStorage.setItem('glowmora_skin_type', skinType)
    addToCart(product.id, qty)
    if (goToCart) router.push('/cart')
    else toast.success(t('added'), { description: `${qty} × ${product.name}` })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground">
        <Link href="/" className="hover:text-foreground">{t('home')}</Link>
        <ChevronRight className="size-3" aria-hidden="true" />
        {category ? (
          <>
            <Link href={`/shop?category=${category.id}`} className="hover:text-foreground">{l(category.name)}</Link>
            <ChevronRight className="size-3" aria-hidden="true" />
          </>
        ) : null}
        <span className="truncate text-foreground" aria-current="page">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="animate-in fade-in duration-500">
          <div className="glow-product-media relative aspect-square overflow-hidden rounded-sm">
            {activeImage === 0 ? (
              <ProductImage
                src={product.image}
                alt={product.name}
                fallbackSources={alternateCandidates}
                fallbackSrc={getProductFallbackImage(product)}
                className="glow-product-image size-full object-contain p-5 md:p-8"
                priority
              />
            ) : (
              <img
                src={selectedImage.src}
                referrerPolicy="no-referrer"
                alt={selectedImage.alt}
                onError={() => setActiveImage(0)}
                className="glow-product-image size-full object-contain p-5 md:p-8"
              />
            )}
            {discount > 0 ? (
              <span className="absolute left-4 top-4 bg-foreground px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-background">-{discount}%</span>
            ) : null}
            {hasAlternate ? (
              <span className="absolute bottom-4 right-4 bg-background/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground backdrop-blur">
                {String(activeImage + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}
              </span>
            ) : null}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Galerie produit">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-pressed={activeImage === index}
                className={`group overflow-hidden border p-2 text-left transition-colors ${activeImage === index ? 'border-foreground' : 'border-border hover:border-foreground/50'}`}
              >
                <span className="block aspect-[4/3] overflow-hidden bg-[#f5f1e9]">
                  <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(event) => { event.currentTarget.closest('button')?.classList.add('hidden') }}
                  className="size-full object-contain p-1"
                />
                </span>
                <span className="mt-2 block text-[10px] uppercase tracking-widest text-muted-foreground">{image.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Link href={`/shop?q=${encodeURIComponent(product.brand)}`} className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">
            {product.brand}
          </Link>
          <div className="mt-3 flex items-start justify-between gap-4">
            <h1 className="font-serif text-4xl leading-tight text-balance md:text-5xl">{product.name}</h1>
            <button type="button" onClick={toggleWishlist} aria-pressed={isWishlisted} aria-label={lang === 'fr' ? (isWishlisted ? 'Retirer des favoris' : 'Ajouter aux favoris') : (isWishlisted ? 'Remove from wishlist' : 'Add to wishlist')} className="mt-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-muted">
              <Heart className={`size-5 transition-colors ${isWishlisted ? 'fill-current text-rose-600' : 'text-foreground'}`} />
            </button>
          </div>
          <a href="#reviews" className="mt-4 flex w-fit items-center gap-2 text-sm hover:underline underline-offset-4">
            {count > 0 ? (
              <>
                <Stars value={avg} label={t('outOf5', { n: avg.toFixed(1) })} />
                <span className="font-medium tabular-nums">{avg.toFixed(1)}</span>
                <span className="text-[10px] uppercase tracking-wider">{t('rating')}</span>
                <span className="text-muted-foreground">· {t('reviewsCount', { n: count })}</span>
                {isSample ? <span className="text-[9px] uppercase tracking-wider text-amber-700 dark:text-amber-400">{lang === 'fr' ? 'Avis illustratifs' : 'Sample reviews'}</span> : null}
              </>
            ) : <span className="text-muted-foreground">{t('noReviews')}</span>}
          </a>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-semibold">{formatPrice(product.price, lang)}</span>
            {product.oldPrice ? <span className="text-lg text-muted-foreground line-through">{formatPrice(product.oldPrice, lang)}</span> : null}
            {product.size || inferredSize ? <span className="border border-border px-2.5 py-1 text-xs text-muted-foreground">{product.size || inferredSize}</span> : null}
          </div>

          <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">{getShortProductDescription(product, lang)}</p>

          <p className="mt-6 text-sm font-medium">
            {soldOut ? (
              <span className="text-destructive">{t('outOfStock')}</span>
            ) : product.stock < 10 ? (
              t('lowStock', { n: product.stock })
            ) : (
              <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />{t('inStock')}</span>
            )}
          </p>

          {requiresSkinType ? (
          <section className="mt-6 rounded-sm border border-[#e8ddcf] bg-[#f8f4ed] p-4 text-[#3e342a] dark:border-[#4b4136] dark:bg-[#28241f] dark:text-[#f4ede3]" aria-labelledby="product-skin-type">
            <label id="product-skin-type" htmlFor="product-skin-select" className="block text-sm font-semibold">
              {lang === 'fr' ? 'Quel est votre type de peau ?' : 'What is your skin type?'}
            </label>
            <p className="mt-1 text-xs text-[#75685a] dark:text-[#c9bdae]">
              {lang === 'fr' ? 'Sélectionnez votre type de peau avant d’ajouter ce produit au panier.' : 'Choose your skin type before adding this product to your cart.'}
            </p>
            <select
              id="product-skin-select"
              value={skinType}
              onChange={(event) => setSkinType(event.target.value as SkinType | '')}
              className="mt-3 h-12 w-full border border-[#d8c9b7] bg-white px-3 text-sm text-[#3e342a] outline-none focus:border-[#9d8060] dark:border-[#51463a] dark:bg-[#332d26] dark:text-[#f4ede3]"
              required
            >
              <option value="" disabled>{lang === 'fr' ? 'Choisir mon type de peau' : 'Select my skin type'}</option>
              <option value="oily">{lang === 'fr' ? 'Peau grasse' : 'Oily skin'}</option>
              <option value="dry">{lang === 'fr' ? 'Peau sèche' : 'Dry skin'}</option>
              <option value="combination">{lang === 'fr' ? 'Peau mixte' : 'Combination skin'}</option>
              <option value="sensitive">{lang === 'fr' ? 'Peau sensible' : 'Sensitive skin'}</option>
            </select>
          </section>
          ) : null}

          <div className="mt-6">
            <div className="mb-3 flex h-12 w-fit items-center border" role="group" aria-label={t('quantity')}>
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1 || soldOut} aria-label={t('decrease')} className="flex h-full w-12 items-center justify-center hover:bg-muted disabled:opacity-40">
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-medium" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(product.stock, q + 1))} disabled={qty >= product.stock || soldOut} aria-label={t('increase')} className="flex h-full w-12 items-center justify-center hover:bg-muted disabled:opacity-40">
                <Plus className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled={soldOut || (requiresSkinType && !skinType)} onClick={() => add()} className="h-12 w-full border border-foreground bg-foreground px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-85 disabled:opacity-40 sm:text-xs sm:tracking-[0.16em]">
                {soldOut ? t('outOfStock') : t('addToCart')}
              </button>
              <button type="button" disabled={soldOut || (requiresSkinType && !skinType)} onClick={() => add(true)} className="h-12 w-full border border-foreground px-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-foreground hover:text-background disabled:opacity-40 sm:text-xs sm:tracking-[0.16em]">
                {t('buyNow')}
              </button>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 border-t pt-6 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><Truck className="size-4" aria-hidden="true" />{t('freeShippingNote')}</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4" aria-hidden="true" />{t('authenticNote')}</li>
            <li className="flex items-center gap-2"><RotateCcw className="size-4" aria-hidden="true" />{t('returnsNote')}</li>
          </ul>
          {deliveryWindow ? <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground"><Truck className="mt-0.5 size-4 shrink-0" aria-hidden="true" /><span>{lang === 'fr' ? 'Livraison estimée au' : 'Estimated delivery to'} <strong className="font-medium text-foreground">{countryName}</strong> : <strong className="font-medium text-foreground">{deliveryWindow}</strong>. <span className="text-xs">{lang === 'fr' ? 'Estimation indicative, selon le transporteur et la disponibilité.' : 'Indicative estimate, subject to carrier and stock availability.'}</span></span></p> : null}
        </div>
      </div>


      {hasProductDetails ? (
      <section className="mt-16 border-t border-border pt-10">
        <div className="mb-7 max-w-3xl">
          <h2 className="font-serif text-3xl">{lang === 'fr' ? 'Détails du produit' : 'Product details'}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {lang === 'fr'
              ? 'Retrouvez les informations utiles, les conseils d’utilisation et les caractéristiques disponibles pour ce produit.'
              : 'Find useful product information, directions and the available product characteristics.'}
          </p>
        </div>
        {requiresSkinType ? (
          <div className="mb-6 grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
            <article className="rounded-sm border border-[#e8ddcf] bg-[#f8f4ed] p-5 dark:border-[#51483d] dark:bg-[#29251f]">
              <span className="mb-3 inline-flex size-9 items-center justify-center rounded-full bg-white/80 text-[#987b59] dark:bg-black/20"><Sparkles className="size-4" /></span>
              <h3 className="text-xs font-semibold uppercase tracking-wider">{lang === 'fr' ? 'Objectif du soin pour la peau' : 'What this product does for skin'}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5f5144] dark:text-[#e4d8c9]">{getSkincarePurpose(product, lang)}</p>
            </article>
          </div>
        ) : null}
        <div className="grid gap-8 rounded-sm border border-border bg-card p-5 sm:p-6 md:grid-cols-2">
          <dl className="grid grid-cols-2 gap-x-5 gap-y-6 text-sm">
            {product.size || inferredSize ? <div><dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{lang === 'fr' ? 'Format' : 'Size'}</dt><dd className="mt-1 font-medium">{product.size || inferredSize}</dd></div> : null}
            {product.countryOfOrigin ? <div><dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{lang === 'fr' ? 'Pays d’origine' : 'Country of origin'}</dt><dd className="mt-1 font-medium">{product.countryOfOrigin}</dd></div> : null}
            <div><dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{lang === 'fr' ? 'Catégorie' : 'Category'}</dt><dd className="mt-1 font-medium">{category ? l(category.name) : (lang === 'fr' ? 'Beauté' : 'Beauty')}</dd></div>
            {product.skinTypes?.length ? <div className="col-span-2"><dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{lang === 'fr' ? 'Types de peau' : 'Skin types'}</dt><dd className="mt-2 flex flex-wrap gap-2">{product.skinTypes.map((type) => <span key={type} className="border border-border bg-muted/50 px-3 py-1.5 text-xs">{({ oily: lang === 'fr' ? 'Grasse' : 'Oily', dry: lang === 'fr' ? 'Sèche' : 'Dry', sensitive: lang === 'fr' ? 'Sensible' : 'Sensitive', combination: lang === 'fr' ? 'Mixte' : 'Combination' })[type]}</span>)}</dd></div> : null}
          </dl>
          {product.howToUse ? <div><h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{lang === 'fr' ? 'Conseils d’utilisation' : 'How to use'}</h3><p className="mt-2 text-sm leading-relaxed">{l(product.howToUse)}</p></div> : null}
        </div>
        {product.ingredientsINCI ? (
          <details className="mt-5 rounded-sm border border-border px-5 py-4">
            <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.16em]">{lang === 'fr' ? 'Liste des ingrédients (INCI)' : 'Ingredients (INCI)'}</summary>
            <p className="mt-4 break-words text-sm leading-7 text-muted-foreground">{product.ingredientsINCI}</p>
            {product.ingredientsNote ? <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{l(product.ingredientsNote)}</p> : null}
          </details>
        ) : null}
      </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] z-40 border-t border-border bg-background/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.10)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Prix</span>
            <span className="block truncate text-lg font-semibold tabular-nums">{formatPrice(product.price, lang)}</span>
          </div>
          <button type="button" disabled={soldOut || (requiresSkinType && !skinType)} onClick={() => add(true)} className="inline-flex h-12 min-w-[58%] items-center justify-center gap-2 rounded-sm bg-foreground px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-background shadow-sm transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-40">
            <ShoppingBag className="size-4" aria-hidden="true" />
            {soldOut ? t('outOfStock') : t('buyNow')}
          </button>
        </div>
      </div>

      <ReviewSection productId={product.id} />

      {related.length ? (
        <section className="mt-20">
          <h2 className="mb-8 font-serif text-3xl">{isCleanser ? (lang === 'fr' ? 'Complétez votre routine' : 'Complete your routine') : t('relatedProducts')}</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : null}
    </div>
  )
}
