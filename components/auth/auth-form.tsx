'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Field, Input } from '@/components/field'
import { useT, type TKey } from '@/lib/i18n'
import { login, register } from '@/lib/store'

export function AuthForm({ mode, redirect }: { mode: 'login' | 'register'; redirect: string }) {
  const { t } = useT()
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<TKey | null>(null)
  const [pending, setPending] = useState(false)
  const isLogin = mode === 'login'
  const safeRedirect = redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : ''

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!isLogin) {
      if (!name.trim()) return setError('requiredField')
      if (password.length < 6) return setError('passwordTooShort')
      if (password !== confirm) return setError('passwordMismatch')
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('invalidEmail')
    setPending(true)
    const res = isLogin ? await login(email, password) : await register(name, email, password)
    setPending(false)
    if (!res.ok) return setError('error' in res ? res.error : 'invalidCredentials')
    toast.success(isLogin ? t('welcomeBack', { name: res.user.name }) : t('accountCreated'))
    router.push(safeRedirect || (res.user.role === 'admin' ? '/admin' : '/account'))
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-14">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h1 className="font-serif text-4xl">{isLogin ? t('loginTitle') : t('registerTitle')}</h1>
        <p className="mt-2 text-muted-foreground">{isLogin ? t('loginSubtitle') : t('registerSubtitle')}</p>

        <form onSubmit={submit} noValidate className="mt-8 flex flex-col gap-4">
          {!isLogin ? (
            <Field label={t('name')} htmlFor="auth-name">
              <Input id="auth-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </Field>
          ) : null}
          <Field label={t('email')} htmlFor="auth-email">
            <Input id="auth-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Field>
          <Field label={t('password')} htmlFor="auth-password">
            <Input id="auth-password" type="password" autoComplete={isLogin ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Field>
          {!isLogin ? (
            <Field label={t('confirmPassword')} htmlFor="auth-confirm">
              <Input id="auth-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </Field>
          ) : null}
          {error ? <p className="text-sm text-destructive" role="alert">{t(error)}</p> : null}
          <button type="submit" disabled={pending} className="mt-2 h-12 bg-foreground text-xs font-semibold uppercase tracking-[0.2em] text-background hover:opacity-85 disabled:opacity-60">
            {pending ? t('loading') : isLogin ? t('login') : t('register')}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isLogin ? t('noAccount') : t('haveAccount')}{' '}
          <Link href={`${isLogin ? '/register' : '/login'}${safeRedirect ? `?redirect=${encodeURIComponent(safeRedirect)}` : ''}`} className="font-medium text-foreground underline underline-offset-4">
            {isLogin ? t('register') : t('login')}
          </Link>
        </p>

        {isLogin ? (
          <div className="mt-8 border border-dashed p-4 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em]">{t('demoCredentials')}</p>
            <p className="text-muted-foreground">admin@gmail.com · admin12345</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}
