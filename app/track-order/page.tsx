import type { Metadata } from 'next'
import { OrderTrackingView } from '@/components/order/order-tracking-view'

export const metadata: Metadata = { title: 'Suivi de commande · Glowmora' }

export default function TrackOrderPage() {
  return <OrderTrackingView />
}
