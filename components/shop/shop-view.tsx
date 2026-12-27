'use client'

import { useEffect, useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input, Select } from '@/components/field'
import { ProductCard } from '@/components/product-card'
import { Stars } from '@/components/stars'
import { useT } from '@/lib/i18n'
import { getRating, useDB } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { Product, ProductGalleryImage } from '@/lib/types'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
const SORTS: Sort[] = ['featured', 'price-asc', 'price-desc', 'rating', 'newest']

export function ShopView({
  initialQuery,
  initialCategory,
  initialBrand,
  initialPromo,
  initialSort,
}: {
  initialQuery: string
  initialCategory: string
  initialBrand: string
  initialPromo: boolean
  initialSort: string
}) {
  const { t, l, lang } = useT()
  const { products: localProducts, categories, reviews, exchangeRate, currency } = useDB()
  const [databaseProducts, setDatabaseProducts] = useState<Product[] | null>(null)

  useEffect(() => {
    let active = true
    fetch('/api/catalog/products', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Catalogue indisponible')
        return response.json()
      })
      .then((rows: Array<Record<string, unknown>>) => {
        if (!active || !Array.isArray(rows)) return
        const mapped = rows.map((row): Product => {
          const description = (row.description && typeof row.description === 'object' ? row.description : {}) as { fr?: string; en?: string }
          const gallery = Array.isArray(row.gallery_images) ? row.gallery_images : []
          const galleryImages: ProductGalleryImage[] = gallery.map((item, index) => {
            if (typeof item === 'string') return { src: item, alt: { fr: String(row.name || ''), en: String(row.name || '') }, label: { fr: `Image ${index + 3}`, en: `Image ${index + 3}` } }
            const image = item as Record<string, unknown>
            return { src: String(image.src || ''), alt: (image.alt as ProductGalleryImage['alt']) || { fr: String(row.name || ''), en: String(row.name || '') }, label: (image.label as ProductGalleryImage['label']) || { fr: 'Détail', en: 'Detail' } }
          }).filter((image) => image.src)
          const createdAt = String(row.created_at || new Date(0).toISOString())
          return {
            id: String(row.id), name: String(row.name || ''), brand: String(row.brand || ''),
            categoryId: String(row.category_id || ''), subCategory: row.sub_category === 'skincare' || row.sub_category === 'haircare' ? row.sub_category : undefined,
            price: Number(row.price || 0), oldPrice: row.old_price == null ? undefined : Number(row.old_price),
            description: { fr: String(description.fr || ''), en: String(description.en || description.fr || '') },
            image: String(row.image || '/placeholder.svg'), secondaryImage: row.secondary_image ? String(row.secondary_image) : undefined,
            galleryImages, ingredientsINCI: row.ingredients_inci ? String(row.ingredients_inci) : undefined,
            ingredientsNote: row.ingredients_note as Product['ingredientsNote'], skinTypes: Array.isArray(row.skin_types) ? row.skin_types as Product['skinTypes'] : [],
            size: row.size ? String(row.size) : undefined, countryOfOrigin: row.country_of_origin ? String(row.country_of_origin) : undefined,
            howToUse: row.how_to_use as Product['howToUse'], stock: Number(row.stock || 0),
            isNew: Boolean(row.is_new), isBestseller: Boolean(row.is_bestseller), createdAt,
          }
        }).filter((product) => product.id && product.name)
        const byId = new Map(localProducts.map((product) => [product.id, product]))
        for (const product of mapped) byId.set(product.id, product)
        setDatabaseProducts([...byId.values()])
      })
      .catch(() => {
        if (active) setDatabaseProducts(localProducts)
      })
    return () => { active = false }
  }, [localProducts])

  const products = databaseProducts ?? localProducts
  const [query, setQuery] = useState(initialQuery)
  const [cats, setCats] = useState<string[]>(initialCategory ? [initialCategory] : [])
  const [brands, setBrands] = useState<string[]>(initialBrand ? [initialBrand] : [])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [promoOnly, setPromoOnly] = useState(initialPromo)
  const [sort, setSort] = useState<Sort>(SORTS.includes(initialSort as Sort) ? (initialSort as Sort) : 'featured')
  const [showFilters, setShowFilters] = useState(false)
  const [koreanType, setKoreanType] = useState<'all' | 'skincare' | 'haircare'>('all')

  const allBrands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort(), [products])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const min = minPrice === '' ? -Infinity : Number(minPrice) / exchangeRate
    const max = maxPrice === '' ? Infinity : Number(maxPrice) / exchangeRate
    const list = products
      .map((p) => ({ product: p, rating: getRating(reviews, p.id) }))
      .filter(({ product: p, rating }) => {
        if (q) {
          const cat = categories.find((c) => c.id === p.categoryId)
          const haystack = [p.name, p.brand, cat?.name.fr, cat?.name.en, p.description.fr, p.description.en]
            .join(' ')
            .toLowerCase()
          if (!haystack.includes(q)) return false
        }
        if (cats.length && !cats.includes(p.categoryId)) return false
        if (p.categoryId === 'korean-routine' && koreanType !== 'all' && p.subCategory !== koreanType) return false
        if (brands.length && !brands.includes(p.brand)) return false
        if (p.price < min || p.price > max) return false
        if (minRating && rating.avg < minRating) return false
        if (promoOnly && !(p.oldPrice && p.oldPrice > p.price)) return false
        return true
      })
    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.product.price - b.product.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.product.price - a.product.price)
    if (sort === 'rating') sorted.sort((a, b) => b.rating.avg - a.rating.avg || b.rating.count - a.rating.count)
    if (sort === 'newest') sorted.sort((a, b) => b.product.createdAt.localeCompare(a.product.createdAt))
    if (sort === 'featured') sorted.sort((a, b) => Number(b.product.isBestseller) - Number(a.product.isBestseller))
    return sorted.map((r) => r.product)
  }, [products, reviews, categories, query, cats, brands, minPrice, maxPrice, minRating, promoOnly, sort, exchangeRate, koreanType])

  const toggle = (list: string[], value: string, set: (v: string[]) => void) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  const reset = () => {
    setQuery('')
    setCats([])
    setBrands([])
    setMinPrice('')
    setMaxPrice('')
    setMinRating(0)
    setPromoOnly(false)
    setKoreanType('all')
  }

  const activeCategory = cats.length === 1 ? categories.find((c) => c.id === cats[0]) : undefined
  const activeBrand = brands.length === 1 ? brands[0] : undefined
  const sortLabel: Record<Sort, string> = {
    featured: t('sortFeatured'),
    'price-asc': t('sortPriceAsc'),
    'price-desc': t('sortPriceDesc'),
    rating: t('sortRating'),
    newest: t('sortNewest'),
  }

  const checkbox = 'size-4 cursor-pointer accent-[#b59b7b] focus:ring-2 focus:ring-[#cdb99d]'

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <h1 className="font-serif text-4xl md:text-5xl">{activeBrand || (activeCategory ? l(activeCategory.name) : t('shopTitle'))}</h1>
        <p className="mt-2 text-muted-foreground">
          {activeBrand ? `Discover the ${activeBrand} collection` : initialQuery ? t('searchResultsFor', { q: initialQuery }) : activeCategory ? l(activeCategory.description) : t('shopSubtitle')}
        </p>
      </div>


      <div className="flex flex-col gap-8 lg:flex-row">
        <aside
          className={cn('w-full shrink-0 flex-col gap-7 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm lg:sticky lg:top-36 lg:flex lg:max-h-[calc(100vh-10rem)] lg:w-64 lg:self-start lg:overflow-y-auto', showFilters ? 'flex' : 'hidden')}
          aria-label={t('filters')}
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-serif text-xl">{t('filters')}</h2>
            <span className="text-xs tabular-nums text-muted-foreground">
              {cats.length + brands.length + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0) + (minRating ? 1 : 0) + (promoOnly ? 1 : 0)}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="shop-search" className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t('search')}
            </label>
            <div className="relative">
              <Input id="shop-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} className="pl-9" />
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            </div>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t('category')}</legend>
            {categories.map((c) => (
              <label key={c.id} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" className={checkbox} checked={cats.includes(c.id)} onChange={() => toggle(cats, c.id, setCats)} />
                {l(c.name)}
                <span className="ml-auto text-xs text-muted-foreground">{products.filter((p) => p.categoryId === c.id).length}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">{t('brand')}</legend>
            {allBrands.map((b) => (
              <label key={b} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" className={checkbox} checked={brands.includes(b)} onChange={() => toggle(brands, b, setBrands)} />
                {b}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">{t('price')} ({currency})</legend>
            <div className="flex items-center gap-2">
              <label htmlFor="price-min" className="sr-only">{t('min')}</label>
              <Input id="price-min" type="number" min={0} inputMode="numeric" placeholder={t('min')} value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
              <span aria-hidden="true">–</span>
              <label htmlFor="price-max" className="sr-only">{t('max')}</label>
              <Input id="price-max" type="number" min={0} inputMode="numeric" placeholder={t('max')} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">{t('rating')}</legend>
            {[0, 4, 3].map((r) => (
              <label key={r} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="radio" name="rating" className={checkbox} checked={minRating === r} onChange={() => setMinRating(r)} />
                {r === 0 ? t('anyRating') : (
                  <span className="flex items-center gap-2">
                    <Stars value={r} label={t('outOf5', { n: r })} /> {t('andUp')}
                  </span>
                )}
              </label>
            ))}
          </fieldset>

          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
            <input type="checkbox" className={checkbox} checked={promoOnly} onChange={(e) => setPromoOnly(e.target.checked)} />
            {t('onSaleOnly')}
          </label>

          <button type="button" onClick={reset} className="h-10 border border-border bg-background text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-muted">
            {t('resetFilters')}
          </button>
        </aside>

        <section className="min-w-0 flex-1" aria-live="polite">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowFilters((s) => !s)}
                aria-expanded={showFilters}
                className="inline-flex h-10 items-center gap-2 border border-border bg-secondary px-4 text-xs font-semibold uppercase tracking-widest text-secondary-foreground transition hover:bg-muted lg:hidden"
              >
                {showFilters ? <X className="size-4" /> : <SlidersHorizontal className="size-4" />}
                {showFilters ? t('hideFilters') : t('showFilters')}
              </button>
              <p className="text-sm text-muted-foreground">{t('results', { n: results.length })}</p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="hidden text-sm text-muted-foreground sm:block">{t('sortBy')}</label>
              <Select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-10 w-auto">
                {SORTS.map((s) => (
                  <option key={s} value={s}>{sortLabel[s]}</option>
                ))}
              </Select>
            </div>
          </div>

          {activeCategory?.id === 'korean-routine' ? (
            <div className="mb-7 flex flex-wrap items-center gap-2" aria-label={lang === 'fr' ? 'Filtrer Korean Routine' : 'Filter Korean Routine'}>
              {([
                { id: 'all', label: lang === 'fr' ? 'Tout voir' : 'All products', count: products.filter((p) => p.categoryId === 'korean-routine').length },
                { id: 'skincare', label: 'Skincare', count: products.filter((p) => p.categoryId === 'korean-routine' && p.subCategory === 'skincare').length },
                { id: 'haircare', label: 'Haircare', count: products.filter((p) => p.categoryId === 'korean-routine' && p.subCategory === 'haircare').length },
              ] as const).map((item) => (
                <button key={item.id} type="button" onClick={() => setKoreanType(item.id)} aria-pressed={koreanType === item.id} className={cn('inline-flex h-10 items-center gap-2 border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors', koreanType === item.id ? 'border-[#8e765a] bg-[#8e765a] text-white' : 'border-[#d9cdbd] bg-[#f8f5ef] text-[#554737] hover:border-[#8e765a] dark:border-[#574c40] dark:bg-[#29251f] dark:text-[#eee5d9]')}>
                  {item.label}<span className={cn('text-[10px] tabular-nums', koreanType === item.id ? 'text-white/75' : 'text-muted-foreground')}>{item.count}</span>
                </button>
              ))}
            </div>
          ) : null}

          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <p className="font-serif text-2xl">{t('noResults')}</p>
              <p className="text-muted-foreground">{t('noResultsHint')}</p>
              <button type="button" onClick={reset} className="mt-3 h-11 bg-[#b59b7b] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#967c5e]">
                {t('resetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
              {results.map((p) => (
                <div key={p.id} className="glow-rise">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
