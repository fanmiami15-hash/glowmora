'use client'

import { useSyncExternalStore } from 'react'
import { SEED_CATEGORIES, SEED_PRODUCTS, SEED_REVIEWS, SEED_USERS } from './seed'
import type {
  CartItem,
  Category,
  Lang,
  Order,
  OrderStatus,
  Product,
  Review,
  ShippingInfo,
  User,
} from './types'

export interface DB {
  products: Product[]
  categories: Category[]
  users: User[]
  reviews: Review[]
  orders: Order[]
  cart: CartItem[]
  session: string | null
  lang: Lang
  currency: string
  exchangeRate: number
  countryCode: string
  countryName: string
}

const KEYS: Record<keyof DB, string> = {
  products: 'sephora_products',
  categories: 'sephora_categories',
  users: 'sephora_users',
  reviews: 'sephora_reviews',
  orders: 'sephora_orders',
  cart: 'sephora_cart',
  session: 'sephora_session',
  lang: 'sephora_lang',
  currency: 'glowmora_currency',
  exchangeRate: 'glowmora_exchange_rate',
  countryCode: 'glowmora_country_code',
  countryName: 'glowmora_country_name',
}

const DEFAULTS: DB = {
  products: SEED_PRODUCTS,
  categories: SEED_CATEGORIES,
  users: SEED_USERS,
  reviews: SEED_REVIEWS,
  orders: [],
  cart: [],
  session: null,
  lang: 'fr',
  currency: 'EUR',
  exchangeRate: 1,
  countryCode: 'FR',
  countryName: 'France',
}

let db: DB | null = null
const listeners = new Set<() => void>()

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

function write(key: keyof DB, value: unknown) {
  try {
    localStorage.setItem(KEYS[key], JSON.stringify(value))
  } catch (error) {
    console.error('Storage error', error)
    throw new Error('storage-full')
  }
}

