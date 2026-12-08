import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import { useState, type SubmitEvent } from 'react'
import AdminCard from '@/components/admin/AdminCard'
import AdminHeader from '@/components/admin/AdminHeader'
import { Field } from '@/components/common/Field'
import ImageInput from '@/components/common/ImageInput'
import ProductImage from '@/components/common/ProductImage'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { uniqueSlug } from '@/lib/format'
import { useCatalog } from '@/store/catalog'
import type { Category } from '@/types'

const emptyCategory: Category = { slug: '', name: '', image: '' }

export default function Categories() {
  const { categories, products, saveCategory, deleteCategory } = useCatalog()
  const [form, setForm] = useState(emptyCategory)
  const { busy, error, run } = useAction()

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    const slug = form.slug || uniqueSlug(form.name, categories.map((c) => c.slug))
    if (await run(() => saveCategory({ ...form, slug }))) setForm(emptyCategory)
  }

  return (
    <>
      <AdminHeader title="Categories" subtitle={`${categories.length} categories`} />

      <div className="grid items-start gap-4 xl:grid-cols-[1fr_20rem]">
        <ul className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length
            return (
              <li key={c.slug} className="overflow-hidden rounded-lg border bg-card">
                <ProductImage src={c.image} alt="" className="rounded-none" />
                <div className="flex items-center gap-2 p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{c.name}</p>
                    <p className="text-sm text-muted-foreground">{count} product{count === 1 ? '' : 's'}</p>
                  </div>
                  <Button variant="outline" size="icon-lg" aria-label={`Edit ${c.name}`} onClick={() => setForm(c)}>
                    <PencilSimpleIcon />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-lg"
                    aria-label={`Delete ${c.name}`}
                    onClick={() => confirm(`Delete "${c.name}"? Its products stay, without a category.`) && run(() => deleteCategory(c.slug))}
                  >
                    <TrashIcon />
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>

        {/* first on small screens, on the right on large ones */}
        <form onSubmit={submit} className="order-first xl:sticky xl:top-4 xl:order-last">
          <AdminCard title={form.slug ? 'Edit category' : 'New category'}>
            <Field label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <ImageInput label="Image" value={form.image ? [form.image] : []} onChange={([image = '']) => setForm((f) => ({ ...f, image }))} />
            {error && <p className="font-bold" role="alert">{error}</p>}
            <Button type="submit" size="xl" className="w-full" disabled={busy}>Save</Button>
            {form.slug && <Button variant="outline" size="xl" className="w-full" onClick={() => setForm(emptyCategory)}>Cancel</Button>}
          </AdminCard>
        </form>
      </div>
    </>
  )
}
