import { cn } from '@/lib/utils'
import Photo from './Photo'
import WalletArt from './WalletArt'

// 3:2 matches most photos, so they are not zoomed or cut much.
export default function ProductImage({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  return (
    <div className={cn('aspect-3/2 overflow-hidden rounded-lg bg-white', className)}>
      <Photo src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" fallback={<WalletArt className="p-[6%]" />} />
    </div>
  )
}
