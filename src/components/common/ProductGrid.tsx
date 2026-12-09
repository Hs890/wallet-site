import type { Product } from '@/types'
import EmptyState from './EmptyState'
import ProductCard from './ProductCard'

/** `large` shows fewer, bigger cards per row. */
export default function ProductGrid({ products, large }: { products: Product[]; large?: boolean }) {
  if (!products.length) return <EmptyState title="No products found" />

  return (
    <div className={large ? 'grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8' : 'grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-7'}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
