// Samo za browser (koristi canvas). Kompresija slika prije slanja: najduža stranica najviše 2000 px, JPEG 0.84.
// Koriste je formular (OfferForm) i naknadno slanje fotografija (PhotoUpload).

/** Da li je datoteka slika (HEIC/HEIF ponekad dolazi bez MIME tipa). */
export const isImageFile = (f: File) => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name)

export async function compressImage(file: File, max = 2000, quality = 0.84): Promise<Blob> {
  let objectUrl = ''
  try {
    let src: ImageBitmap | HTMLImageElement
    try {
      src = await createImageBitmap(file, { imageOrientation: 'from-image' })
    } catch {
      objectUrl = URL.createObjectURL(file)
      src = await new Promise<HTMLImageElement>((res, rej) => {
        const img = new Image()
        img.onload = () => res(img)
        img.onerror = rej
        img.src = objectUrl
      })
    }
    const w = 'naturalWidth' in src ? src.naturalWidth : src.width
    const h = 'naturalHeight' in src ? src.naturalHeight : src.height
    const k = Math.min(1, max / Math.max(w, h))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(w * k)
    canvas.height = Math.round(h * k)
    const ctx = canvas.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(src, 0, 0, canvas.width, canvas.height)
    if ('close' in src) src.close()
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', quality))
    if (!blob) throw new Error('compress failed')
    return blob
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl)
  }
}
