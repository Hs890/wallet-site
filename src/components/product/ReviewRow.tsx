import { CaretDownIcon, ChatCircleTextIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import Stars from '@/components/common/Stars'
import { siteName } from '@/data/site'
import { cn } from '@/lib/utils'

interface Props {
  review: { name: string; rating: number; text: string; reply?: string; _creationTime: number }
}

/** One review row. Tap it to read all of it and the shop's reply. */
export default function ReviewRow({ review: { name, rating, text, reply, _creationTime } }: Props) {
  const [open, setOpen] = useState(false)
  const long = text.length > 110 || text.split('\n').length > 3
  const more = long || Boolean(reply) // is there anything hidden to open?

  return (
    <li className="overflow-hidden rounded-2xl border bg-card">
      <button type="button" disabled={!more} aria-expanded={more ? open : undefined} onClick={() => setOpen(!open)} className={cn('block w-full p-4 text-left transition md:px-6', more && 'hover:bg-muted/50')}>
        <span className="flex items-center gap-3">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-primary font-extrabold uppercase text-primary-foreground">
            {name.charAt(0)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-extrabold">{name}</span>
            <span className="block text-xs text-muted-foreground">{new Date(_creationTime).toLocaleDateString()}</span>
          </span>
          <Stars rating={rating} size={14} />
        </span>

        <span className={cn('mt-3 block whitespace-pre-line break-words', !open && 'line-clamp-3')}>{text}</span>

        {open && reply && (
          <span className="mt-4 block rounded-xl border-l-4 border-primary bg-muted p-3 text-sm">
            <span className="block font-extrabold">Reply from {siteName}</span>
            <span className="mt-1 block whitespace-pre-line break-words">{reply}</span>
          </span>
        )}

        {more && (
          <span className="mt-3 flex items-center gap-1.5 text-xs font-extrabold text-primary">
            {reply && <ChatCircleTextIcon size={16} />}
            {open ? 'Close' : reply ? 'View reply' : 'Read more'}
            <CaretDownIcon size={12} className={cn('transition', open && 'rotate-180')} />
          </span>
        )}
      </button>
    </li>
  )
}
