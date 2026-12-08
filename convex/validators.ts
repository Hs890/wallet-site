// Same shapes as src/types.ts
import { v } from 'convex/values'

const rate = v.union(v.number(), v.null())
export const shippingRates = v.object({ city: rate, province: rate, country: rate })

export const category = v.object({ slug: v.string(), name: v.string(), image: v.string() })

export const product = v.object({
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  category: v.union(v.string(), v.null()),
  price: v.number(),
  salePrice: v.union(v.number(), v.null()),
  description: v.string(),
  specs: v.string(),
  shipping: shippingRates,
  colors: v.array(v.string()),
  images: v.array(v.string()),
  inStock: v.boolean(),
  stock: v.optional(v.number()),
  featured: v.boolean(),
  bestSeller: v.boolean(),
  published: v.boolean(),
  createdAt: v.string(),
})

export const settings = v.object({
  whatsapp: v.string(),
  shopCity: v.string(),
  shopProvince: v.string(),
  shipping: shippingRates,
  phone: v.string(),
  email: v.string(),
  address: v.string(),
  heroImage: v.string(),
  lowStock: v.optional(v.number()),
})
