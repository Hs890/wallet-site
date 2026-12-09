import { HandbagIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useRating } from '@/lib/rating'
import { useCart } from '@/store/cart'
import type { Product } from '@/types'
import Price from './Price'
import ProductImage from './ProductImage'
import Stars from './Stars'

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add)
  const url = `/product/${product.slug}`
  const rating = useRating(product.id)

  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl p-1.5 transition sm:p-2 duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <Link to={url} className="relative block overflow-hidden rounded-xl">
        <ProductImage src={product.images[0]} alt={product.name} className="rounded-xl" />
        <div className="absolute left-2 top-2 flex gap-1">
          {!product.inStock && <Badge className="bg-foreground">Sold out</Badge>}
          {product.inStock && product.salePrice !== null && <Badge>Sale</Badge>}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 px-1 pb-1 pt-2 sm:px-2 sm:pb-2 sm:pt-3">
        <Link to={url} className="text-sm font-bold leading-tight sm:text-lg hover:text-primary">{product.name}</Link>
        {rating && (
          <p className="flex items-center gap-1.5 whitespace-nowrap text-xs text-muted-foreground max-sm:gap-1 max-sm:text-[11px]">
            <Stars rating={rating.average} size={13} /> {rating.count} review{rating.count === 1 ? '' : 's'}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2">
          <Price product={product} className="gap-x-2 gap-y-0 text-sm text-primary sm:text-base" />
          <Button
            size="icon-lg"
            className="rounded-full"
            aria-label={`Add ${product.name} to cart`}
            disabled={!product.inStock}
            onClick={() => add({ productId: product.id, color: product.colors[0] ?? '', qty: 1 })}
          >
            <HandbagIcon />
          </Button>
        </div>
      </div>
    </article>
  )
}
