import { swatch } from '@/lib/colors'

/** Small circle showing a wallet color. */
export default function ColorDot({ name }: { name: string }) {
  return <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-white/70 shadow ring-1 ring-black/15" style={{ background: swatch(name) }} />
}
