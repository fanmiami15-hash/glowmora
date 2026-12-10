'use client'

import Link from 'next/link'
import { useDB } from '@/lib/store'
import { useT } from '@/lib/i18n'

export function KoreanRoutineFeature() {
  const { products } = useDB()
  const { lang } = useT()
  const skincareCount = products.filter((product) => product.categoryId === 'korean-routine' && product.subCategory === 'skincare').length
  const haircareCount = products.filter((product) => product.categoryId === 'korean-routine' && product.subCategory === 'haircare').length

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20">
      <div className="grid overflow-hidden bg-[#f2ece2] text-[#342b23] md:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden md:min-h-[390px]">
          <img
            src="https://glowbyareum.co.za/cdn/shop/files/SKIN1004_MadagascarCentellaAmpoule55ml_d5da9d7a-5616-482b-839d-48a5c6c663b1.jpg?v=1771788234&width=1445"
            alt="Korean skincare product from SKIN1004"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <span className="absolute bottom-5 left-5 bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4b3b2c]">K-Beauty Edit</span>
        </div>
        <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9a8062]">Glowmora discovery</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Korean Routine</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#6c5c4c]">
            {lang === 'fr'
              ? 'Découvrez les essentiels K-beauty les plus appréciés : des soins visage iconiques aux rituels capillaires coréens.'
              : 'Discover beloved K-beauty essentials, from iconic facial skincare to Korean haircare rituals.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <div className="min-w-32 border border-[#d8cbb9] bg-white/55 px-4 py-3">
              <span className="block font-serif text-2xl tabular-nums">{skincareCount}</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-[#786754]">Skincare</span>
            </div>
            <div className="min-w-32 border border-[#d8cbb9] bg-white/55 px-4 py-3">
              <span className="block font-serif text-2xl tabular-nums">{haircareCount}</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-[#786754]">Haircare</span>
            </div>
          </div>
          <Link href="/shop?category=korean-routine" className="mt-8 inline-flex h-12 w-fit items-center justify-center border border-[#47382a] bg-[#47382a] px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#6a5540]">
            {lang === 'fr' ? 'Découvrir la collection' : 'Explore the collection'}
          </Link>
        </div>
      </div>
    </section>
  )
}
