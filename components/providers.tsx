'use client'

import { useEffect } from 'react'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { useDB } from '@/lib/store'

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
      <LangSync />
      {children}
      <Toaster position="bottom-right" toastOptions={{ className: 'rounded-none' }} />
    </ThemeProvider>
  )
}
