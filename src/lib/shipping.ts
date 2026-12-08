import type { Product, Settings, ShippingRates } from '@/types'

export const provinces = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Islamabad Capital Territory',
  'Gilgit-Baltistan',
  'Azad Jammu & Kashmir',
]

export type Zone = keyof ShippingRates

export const zones: { key: Zone; label: string }[] = [
  { key: 'city', label: 'Same city' },
  { key: 'province', label: 'Same province' },
  { key: 'country', label: 'Rest of Pakistan' },
]

export const noRates: ShippingRates = { city: null, province: null, country: null }

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** Which zone is the customer in? null until we know both addresses. */
export function getZone(settings: Settings, province: string, city: string): Zone | null {
  if (!settings.shopCity || !settings.shopProvince || !province || !city.trim()) return null
  if (!same(province, settings.shopProvince)) return 'country'
  return same(city, settings.shopCity) ? 'city' : 'province'
}

/** The product's own rate, otherwise the default rate from settings. */
export const rateFor = (product: Product, settings: Settings, zone: Zone) =>
  product.shipping[zone] ?? settings.shipping[zone]

/**
 * One parcel, so the highest rate among the products is charged (once).
 * null = it will be confirmed on WhatsApp.
 */
export function deliveryCharge(products: Product[], settings: Settings, zone: Zone | null) {
  if (!zone || !products.length) return null
  const rates = products.map((p) => rateFor(p, settings, zone))
  return rates.includes(null) ? null : Math.max(...(rates as number[]))
}
