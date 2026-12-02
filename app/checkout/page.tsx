import type { Metadata } from 'next'
import { CheckoutView } from '@/components/checkout/checkout-view'

export const metadata: Metadata = { title: 'Paiement · Sephora' }

export default function CheckoutPage() {
  return <CheckoutView />
}
