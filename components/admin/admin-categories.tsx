'use client'

import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Field, Input, Textarea } from '@/components/field'
import { Modal } from '@/components/modal'
import { ImageInput } from '@/components/admin/image-input'
import { useT, type TKey } from '@/lib/i18n'
import { deleteCategory, saveCategory, useDB } from '@/lib/store'

type Draft = { id?: string; nameFr: string; nameEn: string; descFr: string; descEn: string; image: string }

export function AdminCategories() {
  const { t, l } = useT()
  const { categories, products } = useDB()
  const [draft, setDraft] = useState<Draft | null>(null)
  const [error, setError] = useState<TKey | null>(null)

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    if (!draft.nameFr.trim()) return setError('requiredField')
    try {
      saveCategory({
        id: draft.id,
        name: { fr: draft.nameFr.trim(), en: draft.nameEn.trim() || draft.nameFr.trim() },
        description: { fr: draft.descFr.trim(), en: draft.descEn.trim() || draft.descFr.trim() },
        image: draft.image || '/placeholder.svg',
      })
    } catch {
      return setError('storageFull')
    }
    toast.success(t('saved'))
    setDraft(null)
  }

  const set = (k: keyof Draft, v: string) => setDraft((d) => (d ? { ...d, [k]: v } : d))

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => { setError(null); setDraft({ nameFr: '', nameEn: '', descFr: '', descEn: '', image: '' }) }}
          className="inline-flex h-11 items-center gap-2 bg-foreground px-5 text-xs font-semibold uppercase tracking-widest text-background hover:opacity-85"
        >
          <Plus className="size-4" aria-hidden="true" /> {t('addCategory')}
        </button>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const count = products.filter((p) => p.categoryId === c.id).length
          return (
            <li key={c.id} className="flex gap-4 border p-4">
              <img src={c.image || '/placeholder.svg'} alt="" className="size-20 shrink-0 object-cover" />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="font-serif text-lg">{l(c.name)}</p>
                <p className="text-xs text-muted-foreground">{t('productsCount', { n: count })}</p>
                <div className="mt-auto flex gap-1">
                  <button
                    type="button"
                    onClick={() => { setError(null); setDraft({ id: c.id, nameFr: c.name.fr, nameEn: c.name.en, descFr: c.description.fr, descEn: c.description.en, image: c.image }) }}
                    aria-label={`${t('edit')} ${l(c.name)}`}
                    className="p-2 hover:bg-muted"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (count > 0) return toast.error(t('categoryHasProducts'))
                      if (window.confirm(t('confirmDelete'))) {
                        deleteCategory(c.id)
                        toast.success(t('deleted'))
                      }
                    }}
                    aria-label={`${t('delete')} ${l(c.name)}`}
                    className="p-2 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      {draft ? (
        <Modal title={draft.id ? t('editCategory') : t('addCategory')} onClose={() => setDraft(null)} closeLabel={t('close')}>
          <form onSubmit={save} noValidate className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('nameFr')} htmlFor="cf-nfr"><Input id="cf-nfr" value={draft.nameFr} onChange={(e) => set('nameFr', e.target.value)} required /></Field>
              <Field label={t('nameEn')} htmlFor="cf-nen"><Input id="cf-nen" value={draft.nameEn} onChange={(e) => set('nameEn', e.target.value)} /></Field>
            </div>
            <Field label={t('descriptionFr')} htmlFor="cf-dfr"><Textarea id="cf-dfr" value={draft.descFr} onChange={(e) => set('descFr', e.target.value)} /></Field>
            <Field label={t('descriptionEn')} htmlFor="cf-den"><Textarea id="cf-den" value={draft.descEn} onChange={(e) => set('descEn', e.target.value)} /></Field>
            <fieldset>
              <legend className="mb-1.5 text-xs font-medium uppercase tracking-wider">{t('image')}</legend>
              <ImageInput id="cf-image" value={draft.image} onChange={(v) => set('image', v)} />
            </fieldset>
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
