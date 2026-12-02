'use client'

import Link from 'next/link'
import { useT } from '@/lib/i18n'

export function PageLoading() {
  const { t } = useT()
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <span className="size-6 animate-spin rounded-full border-2 border-foreground border-t-transparent" aria-hidden="true" />
      <span className="sr-only">{t('loading')}</span>
    </div>
  )
}

export function PageMessage({
  title,
  text,
  href,
  cta,
}: {
  title: string
  text?: string
  href: string
  cta: string
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-serif text-3xl">{title}</h1>
      {text ? <p className="text-muted-foreground">{text}</p> : null}
      <Link href={href} className="mt-2 inline-flex h-12 items-center bg-foreground px-8 text-xs font-semibold uppercase tracking-[0.2em] text-background hover:opacity-85">
        {cta}
      </Link>
    </div>
  )
}
