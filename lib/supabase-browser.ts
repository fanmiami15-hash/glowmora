'use client'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const TOKEN_KEY = 'glowmora_supabase_access_token'

export type SupabaseUser = { id: string; email: string }
export type Profile = { id: string; email: string; full_name: string; role: 'admin' | 'customer'; created_at: string }

function config() {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error('Supabase environment variables are missing.')
  return { url: SUPABASE_URL.replace(/\/$/, ''), key: SUPABASE_KEY }
}

export function getAccessToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

export async function supabaseLogin(email: string, password: string) {
  const { url, key } = config()
  const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key },
    body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.msg || data.message || 'Email ou mot de passe incorrect.')
  localStorage.setItem(TOKEN_KEY, data.access_token)
  return data.user as SupabaseUser
}

export async function supabaseRegister(fullName: string, email: string, password: string) {
  const { url, key } = config()
  const response = await fetch(`${url}/auth/v1/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key },
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
      data: { full_name: fullName.trim() },
    }),
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.msg || data.message || data.error_description || 'Création du compte impossible.')
  if (data.access_token) localStorage.setItem(TOKEN_KEY, data.access_token)
  return { user: data.user as SupabaseUser | undefined, session: Boolean(data.access_token) }
}

export function supabaseLogout() {
  if (typeof window !== 'undefined') localStorage.removeItem(TOKEN_KEY)
}

export async function supabaseRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { url, key } = config()
  const token = getAccessToken()
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${token || key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...init.headers,
    },
    cache: 'no-store',
  })
  const raw = await response.text()
  const data = raw ? JSON.parse(raw) : null
  if (!response.ok) throw new Error(data?.message || data?.details || data?.hint || 'Supabase request failed.')
  return data as T
}

export async function getMyProfile() {
  const token = getAccessToken()
  if (!token) return null
  const { url, key } = config()
  const response = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: 'no-store' })
  if (!response.ok) { supabaseLogout(); return null }
  const user = await response.json()
  const profiles = await supabaseRequest<Profile[]>(`profiles?select=id,email,full_name,role,created_at&id=eq.${user.id}&limit=1`)
  return profiles[0] || null
}
