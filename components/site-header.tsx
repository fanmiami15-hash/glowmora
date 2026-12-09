'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { LayoutDashboard, Menu, Moon, Search, ShoppingBag, Sun, User, X } from 'lucide-react'
import { formatPrice, useT } from '@/lib/i18n'
import { getCurrentUser, setLang, useDB, useHydrated } from '@/lib/store'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const db = useDB()
  const { t, l, lang } = useT()
  const router = useRouter()
  const pathname = usePathname()
  const hydrated = useHydrated()
  const { resolvedTheme, setTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const user = getCurrentUser(db)
  const cartCount = db.cart.reduce((s, c) => s + c.quantity, 0)

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setOpen(false)
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop')
  }

  const navLinks = [
    { href: '/shop', label: t('allProducts') },
    ...db.categories.map((c) => ({ href: `/shop?category=${c.id}`, label: l(c.name) })),
    { href: '/shop?promo=1', label: t('promotions') },
  ]

  const searchForm = (id: string) => (
    <form onSubmit={submitSearch} role="search" className="relative w-full">
      <label htmlFor={id} className="sr-only">
        {t('search')}
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('searchPlaceholder')}
        className="h-10 w-full rounded-full border border-input bg-muted/50 pl-10 pr-4 text-sm outline-none transition-colors focus:border-foreground focus:bg-background"
      />
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    </form>
  )

  const iconBtn = 'relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-muted'

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="bg-foreground px-4 py-2 text-center text-[11px] uppercase tracking-[0.2em] text-background">
        {t('topbar', { amount: formatPrice(50, lang) })} <span className="ml-1 opacity-75">· {db.countryName} · {db.currency}</span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-4 md:h-[4.5rem] md:gap-6 md:px-6">
        <button type="button" className={cn(iconBtn, 'lg:hidden')} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? t('closeMenu') : t('menu')}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <Link href="/" className="shrink-0 whitespace-nowrap font-serif text-[18px] font-semibold tracking-[0.08em] sm:text-2xl sm:tracking-[0.14em] md:text-3xl" aria-label="Glowmora">
          GLO<span className="relative inline-block">W<span aria-hidden="true" className="absolute -top-[0.42em] right-[-0.42em] text-[0.58em] leading-none text-[#b59b7b]">*</span></span>MORA
        </Link>

        <div className="mx-auto hidden w-full max-w-md md:block">{searchForm('search-desktop')}</div>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <div className="hidden items-center rounded-full border p-0.5 text-xs font-semibold sm:flex" role="group" aria-label={t('language')}>
            {(['fr', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={cn(
                  'rounded-full px-2.5 py-1 uppercase transition-colors',
                  lang === code ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {code === 'en' ? 'ENG' : 'FR'}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={iconBtn}
            aria-label={t('toggleTheme')}
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            {hydrated && resolvedTheme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>

          {user?.role === 'admin' ? (
            <Link href="/admin" className={cn(iconBtn, 'hidden sm:inline-flex')} aria-label={t('admin')}>
              <LayoutDashboard className="size-5" />
            </Link>
          ) : null}

          <Link href={user ? '/account' : '/login'} className={iconBtn} aria-label={user ? t('account') : t('login')}>
            <User className="size-5" />
          </Link>

          <Link href="/cart" className={iconBtn} aria-label={`${t('cart')} (${cartCount})`}>
            <ShoppingBag className="size-5" />
            {cartCount > 0 ? (
              <span className="absolute right-0.5 top-0.5 flex min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-bold leading-4 text-background animate-in zoom-in">
                {cartCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      <nav aria-label={t('shop')} className="hidden border-t lg:block">
        <ul className="mx-auto flex max-w-7xl items-center justify-start gap-6 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:justify-center">
          {navLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                className="relative block whitespace-nowrap py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {user?.role === 'admin' ? (
            <li>
              <Link href="/admin" className={cn('block py-3 text-xs font-semibold uppercase tracking-[0.18em]', pathname.startsWith('/admin') && 'underline underline-offset-8')}>
                {t('admin')}
              </Link>
            </li>
          ) : null}
        </ul>
      </nav>

      <div className="border-t border-border px-4 py-2.5 md:hidden">{searchForm('search-mobile')}</div>

      {open ? (
        <div className="border-t bg-background lg:hidden animate-in slide-in-from-top-2 fade-in duration-200">
          <nav aria-label={t('menu')} className="mx-auto max-w-7xl px-4 py-4">
            <ul className="flex max-h-[60vh] flex-col overflow-y-auto">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={() => setOpen(false)} className="block border-b py-3 text-sm uppercase tracking-widest">
                    {link.label}
                  </Link>
                </li>
              ))}
              {user?.role === 'admin' ? (
                <li>
                  <Link href="/admin" onClick={() => setOpen(false)} className="block border-b py-3 text-sm font-semibold uppercase tracking-widest">
                    {t('admin')}
                  </Link>
                </li>
              ) : null}
            </ul>
            <div className="mt-4 flex items-center gap-2 sm:hidden" role="group" aria-label={t('language')}>
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={cn('flex-1 border py-2 text-xs font-semibold uppercase', lang === code && 'bg-foreground text-background')}
                >
                  {code === 'en' ? 'English' : 'Français'}
                </button>
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
