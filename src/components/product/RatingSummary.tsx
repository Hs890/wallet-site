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
      onClick={() => {
        onClick()
        document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })
      }}
      className="hover-brand flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold"
    >
      <Stars rating={average(reviews)} size={14} />
      {reviews.length ? `${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'Write a review'}
    </button>
  )
}
