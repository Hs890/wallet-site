import { useSearchParams } from 'react-router-dom'
import AdminHeader from '@/components/admin/AdminHeader'
import ProductRow from '@/components/admin/ProductRow'
import ButtonLink from '@/components/common/ButtonLink'
import EmptyState from '@/components/common/EmptyState'
import { useAction } from '@/components/common/useAction'
import { Input } from '@/components/ui/input'
import { isLowStock, STOCK_ENABLED } from '@/lib/stock'
import { useCatalog } from '@/store/catalog'
import type { Product, Settings } from '@/types'

const statuses: Record<string, { label: string; test: (p: Product, s: Settings) => boolean }> = {
  '': { label: 'All status', test: () => true },
  published: { label: 'Visible', test: (p) => p.published },
  hidden: { label: 'Hidden', test: (p) => !p.published },
  ...(STOCK_ENABLED && { low: { label: 'Low stock', test: isLowStock } }),
  out: { label: 'Out of stock', test: (p) => !p.inStock },
}

const selectClass = 'h-10 rounded-md border border-input bg-card px-3 text-sm'

export default function Products() {
  const { products, categories, settings } = useCatalog()
  const [params, setParams] = useSearchParams()
  const { error, run } = useAction()

  const search = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const status = statuses[params.get('status') ?? ''] ? (params.get('status') ?? '') : ''
  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const visible = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => !category || p.category === category)
    .filter((p) => statuses[status].test(p, settings))

  return (
    <>
      <AdminHeader title="Products" subtitle={`${visible.length} of ${products.length} shown`}>
        <ButtonLink to="new">Add product</ButtonLink>
      </AdminHeader>

      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          value={search}
          onChange={(e) => setParam('q', e.target.value)}
          className="h-10 max-w-xs border-input bg-card"
        />
        <select aria-label="Category" className={selectClass} value={category} onChange={(e) => setParam('category', e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
        <select aria-label="Status" className={selectClass} value={status} onChange={(e) => setParam('status', e.target.value)}>
          {Object.entries(statuses).map(([value, s]) => (
            <option key={value} value={value}>{s.label}</option>
          ))}
        </select>
      </div>

      {error && <p className="mb-4 font-bold" role="alert">{error}</p>}
      {!visible.length && <EmptyState title="No products found" />}
      <ul className="space-y-3">
        {visible.map((p) => (
          <ProductRow key={p.id} product={p} run={(action) => void run(action)} />
        ))}
      </ul>
    </>
  )
}
