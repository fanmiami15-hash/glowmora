'use client'

import { useState } from 'react'
import { BarChart3, FolderTree, MessageSquare, Package, RotateCcw, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { PageLoading, PageMessage } from '@/components/page-state'
import { AdminCategories } from '@/components/admin/admin-categories'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import { AdminOrders } from '@/components/admin/admin-orders'
import { AdminProducts } from '@/components/admin/admin-products'
import { AdminReviews } from '@/components/admin/admin-reviews'
import { useT, type TKey } from '@/lib/i18n'
import { getCurrentUser, resetDemoData, useDB, useHydrated } from '@/lib/store'
import { cn } from '@/lib/utils'

const TABS: { id: string; label: TKey; icon: typeof BarChart3 }[] = [
  { id: 'dashboard', label: 'dashboard', icon: BarChart3 },
  { id: 'products', label: 'products', icon: Package },
  { id: 'categories', label: 'categories', icon: FolderTree },
  { id: 'orders', label: 'orders', icon: ShoppingCart },
  { id: 'reviews', label: 'reviews', icon: MessageSquare },
]

export function AdminView() {
  const { t } = useT()
  const hydrated = useHydrated()
  const db = useDB()
  const user = getCurrentUser(db)
  const [tab, setTab] = useState('dashboard')

  if (!hydrated) return <PageLoading />
  if (!user || user.role !== 'admin') {
    return <PageMessage title={t('accessDenied')} text={t('accessDeniedHint')} href="/login?redirect=/admin" cta={t('login')} />
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{user.email}</p>
          <h1 className="mt-2 font-serif text-4xl">{t('adminTitle')}</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(t('resetConfirm'))) {
              resetDemoData()
              toast.success(t('saved'))
            }
          }}
          className="inline-flex h-10 items-center gap-2 border px-4 text-xs font-semibold uppercase tracking-widest hover:bg-muted"
        >
          <RotateCcw className="size-4" aria-hidden="true" /> {t('resetData')}
        </button>
      </div>

      <div role="tablist" aria-label={t('adminTitle')} className="mb-8 flex gap-1 overflow-x-auto border-b">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            onClick={() => setTab(id)}
            className={cn(
              '-mb-px inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors',
              tab === id ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {t(label)}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="animate-in fade-in duration-300">
        {tab === 'dashboard' && <AdminDashboard />}
        {tab === 'products' && <AdminProducts />}
        {tab === 'categories' && <AdminCategories />}
        {tab === 'orders' && <AdminOrders />}
        {tab === 'reviews' && <AdminReviews />}
      </div>
    </div>
  )
}
