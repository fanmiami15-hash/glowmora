'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CreditCard, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { OrderSummary } from '@/components/cart/order-summary'
import { Field, Input } from '@/components/field'
import { PageLoading, PageMessage } from '@/components/page-state'
import {
  DECLINED_TEST_CARD,
  cardBrand,
  digitsOnly,
  expiryValid,
  formatCardNumber,
  formatExpiry,
  luhnValid,
} from '@/lib/card'
import { formatPrice, useT, type TKey } from '@/lib/i18n'
import { getCartTotals, getCurrentUser, placeOrder, useDB, useHydrated } from '@/lib/store'
import type { ShippingInfo, SkinType } from '@/lib/types'

type FormState = ShippingInfo & { skinType: SkinType | ''; cardNumber: string; cardName: string; expiry: string; cvc: string }
type Errors = Partial<Record<keyof FormState, TKey>>

const SHIPPING_FIELDS: { key: keyof ShippingInfo; label: TKey; type?: string; autoComplete: string; wide?: boolean }[] = [
  { key: 'fullName', label: 'fullName', autoComplete: 'name', wide: true },
  { key: 'email', label: 'email', type: 'email', autoComplete: 'email' },
  { key: 'phone', label: 'phone', type: 'tel', autoComplete: 'tel' },
  { key: 'address', label: 'address', autoComplete: 'street-address', wide: true },
  { key: 'city', label: 'city', autoComplete: 'address-level2' },
  { key: 'postalCode', label: 'postalCode', autoComplete: 'postal-code' },
  { key: 'country', label: 'country', autoComplete: 'country-name', wide: true },
]

