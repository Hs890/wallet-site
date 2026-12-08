// Photos are kept in Convex file storage. Only the admin can upload.
import { ConvexError, v } from 'convex/values'
import { requireAdmin } from './admin'
import { mutation } from './_generated/server'

/** A one-time address the browser sends the photo to. */
export const uploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx)
    return await ctx.storage.generateUploadUrl()
  },
})

/** The public link of an uploaded photo. */
export const publicUrl = mutation({
  args: { storageId: v.id('_storage') },
  handler: async (ctx, { storageId }) => {
    await requireAdmin(ctx)
    const url = await ctx.storage.getUrl(storageId)
    if (!url) throw new ConvexError('Upload failed. Please try again.')
    return url
  },
})
