import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'

export const average = (reviews: { rating: number }[]) => reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)

/** Review count and average of one product, or null while loading or when it has no reviews. */
export function useRating(productId: string) {
  const all = useQuery(api.reviews.summaries)
  return all?.find((s) => s.productId === productId) ?? null
}
