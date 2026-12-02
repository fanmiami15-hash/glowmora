'use client'

import { useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Field, Input, Select, Textarea } from '@/components/field'
import { Modal } from '@/components/modal'
import { ImageInput } from '@/components/admin/image-input'
import { formatPrice, useT, type TKey } from '@/lib/i18n'
import { deleteProduct, saveProduct, useDB } from '@/lib/store'
import type { Product } from '@/lib/types'

type Draft = {
  id?: string
  name: string
  brand: string
  categoryId: string
  price: string
  oldPrice: string
  stock: string
  image: string
  descFr: string
  descEn: string
  isNew: boolean
  isBestseller: boolean
}

const toDraft = (p?: Product): Draft => ({
  id: p?.id,
  name: p?.name ?? '',
  brand: p?.brand ?? '',
  categoryId: p?.categoryId ?? '',
  price: p ? String(p.price) : '',
  oldPrice: p?.oldPrice ? String(p.oldPrice) : '',
  stock: p ? String(p.stock) : '10',
  image: p?.image ?? '',
  descFr: p?.description.fr ?? '',
  descEn: p?.description.en ?? '',
  isNew: p?.isNew ?? true,
  isBestseller: p?.isBestseller ?? false,
})

export function AdminProducts() {
  const { t, l, lang } = useT()
  const { products, categories } = useDB()
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [error, setError] = useState<TKey | null>(null)

  const list = products.filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase()))

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    const price = Number(draft.price)
    const oldPrice = draft.oldPrice ? Number(draft.oldPrice) : undefined
    if (!draft.name.trim() || !draft.brand.trim() || !draft.categoryId) return setError('requiredField')
    if (!Number.isFinite(price) || price <= 0 || (oldPrice !== undefined && !(oldPrice > 0))) return setError('invalidPrice')
    const existing = products.find((p) => p.id === draft.id)
    try {
      saveProduct({
        id: draft.id,
        createdAt: existing?.createdAt,
        name: draft.name.trim(),
        brand: draft.brand.trim(),
        categoryId: draft.categoryId,
        price: Math.round(price * 100) / 100,
        oldPrice: oldPrice && oldPrice > price ? Math.round(oldPrice * 100) / 100 : undefined,
        stock: Math.max(0, Math.floor(Number(draft.stock) || 0)),
        image: draft.image || '/placeholder.svg',
        description: { fr: draft.descFr.trim(), en: draft.descEn.trim() || draft.descFr.trim() },
        isNew: draft.isNew,
        isBestseller: draft.isBestseller,
      })
    } catch {
      return setError('storageFull')
    }
    toast.success(t('saved'))
    setDraft(null)
  }

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d))

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-xs">
          <label htmlFor="admin-product-search" className="sr-only">{t('searchProducts')}</label>
          <Input id="admin-product-search" type="search" placeholder={t('searchProducts')} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        </div>
        <button type="button" onClick={() => { setError(null); setDraft(toDraft()) }} className="inline-flex h-11 items-center gap-2 bg-foreground px-5 text-xs font-semibold uppercase tracking-widest text-background hover:opacity-85">
          <Plus className="size-4" aria-hidden="true" /> {t('addProduct')}
        </button>
      </div>

      <div className="overflow-x-auto border">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="p-3 font-medium">{t('product')}</th>
              <th scope="col" className="p-3 font-medium">{t('category')}</th>
              <th scope="col" className="p-3 text-right font-medium">{t('price')}</th>
              <th scope="col" className="p-3 text-right font-medium">{t('stock')}</th>
              <th scope="col" className="p-3 text-right font-medium">{t('actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {list.map((p) => {
              const cat = categories.find((c) => c.id === p.categoryId)
              return (
                <tr key={p.id} className="hover:bg-muted/30">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image || '/placeholder.svg'} alt="" className="size-12 shrink-0 object-cover" />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">{cat ? l(cat.name) : '—'}</td>
                  <td className="p-3 text-right">
                    {formatPrice(p.price, lang)}
                    {p.oldPrice ? <span className="block text-xs text-muted-foreground line-through">{formatPrice(p.oldPrice, lang)}</span> : null}
                  </td>
                  <td className={`p-3 text-right ${p.stock < 10 ? 'font-semibold text-destructive' : ''}`}>{p.stock}</td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <button type="button" onClick={() => { setError(null); setDraft(toDraft(p)) }} aria-label={`${t('edit')} ${p.name}`} className="p-2 hover:bg-muted">
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(t('confirmDelete'))) {
                            deleteProduct(p.id)
                            toast.success(t('deleted'))
                          }
                        }}
                        aria-label={`${t('delete')} ${p.name}`}
                        className="p-2 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {draft ? (
        <Modal title={draft.id ? t('editProduct') : t('addProduct')} onClose={() => setDraft(null)} closeLabel={t('close')}>
          <form onSubmit={save} noValidate className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('productName')} htmlFor="pf-name">
                <Input id="pf-name" value={draft.name} onChange={(e) => set('name', e.target.value)} required />
              </Field>
              <Field label={t('brand')} htmlFor="pf-brand">
                <Input id="pf-brand" value={draft.brand} onChange={(e) => set('brand', e.target.value)} required />
              </Field>
              <Field label={t('category')} htmlFor="pf-cat" className="sm:col-span-2">
                <Select id="pf-cat" value={draft.categoryId} onChange={(e) => set('categoryId', e.target.value)} required>
                  <option value="">{t('selectCategory')}</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{l(c.name)}</option>)}
                </Select>
              </Field>
              <Field label={`${t('price')} (€)`} htmlFor="pf-price">
                <Input id="pf-price" type="number" min={0} step="0.01" value={draft.price} onChange={(e) => set('price', e.target.value)} required />
              </Field>
              <Field label={`${t('oldPrice')} (€)`} htmlFor="pf-old">
                <Input id="pf-old" type="number" min={0} step="0.01" value={draft.oldPrice} onChange={(e) => set('oldPrice', e.target.value)} />
              </Field>
              <Field label={t('stock')} htmlFor="pf-stock">
                <Input id="pf-stock" type="number" min={0} step="1" value={draft.stock} onChange={(e) => set('stock', e.target.value)} />
              </Field>
              <div className="flex flex-col justify-end gap-2 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-foreground" checked={draft.isNew} onChange={(e) => set('isNew', e.target.checked)} />{t('isNew')}</label>
                <label className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-foreground" checked={draft.isBestseller} onChange={(e) => set('isBestseller', e.target.checked)} />{t('isBestseller')}</label>
              </div>
            </div>
            <fieldset>
              <legend className="mb-1.5 text-xs font-medium uppercase tracking-wider">{t('image')}</legend>
              <ImageInput id="pf-image" value={draft.image} onChange={(v) => set('image', v)} />
            </fieldset>
            <Field label={t('descriptionFr')} htmlFor="pf-dfr">
              <Textarea id="pf-dfr" value={draft.descFr} onChange={(e) => set('descFr', e.target.value)} />
            </Field>
            <Field label={t('descriptionEn')} htmlFor="pf-den">
              <Textarea id="pf-den" value={draft.descEn} onChange={(e) => set('descEn', e.target.value)} />
            </Field>
            {error ? <p className="text-sm text-destructive" role="alert">{t(error)}</p> : null}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setDraft(null)} className="h-11 border px-5 text-xs font-semibold uppercase tracking-widest hover:bg-muted">{t('cancel')}</button>
              <button type="submit" className="h-11 bg-foreground px-6 text-xs font-semibold uppercase tracking-widest text-background hover:opacity-85">{t('save')}</button>
            </div>
          </form>
        </Modal>
      ) : null}
    </div>
  )
}
