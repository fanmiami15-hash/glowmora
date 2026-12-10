'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, PackageCheck, Truck, CheckCircle2 } from 'lucide-react'
import { StatusBadge } from '@/components/order/status-badge'
import { PageLoading } from '@/components/page-state'
import { formatDate, formatPrice, useT } from '@/lib/i18n'
import { useDB, useHydrated } from '@/lib/store'

export function OrderTrackingView() {
  const { lang } = useT()
  const db = useDB()
  const hydrated = useHydrated()
  const [invoice, setInvoice] = useState('')
  const [email, setEmail] = useState('')
  const [searched, setSearched] = useState(false)
  const order = searched ? db.orders.find((item) =>
    item.invoiceNumber.trim().toLowerCase() === invoice.trim().toLowerCase() &&
    item.shippingInfo.email.trim().toLowerCase() === email.trim().toLowerCase()
  ) : undefined
  const fr = lang === 'fr'

  if (!hydrated) return <PageLoading />

  const stages = [
    { id: 'paid', label: fr ? 'Commande confirmée' : 'Order confirmed', icon: CheckCircle2 },
    { id: 'processing', label: fr ? 'En préparation' : 'Preparing' , icon: PackageCheck },
    { id: 'shipped', label: fr ? 'Expédiée' : 'Shipped', icon: Truck },
    { id: 'delivered', label: fr ? 'Livrée' : 'Delivered', icon: CheckCircle2 },
  ]
  const stageIndex = order ? stages.findIndex((stage) => stage.id === order.status) : -1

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

      <form onSubmit={(event) => { event.preventDefault(); setSearched(true) }} className="mt-9 grid gap-4 rounded-xl border border-[#e8ddcf] bg-[#fbf9f5] p-5 md:grid-cols-2 md:p-7 dark:border-[#51483d] dark:bg-[#29251f]">
        <label className="text-sm font-medium">
          {fr ? 'Numéro de commande' : 'Order number'}
          <input required value={invoice} onChange={(event) => { setInvoice(event.target.value); setSearched(false) }} placeholder="INV-2026-00001" className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-[#a88c69]" />
        </label>
        <label className="text-sm font-medium">
          {fr ? 'Adresse e-mail' : 'Email address'}
          <input required type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSearched(false) }} placeholder="nom@exemple.com" className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-[#a88c69]" />
        </label>
        <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#a88c69] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#8e7353] md:col-span-2">
          <Search className="size-4" /> {fr ? 'Rechercher ma commande' : 'Find my order'}
        </button>
      </form>

      {searched && !order ? (
        <p role="alert" className="mt-6 rounded-md border border-amber-500/30 bg-amber-500/5 p-4 text-center text-sm">
          {fr ? 'Aucune commande trouvée avec ces informations. Vérifiez le numéro et l’e-mail.' : 'No order found with these details. Please check the order number and email.'}
        </p>
      ) : null}

      {order ? (
        <section className="mt-8 rounded-xl border border-[#e8ddcf] p-5 md:p-7 dark:border-[#51483d]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
            <div><p className="text-xs text-muted-foreground">{fr ? 'Commande' : 'Order'}</p><h2 className="mt-1 text-xl font-semibold">{order.invoiceNumber}</h2><p className="mt-1 text-xs text-muted-foreground">{formatDate(order.createdAt, lang)}</p></div>
            <StatusBadge status={order.status} />
          </div>
          {order.status === 'cancelled' ? (
            <p className="py-6 text-sm text-destructive">{fr ? 'Cette commande a été annulée.' : 'This order was cancelled.'}</p>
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
          <div className="flex items-center justify-between border-t pt-5 text-sm"><span className="text-muted-foreground">{fr ? 'Total' : 'Total'}</span><strong>{formatPrice(order.total, lang)}</strong></div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/order/${order.id}`} className="inline-flex h-10 items-center border px-4 text-xs font-semibold uppercase tracking-wider hover:bg-muted">{fr ? 'Voir le récapitulatif' : 'View order details'}</Link>
            <Link href="/shop" className="inline-flex h-10 items-center px-4 text-xs font-semibold uppercase tracking-wider underline underline-offset-4">{fr ? 'Continuer mes achats' : 'Continue shopping'}</Link>
          </div>
        </section>
      ) : null}
      <p className="mt-6 text-center text-[11px] leading-relaxed text-muted-foreground">
        {fr ? 'Pour le moment, le suivi utilise les commandes enregistrées dans ce navigateur. Un suivi accessible depuis tout appareil nécessite une base de données sécurisée côté serveur.' : 'For now, tracking reads orders saved in this browser. Cross-device tracking requires a secure server-side database.'}
      </p>
    </main>
  )
}
