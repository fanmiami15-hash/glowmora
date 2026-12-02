'use client'

import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/field'
import { Stars } from '@/components/stars'
import { TESTIMONIALS } from '@/lib/content'
import { useT } from '@/lib/i18n'

export function Testimonials() {
  const { t, lang } = useT()
  return (
    <section className="bg-muted/60 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading title={t('testimonialsTitle')} subtitle={t('testimonialsSubtitle')} />
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {TESTIMONIALS[lang].map((item) => (
            <li key={item.name} className="flex flex-col gap-5 bg-background p-8 transition-transform duration-300 hover:-translate-y-1">
              <Quote className="size-8 text-muted-foreground/50" aria-hidden="true" />
              <blockquote className="font-serif text-lg leading-relaxed text-pretty">{item.quote}</blockquote>
              <div className="mt-auto flex items-center justify-between border-t pt-5">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
                <Stars value={item.rating} label={t('outOf5', { n: item.rating })} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
