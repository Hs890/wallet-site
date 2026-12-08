// Sample catalog for demo mode. Real products are added from /admin.
import { noRates } from '../lib/shipping'
import type { Category, Product, Settings } from '../types'

export const sampleCategories: Category[] = [
  { slug: 'men', name: "Men's Wallets", image: '/images/men.jpeg' },
  { slug: 'women', name: "Women's Wallets", image: '/images/women.jpg' },
  { slug: 'bifold', name: 'Bifold', image: '/images/bifold.jpg' },
  { slug: 'slim', name: 'Slim', image: '/images/slim.jpeg' },
  { slug: 'travel', name: 'Travel', image: '/images/men4.jpeg' },
]

export const sampleSpecs = [
  'Material: Genuine leather',
  'Size: 11.5 x 9.5 cm',
  'Card slots: 6',
  'Cash compartments: 2',
  'Care: Wipe with a soft dry cloth',
].join('\n')

export const sampleDescription =
  'A neat everyday wallet with space for cards and cash.'

const sample = (
  n: number,
  name: string,
  category: string,
  price: number,
  color: string,
  photos: string[],
  extra: Partial<Product> = {},
): Product => ({
  id: `sample-${n}`,
  slug: name.toLowerCase().replaceAll(' ', '-'),
  name,
  category,
  price,
  salePrice: null,
  description: sampleDescription,
  specs: sampleSpecs,
  shipping: noRates,
  colors: [color],
  images: photos.map((file) => `/images/${file}`),
  inStock: true,
  featured: false,
  bestSeller: false,
  published: true,
  createdAt: `2026-12-0${n}`,
  ...extra,
})

export const sampleProducts: Product[] = [
  sample(1, 'Classic Bifold', 'bifold', 2999, 'Black', ['men2.jpg', 'bifold.jpg'], { bestSeller: true, featured: true }),
  sample(2, 'Slim Card Wallet', 'slim', 2499, 'Black', ['men1.jpeg'], { salePrice: 1999, bestSeller: true }),
  sample(3, 'Executive Wallet', 'men', 3499, 'Black', ['men.jpeg', 'hero2.jpeg'], { bestSeller: true }),
  sample(4, 'Travel Organizer', 'travel', 4999, 'Beige', ['women4.jpeg'], { featured: true }),
  sample(5, 'Ladies Long Wallet', 'women', 3999, 'Red', ['women.jpg', 'women3.jpg', 'women5.jpg'], { bestSeller: true }),
  sample(6, 'Minimal Sleeve', 'slim', 1799, 'Cognac', ['slim2.jpg', 'slim.jpeg']),
  sample(7, 'Snap Button Wallet', 'men', 3299, 'Brown', ['men3.jpg'], { inStock: false }),
  sample(8, 'Vintage Bifold', 'men', 2799, 'Vintage Tan', ['wooden.jpeg', 'men4.jpeg']),
]

export const defaultSettings: Settings = {
  whatsapp: '',
  shopCity: '',
  shopProvince: '',
  shipping: noRates,
  phone: '',
  email: '',
  address: '',
  heroImage: '',
}
