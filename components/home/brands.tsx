'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { useDB, slugify } from '@/lib/store'

export function Brands() {
  const { products } = useDB()
  const brands = useMemo(() => {
    const unique = new Map<string, { name: string; image: string; count: number }>()
    for (const product of products) {
      const current = unique.get(product.brand)
      if (current) current.count += 1
      else unique.set(product.brand, { name: product.brand, image: product.image, count: 1 })
    }
    return Array.from(unique.values()).sort((a, b) => a.name.localeCompare(b.name))
  }, [products])

  if (!brands.length) return null
  const loop = [...brands, ...brands]

  return (
    <section aria-labelledby="brands-heading" className="overflow-hidden border-y border-[#eee6dc] bg-[#fbf8f3] py-14 md:py-20">
      <div className="mx-auto mb-9 max-w-7xl px-4 text-center md:px-6">
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#a58c6c]">The names you love</p>
        <h2 id="brands-heading" className="mt-3 font-serif text-3xl text-[#302a24] md:text-4xl">Discover Our Brands</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#81776b]">Choose a brand to explore its products and collections.</p>
      </div>
      <div className="brands-marquee relative" aria-label="Featured beauty brands">
        <div className="brands-track flex w-max items-center gap-4 px-2">
          {loop.map((brand, index) => (
            <Link
              key={`${brand.name}-${index}`}
              href={`/shop?brand=${encodeURIComponent(brand.name)}`}
              aria-hidden={index >= brands.length}
              tabIndex={index >= brands.length ? -1 : undefined}
              className="group relative flex h-40 w-52 shrink-0 items-end overflow-hidden rounded-sm border border-[#e9dfd2] bg-[#e9dfd2] text-white shadow-[0_5px_24px_rgba(70,50,30,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-48 sm:w-64"
            >
              <img src={brand.image || '/placeholder.svg'} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="relative z-10 w-full p-4 text-left sm:p-5">
                <span className="block font-serif text-xl tracking-[0.12em] drop-shadow-md sm:text-2xl">{brand.name}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-white/85">{brand.count} {brand.count === 1 ? 'product' : 'products'} · Discover</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-[10px] uppercase tracking-[0.2em] text-[#a49a8d]">Select a brand to see its products</p>
    </section>
  )
}
