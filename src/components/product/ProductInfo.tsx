import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '@/types'

function Panel({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="glass rounded-2xl px-5 py-4">
      <summary className="cursor-pointer text-lg font-semibold">{title}</summary>
      <div className="pt-3">{children}</div>
    </details>
  )
}

/** Description, specifications, delivery and returns. */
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

  return (
    <div className="mt-10 grid items-start gap-4 md:grid-cols-2">
      <Panel title="Description" open>
        <p className="whitespace-pre-line">{product.description || 'No description yet.'}</p>
      </Panel>
      <Panel title="Specifications" open>
        <dl>
          {rows.map(([label, value], i) => (
            <div key={i} className="grid grid-cols-[8rem_1fr] gap-3 border-b py-2 last:border-0">
              <dt className="font-semibold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel title="Delivery">
        <p>Delivery time and charges are in our <Link to="/shipping" className="underline">Shipping Policy</Link>.</p>
      </Panel>
      <Panel title="Returns">
        <p>See <Link to="/returns" className="underline">Return & Refund</Link> for exchange conditions.</p>
      </Panel>
    </div>
  )
}
