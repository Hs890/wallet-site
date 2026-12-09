import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { Children, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  label: string
  slideClassName?: string // width of one slide
  loop?: boolean // endless in both directions (full width slides only)
  autoPlay?: boolean
  seconds?: number // time on each slide when playing by itself
  dots?: boolean
  thumbnails?: string[]
  sideThumbnails?: boolean // computers: thumbnails in a column on the left
  className?: string
}

const arrow = 'glass hover-brand absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full text-foreground sm:grid'

/** Swipe with a finger (native scrolling), or tap the arrows, dots or thumbnails. */
export default function Slider({ children, label, slideClassName = 'w-full', loop, autoPlay, seconds = 4.5, dots, thumbnails, sideThumbnails, className }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [position, setPosition] = useState(0) // which element of the track is in view
  const [touching, setTouching] = useState(false)

  const slides = Children.toArray(children)
  const count = slides.length
  // For looping, a copy of the last slide goes first and a copy of the first goes last.
  const offset = loop && count > 1 ? 1 : 0
  const items = offset ? [slides[count - 1], ...slides, slides[0]] : slides
  const active = (position - offset + count) % count

  const scrollTo = (index: number, behavior: ScrollBehavior = 'smooth') => {
    const el = track.current
    const slide = el?.children[index] as HTMLElement | undefined
    if (el && slide) el.scrollTo({ left: slide.offsetLeft, behavior })
  }
  const goTo = (slide: number) => scrollTo(slide + offset)

  const move = (direction: 1 | -1) => {
    const el = track.current!
    if (!offset) {
      // without loop, jump to the other end
      if (direction === 1 && el.scrollLeft >= el.scrollWidth - el.clientWidth - 5) return scrollTo(0)
      if (direction === -1 && el.scrollLeft <= 5) return scrollTo(count - 1)
    }
    scrollTo(position + direction)
  }

  const onScroll = () => {
    const el = track.current!
    const distances = [...el.children].map((c) => Math.abs((c as HTMLElement).offsetLeft - el.scrollLeft))
    const nearest = distances.indexOf(Math.min(...distances))
    setPosition(nearest)

    // When scrolling stops on a copy, jump to the real slide. They look the same.
    clearTimeout(settle.current)
    if (offset) {
      settle.current = setTimeout(() => {
        if (nearest === 0) scrollTo(count, 'instant')
        if (nearest === count + 1) scrollTo(1, 'instant')
      }, 120)
    }
  }

  // Start on the first real slide, and stay aligned when the window is resized.
  useLayoutEffect(() => {
    scrollTo(offset, 'instant')
    const realign = () => scrollTo(offset, 'instant')
    window.addEventListener('resize', realign)
    return () => window.removeEventListener('resize', realign)
  }, [offset])

  useEffect(() => {
    if (!autoPlay || touching || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => move(1), seconds * 1000)
    return () => clearTimeout(timer)
  })

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={cn(className, sideThumbnails && 'lg:flex lg:flex-row-reverse lg:gap-3')}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
    >
      <div className="relative min-w-0 lg:flex-1">
        <div ref={track} onScroll={onScroll} className="no-scrollbar relative flex snap-x snap-mandatory overflow-x-auto">
          {items.map((slide, i) => (
            // copies are hidden from keyboard and screen readers
            <div key={i} inert={offset > 0 && (i === 0 || i === count + 1)} className={cn('shrink-0 snap-start', slideClassName)}>
              {slide}
            </div>
          ))}
        </div>
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous" className={cn(arrow, 'left-3')} onClick={() => move(-1)}>
              <CaretLeftIcon size={20} />
            </button>
            <button type="button" aria-label="Next" className={cn(arrow, 'right-3')} onClick={() => move(1)}>
              <CaretRightIcon size={20} />
            </button>
          </>
        )}
      </div>

      {dots && count > 1 && (
        <div className="flex justify-center gap-1 pt-3">
          {slides.map((_, i) => (
            <button key={i} type="button" aria-label={`Slide ${i + 1}`} onClick={() => goTo(i)} className="p-2">
              <span className={cn('block h-1.5 rounded-full bg-primary transition-all', i === active ? 'w-8' : 'w-1.5 opacity-40')} />
            </button>
          ))}
        </div>
      )}

      {thumbnails && count > 1 && (
        <div className={cn('no-scrollbar flex gap-3 overflow-x-auto p-1 pt-3', sideThumbnails && 'lg:max-h-[26rem] lg:w-24 lg:shrink-0 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:p-0 lg:pt-0')}>
          {thumbnails.map((src, i) => (
            <button key={src} type="button" aria-label={`Photo ${i + 1}`} onClick={() => goTo(i)} className="shrink-0">
              <img src={src} alt="" className={cn('h-16 w-24 rounded-md object-cover', sideThumbnails && 'lg:h-24 lg:w-24', i === active ? 'ring-2 ring-primary' : 'opacity-70')} />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
