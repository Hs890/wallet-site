import { ArrowUUpLeftIcon, CheckCircleIcon, ShieldCheckIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import Container from '@/components/common/Container'
import Photo from '@/components/common/Photo'
import WalletArt from '@/components/common/WalletArt'
import { Button } from '@/components/ui/button'
import { photos } from '@/data/photos'
import { openWhatsApp } from '@/lib/whatsapp'
import { useCatalog } from '@/store/catalog'

// The phone, email and address are already in the footer, so this card only has the WhatsApp button.
const promises = [
  { icon: CheckCircleIcon, text: 'Every order is confirmed with you on WhatsApp' },
  { icon: ArrowUUpLeftIcon, text: '7 day exchange on unused, undamaged items' },
  { icon: ShieldCheckIcon, text: 'Damaged on arrival? Tell us within 48 hours' },
]

export default function ContactCard() {
  const { whatsapp, contactImage } = useCatalog((s) => s.settings)

  return (
    <div className="bg-muted">
      <Container className="py-14 md:py-20">
        <div className="grid overflow-hidden rounded-[1.75rem] bg-foreground bg-[radial-gradient(34rem_26rem_at_100%_0%,color-mix(in_srgb,var(--brown)_50%,transparent),transparent)] text-background shadow-2xl lg:grid-cols-2">
          <Photo
            src={contactImage || photos.contact}
            loading="lazy"
            className="h-full max-h-80 w-full object-cover lg:max-h-none"
            fallback={<div className="max-h-80 bg-muted p-10"><WalletArt /></div>}
          />

          <div className="space-y-6 p-6 md:p-10 lg:self-center">
            <div>
              <p className="eyebrow text-gold">Get in touch</p>
              <h2 className="heading mt-2">Need help choosing?</h2>
              <p className="mt-2 opacity-75">Send us a message and we will help you pick the right wallet.</p>
            </div>

            <ul className="space-y-3 text-sm">
              {promises.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon size={22} className="shrink-0 text-gold" /> {text}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Button size="xl" className="rounded-full bg-background text-foreground" disabled={!whatsapp} onClick={() => openWhatsApp(whatsapp, 'Hello, I need help choosing a wallet.')}>
                <WhatsappLogoIcon /> Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
