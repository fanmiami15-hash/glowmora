'use client'

import type { OrderStatus } from '@/lib/types'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export const STATUS_LABELS: Record<OrderStatus, { fr: string; en: string }> = {
  pending: { fr: 'En attente de paiement', en: 'Payment pending' },
  paid: { fr: 'Payée', en: 'Paid' },
  processing: { fr: 'En préparation', en: 'Processing' },
  shipped: { fr: 'Expédiée', en: 'Shipped' },
  delivered: { fr: 'Livrée', en: 'Delivered' },
  cancelled: { fr: 'Annulée', en: 'Cancelled' },
}

const STYLES: Record<OrderStatus, string> = {
  pending: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  paid: 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400',
  processing: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  shipped: 'bg-sky-500/10 text-sky-700 dark:text-sky-400',
  delivered: 'bg-foreground/10 text-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { l } = useT()
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', STYLES[status])}>
      {l(STATUS_LABELS[status])}
    </span>
  )
}
