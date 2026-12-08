import { useState, type SubmitEvent } from 'react'
import AdminCard from '@/components/admin/AdminCard'
import AdminHeader from '@/components/admin/AdminHeader'
import ChangePassword from '@/components/admin/ChangePassword'
import Toggle from '@/components/admin/Toggle'
import { Field } from '@/components/common/Field'
import ImageInput from '@/components/common/ImageInput'
import RatesFields from '@/components/common/RatesFields'
import SelectField from '@/components/common/SelectField'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { noRates, provinces } from '@/lib/shipping'
import { DEFAULT_LOW_STOCK, STOCK_ENABLED } from '@/lib/stock'
import { useCatalog } from '@/store/catalog'
import type { Settings } from '@/types'

export default function SettingsPage() {
  const { settings, products, saveSettings, saveProduct } = useCatalog()
  const [applyAll, setApplyAll] = useState(true)
  // products that have their own delivery charges instead of these
  const custom = products.filter((p) => Object.values(p.shipping).some((rate) => rate !== null))
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)
  const { busy, error, run } = useAction()

  const update = (changes: Partial<Settings>) => {
    setForm((f) => ({ ...f, ...changes }))
    setSaved(false)
  }

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    setSaved(
      await run(async () => {
        await saveSettings(form)
        if (applyAll) for (const p of custom) await saveProduct({ ...p, shipping: noRates })
      }),
    )
  }

  return (
    <div className="max-w-3xl space-y-4">
      <AdminHeader title="Settings" />

      <form onSubmit={submit} className="space-y-4">
        <AdminCard title="Orders" hint="Customer orders are sent to this number.">
          <Field label="WhatsApp number" placeholder="03XXXXXXXXX" value={form.whatsapp} onChange={(e) => update({ whatsapp: e.target.value })} />
        </AdminCard>

        <AdminCard title="Shipping" hint="Your location decides which delivery rate a customer gets.">
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField label="Shop province" placeholder="Select" options={provinces} value={form.shopProvince} onChange={(e) => update({ shopProvince: e.target.value })} />
            <Field label="Shop city" placeholder="e.g. Gujranwala" value={form.shopCity} onChange={(e) => update({ shopCity: e.target.value })} />
          </div>
          <RatesFields
            title="Delivery charges for all products"
            hint="Empty = confirmed on WhatsApp."
            value={form.shipping}
            onChange={(shipping) => update({ shipping })}
          />
          {custom.length > 0 && (
            <Toggle
              label={`Apply to all (${custom.length} product(s) have their own charges, they will be removed)`}
              checked={applyAll}
              onChange={setApplyAll}
            />
          )}
        </AdminCard>

        {STOCK_ENABLED && (
          <AdminCard title="Stock" hint="Products at or below this quantity are shown as low stock.">
            <Field
              label="Low stock limit" type="number" min={0} step={1}
              value={form.lowStock ?? DEFAULT_LOW_STOCK}
              onChange={(e) => update({ lowStock: Number(e.target.value) })}
            />
          </AdminCard>
        )}

        <AdminCard title="Contact details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Phone" value={form.phone} onChange={(e) => update({ phone: e.target.value })} />
            <Field label="Email" type="email" value={form.email} onChange={(e) => update({ email: e.target.value })} />
          </div>
          <Field label="Address" value={form.address} onChange={(e) => update({ address: e.target.value })} />
        </AdminCard>

        <AdminCard title="Home page banner">
          <ImageInput label="Replaces the first slide photo" value={form.heroImage ? [form.heroImage] : []} onChange={([heroImage = '']) => update({ heroImage })} />
        </AdminCard>

        <div className="sticky bottom-2 flex items-center gap-4 rounded-lg border bg-card p-3 shadow-lg">
          <Button type="submit" size="xl" disabled={busy}>{busy ? 'Saving…' : 'Save settings'}</Button>
          {saved && <p className="font-semibold text-primary" role="status">Saved.</p>}
          {error && <p className="font-bold" role="alert">{error}</p>}
        </div>
      </form>

      <ChangePassword />
    </div>
  )
}
