'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Droplets, Leaf, Moon, Sun, Sparkles, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import { addToCart, useDB } from '@/lib/store'
import { useT } from '@/lib/i18n'
import type { Product, SkinType } from '@/lib/types'

type Concern = 'hydration' | 'acne' | 'glow' | 'pores' | 'sensitivity' | 'aging'

const CONCERNS: { id: Concern; fr: string; en: string; terms: string[] }[] = [
  { id: 'hydration', fr: 'Déshydratation', en: 'Dehydration', terms: ['hydrat', 'hyaluronic', 'hyaluronique', 'ceramide', 'glycerin', 'glycérine', 'dry'] },
  { id: 'acne', fr: 'Imperfections & boutons', en: 'Blemishes & breakouts', terms: ['acne', 'acné', 'blemish', 'breakout', 'salicylic', 'salicylique', 'niacinamide', 'bha'] },
  { id: 'glow', fr: 'Teint terne & éclat', en: 'Dullness & glow', terms: ['bright', 'éclat', 'glow', 'vitamin c', 'vitamine c', 'dark spot', 'tache'] },
  { id: 'pores', fr: 'Pores & texture', en: 'Pores & texture', terms: ['pore', 'texture', 'exfol', 'aha', 'bha', 'glycolic', 'glycolique'] },
  { id: 'sensitivity', fr: 'Rougeurs & sensibilité', en: 'Redness & sensitivity', terms: ['sensitive', 'sensible', 'calm', 'apais', 'sooth', 'barrier', 'barrière', 'cica'] },
  { id: 'aging', fr: 'Premières rides & fermeté', en: 'Fine lines & firmness', terms: ['retinol', 'rétinol', 'peptide', 'wrinkle', 'ride', 'firm', 'anti-age', 'anti-âge'] },
]

const SKIN_TYPES: { id: SkinType; fr: string; en: string }[] = [
  { id: 'oily', fr: 'Grasse', en: 'Oily' },
  { id: 'dry', fr: 'Sèche', en: 'Dry' },
  { id: 'combination', fr: 'Mixte', en: 'Combination' },
  { id: 'sensitive', fr: 'Sensible', en: 'Sensitive' },
]

type StepKind = 'cleanser' | 'serum' | 'moisturizer' | 'spf' | 'treatment'

const STEP_TERMS: Record<StepKind, string[]> = {
  cleanser: ['cleanser', 'nettoyant', 'gel moussant', 'lotion lavante', 'cleansing', 'wash'],
  serum: ['serum', 'sérum', 'vitamin', 'vitamine', 'niacinamide', 'hyaluronic'],
  moisturizer: ['cream', 'crème', 'moistur', 'hydratant', 'lotion', 'baume'],
  spf: ['spf', 'sunscreen', 'sun cream', 'solaire', 'uv', 'protection solaire'],
  treatment: ['retinol', 'rétinol', 'peeling', 'exfol', 'acid', 'acide', 'blemish', 'imperfection'],
}

function productText(product: Product) {
  return [product.name, product.description.fr, product.description.en, product.ingredientsINCI ?? ''].join(' ').toLowerCase()
}

function scoreProduct(product: Product, skinType: SkinType, concerns: Concern[], kind: StepKind) {
  const text = productText(product)
  let score = product.skinTypes?.includes(skinType) ? 5 : product.skinTypes?.length ? -2 : 0
  score += STEP_TERMS[kind].some((term) => text.includes(term)) ? 5 : 0
  for (const concern of concerns) {
    const match = CONCERNS.find((item) => item.id === concern)
    if (match?.terms.some((term) => text.includes(term))) score += 3
  }
  if (skinType === 'sensitive' && /fragrance|parfum|alcohol denat/.test(text)) score -= 1
  return score
}

