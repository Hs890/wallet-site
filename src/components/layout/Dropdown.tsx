import { CaretDownIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

export default function Dropdown({ label, links }: { label: string; links: { to: string; label: string }[] }) {
  return (
    <div className="group relative">
      <button type="button" className="eyebrow flex items-center gap-1 rounded-full px-4 py-2.5 transition group-hover:bg-(--hover-bg) group-hover:text-(--hover-text)">
        {label} <CaretDownIcon size={14} />
      </button>
      {/* pt-4 keeps the menu open while the mouse moves down to it */}
      <div className="invisible absolute right-0 top-full pt-4 group-focus-within:visible group-hover:visible">
        <div className="w-56 rounded-[1.5rem] border bg-popover p-2 shadow-2xl">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={(e) => e.currentTarget.blur()} className="hover-brand block rounded-full px-4 py-2">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
