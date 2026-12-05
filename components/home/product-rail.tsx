'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/field'
import { ProductCard } from '@/components/product-card'
import { useT, type TKey } from '@/lib/i18n'
import { useDB } from '@/lib/store'
import type { Product } from '@/lib/types'

const FILTERS: Record<string, (p: Product) => boolean> = {
  bestsellers: (p) => p.isBestseller,
  new: (p) => p.isNew,
  sale: (p) => Boolean(p.oldPrice && p.oldPrice > p.price),
  gifts: (p) => p.categoryId === 'gift-sets',
}

export function ProductRail({
  kind,
  title,
  subtitle,
  href,
}: {
  kind: keyof typeof FILTERS
  title: TKey
  subtitle: TKey
  href: string
}) {
  const { t } = useT()
  const { products } = useDB()
  const isGiftSection = kind === 'gifts'
  const list = products.filter(FILTERS[kind]).slice(0, isGiftSection ? 5 : 4)
  if (list.length === 0) return null

  return (
    <section className={isGiftSection ? 'my-10 bg-[#f5f0e7] py-14 md:my-16 md:py-20 dark:bg-[#28241f]' : 'mx-auto max-w-7xl px-4 py-16 md:px-6'}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
      <SectionHeading
        title={t(title)}
        subtitle={t(subtitle)}
        action={
          <Link href={href} className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] hover:underline underline-offset-8">
            {t('viewAll')}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        }
      />
      <div className={isGiftSection ? "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 md:gap-x-6" : "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6"}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      </div>
    </section>
  )
}
