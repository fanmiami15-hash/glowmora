'use client'

const brands = [
  { name: 'Dior', slug: 'dior', style: 'font-serif tracking-[0.24em]' },
  { name: 'CHANEL', slug: 'chanel', style: 'font-sans tracking-[0.28em]' },
  { name: 'YSL', slug: 'yvessaintlaurent', style: 'font-serif tracking-[0.2em]' },
  { name: 'Rare Beauty', slug: 'rarebeauty', style: 'font-serif tracking-tight' },
  { name: 'The Ordinary', slug: 'theordinary', style: 'font-sans tracking-[0.08em]' },
  { name: 'Estée Lauder', slug: 'esteelauder', style: 'font-serif tracking-[0.08em]' },
  { name: 'Lancôme', slug: 'lancome', style: 'font-serif tracking-[0.12em]' },
]

export function Brands() {
  const loop = [...brands, ...brands]
  return (
    <section aria-labelledby="brands-heading" className="overflow-hidden border-y border-[#eee6dc] bg-[#fbf8f3] py-14 md:py-20">
      <div className="mx-auto mb-9 max-w-7xl px-4 text-center md:px-6">
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#a58c6c]">The names you love</p>
        <h2 id="brands-heading" className="mt-3 font-serif text-3xl text-[#302a24] md:text-4xl">Discover Our Brands</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#81776b]">Explore iconic beauty houses and the brands setting new standards in skincare and makeup.</p>
      </div>
      <div className="brands-marquee relative" aria-label="Featured beauty brands">
        <div className="brands-track flex w-max items-center gap-4 px-2">
          {loop.map((brand, index) => (
            <div key={`${brand.name}-${index}`} aria-hidden={index >= brands.length} className="flex h-28 w-40 shrink-0 flex-col items-center justify-center gap-2 rounded-sm border border-[#e9dfd2] bg-white/80 px-5 shadow-[0_5px_24px_rgba(70,50,30,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#cbb99f] hover:shadow-md sm:w-48">
              <img
                src={`https://cdn.simpleicons.org/${brand.slug}/75634f`}
                alt=""
                loading="lazy"
                className="h-8 max-w-[90px] object-contain opacity-80"
                onError={(event) => { event.currentTarget.style.display = 'none' }}
              />
              <span className={`text-sm text-[#514638] ${brand.style}`}>{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-[10px] uppercase tracking-[0.2em] text-[#a49a8d]">Move your pointer over the brands to pause</p>
    </section>
  )
}
