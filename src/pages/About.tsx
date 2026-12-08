import { ChatCircleDotsIcon, HandshakeIcon, LockKeyIcon, WalletIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import ButtonLink from '@/components/common/ButtonLink'
import PageTitle from '@/components/common/PageTitle'
import Photo from '@/components/common/Photo'
import Section from '@/components/common/Section'
import WalletArt from '@/components/common/WalletArt'
import { photos } from '@/data/photos'
import { siteName } from '@/data/site'
import { useCatalog } from '@/store/catalog'

const values = [
  { icon: WalletIcon, title: 'Useful design', text: 'A wallet should hold what you need and still sit comfortably in your pocket.' },
  { icon: HandshakeIcon, title: 'Honest service', text: 'Clear prices, clear policies, and an exchange if something is not right.' },
  { icon: ChatCircleDotsIcon, title: 'Real conversation', text: 'You order on WhatsApp, so you can ask anything before you buy.' },
]

const care = [
  { title: 'Keep it dry', text: 'If it gets wet, wipe it and let it dry naturally, away from direct heat.' },
  { title: 'Clean gently', text: 'Use a soft dry cloth. Avoid harsh chemicals and alcohol.' },
  { title: 'Do not overfill', text: 'Too many cards stretch the slots and the stitching.' },
  { title: 'Condition it', text: 'A little leather conditioner now and then keeps it soft.' },
]

const steps = ['Choose a wallet and add it to your cart.', 'Enter your name and delivery address.', 'Send the ready message on WhatsApp.', 'We confirm your order and deliver it.']

export default function About() {
  const photo = useCatalog((s) => s.settings.aboutImage) || photos.about

  return (
    <>
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="eyebrow text-primary">Our story</p>
          <PageTitle title="About Us" />
          <p className="text-lg">
            {siteName} is about one everyday item done properly: the leather wallet. It travels with you
            everywhere, so it should look good, feel good and be easy to use.
          </p>
          <p className="text-muted-foreground">
            Our collection covers slim card holders, classic bifolds, long wallets and travel organisers,
            for men and women. Whether it is for yourself or a gift, we help you pick the right one.
          </p>
          <ButtonLink to="/shop">Shop wallets</ButtonLink>
        </div>
        <Photo
          src={photo}
          alt="Leather wallet on a wooden desk"
          className="w-full rounded-lg shadow-2xl"
          fallback={<div className="aspect-3/2 rounded-lg bg-muted p-10"><WalletArt /></div>}
        />
      </div>

      <Section eyebrow="What matters to us" title="Our Values">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass rounded-lg p-7">
              <Icon size={34} className="text-primary" />
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Simple" title="How It Works">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step} className="glass rounded-lg p-6">
              <span className="text-3xl font-extrabold text-primary">0{i + 1}</span>
              <p className="mt-2">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Make it last" title="Leather Care">
        <div className="grid gap-5 sm:grid-cols-2">
          {care.map((tip) => (
            <div key={tip.title} className="glass rounded-lg p-6">
              <h3 className="text-lg font-bold">{tip.title}</h3>
              <p className="mt-1 text-muted-foreground">{tip.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <p className="border-t pt-6 text-center text-sm text-muted-foreground">
        <Link to="/admin/login" className="inline-flex items-center gap-2 underline underline-offset-4">
          <LockKeyIcon size={16} /> Login here
        </Link>
      </p>
    </>
  )
}
