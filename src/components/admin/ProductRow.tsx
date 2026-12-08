import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import ButtonLink from '@/components/common/ButtonLink'
import ProductImage from '@/components/common/ProductImage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { STOCK_ENABLED } from '@/lib/stock'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'
import StockControl from './StockControl'
import Toggle from './Toggle'

/** One product in the list. Price, stock and visibility can be changed right here. */
export default function ProductRow({ product, run }: { product: Product; run: (action: () => unknown) => void }) {
  const { categories, saveProduct, deleteProduct } = useCatalog()
  const category = categories.find((c) => c.slug === product.category)?.name ?? 'No category'
  const update = (changes: Partial<Product>) => run(() => saveProduct({ ...product, ...changes }))

  const savePrice = (input: HTMLInputElement) => {
    const price = Number(input.value)
    if (!Number.isInteger(price) || price < 1) input.value = String(product.price)
    // a sale price must stay below the normal price
    else if (price !== product.price) update({ price, salePrice: product.salePrice && product.salePrice < price ? product.salePrice : null })
  }

  return (
    <li className="grid items-center gap-4 rounded-lg border bg-card p-3 md:grid-cols-2 xl:grid-cols-[1fr_8rem_9rem_auto]">
      <div className="flex min-w-0 items-center gap-3">
        <ProductImage src={product.images[0]} alt="" className="w-24 shrink-0" />
        <div className="min-w-0">
          <p className="truncate font-bold">{product.name}</p>
          <p className="text-sm text-muted-foreground">{category}</p>
          {product.salePrice !== null && <p className="text-xs font-bold text-primary">On sale: Rs. {product.salePrice}</p>}
        </div>
      </div>

      <label className="text-xs font-semibold text-muted-foreground">
        Price (Rs.)
        <Input
          key={product.price}
          type="number"
          min={1}
          defaultValue={product.price}
          onBlur={(e) => savePrice(e.target)}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          className="mt-1 border-input bg-background text-foreground"
        />
      </label>

      {STOCK_ENABLED && <StockControl product={product} run={run} />}

      <div className="space-y-2">
        <Toggle label="Visible" checked={product.published} onChange={(published) => update({ published })} />
        {product.stock === undefined && (
          <Toggle label="In stock" checked={product.inStock} onChange={(inStock) => update({ inStock })} />
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <ButtonLink to={product.id} variant="outline" className="h-10 px-3">
          <PencilSimpleIcon /> Edit
        </ButtonLink>
        <Button
          variant="destructive"
          size="xl"
          className="h-10 px-3"
          onClick={() => confirm(`Delete "${product.name}"?`) && run(() => deleteProduct(product.id))}
        >
          <TrashIcon /> Delete
        </Button>
      </div>
    </li>
  )
}
