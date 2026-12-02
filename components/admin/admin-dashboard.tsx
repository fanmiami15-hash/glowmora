'use client'

import { AlertTriangle, Euro, Package, ShoppingCart, Star, Users } from 'lucide-react'
import { StatusBadge } from '@/components/order/status-badge'
import { formatDate, formatPrice, useT } from '@/lib/i18n'
import { useDB } from '@/lib/store'

export function AdminDashboard() {
  const { t, l, lang } = useT()
  const db = useDB()
  const validOrders = db.orders.filter((o) => o.status !== 'cancelled')
  const revenue = validOrders.reduce((s, o) => s + o.total, 0)
  const avgRating = db.reviews.length ? db.reviews.reduce((s, r) => s + r.rating, 0) / db.reviews.length : 0
  const lowStock = db.products.filter((p) => p.stock < 10).sort((a, b) => a.stock - b.stock)

  const sold = new Map<string, { name: string; qty: number; revenue: number }>()
  for (const o of validOrders)
    for (const i of o.items) {
      const cur = sold.get(i.productId) ?? { name: i.name, qty: 0, revenue: 0 }
      sold.set(i.productId, { name: i.name, qty: cur.qty + i.quantity, revenue: cur.revenue + i.price * i.quantity })
    }
  const topProducts = [...sold.values()].sort((a, b) => b.qty - a.qty).slice(0, 5)

  const byCategory = db.categories.map((c) => {
    const value = validOrders.reduce(
      (s, o) =>
        s +
        o.items
          .filter((i) => db.products.find((p) => p.id === i.productId)?.categoryId === c.id)
          .reduce((a, i) => a + i.price * i.quantity, 0),
      0,
    )
    return { name: l(c.name), value }
  })
  const maxCat = Math.max(1, ...byCategory.map((c) => c.value))

  const stats = [
    { label: t('revenue'), value: formatPrice(revenue, lang), icon: Euro },
    { label: t('totalOrders'), value: db.orders.length, icon: ShoppingCart },
    { label: t('totalProducts'), value: db.products.length, icon: Package },
    { label: t('customers'), value: db.users.filter((u) => u.role === 'customer').length, icon: Users },
    { label: t('avgRating'), value: avgRating.toFixed(1), icon: Star },
  ]

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {stats.map(({ label, value, icon: Icon }) => (
          <li key={label} className="flex flex-col gap-3 border p-5">
            <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
            <p className="text-2xl font-semibold">{value}</p>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border p-6">
          <h2 className="mb-5 font-serif text-xl">{t('salesByCategory')}</h2>
          <ul className="flex flex-col gap-4">
            {byCategory.map((c) => (
              <li key={c.name} className="text-sm">
                <div className="mb-1.5 flex justify-between">
                  <span>{c.name}</span>
                  <span className="font-medium">{formatPrice(c.value, lang)}</span>
                </div>
                <div className="h-2 bg-muted">
                  <div className="h-full bg-foreground transition-all duration-700" style={{ width: `${(c.value / maxCat) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border p-6">
          <h2 className="mb-5 font-serif text-xl">{t('topProducts')}</h2>
          {topProducts.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noData')}</p>
          ) : (
            <ol className="flex flex-col divide-y">
              {topProducts.map((p, i) => (
                <li key={p.name} className="flex items-center gap-3 py-3 text-sm">
                  <span className="w-5 font-serif text-lg text-muted-foreground">{i + 1}</span>
                  <span className="flex-1 truncate">{p.name}</span>
                  <span className="text-muted-foreground">{p.qty} {t('sold')}</span>
                  <span className="w-24 text-right font-medium">{formatPrice(p.revenue, lang)}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="border p-6">
          <h2 className="mb-5 font-serif text-xl">{t('recentOrders')}</h2>
          {db.orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noData')}</p>
          ) : (
            <ul className="flex flex-col divide-y">
              {db.orders.slice(0, 5).map((o) => (
                <li key={o.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                  <span className="font-medium">{o.invoiceNumber}</span>
                  <span className="text-muted-foreground">{formatDate(o.createdAt, lang)}</span>
                  <span className="ml-auto"><StatusBadge status={o.status} /></span>
                  <span className="w-24 text-right font-medium">{formatPrice(o.total, lang)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border p-6">
          <h2 className="mb-5 flex items-center gap-2 font-serif text-xl">
            <AlertTriangle className="size-5 text-amber-600" aria-hidden="true" /> {t('lowStock', { n: 10 })}
          </h2>
          {lowStock.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noData')}</p>
          ) : (
            <ul className="flex flex-col divide-y">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-3 text-sm">
                  <img src={p.image || '/placeholder.svg'} alt="" className="size-10 object-cover" />
                  <span className="flex-1 truncate">{p.name}</span>
                  <span className={p.stock === 0 ? 'font-semibold text-destructive' : 'font-medium'}>{p.stock}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
