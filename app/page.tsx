import type { Metadata } from 'next'
import { Hero } from '@/components/home/hero'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: 'https://glowmora-theta.vercel.app', title: 'Glowmora | Beauté, maquillage, soins & parfums' },
}
import { WelcomePopup } from '@/components/home/welcome-popup'
import { Benefits } from '@/components/home/benefits'
import { Brands } from '@/components/home/brands'
import { CategoriesGrid } from '@/components/home/categories-grid'
import { KoreanRoutineFeature } from '@/components/home/korean-routine-feature'
import { BeautyRoutineBuilder } from '@/components/home/beauty-routine-builder'
import { ProductRail } from '@/components/home/product-rail'
import { PromoBanner } from '@/components/home/promo-banner'
import { FaqSection, Newsletter } from '@/components/home/faq-newsletter'

export default function HomePage() {
  return (
    <>
      <WelcomePopup />
      <Hero />
      <Benefits />
      <Brands />
      <CategoriesGrid />
      <KoreanRoutineFeature />
      <BeautyRoutineBuilder />
      <ProductRail kind="bestsellers" title="bestsellersTitle" subtitle="bestsellersSubtitle" href="/shop?sort=rating" />
      <PromoBanner />
      <ProductRail kind="new" title="newTitle" subtitle="newSubtitle" href="/shop?sort=newest" />
      <ProductRail kind="sale" title="saleTitle" subtitle="saleSubtitle" href="/shop?promo=1" />
      <FaqSection />
      <Newsletter />
    </>
  )
}
