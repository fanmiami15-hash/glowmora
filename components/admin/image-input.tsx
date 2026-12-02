'use client'

import { Upload } from 'lucide-react'
import { Input } from '@/components/field'
import { useT } from '@/lib/i18n'

async function fileToDataUrl(file: File, maxSize = 640) {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = url
    await img.decode()
    const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.width * scale)
    canvas.height = Math.round(img.height * scale)
    canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.82)
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function ImageInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const { t } = useT()
  return (
    <div className="flex gap-3">
      <div className="size-20 shrink-0 overflow-hidden border bg-muted">
        {value ? <img src={value || '/placeholder.svg'} alt="" className="size-full object-cover" /> : null}
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor={id} className="sr-only">{t('imageUrl')}</label>
        <Input id={id} placeholder={t('imageUrl')} value={value.startsWith('data:') ? '' : value} onChange={(e) => onChange(e.target.value)} />
        <label className="inline-flex h-10 w-fit cursor-pointer items-center gap-2 border px-4 text-xs font-semibold uppercase tracking-widest hover:bg-muted focus-within:ring-2 focus-within:ring-ring">
          <Upload className="size-4" aria-hidden="true" />
          {t('uploadImage')}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (file) onChange(await fileToDataUrl(file))
              e.target.value = ''
            }}
          />
        </label>
      </div>
    </div>
  )
}
