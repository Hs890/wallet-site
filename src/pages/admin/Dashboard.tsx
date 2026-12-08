import { CheckCircleIcon, CircleIcon, EyeIcon, HourglassLowIcon, PackageIcon, TagIcon, WarningIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import AdminCard from '@/components/admin/AdminCard'
import AdminHeader from '@/components/admin/AdminHeader'
import ButtonLink from '@/components/common/ButtonLink'
import ProductImage from '@/components/common/ProductImage'
import { isLowStock, STOCK_ENABLED } from '@/lib/stock'
import { useCatalog } from '@/store/catalog'

export default function Dashboard() {
  const { products, categories, settings } = useCatalog()
  const soldOut = products.filter((p) => !p.inStock)
  const low = products.filter((p) => isLowStock(p, settings))
  const restock = [...soldOut, ...low]

  const stats = [
    { icon: PackageIcon, label: 'Products', value: products.length, to: 'products' },
    { icon: EyeIcon, label: 'Visible on website', value: products.filter((p) => p.published).length, to: 'products?status=published' },
    { icon: WarningIcon, label: 'Out of stock', value: soldOut.length, to: 'products?status=out' },
    ...(STOCK_ENABLED ? [{ icon: HourglassLowIcon, label: 'Low stock', value: low.length, to: 'products?status=low' }] : []),
    { icon: TagIcon, label: 'Categories', value: categories.length, to: 'categories' },
  ]

  const checklist = [
    { done: Boolean(settings.whatsapp), label: 'Add the WhatsApp number for orders', to: 'settings' },
    { done: Boolean(settings.shopCity && settings.shopProvince), label: 'Set your shop city and province', to: 'settings' },
    { done: Object.values(settings.shipping).every((r) => r !== null), label: 'Set default delivery charges', to: 'settings' },
    { done: Boolean(settings.phone && settings.email), label: 'Add phone and email', to: 'settings' },
    { done: !products.some((p) => p.id.startsWith('sample-')), label: 'Replace the sample products', to: 'products' },
  ]
  const done = checklist.filter((c) => c.done).length

  return (
    <>
      <AdminHeader title="Dashboard" subtitle="Your shop at a glance">
        <ButtonLink to="products/new">Add product</ButtonLink>
      </AdminHeader>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {stats.map(({ icon: Icon, label, value, to }) => (
          <Link key={label} to={to} className="rounded-lg border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <Icon size={26} className="text-primary" />
            <p className="mt-3 text-3xl font-extrabold">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-2">
        <AdminCard title="Shop setup" hint={`${done} of ${checklist.length} done`}>
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full bg-primary transition-all" style={{ width: `${(done / checklist.length) * 100}%` }} />
          </div>
          <ul className="space-y-1">
            {checklist.map((c) => (
              <li key={c.label}>
                <Link to={c.to} className="flex items-center gap-3 rounded-md hover-brand p-2 text-sm">
                  {c.done ? <CheckCircleIcon size={22} weight="fill" className="text-primary" /> : <CircleIcon size={22} />}
                  <span className={c.done ? 'text-muted-foreground line-through' : 'font-semibold'}>{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>

        <AdminCard title={STOCK_ENABLED ? 'Needs restock' : 'Out of stock'}>
          {restock.length === 0 && <p className="text-sm text-muted-foreground">Everything is in stock.</p>}
          <ul className="space-y-2">
            {restock.map((p) => (
              <li key={p.id}>
                <Link to={`products/${p.id}`} className="flex items-center gap-3 hover-brand rounded-md p-1">
                  <ProductImage src={p.images[0]} alt="" className="w-16 shrink-0" />
                  <span className="font-semibold">{p.name}</span>
                  <span className="ml-auto text-sm font-bold text-primary">{p.inStock ? `${p.stock} left` : 'Out of stock'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>
      </div>
    </>
  )
}
