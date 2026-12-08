import { api } from '../../convex/_generated/api'
import { convex } from './convex'

/** Shrinks a photo, because the free plan has limited storage and monthly data. */
async function resize(file: Blob, maxSize = 1200): Promise<Blob> {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = image.width * scale
  canvas.height = image.height * scale
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not read image'))), 'image/webp', 0.8),
  )
}

/** Uploads to Convex storage and returns the photo's link. */
export async function uploadImage(file: Blob): Promise<string> {
  const photo = await resize(file)
  const target = await convex.mutation(api.images.uploadUrl, {})
  const response = await fetch(target, { method: 'POST', headers: { 'Content-Type': photo.type }, body: photo })
  if (!response.ok) throw new Error('Upload failed. Please try again.')
  const { storageId } = await response.json()
  return await convex.mutation(api.images.publicUrl, { storageId })
}
