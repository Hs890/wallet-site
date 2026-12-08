import { useMemo } from 'react'
import { finalPrice } from '@/lib/format'
import { useCart } from '@/store/cart'
import { useCatalog } from '@/store/catalog'

/** Products customers are allowed to see. */
export function usePublishedProducts() {
  const products = useCatalog((s) => s.products)
  return useMemo(() => products.filter((p) => p.published), [products])
}

/** Cart items joined with their products. Count and total use only orderable items. */
export function useCartDetails() {
  const items = useCart((s) => s.items)
  const products = usePublishedProducts()

  const taken: Record<string, number> = {}
  const lines = items.map((item) => {
    const product = products.find((p) => p.id === item.productId)
    const left = product?.inStock ? (product.stock ?? Infinity) - (taken[item.productId] ?? 0) : 0
    const qty = Math.max(0, Math.min(item.qty, left)) // what can really be ordered
    taken[item.productId] = (taken[item.productId] ?? 0) + qty
    const available = qty > 0
    return { item, product, qty, max: left, available, total: available ? finalPrice(product!) * qty : 0 }
  })

  return {
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((sum, l) => sum + l.total, 0),
  }
}
