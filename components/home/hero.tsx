'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useT } from '@/lib/i18n'

export function Hero() {
  const { t } = useT()
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-black text-white md:min-h-[72vh] md:items-center">
      <img
        src="/images/hero.png"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover opacity-80 "
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/40" />
      <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-20">
        <div className="glow-hero-copy max-w-xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-white/80">{t('heroEyebrow')}</p>
          <h1 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">{t('heroTitle')}</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/80 md:text-lg">{t('heroSubtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="group inline-flex h-12 items-center gap-2 bg-white px-7 text-xs font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:bg-white/85"
            >
              {t('heroCta')}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/shop?promo=1"
              className="inline-flex h-12 items-center border border-white px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
            >
              {t('heroCta2')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
