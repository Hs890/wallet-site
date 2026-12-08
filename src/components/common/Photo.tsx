import { useState, type ComponentProps, type ReactNode } from 'react'

/** An image that shows `fallback` instead of a broken picture when the file is missing. */
export default function Photo({ src, fallback = null, ...props }: ComponentProps<'img'> & { fallback?: ReactNode }) {
  const [failed, setFailed] = useState('') // remembers which file failed
  if (!src || failed === src) return fallback
  return <img src={src} alt="" {...props} onError={() => setFailed(src)} />
}
