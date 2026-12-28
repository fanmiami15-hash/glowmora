'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, PackageCheck, Truck, CheckCircle2 } from 'lucide-react'
import { StatusBadge } from '@/components/order/status-badge'
import { formatDate, formatPrice, useT } from '@/lib/i18n'
import type { OrderStatus } from '@/lib/types'

type TrackedOrder = {
  id: string
  invoiceNumber: string
  createdAt: string
  status: OrderStatus
  total: number
  currency: string
}

export function OrderTrackingView() {
  const { lang } = useT()
  const [invoice, setInvoice] = useState('')
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState<TrackedOrder | null>(null)
  const [searched, setSearched] = useState(false)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const fr = lang === 'fr'

  const stages = [
    { id: 'paid', label: fr ? 'Commande confirmée' : 'Order confirmed', icon: CheckCircle2 },
    { id: 'processing', label: fr ? 'En préparation' : 'Preparing', icon: PackageCheck },
    { id: 'shipped', label: fr ? 'Expédiée' : 'Shipped', icon: Truck },
    { id: 'delivered', label: fr ? 'Livrée' : 'Delivered', icon: CheckCircle2 },
  ]
  const stageIndex = order ? stages.findIndex((stage) => stage.id === order.status) : -1

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setSearching(true)
    setSearched(true)
    setError('')
    setOrder(null)
    try {
      const response = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoiceNumber: invoice, email }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Order not found')
      setOrder(data as TrackedOrder)
    } catch (err) {
      setError(err instanceof Error ? err.message : (fr ? 'Une erreur est survenue.' : 'Something went wrong.'))
    } finally {
      setSearching(false)
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <div className="text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#f1e8dc] text-[#8c7357]"><PackageCheck className="size-7" /></span>
        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#987b59]">Glowmora</p>
        <h1 className="mt-2 font-serif text-4xl">{fr ? 'Suivre ma commande' : 'Track your order'}</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {fr ? 'Saisissez le numéro de commande et l’adresse e-mail utilisée lors de l’achat.' : 'Enter your order number and the email address used at checkout.'}
        </p>
      </div>

      <form onSubmit={submit} className="mt-9 grid gap-4 rounded-xl border border-[#e8ddcf] bg-[#fbf9f5] p-5 md:grid-cols-2 md:p-7 dark:border-[#51483d] dark:bg-[#29251f]">
        <label className="text-sm font-medium">
          {fr ? 'Numéro de commande' : 'Order number'}
          <input required value={invoice} onChange={(event) => { setInvoice(event.target.value); setSearched(false); setOrder(null) }} placeholder="GM-2026-1A2B3C4D" className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-[#a88c69]" />
        </label>
        <label className="text-sm font-medium">
          {fr ? 'Adresse e-mail' : 'Email address'}
          <input required type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSearched(false); setOrder(null) }} placeholder="nom@exemple.com" className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-[#a88c69]" />
        </label>
        <button type="submit" disabled={searching} className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#a88c69] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#8e7353] disabled:opacity-60 md:col-span-2">
          <Search className="size-4" /> {searching ? (fr ? 'Recherche…' : 'Searching…') : (fr ? 'Rechercher ma commande' : 'Find my order')}
        </button>
      </form>

      {searched && error ? (
        <p role="alert" className="mt-6 rounded-md border border-amber-500/30 bg-amber-500/5 p-4 text-center text-sm">{error}</p>
      ) : null}

      {order ? (
        <section className="mt-8 rounded-xl border border-[#e8ddcf] p-5 md:p-7 dark:border-[#51483d]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
            <div><p className="text-xs text-muted-foreground">{fr ? 'Commande' : 'Order'}</p><h2 className="mt-1 text-xl font-semibold">{order.invoiceNumber}</h2><p className="mt-1 text-xs text-muted-foreground">{formatDate(order.createdAt, lang)}</p></div>
            <StatusBadge status={order.status} />
          </div>
          {order.status === 'cancelled' ? (
            <p className="py-6 text-sm text-destructive">{fr ? 'Cette commande a été annulée.' : 'This order was cancelled.'}</p>
          ) : order.status === 'pending' ? (
            <p className="py-6 text-sm text-muted-foreground">{fr ? 'En attente de confirmation du paiement.' : 'Waiting for payment confirmation.'}</p>
          ) : (
            <ol className="grid gap-4 py-7 sm:grid-cols-4">
              {stages.map((stage, index) => {
                const Icon = stage.icon
                const active = index <= stageIndex
                return <li key={stage.id} className={`flex items-center gap-3 text-xs ${active ? 'text-[#8b7153]' : 'text-muted-foreground'} sm:flex-col sm:text-center`}>
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${active ? 'bg-[#eee4d7]' : 'bg-muted'}`}><Icon className="size-5" /></span>
                  <span className="font-medium">{stage.label}</span>
                </li>
              })}
            </ol>
          )}
          <div className="flex items-center justify-between border-t pt-5 text-sm"><span className="text-muted-foreground">Total</span><strong>{formatPrice(order.total, lang)}</strong></div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/shop" className="inline-flex h-10 items-center border px-4 text-xs font-semibold uppercase tracking-wider hover:bg-muted">{fr ? 'Continuer mes achats' : 'Continue shopping'}</Link>
          </div>
        </section>
      ) : null}
      <p className="mt-6 text-center text-[11px] leading-relaxed text-muted-foreground">
        {fr ? 'Le suivi est consulté directement depuis notre base de données sécurisée.' : 'Tracking is retrieved directly from our secure database.'}
      </p>
    </main>
  )
}
