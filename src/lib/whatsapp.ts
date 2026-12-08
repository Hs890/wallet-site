/** "0300 1234567" -> "923001234567" (wa.me needs the country code). */
export const cleanNumber = (value: string) => value.replace(/\D/g, '').replace(/^00/, '').replace(/^0/, '92')

export const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${cleanNumber(number)}?text=${encodeURIComponent(message)}`

export const openWhatsApp = (number: string, message: string) =>
  window.open(whatsappLink(number, message), '_blank', 'noopener')
