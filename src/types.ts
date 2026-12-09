/** Delivery charges. null = not set. */
export type ShippingRates = {
  city: number | null
  province: number | null
  country: number | null
}

export type Category = {
  slug: string
  name: string
  image: string
}

export type Product = {
  id: string
  slug: string
  name: string
  category: string | null // category slug
  price: number
  salePrice: number | null
  description: string
  specs: string // one "Label: value" per line
  shipping: ShippingRates // empty values use the default rates
  colors: string[]
  images: string[]
  inStock: boolean // follows `stock` when stock is counted
  stock?: number // quantity left; missing = not counted
  featured: boolean
  bestSeller: boolean
  published: boolean
  createdAt: string
}

export interface Slide {
  image: string
  eyebrow: string
  title: string
  accent: string
  text: string
  to: string // page opened by "Shop Now"
}

export type Settings = {
  whatsapp: string
  shopCity: string
  shopProvince: string
  shipping: ShippingRates // default rates
  phone: string
  email: string
  address: string
  slides?: Slide[]
  slideSeconds?: number // 0 = no automatic scrolling
  announcement?: string // one message per line. Empty = no bar
  popup?: { on: boolean; title: string; text: string; button: string; image?: string } // button empty = no button
  payments?: string[] // no longer used; kept so old saved settings still load
  aboutImage?: string
  contactImage?: string
  heroImage: string
  lowStock?: number // warn the admin at this quantity
  social?: { facebook: string; instagram: string; tiktok: string; youtube: string }
}

export type CartItem = {
  productId: string
  color: string
  qty: number
}
