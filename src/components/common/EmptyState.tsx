import type { ReactNode } from 'react'

export default function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed p-12 text-center">
      <p className="text-lg font-semibold">{title}</p>
      {children}
    </div>
  )
}
