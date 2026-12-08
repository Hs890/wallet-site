import { ArrowUUpLeftIcon, ShareNetworkIcon, ShieldCheckIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { rateFor, zones } from '@/lib/shipping'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

const promises = [
  { icon: WhatsappLogoIcon, text: 'Order is confirmed with you on WhatsApp' },
  { icon: ArrowUUpLeftIcon, text: '7 day exchange on unused, undamaged items' },
  { icon: ShieldCheckIcon, text: 'Damaged on arrival? Tell us within 48 hours' },
]

/** Delivery charges, promises and share button under "Add to Cart". */
export default function PurchaseInfo({ product }: { product: Product }) {
  const settings = useCatalog((s) => s.settings)
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.href
    if (navigator.share) await navigator.share({ title: product.name, url }).catch(() => {})
    else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    }
  }

  return (
    <div className="space-y-5 border-t pt-5 text-sm">
      <div>
        <p className="eyebrow mb-2">Delivery charges</p>
        <dl className="grid grid-cols-3 gap-2 text-center">
          {zones.map((zone) => {
            const rate = rateFor(product, settings, zone.key)
            return (
              <div key={zone.key} className="rounded-md border p-2">
                <dt className="text-xs text-muted-foreground">{zone.label}</dt>
                <dd className="font-bold">{rate === null ? 'Ask us' : rate === 0 ? 'Free' : formatPrice(rate)}</dd>
              </div>
            )
          })}
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">Delivery charges are not refundable.</p>
      </div>
      <ul className="space-y-2">
        {promises.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3">
            <Icon size={20} className="shrink-0 text-primary" /> {text}
          </li>
        ))}
      </ul>
      <Button variant="link" className="h-auto p-0" onClick={share}>
        <ShareNetworkIcon /> {copied ? 'Link copied' : 'Share this wallet'}
      </Button>
    </div>
  )
}
