'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ShoppingBag, Sparkles } from 'lucide-react'
import { useDB } from '@/lib/store'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function MobileBottomNav() {
  const pathname = usePathname()
  const db = useDB()
  const { lang } = useT()
  const count = db.cart.reduce((sum, item) => sum + item.quantity, 0)
  const items = [
    { href: '/', label: lang === 'en' ? 'Home' : 'Accueil', icon: Home, active: pathname === '/' },
    { href: '/shop', label: lang === 'en' ? 'Products' : 'Produits', icon: Sparkles, active: pathname === '/shop' || pathname.startsWith('/product/') },
    { href: '/cart', label: lang === 'en' ? 'Cart' : 'Panier', icon: ShoppingBag, active: pathname.startsWith('/cart') || pathname.startsWith('/checkout') },
  ]

  return (
    <nav aria-label={lang === 'en' ? 'Main mobile navigation' : 'Navigation mobile principale'} className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-[#e8e0d7] bg-[#fffdfa]/95 px-5 pt-2.5 shadow-[0_-8px_30px_rgba(42,34,25,0.08)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around">
        {items.map(({ href, label, icon: Icon, active }) => (
          <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={cn('relative flex min-w-[76px] flex-col items-center gap-1 rounded-xl px-4 py-1.5 text-[10px] font-medium tracking-wide transition-colors', active ? 'text-[#8d6b4f]' : 'text-[#8a8178] hover:text-[#4b4036]')}>
            <span className={cn('relative grid size-7 place-items-center rounded-full transition-colors', active && 'bg-[#efe6dc]')}>
              <Icon className="size-[19px]" strokeWidth={active ? 2.2 : 1.7} />
              {href === '/cart' && count > 0 ? <span className="absolute -right-2 -top-1 grid min-w-4 place-items-center rounded-full bg-[#8d6b4f] px-1 text-[9px] leading-4 text-white">{count}</span> : null}
            </span>
            {label}
          </Link>
        ))}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  )
}
