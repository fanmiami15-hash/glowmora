'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CreditCard, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { OrderSummary } from '@/components/cart/order-summary'
import { Field, Input } from '@/components/field'
import { PageLoading, PageMessage } from '@/components/page-state'
import { formatPrice, useT, type TKey } from '@/lib/i18n'
import { getCartTotals, getCurrentUser, useDB, useHydrated } from '@/lib/store'
import { getAccessToken } from '@/lib/supabase-browser'
import type { ShippingInfo } from '@/lib/types'

type Errors = Partial<Record<keyof ShippingInfo, TKey>>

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

  const countryTouched = useRef(false)
  const [form, setForm] = useState<ShippingInfo>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: db.countryName || 'France',
  })
  useEffect(() => {
    if (!countryTouched.current) setForm((current) => ({ ...current, country: db.countryName || current.country }))
  }, [db.countryName])

  const [errors, setErrors] = useState<Errors>({})
  const [processing, setProcessing] = useState(false)

  if (!hydrated) return <PageLoading />
  if (lines.length === 0 && !processing) {
    return <PageMessage title={t('cartEmpty')} text={t('cartEmptyHint')} href="/shop" cta={t('continueShopping')} />
  }

  const set = (key: keyof ShippingInfo, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next: Errors = {}
    for (const field of SHIPPING_FIELDS) {
      if (!form[field.key].trim()) next[field.key] = 'requiredField'
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'invalidEmail'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (processing || !validate()) return
    setProcessing(true)
    try {
      const token = getAccessToken()
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          shippingInfo: form,
          items: lines.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.url) {
        throw new Error(result.error || 'Impossible de démarrer le paiement.')
      }
      window.location.assign(result.url)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Le paiement est momentanément indisponible.')
      setProcessing(false)
    }
  }

  const inputProps = (key: keyof ShippingInfo) => ({
    id: `co-${key}`,
    value: form[key],
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `co-${key}-error` : undefined,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="mb-3 font-serif text-4xl md:text-5xl">{t('checkoutTitle')}</h1>
      <p className="mb-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {lang === 'fr'
          ? 'Vos informations de livraison sont enregistrées dans Supabase. Le paiement par carte est effectué sur la page sécurisée de Stripe.'
          : 'Your shipping details are saved in Supabase. Card payment takes place on Stripe’s secure hosted checkout.'}
      </p>
      <p className="mb-10 max-w-2xl rounded-md border border-[#e8ddcf] bg-[#f8f4ed] px-4 py-3 text-sm text-[#655544] dark:border-[#51483d] dark:bg-[#29251f] dark:text-[#e8ddcf]">
        {lang === 'fr'
          ? 'Commande invité disponible : aucun compte n’est nécessaire. Le paiement test est activé. Le montant Stripe sera débité en EUR.'
          : 'Guest checkout is available: no account is required. Test payments are enabled. Stripe will charge the amount in EUR.'}
      </p>
      <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-10">
          <fieldset disabled={processing} className="flex flex-col gap-5">
            <legend className="mb-5 flex items-center gap-3 font-serif text-2xl">
              <span className="flex size-8 items-center justify-center rounded-full bg-foreground font-sans text-sm text-background">1</span>
              {t('shippingInfo')}
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {SHIPPING_FIELDS.map((field) => (
                <Field key={field.key} label={t(field.label)} htmlFor={`co-${field.key}`} error={errors[field.key] && t(errors[field.key]!)} className={field.wide ? 'sm:col-span-2' : ''}>
                  <Input {...inputProps(field.key)} type={field.type ?? 'text'} autoComplete={field.autoComplete} onChange={(event) => {
                    if (field.key === 'country') countryTouched.current = true
                    set(field.key, event.target.value)
                  }} />
                </Field>
              ))}
            </div>
          </fieldset>

          <section className="border p-5 md:p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-medium">
                <CreditCard className="size-4" aria-hidden="true" />
                {lang === 'fr' ? 'Paiement sécurisé par Stripe' : 'Secure payment by Stripe'}
              </h2>
              <span className="rounded-full border border-amber-500/50 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                {t('testMode')}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {lang === 'fr'
                ? 'Vous serez redirigé vers Stripe pour saisir vos coordonnées bancaires. Glowmora ne reçoit et ne stocke jamais votre numéro de carte ni votre CVC.'
                : 'You will be redirected to Stripe to enter your card details. Glowmora never receives or stores your card number or CVC.'}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="size-4" aria-hidden="true" />
              {t('secureNote')}
            </div>
          </section>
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
                  {lang === 'fr' ? 'Continuer vers Stripe' : 'Continue to Stripe'}
                </>
              )}
            </button>
            <p className="text-center text-xs text-muted-foreground">{t('secureNote')}</p>
            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
              {lang === 'fr'
                ? 'Les prix sont vérifiés côté serveur depuis Supabase. La devise de paiement est EUR ; les taxes et droits éventuels ne sont pas inclus.'
                : 'Prices are verified server-side from Supabase. Payment currency is EUR; any applicable taxes or duties are not included.'}
            </p>
          </OrderSummary>
        </div>
      </form>
    </div>
  )
}
