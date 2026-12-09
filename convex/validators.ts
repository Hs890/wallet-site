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
  slides: v.optional(v.array(v.object({ image: v.string(), eyebrow: v.string(), title: v.string(), accent: v.string(), text: v.string(), to: v.string() }))),
  slideSeconds: v.optional(v.number()), // 0 = the photos do not move by themselves
  announcement: v.optional(v.string()), // lines of the top bar. Empty = no bar
  payments: v.optional(v.array(v.string())),
  popup: v.optional(v.object({ on: v.boolean(), title: v.string(), text: v.string(), button: v.string(), image: v.optional(v.string()) })), // message shown when the website opens
  aboutImage: v.optional(v.string()),
  contactImage: v.optional(v.string()),
  lowStock: v.optional(v.number()),
  social: v.optional(v.object({ facebook: v.string(), instagram: v.string(), tiktok: v.string(), youtube: v.string() })),
})

export const review = v.object({
  productId: v.string(),
  name: v.string(),
  rating: v.number(),
  text: v.string(),
  approved: v.boolean(),
  email: v.optional(v.string()), // private: only the admin sees it. The add function requires it.
  reply: v.optional(v.string()), // the shop's answer, shown under the review
})
