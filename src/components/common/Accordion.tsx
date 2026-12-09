import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'

/** Rows with a line between them. Each one opens with the + button. */
export default function Accordion({ items }: { items: { title: string; open?: boolean; content: ReactNode }[] }) {
  return (
    <div className="divide-y border-y border-foreground/70">
      {items.map((item) => (
        <details key={item.title} open={item.open} className="group border-foreground/30">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
            {item.title}
            <PlusIcon size={16} className="group-open:hidden" />
            <MinusIcon size={16} className="hidden group-open:block" />
          </summary>
          <div className="pb-5">{item.content}</div>
        </details>
      ))}
    </div>
  )
}
