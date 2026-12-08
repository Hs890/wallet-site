import { QuotesIcon, StarIcon } from '@phosphor-icons/react'
import Container from '@/components/common/Container'
import Section from '@/components/common/Section'
import { reviews, type Review } from '@/data/reviews'

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="glass-dark flex h-full flex-col gap-4 rounded-lg p-8">
      <QuotesIcon size={32} weight="fill" className="text-gold" />
      <div className="flex gap-1 text-gold" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} size={18} weight={i < review.rating ? 'fill' : 'regular'} />
        ))}
      </div>
      <blockquote className="flex-1 text-lg leading-relaxed">{review.text}</blockquote>
      <figcaption className="border-t border-white/15 pt-4 text-sm">
        <span className="font-bold">{review.name}</span> {review.city && <span className="opacity-60">· {review.city}</span>}
        {review.sample && <span className="eyebrow mt-2 block text-gold">Sample review</span>}
      </figcaption>
    </figure>
  )
}

export default function Reviews() {
  return (
    <div className="bg-[radial-gradient(60rem_30rem_at_50%_0%,color-mix(in_srgb,var(--brown)_55%,var(--ink)),var(--ink))] text-white">
      <Container>
        <Section dark eyebrow="Reviews" title="What Customers Say">
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
        </Section>
      </Container>
    </div>
  )
}
