import { EnvelopeIcon, MapPinIcon, PhoneIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import { useState, type SubmitEvent } from 'react'
import { Link } from 'react-router-dom'
import { Field, TextField } from '@/components/common/Field'
import PageTitle from '@/components/common/PageTitle'
import { Button } from '@/components/ui/button'
import { infoLinks } from '@/data/site'
import { openWhatsApp } from '@/lib/whatsapp'
import { useCatalog } from '@/store/catalog'

export default function Contact() {
  const { whatsapp, phone, email, address } = useCatalog((s) => s.settings)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  // Values come from Admin -> Settings
  const details = [
    { icon: WhatsappLogoIcon, label: 'WhatsApp', value: whatsapp },
    { icon: PhoneIcon, label: 'Phone', value: phone },
    { icon: EnvelopeIcon, label: 'Email', value: email },
    { icon: MapPinIcon, label: 'Address', value: address },
  ]

  const submit = (e: SubmitEvent) => {
    e.preventDefault()
    openWhatsApp(whatsapp, `Hello, I am ${name}.\n${message}`)
  }

  return (
    <>
      <PageTitle title="Contact Us" subtitle="Questions about a wallet or an order? Write to us." />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass rounded-2xl p-5">
              <Icon size={28} className="text-primary" />
              <h2 className="mt-3 text-lg font-semibold">{label}</h2>
              <p className="break-words text-muted-foreground">{value || 'Coming soon'}</p>
            </div>
          ))}
          <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm sm:col-span-2">
            {infoLinks.map((l) => (
              <Link key={l.to} to={l.to} className="underline underline-offset-4">{l.label}</Link>
            ))}
          </p>
        </div>

        <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6">
          <h2 className="text-xl font-semibold">Send a message</h2>
          <Field label="Name" required value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label="Message" required value={message} onChange={(e) => setMessage(e.target.value)} />
          <Button type="submit" size="xl" className="w-full" disabled={!whatsapp}>
            <WhatsappLogoIcon /> Send on WhatsApp
          </Button>
          {!whatsapp && <p className="text-sm text-muted-foreground">WhatsApp number is not set up yet.</p>}
        </form>
      </div>
    </>
  )
}
