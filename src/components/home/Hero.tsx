import { ArrowRightIcon } from '@phosphor-icons/react'
import ButtonLink from '@/components/common/ButtonLink'
import Container from '@/components/common/Container'
import Photo from '@/components/common/Photo'
import Slider from '@/components/common/Slider'
import { slides as defaultSlides } from '@/data/slides'
import { DEFAULT_SLIDE_SECONDS, heroSlides } from '@/lib/hero'
import { useCatalog } from '@/store/catalog'

export default function Hero() {
  const settings = useCatalog((s) => s.settings)
  const added = heroSlides(settings).filter((s) => s.image) // a slide without a photo waits until it has one
  const slides = added.length ? added : defaultSlides
  const seconds = settings.slideSeconds ?? DEFAULT_SLIDE_SECONDS

  return (
    <Slider label="Featured collections" loop autoPlay={seconds > 0} seconds={seconds} dots className="mt-3 bg-foreground pb-4 text-white">
      {slides.map((slide, i) => (
        <div key={i} className="relative flex h-full flex-col bg-[radial-gradient(40rem_30rem_at_75%_40%,color-mix(in_srgb,var(--brown)_45%,transparent),transparent)] lg:min-h-[38rem] lg:justify-center">
          {/* The left edge fades out on desktop */}
          <Photo
            src={slide.image}
            // only the first photo is needed at once; the others load when the slider gets near them
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            decoding="async"
            className="aspect-3/2 w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[68%] lg:mask-[linear-gradient(to_right,transparent,black_45%)]"
          />
          <Container className="relative py-10">
            <div className="flex max-w-xl flex-col items-start gap-5">
              <p className="eyebrow flex items-center gap-3 text-gold">
                <span className="h-px w-10 bg-gold" /> {slide.eyebrow}
              </p>
              <h2 className="text-[1.75rem] font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                {slide.title} <span className="block text-gold">{slide.accent}</span>
              </h2>
              <p className="text-lg opacity-75">{slide.text}</p>
              <ButtonLink to={slide.to} className="rounded-full">
                Shop Now <ArrowRightIcon />
              </ButtonLink>
            </div>
          </Container>
        </div>
      ))}
    </Slider>
  )
}
