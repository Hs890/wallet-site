import type { Product } from '@/types'

/** The product's details as a simple list. */
export default function ProductInfo({ product, category }: { product: Product; category?: string }) {
  const typed = product.specs.split('\n').filter((line) => line.trim())
  const rows = [
    ...typed.map((line) => {
      const [label, ...rest] = line.split(':')
      return rest.length ? [label, rest.join(':').trim()] : ['Detail', line]
    }),
    ...(category ? [['Category', category]] : []),
    ...(product.colors.length ? [['Colors', product.colors.join(', ')]] : []),
  ]
  if (!rows.length) return null

  return (
    <div>
      <p className="eyebrow mb-2">Details</p>
      <ul className="space-y-1">
        {rows.map(([label, value], i) => (
          <li key={i}>
            <span className="text-muted-foreground">{label}:</span> {value}
          </li>
        ))}
      </ul>
    </div>
  )
}
