import { StarIcon, UploadSimpleIcon, XIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { uploadImage } from '@/lib/upload'
import { useAction } from './useAction'

type Props = { label: string; value: string[]; onChange: (urls: string[]) => void; multiple?: boolean }

export default function ImageInput({ label, value, onChange, multiple }: Props) {
  const { busy, error, run } = useAction()
  const [path, setPath] = useState('')

  const addPath = () => {
    const url = path.trim()
    if (!/^(\/|https:\/\/)/.test(url) || value.includes(url)) return
    onChange(multiple ? [...value, url] : [url])
    setPath('')
  }

  const upload = (files: File[]) =>
    run(async () => {
      const urls = await Promise.all(files.map((file) => uploadImage(file)))
      onChange(multiple ? [...value, ...urls] : urls)
    })

  return (
    <div className="space-y-3 text-sm">
      <p className="font-medium">{label}</p>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {value.map((url, i) => (
            <div key={url} className="relative">
              <img src={url} alt="" className="h-24 w-32 rounded-md border object-cover" />
              <Button size="icon-xs" className="absolute -right-2 -top-2" aria-label="Remove photo" onClick={() => onChange(value.filter((u) => u !== url))}>
                <XIcon />
              </Button>
              {multiple && (
                <Button
                  size="xs"
                  variant="secondary"
                  className="absolute bottom-1 left-1"
                  disabled={i === 0}
                  onClick={() => onChange([url, ...value.filter((u) => u !== url)])}
                >
                  <StarIcon weight={i === 0 ? 'fill' : 'regular'} /> {i === 0 ? 'Main' : 'Set main'}
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
      <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center hover-brand has-focus-visible:ring-3 has-focus-visible:ring-ring/40">
        <UploadSimpleIcon size={26} className="text-primary" />
        <span className="font-semibold">{busy ? 'Uploading…' : 'Choose photo' + (multiple ? 's' : '')}</span>
        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          disabled={busy}
          className="sr-only"
          onChange={(e) => {
            void upload([...(e.target.files ?? [])])
            e.target.value = ''
          }}
        />
      </label>
      <div className="flex gap-2">
        <Input
          aria-label="Image path or link"
          placeholder="or type a path: /images/my-wallet.jpg"
          value={path}
          onChange={(e) => setPath(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault() // do not save the whole form
            addPath()
          }}
          className="border-input bg-background"
        />
        <Button variant="outline" onClick={addPath}>Add</Button>
      </div>
      {error && <p className="font-bold">{error}</p>}
    </div>
  )
}
