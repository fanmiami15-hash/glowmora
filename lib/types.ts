export type Lang = 'fr' | 'en'
export type Localized = Record<Lang, string>
export type SkinType = 'oily' | 'dry' | 'sensitive' | 'combination'

export interface ProductGalleryImage {
  src: string
  alt: Localized
  label: Localized
}

export interface Category {
  id: string
  name: Localized
  description: Localized
  image: string
  /** Verified alternate gallery image, used for hover/touch previews. */
  secondaryImage?: string
}

export interface Product {
  id: string
  name: string
  brand: string
  categoryId: string
  /** Optional filter inside a multi-discipline collection such as Korean Routine. */
  subCategory?: 'skincare' | 'haircare'
  price: number
  oldPrice?: number
  description: Localized
  image: string
  /** Optional verified alternate image for product-card hover/tap previews. */
  secondaryImage?: string
  /** Additional verified product-gallery images; the primary and secondary image remain supported. */
  galleryImages?: ProductGalleryImage[]
  ingredientsINCI?: string
  ingredientsNote?: Localized
  skinTypes?: SkinType[]
  size?: string
  countryOfOrigin?: string
  howToUse?: Localized
  stock: number
  isNew: boolean
  isBestseller: boolean
  createdAt: string
  demoRating?: number
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  commentEn?: string
  createdAt: string
  isDemo?: boolean
}

export type Role = 'admin' | 'customer'

export interface User {
  id: string
  name: string
  email: string
  passwordHash: string
  role: Role
  createdAt: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: string
  name: string
  brand: string
  price: number
  quantity: number
}

export interface ShippingInfo {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
  /** Customer-selected skin type captured during checkout. */
  skinType?: SkinType
}

export interface Order {
  id: string
  invoiceNumber: string
  userId: string
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  status: OrderStatus
  shippingInfo: ShippingInfo
  payment: { brand: string; last4: string; transactionId: string }
  createdAt: string
}
