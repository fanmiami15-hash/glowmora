import { createHmac, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function validStripeSignature(payload: string, header: string, secret: string) {
  const parts = header.split(',').reduce<Record<string, string[]>>((result, part) => {
    const [key, value] = part.split('=', 2)
    if (key && value) (result[key] ||= []).push(value)
    return result
  }, {})
  const timestamp = parts.t?.[0]
  const signatures = parts.v1 || []
  if (!timestamp || !/^\d+$/.test(timestamp) || signatures.length === 0) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false
  const expected = createHmac('sha256', secret).update(`${timestamp}.${payload}`, 'utf8').digest()
  return signatures.some((signature) => {
    if (!/^[a-f0-9]{64}$/i.test(signature)) return false
    const actual = Buffer.from(signature, 'hex')
    return actual.length === expected.length && timingSafeEqual(actual, expected)
  })
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  const stripeSignature = request.headers.get('stripe-signature')
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!webhookSecret || !supabaseUrl || !serviceKey) {
    return NextResponse.json({ error: 'Webhook server configuration is incomplete.' }, { status: 503 })
  }
  if (!stripeSignature) return NextResponse.json({ error: 'Missing Stripe signature.' }, { status: 400 })

  const payload = await request.text()
  if (!validStripeSignature(payload, stripeSignature, webhookSecret)) {
    return NextResponse.json({ error: 'Invalid Stripe signature.' }, { status: 400 })
  }

  try {
    const event = JSON.parse(payload)
    const session = event.data?.object
    const orderId = session?.metadata?.order_id
    if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'checkout.session.expired', 'checkout.session.async_payment_failed'].includes(event.type)) {
      return NextResponse.json({ received: true })
    }
    if (!orderId || !session?.id) return NextResponse.json({ error: 'Stripe session is missing its order reference.' }, { status: 400 })

    if (event.type === 'checkout.session.expired' || event.type === 'checkout.session.async_payment_failed') {
      const cancelResponse = await fetch(
        `${supabaseUrl}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}&checkout_session_id=eq.${encodeURIComponent(session.id)}&status=eq.pending`,
        {
          method: 'PATCH',
          headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify({ status: 'cancelled' }),
          cache: 'no-store',
        },
      )
      if (!cancelResponse.ok) return NextResponse.json({ error: 'Unable to update expired order.' }, { status: 500 })
      return NextResponse.json({ received: true, order: 'cancelled' })
    }
    if (session.payment_status !== 'paid') return NextResponse.json({ received: true, payment: 'not_paid' })

    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/complete_paid_order`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        p_order_id: orderId,
        p_session_id: session.id,
        p_payment_intent: typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id || '',
      }),
      cache: 'no-store',
    })
    if (!response.ok) {
      const details = await response.text()
      console.error('Supabase payment finalization failed:', details)
      return NextResponse.json({ error: 'Order finalization failed; Stripe should retry this webhook.' }, { status: 500 })
    }
    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Stripe webhook processing failed:', error)
    return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 500 })
  }
}
