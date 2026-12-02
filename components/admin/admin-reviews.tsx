'use client'

import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Stars } from '@/components/stars'
import { formatDate, useT } from '@/lib/i18n'
import { deleteReview, useDB } from '@/lib/store'

export function AdminReviews() {
  const { t, lang } = useT()
  const { reviews, products } = useDB()

  if (reviews.length === 0) return <p className="border p-8 text-center text-muted-foreground">{t('noData')}</p>

  return (
    <ul className="flex flex-col divide-y border">
      {reviews.map((r) => {
        const product = products.find((p) => p.id === r.productId)
        return (
          <li key={r.id} className="flex gap-4 p-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-medium">{r.userName}</span>
                <Stars value={r.rating} label={t('outOf5', { n: r.rating })} />
                <span className="text-xs text-muted-foreground">{formatDate(r.createdAt, lang)}</span>
              </div>
              {product ? (
                <Link href={`/product/${product.id}`} className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground">
                  {product.name}
                </Link>
              ) : null}
              <p className="mt-2 text-sm leading-relaxed">{r.comment}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (window.confirm(t('confirmDelete'))) {
                  deleteReview(r.id)
                  toast.success(t('deleted'))
                }
              }}
              aria-label={`${t('delete')} — ${r.userName}`}
              className="self-start p-2 text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="size-4" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
