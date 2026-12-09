'use client'

import { useEffect, useMemo, useState } from 'react'
import { ImageOff } from 'lucide-react'

type ProductImageProps = {
  src: string
  alt: string
  className?: string
  priority?: boolean
  fallbackSources?: string[]
  fallbackSrc?: string
}

export function ProductImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackSources = [],
  fallbackSrc,
}: ProductImageProps) {
  const sources = useMemo(
    () => [...new Set([src, ...fallbackSources, fallbackSrc].filter((value): value is string => Boolean(value)))],
    [src, fallbackSources, fallbackSrc],
  )
  const [sourceIndex, setSourceIndex] = useState(0)

  useEffect(() => {
    setSourceIndex(0)
  }, [sources])

  const currentSrc = sources[sourceIndex]

  if (!currentSrc) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-[#f5f1e9] text-[#8b7864] ${className}`}>
        <div className="flex flex-col items-center gap-2 p-4 text-center">
          <ImageOff className="size-7 opacity-50" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.14em]">Glowmora</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setSourceIndex((index) => Math.min(index + 1, sources.length))}
      className={className}
    />
  )
}
