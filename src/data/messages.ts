// All WhatsApp texts. Edit them here.
import { formatPrice } from '@/lib/format'
import { siteName } from './site'

export const chat = {
  welcome: [`Assalam o Alaikum! 👋 Welcome to ${siteName}.`, 'How can we help you? Choose a question or type your message.'],
  quickReplies: ['I want to order a wallet.', 'What are the delivery charges?', 'Please share more photos.', 'Do you have other colors?'],
  greeting: 'Assalam o Alaikum!',
}

export type OrderLine = { name: string; color: string; qty: number; price: number }
export type Customer = { name: string; phone: string; address: string; city: string; province: string; note: string }

/** The order, written as if the customer typed it. */
export function orderMessage(lines: OrderLine[], customer: Customer, delivery: number | null) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0)

  return [
    'Assalam o Alaikum! 👋',
    `I want to order from ${siteName}.`,
    '',
    '*My order*',
    ...lines.flatMap((l, i) => [
      `${i + 1}) ${l.name}${l.color ? ` - ${l.color}` : ''}`,
      `    ${l.qty} x ${formatPrice(l.price)} = ${formatPrice(l.price * l.qty)}`,
    ]),
    '',
    `Subtotal: ${formatPrice(subtotal)}`,
    `Delivery: ${delivery === null ? 'please tell me' : delivery === 0 ? 'Free' : formatPrice(delivery)}`,
    `*Total: ${formatPrice(subtotal + (delivery ?? 0))}${delivery === null ? ' + delivery' : ''}*`,
    '',
    '*My details*',
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}, ${customer.city}, ${customer.province}`,
    ...(customer.note ? [`Note: ${customer.note}`] : []),
    '',
    'Please confirm my order. Shukriya!',
  ].join('\n')
}
