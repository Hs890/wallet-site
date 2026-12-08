import { cn } from '@/lib/utils'

/** Drawing shown until a real photo is uploaded. */
export default function WalletArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={cn('h-full w-full', className)} aria-hidden="true">
      <ellipse cx="100" cy="138" rx="78" ry="7" fill="var(--brown)" opacity="0.35" />
      <rect x="28" y="30" width="144" height="104" rx="12" fill="var(--ink)" />
      <rect x="35" y="37" width="130" height="90" rx="8" fill="none" stroke="var(--brown)" strokeWidth="1.5" strokeDasharray="4 3" />
      <path d="M118 62h54v40h-54a20 20 0 0 1 0-40Z" fill="var(--brown)" />
      <circle cx="122" cy="82" r="6" fill="var(--cream)" />
    </svg>
  )
}
