import { ConvexError, v } from 'convex/values'
import { adminUserId } from './admin'
import { internalMutation } from './_generated/server'

/** Runs on sign up. Once the admin account exists, nobody else can sign up. */
export const createUser = internalMutation({
  args: { method: v.object({ name: v.literal('usernamePassword'), profile: v.object({}) }) },
  returns: v.id('users'),
  handler: async (ctx) => {
    if (!process.env.ADMIN_EMAIL) throw new ConvexError('Set ADMIN_EMAIL in the Convex dashboard first.')
    if (await adminUserId(ctx)) throw new ConvexError('Sign up is closed.')
    return await ctx.db.insert('users', {})
  },
})
