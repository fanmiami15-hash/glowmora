'use client'

import Link from 'next/link'
import { useT } from '@/lib/i18n'
import { useDB } from '@/lib/store'

export function SiteFooter() {
  const { t, l } = useT()
  const { categories } = useDB()

  return (
    <footer className="mt-24 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4 md:px-6">
        <div>
          <p className="font-serif text-2xl tracking-[0.25em]">GL<span className="relative inline-block">O<span aria-hidden="true" className="absolute -top-[0.48em] left-1/2 -translate-x-1/2 text-[0.48em] leading-none text-[#b59b7b]">✦</span></span>WMORA</p>
          <p className="mt-4 text-sm leading-relaxed text-background/70">{t('footerTagline')}</p>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]">{t('footerShop')}</h3>
          <ul className="flex flex-col gap-2 text-sm text-background/70">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/shop?category=${c.id}`} className="hover:text-background">
                  {l(c.name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]">{t('footerHelp')}</h3>
          <ul className="flex flex-col gap-2 text-sm text-background/70">
            <li><Link href="/#faq" className="hover:text-background">{t('faq')}</Link></li>
            <li><Link href="/#faq" className="hover:text-background">{t('shippingReturns')}</Link></li>
            <li><a href="mailto:support@glowmora.com" aria-label="Email support@glowmora.com" className="hover:text-background">support@glowmora.com</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]">{t('footerAbout')}</h3>
          <ul className="flex flex-col gap-2 text-sm text-background/70">
            <li><Link href="/" className="hover:text-background">{t('ourStory')}</Link></li>
            <li><Link href="/account" className="hover:text-background">{t('account')}</Link></li>
            <li><Link href="/admin" className="hover:text-background">{t('admin')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-background/60 md:flex-row md:px-6">
          <p>© 2026 Glowmora. {t('rights')}</p>
          <p>{t('paymentsSecure')}</p>
          <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer" className="hover:text-background">Rates By Exchange Rate API</a>
        </div>
      </div>
    </footer>
  )
}
