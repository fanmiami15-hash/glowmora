import type { Metadata } from 'next'
import { ShopView } from '@/components/shop/shop-view'

export const metadata: Metadata = { title: 'Boutique · Glowmora' }

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const get = (k: string) => (typeof params[k] === 'string' ? (params[k] as string) : '')
  const q = get('q')
  const category = get('category')
  const brand = get('brand')
  const promo = get('promo') === '1'
  const sort = get('sort')
  return (
    <ShopView
      key={`${q}|${category}|${brand}|${promo}|${sort}`}
      initialQuery={q}
      initialCategory={category}
      initialBrand={brand}
      initialPromo={promo}
      initialSort={sort}
    />
  )
}
