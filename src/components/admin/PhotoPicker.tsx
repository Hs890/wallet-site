import ImageInput from '@/components/common/ImageInput'
import { websitePhotos } from '@/data/photos'
import { cn } from '@/lib/utils'

/** One photo: upload a new one, or tap one of the website's own photos. */
export default function PhotoPicker({ label, value, onChange }: { label: string; value: string; onChange: (url: string) => void }) {
  return (
    <div className="space-y-2">
      <ImageInput label={label} value={value ? [value] : []} onChange={([url = '']) => onChange(url)} />
      <details className="text-sm">
        <summary className="cursor-pointer font-bold underline">Choose from website photos</summary>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {websitePhotos.map((url) => (
            <button key={url} type="button" aria-label={`Use ${url}`} aria-pressed={url === value} onClick={() => onChange(url)}>
              <img src={url} alt="" loading="lazy" className={cn('aspect-3/2 w-full rounded-md object-cover', url === value && 'ring-3 ring-primary')} />
            </button>
          ))}
        </div>
      </details>
    </div>
  )
}
