'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LayoutDashboard, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { PageLoading, PageMessage } from '@/components/page-state'
import { StatusBadge } from '@/components/order/status-badge'
import { formatDate, formatPrice, useT } from '@/lib/i18n'
import { getCurrentUser, logout, useDB, useHydrated } from '@/lib/store'

export function AccountView() {
  const { t, lang } = useT()
  const router = useRouter()
  const hydrated = useHydrated()
  const db = useDB()
  const user = getCurrentUser(db)

  if (!hydrated) return <PageLoading />
  if (!user) return <PageMessage title={t('loginTitle')} text={t('loginSubtitle')} href="/login?redirect=/account" cta={t('login')} />

  const orders = db.orders.filter((o) => o.userId === user.id)

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{t('accountTitle')}</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl">{t('hello', { name: user.name })}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {user.email} · {t('memberSince')} {formatDate(user.createdAt, lang)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {user.role === 'admin' ? (
            <Link href="/admin" className="inline-flex h-11 items-center gap-2 bg-foreground px-5 text-xs font-semibold uppercase tracking-widest text-background hover:opacity-85">
              <LayoutDashboard className="size-4" aria-hidden="true" /> {t('admin')}
            </Link>
          ) : null}
          <Link href="/track-order" className="inline-flex h-11 items-center border px-5 text-xs font-semibold uppercase tracking-widest hover:bg-muted">{lang === 'fr' ? 'Suivre une commande' : 'Track an order'}</Link>
          <button
            type="button"
            onClick={() => {
              logout()
              toast(t('loggedOut'))
              router.push('/')
            }}
            className="inline-flex h-11 items-center gap-2 border px-5 text-xs font-semibold uppercase tracking-widest hover:bg-muted"
          >
            <LogOut className="size-4" aria-hidden="true" /> {t('logout')}
          </button>
        </div>
      </div>

      <h2 className="mb-6 font-serif text-2xl">{t('myOrders')}</h2>
      {orders.length === 0 ? (
        <div className="flex flex-col items-start gap-4 bg-muted/60 p-8">
          <p className="text-muted-foreground">{t('noOrders')}</p>
          <Link href="/shop" className="inline-flex h-11 items-center bg-foreground px-6 text-xs font-semibold uppercase tracking-widest text-background">
            {t('continueShopping')}
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((o) => (
            <li key={o.id}>
              <Link href={`/order/${o.id}`} className="flex flex-col gap-3 border p-5 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{o.invoiceNumber}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(o.createdAt, lang)} · {o.items.reduce((s, i) => s + i.quantity, 0)} {t('items')}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <StatusBadge status={o.status} />
                  <span className="font-semibold">{formatPrice(o.total, lang)}</span>
                  <span className="text-xs uppercase tracking-widest underline underline-offset-4">{t('viewInvoice')}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
