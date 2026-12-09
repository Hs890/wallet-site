import { CheckCircleIcon, StarIcon, XIcon } from '@phosphor-icons/react'
import { useMutation, useQuery } from 'convex/react'
import { useState, type SubmitEvent } from 'react'
import { Field, TextField } from '@/components/common/Field'
import Modal from '@/components/common/Modal'
import Stars from '@/components/common/Stars'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { average } from '@/lib/rating'
import { api } from '../../../convex/_generated/api'
import ReviewRow from './ReviewRow'

const PAGE = 6

function ReviewForm({ productId, onSent }: { productId: string; onSent: () => void }) {
  const add = useMutation(api.reviews.add)
  const [form, setForm] = useState({ name: '', email: '', text: '', rating: 5 })
  const { busy, error, run } = useAction()

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    if (await run(() => add({ productId, ...form }))) onSent()
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex justify-center gap-1" role="group" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={form.rating === n} onClick={() => setForm({ ...form, rating: n })} className="p-1 text-primary">
            <StarIcon size={36} weight={n <= form.rating ? 'fill' : 'regular'} />
          </button>
        ))}
      </div>
      <Field label="Your name" required minLength={2} maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Field label="Your email" type="email" required maxLength={100} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <TextField label="Your review" required minLength={3} maxLength={600} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
      {error && <p className="text-sm font-bold" role="alert">{error}</p>}
      <Button type="submit" size="xl" className="w-full" disabled={busy}>{busy ? 'Sending…' : 'Send review'}</Button>
    </form>
  )
}

/** One block: score, star bars and two buttons. The reviews open inside it when asked for. */
export default function ProductReviews({ productId, open, onToggle }: { productId: string; open: boolean; onToggle: () => void }) {
  const reviews = useQuery(api.reviews.forProduct, { productId }) ?? []
  const [state, setState] = useState<'closed' | 'writing' | 'sent'>('closed')
  const [count, setCount] = useState(PAGE)
  const score = average(reviews)

  return (
    // scroll-mt keeps the block below the floating navigation bar
    <section id="reviews" className="mt-12 scroll-mt-24">
      <h2 className="heading mb-4 text-center">Customer reviews</h2>

      <div className="rounded-2xl border bg-card">
        <div className="grid items-center gap-6 p-5 md:grid-cols-[1fr_auto] md:gap-10 md:p-8">
          <button type="button" disabled={!reviews.length} aria-expanded={open} aria-label={open ? 'Hide reviews' : 'Show reviews'} onClick={onToggle} className="grid items-center gap-6 text-left enabled:cursor-pointer md:grid-cols-[auto_1fr] md:gap-10">
          <div className="text-center">
            <p className="text-5xl font-extrabold leading-none">{reviews.length ? score.toFixed(1) : '–'}</p>
            <div className="mt-2 flex justify-center"><Stars rating={score} size={20} /></div>
            <p className="mt-1 text-sm text-muted-foreground">
              {reviews.length ? `${reviews.length} review${reviews.length === 1 ? '' : 's'}` : 'No reviews yet'}
            </p>
            {reviews.length > 0 && <p className="mt-1 text-xs font-bold text-primary">{open ? 'Tap to hide' : 'Tap to read'}</p>}
          </div>

          {reviews.length > 0 ? (
            <ul className="space-y-1.5 text-sm md:border-l md:pl-10">
              {[5, 4, 3, 2, 1].map((n) => {
                const total = reviews.filter((r) => r.rating === n).length
                return (
                  <li key={n} className="flex items-center gap-3">
                    <span className="flex w-8 items-center gap-1 font-bold">{n}<StarIcon size={12} weight="fill" className="text-primary" /></span>
                    <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full bg-primary" style={{ width: `${(total / reviews.length) * 100}%` }} />
                    </span>
                    <span className="w-5 text-right">{total}</span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="text-center text-muted-foreground md:border-l md:px-10">Be the first to review this wallet.</p>
          )}
          </button>

          <div className="space-y-3 md:w-56">
            <Button size="xl" className="w-full" onClick={() => setState('writing')}>Write a review</Button>
          </div>
        </div>

      </div>

        {open && (
          <div className="mt-2">
            <ul className="divide-y">
              {reviews.slice(0, count).map((r) => (
                <ReviewRow key={r._id} review={r} />
              ))}
            </ul>
            {reviews.length > count && (
              <div className="pt-4 text-center">
                <Button variant="outline" size="lg" onClick={() => setCount(count + PAGE)}>Show more reviews</Button>
              </div>
            )}
          </div>
        )}

      <Modal open={state !== 'closed'} onClose={() => setState('closed')} label="Write a review" className="m-auto w-[calc(100%-2rem)] max-w-md">
        <div className="relative rounded-2xl bg-card p-6 text-left shadow-2xl">
          <button type="button" aria-label="Close" onClick={() => setState('closed')} className="hover-brand absolute right-3 top-3 grid size-9 place-items-center rounded-full">
            <XIcon size={18} />
          </button>
          {state === 'sent' ? (
            <div className="space-y-4 pt-6 text-center" role="status">
              <CheckCircleIcon size={56} weight="fill" className="mx-auto text-primary" />
              <p className="font-bold">Thank you! Your review will appear after we check it.</p>
              <Button size="xl" className="w-full" onClick={() => setState('closed')}>Close</Button>
            </div>
          ) : (
            <>
              <p className="eyebrow mb-4 text-center">Write a review</p>
              <ReviewForm productId={productId} onSent={() => setState('sent')} />
            </>
          )}
        </div>
      </Modal>
    </section>
  )
}