export function CheckoutView() {
  const { t, lang } = useT()
  const router = useRouter()
  const hydrated = useHydrated()
  const db = useDB()
  const user = getCurrentUser(db)
  const { lines, subtotal, shipping, total } = getCartTotals(db)
  const requiresSkinType = lines.some(({ product }) => product.categoryId === 'skincare')

  const countryTouched = useRef(false)
  const [form, setForm] = useState<FormState>(() => ({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: db.countryName || 'France',
    skinType: '',
    cardNumber: '',
    cardName: user?.name ?? '',
    expiry: '',
    cvc: '',
  }))
  useEffect(() => {
    if (!countryTouched.current) setForm((current) => ({ ...current, country: db.countryName || current.country }))
  }, [db.countryName])

  useEffect(() => {
    const savedSkinType = window.localStorage.getItem('glowmora_skin_type')
    if (savedSkinType === 'oily' || savedSkinType === 'dry' || savedSkinType === 'sensitive' || savedSkinType === 'combination') {
      setForm((current) => ({ ...current, skinType: savedSkinType }))
    }
  }, [])

  const [errors, setErrors] = useState<Errors>({})
  const [processing, setProcessing] = useState(false)

  if (!hydrated) return <PageLoading />
  if (lines.length === 0 && !processing) {
    return <PageMessage title={t('cartEmpty')} text={t('cartEmptyHint')} href="/shop" cta={t('continueShopping')} />
  }

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const next: Errors = {}
    for (const f of SHIPPING_FIELDS) if (!form[f.key].trim()) next[f.key] = 'requiredField'
    if (requiresSkinType && !form.skinType) next.skinType = 'requiredField'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'invalidEmail'
    if (!form.cardName.trim()) next.cardName = 'requiredField'
    if (!luhnValid(form.cardNumber)) next.cardNumber = 'invalidCard'
    if (!expiryValid(form.expiry)) next.expiry = 'invalidExpiry'
    if (!/^\d{3,4}$/.test(form.cvc)) next.cvc = 'invalidCvc'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (processing || !validate()) return
    setProcessing(true)
    await new Promise((r) => setTimeout(r, 1800))
    if (digitsOnly(form.cardNumber) === DECLINED_TEST_CARD) {
      setProcessing(false)
      toast.error(t('paymentDeclined'))
      return
    }
    const { cardNumber, cardName: _n, expiry: _e, cvc: _c, skinType, ...shippingFields } = form
    const shippingInfo: ShippingInfo = { ...shippingFields, ...(requiresSkinType && skinType ? { skinType: skinType as SkinType } : {}) }
    const order = placeOrder(shippingInfo, { brand: cardBrand(cardNumber), last4: digitsOnly(cardNumber).slice(-4) })
    if (!order) {
      setProcessing(false)
      return
    }
    toast.success(t('paymentSuccess'))
    router.push(`/order/${order.id}?success=1`)
  }

  const inputProps = (key: keyof FormState) => ({
    id: `co-${key}`,
    value: form[key],
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `co-${key}-error` : undefined,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="mb-3 font-serif text-4xl md:text-5xl">{t('checkoutTitle')}</h1>
      <p className="mb-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('currencyNotice')}</p>
      <p className="mb-10 max-w-2xl rounded-md border border-[#e8ddcf] bg-[#f8f4ed] px-4 py-3 text-sm text-[#655544] dark:border-[#51483d] dark:bg-[#29251f] dark:text-[#e8ddcf]">
        {lang === 'fr' ? 'Commande invité disponible : aucun compte n’est nécessaire. Un récapitulatif sera associé à votre adresse e-mail.' : 'Guest checkout is available: no account is required. Your order summary will be associated with your email address.'}
      </p>
      <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-10">
          <fieldset disabled={processing} className="flex flex-col gap-5">
            <legend className="mb-5 flex items-center gap-3 font-serif text-2xl">
              <span className="flex size-8 items-center justify-center rounded-full bg-foreground font-sans text-sm text-background">1</span>
              {t('shippingInfo')}
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {SHIPPING_FIELDS.map((f) => (
                <Field key={f.key} label={t(f.label)} htmlFor={`co-${f.key}`} error={errors[f.key] && t(errors[f.key]!)} className={f.wide ? 'sm:col-span-2' : ''}>
                  <Input {...inputProps(f.key)} type={f.type ?? 'text'} autoComplete={f.autoComplete} onChange={(e) => { if (f.key === 'country') countryTouched.current = true; set(f.key, e.target.value) }} />
                </Field>
              ))}
              {requiresSkinType ? <Field
                label={lang === 'fr' ? 'Votre type de peau' : 'Your skin type'}
                htmlFor="co-skinType"
                error={errors.skinType && t(errors.skinType)}
                className="sm:col-span-2"
              >
                <select
                  id="co-skinType"
                  value={form.skinType}
                  aria-invalid={Boolean(errors.skinType)}
                  aria-describedby={errors.skinType ? 'co-skinType-error' : undefined}
                  onChange={(e) => {
                    set('skinType', e.target.value)
                    window.localStorage.setItem('glowmora_skin_type', e.target.value)
                  }}
                  required
                  className="h-12 w-full border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-foreground"
                >
                  <option value="" disabled>{lang === 'fr' ? 'Sélectionnez votre type de peau' : 'Select your skin type'}</option>
                  <option value="oily">{lang === 'fr' ? 'Peau grasse' : 'Oily skin'}</option>
                  <option value="dry">{lang === 'fr' ? 'Peau sèche' : 'Dry skin'}</option>
                  <option value="combination">{lang === 'fr' ? 'Peau mixte' : 'Combination skin'}</option>
                  <option value="sensitive">{lang === 'fr' ? 'Peau sensible' : 'Sensitive skin'}</option>
                </select>
                <p className="mt-2 text-xs text-muted-foreground">
                  {lang === 'fr'
                    ? 'Cette information nous aide à mieux comprendre vos préférences beauté.'
                    : 'This helps us better understand your beauty preferences.'}
                </p>
              </Field> : null}
            </div>
          </fieldset>

          <fieldset disabled={processing} className="flex flex-col gap-5">
            <legend className="mb-5 flex w-full items-center justify-between gap-3 font-serif text-2xl">
              <span className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-foreground font-sans text-sm text-background">2</span>
                {t('payment')}
              </span>
              <span className="rounded-full border border-amber-500/50 bg-amber-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                {t('testMode')}
              </span>
            </legend>
            <div className="border p-5 md:p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <CreditCard className="size-4" aria-hidden="true" /> {lang === 'fr' ? 'Paiement de démonstration' : 'Demo payment'}
                </span>
                <span className="text-xs font-semibold tracking-wider text-muted-foreground">{cardBrand(form.cardNumber)}</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t('cardNumber')} htmlFor="co-cardNumber" error={errors.cardNumber && t(errors.cardNumber)} className="sm:col-span-2">
                  <Input {...inputProps('cardNumber')} inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" onChange={(e) => set('cardNumber', formatCardNumber(e.target.value))} />
                </Field>
                <Field label={t('cardName')} htmlFor="co-cardName" error={errors.cardName && t(errors.cardName)} className="sm:col-span-2">
                  <Input {...inputProps('cardName')} autoComplete="cc-name" onChange={(e) => set('cardName', e.target.value)} />
                </Field>
                <Field label={t('expiry')} htmlFor="co-expiry" error={errors.expiry && t(errors.expiry)}>
                  <Input {...inputProps('expiry')} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" onChange={(e) => set('expiry', formatExpiry(e.target.value))} />
                </Field>
                <Field label={t('cvc')} htmlFor="co-cvc" error={errors.cvc && t(errors.cvc)}>
                  <Input {...inputProps('cvc')} inputMode="numeric" autoComplete="cc-csc" placeholder="123" onChange={(e) => set('cvc', digitsOnly(e.target.value).slice(0, 4))} />
                </Field>
              </div>
              <p className="mt-5 bg-muted p-3 text-xs leading-relaxed text-muted-foreground">{t('testCardHint')}</p>
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col gap-4 lg:sticky lg:top-44 lg:self-start">
          <ul className="flex flex-col gap-3 border p-5">
            {lines.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3 text-sm">
                <span className="relative size-14 shrink-0 bg-muted">
                  <img src={product.image || '/placeholder.svg'} alt="" className="size-full object-cover" />
                  <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] text-background">{quantity}</span>
                </span>
                <span className="min-w-0 flex-1 truncate">{product.name}</span>
                <span className="font-medium">{formatPrice(product.price * quantity, lang)}</span>
              </li>
            ))}
          </ul>
          <OrderSummary subtotal={subtotal} shipping={shipping} total={total}>
            <button type="submit" disabled={processing} className="flex h-12 items-center justify-center gap-2 bg-foreground text-xs font-semibold uppercase tracking-[0.2em] text-background hover:opacity-85 disabled:opacity-70">
              {processing ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-background border-t-transparent" aria-hidden="true" />
                  {t('processing')}
                </>
              ) : (
                <>
                  <Lock className="size-4" aria-hidden="true" />
                  {t('payNow', { amount: formatPrice(total, lang) })}
                </>
              )}
            </button>
            <p className="text-center text-xs text-muted-foreground">{t('secureNote')}</p>
            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">{lang === 'fr' ? 'Les taxes éventuelles et frais de douane dépendent de la destination et doivent être confirmés avant tout paiement réel.' : 'Any applicable taxes and customs charges depend on destination and must be confirmed before a real payment.'}</p>
          </OrderSummary>
        </div>
      </form>
    </div>
  )
}
