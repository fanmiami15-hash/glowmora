'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { SectionHeading } from '@/components/field'
import { FAQ } from '@/lib/content'
import { useT } from '@/lib/i18n'

export function FaqSection() {
  const { t, lang } = useT()
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-40 px-4 py-20 md:px-6">
      <SectionHeading title={t('faqTitle')} subtitle={t('faqSubtitle')} />
      <div className="border-t">
        {FAQ[lang].map((item) => (
          <details key={item.q} className="group border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="pb-5 leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-top-1">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Newsletter() {
  const { t } = useT()
  const [email, setEmail] = useState('')
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6">
      <div className="flex flex-col items-center gap-6 border px-6 py-14 text-center md:py-20">
        <h2 className="font-serif text-3xl text-balance md:text-4xl">{t('newsletterTitle')}</h2>
        <p className="max-w-lg text-muted-foreground">{t('newsletterSubtitle')}</p>
        <form
          className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            toast.success(t('newsletterThanks'))
            setEmail('')
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            {t('newsletterPlaceholder')}
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('newsletterPlaceholder')}
            className="h-12 flex-1 border border-input bg-background px-4 text-sm outline-none focus:border-foreground"
          />
          <button type="submit" className="h-12 bg-foreground px-8 text-xs font-semibold uppercase tracking-[0.2em] text-background hover:opacity-85">
            {t('newsletterCta')}
          </button>
        </form>
      </div>
    </section>
  )
}
