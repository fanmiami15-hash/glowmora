const brands = ['DIOR', 'CHANEL', 'YSL', 'Rare Beauty', 'The Ordinary', 'Estée Lauder', 'Lancôme']

export function Brands() {
  return (
    <section aria-labelledby="brands-heading" className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
      <div className="mb-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">The names you love</p>
        <h2 id="brands-heading" className="mt-3 font-serif text-3xl md:text-4xl">Discover Our Brands</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">Explore iconic beauty houses and the brands setting new standards in skincare and makeup.</p>
      </div>
      <div className="grid grid-cols-2 items-center gap-px border bg-border sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {brands.map((brand) => (
          <div key={brand} className="flex min-h-24 items-center justify-center bg-background px-3 py-6 text-center font-serif text-lg font-semibold tracking-[0.12em] transition-colors hover:bg-muted md:min-h-28">
            {brand}
          </div>
        ))}
      </div>
    </section>
  )
}
