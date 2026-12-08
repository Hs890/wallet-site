import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import ProductGrid from '@/components/common/ProductGrid'
import Section from '@/components/common/Section'
import { usePublishedProducts } from '@/hooks'
import { useCatalog } from '@/store/catalog'
import { cn } from '@/lib/utils'

// arrows beside the circles, only on phones. mt centres them on the circles.
const arrow = 'glass hover-brand mt-5 grid size-8 shrink-0 place-items-center rounded-full disabled:pointer-events-none disabled:opacity-30 sm:hidden'

/** Tap a category to see its products without leaving the home page. */
export default function CategoryProducts() {
  const products = usePublishedProducts()
  const categories = useCatalog((s) => s.categories)
  const [selected, setSelected] = useState('') // '' = all
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const move = (direction: 1 | -1) => track.current?.scrollBy({ left: direction * track.current.clientWidth, behavior: 'smooth' })
  const onScroll = () => {
    const el = track.current!
    setEdge({ start: el.scrollLeft < 5, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 5 })
  }

  const tabs = [{ slug: '', name: 'All', image: products[0]?.images[0] ?? '' }, ...categories]
  const rank = (p: (typeof products)[number]) => Number(p.featured) * 2 + Number(p.bestSeller)
  const visible = products
    .filter((p) => !selected || p.category === selected)
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, 8)

  return (
    <Section eyebrow="Collections" title="Shop by Category" to={selected ? `/category/${selected}` : '/shop'}>
      <div className="-mx-3 mb-10 flex items-start sm:mx-0">
        <button type="button" aria-label="Previous categories" disabled={edge.start} onClick={() => move(-1)} className={cn(arrow, tabs.length <= 3 && 'invisible')}>
          <CaretLeftIcon size={18} />
        </button>

        <div ref={track} onScroll={onScroll} className="no-scrollbar flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto py-1 sm:justify-center-safe sm:gap-5 md:gap-9">
          {tabs.map((tab) => {
            const active = tab.slug === selected
            return (
              <button
                key={tab.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(tab.slug)}
                className="group flex w-1/3 shrink-0 snap-start flex-col items-center gap-3 sm:w-24 md:w-28"
              >
                <span className={cn('block size-16 overflow-hidden rounded-full border bg-card p-1 transition sm:size-20 md:size-24', active && 'border-primary ring-1 ring-primary')}>
                  {tab.image && <img src={tab.image} alt="" className="h-full w-full rounded-full object-cover transition group-hover:scale-110" />}
                </span>
                <span className={cn('eyebrow text-center max-sm:text-[11px] max-sm:tracking-wide', active && 'text-primary')}>{tab.name}</span>
              </button>
            )
          })}
        </div>

        <button type="button" aria-label="More categories" disabled={edge.end} onClick={() => move(1)} className={cn(arrow, tabs.length <= 3 && 'invisible')}>
          <CaretRightIcon size={18} />
        </button>
      </div>
      <ProductGrid products={visible} />
    </Section>
  )
}
