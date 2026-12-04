'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronRight, Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { toast } from 'sonner'
import { PageLoading, PageMessage } from '@/components/page-state'
import { ProductCard } from '@/components/product-card'
import { Stars } from '@/components/stars'
import { ReviewSection } from '@/components/product/review-section'
import { ProductImage } from '@/components/product/product-image'
import { formatPrice, useT } from '@/lib/i18n'
import { addToCart, getDisplayRating, useDB, useHydrated } from '@/lib/store'

export function ProductDetail({ id }: { id: string }) {
  const { t, l, lang } = useT()
  const router = useRouter()
  const hydrated = useHydrated()
  const { products, categories, reviews } = useDB()
  const [qty, setQty] = useState(1)

  const product = products.find((p) => p.id === id)
  if (!product) {
    if (!hydrated) return <PageLoading />
    return <PageMessage title={t('productNotFound')} href="/shop" cta={t('backToShop')} />
  }

  const category = categories.find((c) => c.id === product.categoryId)
  const { avg, count, isSample } = getDisplayRating(reviews, product.id, product.demoRating ?? 0)
  const related = products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4)
  const soldOut = product.stock <= 0
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  const add = (goToCart = false) => {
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
        <div className="glow-product-media relative aspect-square overflow-hidden rounded-sm bg-white animate-in fade-in duration-500">
          <ProductImage src={product.image} alt={product.name} className="glow-product-image size-full object-contain p-5 md:p-8" priority />
          {discount > 0 ? (
            <span className="absolute left-4 top-4 bg-foreground px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-background">-{discount}%</span>
          ) : null}
        </div>

        <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Link href={`/shop?q=${encodeURIComponent(product.brand)}`} className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">
            {product.brand}
          </Link>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-balance md:text-5xl">{product.name}</h1>
          <a href="#reviews" className="mt-4 flex w-fit items-center gap-2 text-sm hover:underline underline-offset-4">
            <Stars value={avg} label={t('outOf5', { n: avg.toFixed(1) })} />
            <span className="font-medium tabular-nums">{avg.toFixed(1)}</span>
            <span className="text-[10px] uppercase tracking-wider">Rating</span>
            <span className="text-muted-foreground">· {t('reviewsCount', { n: count })}{isSample ? ' · aperçu' : ''}</span>
          </a>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-semibold">{formatPrice(product.price, lang)}</span>
            {product.oldPrice ? <span className="text-lg text-muted-foreground line-through">{formatPrice(product.oldPrice, lang)}</span> : null}
          </div>

          <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">{l(product.description)}</p>

          <p className="mt-6 text-sm font-medium">
            {soldOut ? (
              <span className="text-destructive">{t('outOfStock')}</span>
            ) : product.stock < 10 ? (
              t('lowStock', { n: product.stock })
            ) : (
              <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />{t('inStock')}</span>
            )}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="flex h-12 items-center border" role="group" aria-label={t('quantity')}>
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1 || soldOut} aria-label={t('decrease')} className="flex h-full w-12 items-center justify-center hover:bg-muted disabled:opacity-40">
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-medium" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(product.stock, q + 1))} disabled={qty >= product.stock || soldOut} aria-label={t('increase')} className="flex h-full w-12 items-center justify-center hover:bg-muted disabled:opacity-40">
                <Plus className="size-4" />
              </button>
            </div>
            <button type="button" disabled={soldOut} onClick={() => add()} className="h-12 flex-1 bg-foreground px-6 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85 disabled:opacity-40">
              {soldOut ? t('outOfStock') : t('addToCart')}
            </button>
          </div>
          <button type="button" disabled={soldOut} onClick={() => add(true)} className="mt-3 h-12 border border-foreground text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background disabled:opacity-40">
            {t('buyNow')}
          </button>

          <ul className="mt-8 grid gap-3 border-t pt-6 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><Truck className="size-4" aria-hidden="true" />{t('freeShippingNote')}</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4" aria-hidden="true" />{t('authenticNote')}</li>
            <li className="flex items-center gap-2"><RotateCcw className="size-4" aria-hidden="true" />{t('returnsNote')}</li>
          </ul>
        </div>
      </div>

      <ReviewSection productId={product.id} />

      {related.length ? (
        <section className="mt-20">
          <h2 className="mb-8 font-serif text-3xl">{t('relatedProducts')}</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : null}
    </div>
  )
}
