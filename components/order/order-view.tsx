'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Download, Printer } from 'lucide-react'
import { PageLoading, PageMessage } from '@/components/page-state'
import { StatusBadge } from '@/components/order/status-badge'
import { downloadInvoice } from '@/lib/invoice'
import { formatDate, formatPrice, useT } from '@/lib/i18n'
import { getCurrentUser, useDB, useHydrated } from '@/lib/store'
import type { Order } from '@/lib/types'

export function OrderView({ id, success, sessionId }: { id: string; success: boolean; sessionId?: string }) {
  const { t, lang } = useT()
  const hydrated = useHydrated()
  const db = useDB()
  const user = getCurrentUser(db)
  const [serverOrder, setServerOrder] = useState<Order | null>(null)
  const [serverLoading, setServerLoading] = useState(Boolean(sessionId))
  const [serverError, setServerError] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (!sessionId) return
    let active = true
    setServerLoading(true)
    fetch(`/api/orders/${encodeURIComponent(id)}?session_id=${encodeURIComponent(sessionId)}`, { cache: 'no-store' })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Order lookup failed')
        return data as Order
      })
      .then((data) => {
        if (active) setServerOrder(data)
      })
      .catch(() => {
        if (active) setServerError(true)
      })
      .finally(() => {
        if (active) setServerLoading(false)
      })
    return () => { active = false }
  }, [id, sessionId])

  if (!hydrated || serverLoading) return <PageLoading />
  const order = sessionId ? serverOrder : db.orders.find((item) => item.id === id) || null
  if (!order || serverError || (!sessionId && order.userId !== user?.id && order.userId !== `guest:${order.shippingInfo.email.toLowerCase()}` && user?.role !== 'admin')) {
    return <PageMessage title={t('orderNotFound')} href="/shop" cta={t('continueShopping')} />
  }

  const info = order.shippingInfo
  const isPaid = order.status !== 'pending' && order.status !== 'cancelled'
  const download = async () => {
    setDownloading(true)
    try {
      await downloadInvoice(order, lang)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      {success ? (
        <div className="mb-10 flex flex-col items-center gap-3 text-center animate-in fade-in zoom-in-95 duration-700 print:hidden">
          {isPaid ? <CheckCircle2 className="size-14 text-emerald-600" aria-hidden="true" /> : <span className="size-10 animate-spin rounded-full border-2 border-amber-600 border-t-transparent" aria-hidden="true" />}
          <h1 className="font-serif text-4xl">{isPaid ? t('orderConfirmed') : (lang === 'fr' ? 'Paiement en cours de confirmation' : 'Payment confirmation pending')}</h1>
          <p className="max-w-md text-muted-foreground">
            {isPaid
              ? t('orderConfirmedHint', { email: info.email })
              : (lang === 'fr' ? 'Votre commande est enregistrée. Stripe confirme encore le paiement ; actualisez cette page dans quelques instants.' : 'Your order is saved. Stripe is still confirming the payment; refresh this page in a moment.')}
          </p>
        </div>
      ) : null}

      <div className="mb-4 flex flex-wrap justify-end gap-2 print:hidden">
        <button type="button" onClick={() => window.print()} className="inline-flex h-11 items-center gap-2 border px-5 text-xs font-semibold uppercase tracking-widest hover:bg-muted">
          <Printer className="size-4" aria-hidden="true" /> {t('printInvoice')}
        </button>
        {isPaid ? (
          <button type="button" onClick={download} disabled={downloading} className="inline-flex h-11 items-center gap-2 bg-foreground px-5 text-xs font-semibold uppercase tracking-widest text-background hover:opacity-85 disabled:opacity-60">
            <Download className="size-4" aria-hidden="true" /> {t('downloadInvoice')}
          </button>
        ) : null}
      </div>

      <article className="border bg-background p-6 md:p-10" aria-label={t('invoice')}>
        <header className="flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row">
          <div>
            <p className="font-serif text-3xl tracking-[0.2em]">GLOWMORA</p>
            <p className="mt-2 text-xs text-muted-foreground">support@glowmora.com</p>
          </div>
          <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1 text-sm sm:text-right">
            <dt className="text-muted-foreground">{t('invoiceNumber')}</dt>
            <dd className="font-medium">{order.invoiceNumber}</dd>
            <dt className="text-muted-foreground">{t('date')}</dt>
            <dd>{formatDate(order.createdAt, lang)}</dd>
            <dt className="text-muted-foreground">{t('status')}</dt>
            <dd><StatusBadge status={order.status} /></dd>
          </dl>
        </header>

        <div className="grid gap-6 border-b py-8 sm:grid-cols-2">
          <div>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t('billedTo')}</h2>
            <p className="font-medium">{info.fullName}</p>
            <p className="text-sm">{info.address}</p>
            <p className="text-sm">{info.postalCode} {info.city}, {info.country}</p>
            <p className="text-sm">{info.email} · {info.phone}</p>
          </div>
          <div>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t('paymentMethod')}</h2>
            {isPaid ? (
              <>
                <p className="text-sm">{order.payment.brand} •••• {order.payment.last4}</p>
                <p className="mt-1 break-all text-xs text-muted-foreground">{t('transaction')}: {order.payment.transactionId}</p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{lang === 'fr' ? 'En attente de confirmation par Stripe.' : 'Awaiting Stripe confirmation.'}</p>
            )}
          </div>
        </div>

        <div className="overflow-x-auto py-6">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="py-3 font-medium">{t('product')}</th>
                <th scope="col" className="py-3 text-right font-medium">{t('unitPrice')}</th>
                <th scope="col" className="py-3 text-right font-medium">{t('qty')}</th>
                <th scope="col" className="py-3 text-right font-medium">{t('lineTotal')}</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.productId} className="border-b">
                  <td className="py-4">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.brand}</p>
                  </td>
                  <td className="py-4 text-right">{formatPrice(item.price, lang)}</td>
                  <td className="py-4 text-right">{item.quantity}</td>
                  <td className="py-4 text-right font-medium">{formatPrice(item.price * item.quantity, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="ml-auto flex max-w-xs flex-col gap-2 text-sm">
          <div className="flex justify-between"><dt>{t('subtotal')}</dt><dd>{formatPrice(order.subtotal, lang)}</dd></div>
          <div className="flex justify-between"><dt>{t('shipping')}</dt><dd>{order.shipping === 0 ? t('free') : formatPrice(order.shipping, lang)}</dd></div>
          <div className="flex justify-between border-t pt-3 text-lg font-semibold"><dt>{t('total')}</dt><dd>{formatPrice(order.total, lang)}</dd></div>
        </dl>
      </article>

      <div className="mt-8 flex justify-center gap-6 text-sm print:hidden">
        <Link href="/track-order" className="underline underline-offset-4">{lang === 'fr' ? 'Suivre ma commande' : 'Track order'}</Link>
        <Link href="/account" className="underline underline-offset-4">{t('myOrders')}</Link>
        <Link href="/shop" className="underline underline-offset-4">{t('continueShopping')}</Link>
      </div>
    </div>
  )
}
