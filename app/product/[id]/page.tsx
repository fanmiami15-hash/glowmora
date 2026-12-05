import type { Metadata } from 'next'
import { ProductDetail } from '@/components/product/product-detail'
import { SEED_PRODUCTS } from '@/lib/seed'

const siteUrl = 'https://glowmora-theta.vercel.app'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = SEED_PRODUCTS.find((item) => item.id === id)

  if (!product) {
    return {
      title: 'Produit introuvable',
      robots: { index: false, follow: true },
    }
  }

  const title = `${product.name} – ${product.brand}`
  const description = `${product.description.fr} Découvrez ${product.name} sur Glowmora.`.slice(0, 160)

  return {
    title,
    description,
    alternates: { canonical: `/product/${id}` },
    openGraph: {
      type: 'website',
      url: `${siteUrl}/product/${id}`,
      title: `${title} | Glowmora`,
      description,
      siteName: 'Glowmora',
      images: [{ url: product.image, alt: `${product.brand} ${product.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Glowmora`,
      description,
      images: [product.image],
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ProductDetail id={id} />
}
