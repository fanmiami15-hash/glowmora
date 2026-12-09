'use client'

import Link from 'next/link'
import { SectionHeading } from '@/components/field'
import { useT } from '@/lib/i18n'

export function Testimonials() {
  const { lang } = useT()
  return (
    <section className="bg-muted/60 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title={lang === 'fr' ? 'Votre avis compte' : 'Your feedback matters'}
          subtitle={lang === 'fr' ? 'Vous avez testé un produit ? Partagez votre expérience avec la communauté Glowmora.' : 'Tried a product? Share your experience with the Glowmora community.'}
        />
        <div className="flex justify-center">
          <Link href="/shop" className="inline-flex h-11 items-center justify-center bg-foreground px-7 text-xs font-semibold uppercase tracking-[0.18em] text-background transition-opacity hover:opacity-85">
            {lang === 'fr' ? 'Découvrir les produits' : 'Explore products'}
          </Link>
        </div>
      </div>
    </section>
  )
}
