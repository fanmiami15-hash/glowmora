import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Providers } from '@/components/providers'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

const siteUrl = new URL('https://glowmora-theta.vercel.app')

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Glowmora | Beauté, maquillage, soins & parfums',
    template: '%s | Glowmora',
  },
  description:
    'Explorez la sélection Glowmora de maquillage, soins de la peau, parfums et essentiels beauté. Trouvez vos prochains favoris.',
  applicationName: 'Glowmora',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: siteUrl,
    siteName: 'Glowmora',
    title: 'Glowmora | Beauté, maquillage, soins & parfums',
    description: 'Maquillage, soins de la peau, parfums et essentiels beauté à découvrir sur Glowmora.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glowmora | Beauté & soins',
    description: 'Découvrez maquillage, soins, parfums et essentiels beauté sur Glowmora.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: { icon: '/icon.svg', shortcut: '/icon.svg', apple: '/icon.svg' },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-dvh flex-col pb-20 antialiased md:pb-0">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <MobileBottomNav />
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
