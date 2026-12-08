// Customer reviews. Only add real ones. `sample: true` shows a "Sample review" label;
// an empty city is simply not shown.
export type Review = {
  name: string
  city: string
  rating: number
  text: string
  sample: boolean
}

export const reviews: Review[] = [
  { name: 'Subhan', city: '', rating: 5, text: 'Good quality and neat finishing. Happy with my wallet.', sample: false },
  { name: 'Saad', city: '', rating: 5, text: 'Easy to order and the service was friendly.', sample: false },
  { name: 'Umer', city: '', rating: 5, text: 'Simple, smart design. Great for daily use.', sample: false },
]
