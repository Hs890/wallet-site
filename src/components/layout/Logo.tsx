import { Link } from 'react-router-dom'
import { siteName } from '@/data/site'

type Props = { light?: boolean; badge?: boolean; onClick?: () => void }

/** `light` is for dark backgrounds, `badge` puts the mark in a round chip. */
export default function Logo({ light, badge, onClick }: Props) {
  return (
    <Link to="/" onClick={onClick} aria-label={siteName} className="flex items-center gap-3">
      <span className={badge ? 'grid size-11 shrink-0 place-items-center rounded-full bg-card shadow-md ring-1 ring-primary/25' : 'contents'}>
        <img src={light ? '/logo-mark-light.png' : '/logo-mark.png'} alt="" className={badge ? 'h-6 w-auto' : 'h-10 w-auto'} />
      </span>
      <span className="leading-tight uppercase">
        <span className="block text-[15px] font-extrabold tracking-[0.16em] sm:text-base">Easy Life</span>
        <span className={`block text-[11px] font-semibold tracking-[0.42em] ${light ? 'opacity-80' : 'text-primary'}`}>Leather</span>
      </span>
    </Link>
  )
}
