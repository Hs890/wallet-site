import { useQuery } from 'convex/react'
import Stars from '@/components/common/Stars'
import { average } from '@/lib/rating'
import { api } from '../../../convex/_generated/api'

/** Stars and count at the top of a product. Tapping it scrolls down to the reviews. */
export default function RatingSummary({ productId, onClick }: { productId: string; onClick: () => void }) {
  const reviews = useQuery(api.reviews.forProduct, { productId })
  if (!reviews) return null

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 text-sm font-bold hover:underline"
    >
      <Stars rating={average(reviews)} size={18} />
      {reviews.length ? `${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'Write a review'}
    </button>
  )
}
