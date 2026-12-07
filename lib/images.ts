import 'server-only'
import fs from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import sharp from 'sharp'
import { UPLOAD_DIR } from './db'

const ALLOWED = new Set(['jpeg', 'png', 'webp', 'heif', 'avif', 'gif', 'tiff'])

export type SavedPhoto = { file: string; width: number; height: number; bytes: number }

/**
 * Re-enkodira svaku fotografiju na serveru: ispravlja orijentaciju, smanjuje
 * na max. 2000 px i – bitno za privatnost – uklanja sve EXIF/GPS metapodatke.
 * Uz original pravi i mali WebP thumbnail za admin listu.
 */
export async function savePhoto(buf: Buffer): Promise<SavedPhoto> {
  const meta = await sharp(buf, { limitInputPixels: 80_000_000 }).metadata()
  if (!meta.format || !ALLOWED.has(meta.format)) throw new Error('Ungültiges Bildformat')

  const id = randomUUID()
  const dir = path.join(UPLOAD_DIR, id.slice(0, 2))
  await fs.mkdir(dir, { recursive: true })

  const base = sharp(buf, { limitInputPixels: 80_000_000 }).rotate()
  const full = await base
    .clone()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer({ resolveWithObject: true })
  await fs.writeFile(path.join(dir, `${id}.jpg`), full.data)

  const thumb = await base.clone().resize({ width: 560, height: 420, fit: 'cover' }).webp({ quality: 72 }).toBuffer()
  await fs.writeFile(path.join(dir, `${id}_t.webp`), thumb)

  return { file: id, width: full.info.width, height: full.info.height, bytes: full.info.size }
}

export function photoPath(file: string, thumb = false) {
  if (!/^[0-9a-f-]{36}$/.test(file)) throw new Error('bad file id')
  return path.join(UPLOAD_DIR, file.slice(0, 2), thumb ? `${file}_t.webp` : `${file}.jpg`)
}

export async function deletePhotoFiles(file: string) {
  await Promise.allSettled([fs.unlink(photoPath(file)), fs.unlink(photoPath(file, true))])
}