function loadDB(): DB {
  const next = { ...DEFAULTS }
  for (const key of Object.keys(KEYS) as (keyof DB)[]) {
    ;(next as Record<keyof DB, unknown>)[key] = read(KEYS[key], DEFAULTS[key])
  }
  const savedCategoryIds = new Set(next.categories.map((category) => category.id))
  next.categories = [...next.categories, ...SEED_CATEGORIES.filter((category) => !savedCategoryIds.has(category.id))]
  const seedProductsById = new Map(SEED_PRODUCTS.map((product) => [product.id, product]))
  // Gift-set images are curated in seed data; refresh them for returning visitors too,
  // otherwise stale broken URLs in localStorage hide every code-side image correction.
  const giftPackImageIds = new Set(SEED_PRODUCTS.filter((product) => product.categoryId === 'gift-sets').map((product) => product.id))
  // Refresh the exact product photos requested for correction, including products already saved in browser localStorage.
  const forceRefreshImageIds = new Set([
    'chanel-chance-eau-tendre-eau-de-toilette',
    'chanel-coco-mademoiselle-edp',
    'chanel-bleu-de-chanel-eau-de-parfum',
    'chanel-sublimage-la-cr-me',
    'dior-rouge-dior-lipstick',
    'the-ordinary-azelaic-acid-suspension-10',
    'the-ordinary-aha-30-bha-2-peeling-solution',
    'biodance-bio-collagen-real-deep-mask',
    'hero-mighty-patch-original',
    'beauty-of-joseon-relief-sun',
    'cerave-foaming-facial-cleanser-236-ml',
    'cerave-sa-smoothing-cleanser-236-ml',
    'cerave-eye-repair-cream',
    'rare-beauty-always-an-optimist-4-in-1-mist',
    'rare-beauty-warm-wishes-effortless-bronzer-stick',
    'cerave-hydrating-cleanser',
    'chanel-rouge-allure-velvet',
    'dior-capture-totale-le-s-rum',
    'rare-beauty-positive-light-tinted-moisturizer',
    'sol-de-janeiro-brazilian-bum-bum-cream',
    'cerave-facial-moisturising-lotion-pm',
    'cerave-am-facial-moisturising-lotion-spf-30',
    'cerave-resurfacing-retinol-serum',
    'kr-skin1004-poremizing-ampoule',
    'kr-torriden-dive-in-cream',
    'kr-abib-heartleaf-spot-pad',
    'kr-cosrx-bha-blackhead-liquid',
    'kr-moremo-water-treatment',
  ])
  const outdatedCatalogueImages = new Set([
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=900&q=85",
  "https://www.cerave.com/-/media/project/loreal/brand-sites/cerave/americas/us/products/cleansers/foaming-facial-cleanser/cerave-foaming-facial-cleanser-12oz-front.jpg"
])
  next.products = next.products.map((product) => {
    const seedProduct = seedProductsById.get(product.id)
    if (!seedProduct) return product
    const refreshImage = giftPackImageIds.has(product.id) || forceRefreshImageIds.has(product.id) || outdatedCatalogueImages.has(product.image) || (product.image.startsWith('https://www.sephora.com/productimages/sku/') && seedProduct.image.startsWith('https://www.sephora.com/productimages/sku/') && product.image !== seedProduct.image) || (product.image.startsWith('/api/product-image') && seedProduct.image !== product.image)
    return {
      ...product,
      ...(refreshImage ? { image: seedProduct.image } : {}),
      ...(seedProduct.secondaryImage ? { secondaryImage: seedProduct.secondaryImage } : {}),
      ...(seedProduct.galleryImages ? { galleryImages: seedProduct.galleryImages } : {}),
      ...(seedProduct.ingredientsINCI ? { ingredientsINCI: seedProduct.ingredientsINCI } : {}),
      ...(seedProduct.ingredientsNote ? { ingredientsNote: seedProduct.ingredientsNote } : {}),
      ...(seedProduct.skinTypes ? { skinTypes: seedProduct.skinTypes } : {}),
      ...(seedProduct.size ? { size: seedProduct.size } : {}),
      ...(seedProduct.countryOfOrigin ? { countryOfOrigin: seedProduct.countryOfOrigin } : {}),
      ...(seedProduct.howToUse ? { howToUse: seedProduct.howToUse } : {}),
      ...(product.demoRating == null && seedProduct.demoRating != null ? { demoRating: seedProduct.demoRating } : {}),
    }
  })
  const savedProductIds = new Set(next.products.map((product) => product.id))
  next.products = [...next.products, ...SEED_PRODUCTS.filter((product) => !savedProductIds.has(product.id))]
  // Replace outdated illustrative reviews on returning visits while preserving every customer-submitted review.
  next.reviews = [...next.reviews.filter((review) => !review.isDemo), ...SEED_REVIEWS]
  if (!next.users.some((u) => u.role === 'admin')) {
    next.users = [...SEED_USERS, ...next.users]
  }
  return next
}

function getSnapshot(): DB {
  if (!db) {
    db = loadDB()
    for (const key of Object.keys(KEYS) as (keyof DB)[]) {
      if (localStorage.getItem(KEYS[key]) === null) write(key, db[key])
    }
    // Add new demo catalogue items and preview reviews without deleting saved customer data.
    write('products', db.products)
    write('reviews', db.reviews)
  }
  return db
}

