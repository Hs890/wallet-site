import { ArrowUUpLeftIcon, ShareNetworkIcon, ShieldCheckIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { rateFor, zones } from '@/lib/shipping'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

const promises = [
  { icon: WhatsappLogoIcon, text: 'Confirmed on WhatsApp' },
  { icon: ArrowUUpLeftIcon, text: '7 day exchange' },
  { icon: ShieldCheckIcon, text: 'Damaged? Tell us in 48 hours' },
]

/** Promises, delivery charges and share button under "Add to Cart". */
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
    <div className="space-y-5 text-sm">
      <ul className="grid grid-cols-3 gap-2 border-y py-4 text-center text-xs">
        {promises.map(({ icon: Icon, text }) => (
          <li key={text} className="flex flex-col items-center gap-2">
            <Icon size={26} className="text-primary" /> {text}
          </li>
        ))}
      </ul>
      <div>
        <p className="eyebrow mb-2">Delivery charges</p>
        <dl>
          {zones.map((zone) => {
            const rate = rateFor(product, settings, zone.key)
            return (
              <div key={zone.key} className="flex justify-between gap-3 border-b py-2 last:border-0">
                <dt className="text-muted-foreground">{zone.label}</dt>
                <dd className="font-bold">{rate === null ? 'Ask us' : rate === 0 ? 'Free' : formatPrice(rate)}</dd>
              </div>
            )
          })}
        </dl>
      </div>
      <Button variant="link" className="h-auto p-0" onClick={share}>
        <ShareNetworkIcon /> {copied ? 'Link copied' : 'Share this wallet'}
      </Button>
    </div>
  )
}
