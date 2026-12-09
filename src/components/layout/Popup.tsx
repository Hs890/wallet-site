import { XIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import ButtonLink from '@/components/common/ButtonLink'
import Modal from '@/components/common/Modal'
import Photo from '@/components/common/Photo'
import { useCatalog } from '@/store/catalog'

// Lives as long as the page does: shown on every open or refresh, but not again while moving between pages.
let closed = false

/** The message the admin switches on in Settings. Shown a moment after the website opens. */
export default function Popup() {
  const popup = useCatalog((s) => s.settings.popup)
  const ready = useCatalog((s) => s.ready)
  const [open, setOpen] = useState(false)
  const shown = Boolean(popup?.on && (popup.title || popup.text))

  useEffect(() => {
    if (!ready || !shown || closed) return
    const timer = setTimeout(() => setOpen(true), 1200)
    return () => clearTimeout(timer)
  }, [ready, shown])

  const close = () => {
    closed = true
    setOpen(false)
  }

  if (!shown || !popup) return null
  const lines = popup.text.split('\n').map((line) => line.trim()).filter(Boolean)

  return (
    <Modal open={open} onClose={close} label={popup.title || 'Announcement'} className="m-auto w-[calc(100%-2rem)] max-w-sm">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-card text-center shadow-2xl animate-in fade-in zoom-in-95">
        <button type="button" aria-label="Close" onClick={close} className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-card/90 shadow-md hover:bg-card">
          <XIcon size={18} />
        </button>

        {popup.image ? (
          <Photo src={popup.image} className="aspect-3/2 w-full object-cover" fallback={null} />
        ) : (
          <div className="grid h-28 place-items-center bg-foreground bg-[radial-gradient(18rem_10rem_at_50%_0%,color-mix(in_srgb,var(--brown)_60%,transparent),transparent)]">
            <img src="/logo-mark-light.png" alt="" className="h-16 w-auto" />
          </div>
        )}

        <div className="px-6 pb-6 pt-5">
          {popup.title && <h2 className="heading">{popup.title}</h2>}
          {lines.length > 0 && (
            <div className="mt-3 space-y-1 break-words text-muted-foreground">
              {lines.map((line, i) => <p key={i}>{line}</p>)}
            </div>
          )}
          <div className="mt-6">
            {popup.button && (
              <div onClick={close}>
                <ButtonLink to="/shop" className="w-full">{popup.button}</ButtonLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