export function BeautyRoutineBuilder() {
  const { products } = useDB()
  const { lang } = useT()
  const isFr = lang === 'fr'
  const [skinType, setSkinType] = useState<SkinType | ''>('')
  const [concerns, setConcerns] = useState<Concern[]>([])
  const [showRoutine, setShowRoutine] = useState(false)

  const skincare = useMemo(() => products.filter((product) => product.categoryId === 'skincare' && product.stock > 0), [products])

  const routine = useMemo(() => {
    if (!skinType) return null
    const choose = (kind: StepKind) => {
      const ranked = skincare
        .map((product) => ({ product, score: scoreProduct(product, skinType, concerns, kind) }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
      return ranked[0]?.product
    }
    const morning = [
      { kind: 'cleanser' as const, product: choose('cleanser'), time: 'morning' },
      { kind: 'serum' as const, product: choose('serum'), time: 'morning' },
      { kind: 'moisturizer' as const, product: choose('moisturizer'), time: 'morning' },
      { kind: 'spf' as const, product: choose('spf'), time: 'morning' },
    ].filter((step) => step.product)
    const evening = [
      { kind: 'cleanser' as const, product: choose('cleanser'), time: 'evening' },
      { kind: 'treatment' as const, product: choose('treatment'), time: 'evening' },
      { kind: 'moisturizer' as const, product: choose('moisturizer'), time: 'evening' },
    ].filter((step) => step.product)
    return { morning, evening }
  }, [skincare, skinType, concerns])

  const addWholeRoutine = () => {
    if (!routine) return
    const uniqueProducts = [...new Map(
      [...routine.morning, ...routine.evening]
        .filter((step) => step.product)
        .map((step) => [step.product!.id, step.product!] as const),
    ).values()]
    if (!uniqueProducts.length) {
      toast.error(isFr ? 'Aucun produit disponible à ajouter.' : 'No available products to add.')
      return
    }
    uniqueProducts.forEach((product) => addToCart(product.id, 1))
    toast.success(isFr ? 'Votre routine a été ajoutée au panier.' : 'Your routine has been added to the cart.', {
      description: isFr ? `${uniqueProducts.length} produits` : `${uniqueProducts.length} products`,
    })
  }

  const toggleConcern = (id: Concern) => {
    setConcerns((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
    setShowRoutine(false)
  }

  const stepLabels: Record<StepKind, string> = {
    cleanser: isFr ? 'Nettoyer' : 'Cleanse',
    serum: isFr ? 'Cibler vos besoins' : 'Target your concerns',
    moisturizer: isFr ? 'Hydrater' : 'Moisturize',
    spf: isFr ? 'Protéger du soleil' : 'Sun protection',
    treatment: isFr ? 'Soin ciblé' : 'Targeted treatment',
  }

  const renderSteps = (steps: { kind: StepKind; product?: Product; time: string }[]) => (
    <ol className="space-y-3">
      {steps.map((step, index) => step.product ? (
        <li key={step.kind} className="flex gap-3 rounded-lg border border-[#e6ddcf] bg-white/75 p-3 dark:border-[#51483d] dark:bg-[#28241f]">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e9dfd1] text-xs font-semibold text-[#6e5941] dark:bg-[#4a4034] dark:text-[#f0e5d5]">{index + 1}</span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9b8060]">{stepLabels[step.kind]}</p>
            <Link href={`/product/${step.product.id}`} className="mt-1 block text-sm font-medium leading-snug hover:underline">{step.product.brand} · {step.product.name}</Link>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{isFr ? step.product.description.fr : step.product.description.en}</p>
            <Link href={`/product/${step.product.id}`} className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#8b7153] hover:underline dark:text-[#d6bd9d]">
              {isFr ? 'Voir le produit' : 'View product'} <ArrowRight className="size-3" />
            </Link>
          </div>
        </li>
      ) : null)}
    </ol>
  )

  return (
    <section id="beauty-routine" className="bg-[#f7f3ec] py-16 md:py-20 dark:bg-[#211e1a]">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#987b59] dark:text-[#d4b995]">
            <Sparkles className="size-4" /> Glowmora Beauty Guide
          </span>
          <h2 className="mt-3 font-serif text-3xl text-[#30271f] md:text-4xl dark:text-[#f4eee5]">
            {isFr ? 'Créez votre routine beauté' : 'Build your beauty routine'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#766b5f] dark:text-[#c5b9aa]">
            {isFr ? 'Indiquez votre type de peau et vos préoccupations. Nous composerons un rituel matin et soir à partir des soins disponibles chez Glowmora.' : 'Choose your skin type and concerns. We’ll build a morning and evening ritual from skincare products available at Glowmora.'}
          </p>
        </div>

        <div className="mx-auto mt-9 grid max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-xl border border-[#e6ddcf] bg-white p-5 md:p-7 dark:border-[#51483d] dark:bg-[#29251f]">
            <div className="flex items-center gap-2">
              <Droplets className="size-5 text-[#9b8060]" />
              <h3 className="font-serif text-xl">{isFr ? '1. Quel est votre type de peau ?' : '1. What is your skin type?'}</h3>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {SKIN_TYPES.map((type) => (
                <button key={type.id} type="button" onClick={() => { setSkinType(type.id); setShowRoutine(false) }} aria-pressed={skinType === type.id} className={`flex min-h-12 items-center justify-between border px-3 py-2 text-sm transition ${skinType === type.id ? 'border-[#a88c69] bg-[#f3ece2] text-[#5f4a32] dark:bg-[#453b30] dark:text-[#f5e9d9]' : 'border-[#e6ddcf] bg-white hover:border-[#bda98d] dark:border-[#51483d] dark:bg-[#29251f]'}`}>
                  {isFr ? type.fr : type.en}
                  {skinType === type.id ? <Check className="size-4" /> : null}
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-2">
              <Leaf className="size-5 text-[#9b8060]" />
              <h3 className="font-serif text-xl">{isFr ? '2. Quels sont vos besoins ?' : '2. What are your concerns?'}</h3>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{isFr ? 'Vous pouvez choisir plusieurs réponses.' : 'You can select more than one.'}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {CONCERNS.map((concern) => (
                <label key={concern.id} className="flex cursor-pointer items-center gap-2 border border-[#e6ddcf] px-3 py-2.5 text-sm hover:border-[#bda98d] dark:border-[#51483d]">
                  <input type="checkbox" checked={concerns.includes(concern.id)} onChange={() => toggleConcern(concern.id)} className="size-4 accent-[#a88c69]" />
                  {isFr ? concern.fr : concern.en}
                </label>
              ))}
            </div>
            <button type="button" disabled={!skinType} onClick={() => setShowRoutine(true)} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 bg-[#a88c69] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#8e7353] disabled:cursor-not-allowed disabled:opacity-40">
              <Sparkles className="size-4" /> {isFr ? 'Créer ma routine' : 'Build my routine'}
            </button>
          </div>

          <div className="rounded-xl border border-[#e6ddcf] bg-[#fbf9f5] p-5 md:p-7 dark:border-[#51483d] dark:bg-[#29251f]">
            {!showRoutine || !routine ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-[#eee5d9] text-[#927657] dark:bg-[#453b30] dark:text-[#e3c8a7]"><Sparkles className="size-7" /></div>
                <h3 className="mt-5 font-serif text-2xl">{isFr ? 'Votre rituel personnalisé vous attend' : 'Your personalized ritual awaits'}</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">{isFr ? 'Choisissez votre type de peau et vos besoins pour découvrir une sélection de soins.' : 'Select your skin type and concerns to discover a skincare selection.'}</p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#987b59] dark:text-[#d4b995]">{isFr ? 'Votre sélection Glowmora' : 'Your Glowmora selection'}</p>
                  <h3 className="mt-1 font-serif text-2xl">{isFr ? 'Votre routine en deux temps' : 'Your AM & PM routine'}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{isFr ? `Peau ${SKIN_TYPES.find((item) => item.id === skinType)?.fr.toLowerCase()} · ${concerns.length} besoin(s) sélectionné(s)` : `${SKIN_TYPES.find((item) => item.id === skinType)?.en} skin · ${concerns.length} concern(s) selected`}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-serif text-lg"><Sun className="size-4 text-[#b58c4f]" /> {isFr ? 'Le matin' : 'Morning'}</h4>
                    {routine.morning.length ? renderSteps(routine.morning) : <p className="text-sm text-muted-foreground">{isFr ? 'Aucun soin correspondant trouvé pour le moment.' : 'No matching products found yet.'}</p>}
                  </div>
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-serif text-lg"><Moon className="size-4 text-[#8b806f]" /> {isFr ? 'Le soir' : 'Evening'}</h4>
                    {routine.evening.length ? renderSteps(routine.evening) : <p className="text-sm text-muted-foreground">{isFr ? 'Aucun soin correspondant trouvé pour le moment.' : 'No matching products found yet.'}</p>}
                  </div>
                </div>
                <button type="button" onClick={addWholeRoutine} disabled={!routine.morning.length && !routine.evening.length} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#a88c69] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#8e7353] disabled:cursor-not-allowed disabled:opacity-40">
                  <ShoppingBag className="size-4" /> {isFr ? 'Ajouter toute la routine au panier' : 'Add the full routine to cart'}
                </button>
                <p className="mt-6 border-t border-[#e6ddcf] pt-4 text-[11px] leading-relaxed text-muted-foreground dark:border-[#51483d]">
                  {isFr ? 'Conseil : introduisez les nouveaux soins progressivement, vérifiez la liste INCI et faites un test cutané. Le matin, terminez par une protection solaire adaptée. Cette sélection est indicative et ne remplace pas un avis dermatologique.' : 'Tip: introduce new products gradually, check the INCI list and patch test first. Finish your morning routine with suitable sun protection. This selection is a guide, not a substitute for dermatological advice.'}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
