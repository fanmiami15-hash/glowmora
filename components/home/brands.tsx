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
  return (
    <section aria-labelledby="brands-heading" className="border-y border-border bg-muted/40 py-12 md:py-16">
      <div className="mx-auto mb-8 max-w-7xl px-4 text-center md:px-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">The names you love</p>
        <h2 id="brands-heading" className="mt-3 font-serif text-3xl text-foreground md:text-4xl">Discover Our Brands</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">Explore the official collections from your favorite beauty brands.</p>
      </div>
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 md:gap-4 lg:grid-cols-6 md:px-6">
        {FEATURED_BRANDS.map((brand) => (
          <li key={brand.name}>
            <Link href={'/shop?brand=' + encodeURIComponent(brand.name)} aria-label={'Shop ' + brand.name} className="group flex h-24 items-center justify-center rounded-lg border border-border bg-white p-5 shadow-sm transition-colors hover:border-foreground/40 hover:bg-background sm:h-28">
              <img src={brand.logo} alt={brand.alt} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
