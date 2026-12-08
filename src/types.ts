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

export type Settings = {
  whatsapp: string
  shopCity: string
  shopProvince: string
  shipping: ShippingRates // default rates
  phone: string
  email: string
  address: string
  heroImage: string
  lowStock?: number // warn the admin at this quantity
}

export type CartItem = {
  productId: string
  color: string
  qty: number
}
