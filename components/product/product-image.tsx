'use client'

import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export function ProductImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [useProxy, setUseProxy] = useState(false)
  const [failed, setFailed] = useState(false)

  // Some product hosts reject direct hotlinking; retry through a lightweight image proxy.
  // Also remove malformed encoded quote characters found in a few legacy catalogue URLs.
  const cleanSrc = src?.replace(/%27/gi, '')
  const imageSrc = useProxy && cleanSrc
    ? `https://images.weserv.nl/?url=${encodeURIComponent(cleanSrc.replace(/^https?:\/\//, ''))}&output=webp`
    : cleanSrc

  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-[#f4f0e9] text-[#9a8d7d] ${className}`}>
        <div className="flex flex-col items-center gap-2 p-4 text-center">
          <ImageOff className="size-8 opacity-60" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.14em]">Image indisponible</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!useProxy) setUseProxy(true)
        else setFailed(true)
      }}
      className={className}
    />
  )
}
