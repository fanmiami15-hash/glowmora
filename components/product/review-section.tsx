'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { toast } from 'sonner'
import { Textarea } from '@/components/field'
import { Stars } from '@/components/stars'
import { formatDate, useT } from '@/lib/i18n'
import { addReview, getCurrentUser, getDisplayRating, getRating, useDB } from '@/lib/store'
import { cn } from '@/lib/utils'

export function ReviewSection({ productId }: { productId: string }) {
  const { t, lang } = useT()
  const db = useDB()
  const user = getCurrentUser(db)
  const list = db.reviews
    .filter((review) => review.productId === productId)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  const verifiedList = list.filter((review) => !review.isDemo)
  const sampleList = list.filter((review) => review.isDemo)
  const verifiedRating = getRating(verifiedList, productId)
  const displayedRating = getDisplayRating(db.reviews, productId)
  const avg = verifiedRating.count ? verifiedRating.avg : displayedRating.avg
  const count = verifiedRating.count || sampleList.length
  const alreadyReviewed = user ? verifiedList.some((r) => r.userId === user.id) : false

  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  const distributionSource = verifiedList.length ? verifiedList : sampleList
  const distribution = [5, 4, 3, 2, 1].map((n) => ({ n, c: distributionSource.filter((r) => r.rating === n).length }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!rating) return setError(t('ratingRequired'))
    if (comment.trim().length < 10) return setError(t('commentRequired'))
    addReview(productId, rating, comment)
    setRating(0)
    setComment('')
    setError('')
    toast.success(t('reviewThanks'))
  }

  return (
    <section id="reviews" className="mt-20 scroll-mt-40 border-t pt-14">
      <h2 className="mb-3 font-serif text-3xl">{t('customerReviews')}</h2>
      <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
        <div className="flex flex-col gap-6">
          <div className="flex items-end gap-3">
            <span className="font-serif text-6xl leading-none">{avg.toFixed(1)}</span>
            <div className="pb-1">
              <Stars value={avg} label={t('outOf5', { n: avg.toFixed(1) })} />
              <p className="mt-1 text-sm text-muted-foreground">{t('reviewsCount', { n: count })}</p>
              {verifiedRating.count === 0 && sampleList.length > 0 ? <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-amber-700 dark:text-amber-400">{lang === 'fr' ? 'Note illustrative' : 'Sample rating'}</p> : null}
            </div>
          </div>
          {sampleList.length > 0 ? <p className="border border-[#e8ddcf] bg-[#f8f4ed] px-3 py-2 text-xs leading-relaxed text-[#665542] dark:border-[#51483d] dark:bg-[#29251f] dark:text-[#e4d8c9]">{lang === 'fr' ? 'Ces 10 avis sont des exemples de démonstration, pas des témoignages de clients réels. Les avis authentiques seront affichés séparément lorsqu’ils seront publiés.' : 'These 10 reviews are demonstration examples, not testimonials from real customers. Genuine customer reviews will appear separately when submitted.'}</p> : null}
          <ul className="flex flex-col gap-2">
            {distribution.map(({ n, c }) => (
              <li key={n} className="flex items-center gap-3 text-sm">
                <span className="w-3">{n}</span>
                <div className="h-1.5 flex-1 bg-muted">
                  <div className="h-full bg-foreground transition-all duration-700" style={{ width: count ? `${(c / count) * 100}%` : 0 }} />
                </div>
                <span className="w-6 text-right text-muted-foreground">{c}</span>
              </li>
            ))}
          </ul>

          <div className="border p-5">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]">{t('writeReview')}</h3>
            {!user ? (
              <p className="text-sm text-muted-foreground">
                <Link href={`/login?redirect=/product/${productId}`} className="font-medium text-foreground underline underline-offset-4">
                  {t('login')}
                </Link>{' '}
                · {t('loginToReview')}
              </p>
            ) : alreadyReviewed ? (
              <p className="text-sm text-muted-foreground">{t('alreadyReviewed')}</p>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
                <fieldset>
                  <legend className="mb-2 text-sm">{t('yourRating')}</legend>
                  <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-label={t('outOf5', { n })}
                        aria-pressed={rating === n}
                        onMouseEnter={() => setHover(n)}
                        onClick={() => setRating(n)}
                        className="p-0.5"
                      >
                        <Star className={cn('size-6 transition-colors', n <= (hover || rating) ? 'fill-foreground text-foreground' : 'text-muted-foreground/40')} />
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="review-comment" className="text-sm">{t('yourComment')}</label>
                  <Textarea id="review-comment" value={comment} maxLength={1000} onChange={(e) => setComment(e.target.value)} />
                </div>
                {error ? <p className="text-xs text-destructive" role="alert">{error}</p> : null}
                <button type="submit" className="h-11 bg-foreground text-xs font-semibold uppercase tracking-[0.2em] text-background hover:opacity-85">
                  {t('submitReview')}
                </button>
              </form>
            )}
          </div>
        </div>

        <ul className="flex flex-col">
          {list.length === 0 ? <li className="text-muted-foreground">{t('noReviews')}</li> : null}
          {list.map((r) => (
            <li key={r.id} className="border-b py-6 first:pt-0 animate-in fade-in">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-muted font-serif text-lg" aria-hidden="true">
                    {r.userName.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="font-medium">{r.userName}</p>
                    <Stars value={r.rating} label={t('outOf5', { n: r.rating })} />
                    {r.isDemo ? <span className="mt-1 inline-block text-[9px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">{lang === 'fr' ? 'Avis illustratif' : 'Sample review'}</span> : null}
                  </div>
                </div>
                <time dateTime={r.createdAt} className="text-xs text-muted-foreground">{formatDate(r.createdAt, lang)}</time>
              </div>
              <p className="mt-3 leading-relaxed">{lang === 'en' && r.commentEn ? r.commentEn : r.comment}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
