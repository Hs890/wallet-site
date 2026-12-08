// Fills an EMPTY database with the sample catalog:  bunx convex run seed:run
import { defaultSettings, sampleCategories, sampleProducts } from '../src/data/sample'
import { internalMutation } from './_generated/server'

export const run = internalMutation({
  args: {},
  handler: async (ctx) => {
    if (await ctx.db.query('products').first()) return 'Skipped: the database already has products.'
    for (const c of sampleCategories) await ctx.db.insert('categories', c)
    for (const p of sampleProducts) await ctx.db.insert('products', p)
    if (!(await ctx.db.query('settings').first())) await ctx.db.insert('settings', defaultSettings)
    return `Added ${sampleProducts.length} sample products.`
  },
})
