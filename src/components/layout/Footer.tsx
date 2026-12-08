import { Link } from 'react-router-dom'
import { photoCredit } from '@/data/photos'
import { infoLinks, mainLinks, siteName } from '@/data/site'
import { useCatalog } from '@/store/catalog'
import Logo from './Logo'

function LinkList({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow mb-4 text-gold">{title}</p>
      <ul className="space-y-3 opacity-80">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="hover:underline">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

const year = new Date().getFullYear()

export default function Footer() {
  const { phone, email, address } = useCatalog((s) => s.settings)
  const categories = useCatalog((s) => s.categories)

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-10 px-5 py-12 md:px-8 lg:grid-cols-4">
        <div className="col-span-2 space-y-4 break-words sm:col-span-1">
          <Logo light />
          {[phone, email, address].filter(Boolean).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <LinkList title="Menu" links={mainLinks} />
        <LinkList title="Categories" links={categories.map((c) => ({ to: `/category/${c.slug}`, label: c.name }))} />
        <LinkList title="Help" links={infoLinks} />
      </div>
      {/* extra bottom space so the WhatsApp button never covers the text */}
      <p className="border-t border-background/15 px-5 pb-20 pt-5 text-center text-sm opacity-70 sm:pb-5">
        © {year} {siteName}
        {photoCredit && (
          <>
            {' · '}
            <a href={photoCredit} target="_blank" rel="noreferrer" className="underline">Photos by Vecteezy</a>
          </>
        )}
      </p>
    </footer>
  )
}
