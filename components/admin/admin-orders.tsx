'use client'

import Link from 'next/link'
import { Download, Eye } from 'lucide-react'
import { Select } from '@/components/field'
import { STATUS_LABELS } from '@/components/order/status-badge'
import { downloadInvoice } from '@/lib/invoice'
import { formatDate, formatPrice, useT } from '@/lib/i18n'
import { setOrderStatus, useDB } from '@/lib/store'
import type { OrderStatus } from '@/lib/types'

export function AdminOrders() {
  const { t, l, lang } = useT()
  const { orders } = useDB()

  if (orders.length === 0) return <p className="border p-8 text-center text-muted-foreground">{t('noData')}</p>

  return (
    <div className="overflow-x-auto border">
      <table className="w-full min-w-[760px] text-sm">
        <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th scope="col" className="p-3 font-medium">{t('invoiceNumber')}</th>
            <th scope="col" className="p-3 font-medium">{t('customer')}</th>
            <th scope="col" className="p-3 font-medium">{t('date')}</th>
            <th scope="col" className="p-3 text-right font-medium">{t('total')}</th>
            <th scope="col" className="p-3 font-medium">{t('status')}</th>
            <th scope="col" className="p-3 text-right font-medium">{t('actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-muted/30">
              <td className="p-3 font-medium">{o.invoiceNumber}</td>
              <td className="p-3">
                <p>{o.shippingInfo.fullName}</p>
                <p className="text-xs text-muted-foreground">{o.shippingInfo.email}</p>
              </td>
              <td className="p-3">{formatDate(o.createdAt, lang)}</td>
              <td className="p-3 text-right font-medium">{formatPrice(o.total, lang)}</td>
              <td className="p-3">
                <label htmlFor={`status-${o.id}`} className="sr-only">{t('status')} {o.invoiceNumber}</label>
                <Select id={`status-${o.id}`} value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value as OrderStatus)} className="h-9 w-40">
                  {(Object.keys(STATUS_LABELS) as OrderStatus[]).map((s) => (
                    <option key={s} value={s}>{l(STATUS_LABELS[s])}</option>
                  ))}
                </Select>
              </td>
              <td className="p-3">
                <div className="flex justify-end gap-1">
                  <Link href={`/order/${o.id}`} aria-label={`${t('viewInvoice')} ${o.invoiceNumber}`} className="p-2 hover:bg-muted">
                    <Eye className="size-4" />
                  </Link>
                  <button type="button" onClick={() => downloadInvoice(o, lang)} aria-label={`${t('downloadInvoice')} ${o.invoiceNumber}`} className="p-2 hover:bg-muted">
                    <Download className="size-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
