// Who is the admin? The account whose email equals the ADMIN_EMAIL variable.
import { getAuthUserId } from '@convex-dev/auth/server'
import { ConvexError } from 'convex/values'
import { components } from './_generated/api'
import { query, type QueryCtx } from './_generated/server'

/** The user id of the admin account, or null if it has not been created yet. */
export async function adminUserId(ctx: Pick<QueryCtx, 'runQuery'>) {
  const email = process.env.ADMIN_EMAIL?.trim()
  if (!email) return null
  return await ctx.runQuery(components.authUsername.public.getUserIdByUsername, { username: email })
}

export async function checkAdmin(ctx: QueryCtx) {
  const userId = await getAuthUserId(ctx)
  return userId !== null && userId === (await adminUserId(ctx))
}

export async function requireAdmin(ctx: QueryCtx) {
  if (!(await checkAdmin(ctx))) throw new ConvexError('Only the admin can do this. Please log in again.')
}

export const isAdmin = query({ args: {}, handler: (ctx): Promise<boolean> => checkAdmin(ctx) })
