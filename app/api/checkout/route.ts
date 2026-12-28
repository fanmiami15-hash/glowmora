import { NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type ShippingInfo = {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const stripeKey = process.env.STRIPE_SECRET_KEY
  const publicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!supabaseUrl || !serviceKey || !stripeKey || !publicKey) {
    return jsonError('Configuration serveur incomplète. Vérifiez Supabase service role et les clés Stripe dans Vercel.', 503)
  }

  let body: { items?: unknown; shippingInfo?: Partial<ShippingInfo> }
  try {
    body = await request.json()
  } catch {
    return jsonError('Données de commande invalides.', 400)
  }

  const shippingInfo = body.shippingInfo
  const requiredFields: (keyof ShippingInfo)[] = ['fullName', 'email', 'phone', 'address', 'city', 'postalCode', 'country']
  if (!shippingInfo || requiredFields.some((field) => typeof shippingInfo[field] !== 'string' || !shippingInfo[field]!.trim())) {
    return jsonError('Veuillez compléter toutes les informations de livraison.', 400)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email!.trim())) {
    return jsonError('Adresse e-mail invalide.', 400)
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    return jsonError('Votre panier est vide ou invalide.', 400)
  }

  const quantities = new Map<string, number>()
  for (const item of body.items) {
    if (!item || typeof item !== 'object') return jsonError('Article de panier invalide.', 400)
    const row = item as { productId?: unknown; quantity?: unknown }
    if (typeof row.productId !== 'string' || !/^[a-zA-Z0-9_-]{1,160}$/.test(row.productId)) {
      return jsonError('Identifiant de produit invalide.', 400)
    }
    if (!Number.isInteger(row.quantity) || Number(row.quantity) < 1 || Number(row.quantity) > 10) {
      return jsonError('Quantité invalide (1 à 10 par produit).', 400)
    }
    quantities.set(row.productId, (quantities.get(row.productId) || 0) + Number(row.quantity))
  }
  if ([...quantities.values()].some((quantity) => quantity > 10)) {
    return jsonError('La quantité maximale par produit est de 10.', 400)
  }

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
  }

  try {
    let userId: string | null = null
    const accessToken = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
    if (accessToken) {
      const auth = await fetch(`${supabaseUrl}/auth/v1/user`, {
        headers: { apikey: publicKey, Authorization: `Bearer ${accessToken}` },
        cache: 'no-store',
      })
      if (!auth.ok) return jsonError('Votre session a expiré. Reconnectez-vous ou continuez en invité.', 401)
      const user = await auth.json()
      userId = user.id
    }

    const ids = [...quantities.keys()]
    const productQuery = ids.map((id) => encodeURIComponent(id)).join(',')
    const productsResponse = await fetch(
      `${supabaseUrl}/rest/v1/products?select=id,name,brand,price,stock&id=in.(${productQuery})`,
      { headers, cache: 'no-store' },
    )
    if (!productsResponse.ok) {
      const details = await productsResponse.text()
      console.error('Supabase product verification failed', {
        status: productsResponse.status,
        body: details.slice(0, 500),
      })
      return jsonError('Impossible de vérifier les produits dans Supabase.', 502)
    }
    const products = await productsResponse.json() as { id: string; name: string; brand: string; price: number; stock: number }[]
    if (products.length !== ids.length) return jsonError('Un ou plusieurs produits ne sont plus disponibles.', 409)

    const orderLines = products.map((product) => {
      const quantity = quantities.get(product.id)!
      return { productId: product.id, name: product.name, brand: product.brand || '', price: Number(product.price), quantity, stock: Number(product.stock) }
    })
    if (orderLines.some((line) => !Number.isFinite(line.price) || line.price < 0 || line.stock < line.quantity)) {
      return jsonError('Un produit est en rupture de stock ou possède un prix invalide. Actualisez votre panier.', 409)
    }

    // Supabase product prices are the canonical EUR prices. Never accept totals or prices from the browser.
    const subtotal = Math.round(orderLines.reduce((sum, line) => sum + line.price * line.quantity, 0) * 100) / 100
    const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 5.9
    const total = Math.round((subtotal + shipping) * 100) / 100
    if (total <= 0) return jsonError('Le montant de la commande est invalide.', 400)

    const invoiceNumber = `GM-${new Date().getUTCFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`
    const guestToken = randomUUID()
    const orderResponse = await fetch(`${supabaseUrl}/rest/v1/orders`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=representation' },
      body: JSON.stringify({
        invoice_number: invoiceNumber,
        user_id: userId,
        customer_email: shippingInfo.email!.trim().toLowerCase(),
        customer_name: shippingInfo.fullName!.trim(),
        shipping_info: shippingInfo,
        subtotal,
        shipping,
        total,
        status: 'pending',
        payment_summary: { provider: 'stripe' },
        currency: 'eur',
        guest_access_token: guestToken,
      }),
    })
    if (!orderResponse.ok) {
      const details = await orderResponse.text()
      return jsonError(`Impossible d'enregistrer la commande dans Supabase. ${details.slice(0, 240)}`, 502)
    }
    const [order] = await orderResponse.json() as { id: string }[]
    if (!order?.id) return jsonError('Supabase n’a pas retourné le numéro de commande.', 502)

    const itemsResponse = await fetch(`${supabaseUrl}/rest/v1/order_items`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=minimal' },
      body: JSON.stringify(orderLines.map((line) => ({
        order_id: order.id,
        product_id: line.productId,
        product_name: line.name,
        brand: line.brand,
        unit_price: line.price,
        quantity: line.quantity,
      }))),
    })
    if (!itemsResponse.ok) {
      await fetch(`${supabaseUrl}/rest/v1/orders?id=eq.${order.id}`, { method: 'DELETE', headers })
      return jsonError('Impossible d’enregistrer les articles de la commande.', 502)
    }

    const origin = new URL(request.url).origin
    const stripeForm = new URLSearchParams()
    stripeForm.set('mode', 'payment')
    stripeForm.set('success_url', `${origin}/order/${order.id}?session_id={CHECKOUT_SESSION_ID}`)
    stripeForm.set('cancel_url', `${origin}/checkout?cancelled=1`)
    stripeForm.set('customer_email', shippingInfo.email!.trim().toLowerCase())
    stripeForm.set('client_reference_id', order.id)
    stripeForm.set('metadata[order_id]', order.id)
    stripeForm.set('payment_intent_data[metadata][order_id]', order.id)
    stripeForm.set('billing_address_collection', 'required')
    stripeForm.set('locale', 'auto')
    orderLines.forEach((line, index) => {
      stripeForm.set(`line_items[${index}][quantity]`, String(line.quantity))
      stripeForm.set(`line_items[${index}][price_data][currency]`, 'eur')
      stripeForm.set(`line_items[${index}][price_data][unit_amount]`, String(Math.round(line.price * 100)))
      stripeForm.set(`line_items[${index}][price_data][product_data][name]`, line.name)
      if (line.brand) stripeForm.set(`line_items[${index}][price_data][product_data][description]`, line.brand)
    })
    if (shipping > 0) {
      const index = orderLines.length
      stripeForm.set(`line_items[${index}][quantity]`, '1')
      stripeForm.set(`line_items[${index}][price_data][currency]`, 'eur')
      stripeForm.set(`line_items[${index}][price_data][unit_amount]`, String(Math.round(shipping * 100)))
      stripeForm.set(`line_items[${index}][price_data][product_data][name]`, 'Livraison / Shipping')
    }

    const sessionResponse = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${stripeKey}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: stripeForm,
      cache: 'no-store',
    })
    const session = await sessionResponse.json()
    if (!sessionResponse.ok || !session.url || !session.id) {
      await fetch(`${supabaseUrl}/rest/v1/orders?id=eq.${order.id}`, { method: 'DELETE', headers })
      return jsonError(session.error?.message || 'Stripe n’a pas pu créer la session de paiement.', 502)
    }

    const updateResponse = await fetch(`${supabaseUrl}/rest/v1/orders?id=eq.${order.id}`, {
      method: 'PATCH',
      headers: { ...headers, Prefer: 'return=minimal' },
      body: JSON.stringify({ checkout_session_id: session.id }),
    })
    if (!updateResponse.ok) {
      await fetch(`https://api.stripe.com/v1/checkout/sessions/${session.id}/expire`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${stripeKey}` },
      })
      await fetch(`${supabaseUrl}/rest/v1/orders?id=eq.${order.id}`, { method: 'DELETE', headers })
      return jsonError('Impossible de finaliser la session de paiement.', 502)
    }

    return NextResponse.json({ url: session.url, orderId: order.id })
  } catch (error) {
    console.error('Stripe checkout creation failed:', error)
    return jsonError('Le service de paiement est temporairement indisponible. Réessayez.', 500)
  }
}
