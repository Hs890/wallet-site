import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = { title: string; eyebrow?: string; to?: string; dark?: boolean; compact?: boolean; children: ReactNode }

export default function Section({ title, eyebrow, to, dark, compact, children }: Props) {
  return (
    <section className={compact ? 'py-10 md:py-12' : 'py-14 md:py-20'}>
      <div className={compact ? 'mb-6 text-center' : 'mb-10 text-center'}>
        {eyebrow && <p className={`eyebrow mb-2 ${dark ? 'text-gold' : 'text-primary'}`}>{eyebrow}</p>}
        <h2 className="heading">{title}</h2>
        <span className="mx-auto mt-3 block h-px w-16 bg-primary" />
      </div>
      {children}
      {to && (
        <p className="mt-7 text-center">
          <Link to={to} className="eyebrow border-b border-primary pb-1">View all</Link>
        </p>
      )}
    </section>
  )
}
