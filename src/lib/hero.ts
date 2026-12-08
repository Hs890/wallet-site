import { slides as defaultSlides } from '@/data/slides'
import type { Settings, Slide } from '@/types'

export const DEFAULT_SLIDE_SECONDS = 4.5

/** The admin's slides, or the built-in ones until the admin saves their own. */
export function heroSlides({ slides, heroImage }: Settings): Slide[] {
  if (slides?.length) return slides
  // heroImage is the older "replace the first photo" setting
  return heroImage ? defaultSlides.map((s, i) => (i ? s : { ...s, image: heroImage })) : defaultSlides
}
