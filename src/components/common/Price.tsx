import { finalPrice, formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'

export default function Price({ product, className }: { product: Product; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-baseline gap-2 font-bold', className)}>
      {formatPrice(finalPrice(product))}
      {product.salePrice !== null && (
        <s className="text-[0.8em] font-normal text-muted-foreground">{formatPrice(product.price)}</s>
      )}
    </p>
  )
}
