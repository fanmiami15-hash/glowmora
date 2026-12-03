'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { useT } from '@/lib/i18n'

const STORAGE_KEY = 'glowmora_welcome_seen_v2'

export function WelcomePopup() {
  const { lang } = useT()
  const [open, setOpen] = useState(false)
  const isEnglish = lang === 'en'

  useEffect(() => {
    try { if (window.localStorage.getItem(STORAGE_KEY)) return } catch { return }
    const timer = window.setTimeout(() => {
      setOpen(true)
      try { window.localStorage.setItem(STORAGE_KEY, '1') } catch {}
    }, 10_000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-3 backdrop-blur-[2px]" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="welcome-title" className="welcome-modal relative w-full max-w-[390px] overflow-hidden rounded-xl bg-[#faf7f2] text-[#29251f] shadow-2xl">
        <button type="button" onClick={() => setOpen(false)} aria-label={isEnglish ? 'Close' : 'Fermer'} className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white">
          <X className="size-4" />
        </button>
        <div className="flex items-center gap-3 p-4 pr-11">
          <div className="relative size-[104px] shrink-0 overflow-hidden rounded-lg bg-[#eee7df]">
            <Image src="https://media.ulta.com/i/ulta/2647924?fmt=auto&h=1080&w=1080" alt="Rare Beauty Positive Light Tinted Moisturizer 32N" fill sizes="104px" className="object-contain" unoptimized />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9a7658]">{isEnglish ? 'A welcome treat' : 'Bienvenue chez Glowmora'}</p>
            <h2 id="welcome-title" className="mt-1 font-serif text-[22px] leading-tight">{isEnglish ? 'A little beauty moment' : 'Votre beauté, en douceur'}</h2>
            <p className="mt-1.5 text-xs leading-5 text-[#70675e]">{isEnglish ? 'Explore your favourites and enjoy free delivery over €60.' : 'Découvrez vos essentiels et profitez de la livraison offerte dès 60 €.'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 border-t border-[#e6ddd2] px-4 py-3">
          <Link href="/shop" onClick={() => setOpen(false)} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#29251f] px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#806d5b]">
            {isEnglish ? 'Shop now' : 'Découvrir'} <ArrowRight className="size-3.5" />
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="px-2 text-[11px] text-[#80766c] underline underline-offset-4">{isEnglish ? 'Later' : 'Plus tard'}</button>
        </div>
      </section>
    </div>
  )
}
