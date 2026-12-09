import { ImagesIcon, LockKeyIcon, StorefrontIcon, TruckIcon } from '@phosphor-icons/react'
import { useState, type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import AdminCard from '@/components/admin/AdminCard'
import AdminHeader from '@/components/admin/AdminHeader'
import ChangePassword from '@/components/admin/ChangePassword'
import Toggle from '@/components/admin/Toggle'
import { Field, TextField } from '@/components/common/Field'
import RatesFields from '@/components/common/RatesFields'
import SelectField from '@/components/common/SelectField'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { noRates, provinces } from '@/lib/shipping'
import PhotoPicker from '@/components/admin/PhotoPicker'
import SlidesEditor from '@/components/admin/SlidesEditor'
import { photos } from '@/data/photos'
import { DEFAULT_SLIDE_SECONDS, heroSlides } from '@/lib/hero'
import { defaultAnnouncement } from '@/lib/announcement'
import { isPageOn, socials } from '@/lib/social'
import { DEFAULT_LOW_STOCK, STOCK_ENABLED } from '@/lib/stock'
import { cn } from '@/lib/utils'
import { useCatalog } from '@/store/catalog'
import type { Settings } from '@/types'

const tabs = [
  { key: 'shop', label: 'Shop', icon: StorefrontIcon },
  { key: 'delivery', label: 'Delivery', icon: TruckIcon },
  { key: 'website', label: 'Website', icon: ImagesIcon },
  { key: 'password', label: 'Password', icon: LockKeyIcon },
]

export default function SettingsPage() {
  const { settings, products, saveSettings, saveProduct } = useCatalog()
  const [applyAll, setApplyAll] = useState(true)
  // products that have their own delivery charges instead of these
  const custom = products.filter((p) => Object.values(p.shipping).some((rate) => rate !== null))
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)
  const { busy, error, run } = useAction()
  // the open tab is kept in the address, so the dashboard can link straight to one
  const [params, setParams] = useSearchParams()
  const tab = tabs.find((t) => t.key === params.get('tab'))?.key ?? 'shop'
  const setTab = (key: string) => setParams({ tab: key }, { replace: true })

  const popup = { on: false, title: '', text: '', button: '', image: '', ...form.popup }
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
    <div className="max-w-5xl">
      <AdminHeader title="Settings" />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[13rem_1fr] lg:gap-6">
        <div role="tablist" className="grid grid-cols-4 gap-1 rounded-2xl border bg-card p-1.5 lg:sticky lg:top-4 lg:grid-cols-1">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                'flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-xs font-bold lg:flex-row lg:gap-3 lg:px-3 lg:py-3 lg:text-sm',
                tab === key ? 'bg-foreground text-background' : 'hover-brand',
              )}
            >
              <Icon size={20} /> {label}
            </button>
          ))}
        </div>

        <div className="min-w-0 space-y-4">
          <form onSubmit={submit} className="space-y-4" hidden={tab === 'password'}>
            <div className="space-y-4" hidden={tab !== 'shop'} onInvalidCapture={() => setTab('shop')}>
              <AdminCard title="Orders" hint="Customer orders are sent to this number.">
                <Field label="WhatsApp number" placeholder="03XXXXXXXXX" value={form.whatsapp} onChange={(e) => update({ whatsapp: e.target.value })} />
              </AdminCard>

              <AdminCard title="Contact details">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Phone" value={form.phone} onChange={(e) => update({ phone: e.target.value })} />
                  <Field label="Email" type="email" value={form.email} onChange={(e) => update({ email: e.target.value })} />
                </div>
                <Field label="Address" value={form.address} onChange={(e) => update({ address: e.target.value })} />
              </AdminCard>

            <AdminCard title="Social media" hint="Paste your page links. An icon appears in the footer for each one you fill.">
                <div className="grid gap-4 sm:grid-cols-2">
                  {socials.map(({ key, label, hosts }) => {
                    const value = form.social?.[key] ?? ''
                    return (
                      <div key={key}>
                        <Field
                          label={label}
                          placeholder={`${key}.com/yourpage`}
                          value={value}
                          onChange={(e) => update({ social: { facebook: '', instagram: '', tiktok: '', youtube: '', ...form.social, [key]: e.target.value } })}
                        />
                        {value.trim() !== '' && !isPageOn(hosts, value) && (
                          <p className="mt-1 text-xs font-bold text-primary">This is not a {label} link. Paste the address of your {label} page.</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </AdminCard>
            </div>

            <div className="space-y-4" hidden={tab !== 'delivery'} onInvalidCapture={() => setTab('delivery')}>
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
            </div>

            <div className="space-y-4" hidden={tab !== 'website'} onInvalidCapture={() => setTab('website')}>
              <AdminCard title="Home page slider" hint="The big photos at the top of the home page. Open a slide to change it.">
                <SlidesEditor
                  slides={heroSlides(form)}
                  onChange={(change) => {
                    setForm((f) => ({ ...f, slides: change(heroSlides(f)), heroImage: '' }))
                    setSaved(false)
                  }}
                />
                <Field
                  label="Seconds on each slide (0 = do not move by itself)" type="number" min={0} max={30} step={0.5}
                  value={form.slideSeconds ?? DEFAULT_SLIDE_SECONDS}
                  onChange={(e) => update({ slideSeconds: Number(e.target.value) })}
                />
              </AdminCard>

              <AdminCard title="Top bar" hint="The moving text at the very top of the website. One message per line. Leave it empty to hide the bar.">
              <TextField
                label="Messages"
                rows={4}
                value={form.announcement ?? defaultAnnouncement}
                onChange={(e) => update({ announcement: e.target.value })}
              />
            </AdminCard>

            <AdminCard title="Pop-up message" hint="A message that opens once when a visitor comes to the website, for example “Sale is live”. Switch it off any time.">
              <Toggle label="Show the pop-up" checked={form.popup?.on ?? false} onChange={(on) => update({ popup: { ...popup, on } })} />
              <Field label="Title" maxLength={60} placeholder="Sale is live!" value={popup.title} onChange={(e) => update({ popup: { ...popup, title: e.target.value } })} />
              <TextField label="Message" rows={3} maxLength={300} placeholder="Up to 20% off on selected wallets. Limited time." value={popup.text} onChange={(e) => update({ popup: { ...popup, text: e.target.value } })} />
              <PhotoPicker label="Photo (optional)" value={popup.image ?? ''} onChange={(image) => update({ popup: { ...popup, image } })} />
              <Field label="Button text (empty = no button, opens the shop)" maxLength={20} placeholder="Shop now" value={popup.button} onChange={(e) => update({ popup: { ...popup, button: e.target.value } })} />
            </AdminCard>

            <AdminCard title="Page photos">
                <PhotoPicker label="About page photo" value={form.aboutImage || photos.about} onChange={(aboutImage) => update({ aboutImage })} />
                <PhotoPicker label="Contact card photo (home page)" value={form.contactImage || photos.contact} onChange={(contactImage) => update({ contactImage })} />
              </AdminCard>
            </div>

            <div className="sticky bottom-2 flex items-center gap-4 rounded-lg border bg-card p-3 shadow-lg">
              <Button type="submit" size="xl" disabled={busy}>{busy ? 'Saving…' : 'Save settings'}</Button>
              {saved && <p className="font-semibold text-primary" role="status">Saved.</p>}
              {error && <p className="font-bold" role="alert">{error}</p>}
            </div>
          </form>

          {tab === 'password' && <ChangePassword />}
        </div>
      </div>
    </div>
  )
}
