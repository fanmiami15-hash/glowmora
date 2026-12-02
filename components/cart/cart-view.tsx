'use client'

import Link from 'next/link'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { OrderSummary } from '@/components/cart/order-summary'
import { PageLoading, PageMessage } from '@/components/page-state'
import { formatPrice, useT } from '@/lib/i18n'
import { getCartTotals, removeFromCart, setCartQuantity, useDB, useHydrated } from '@/lib/store'

export function CartView() {
  const { t, lang } = useT()
  const hydrated = useHydrated()
  const db = useDB()
  const { lines, subtotal, shipping, total } = getCartTotals(db)

  if (!hydrated) return <PageLoading />
  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center">
        <ShoppingBag className="mt-20 size-12 text-muted-foreground" aria-hidden="true" />
        <PageMessage title={t('cartEmpty')} text={t('cartEmptyHint')} href="/shop" cta={t('continueShopping')} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="mb-10 font-serif text-4xl md:text-5xl">
        {t('cartTitle')} <span className="text-lg text-muted-foreground">({lines.reduce((s, l) => s + l.quantity, 0)} {t('items')})</span>
      </h1>
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <ul className="flex flex-col border-t">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4 border-b py-6 animate-in fade-in md:gap-6">
              <Link href={`/product/${product.id}`} className="size-24 shrink-0 overflow-hidden bg-muted md:size-32">
                <img src={product.image || '/placeholder.svg'} alt={product.name} className="size-full object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product.brand}</p>
                    <Link href={`/product/${product.id}`} className="font-medium hover:underline underline-offset-4">
                      {product.name}
                    </Link>
                  </div>
                  <button type="button" onClick={() => removeFromCart(product.id)} aria-label={`${t('remove')} ${product.name}`} className="p-1 text-muted-foreground hover:text-foreground">
                    <X className="size-5" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">{formatPrice(product.price, lang)}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex h-10 items-center border" role="group" aria-label={`${t('quantity')} ${product.name}`}>
                    <button type="button" onClick={() => setCartQuantity(product.id, quantity - 1)} disabled={quantity <= 1} aria-label={t('decrease')} className="flex h-full w-10 items-center justify-center hover:bg-muted disabled:opacity-40">
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                    <button type="button" onClick={() => setCartQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock} aria-label={t('increase')} className="flex h-full w-10 items-center justify-center hover:bg-muted disabled:opacity-40">
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <p className="font-semibold">{formatPrice(product.price * quantity, lang)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="lg:sticky lg:top-44 lg:self-start">
          <OrderSummary subtotal={subtotal} shipping={shipping} total={total}>
            <Link href="/checkout" className="flex h-12 items-center justify-center bg-foreground text-xs font-semibold uppercase tracking-[0.2em] text-background hover:opacity-85">
              {t('checkout')}
            </Link>
            <Link href="/shop" className="text-center text-sm underline underline-offset-4">
              {t('continueShopping')}
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  )
}
