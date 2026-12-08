import { WhatsappLogoIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ButtonLink from '@/components/common/ButtonLink'
import ColorDot from '@/components/common/ColorDot'
import EmptyState from '@/components/common/EmptyState'
import Price from '@/components/common/Price'
import ProductGrid from '@/components/common/ProductGrid'
import QuantityPicker from '@/components/common/QuantityPicker'
import Section from '@/components/common/Section'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import ProductReviews from '@/components/product/ProductReviews'
import PurchaseInfo from '@/components/product/PurchaseInfo'
import RatingSummary from '@/components/product/RatingSummary'
import { Button } from '@/components/ui/button'
import { usePublishedProducts } from '@/hooks'
import { finalPrice, formatPrice } from '@/lib/format'
import { isLowStock } from '@/lib/stock'
import { useTitle } from '@/lib/useTitle'
import { openWhatsApp } from '@/lib/whatsapp'
import { useCart } from '@/store/cart'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

function ProductDetails({ product }: { product: Product }) {
  useTitle(product.name)
  const add = useCart((s) => s.add)
  const settings = useCatalog((s) => s.settings)
  const { whatsapp } = settings
  const category = useCatalog((s) => s.categories.find((c) => c.slug === product.category))
  const [color, setColor] = useState(product.colors[0] ?? '')
  const [qty, setQty] = useState(1)
  const [showReviews, setShowReviews] = useState(false)

  const ask = () =>
    openWhatsApp(whatsapp, `Hello, I want to ask about "${product.name}" (${formatPrice(finalPrice(product))}).\n${window.location.href}`)

  return (
    <>
      <nav className="mb-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/shop" className="hover:underline">Shop</Link>
        {category && (
          <> / <Link to={`/category/${category.slug}`} className="hover:underline">{category.name}</Link></>
        )}
        {' / '}{product.name}
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        {/* on computers the photos stay in view while the details scroll */}
        <div className="min-w-0 lg:sticky lg:top-24">
          <ProductGallery images={product.images} name={product.name} />
        </div>

        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="eyebrow text-primary">{category?.name}</p>
            <RatingSummary productId={product.id} onClick={() => setShowReviews(true)} />
          </div>
          <h1 className="heading">{product.name}</h1>
          <div>
            <Price product={product} className="text-2xl text-primary" />
            {product.salePrice !== null && (
              <p className="text-sm font-bold">You save {formatPrice(product.price - product.salePrice)}</p>
            )}
          </div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className={`size-2 rounded-full ${product.inStock ? 'bg-primary' : 'bg-muted-foreground'}`} />
            {!product.inStock ? 'Out of stock' : isLowStock(product, settings) ? `Only ${product.stock} left` : 'In stock'}
          </p>

          {product.colors.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold">Color: {color}</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <Button key={c} variant={c === color ? 'default' : 'outline'} onClick={() => setColor(c)}>
                    <ColorDot name={c} /> {c}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <QuantityPicker value={qty} max={product.stock} onChange={setQty} />
            <Button
              size="xl"
              className="flex-1"
              disabled={!product.inStock}
              onClick={() => add({ productId: product.id, color, qty })}
            >
              Add to Cart
            </Button>
          </div>
          <Button variant="outline" size="xl" className="w-full" disabled={!whatsapp} onClick={ask}>
            <WhatsappLogoIcon /> Ask on WhatsApp
          </Button>
          <PurchaseInfo product={product} />
        </div>
      </div>

      <ProductInfo product={product} category={category?.name} />
      <ProductReviews productId={product.id} open={showReviews} onToggle={() => setShowReviews(!showReviews)} />
    </>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const products = usePublishedProducts()
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return (
      <EmptyState title="Product not found">
        <ButtonLink to="/shop">Back to shop</ButtonLink>
      </EmptyState>
    )
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <>
      {/* key resets color, quantity and photos when the product changes */}
      <ProductDetails key={product.id} product={product} />
      {related.length > 0 && (
        <Section title="You may also like">
          <ProductGrid products={related} />
        </Section>
      )}
    </>
  )
}
