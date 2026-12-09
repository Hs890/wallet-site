import { XIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import Modal from '@/components/common/Modal'
import ProductImage from '@/components/common/ProductImage'
import Slider from '@/components/common/Slider'

/** Swipe through photos; tap a photo to see it full screen. */
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [full, setFull] = useState('')

  if (!images.length) return <ProductImage alt={name} className="rounded-3xl" />

  return (
    <div className="min-w-0">
      <Slider label={`${name} photos`} loop thumbnails={images} sideThumbnails>
        {images.map((src) => (
          <button key={src} type="button" className="block w-full cursor-zoom-in" onClick={() => setFull(src)}>
            <ProductImage src={src} alt={name} className="rounded-3xl" />
          </button>
        ))}
      </Slider>
      <p className="mt-2 text-center text-sm text-muted-foreground">Tap photo to view full screen</p>

      <Modal open={Boolean(full)} onClose={() => setFull('')} label={name} className="m-auto max-w-[95vw]">
        <img src={full} alt={name} className="max-h-[88dvh] rounded-xl" />
        <button type="button" aria-label="Close" onClick={() => setFull('')} className="glass hover-brand absolute right-2 top-2 grid size-10 place-items-center rounded-full">
          <XIcon size={20} />
        </button>
      </Modal>
    </div>
  )
}
