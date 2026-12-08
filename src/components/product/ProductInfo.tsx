import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'

const tabs = ['Description', 'Specifications', 'Delivery'] as const

/** Description, specifications, delivery and returns, one tab at a time. */
export default function ProductInfo({ product, category }: { product: Product; category?: string }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Description')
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
    <section className="mt-12 rounded-2xl border bg-card">
      <div role="tablist" className="no-scrollbar flex justify-between overflow-x-auto border-b px-2 sm:justify-start md:px-4">
        {tabs.map((name) => (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={tab === name}
            onClick={() => setTab(name)}
            className={cn('-mb-px shrink-0 border-b-2 border-transparent px-1.5 py-4 text-xs font-extrabold text-muted-foreground sm:px-3 sm:text-sm md:px-5', tab === name && 'border-primary text-foreground')}
          >
            {name}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="max-w-3xl p-5 md:p-8">
        {tab === 'Description' && <p className="whitespace-pre-line break-words">{product.description || 'No description yet.'}</p>}
        {tab === 'Specifications' && (
          <dl>
            {rows.map(([label, value], i) => (
              <div key={i} className="grid grid-cols-[8rem_1fr] gap-3 border-b py-2 first:pt-0 last:border-0 last:pb-0">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {tab === 'Delivery' && (
          <ul className="list-disc space-y-2 pl-5">
            <li>Delivery time and charges are in our <Link to="/shipping" className="underline">Shipping Policy</Link>.</li>
            <li>Exchange conditions are in <Link to="/returns" className="underline">Return & Refund</Link>.</li>
            <li>Delivery charges are not refundable.</li>
          </ul>
        )}
      </div>
    </section>
  )
}
