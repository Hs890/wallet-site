import { PaperPlaneRightIcon, WhatsappLogoIcon, XIcon } from '@phosphor-icons/react'
import { useState, type SubmitEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { chat } from '@/data/messages'
import { siteName } from '@/data/site'
import { openWhatsApp } from '@/lib/whatsapp'
import { useCatalog } from '@/store/catalog'

/** Floating button with a small welcome chat. The real conversation happens on WhatsApp. */
export default function WhatsAppChat() {
  const number = useCatalog((s) => s.settings.whatsapp)
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  if (!number) return null

  const send = (e: SubmitEvent) => {
    e.preventDefault()
    openWhatsApp(number, message.trim() || chat.greeting)
    setOpen(false)
    setMessage('')
  }

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div
          role="dialog"
          aria-label="Chat with us"
          className="flex max-h-[75dvh] w-[calc(100vw-2rem)] max-w-sm animate-in flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl fade-in slide-in-from-bottom-4"
        >
          <div className="flex items-center gap-3 bg-foreground p-4 text-background">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsappLogoIcon size={26} weight="fill" />
            </span>
            <div className="flex-1">
              <p className="font-bold">{siteName}</p>
              <p className="text-xs opacity-70">We reply on WhatsApp</p>
            </div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="hover-brand grid size-9 place-items-center rounded-full">
              <XIcon size={20} />
            </button>
          </div>

          <div className="space-y-2 overflow-y-auto p-4">
            {chat.welcome.map((text) => (
              <p key={text} className="w-fit max-w-[85%] rounded-2xl rounded-tl-none border bg-card px-4 py-2 text-sm shadow-sm">
                {text}
              </p>
            ))}
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              {chat.quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => setMessage(reply)}
                  className="rounded-2xl border border-primary px-3 py-1.5 text-xs hover-brand font-semibold text-primary"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={send} className="space-y-2 border-t p-3">
            <Textarea aria-label="Your message" placeholder="Type your message…" value={message} onChange={(e) => setMessage(e.target.value)} className="border-input bg-card" />
            <Button type="submit" size="xl" className="w-full">
              Continue to WhatsApp <PaperPlaneRightIcon />
            </Button>
          </form>
        </div>
      )}

      {/* WhatsApp's own green, so people recognise the button */}
      <button
        type="button"
        aria-label="Chat on WhatsApp"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="grid size-12 place-items-center sm:size-14 rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        {open ? <XIcon size={28} weight="bold" /> : <WhatsappLogoIcon size={32} weight="fill" />}
      </button>
    </div>
  )
}
