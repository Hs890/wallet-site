import type { Product } from '@/types'

export const formatPrice = (amount: number) => `Rs. ${amount.toLocaleString('en-PK')}`

/** The price the customer actually pays. */
export const finalPrice = (p: Product) => p.salePrice ?? p.price

export const slugify = (text: string) =>
  text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item'

/** Adds -2, -3 ... until the slug is not already used. */
export function uniqueSlug(name: string, taken: string[]) {
  const base = slugify(name)
  let slug = base
  for (let n = 2; taken.includes(slug); n++) slug = `${base}-${n}`
  return slug
}
