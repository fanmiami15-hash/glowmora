'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Sparkles, X } from 'lucide-react'
import { useT } from '@/lib/i18n'

const STORAGE_KEY = 'glowmora_welcome_seen_v1'

export function WelcomePopup() {
  const { lang } = useT()
  const [open, setOpen] = useState(false)
  const isEnglish = lang === 'en'

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return
    } catch {
      return
    }
    const timer = window.setTimeout(() => {
      setOpen(true)
      try { window.localStorage.setItem(STORAGE_KEY, '1') } catch {}
    }, 10_000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="welcome-title" className="welcome-modal relative w-full max-w-[560px] overflow-hidden rounded-2xl bg-[#f7f3ed] text-[#29251f] shadow-2xl">
        <button type="button" onClick={() => setOpen(false)} aria-label={isEnglish ? 'Close' : 'Fermer'} className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/80 transition hover:bg-white">
          <X className="size-5" />
        </button>
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="welcome-modal-art relative flex min-h-52 items-center justify-center overflow-hidden bg-[#e9e0d5] md:min-h-[360px]">
            <div className="absolute -left-10 -top-10 size-48 rounded-full border border-white/50" />
            <div className="absolute -bottom-16 -right-12 size-56 rounded-full bg-[#d7c5b2]/50" />
            <div className="relative z-10 text-center">
              <Sparkles className="mx-auto mb-3 size-9 text-[#9a7658]" strokeWidth={1.2} />
              <p className="font-serif text-4xl tracking-[0.16em]">GLOWMORA</p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.35em] text-[#806d5b]">{isEnglish ? 'Your beauty ritual starts here' : 'Votre rituel beauté commence ici'}</p>
            </div>
          </div>
          <div className="flex flex-col justify-center px-7 py-9 md:px-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9a7658]">{isEnglish ? 'A little welcome gift' : 'Un accueil tout en beauté'}</p>
            <h2 id="welcome-title" className="mt-3 font-serif text-3xl leading-tight md:text-[2.45rem]">{isEnglish ? 'Welcome to Glowmora' : 'Bienvenue chez Glowmora'}</h2>
            <p className="mt-3 text-sm leading-6 text-[#6f675e]">{isEnglish ? 'Discover your next beauty essential, from iconic skincare to fragrances you will love.' : 'Découvrez vos essentiels beauté : soins iconiques, maquillage et parfums à adopter.'}</p>
            <div className="my-6 space-y-3 border-y border-[#d8cec2] py-5 text-sm">
              <div className="flex items-center gap-3"><Check className="size-4 text-[#9a7658]" /><span>{isEnglish ? 'Free delivery on orders over €60' : 'Livraison offerte dès 60 € d’achat'}</span></div>
              <div className="flex items-center gap-3"><Check className="size-4 text-[#9a7658]" /><span>{isEnglish ? 'Explore our curated beauty selection' : 'Une sélection beauté soigneusement choisie'}</span></div>
            </div>
            <Link href="/shop" onClick={() => setOpen(false)} className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-[#29251f] px-6 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#806d5b]">
              {isEnglish ? 'Discover the collection' : 'Découvrir la collection'} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button type="button" onClick={() => setOpen(false)} className="mt-4 text-xs text-[#80766c] underline underline-offset-4">{isEnglish ? 'Maybe later' : 'Peut-être plus tard'}</button>
          </div>
        </div>
      </section>
    </div>
  )
}
