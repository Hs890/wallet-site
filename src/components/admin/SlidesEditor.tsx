import { ArrowDownIcon, ArrowUpIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react'
import SelectField from '@/components/common/SelectField'
import { Field } from '@/components/common/Field'
import { Button } from '@/components/ui/button'
import { useCatalog } from '@/store/catalog'
import type { Slide } from '@/types'
import PhotoPicker from './PhotoPicker'

type Props = {
  slides: Slide[]
  // takes a function, so a photo that finishes uploading late does not undo newer typing
  onChange: (change: (slides: Slide[]) => Slide[]) => void
}

const blank: Slide = { image: '', eyebrow: '', title: '', accent: '', text: '', to: '/shop' }

/** Add, remove, reorder and edit the big photos at the top of the home page. */
export default function SlidesEditor({ slides, onChange }: Props) {
  const categories = useCatalog((s) => s.categories)
  const pages = [{ to: '/shop', name: 'Shop (all wallets)' }, ...categories.map((c) => ({ to: `/category/${c.slug}`, name: c.name }))]

  const edit = (index: number, changes: Partial<Slide>) => onChange((list) => list.map((s, i) => (i === index ? { ...s, ...changes } : s)))
  const move = (index: number, step: -1 | 1) =>
    onChange((list) => {
      const next = [...list]
      ;[next[index], next[index + step]] = [next[index + step], next[index]]
      return next
    })

  return (
    <div className="space-y-3">
      {slides.map((slide, i) => (
        <details key={i} className="rounded-lg border">
          <summary className="flex cursor-pointer items-center gap-3 p-3">
            {slide.image ? <img src={slide.image} alt="" className="h-12 w-20 rounded object-cover" /> : <span className="h-12 w-20 rounded bg-muted" />}
            <span className="min-w-0 flex-1 truncate font-bold">
              {i + 1}. {`${slide.title} ${slide.accent}`.trim() || 'New slide'}
            </span>
            <span className="text-sm underline">Edit</span>
          </summary>
          <div className="space-y-4 border-t p-3">
            {!slide.image && <p className="text-sm font-bold text-primary">Add a photo. A slide without one is not shown.</p>}
            <PhotoPicker label="Photo" value={slide.image} onChange={(image) => edit(i, { image })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Small top line" maxLength={60} value={slide.eyebrow} onChange={(e) => edit(i, { eyebrow: e.target.value })} />
              <Field label="Heading" maxLength={40} value={slide.title} onChange={(e) => edit(i, { title: e.target.value })} />
              <Field label="Heading second line (gold)" maxLength={40} value={slide.accent} onChange={(e) => edit(i, { accent: e.target.value })} />
              <Field label="Short text" maxLength={100} value={slide.text} onChange={(e) => edit(i, { text: e.target.value })} />
              <SelectField
                label="Shop Now button opens"
                placeholder="Shop (all wallets)"
                options={pages.map((p) => p.name)}
                value={pages.find((p) => p.to === slide.to)?.name ?? ''}
                onChange={(e) => edit(i, { to: pages.find((p) => p.name === e.target.value)?.to ?? '/shop' })}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUpIcon /> Move up</Button>
              <Button variant="outline" disabled={i === slides.length - 1} onClick={() => move(i, 1)}><ArrowDownIcon /> Move down</Button>
              <Button variant="destructive" disabled={slides.length === 1} onClick={() => onChange((list) => list.filter((_, n) => n !== i))}>
                <TrashIcon /> Remove slide
              </Button>
            </div>
          </div>
        </details>
      ))}
      <Button variant="outline" size="lg" disabled={slides.length >= 10} onClick={() => onChange((list) => [...list, blank])}>
        <PlusIcon /> Add slide
      </Button>
    </div>
  )
}
