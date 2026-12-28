'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Activity, Boxes, CircleDollarSign, ClipboardList, Download, LogOut, Package, Pencil, Plus, RefreshCw, ShieldCheck, ShoppingBag, Trash2, Users, X } from 'lucide-react'
import { toast } from 'sonner'
import { getAccessToken, getMyProfile, supabaseLogout, supabaseRequest, type Profile } from '@/lib/supabase-browser'
import { useDB } from '@/lib/store'

type ProductRow = { id: string; name: unknown; brand: unknown; price: number; stock: number; image: string; secondary_image?: string | null; gallery_images?: Array<string | { src?: string }>; category_id: string | null }
type CategoryRow = { id: string; name: unknown }

// Supabase may return translated fields as { en, fr }; React cannot render that object directly.
const displayText = (value: unknown): string => {
  if (typeof value === 'string') return value
  if (typeof value === 'number') return String(value)
  if (value && typeof value === 'object') {
    const translated = value as Record<string, unknown>
    for (const key of ['fr', 'en']) {
      if (typeof translated[key] === 'string' && translated[key]) return translated[key] as string
    }
    const firstText = Object.values(translated).find(item => typeof item === 'string' && item)
    if (typeof firstText === 'string') return firstText
  }
  return ''
}
type OrderRow = { id: string; invoice_number: string; customer_name: string; customer_email: string; subtotal: number; shipping: number; total: number; status: string; created_at: string; shipping_info?: Record<string, unknown> }
type OrderItemRow = { id: string; order_id: string; product_name: string; brand: string; unit_price: number; quantity: number }
type Stats = { profiles: Profile[]; products: ProductRow[]; orders: OrderRow[]; orderItems: OrderItemRow[] }

