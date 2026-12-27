import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) {
    return NextResponse.json({ error: 'Catalogue database configuration is missing.' }, { status: 503 })
  }

  try {
    const response = await fetch(
      `${url}/rest/v1/products?select=*&order=created_at.desc`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: 'no-store' },
    )
    const body = await response.text()
    if (!response.ok) {
      return NextResponse.json({ error: 'Unable to load the product catalogue.' }, { status: response.status })
    }
    return new NextResponse(body || '[]', {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store, max-age=0' },
    })
  } catch {
    return NextResponse.json({ error: 'Catalogue service unavailable.' }, { status: 502 })
  }
}
