import { zones } from '@/lib/shipping'
import type { ShippingRates } from '@/types'
import { Field } from './Field'

type Props = { title: string; hint: string; value: ShippingRates; onChange: (rates: ShippingRates) => void }

/** The three delivery charges, used for products and for the default rates. */
export default function RatesFields({ title, hint, value, onChange }: Props) {
  return (
    <fieldset className="space-y-3 rounded-lg border p-4">
      <legend className="px-1 font-bold">{title}</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {zones.map((zone) => (
          <Field
            key={zone.key}
            label={`${zone.label} (Rs.)`}
            type="number"
            min={0}
            value={value[zone.key] ?? ''}
            onChange={(e) => onChange({ ...value, [zone.key]: e.target.value === '' ? null : Number(e.target.value) })}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{hint}</p>
    </fieldset>
  )
}
