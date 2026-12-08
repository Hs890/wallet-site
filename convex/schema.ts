import { defineSchema, defineTable } from 'convex/server'
import { category, product, review, settings } from './validators'

export default defineSchema({
  users: defineTable({}),
  products: defineTable(product).index('by_pid', ['id']).index('by_slug', ['slug']),
  categories: defineTable(category).index('by_slug', ['slug']),
  settings: defineTable(settings),
  reviews: defineTable(review).index('by_product', ['productId', 'approved']).index('by_approved', ['approved']),
})
