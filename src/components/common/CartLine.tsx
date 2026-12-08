import { TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import type { useCartDetails } from '@/hooks'
import { formatPrice } from '@/lib/format'
import { useCart } from '@/store/cart'
import ProductImage from './ProductImage'
import QuantityPicker from './QuantityPicker'

type Line = ReturnType<typeof useCartDetails>['lines'][number]

/** One row of the cart, used in the side cart and the cart page. */
export default function CartLine({ line: { item, product, qty, max, available, total } }: { line: Line }) {
  const { setQty, remove } = useCart()

  return (
    <li className="glass flex gap-3 rounded-2xl p-3">
      <ProductImage src={product?.images[0]} alt={product?.name ?? ''} className="w-20 shrink-0 self-start sm:w-24" />
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold">{product?.name ?? 'Product removed'}</p>
          <Button variant="ghost" size="icon-sm" aria-label="Remove" onClick={() => remove(item)}>
            <TrashIcon />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{item.color}</p>
        {available ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <QuantityPicker value={qty} max={max} onChange={(n) => setQty(item, n)} />
            <p className="font-bold">{formatPrice(total)}</p>
          </div>
        ) : (
          <p className="text-sm font-bold">Not available. It will not be ordered.</p>
        )}
      </div>
    </li>
  )
}
