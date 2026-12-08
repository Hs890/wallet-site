import { EnvelopeIcon, MapPinIcon, PhoneIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import ButtonLink from '@/components/common/ButtonLink'
import Container from '@/components/common/Container'
import Photo from '@/components/common/Photo'
import WalletArt from '@/components/common/WalletArt'
import { photos } from '@/data/photos'
import { useCatalog } from '@/store/catalog'

export default function ContactCard() {
  const { whatsapp, phone, email, address, contactImage } = useCatalog((s) => s.settings)
  const details = [
    { icon: WhatsappLogoIcon, label: 'WhatsApp', value: whatsapp },
    { icon: PhoneIcon, label: 'Phone', value: phone },
    { icon: EnvelopeIcon, label: 'Email', value: email },
    { icon: MapPinIcon, label: 'Address', value: address },
  ]

  return (
    <div className="bg-muted">
    <Container className="py-14 md:py-20">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-foreground bg-[radial-gradient(34rem_26rem_at_100%_0%,color-mix(in_srgb,var(--brown)_50%,transparent),transparent)] text-background shadow-2xl lg:grid-cols-2">
        <Photo
          src={contactImage || photos.contact}
          loading="lazy"
          className="h-full max-h-96 w-full object-cover lg:max-h-none"
          fallback={<div className="max-h-96 bg-muted p-10"><WalletArt /></div>}
        />
        <div className="space-y-6 p-7 md:p-12">
          <p className="eyebrow text-gold">Get in touch</p>
          <h2 className="heading">Need help choosing?</h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-3">
                <Icon size={26} className="shrink-0 text-gold" />
                <div className="min-w-0">
                  <p className="font-bold">{label}</p>
                  <p className="break-words text-sm opacity-85">{value || 'Coming soon'}</p>
                </div>
              </li>
            ))}
          </ul>
          <ButtonLink to="/contact" className="rounded-full">Contact us</ButtonLink>
        </div>
      </div>
    </Container>
    </div>
  )
}
