import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({ error: 'Service de suivi momentanément indisponible.' }, { status: 503 })
  }

  let body: { invoiceNumber?: unknown; email?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  const invoiceNumber = typeof body.invoiceNumber === 'string' ? body.invoiceNumber.trim().toUpperCase() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!/^GM-\d{4}-[A-F0-9]{8}$/.test(invoiceNumber) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Numéro de commande ou e-mail invalide.' }, { status: 400 })
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/orders?select=id,invoice_number,created_at,status,total,currency&invoice_number=eq.${encodeURIComponent(invoiceNumber)}&customer_email=eq.${encodeURIComponent(email)}&limit=1`,
      { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` }, cache: 'no-store' },
    )
    if (!response.ok) return NextResponse.json({ error: 'Impossible de consulter le suivi.' }, { status: 502 })
    const [order] = await response.json()
    if (!order) return NextResponse.json({ error: 'Aucune commande trouvée avec ces informations.' }, { status: 404 })
    return NextResponse.json({
      id: order.id,
      invoiceNumber: order.invoice_number,
      createdAt: order.created_at,
      status: order.status,
      total: Number(order.total),
      currency: order.currency || 'eur',
    })
  } catch {
    return NextResponse.json({ error: 'Service de suivi indisponible.' }, { status: 500 })
  }
}
