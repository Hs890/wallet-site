// Product reviews. Anyone can send one; it is shown only after the admin approves it.
import { ConvexError, v } from 'convex/values'
import { checkAdmin, requireAdmin } from './admin'
import { mutation, query } from './_generated/server'

const MAX_WAITING = 200 // stops somebody flooding the database
const MAX_WAITING_PER_EMAIL = 3

export const add = mutation({
  args: { productId: v.string(), name: v.string(), email: v.string(), rating: v.number(), text: v.string() },
  handler: async (ctx, args) => {
    const name = args.name.trim()
    const text = args.text.trim()
    const email = args.email.trim().toLowerCase()
    if (name.length < 2 || name.length > 40) throw new ConvexError('Please write your name (2 to 40 letters).')
    if (email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ConvexError('Please write a correct email address.')
    if (text.length < 3 || text.length > 600) throw new ConvexError('Please write 3 to 600 letters.')
    if (![1, 2, 3, 4, 5].includes(args.rating)) throw new ConvexError('Please choose 1 to 5 stars.')

    const product = await ctx.db.query('products').withIndex('by_pid', (q) => q.eq('id', args.productId)).first()
    if (!product?.published) throw new ConvexError('Product not found.')
    const waiting = await ctx.db.query('reviews').withIndex('by_approved', (q) => q.eq('approved', false)).take(MAX_WAITING)
    if (waiting.length >= MAX_WAITING) throw new ConvexError('Reviews are busy right now. Please try later.')
    if (waiting.filter((r) => r.email === email).length >= MAX_WAITING_PER_EMAIL) {
      throw new ConvexError('Your earlier reviews are still waiting to be checked.')
    }

    await ctx.db.insert('reviews', { productId: args.productId, name, email, rating: args.rating, text, approved: false })
  },
})

/** Approved reviews of one product, newest first. Emails are never sent to visitors. */
export const forProduct = query({
  args: { productId: v.string() },
  handler: async (ctx, { productId }) => {
    const reviews = await ctx.db
      .query('reviews')
      .withIndex('by_product', (q) => q.eq('productId', productId).eq('approved', true))
      .order('desc')
      .take(100)
    // list the public fields one by one so private ones cannot slip through
    return reviews.map(({ _id, _creationTime, name, rating, text, reply }) => ({ _id, _creationTime, name, rating, text, reply }))
  },
})

/** Number of approved reviews and their average, per product. Used by the product cards. */
export const summaries = query({
  args: {},
  handler: async (ctx) => {
    const reviews = await ctx.db.query('reviews').withIndex('by_approved', (q) => q.eq('approved', true)).take(2000)
    const total = new Map<string, { count: number; sum: number }>()
    for (const { productId, rating } of reviews) {
      const t = total.get(productId) ?? { count: 0, sum: 0 }
      total.set(productId, { count: t.count + 1, sum: t.sum + rating })
    }
    return [...total].map(([productId, { count, sum }]) => ({ productId, count, average: sum / count }))
  },
})

/** Every review, for the admin page. */
export const all = query({
  args: {},
  handler: async (ctx) => ((await checkAdmin(ctx)) ? await ctx.db.query('reviews').order('desc').take(500) : []),
})

export const setApproved = mutation({
  args: { id: v.id('reviews'), approved: v.boolean() },
  handler: async (ctx, { id, approved }) => {
    await requireAdmin(ctx)
    await ctx.db.patch(id, { approved })
  },
})

/** Save the shop's answer. An empty text removes it. */
export const setReply = mutation({
  args: { id: v.id('reviews'), reply: v.string() },
  handler: async (ctx, { id, reply }) => {
    await requireAdmin(ctx)
    const text = reply.trim()
    if (text.length > 600) throw new ConvexError('The reply is too long (600 letters at most).')
    await ctx.db.patch(id, { reply: text || undefined })
  },
})

export const remove = mutation({
  args: { id: v.id('reviews') },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx)
    await ctx.db.delete(id)
  },
})
