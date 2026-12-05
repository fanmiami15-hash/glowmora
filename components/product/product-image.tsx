'use client'

import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export function ProductImage({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-transparent text-[#8b7864] ${className}`}>
        <div className="flex flex-col items-center gap-2 p-4 text-center">
          <ImageOff className="size-8 opacity-60" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.14em]">Image indisponible</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
