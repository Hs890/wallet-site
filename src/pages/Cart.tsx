import { ArrowLeftIcon, ArrowUUpLeftIcon, ChatCircleTextIcon, PackageIcon, ShieldCheckIcon, TrashIcon, TruckIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import ButtonLink from '@/components/common/ButtonLink'
import CartLine from '@/components/common/CartLine'
import EmptyState from '@/components/common/EmptyState'
import { Field, TextField } from '@/components/common/Field'
import PageTitle from '@/components/common/PageTitle'
import SelectField from '@/components/common/SelectField'
import { Button } from '@/components/ui/button'
import { orderMessage } from '@/data/messages'
import { useCartDetails } from '@/hooks'
import { finalPrice, formatPrice } from '@/lib/format'
import { deliveryCharge, getZone, provinces, zones } from '@/lib/shipping'
import { openWhatsApp } from '@/lib/whatsapp'
import { useCart } from '@/store/cart'
import { useCatalog } from '@/store/catalog'

export default function Cart() {
  const { lines, count, subtotal } = useCartDetails()
  const clear = useCart((s) => s.clear)
  const settings = useCatalog((s) => s.settings)
  const [customer, setCustomer] = useState({ name: '', phone: '', province: '', city: '', address: '', note: '' })

  const available = lines.filter((l) => l.available)
  const zone = getZone(settings, customer.province, customer.city)
  const delivery = deliveryCharge(available.map((l) => l.product!), settings, zone)
  const zoneName = zones.find((z) => z.key === zone)?.label

  if (!lines.length) {
    return (
      <EmptyState title="Your cart is empty">
        <ButtonLink to="/shop">Browse wallets</ButtonLink>
      </EmptyState>
    )
  }

  const input = (key: keyof typeof customer) => ({
    value: customer[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setCustomer({ ...customer, [key]: e.target.value }),
  })

  const submit = (e: SubmitEvent) => {
    e.preventDefault()
    const order = available.map((l) => ({ name: l.product!.name, color: l.item.color, qty: l.qty, price: finalPrice(l.product!) }))
    openWhatsApp(settings.whatsapp, orderMessage(order, customer, delivery))
  }

  return (
    <>
      <PageTitle title="Your Cart" subtitle={`${count} item${count === 1 ? '' : 's'}`} />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0 space-y-8">
          <section>
            <h2 className="eyebrow mb-3">1. Your wallets</h2>
            <ul className="space-y-3">
              {lines.map((line) => (
                <CartLine key={line.item.productId + line.item.color} line={line} />
              ))}
            </ul>
            <div className="mt-4 grid gap-3 sm:flex sm:justify-between">
              <ButtonLink to="/shop" variant="outline">
                <ArrowLeftIcon /> Continue shopping
              </ButtonLink>
              <Button variant="destructive" size="xl" onClick={() => confirm('Empty your cart?') && clear()}>
                <TrashIcon /> Empty cart
              </Button>
            </div>
          </section>

          <form id="checkout" onSubmit={submit} className="glass rounded-lg p-6">
            <h2 className="eyebrow mb-1">2. Delivery details</h2>
            <p className="mb-4 text-sm text-muted-foreground">Fields marked <span className="text-primary">*</span> are required.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required autoComplete="name" {...input('name')} />
              <Field label="Phone" type="tel" required autoComplete="tel" placeholder="03XX XXXXXXX" {...input('phone')} />
              <SelectField label="Province" required placeholder="Select province" options={provinces} {...input('province')} />
              <Field label="City" required autoComplete="address-level2" {...input('city')} />
              <div className="sm:col-span-2">
                <TextField label="Full address" required autoComplete="street-address" {...input('address')} />
              </div>
              <div className="sm:col-span-2">
                <TextField label="Note (optional)" placeholder="Anything we should know?" {...input('note')} />
              </div>
            </div>
          </form>
        </div>

        <aside className="space-y-5 rounded-lg bg-foreground p-6 text-background shadow-2xl lg:sticky lg:top-24">
          <h2 className="eyebrow text-gold">3. Order summary</h2>
          <ul className="space-y-2 border-b border-background/20 pb-4 text-sm">
            {available.map((l) => (
              <li key={l.item.productId + l.item.color} className="flex justify-between gap-3">
                <span className="opacity-80">{l.product!.name} × {l.qty}</span>
                <span>{formatPrice(l.total)}</span>
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-[1fr_auto] gap-y-2">
            <dt>Subtotal</dt>
            <dd className="text-right">{formatPrice(subtotal)}</dd>
            <dt>Delivery {zoneName && <span className="block text-xs opacity-60">{zoneName}</span>}</dt>
            <dd className="text-right">{delivery === null ? 'On WhatsApp' : delivery === 0 ? 'Free' : formatPrice(delivery)}</dd>
            <dt className="mt-2 text-xl font-extrabold">Total</dt>
            <dd className="mt-2 text-right text-xl font-extrabold text-gold">{formatPrice(subtotal + (delivery ?? 0))}</dd>
          </dl>

          <Button type="submit" form="checkout" size="xl" className="w-full max-sm:px-3" disabled={!settings.whatsapp || !available.length}>
            <WhatsappLogoIcon /> Order on WhatsApp
          </Button>
          <p className="text-center text-xs opacity-60">
            {settings.whatsapp ? 'Press Send in WhatsApp to place your order.' : 'Ordering is not set up yet (add a WhatsApp number in admin settings).'}
          </p>
          <ul className="space-y-2 border-t border-background/20 pt-4 text-sm">
            <li className="flex gap-2"><ArrowUUpLeftIcon size={18} /> 7 day exchange on unused items</li>
            <li className="flex gap-2"><ShieldCheckIcon size={18} /> Delivery charges are not refundable</li>
          </ul>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="eyebrow mb-4 text-center">How your order works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            [ChatCircleTextIcon, 'Send on WhatsApp', 'Press the order button. Your cart and details open in WhatsApp for you.'],
            [ShieldCheckIcon, 'We confirm with you', 'We check colour, address and delivery charges with you before anything is sent.'],
            [TruckIcon, 'Delivered to your door', 'Your wallet is packed carefully and delivered across Pakistan. Pay as agreed on WhatsApp.'],
          ].map(([Icon, title, text], i) => {
            const StepIcon = Icon as typeof PackageIcon
            return (
              <li key={i} className="glass rounded-2xl p-5">
                <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"><StepIcon size={20} /></span>
                <p className="mt-3 font-extrabold">{i + 1}. {title as string}</p>
                <p className="mt-1 text-sm text-muted-foreground">{text as string}</p>
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
