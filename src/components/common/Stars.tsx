import { StarIcon } from '@phosphor-icons/react'

export default function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-primary" role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} size={size} weight={i < Math.round(rating) ? 'fill' : 'regular'} />
      ))}
    </span>
  )
}
