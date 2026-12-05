'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useT, type TKey } from '@/lib/i18n'

type HeroSlide = {
  image: string
  eyebrow: TKey
  title: TKey
  subtitle: TKey
  cta: TKey
  href: string
  secondary?: TKey
  secondaryHref?: string
  position: string
}

const slides: HeroSlide[] = [
  {
    image: '/images/hero.png',
    eyebrow: 'heroEyebrow',
    title: 'heroTitle',
    subtitle: 'heroSubtitle',
    cta: 'heroCta',
    href: '/shop',
    secondary: 'heroCta2',
    secondaryHref: '/shop?promo=1',
    position: 'center',
  },
  {
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=2200&q=85',
    eyebrow: 'heroPerfumeEyebrow',
    title: 'heroPerfumeTitle',
    subtitle: 'heroPerfumeSubtitle',
    cta: 'heroPerfumeCta',
    href: '/shop?category=fragrance',
    position: 'center 48%',
  },
  {
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=2200&q=85',
    eyebrow: 'heroBeautyEyebrow',
    title: 'heroBeautyTitle',
    subtitle: 'heroBeautySubtitle',
    cta: 'heroBeautyCta',
    href: '/shop?category=skincare',
    position: 'center',
  },
] as const

export function Hero() {
  const { t } = useT()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [])

  const slide = slides[active]

  return (
    <section
      className="group relative isolate flex min-h-[62vh] items-end overflow-hidden bg-black text-white md:min-h-[72vh] md:items-center"
      aria-roledescription="carousel"
      aria-label="Glowmora — collections"
    >
      {slides.map((item, index) => (
        <img
          key={item.image}
          src={item.image}
          alt=""
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
          className={`absolute inset-0 -z-10 size-full object-cover transition-opacity duration-1000 ${active === index ? 'opacity-80' : 'opacity-0'}`}
          style={{ objectPosition: item.position }}
          aria-hidden="true"
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 to-black/5 md:bg-gradient-to-r md:from-black/80 md:via-black/40 md:to-black/10" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-14 md:px-6 md:py-20">
        <div key={active} className="glow-hero-copy max-w-xl">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-white/80">{t(slide.eyebrow)}</p>
          <h1 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">{t(slide.title)}</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/80 md:text-lg">{t(slide.subtitle)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={slide.href}
              className="group/cta inline-flex h-12 items-center gap-2 bg-white px-7 text-xs font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:bg-white/85"
            >
              {t(slide.cta)}
              <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-1" aria-hidden="true" />
            </Link>
            {slide.secondary && (
              <Link
                href={slide.secondaryHref ?? '/shop?promo=1'}
                className="inline-flex h-12 items-center border border-white/80 px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
              >
                {t(slide.secondary)}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-4 right-4 mx-auto flex max-w-7xl items-center justify-between md:bottom-8 md:px-2">
        <div className="flex items-center gap-2" aria-label="Choisir une diapositive">
          {slides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Slide ${index + 1}`}
              aria-current={active === index ? 'true' : undefined}
              className={`h-1 rounded-full transition-all duration-300 ${active === index ? 'w-10 bg-white' : 'w-5 bg-white/45 hover:bg-white/80'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-2 text-xs tracking-[0.2em] text-white/75">{String(active + 1).padStart(2, '0')} / 03</span>
          <button type="button" onClick={() => setActive((active + slides.length - 1) % slides.length)} aria-label="Slide précédente" className="flex size-10 items-center justify-center border border-white/50 text-white transition-colors hover:bg-white hover:text-black">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => setActive((active + 1) % slides.length)} aria-label="Slide suivante" className="flex size-10 items-center justify-center border border-white/50 text-white transition-colors hover:bg-white hover:text-black">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
