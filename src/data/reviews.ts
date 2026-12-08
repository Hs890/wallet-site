// SAMPLE reviews, only to show the design. Replace them with real customer reviews
// before launch, then set `sample: false` (this removes the "Sample review" label).
export type Review = {
  name: string
  city: string
  rating: number
  text: string
  sample: boolean
}

export const reviews: Review[] = [
  { name: 'Customer Name', city: 'Lahore', rating: 5, text: 'The leather feels premium and the stitching is very neat. It fits easily in my pocket.', sample: true },
  { name: 'Customer Name', city: 'Karachi', rating: 5, text: 'Ordering on WhatsApp was quick and simple. The wallet looks just like the photos.', sample: true },
  { name: 'Customer Name', city: 'Gujranwala', rating: 5, text: 'Bought it as a gift and it was loved. Elegant design with enough card slots.', sample: true },
]
