import { useState, type SubmitEvent } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import ButtonLink from '@/components/common/ButtonLink'
import AdminCard from '@/components/admin/AdminCard'
import AdminHeader from '@/components/admin/AdminHeader'
import Toggle from '@/components/admin/Toggle'
import { Field, TextField } from '@/components/common/Field'
import ImageInput from '@/components/common/ImageInput'
import ProductCard from '@/components/common/ProductCard'
import RatesFields from '@/components/common/RatesFields'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { uniqueSlug } from '@/lib/format'
import { noRates } from '@/lib/shipping'
import { STOCK_ENABLED } from '@/lib/stock'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

const emptyProduct: Product = {
  id: '', slug: '', name: '', category: null, price: 0, salePrice: null, description: '', specs: '', shipping: noRates,
  colors: [], images: [], inStock: true, featured: false, bestSeller: false, published: true, createdAt: '',
}

const flags = [
  ['published', 'Visible on website'],
  ['featured', 'Featured'],
  ['bestSeller', 'Best seller'],
] as const

/** /admin/products/new and /admin/products/:id */
export default function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, categories, saveProduct } = useCatalog()
  const existing = products.find((p) => p.id === id)
  const [product, setProduct] = useState(existing ?? emptyProduct)
  const [colors, setColors] = useState(product.colors.join(', '))
  const { busy, error, run } = useAction()

  if (id && !existing) return <Navigate to="/admin/products" replace />

  const update = (changes: Partial<Product>) => setProduct((p) => ({ ...p, ...changes }))

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    const ok = await run(() =>
      saveProduct({
        ...product,
        id: product.id || crypto.randomUUID(),
        slug: product.slug || uniqueSlug(product.name, products.map((p) => p.slug)),
        createdAt: product.createdAt || new Date().toISOString(),
        inStock: product.stock === undefined ? product.inStock : product.stock > 0,
        colors: colors.split(',').map((c) => c.trim()).filter(Boolean),
      }),
    )
    if (ok) navigate('/admin/products')
  }

  return (
    <form onSubmit={submit}>
      <AdminHeader title={existing ? 'Edit product' : 'Add product'} />

      <div className="grid items-start gap-4 xl:grid-cols-[1fr_20rem]">
        <div className="space-y-4">
          <AdminCard title="Basic information">
            <Field label="Name" required value={product.name} onChange={(e) => update({ name: e.target.value })} />
            <label className="flex flex-col gap-2 text-sm font-medium">
              Category
              <select
                value={product.category ?? ''}
                onChange={(e) => update({ category: e.target.value || null })}
                className="h-10 rounded-md border border-input bg-background px-3"
              >
                <option value="">No category</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </label>
            <TextField label="Description" value={product.description} onChange={(e) => update({ description: e.target.value })} />
          </AdminCard>

          <AdminCard title="Photos">
            <ImageInput label="The main photo is shown first" multiple value={product.images} onChange={(images) => update({ images })} />
          </AdminCard>

          <AdminCard title="Price">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Price (Rs.)" type="number" min={1} required
                value={product.price || ''}
                onChange={(e) => update({ price: Number(e.target.value) })}
              />
              <Field
                label="Sale price (optional)" type="number" min={1} max={product.price ? product.price - 1 : undefined}
                value={product.salePrice ?? ''}
                onChange={(e) => update({ salePrice: e.target.value ? Number(e.target.value) : null })}
              />
            </div>
          </AdminCard>

          <AdminCard title="Stock" hint={STOCK_ENABLED ? 'Leave empty if you do not want to count pieces.' : 'Turn off to show the product as sold out.'}>
            {STOCK_ENABLED && (
              <Field
                label="Quantity available" type="number" min={0} step={1}
                value={product.stock ?? ''}
                onChange={(e) => update({ stock: e.target.value === '' ? undefined : Number(e.target.value) })}
              />
            )}
            {product.stock === undefined && (
              <Toggle label="In stock" checked={product.inStock} onChange={(inStock) => update({ inStock })} />
            )}
          </AdminCard>

          <AdminCard title="Details">
            <Field label="Colors (comma separated)" placeholder="Black, Brown" value={colors} onChange={(e) => setColors(e.target.value)} />
            <TextField
              label="Specifications (one per line, e.g. Material: Cow leather)"
              value={product.specs}
              onChange={(e) => update({ specs: e.target.value })}
            />
          </AdminCard>

          <AdminCard>
            <RatesFields
              title="Delivery charges for this product"
              hint="Leave empty to use the default rates from Settings."
              value={product.shipping}
              onChange={(shipping) => update({ shipping })}
            />
          </AdminCard>
        </div>

        <div className="space-y-4 xl:sticky xl:top-4">
          <AdminCard title="Visibility">
            {flags.map(([key, label]) => (
              <Toggle key={key} label={label} checked={product[key]} onChange={(checked) => update({ [key]: checked })} />
            ))}
          </AdminCard>

          <AdminCard title="Preview" className="hidden xl:block">
            {/* inert: the preview cannot be clicked */}
            <div inert>
              <ProductCard product={{ ...product, inStock: product.stock === undefined ? product.inStock : product.stock > 0, name: product.name || 'Product name' }} />
            </div>
          </AdminCard>

          <AdminCard className="sticky bottom-2 shadow-lg">
            {error && <p className="font-bold" role="alert">{error}</p>}
            <Button type="submit" size="xl" className="w-full" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</Button>
            <ButtonLink to="/admin/products" variant="outline" className="w-full">Cancel</ButtonLink>
          </AdminCard>
        </div>
      </div>
    </form>
  )
}
