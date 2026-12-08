import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { isLowStock } from '@/lib/stock'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

/** Shows the quantity left. Type a number, then add new stock or take out sold pieces. */
export default function StockControl({ product, run }: { product: Product; run: (action: () => unknown) => void }) {
  const { settings, adjustStock } = useCatalog()
  const [amount, setAmount] = useState('')
  const count = Number(amount)
  const valid = Number.isInteger(count) && count > 0

  const change = (sign: 1 | -1) => {
    run(() => adjustStock(product.id, sign * count))
    setAmount('')
  }

  return (
    <div className="text-xs font-semibold text-muted-foreground">
      <p>
        Stock: <span className="text-sm font-extrabold text-foreground">{product.stock ?? 'not counted'}</span>
        {!product.inStock && <span className="ml-2 text-primary">Out of stock</span>}
        {isLowStock(product, settings) && <span className="ml-2 text-primary">Low</span>}
      </p>
      <div className="mt-1 flex gap-1">
        <Input
          type="number"
          min={1}
          placeholder="Qty"
          aria-label={`Stock quantity for ${product.name}`}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-20 border-input bg-background text-foreground"
        />
        <Button variant="outline" disabled={!valid} onClick={() => change(1)}>
          <PlusIcon /> Add
        </Button>
        <Button variant="outline" disabled={!valid || !product.stock} onClick={() => change(-1)}>
          <MinusIcon /> Sold
        </Button>
      </div>
    </div>
  )
}
