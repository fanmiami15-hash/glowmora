'use client'

import Link from 'next/link'
import { SectionHeading } from '@/components/field'
import { useT } from '@/lib/i18n'
import { useDB } from '@/lib/store'

export function CategoriesGrid() {
  const { t, l } = useT()
  const { categories, products } = useDB()
  const visibleCategories = categories.filter((category) => category.id !== 'gift-sets').slice(0, 5)
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <SectionHeading title={t('categoriesTitle')} subtitle={t('categoriesSubtitle')} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 md:gap-4">
        {visibleCategories.map((c) => (
          <li key={c.id}>
            <Link href={`/shop?category=${c.id}`} className="group relative block aspect-[3/4] overflow-hidden bg-muted">
              <img
                src={c.image || '/placeholder.svg'}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className="font-serif text-xl md:text-2xl">{l(c.name)}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/75">
                  {t('productsCount', { n: products.filter((p) => p.categoryId === c.id).length })}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
