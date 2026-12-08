import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** White box with a title, used for every section of the admin panel. */
export default function AdminCard({ title, hint, className, children }: { title?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <section className={cn('space-y-4 rounded-lg border bg-card p-5', className)}>
      {title && (
        <div>
          <h2 className="eyebrow">{title}</h2>
          {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
        </div>
      )}
      {children}
    </section>
  )
}
