import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params
  const sessionId = new URL(request.url).searchParams.get('session_id')
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!sessionId || !supabaseUrl || !serviceKey || !stripeKey) {
    return NextResponse.json({ error: 'Accès à la commande impossible.' }, { status: 400 })
  }

  try {
    // The Checkout Session ID is the guest's proof of access. Confirm it directly with Stripe.
    const stripeResponse = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=payment_intent.latest_charge`,
      { headers: { Authorization: `Bearer ${stripeKey}` }, cache: 'no-store' },
    )
    const session = await stripeResponse.json()
    if (!stripeResponse.ok || session.metadata?.order_id !== id || session.id !== sessionId) {
      return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 })
    }

    const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` }
    const orderResponse = await fetch(
      `${supabaseUrl}/rest/v1/orders?select=*&id=eq.${encodeURIComponent(id)}&checkout_session_id=eq.${encodeURIComponent(sessionId)}&limit=1`,
      { headers, cache: 'no-store' },
    )
    if (!orderResponse.ok) return NextResponse.json({ error: 'Impossible de lire la commande.' }, { status: 502 })
    const [order] = await orderResponse.json()
    if (!order) return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 })

    const itemsResponse = await fetch(
      `${supabaseUrl}/rest/v1/order_items?select=product_id,product_name,brand,unit_price,quantity&order_id=eq.${encodeURIComponent(id)}`,
      { headers, cache: 'no-store' },
    )
    if (!itemsResponse.ok) return NextResponse.json({ error: 'Impossible de lire les articles de la commande.' }, { status: 502 })
    const items = await itemsResponse.json()

    const intent = session.payment_intent
    const charge = typeof intent === 'object' ? intent?.latest_charge : null
    const card = typeof charge === 'object' ? charge?.payment_method_details?.card : null
    const paymentIntentId = typeof intent === 'string' ? intent : intent?.id
    const paid = session.payment_status === 'paid' && ['paid', 'processing', 'shipped', 'delivered'].includes(order.status)

    return NextResponse.json({
      id: order.id,
      invoiceNumber: order.invoice_number,
      userId: order.user_id || `guest:${order.customer_email}`,
      items: items.map((item: { product_id: string; product_name: string; brand: string; unit_price: number; quantity: number }) => ({
        productId: item.product_id || item.product_name,
        name: item.product_name,
        brand: item.brand,
        price: Number(item.unit_price),
        quantity: Number(item.quantity),
      })),
      subtotal: Number(order.subtotal),
      shipping: Number(order.shipping),
      total: Number(order.total),
      status: paid ? order.status : 'pending',
      shippingInfo: order.shipping_info,
      payment: {
        brand: card?.brand || 'Stripe',
        last4: card?.last4 || '—',
        transactionId: paymentIntentId || session.id,
      },
      createdAt: order.created_at,
    })
  } catch (error) {
    console.error('Order lookup failed:', error)
    return NextResponse.json({ error: 'Service de commande indisponible.' }, { status: 500 })
  }
}
