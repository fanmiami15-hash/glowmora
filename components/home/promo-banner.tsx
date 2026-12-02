'use client'

import Link from 'next/link'
import { useT } from '@/lib/i18n'

export function PromoBanner() {
  const { t } = useT()
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="grid overflow-hidden bg-foreground text-background md:grid-cols-2">
        <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
          <p className="text-xs uppercase tracking-[0.35em] text-background/70">{t('promoEyebrow')}</p>
          <h2 className="font-serif text-4xl leading-tight text-balance md:text-5xl">{t('promoTitle')}</h2>
          <p className="max-w-md text-background/75">{t('promoSubtitle')}</p>
          <Link
            href="/shop?promo=1"
            className="mt-2 inline-flex h-12 w-fit items-center bg-background px-8 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-opacity hover:opacity-85"
          >
            {t('promoCta')}
          </Link>
        </div>
        <div className="relative min-h-72 overflow-hidden">
          <img
            src="/images/promo.png"
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-1000 hover:scale-105"
          />
        </div>
      </div>
    </section>
  )
}
