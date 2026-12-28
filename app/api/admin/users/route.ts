import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const accessToken = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')

  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({ error: 'Configuration serveur manquante : SUPABASE_SERVICE_ROLE_KEY.' }, { status: 503 })
  }
  if (!accessToken) return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 })

  try {
    const authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: serviceKey, Authorization: `Bearer ${accessToken}` },
      cache: 'no-store',
    })
    if (!authResponse.ok) return NextResponse.json({ error: 'Session invalide.' }, { status: 401 })
    const authUser = await authResponse.json()

    // Verify the caller with their own access token and the public key.
    // This avoids using a service-role JWT for ordinary profile reads and
    // lets the existing is_admin() RLS policy decide whether this user is admin.
    const publicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    if (!publicKey) return NextResponse.json({ error: 'Configuration Supabase publique manquante.' }, { status: 503 })
    const profileResponse = await fetch(
      `${supabaseUrl}/rest/v1/profiles?select=role&id=eq.${encodeURIComponent(authUser.id)}&limit=1`,
      { headers: { apikey: publicKey, Authorization: `Bearer ${accessToken}` }, cache: 'no-store' },
    )
    if (!profileResponse.ok) {
      const details = await profileResponse.text()
      return NextResponse.json({ error: 'Impossible de vérifier les droits.', details }, { status: profileResponse.status })
    }
    const profiles = await profileResponse.json()
    if (profiles[0]?.role !== 'admin') return NextResponse.json({ error: 'Accès administrateur refusé.' }, { status: 403 })

    const body = await request.json()
    const email = String(body.email || '').trim().toLowerCase()
    const password = String(body.password || '')
    const fullName = String(body.full_name || '').trim()
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 })
    if (password.length < 8) return NextResponse.json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' }, { status: 400 })

    const createResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
      method: 'POST',
      headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, email_confirm: true, user_metadata: { full_name: fullName } }),
    })
    const created = await createResponse.json()
    if (!createResponse.ok) {
      return NextResponse.json({ error: created.msg || created.message || 'Création du compte impossible.' }, { status: createResponse.status })
    }
    return NextResponse.json({ id: created.id, email: created.email }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur pendant la création du compte.' }, { status: 500 })
  }
}
