'use client'

import { useEffect, useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input, Select } from '@/components/field'
import { ProductCard } from '@/components/product-card'
import { Stars } from '@/components/stars'
import { useT } from '@/lib/i18n'
import { getRating, useDB } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { SkinType } from '@/lib/types'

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
  const { products, categories, reviews, exchangeRate, currency } = useDB()
  const [query, setQuery] = useState(initialQuery)
  const [cats, setCats] = useState<string[]>(initialCategory ? [initialCategory] : [])
  const [brands, setBrands] = useState<string[]>(initialBrand ? [initialBrand] : [])
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType | ''>('')
  const [skinChoiceReady, setSkinChoiceReady] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem('glowmora_skin_type')
    if (saved === 'oily' || saved === 'dry' || saved === 'sensitive' || saved === 'combination') {
      setSelectedSkinType(saved)
    }
    setSkinChoiceReady(true)
  }, [])

  const chooseSkinType = (value: SkinType | '') => {
    setSelectedSkinType(value)
    if (value) window.localStorage.setItem('glowmora_skin_type', value)
    else window.localStorage.removeItem('glowmora_skin_type')
  }
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [promoOnly, setPromoOnly] = useState(initialPromo)
  const [sort, setSort] = useState<Sort>(SORTS.includes(initialSort as Sort) ? (initialSort as Sort) : 'featured')
  const [showFilters, setShowFilters] = useState(false)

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
        if (brands.length && !brands.includes(p.brand)) return false
        if (selectedSkinType && !p.skinTypes?.includes(selectedSkinType)) return false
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
  }, [products, reviews, categories, query, cats, brands, selectedSkinType, minPrice, maxPrice, minRating, promoOnly, sort, exchangeRate])

  const toggle = (list: string[], value: string, set: (v: string[]) => void) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  const reset = () => {
    setQuery('')
    setCats([])
    setBrands([])
    chooseSkinType('')
    setMinPrice('')
    setMaxPrice('')
    setMinRating(0)
    setPromoOnly(false)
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


      <section className="mb-8 rounded-2xl border border-[#e8ddcf] bg-[#f8f4ed] p-5 text-[#3e342a] shadow-sm dark:border-[#4b4136] dark:bg-[#28241f] dark:text-[#f4ede3]" aria-labelledby="skin-match-title">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9b8061]">{lang === 'fr' ? 'Routine personnalisée' : 'Personalised skincare'}</p>
            <h2 id="skin-match-title" className="mt-1 font-serif text-2xl md:text-3xl">{lang === 'fr' ? 'Quel est votre type de peau ?' : 'What is your skin type?'}</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#75685a] dark:text-[#c9bdae]">{lang === 'fr' ? 'Choisissez votre type de peau pour voir les soins qui lui correspondent.' : 'Choose your skin type to see skincare products suited to it.'}</p>
          </div>
          {selectedSkinType ? <button type="button" onClick={() => chooseSkinType('')} className="mt-2 self-start text-xs font-semibold underline underline-offset-4 md:mt-0">{lang === 'fr' ? 'Voir tous les produits' : 'Show all products'}</button> : null}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {([
            { value: 'oily', fr: 'Peau grasse', en: 'Oily skin', descFr: 'Brillance & pores', descEn: 'Shine & pores' },
            { value: 'dry', fr: 'Peau sèche', en: 'Dry skin', descFr: 'Confort & nutrition', descEn: 'Comfort & moisture' },
            { value: 'combination', fr: 'Peau mixte', en: 'Combination skin', descFr: 'Zone T & joues', descEn: 'T-zone & cheeks' },
            { value: 'sensitive', fr: 'Peau sensible', en: 'Sensitive skin', descFr: 'Douceur & apaisement', descEn: 'Gentle & soothing' },
          ] as const).map((skin) => (
            <button key={skin.value} type="button" aria-pressed={selectedSkinType === skin.value} onClick={() => chooseSkinType(skin.value)}
              className={cn('min-h-24 rounded-xl border px-3 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#b59b7b] hover:shadow-sm',
                selectedSkinType === skin.value ? 'border-[#9d8060] bg-white shadow-sm ring-1 ring-[#b59b7b] dark:bg-[#3a3229]' : 'border-[#e4d8c9] bg-white/70 dark:border-[#51463a] dark:bg-[#332d26]')}>
              <span className="block text-sm font-semibold">{lang === 'fr' ? skin.fr : skin.en}</span>
              <span className="mt-1 block text-[11px] text-[#8b7b69] dark:text-[#c9bdae]">{lang === 'fr' ? skin.descFr : skin.descEn}</span>
              {selectedSkinType === skin.value ? <span className="mt-2 block text-[10px] font-semibold uppercase tracking-wider text-[#947655]">{lang === 'fr' ? 'Sélectionné' : 'Selected'}</span> : null}
            </button>
          ))}
        </div>
        {selectedSkinType ? <p className="mt-4 text-xs text-[#75685a] dark:text-[#c9bdae]" aria-live="polite">{lang === 'fr' ? 'Les résultats affichés correspondent aux produits dont la compatibilité avec ce type de peau est renseignée.' : 'Results are limited to products with recorded suitability for this skin type.'}</p> : null}
      </section>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside
          className={cn('w-full shrink-0 flex-col gap-7 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm lg:sticky lg:top-36 lg:flex lg:max-h-[calc(100vh-10rem)] lg:w-64 lg:self-start lg:overflow-y-auto', showFilters ? 'flex' : 'hidden')}
          aria-label={t('filters')}
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-serif text-xl">{t('filters')}</h2>
            <span className="text-xs tabular-nums text-muted-foreground">
              {cats.length + brands.length + (selectedSkinType ? 1 : 0) + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0) + (minRating ? 1 : 0) + (promoOnly ? 1 : 0)}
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
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{lang === 'fr' ? 'Type de peau' : 'Skin type'}</legend>
            {([
              { value: 'oily', fr: 'Peau grasse', en: 'Oily skin' },
              { value: 'dry', fr: 'Peau sèche', en: 'Dry skin' },
              { value: 'sensitive', fr: 'Peau sensible', en: 'Sensitive skin' },
              { value: 'combination', fr: 'Peau mixte', en: 'Combination skin' },
            ] as const).map((skin) => (
              <label key={skin.value} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="radio" name="skin-type-filter" className={checkbox} checked={selectedSkinType === skin.value} onChange={() => chooseSkinType(skin.value)} />
                <span>{lang === 'fr' ? skin.fr : skin.en}</span>
                <span className="ml-auto text-xs tabular-nums text-muted-foreground">{products.filter((product) => product.skinTypes?.includes(skin.value)).length}</span>
              </label>
            ))}
            <button type="button" onClick={() => chooseSkinType('')} className="self-start text-xs text-muted-foreground underline underline-offset-4">{lang === 'fr' ? 'Tous les types' : 'All types'}</button>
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

          {!skinChoiceReady ? (
            <div className="py-16 text-center text-sm text-muted-foreground">{lang === 'fr' ? 'Chargement de vos préférences…' : 'Loading your preferences…'}</div>
          ) : results.length === 0 ? (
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
