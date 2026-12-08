import { useTitle } from '@/lib/useTitle'

export default function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  useTitle(title)
  return (
    <div className="mb-8">
      <h1 className="heading">{title}</h1>
      {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
    </div>
  )
}
