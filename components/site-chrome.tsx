'use client'

import { usePathname } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'

function isAdminPath(pathname: string) {
  return pathname === '/admin' || pathname.startsWith('/admin/')
}

export function SiteChrome() {
  const pathname = usePathname()
  if (isAdminPath(pathname)) return null
  return <SiteHeader />
}

export function SiteFooterChrome() {
  const pathname = usePathname()
  if (isAdminPath(pathname)) return null
  return <><SiteFooter /><MobileBottomNav /></>
}
