import { useState } from 'react'
import ProductGrid from '@/components/common/ProductGrid'
import Section from '@/components/common/Section'
import { usePublishedProducts } from '@/hooks'
import { useCatalog } from '@/store/catalog'
import { cn } from '@/lib/utils'

/** Tap a category to see its products without leaving the home page. */
export default function CategoryProducts() {
  const products = usePublishedProducts()
  const categories = useCatalog((s) => s.categories)
  const [selected, setSelected] = useState('') // '' = all

  const tabs = [{ slug: '', name: 'All', image: products[0]?.images[0] ?? '' }, ...categories]
  const rank = (p: (typeof products)[number]) => Number(p.featured) * 2 + Number(p.bestSeller)
  const visible = products
    .filter((p) => !selected || p.category === selected)
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, 8)

  return (
    <Section eyebrow="Collections" title="Shop by Category" to={selected ? `/category/${selected}` : '/shop'}>
      <div className="no-scrollbar mb-10 flex overflow-x-auto py-1">
        <div className="mx-auto flex gap-1 sm:gap-5 md:gap-9">
          {tabs.map((tab) => {
            const active = tab.slug === selected
            return (
              <button
                key={tab.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(tab.slug)}
                className="group flex w-22 shrink-0 flex-col items-center gap-3 sm:w-24 md:w-28"
              >
                <span className={cn('block size-16 overflow-hidden sm:size-20 rounded-full border bg-card p-1 transition md:size-24', active && 'border-primary ring-1 ring-primary')}>
                  {tab.image && <img src={tab.image} alt="" className="h-full w-full rounded-full object-cover transition group-hover:scale-110" />}
                </span>
                <span className={cn('eyebrow text-center', active && 'text-primary')}>{tab.name}</span>
              </button>
            )
          })}
        </div>
      </div>
      <ProductGrid products={visible} />
    </Section>
  )
}