const money = (value: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(Number(value || 0))
const date = (value: string) => new Date(value).toLocaleDateString('fr-FR')

export function AdminView() {
  const router = useRouter()
  const localDB = useDB()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [data, setData] = useState<Stats>({ profiles: [], products: [], orders: [], orderItems: [] })
  const [categories, setCategories] = useState<CategoryRow[]>([])
  const [productCategory, setProductCategory] = useState('all')
  const [productPage, setProductPage] = useState(1)
  const productsPerPage = 12
  const [productSearch, setProductSearch] = useState('')
  const [userSearch, setUserSearch] = useState('')
  const [newUser, setNewUser] = useState({ full_name: '', email: '', password: '' })
  const [orderSearch, setOrderSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [tab, setTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [productModalOpen, setProductModalOpen] = useState(false)
  const [userModalOpen, setUserModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<{ kind: 'product' | 'user'; id: string; label: string } | null>(null)
  const [roleTarget, setRoleTarget] = useState<{ id: string; email: string; role: 'admin' | 'customer' } | null>(null)
  const [importing, setImporting] = useState(false)
  const emptyProduct = { id: '', name: '', brand: '', price: '', stock: '', image: '', secondary_image: '', gallery_images: '', category_id: '' }
  const [productDraft, setProductDraft] = useState(emptyProduct)

  async function refresh() {
    setLoading(true)
    try {
      const me = await getMyProfile()
      if (!me || me.role !== 'admin') { setProfile(null); return }
      setProfile(me)
      const [profiles, products, orders, orderItems, categoryRows] = await Promise.all([
        supabaseRequest<Profile[]>('profiles?select=id,email,full_name,role,created_at&order=created_at.desc'),
        supabaseRequest<ProductRow[]>('products?select=id,name,brand,price,stock,image,secondary_image,gallery_images,category_id&order=created_at.desc'),
        supabaseRequest<OrderRow[]>('orders?select=id,invoice_number,customer_name,customer_email,subtotal,shipping,total,status,created_at,shipping_info&order=created_at.desc'),
        supabaseRequest<OrderItemRow[]>('order_items?select=id,order_id,product_name,brand,unit_price,quantity&order=id.desc'),
        supabaseRequest<CategoryRow[]>('categories?select=id,name&order=name.asc'),
      ])
      setData({ profiles, products, orders, orderItems })
      setCategories(categoryRows)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Erreur de connexion Supabase')
    } finally { setLoading(false) }
  }

  useEffect(() => { void refresh() }, [])

  const revenue = useMemo(() => data.orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + Number(o.total || 0), 0), [data.orders])
  const pending = data.orders.filter(o => ['paid', 'processing'].includes(o.status)).length
  const lowStock = data.products.filter(p => Number(p.stock) < 10).length
  const filteredProducts = data.products.filter(p => `${displayText(p.name)} ${displayText(p.brand)}`.toLowerCase().includes(productSearch.toLowerCase()) && (productCategory === 'all' || p.category_id === productCategory))
  const productPageCount = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage))
  const paginatedProducts = filteredProducts.slice((productPage - 1) * productsPerPage, productPage * productsPerPage)
  useEffect(() => { if (productPage > productPageCount) setProductPage(productPageCount) }, [productPage, productPageCount])

  async function saveProduct(event: React.FormEvent) {
    event.preventDefault()
    if (!productDraft.name.trim() || !productDraft.brand.trim()) return toast.error('Nom et marque obligatoires.')
    setBusy(true)
    try {
      const body = { name: productDraft.name.trim(), brand: productDraft.brand.trim(), price: Number(productDraft.price), stock: Math.max(0, Number(productDraft.stock) || 0), image: productDraft.image.trim(), secondary_image: productDraft.secondary_image.trim() || null, gallery_images: productDraft.gallery_images.split('\n').map(url => url.trim()).filter(Boolean), category_id: productDraft.category_id.trim() || null }
      if (!Number.isFinite(body.price) || body.price < 0) return toast.error('Prix invalide.')
      if (productDraft.id) await supabaseRequest(`products?id=eq.${encodeURIComponent(productDraft.id)}`, { method: 'PATCH', body: JSON.stringify(body) })
      else await supabaseRequest('products', { method: 'POST', body: JSON.stringify({ ...body, id: `admin-${crypto.randomUUID()}` }) })
      setProductDraft(emptyProduct)
      setProductModalOpen(false)
      await refresh(); toast.success('Produit enregistré.')
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Erreur') } finally { setBusy(false) }
  }

  async function deleteProduct(id: string) {
    try { await supabaseRequest(`products?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }); await refresh(); toast.success('Produit supprimé.') }
    catch (error) { toast.error(error instanceof Error ? error.message : 'Erreur') }
  }

  async function changeOrder(id: string, status: string) {
    try { await supabaseRequest(`orders?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }); await refresh(); toast.success('Commande mise à jour.') }
    catch (error) { toast.error(error instanceof Error ? error.message : 'Erreur') }
  }

  async function changeRole(id: string, role: 'admin' | 'customer') {
    try { await supabaseRequest(`profiles?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ role }) }); await refresh(); toast.success('Rôle mis à jour.') }
    catch (error) { toast.error(error instanceof Error ? error.message : 'Erreur') }
  }

  async function createUser(event: React.FormEvent) {
    event.preventDefault()
    const token = getAccessToken()
    if (!token) return toast.error('Session expirée. Reconnectez-vous.')
    setBusy(true)
    try {
      const response = await fetch('/api/admin/users', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(newUser) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Création du compte impossible.')
      setNewUser({ full_name: '', email: '', password: '' })
      setUserModalOpen(false)
      await refresh()
      toast.success('Compte utilisateur créé.')
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Erreur') } finally { setBusy(false) }
  }

  async function deleteUser(id: string) {
    try { await supabaseRequest('rpc/admin_delete_user', { method: 'POST', body: JSON.stringify({ target_user_id: id }) }); await refresh(); toast.success('Utilisateur supprimé.') }
    catch (error) { toast.error(error instanceof Error ? error.message : 'Erreur') }
  }

  async function importLocalProducts() {
    if (!localDB.products.length) return toast.error('Aucun produit trouvé dans le stockage local de ce navigateur.')
    setImporting(true)
    try {
      const categories = localDB.categories.map(c => ({ id: c.id, name: c.name, description: c.description, image: c.image || '', secondary_image: c.secondaryImage || null }))
      for (let i = 0; i < categories.length; i += 100) await supabaseRequest('categories?on_conflict=id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify(categories.slice(i, i + 100)) })
      const products = localDB.products.map(p => ({ id: p.id, name: p.name, brand: p.brand, category_id: p.categoryId || null, sub_category: p.subCategory || null, price: p.price, old_price: p.oldPrice ?? null, description: p.description, image: p.image || '', secondary_image: p.secondaryImage || null, gallery_images: p.galleryImages || [], ingredients_inci: p.ingredientsINCI || null, ingredients_note: p.ingredientsNote || null, skin_types: p.skinTypes || [], size: p.size || null, country_of_origin: p.countryOfOrigin || null, how_to_use: p.howToUse || null, stock: Math.max(0, Number(p.stock) || 0), is_new: Boolean(p.isNew), is_bestseller: Boolean(p.isBestseller), created_at: p.createdAt || new Date().toISOString() }))
      for (let i = 0; i < products.length; i += 100) await supabaseRequest('products?on_conflict=id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify(products.slice(i, i + 100)) })
      await refresh()
      toast.success(products.length + ' produits importés / synchronisés dans Supabase.')
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Import du catalogue impossible.') }
    finally { setImporting(false) }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    const target = deleteTarget
    setDeleteTarget(null)
    if (target.kind === 'product') await deleteProduct(target.id)
    else await deleteUser(target.id)
  }

  if (loading) return <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center gap-3 px-6 py-20 text-sm text-[#81786d]"><RefreshCw className="size-5 animate-spin"/> Chargement sécurisé du tableau de bord…</div>
  if (!profile) return <div className="mx-auto max-w-xl px-6 py-24 text-center"><ShieldCheck className="mx-auto mb-4 size-12 text-[#9a8566]"/><h1 className="font-serif text-3xl">Connexion administrateur requise</h1><p className="mt-3 text-sm text-muted-foreground">Connectez-vous avec le compte Supabase autorisé pour accéder à Glowmora Admin.</p><button onClick={() => router.push('/login?redirect=/admin')} className="mt-6 rounded-lg bg-[#29251f] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-sm transition hover:bg-[#514638]">Se connecter</button></div>

  const nav = [
    { id: 'overview', label: 'Vue générale', icon: Activity },
    { id: 'products', label: 'Produits', icon: Package },
    { id: 'orders', label: 'Commandes', icon: ShoppingBag },
    { id: 'users', label: 'Utilisateurs', icon: Users },
  ]

  return <div className="min-h-screen bg-[#f5f3ef] text-[#29251f]">
    <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row">
      <aside className="w-full shrink-0 border-b border-white/10 bg-[#24211d] p-4 text-white sm:p-5 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-0">
        <div className="mb-5 flex items-center justify-between lg:mb-10 lg:block"><div><p className="text-[10px] font-semibold uppercase tracking-[.35em] text-[#cbb99d]">Glowmora</p><h2 className="mt-2 font-serif text-2xl">Administration</h2></div><span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-wider text-white/60">Admin</span></div>
        <nav aria-label="Navigation administration" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:pb-0">{nav.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => setTab(item.id)} aria-current={tab === item.id ? 'page' : undefined} className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left text-xs font-medium transition sm:text-sm ${tab === item.id ? 'bg-[#c9b99f] text-[#29251f] shadow-sm' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}><Icon className="size-[18px]"/>{item.label}</button> })}</nav>
        <div className="mt-5 hidden border-t border-white/15 pt-5 lg:mt-8 lg:block"><p className="truncate text-xs text-white/70">{profile.email}</p><button onClick={() => { supabaseLogout(); router.push('/login?redirect=/admin') }} className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium uppercase tracking-widest text-white/80 transition hover:bg-white/10"><LogOut className="size-4"/>Déconnexion</button></div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#8b7960]">Espace sécurisé · Supabase</p><h1 className="mt-2 font-serif text-3xl sm:text-4xl">{nav.find(n => n.id === tab)?.label}</h1><p className="mt-1 text-xs text-[#81786d]">Gérez votre boutique en toute simplicité.</p></div><div className="flex items-center gap-2"><span className="hidden text-xs text-[#81786d] sm:inline">{profile.email}</span><button aria-label="Actualiser les données" title="Actualiser" onClick={() => void refresh()} className="inline-flex items-center gap-2 rounded-lg border border-[#ded7cc] bg-white px-3 py-2.5 text-xs font-semibold shadow-sm transition hover:bg-[#faf8f4]"><RefreshCw className="size-4"/> <span className="hidden sm:inline">Actualiser</span></button><button aria-label="Déconnexion" title="Déconnexion" onClick={() => { supabaseLogout(); router.push('/login?redirect=/admin') }} className="inline-flex items-center justify-center rounded-lg border border-[#ded7cc] bg-white p-2.5 text-[#62594d] shadow-sm transition hover:bg-[#faf8f4] lg:hidden"><LogOut className="size-4"/></button></div></header>
        {tab === 'overview' && <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[
            { label: "Chiffre d'affaires", value: money(revenue), icon: CircleDollarSign },
            { label: 'Commandes', value: data.orders.length, icon: ClipboardList },
            { label: 'Produits', value: data.products.length, icon: Boxes },
            { label: 'Clients / admins', value: data.profiles.length, icon: Users },
          ].map(card => { const Icon = card.icon; return <article key={card.label} className="rounded-xl border border-[#e8e2d8] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"><div className="flex size-10 items-center justify-center rounded-xl bg-[#f3eee6]"><Icon className="size-5 text-[#9a8566]"/></div><p className="mt-5 text-2xl font-semibold">{card.value}</p><p className="mt-1 text-xs uppercase tracking-wider text-[#81786d]">{card.label}</p></article> })}</section>
          <section className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_1fr]"><article className="rounded-xl border border-[#e8e2d8] bg-white p-4 shadow-sm sm:p-6"><div className="flex items-center justify-between"><h2 className="font-serif text-xl">Commandes récentes</h2><span className="text-xs text-[#81786d]">{pending} à traiter</span></div><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead className="text-xs uppercase text-[#81786d]"><tr><th className="py-3">Référence</th><th>Client</th><th>Total</th><th>Statut</th></tr></thead><tbody className="divide-y divide-[#eee9e1]">{data.orders.slice(0,7).map(o=><tr key={o.id}><td className="py-3">{o.invoice_number}</td><td>{o.customer_name}</td><td>{money(o.total)}</td><td className="capitalize">{o.status}</td></tr>)}</tbody></table>{!data.orders.length && <p className="py-8 text-sm text-[#81786d]">Aucune commande enregistrée.</p>}</div></article><article className="rounded-xl border border-[#e8e2d8] bg-white p-4 shadow-sm sm:p-6"><h2 className="font-serif text-xl">État du catalogue</h2><div className="mt-6 space-y-5"><div><div className="flex justify-between text-sm"><span>Stock faible (&lt; 10)</span><strong>{lowStock}</strong></div><div className="mt-2 h-2 bg-[#eee9e1]"><div className="h-full bg-[#b59c79]" style={{width:`${data.products.length ? lowStock/data.products.length*100 : 0}%`}}/></div></div><div><div className="flex justify-between text-sm"><span>Commandes à traiter</span><strong>{pending}</strong></div><div className="mt-2 h-2 bg-[#eee9e1]"><div className="h-full bg-[#b59c79]" style={{width:`${data.orders.length ? pending/data.orders.length*100 : 0}%`}}/></div></div><p className="flex items-center gap-2 text-xs text-[#81786d]"><Activity className="size-4"/>Données chargées depuis la base Supabase.</p></div></article></section>
        </>}
        {tab === 'products' && <section className="rounded-xl border border-[#e8e2d8] bg-white p-4 shadow-sm sm:p-6"><h2 className="font-serif text-xl">Gestion des produits</h2><div className="mt-5 flex flex-wrap items-center gap-3"><button type="button" onClick={()=>{setProductDraft(emptyProduct);setProductModalOpen(true)}} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29251f] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#514638] disabled:opacity-50"><Plus className="size-4"/> Ajouter un produit</button><button type="button" onClick={()=>void importLocalProducts()} disabled={importing} className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#cfc3b2] bg-[#f7f5f0] px-4 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-[#eee9e1] disabled:opacity-50"><Download className="size-4"/>{importing ? "Import en cours…" : "Importer le catalogue local (" + localDB.products.length + ")"}</button></div><div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_240px]"><input className="w-full rounded-lg border border-[#e3dbcf] bg-[#fffdf9] p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" placeholder="Rechercher un produit ou une marque…" value={productSearch} onChange={e=>{setProductSearch(e.target.value);setProductPage(1)}}/><select aria-label="Filtrer par catégorie" className="w-full rounded-lg border border-[#e3dbcf] bg-[#fffdf9] p-3 text-sm outline-none focus:border-[#aa9677]" value={productCategory} onChange={e=>{setProductCategory(e.target.value);setProductPage(1)}}><option value="all">Toutes les catégories</option>{categories.map(category=><option key={category.id} value={category.id}>{displayText(category.name)}</option>)}</select></div><div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#81786d]"><span>{filteredProducts.length} produit(s) trouvé(s)</span><span>Page {Math.min(productPage,productPageCount)} / {productPageCount}</span></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="text-xs uppercase text-[#81786d]"><tr><th className="py-3">Produit</th><th>Marque</th><th>Prix</th><th>Stock</th><th>Actions</th></tr></thead><tbody className="divide-y divide-[#eee9e1]">{paginatedProducts.map(p=><tr key={p.id}><td className="py-3">{displayText(p.name)}</td><td>{displayText(p.brand)}</td><td>{money(p.price)}</td><td>{p.stock}</td><td className="space-x-3"><button className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#66543d] transition hover:bg-[#f3eee6]" onClick={()=>{setProductDraft({id:p.id,name:displayText(p.name),brand:displayText(p.brand),price:String(p.price),stock:String(p.stock),image:p.image||'',secondary_image:p.secondary_image||'',gallery_images:(p.gallery_images||[]).map(image=>typeof image==='string'?image:image.src||'').filter(Boolean).join('\n'),category_id:p.category_id||''});setProductModalOpen(true)}}><Pencil className="size-3.5"/> Modifier</button><button className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50" onClick={()=>setDeleteTarget({kind:'product',id:p.id,label:p.name})}><Trash2 className="size-3.5"/> Supprimer</button></td></tr>)}</tbody></table></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#eee9e1] pt-4"><p className="text-xs text-[#81786d]">Affichage de {filteredProducts.length ? (productPage-1)*productsPerPage+1 : 0} à {Math.min(productPage*productsPerPage,filteredProducts.length)} sur {filteredProducts.length}</p><div className="flex items-center gap-2"><button type="button" onClick={()=>setProductPage(page=>Math.max(1,page-1))} disabled={productPage<=1} className="rounded-lg border border-[#ded7cc] bg-white px-3 py-2 text-xs font-medium transition hover:bg-[#f7f5f0] disabled:cursor-not-allowed disabled:opacity-40">Précédent</button>{Array.from({length:productPageCount},(_,i)=>i+1).filter(page=>page===1||page===productPageCount||Math.abs(page-productPage)<=1).map((page,index,visible)=><span key={page} className="contents">{index>0&&page-visible[index-1]>1&&<span className="px-1 text-xs text-[#81786d]">…</span>}<button type="button" onClick={()=>setProductPage(page)} aria-current={productPage===page?'page':undefined} className={`min-w-9 rounded-lg border px-3 py-2 text-xs font-semibold transition ${productPage===page?'border-[#29251f] bg-[#29251f] text-white':'border-[#ded7cc] bg-white hover:bg-[#f7f5f0]'}`}>{page}</button></span>)}<button type="button" onClick={()=>setProductPage(page=>Math.min(productPageCount,page+1))} disabled={productPage>=productPageCount} className="rounded-lg border border-[#ded7cc] bg-white px-3 py-2 text-xs font-medium transition hover:bg-[#f7f5f0] disabled:cursor-not-allowed disabled:opacity-40">Suivant</button></div></div></section>}
        {tab === 'orders' && <section className="overflow-x-auto rounded-xl border border-[#e8e2d8] bg-white p-4 shadow-sm sm:p-6"><h2 className="font-serif text-xl">Gestion des commandes</h2><input className="mt-4 w-full max-w-lg rounded-lg border border-[#e3dbcf] bg-[#fffdf9] p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" placeholder="Rechercher par référence, nom ou email…" value={orderSearch} onChange={e=>setOrderSearch(e.target.value)}/><table className="mt-5 w-full min-w-[760px] text-left text-sm"><thead className="text-xs uppercase text-[#81786d]"><tr><th className="py-3">Référence</th><th>Client</th><th>Email</th><th>Total</th><th>Date</th><th>Statut</th></tr></thead><tbody className="divide-y divide-[#eee9e1]">{data.orders.filter(o=>`${o.invoice_number} ${o.customer_name} ${o.customer_email}`.toLowerCase().includes(orderSearch.toLowerCase())).map(o=><tr key={o.id}><td className="py-3">{o.invoice_number}</td><td>{o.customer_name}</td><td>{o.customer_email}</td><td>{money(o.total)}</td><td>{date(o.created_at)}</td><td><button className="mr-3 underline" onClick={()=>setSelectedOrder(selectedOrder===o.id?null:o.id)}>Détails</button><select className="border p-2" value={o.status} onChange={e=>void changeOrder(o.id,e.target.value)}>{['paid','processing','shipped','delivered','cancelled'].map(s=><option key={s} value={s}>{s}</option>)}</select></td></tr>)}</tbody></table>{selectedOrder && data.orders.filter(o=>o.id===selectedOrder).map(o=><div key={o.id} className="mt-6 border-t border-[#eee9e1] pt-5"><h3 className="font-serif text-lg">Détail {o.invoice_number}</h3><div className="mt-3 grid gap-3 text-sm sm:grid-cols-3"><p>Articles : {data.orderItems.filter(i=>i.order_id===o.id).length}</p><p>Sous-total : {money(o.subtotal)}</p><p>Livraison : {money(o.shipping)}</p></div><div className="mt-3 divide-y divide-[#eee9e1]">{data.orderItems.filter(i=>i.order_id===o.id).map(i=><div key={i.id} className="flex justify-between gap-4 py-2 text-sm"><span>{i.product_name} · {i.brand} × {i.quantity}</span><strong>{money(i.unit_price*i.quantity)}</strong></div>)}</div><pre className="mt-4 overflow-auto bg-[#f7f5f0] p-3 text-xs">{JSON.stringify(o.shipping_info||{},null,2)}</pre></div>)}</section>}
        {tab === 'users' && <section className="overflow-x-auto rounded-xl border border-[#e8e2d8] bg-white p-4 shadow-sm sm:p-6"><h2 className="font-serif text-xl">Gestion des utilisateurs</h2><p className="mt-2 text-xs text-[#81786d]">Créez un compte client, recherchez les profils et gérez les rôles. Un compte créé reçoit le rôle Client par défaut.</p><button type="button" onClick={()=>setUserModalOpen(true)} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#29251f] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#514638]"><Plus className="size-4"/> Créer un utilisateur</button><input className="mt-4 w-full max-w-lg rounded-lg border border-[#e3dbcf] bg-[#fffdf9] p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" placeholder="⌕  Rechercher un utilisateur…" value={userSearch} onChange={e=>setUserSearch(e.target.value)}/><table className="mt-5 w-full min-w-[650px] text-left text-sm"><thead className="text-xs uppercase text-[#81786d]"><tr><th className="py-3">Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr></thead><tbody className="divide-y divide-[#eee9e1]">{data.profiles.filter(p=>`${p.full_name} ${p.email}`.toLowerCase().includes(userSearch.toLowerCase())).map(p=><tr key={p.id}><td className="py-3">{p.full_name || '—'}</td><td>{p.email}</td><td><select className="border p-2" value={p.role} onChange={e=>setRoleTarget({id:p.id,email:p.email,role:e.target.value as 'admin'|'customer'})} disabled={p.id===profile.id}>{['customer','admin'].map(r=><option key={r} value={r}>{r}</option>)}</select></td><td><button className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-30" disabled={p.id===profile.id} onClick={()=>setDeleteTarget({kind:'user',id:p.id,label:p.email})}><Trash2 className="size-3.5"/> Supprimer</button></td></tr>)}</tbody></table></section>}
      </main>
    </div>
      {(productModalOpen || userModalOpen || deleteTarget || roleTarget) && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4" onMouseDown={e=>{if(e.target===e.currentTarget){setProductModalOpen(false);setUserModalOpen(false);setDeleteTarget(null);setRoleTarget(null)}}}>
        <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e8e2d8] bg-[#fffdf9] p-4 shadow-2xl sm:p-7">
          {productModalOpen && <><div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#8b7960]">Catalogue Glowmora</p><h2 className="mt-1 font-serif text-2xl">{productDraft.id ? 'Modifier le produit' : 'Ajouter un produit'}</h2></div><button type="button" onClick={()=>setProductModalOpen(false)} className="rounded-full p-2 text-[#81786d] transition hover:bg-[#eee9e1]" aria-label="Fermer"><X className="size-5"/></button></div>
            <form onSubmit={saveProduct} className="grid gap-3 sm:grid-cols-2">
              <input required className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15 sm:col-span-2" placeholder="Nom du produit" value={productDraft.name} onChange={e=>setProductDraft(v=>({...v,name:e.target.value}))}/>
              <input required className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" placeholder="Marque" value={productDraft.brand} onChange={e=>setProductDraft(v=>({...v,brand:e.target.value}))}/>
              <input required className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" type="number" min="0" step=".01" placeholder="Prix (€)" value={productDraft.price} onChange={e=>setProductDraft(v=>({...v,price:e.target.value}))}/>
              <input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" type="number" min="0" placeholder="Stock" value={productDraft.stock} onChange={e=>setProductDraft(v=>({...v,stock:e.target.value}))}/>
              <input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" placeholder="ID catégorie" value={productDraft.category_id} onChange={e=>setProductDraft(v=>({...v,category_id:e.target.value}))}/>
              <input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15 sm:col-span-2" placeholder="URL image principale" value={productDraft.image} onChange={e=>setProductDraft(v=>({...v,image:e.target.value}))}/>
              <input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15 sm:col-span-2" placeholder="URL deuxième image" value={productDraft.secondary_image} onChange={e=>setProductDraft(v=>({...v,secondary_image:e.target.value}))}/>
              <textarea className="min-h-24 w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15 sm:col-span-2" placeholder="Galerie : une URL par ligne" value={productDraft.gallery_images} onChange={e=>setProductDraft(v=>({...v,gallery_images:e.target.value}))}/>
              <div className="flex justify-end gap-3 pt-2 sm:col-span-2"><button type="button" onClick={()=>setProductModalOpen(false)} className="border border-[#d8d0c3] px-5 py-3 text-xs uppercase tracking-widest">Annuler</button><button disabled={busy} className="bg-[#29251f] px-5 py-3 text-xs uppercase tracking-widest text-white disabled:opacity-50">{busy ? 'Enregistrement…' : 'Enregistrer'}</button></div>
            </form></>}
          {userModalOpen && <><div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#8b7960]">Comptes</p><h2 className="mt-1 font-serif text-2xl">Créer un utilisateur</h2></div><button type="button" onClick={()=>setUserModalOpen(false)} className="rounded-full p-2 text-[#81786d] transition hover:bg-[#eee9e1]" aria-label="Fermer"><X className="size-5"/></button></div>
            <form onSubmit={createUser} className="grid gap-3"><input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" placeholder="Nom complet" value={newUser.full_name} onChange={e=>setNewUser(v=>({...v,full_name:e.target.value}))}/><input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" type="email" required placeholder="Email" value={newUser.email} onChange={e=>setNewUser(v=>({...v,email:e.target.value}))}/><input className="w-full rounded-lg border border-[#e3dbcf] bg-white p-3 text-sm outline-none transition focus:border-[#aa9677] focus:ring-2 focus:ring-[#aa9677]/15" type="password" minLength={8} required placeholder="Mot de passe (8 caractères min.)" value={newUser.password} onChange={e=>setNewUser(v=>({...v,password:e.target.value}))}/><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={()=>setUserModalOpen(false)} className="border border-[#d8d0c3] px-5 py-3 text-xs uppercase tracking-widest">Annuler</button><button disabled={busy} className="bg-[#29251f] px-5 py-3 text-xs uppercase tracking-widest text-white disabled:opacity-50">{busy ? 'Création…' : 'Créer le compte'}</button></div></form></>}
          {roleTarget && <div className="py-3"><p className="text-[10px] uppercase tracking-[.25em] text-[#8b7960]">Modification du compte</p><h2 className="mt-2 font-serif text-2xl">Confirmer le rôle</h2><p className="mt-3 text-sm text-[#665e54]">Changer le rôle de {roleTarget.email} en « {roleTarget.role} » ?</p><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={()=>setRoleTarget(null)} className="border border-[#d8d0c3] px-5 py-3 text-xs uppercase tracking-widest">Annuler</button><button type="button" onClick={()=>{const target=roleTarget;setRoleTarget(null);void changeRole(target.id,target.role)}} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29251f] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#514638] disabled:opacity-50">Confirmer</button></div></div>}
          {deleteTarget && <div className="py-3"><p className="text-[10px] uppercase tracking-[.25em] text-[#8b7960]">Confirmation</p><h2 className="mt-2 font-serif text-2xl">Confirmer la suppression</h2><p className="mt-3 text-sm text-[#665e54]">Voulez-vous vraiment supprimer « {deleteTarget.label} » ? Cette action est définitive.</p><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={()=>setDeleteTarget(null)} className="border border-[#d8d0c3] px-5 py-3 text-xs uppercase tracking-widest">Annuler</button><button type="button" onClick={()=>void confirmDelete()} className="bg-[#8e3028] px-5 py-3 text-xs uppercase tracking-widest text-white">Supprimer</button></div></div>}
        </div>
      </div>}
  </div>
}
