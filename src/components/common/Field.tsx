import type { ComponentProps } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import LabelText from './LabelText'

const fieldStyle = 'bg-background border-input'

type InputProps = ComponentProps<'input'> & { label: string }

/** Label + input. */
export function Field({ label, ...props }: InputProps) {
  return (
    <Label className="flex-col items-stretch">
      <LabelText label={label} required={props.required} />
      <Input {...props} className={`${fieldStyle} h-10`} />
    </Label>
  )
}

export function TextField({ label, ...props }: ComponentProps<'textarea'> & { label: string }) {
  return (
    <Label className="flex-col items-stretch">
      <LabelText label={label} required={props.required} />
      <Textarea {...props} className={fieldStyle} />
    </Label>
  )
}
