'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { ProductImage } from '@/components/product/product-image'
import { toast } from 'sonner'
import { Stars } from '@/components/stars'
import { formatPrice, useT } from '@/lib/i18n'
import { addToCart, getDisplayRating, useDB } from '@/lib/store'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  const { t, l, lang } = useT()
  const [showSecondary, setShowSecondary] = useState(false)
  const [secondaryFailed, setSecondaryFailed] = useState(false)
  // Sephora's gallery uses alt01-zoom for its first alternate product image.
  // Other catalogues can provide a verified secondaryImage explicitly.
  const secondaryImage = product.secondaryImage || (
    /-main-zoom\.(?:jpg|jpeg|png|webp)(?:\?|$)/i.test(product.image)
      ? product.image.replace(/-main-zoom(?=\.(?:jpg|jpeg|png|webp)(?:\?|$))/i, '-alt01-zoom')
      : ''
  )
  const hasSecondaryImage = Boolean(secondaryImage) && !secondaryFailed
  const { reviews, categories } = useDB()
  const { avg: displayedRating, count, isSample } = getDisplayRating(reviews, product.id, product.demoRating ?? 4.5)
  const category = categories.find((c) => c.id === product.categoryId)
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const soldOut = product.stock <= 0

  return (
    <article className="glow-product-card group flex flex-col">
      <div
        className="glow-product-media relative aspect-square overflow-hidden rounded-sm bg-white"
        onMouseEnter={() => { if (hasSecondaryImage) setShowSecondary(true) }}
        onMouseLeave={() => setShowSecondary(false)}
        onFocusCapture={() => { if (hasSecondaryImage) setShowSecondary(true) }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setShowSecondary(false)
        }}
      >
        <Link
          href={`/product/${product.id}`}
          className="absolute inset-0 block"
          aria-label={product.name}
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            className={`glow-product-image absolute inset-0 size-full object-contain p-3 transition-[opacity,transform] duration-500 ease-in-out sm:p-5 ${hasSecondaryImage && showSecondary ? 'scale-[1.015] opacity-0' : 'scale-100 opacity-100'}`}
          />
          {hasSecondaryImage ? (
            <img
              src={secondaryImage}
              alt={`${product.name} — image complémentaire`}
              loading="lazy"
              decoding="async"
              onError={() => setSecondaryFailed(true)}
              className={`glow-product-image absolute inset-0 size-full object-contain p-3 transition-[opacity,transform,filter] duration-500 ease-in-out sm:p-5 ${showSecondary ? 'opacity-100' : 'opacity-0'}`}
            />
          ) : null}
        </Link>
        {hasSecondaryImage ? (
          <button
            type="button"
            onClick={() => setShowSecondary((current) => !current)}
            aria-label={showSecondary ? 'Afficher le produit' : 'Afficher une image complémentaire'}
            aria-pressed={showSecondary}
            className="absolute bottom-2 right-2 z-10 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#493b31] shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493b31] sm:hidden"
          >
            {showSecondary ? 'Produit' : 'Voir les résultats'}
          </button>
        ) : null}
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
        <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-relaxed text-muted-foreground">{l(product.description)}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Stars value={displayedRating} label={t('outOf5', { n: displayedRating.toFixed(1) })} />
          <span className="font-medium tabular-nums">{displayedRating.toFixed(1)}</span>
          <span className="text-[10px] uppercase tracking-wider">Rating</span>
          {count > 0 ? <span>({count} avis)</span> : null}
          {isSample ? <span className="text-[10px] italic">· Avis illustratifs</span> : null}
        </div>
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
