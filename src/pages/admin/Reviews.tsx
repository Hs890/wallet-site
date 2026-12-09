import Loader from '@/components/common/Loader'
import { CheckIcon, EyeSlashIcon, TrashIcon } from '@phosphor-icons/react'
import { useMutation, useQuery } from 'convex/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminHeader from '@/components/admin/AdminHeader'
import EmptyState from '@/components/common/EmptyState'
import { TextField } from '@/components/common/Field'
import Stars from '@/components/common/Stars'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { useCatalog } from '@/store/catalog'
import { api } from '../../../convex/_generated/api'
import type { Id } from '../../../convex/_generated/dataModel'

const filters = ['Waiting', 'Approved', 'All'] as const

function ReplyForm({ id, saved }: { id: Id<'reviews'>; saved: string }) {
  const setReply = useMutation(api.reviews.setReply)
  const [reply, setText] = useState(saved)
  const { busy, error, run } = useAction()

  return (
    <form
      className="mt-3 space-y-2"
      onSubmit={(e) => {
        e.preventDefault()
        void run(() => setReply({ id, reply }))
      }}
    >
      <TextField label="Your reply (shown under the review)" maxLength={600} value={reply} onChange={(e) => setText(e.target.value)} />
      {error && <p className="text-sm font-bold" role="alert">{error}</p>}
      <Button type="submit" variant="outline" size="lg" disabled={busy || reply.trim() === saved}>
        {busy ? 'Saving…' : saved && reply.trim() === saved ? 'Reply saved' : 'Save reply'}
      </Button>
    </form>
  )
}

export default function Reviews() {
  const reviews = useQuery(api.reviews.all)
  const products = useCatalog((s) => s.products)
  const setApproved = useMutation(api.reviews.setApproved)
  const remove = useMutation(api.reviews.remove)
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const { error, run } = useAction()

  if (!reviews) return <Loader className="min-h-40" />

  const waiting = reviews.filter((r) => !r.approved).length
  const visible = reviews.filter((r) => filter === 'All' || r.approved === (filter === 'Approved'))

  return (
    <>
      <AdminHeader title="Reviews" subtitle={`${waiting} waiting for approval. Customers only see approved reviews.`} />

      <div className="mb-4 flex gap-2">
        {filters.map((f) => (
          <Button key={f} variant={f === filter ? 'default' : 'outline'} size="lg" onClick={() => setFilter(f)}>
            {f}
          </Button>
        ))}
      </div>

      {error && <p className="mb-4 font-bold" role="alert">{error}</p>}
      {!visible.length && <EmptyState title="No reviews" />}
      <ul className="space-y-3">
        {visible.map((r) => {
          const product = products.find((p) => p.id === r.productId)
          return (
            <li key={r._id} className="rounded-lg border bg-card p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Stars rating={r.rating} size={16} />
                <span className="font-bold">{r.name}</span>
                <span className="text-sm text-muted-foreground">{new Date(r._creationTime).toLocaleDateString()}</span>
                {!r.approved && <span className="eyebrow text-primary">Waiting</span>}
              </div>
              {r.email && <a href={`mailto:${encodeURIComponent(r.email).replace('%40', '@')}`} className="mt-1 block break-all text-sm font-bold underline">{r.email}</a>}
              <p className="mt-1 text-sm">
                {product ? <Link to={`/product/${product.slug}`} className="underline">{product.name}</Link> : 'Deleted product'}
              </p>
              <p className="mt-2 break-words">{r.text}</p>
              <ReplyForm id={r._id} saved={r.reply ?? ''} />
              <div className="mt-3 flex gap-2">
                {r.approved ? (
                  <Button variant="outline" size="lg" onClick={() => void run(() => setApproved({ id: r._id, approved: false }))}>
                    <EyeSlashIcon /> Hide
                  </Button>
                ) : (
                  <Button size="lg" onClick={() => void run(() => setApproved({ id: r._id, approved: true }))}>
                    <CheckIcon /> Approve
                  </Button>
                )}
                <Button variant="destructive" size="lg" onClick={() => confirm('Delete this review?') && void run(() => remove({ id: r._id }))}>
                  <TrashIcon /> Delete
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
