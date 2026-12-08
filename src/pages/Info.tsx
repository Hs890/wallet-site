import { PlusIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import type { InfoPage } from '@/data/content'
import { infoLinks } from '@/data/site'
import { useTitle } from '@/lib/useTitle'
import { openWhatsApp } from '@/lib/whatsapp'
import { useCatalog } from '@/store/catalog'

/** FAQ and all policy pages: menu on the side, text as a clean list. */
export default function Info({ page }: { page: InfoPage }) {
  useTitle(page.title)
  const whatsapp = useCatalog((s) => s.settings.whatsapp)
  const isFaq = page.title.startsWith('Frequently')

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[14rem_1fr] lg:gap-16">
      <nav
        className="flex min-w-0 flex-wrap border-b lg:sticky lg:top-28 lg:flex-col lg:border-b-0 lg:border-l"
        aria-label="Policies"
      >
        {infoLinks.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `eyebrow -mb-px shrink-0 border-b-2 px-3 py-2 transition lg:px-4 lg:py-3 lg:-ml-px lg:mb-0 lg:border-b-0 lg:border-l-2 ${isActive ? 'border-primary text-primary' : 'border-transparent text-foreground hover:text-primary'}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <article key={page.title} className="min-w-0 max-w-3xl animate-in fade-in duration-500">
        <h1 className="heading">{page.title}</h1>
        <p className="mt-3 text-lg">{page.intro}</p>
        <div className="mt-6 h-1 w-20 bg-primary" />

        <div className="mt-6 divide-y-2 border-y-2">
          {page.sections.map((s, i) =>
            isFaq ? (
              <details key={s.heading} open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between eyebrow gap-4 py-5">
                  {s.heading}
                  <PlusIcon size={20} weight="bold" className="shrink-0 text-primary transition group-open:rotate-45" />
                </summary>
                <p className="pb-6">{s.text}</p>
              </details>
            ) : (
              <section key={s.heading} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h2 className="eyebrow leading-6">{s.heading}</h2>
                <p>{s.text}</p>
              </section>
            ),
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">Still have a question?</p>
          <Button size="xl" disabled={!whatsapp} onClick={() => openWhatsApp(whatsapp, `Hello, I have a question about your ${page.title}.`)}>
            <WhatsappLogoIcon /> WhatsApp us
          </Button>
        </div>
      </article>
    </div>
  )
}
