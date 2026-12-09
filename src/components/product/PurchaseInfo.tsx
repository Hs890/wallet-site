import { ArrowUUpLeftIcon, ShareNetworkIcon, TruckIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { rateFor, zones } from '@/lib/shipping'
import { useCatalog } from '@/store/catalog'
import type { Product } from '@/types'

/** Share link under the buy buttons. */
export function ShareButton() {
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.href
    if (navigator.share) await navigator.share({ title: document.title, url }).catch(() => {})
    else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    }
  }

  return (
    <Button variant="link" className="flex h-auto p-0" onClick={share}>
      <ShareNetworkIcon /> {copied ? 'Link copied' : 'Share'}
    </Button>
  )
}

/** Delivery charges and exchange rule in one card. */
export default function PurchaseInfo({ product }: { product: Product }) {
  const settings = useCatalog((s) => s.settings)

  return (
    <div className="space-y-4 text-sm">
      <div className="glass grid gap-5 rounded-2xl p-4 sm:grid-cols-2 sm:gap-0 sm:divide-x">
        <div className="sm:pr-5">
          <p className="eyebrow flex items-center gap-2"><TruckIcon size={20} className="text-primary" /> Delivery charges</p>
          <dl className="mt-3 space-y-1">
            {zones.map((zone) => {
              const rate = rateFor(product, settings, zone.key)
              return (
                <div key={zone.key} className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">{zone.label}</dt>
                  <dd className="font-extrabold">{rate === null ? 'Ask us' : rate === 0 ? 'Free' : formatPrice(rate)}</dd>
                </div>
              )
            })}
          </dl>
          <p className="mt-2 text-xs text-muted-foreground">
            Charges are not refundable. <Link to="/shipping" className="underline underline-offset-4">Shipping Policy</Link>
          </p>
        </div>

        <div className="sm:pl-5">
          <p className="eyebrow flex items-center gap-2"><ArrowUUpLeftIcon size={20} className="text-primary" /> Exchange</p>
          <p className="mt-3">7 day exchange on unused, undamaged items.</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Damaged on arrival? Tell us within 48 hours. <Link to="/returns" className="underline underline-offset-4">Return & Refund</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
