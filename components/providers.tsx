'use client'

import { useEffect } from 'react'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { setRegionalCurrency, useDB } from '@/lib/store'

function CurrencySync() {\n  useEffect(() => {\n    let active = true\n    fetch('/api/currency', { cache: 'no-store' })\n      .then((response) => {\n        if (!response.ok) throw new Error('Currency lookup failed')\n        return response.json()\n      })\n      .then((data: { currency: string; exchangeRate: number; countryCode: string; countryName: string }) => {\n        if (active && data.currency && Number.isFinite(data.exchangeRate) && data.exchangeRate > 0) {\n          setRegionalCurrency(data)\n        }\n      })\n      .catch(() => undefined)\n    return () => { active = false }\n  }, [])\n  return null\n}\n\nfunction LangSync() {
  const { lang } = useDB()
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return null
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <CurrencySync />\n      <LangSync />
      {children}
      <Toaster position="bottom-right" toastOptions={{ className: 'rounded-none' }} />
    </ThemeProvider>
  )
}
