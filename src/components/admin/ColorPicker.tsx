import { useState } from 'react'
import ColorDot from '@/components/common/ColorDot'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { palette } from '@/lib/colors'

/** Tick the colors this wallet is available in, or type another one. */
export default function ColorPicker({ value, onChange }: { value: string[]; onChange: (colors: string[]) => void }) {
  const [custom, setCustom] = useState('')
  const options = [...new Set([...Object.keys(palette), ...value])]
  const toggle = (color: string) => onChange(value.includes(color) ? value.filter((c) => c !== color) : [...value, color])

  const addCustom = () => {
    const color = custom.trim()
    if (color && !value.includes(color)) onChange([...value, color])
    setCustom('')
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Available colors</p>
      <div className="flex flex-wrap gap-2">
        {options.map((color) => (
          <Button key={color} type="button" variant={value.includes(color) ? 'default' : 'outline'} aria-pressed={value.includes(color)} onClick={() => toggle(color)}>
            <ColorDot name={color} /> {color}
          </Button>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          aria-label="Other color"
          placeholder="Other color name"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault() // do not save the whole product
            addCustom()
          }}
          className="max-w-xs border-input bg-background"
        />
        <Button type="button" variant="outline" onClick={addCustom}>Add</Button>
      </div>
    </div>
  )
}