function getServerSnapshot(): DB {
  return DEFAULTS
}

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key?.startsWith('sephora_')) {
      db = loadDB()
      emit()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function update(fn: (current: DB) => Partial<DB>) {
  const current = getSnapshot()
  const patch = fn(current)
  db = { ...current, ...patch }
  for (const key of Object.keys(patch) as (keyof DB)[]) write(key, db[key])
  emit()
}

export function getCurrencySettings() {
  const state = db ?? DEFAULTS
  return {
    currency: state.currency || 'EUR',
    exchangeRate: Number.isFinite(state.exchangeRate) && state.exchangeRate > 0 ? state.exchangeRate : 1,
    countryCode: state.countryCode || 'FR',
    countryName: state.countryName || 'France',
  }
}

export function setRegionalCurrency(settings: {
  currency: string
  exchangeRate: number
  countryCode: string
  countryName: string
}) {
  const current = getCurrencySettings()
  if (
    current.currency === settings.currency &&
    current.exchangeRate === settings.exchangeRate &&
    current.countryCode === settings.countryCode &&
    current.countryName === settings.countryName
  ) return
  db = { ...getSnapshot(), ...settings }
  emit()
}

export function useDB(): DB {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

const noopSubscribe = () => () => {}
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}

export function getCurrentUser(state: DB): User | null {
  return state.users.find((u) => u.id === state.session) ?? null
}

export function useCurrentUser() {
  const state = useDB()
  return getCurrentUser(state)
}

export function getRating(reviews: Review[], productId: string) {
  const list = reviews.filter((r) => r.productId === productId && !r.isDemo)
  const avg = list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0
  return { avg, count: list.length }
}

export function getDisplayRating(reviews: Review[], productId: string, fallback = 0) {
  const verified = getRating(reviews.filter((review) => !review.isDemo), productId)
  if (verified.count > 0) return { ...verified, isSample: false }
  const samples = reviews.filter((review) => review.productId === productId && review.isDemo)
  if (samples.length > 0) {
    const avg = samples.reduce((sum, review) => sum + review.rating, 0) / samples.length
    return { avg, count: samples.length, isSample: true }
  }
  return { avg: fallback, count: 0, isSample: false }
}

export const FREE_SHIPPING_THRESHOLD = 50
export const SHIPPING_FEE = 5.9

export function getCartLines(state: DB) {
  return state.cart
    .map((item) => {
      const product = state.products.find((p) => p.id === item.productId)
      return product ? { product, quantity: item.quantity } : null
    })
    .filter((l): l is { product: Product; quantity: number } => l !== null)
}

export function getCartTotals(state: DB) {
  const lines = getCartLines(state)
  const subtotal = round(lines.reduce((s, l) => s + l.product.price * l.quantity, 0))
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  return { lines, subtotal, shipping, total: round(subtotal + shipping) }
}

function round(n: number) {
  return Math.round(n * 100) / 100
}

function uid(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}

export async function hashPassword(password: string) {
  const data = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function setLang(lang: Lang) {
  update(() => ({ lang }))
}

// Cart

export function addToCart(productId: string, quantity = 1) {
  update((s) => {
    const product = s.products.find((p) => p.id === productId)
    if (!product || product.stock <= 0) return {}
    const existing = s.cart.find((c) => c.productId === productId)
    const nextQty = Math.min(product.stock, (existing?.quantity ?? 0) + quantity)
    return {
      cart: existing
        ? s.cart.map((c) => (c.productId === productId ? { ...c, quantity: nextQty } : c))
        : [...s.cart, { productId, quantity: nextQty }],
    }
  })
}

export function setCartQuantity(productId: string, quantity: number) {
  update((s) => {
    const product = s.products.find((p) => p.id === productId)
    if (!product) return {}
    const qty = Math.max(1, Math.min(product.stock, Math.floor(quantity)))
    return { cart: s.cart.map((c) => (c.productId === productId ? { ...c, quantity: qty } : c)) }
  })
}

export function removeFromCart(productId: string) {
  update((s) => ({ cart: s.cart.filter((c) => c.productId !== productId) }))
}

// Auth

export async function register(name: string, email: string, password: string) {
  const normalized = email.trim().toLowerCase()
  if (getSnapshot().users.some((u) => u.email === normalized)) return { ok: false as const, error: 'emailTaken' as const }
  const passwordHash = await hashPassword(password)
  const user: User = {
    id: uid('usr'),
    name: name.trim(),
    email: normalized,
    passwordHash,
    role: 'customer',
    createdAt: new Date().toISOString(),
  }
  update((s) => ({ users: [...s.users, user], session: user.id }))
  return { ok: true as const, user }
}

export async function login(email: string, password: string) {
  const normalized = email.trim().toLowerCase()
  const passwordHash = await hashPassword(password)
  const user = getSnapshot().users.find((u) => u.email === normalized && u.passwordHash === passwordHash)
  if (!user) return { ok: false as const }
  update(() => ({ session: user.id }))
  return { ok: true as const, user }
}

export function logout() {
  update(() => ({ session: null }))
}

// Reviews

export function addReview(productId: string, rating: number, comment: string) {
  update((s) => {
    const user = getCurrentUser(s)
    if (!user) return {}
    const review: Review = {
      id: uid('rev'),
      productId,
      userId: user?.id ?? `guest:${shippingInfo.email.trim().toLowerCase()}`,
      userName: user.name,
      rating: Math.max(1, Math.min(5, Math.round(rating))),
      comment: comment.trim().slice(0, 1000),
      createdAt: new Date().toISOString(),
    }
    return { reviews: [review, ...s.reviews] }
  })
}

export function deleteReview(id: string) {
  update((s) => ({ reviews: s.reviews.filter((r) => r.id !== id) }))
}

// Products & categories (admin)

export function slugify(input: string) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function saveProduct(product: Omit<Product, 'id' | 'createdAt'> & { id?: string; createdAt?: string }) {
  update((s) => {
    if (product.id && s.products.some((p) => p.id === product.id)) {
      return { products: s.products.map((p) => (p.id === product.id ? ({ ...p, ...product } as Product) : p)) }
    }
    let id = slugify(product.name) || uid('prd')
    if (s.products.some((p) => p.id === id)) id = `${id}-${Date.now().toString(36)}`
    const created: Product = { ...product, id, createdAt: new Date().toISOString() } as Product
    return { products: [created, ...s.products] }
  })
}

export function deleteProduct(id: string) {
  update((s) => ({
    products: s.products.filter((p) => p.id !== id),
    cart: s.cart.filter((c) => c.productId !== id),
    reviews: s.reviews.filter((r) => r.productId !== id),
  }))
}

export function saveCategory(category: Omit<Category, 'id'> & { id?: string }) {
  update((s) => {
    if (category.id && s.categories.some((c) => c.id === category.id)) {
      return { categories: s.categories.map((c) => (c.id === category.id ? ({ ...c, ...category } as Category) : c)) }
    }
    let id = slugify(category.name.en || category.name.fr) || uid('cat')
    if (s.categories.some((c) => c.id === id)) id = `${id}-${Date.now().toString(36)}`
    return { categories: [...s.categories, { ...category, id } as Category] }
  })
}

export function deleteCategory(id: string) {
  update((s) => {
    if (s.products.some((p) => p.categoryId === id)) return {}
    return { categories: s.categories.filter((c) => c.id !== id) }
  })
}

// Orders

export function placeOrder(shippingInfo: ShippingInfo, payment: { brand: string; last4: string }): Order | null {
  const state = getSnapshot()
  const user = getCurrentUser(state)
  const { lines, subtotal, shipping, total } = getCartTotals(state)
  if (lines.length === 0 || !shippingInfo.email.trim()) return null
  const now = new Date()
  const order: Order = {
    id: uid('ord'),
    invoiceNumber: `INV-${now.getFullYear()}-${String(state.orders.length + 1).padStart(5, '0')}`,
    userId: user?.id ?? `guest:${shippingInfo.email.trim().toLowerCase()}`,
    items: lines.map((l) => ({
      productId: l.product.id,
      name: l.product.name,
      brand: l.product.brand,
      price: l.product.price,
      quantity: l.quantity,
    })),
    subtotal,
    shipping,
    total,
    status: 'paid',
    shippingInfo,
    payment: { ...payment, transactionId: `pi_${Math.random().toString(36).slice(2, 14)}${Date.now().toString(36)}` },
    createdAt: now.toISOString(),
  }
  update((s) => ({
    orders: [order, ...s.orders],
    cart: [],
    products: s.products.map((p) => {
      const line = lines.find((l) => l.product.id === p.id)
      return line ? { ...p, stock: Math.max(0, p.stock - line.quantity) } : p
    }),
  }))
  return order
}

export function setOrderStatus(id: string, status: OrderStatus) {
  update((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) }))
}

export function resetDemoData() {
  update((s) => ({
    products: SEED_PRODUCTS,
    categories: SEED_CATEGORIES,
    reviews: SEED_REVIEWS,
    orders: [],
    cart: [],
    users: s.users,
  }))
}
