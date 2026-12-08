import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

type Props = { value: number; onChange: (n: number) => void; max?: number }

export default function QuantityPicker({ value, onChange, max = 99 }: Props) {
  return (
    <div className="inline-flex items-center gap-1 rounded-md border p-1">
      <Button variant="ghost" size="icon" aria-label="Less" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <MinusIcon />
      </Button>
      <span className="w-8 text-center font-bold">{value}</span>
      <Button variant="ghost" size="icon" aria-label="More" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <PlusIcon />
      </Button>
    </div>
  )
}
