import type { MetadataRoute } from 'next'
import { SEED_PRODUCTS } from '@/lib/seed'

const siteUrl = 'https://glowmora-theta.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const products = Array.from(new Map(SEED_PRODUCTS.map((product) => [product.id, product])).values())

  return [
    {
      url: siteUrl,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/shop`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...products.map((product) => ({
      url: `${siteUrl}/product/${product.id}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ]
}
