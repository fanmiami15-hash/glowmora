import type { Metadata } from 'next'
import { AccountView } from '@/components/account/account-view'

export const metadata: Metadata = { title: 'Mon compte · Sephora' }

export default function AccountPage() {
  return <AccountView />
}
