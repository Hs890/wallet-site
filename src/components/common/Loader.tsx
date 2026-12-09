import { cn } from '@/lib/utils'

/** A small spinner shown while the shop or a page is loading. */
export default function Loader({ className }: { className?: string }) {
  return (
    <div role="status" aria-label="Loading" className={cn('grid min-h-[60vh] place-items-center', className)}>
      <span className="size-10 animate-spin rounded-full border-[3px] border-primary/25 border-t-primary motion-reduce:animate-none" />
    </div>
  )
}
