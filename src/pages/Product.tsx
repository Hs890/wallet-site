import { ArrowsClockwiseIcon, TruckIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ButtonLink from '@/components/common/ButtonLink'
import EmptyState from '@/components/common/EmptyState'
import Price from '@/components/common/Price'
import ProductGrid from '@/components/common/ProductGrid'
import QuantityPicker from '@/components/common/QuantityPicker'
import Section from '@/components/common/Section'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import ProductReviews from '@/components/product/ProductReviews'
import PurchaseInfo, { ShareButton } from '@/components/product/PurchaseInfo'
import RatingSummary from '@/components/product/RatingSummary'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePublishedProducts } from '@/hooks'
import Accordion from '@/components/common/Accordion'
import { finalPrice, formatPrice } from '@/lib/format'
import { swatch } from '@/lib/colors'
import { isLowStock } from '@/lib/stock'
import { useTitle } from '@/lib/useTitle'
import { cn } from '@/lib/utils'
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
  const [showReviews, setShowReviews] = useState(false) // reviews are closed until asked for
  // the rating under the title opens the reviews and scrolls to them
  const openReviews = () => {
    setShowReviews(true)
    requestAnimationFrame(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }))
  }
  const navigate = useNavigate()

  // add to the cart and go straight to the order page
  const buyNow = () => {
    add({ productId: product.id, color, qty })
    useCart.getState().close()
    navigate('/cart')
  }

  const ask = () =>
    openWhatsApp(whatsapp, `Hello, I want to ask about "${product.name}" (${formatPrice(finalPrice(product))}).\n${window.location.href}`)

  return (
    <>
      <nav className="mb-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/shop" className="hover:underline">Shop</Link>
        {category && (
          <> / <Link to={`/category/${category.slug}`} className="hover:underline">{category.name}</Link></>
        )}
        {' / '}{product.name}
      </nav>

      {/* Computers: photos and description on the left, buying details on the right */}
      <div className="grid items-start gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <ProductGallery images={product.images} name={product.name} />
        </div>

        <div className="min-w-0 space-y-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {category && (
            <p className="text-sm">
              Category: <Link to={`/category/${category.slug}`} className="font-bold text-primary hover:underline">{category.name}</Link>
            </p>
          )}
          <h1 className="heading !text-2xl sm:!text-3xl">{product.name}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded border px-2 py-0.5 text-xs font-extrabold">
              <span className={`size-2 rounded-full ${product.inStock ? 'bg-primary' : 'bg-muted-foreground'}`} />
              {!product.inStock ? 'Out of stock' : isLowStock(product, settings) ? `Only ${product.stock} left` : 'In stock'}
            </span>
            <RatingSummary productId={product.id} onClick={openReviews} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Price product={product} className="text-xl text-primary" />
            {product.salePrice !== null && <Badge>Sale</Badge>}
          </div>

          {product.description && <p className="line-clamp-3 whitespace-pre-line text-sm text-muted-foreground">{product.description}</p>}

          {product.colors.length > 0 && (
            <div>
              <p className="mb-1.5 text-sm font-semibold">Color: {color}</p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    title={c}
                    aria-label={c}
                    aria-pressed={c === color}
                    onClick={() => setColor(c)}
                    className={cn('size-8 rounded-full border border-black/15 shadow-inner outline-offset-4 transition', c === color && 'outline-2 outline-foreground')}
                    style={{ background: swatch(c) }}
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="mb-1.5 text-sm font-semibold">Quantity:</p>
            <div className="flex flex-wrap items-center gap-3">
              <QuantityPicker value={qty} max={product.stock} onChange={setQty} />
              <Button size="xl" className="h-10 w-full sm:w-auto sm:min-w-48 sm:flex-1" disabled={!product.inStock} onClick={() => add({ productId: product.id, color, qty })}>
                Add to cart
              </Button>
            </div>
          </div>
          <Button variant="outline" size="xl" className="h-10 w-full" disabled={!product.inStock} onClick={buyNow}>
            Buy it now
          </Button>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button variant="link" className="flex h-auto p-0" disabled={!whatsapp} onClick={ask}>
              <WhatsappLogoIcon /> Ask on WhatsApp
            </Button>
            <ShareButton />
          </div>
          <ul className="space-y-1.5 border-t pt-3 text-sm">
            <li className="flex items-center gap-2"><ArrowsClockwiseIcon size={18} className="text-primary" /> 7 day exchange on unused items</li>
            <li className="flex items-center gap-2"><TruckIcon size={18} className="text-primary" /> Delivery all over Pakistan</li>
            <li className="flex items-center gap-2"><WhatsappLogoIcon size={18} className="text-primary" /> Order confirmed on WhatsApp</li>
          </ul>
        </div>

        <section className="min-w-0 lg:col-start-1 lg:row-start-2">
          <Accordion
            items={[
              {
                title: 'Product details',
                content: (
                  <div className="space-y-3">
                    <p className="whitespace-pre-line break-words">{product.description || 'No description yet.'}</p>
                    <ProductInfo product={product} category={category?.name} />
                  </div>
                ),
              },
              {
                title: 'Care instructions',
                content: (
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Keep away from water and wipe with a soft dry cloth.</li>
                    <li>Do not leave in direct sunlight or near heat.</li>
                    <li>Use a little leather conditioner every few months.</li>
                  </ul>
                ),
              },
              { title: 'Delivery & returns', content: <PurchaseInfo product={product} /> },
            ]}
          />
        </section>
      </div>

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

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <>
      {/* key resets color, quantity and photos when the product changes */}
      <ProductDetails key={product.id} product={product} />
      {related.length > 0 && (
        <Section compact title="Related products">
          <ProductGrid products={related} large />
        </Section>
      )}
    </>
  )
}
