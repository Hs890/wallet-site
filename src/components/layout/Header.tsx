import { CaretDownIcon, HandbagIcon, ListIcon, XIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { headerLinks } from '@/data/site'
import { useCartDetails } from '@/hooks'
import { useCart } from '@/store/cart'
import { useCatalog } from '@/store/catalog'
import Dropdown from './Dropdown'
import Logo from './Logo'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `eyebrow hover-brand rounded-full px-4 py-2.5 ${isActive ? 'bg-foreground text-background shadow-md' : ''}`

export default function Header() {
  const [open, setOpen] = useState(false)
  const [showCategories, setShowCategories] = useState(false)
  const categories = useCatalog((s) => s.categories)
  const openCart = useCart((s) => s.open)
  const { count } = useCartDetails()
  const close = () => setOpen(false)

  const categoryLinks = categories.map((c) => ({ to: `/category/${c.slug}`, label: c.name }))
  const [home, shop, ...rest] = headerLinks
  const navLink = (l: (typeof headerLinks)[number]) => (
    <NavLink key={l.to} to={l.to} onClick={close} className={linkClass}>
      {l.label}
    </NavLink>
  )

  return (
    <header className="sticky top-0 z-20 px-3 pt-3 md:px-6">
      <div className="glass-nav mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full px-2.5">
        <Logo badge onClick={close} />

        <nav className="hidden items-center gap-1 lg:flex">
          {navLink(home)}
          {navLink(shop)}
          <Dropdown label="Categories" links={categoryLinks} />
          {rest.map(navLink)}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={`Cart, ${count} items`}
            className="flex h-11 min-w-11 items-center justify-center gap-2 hover-brand rounded-full bg-foreground px-3 text-background shadow-md sm:px-5"
            onClick={() => { close(); openCart() }}
          >
            <span className="relative">
              <HandbagIcon size={22} />
              {count > 0 && (
                // key restarts the little animation every time the number changes
                <span
                  key={count}
                  className="absolute -right-2 -top-2 grid h-5 min-w-5 animate-in zoom-in-50 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground ring-2 ring-foreground"
                >
                  {count}
                </span>
              )}
            </span>
            <span className="eyebrow hidden sm:inline">Cart</span>
          </button>
          <button type="button" className="hover-brand grid size-11 place-items-center rounded-full bg-card shadow-md lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <XIcon size={22} /> : <ListIcon size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="glass-nav mx-auto mt-2 flex max-h-[75vh] max-w-7xl animate-in flex-col gap-1 overflow-y-auto rounded-[1.75rem] bg-card/95 p-3 fade-in slide-in-from-top-2 lg:hidden">
          {navLink(home)}
          {navLink(shop)}
          <button type="button" aria-expanded={showCategories} onClick={() => setShowCategories(!showCategories)} className="eyebrow hover-brand flex items-center justify-between rounded-full px-4 py-2.5 text-primary">
            Categories
            <CaretDownIcon size={14} className={showCategories ? 'rotate-180 transition' : 'transition'} />
          </button>
          {showCategories && <div className="ml-4 flex flex-col gap-1 border-l pl-2">{categoryLinks.map(navLink)}</div>}
          {rest.map(navLink)}
        </nav>
      )}
    </header>
  )
}
