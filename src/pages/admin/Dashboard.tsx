import { ChatCircleDotsIcon, EyeIcon, PackageIcon } from '@phosphor-icons/react'
import { useQuery } from 'convex/react'
import { Link } from 'react-router-dom'
import AdminCard from '@/components/admin/AdminCard'
import AdminHeader from '@/components/admin/AdminHeader'
import ButtonLink from '@/components/common/ButtonLink'
import Price from '@/components/common/Price'
import ProductImage from '@/components/common/ProductImage'
import Stars from '@/components/common/Stars'
import { average } from '@/lib/rating'
import { cn } from '@/lib/utils'
import { useCatalog } from '@/store/catalog'
import { api } from '../../../convex/_generated/api'

export default function Dashboard() {
  const { products, categories } = useCatalog()
  const reviews = useQuery(api.reviews.all) ?? []
  const waiting = reviews.filter((r) => !r.approved).length
  const recent = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)

  const stats = [
    { icon: PackageIcon, label: 'Products', value: products.length, to: 'products' },
    { icon: EyeIcon, label: 'Visible on website', value: products.filter((p) => p.published).length, to: 'products?status=published' },
    { icon: ChatCircleDotsIcon, label: 'Reviews waiting', value: waiting, to: 'reviews', alert: waiting > 0 },
  ]

  return (
    <>
      <AdminHeader title="Dashboard" subtitle="Your shop at a glance">
        <ButtonLink to="products/new">Add product</ButtonLink>
      </AdminHeader>

      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map(({ icon: Icon, label, value, to, alert }) => (
          <Link key={label} to={to} className={cn('flex items-center gap-4 rounded-2xl border bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-lg max-sm:flex-col max-sm:gap-2 max-sm:text-center', alert && 'border-primary ring-1 ring-primary')}>
            <span className={cn('grid size-12 shrink-0 place-items-center rounded-full bg-muted text-primary', alert && 'bg-primary text-primary-foreground')}>
              <Icon size={24} />
            </span>
            <span>
              <span className="block text-3xl font-extrabold leading-tight">{value}</span>
              <span className="block text-sm text-muted-foreground">{label}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
        <AdminCard title="Recently added" className="rounded-2xl">
          {!recent.length && <p className="text-sm text-muted-foreground">No products yet.</p>}
          <ul className="divide-y">
            {recent.map((p) => (
              <li key={p.id}>
                <Link to={`products/${p.id}`} className="hover-brand flex items-center gap-3 rounded-md p-2">
                  <ProductImage src={p.images[0]} alt="" className="w-16 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">{p.name}</span>
                    <span className="block text-xs">{p.published ? 'On website' : 'Hidden'}</span>
                  </span>
                  <Price product={p} className="shrink-0 flex-col items-end gap-0 text-sm" />
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>

        <div className="space-y-4">
          <AdminCard title="Latest reviews" hint={reviews.length ? `${average(reviews).toFixed(1)} average from ${reviews.length}` : undefined} className="rounded-2xl">
            {!reviews.length && <p className="text-sm text-muted-foreground">No reviews yet.</p>}
            <ul className="divide-y">
              {reviews.slice(0, 4).map((r) => (
                <li key={r._id}>
                  <Link to="reviews" className="hover-brand block rounded-md p-2">
                    <span className="flex items-center gap-2">
                      <span className="truncate font-bold">{r.name}</span>
                      <Stars rating={r.rating} size={13} />
                      {!r.approved && <span className="ml-auto text-xs font-extrabold">Waiting</span>}
                    </span>
                    <span className="block truncate text-sm">{r.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </AdminCard>

          <AdminCard title="Products by category" className="rounded-2xl">
            <ul className="space-y-2 text-sm">
              {categories.map((c) => {
                const total = products.filter((p) => p.category === c.slug).length
                return (
                  <li key={c.slug} className="flex items-center gap-3">
                    <span className="w-32 shrink-0 truncate">{c.name}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full bg-primary" style={{ width: `${(total / (products.length || 1)) * 100}%` }} />
                    </span>
                    <span className="w-6 text-right font-bold">{total}</span>
                  </li>
                )
              })}
            </ul>
          </AdminCard>
        </div>
      </div>
    </>
  )
}
