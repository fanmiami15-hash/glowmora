'use client'

import { formatPrice, useT } from '@/lib/i18n'
import { FREE_SHIPPING_THRESHOLD } from '@/lib/store'

export function OrderSummary({
  subtotal,
  shipping,
  total,
  children,
}: {
  subtotal: number
  shipping: number
  total: number
  children?: React.ReactNode
}) {
  const { t, lang } = useT()
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  return (
    <div className="flex flex-col gap-5 bg-muted/60 p-6 md:p-8">
      <h2 className="font-serif text-2xl">{t('orderSummary')}</h2>
      <div>
        <p className="text-sm">
          {remaining > 0 ? t('freeShippingHint', { amount: formatPrice(remaining, lang) }) : t('freeShippingReached')}
        </p>
        <div className="mt-2 h-1 bg-border" aria-hidden="true">
          <div className="h-full bg-foreground transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <dl className="flex flex-col gap-3 border-t pt-5 text-sm">
        <div className="flex justify-between">
          <dt>{t('subtotal')}</dt>
          <dd>{formatPrice(subtotal, lang)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>{t('shipping')}</dt>
          <dd>{shipping === 0 ? t('free') : formatPrice(shipping, lang)}</dd>
        </div>
        <div className="flex justify-between border-t pt-3 text-base font-semibold">
          <dt>{t('total')}</dt>
          <dd>{formatPrice(total, lang)}</dd>
        </div>
      </dl>
      {children}
    </div>
  )
}
