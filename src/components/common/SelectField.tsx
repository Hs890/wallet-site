import type { ComponentProps } from 'react'
import { Label } from '@/components/ui/label'
import LabelText from './LabelText'

type Props = ComponentProps<'select'> & { label: string; options: string[]; placeholder: string }

export default function SelectField({ label, options, placeholder, ...props }: Props) {
  return (
    <Label className="flex-col items-stretch">
      <LabelText label={label} required={props.required} />
      <select {...props} className="h-10 rounded-md border border-input bg-background px-3 font-normal">
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Label>
  )
}
