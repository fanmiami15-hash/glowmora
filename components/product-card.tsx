'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { ProductImage } from '@/components/product/product-image'
import { toast } from 'sonner'
import { Stars } from '@/components/stars'
import { formatPrice, useT } from '@/lib/i18n'
import { addToCart, getDisplayRating, useDB } from '@/lib/store'
import { getProductFallbackImage, getSecondaryImageCandidates } from '@/lib/product-images'
import type { Product } from '@/lib/types'
import { getShortProductDescription } from '@/lib/product-copy'

export function ProductCard({ product }: { product: Product }) {
  const { t, l, lang } = useT()
  const { reviews, categories } = useDB()
  const { avg: displayedRating, count, isSample } = getDisplayRating(reviews, product.id, product.demoRating ?? 4.5)
  const category = categories.find((c) => c.id === product.categoryId)
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const soldOut = product.stock <= 0
  const [secondaryImageIndex, setSecondaryImageIndex] = useState(0)
  const secondaryCandidates = getSecondaryImageCandidates(product)
  const secondaryImage = secondaryCandidates[secondaryImageIndex]
  const showSecondaryImage = Boolean(secondaryImage)

  return (
    <article className="glow-product-card group flex flex-col">
      <div
        className="glow-product-media relative aspect-square overflow-hidden"
      >
        <Link
          href={`/product/${product.id}`}
          className="absolute inset-0 block"
          aria-label={product.name}
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            fallbackSources={secondaryCandidates}
            fallbackSrc={getProductFallbackImage(product)}
            className={`glow-product-image glow-product-image-primary absolute inset-0 size-full object-contain p-3 sm:p-5 ${showSecondaryImage ? 'glow-has-secondary' : ''}`}
          />
          {showSecondaryImage ? (
            <img
              src={secondaryImage!}
              referrerPolicy="no-referrer"
              alt={`${product.name} — alternate view`}
              loading="lazy"
              decoding="async"
              onError={() => setSecondaryImageIndex((index) => index + 1 < secondaryCandidates.length ? index + 1 : secondaryCandidates.length)}
              className="glow-product-image glow-product-image-secondary pointer-events-none absolute inset-0 size-full object-contain p-3 sm:p-5"
            />
          ) : null}
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.categoryId === 'gift-sets' ? (
            <span className="inline-flex items-center gap-1 bg-[#f4e8dc] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#604633] shadow-sm">
              {t('giftPackBadge')}
            </span>
          ) : null}
          {product.isNew ? (
            <span className="bg-background px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground">
              {t('new')}
            </span>
          ) : null}
          {discount > 0 ? (
            <span className="bg-foreground px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-background">
              -{discount}%
            </span>
          ) : null}
        </div>
        {soldOut ? (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 text-xs font-semibold uppercase tracking-widest">
            {t('outOfStock')}
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1 sm:mt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] sm:text-[11px] text-muted-foreground">
          {product.brand}
          {category ? <span className="sr-only"> · {l(category.name)}</span> : null}
        </p>
        <Link href={`/product/${product.id}`} className="font-medium leading-snug hover:underline underline-offset-4">
          {product.name}
        </Link>
        <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-relaxed text-muted-foreground">{getShortProductDescription(product, lang)}</p>
        {count > 0 ? (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Stars value={displayedRating} label={t('outOf5', { n: displayedRating.toFixed(1) })} />
            <span className="font-medium tabular-nums">{displayedRating.toFixed(1)}</span>
            <span className="text-[10px] uppercase tracking-wider">{t('rating')}</span>
            <span>({t('reviewsCount', { n: count })})</span>
            {isSample ? <span className="text-[9px] uppercase tracking-wider text-amber-700 dark:text-amber-400">{lang === 'fr' ? 'Avis illustratifs' : 'Sample reviews'}</span> : null}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">{t('noReviews')}</p>
        )}
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-semibold">{formatPrice(product.price, lang)}</span>
          {product.oldPrice ? (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice, lang)}</span>
          ) : null}
        </div>
        <button
          type="button"
          disabled={soldOut}
          onClick={() => {
            addToCart(product.id)
            toast.success(t('added'), { description: product.name })
          }}
          className="mt-3 inline-flex h-9 items-center justify-center gap-2 border border-foreground text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-foreground"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          {soldOut ? t('outOfStock') : t('addToCart')}
        </button>
      </div>
    </article>
  )
}
