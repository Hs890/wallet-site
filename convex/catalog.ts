// Reading is public. Every change requires the admin.
import type { WithoutSystemFields } from 'convex/server'
import { ConvexError, v } from 'convex/values'
import { checkAdmin, requireAdmin } from './admin'
import type { Doc } from './_generated/dataModel'
import { mutation, query } from './_generated/server'
import { category, product, settings } from './validators'

const clean = <T extends { _id: unknown; _creationTime: number }>({ _id, _creationTime, ...rest }: T) => rest

export const get = query({
  args: {},
  handler: async (ctx) => {
    const admin = await checkAdmin(ctx)
    const products = await ctx.db.query('products').collect()
    const categories = await ctx.db.query('categories').collect()
    const saved = await ctx.db.query('settings').first()
    return {
      // hidden products are only sent to the admin
      products: products.filter((p) => admin || p.published).map(clean).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      categories: categories.map(clean),
      settings: saved ? clean(saved) : null,
    }
  },
})

function checkProduct(p: WithoutSystemFields<Doc<'products'>>) {
  if (!p.name.trim()) throw new ConvexError('Name is required.')
  if (!(p.price > 0)) throw new ConvexError('Price must be more than 0.')
  if (p.stock !== undefined && !(Number.isInteger(p.stock) && p.stock >= 0)) throw new ConvexError('Stock must be a whole number.')
}

export const saveProduct = mutation({
  args: { product },
  handler: async (ctx, { product }) => {
    await requireAdmin(ctx)
    checkProduct(product)
    if (product.stock !== undefined) product.inStock = product.stock > 0
    const sameSlug = await ctx.db.query('products').withIndex('by_slug', (q) => q.eq('slug', product.slug)).first()
    if (sameSlug && sameSlug.id !== product.id) throw new ConvexError('Another product already uses this link name.')
    const old = await ctx.db.query('products').withIndex('by_pid', (q) => q.eq('id', product.id)).first()
    if (old) await ctx.db.replace(old._id, product)
    else await ctx.db.insert('products', product)
  },
})

/** Adds (positive) or removes (negative) pieces. */
export const adjustStock = mutation({
  args: { id: v.string(), change: v.number() },
  handler: async (ctx, { id, change }) => {
    await requireAdmin(ctx)
    if (!Number.isInteger(change)) throw new ConvexError('Stock must be a whole number.')
    const old = await ctx.db.query('products').withIndex('by_pid', (q) => q.eq('id', id)).first()
    if (!old) throw new ConvexError('Product not found.')
    const stock = Math.max(0, (old.stock ?? 0) + change)
    await ctx.db.patch(old._id, { stock, inStock: stock > 0 })
  },
})

export const deleteProduct = mutation({
  args: { id: v.string() },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx)
    const old = await ctx.db.query('products').withIndex('by_pid', (q) => q.eq('id', id)).first()
    if (old) await ctx.db.delete(old._id)
    for (const approved of [true, false]) {
      const reviews = await ctx.db.query('reviews').withIndex('by_product', (q) => q.eq('productId', id).eq('approved', approved)).take(500)
      for (const review of reviews) await ctx.db.delete(review._id)
    }
  },
})

export const saveCategory = mutation({
  args: { category },
  handler: async (ctx, { category }) => {
    await requireAdmin(ctx)
    const old = await ctx.db.query('categories').withIndex('by_slug', (q) => q.eq('slug', category.slug)).first()
    if (old) await ctx.db.replace(old._id, category)
    else await ctx.db.insert('categories', category)
  },
})

export const deleteCategory = mutation({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    await requireAdmin(ctx)
    const old = await ctx.db.query('categories').withIndex('by_slug', (q) => q.eq('slug', slug)).first()
    if (old) await ctx.db.delete(old._id)
    for (const p of await ctx.db.query('products').collect()) {
      if (p.category === slug) await ctx.db.patch(p._id, { category: null })
    }
  },
})

export const saveSettings = mutation({
  args: { settings },
  handler: async (ctx, args) => {
    await requireAdmin(ctx)
    const old = await ctx.db.query('settings').first()
    if (old) await ctx.db.replace(old._id, args.settings)
    else await ctx.db.insert('settings', args.settings)
  },
})
