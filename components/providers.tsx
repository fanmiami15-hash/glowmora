'use client'

import { useEffect } from 'react'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { setRegionalCurrency, useDB } from '@/lib/store'

function CurrencySync() {
  useEffect(() => {
    let active = true
    fetch('/api/currency', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Currency lookup failed')
        return response.json()
      })
      .then((data: { currency: string; exchangeRate: number; countryCode: string; countryName: string }) => {
        if (active && data.currency && Number.isFinite(data.exchangeRate) && data.exchangeRate > 0) {
          setRegionalCurrency(data)
        }
      })
      .catch(() => undefined)
    return () => { active = false }
  }, [])
  return null
}

function LangSync() {
  const { lang } = useDB()
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return null
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <CurrencySync />
      <LangSync />
      {children}
      <Toaster position="bottom-right" toastOptions={{ className: 'rounded-none' }} />
    </ThemeProvider>
  )
}
