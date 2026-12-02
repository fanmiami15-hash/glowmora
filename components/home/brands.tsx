'use client'

import Link from 'next/link'

const FEATURED_BRANDS = [
  { name: 'CHANEL', logo: 'https://img.favpng.com/12/7/16/chanel-logo-perfume-fashion-brand-png-favpng-LA6mpJ2pHCd818QWdNEweDTez.jpg', alt: 'CHANEL logo' },
  { name: 'CeraVe', logo: 'https://barbiephar.com/cdn/shop/collections/cerave-845023.png?v=1727177202', alt: 'CeraVe logo' },
  { name: 'La Roche-Posay', logo: 'https://www.importacionessumak.com/cdn/shop/collections/la-roche-posay-logo.png?v=1780346132', alt: 'La Roche-Posay logo' },
  { name: 'Dior', logo: 'https://www.liblogo.com/img-logo/di695d9e7-dior-logo-dior-logo-.png', alt: 'Dior logo' },
  { name: 'The Ordinary', logo: 'https://cdn.shopify.com/s/files/1/0656/2922/5185/files/vendorimg_The_Ordinary.png', alt: 'The Ordinary logo' },
  { name: 'Rare Beauty', logo: 'https://images.seeklogo.com/logo-png/43/1/rare-beauty-logo-png_seeklogo-439975.png', alt: 'Rare Beauty logo' },
]

export function Brands() {
  const loop = [...FEATURED_BRANDS, ...FEATURED_BRANDS]

  return (
    <section aria-labelledby="brands-heading" className="overflow-hidden border-y border-[#eee6dc] bg-[#fbf8f3] py-14 md:py-20">
      <div className="mx-auto mb-9 max-w-7xl px-4 text-center md:px-6">
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#a58c6c]">The names you love</p>
        <h2 id="brands-heading" className="mt-3 font-serif text-3xl text-[#302a24] md:text-4xl">Discover Our Brands</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#81776b]">Explore the official collections from your favorite beauty brands.</p>
      </div>
      <div className="brands-marquee relative" aria-label="Featured beauty brands">
        <div className="brands-track flex w-max items-center gap-4 px-2">
          {loop.map((brand, index) => (
            <Link
              key={`${brand.name}-${index}`}
              href={`/shop?brand=${encodeURIComponent(brand.name)}`}
              aria-label={`Shop ${brand.name}`}
              aria-hidden={index >= FEATURED_BRANDS.length}
              tabIndex={index >= FEATURED_BRANDS.length ? -1 : undefined}
              className="group flex h-32 w-52 shrink-0 items-center justify-center rounded-sm border border-[#e9dfd2] bg-white px-7 py-6 shadow-[0_5px_24px_rgba(70,50,30,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-36 sm:w-64"
            >
              <img src={brand.logo} alt={index >= FEATURED_BRANDS.length ? '' : brand.alt} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
            </Link>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-[10px] uppercase tracking-[0.2em] text-[#a49a8d]">Select a logo to view its products</p>
    </section>
  )
}
