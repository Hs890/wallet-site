import { Link, useParams, useSearchParams } from 'react-router-dom'
import PageTitle from '@/components/common/PageTitle'
import ProductGrid from '@/components/common/ProductGrid'
import { Input } from '@/components/ui/input'
import { usePublishedProducts } from '@/hooks'
import { finalPrice } from '@/lib/format'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

const sorters: Record<string, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  low: (a, b) => finalPrice(a) - finalPrice(b),
  high: (a, b) => finalPrice(b) - finalPrice(a),
}

const chip = (active: boolean) =>
  `hover-brand shrink-0 rounded-md border px-4 py-1.5 text-sm font-semibold ${active ? 'bg-(--button-bg) text-(--button-text)' : ''}`

/** Used for /shop and /category/:slug */
export default function Shop() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const products = usePublishedProducts()
  const categories = useCatalog((s) => s.categories)

  const search = params.get('q') ?? ''
  const sort = params.get('sort') ?? 'newest'
  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const visible = products
    .filter((p) => !slug || p.category === slug)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort(sorters[sort] ?? sorters.newest)

  const title = categories.find((c) => c.slug === slug)?.name ?? 'All Wallets'

  return (
    <>
      <PageTitle title={title} />

      <div className="no-scrollbar -mx-5 mb-4 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        <Link to="/shop" className={chip(!slug)}>All</Link>
        {categories.map((c) => (
          <Link key={c.slug} to={`/category/${c.slug}`} className={chip(c.slug === slug)}>
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mb-6 flex gap-2 sm:gap-3">
        <Input
          type="search"
          placeholder="Search wallets"
          aria-label="Search wallets"
          value={search}
          onChange={(e) => setParam('q', e.target.value)}
          className="h-10 min-w-0 flex-1 border-input bg-background sm:max-w-xs"
        />
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => setParam('sort', e.target.value)}
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm max-sm:w-32 sm:ml-auto"
        >
          <option value="newest">Newest</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <ProductGrid products={visible} />
    </>
  )
}
