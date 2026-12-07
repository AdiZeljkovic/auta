import fs from 'node:fs/promises'
import { currentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { photoPath } from '@/lib/images'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Fotografije nikad nisu javne: servira ih samo ova ruta, i samo prijavljenom adminu.
export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  if (!(await currentUser())) return new Response('Unauthorized', { status: 401 })
  const { file } = await params
  if (!/^[0-9a-f-]{36}$/.test(file)) return new Response('Not found', { status: 404 })
  const row = db.prepare('SELECT f.file, a.ref, f.pos FROM fotos f JOIN anfragen a ON a.id = f.anfrage_id WHERE f.file = ?').get(file) as
    | { file: string; ref: string; pos: number }
    | undefined
  if (!row) return new Response('Not found', { status: 404 })

  const url = new URL(req.url)
  const thumb = url.searchParams.get('v') === 't'
  try {
    const buf = await fs.readFile(photoPath(file, thumb))
    const headers: Record<string, string> = {
      'Content-Type': thumb ? 'image/webp' : 'image/jpeg',
      'Cache-Control': 'private, max-age=86400, immutable',
      'X-Robots-Tag': 'noindex',
    }
    if (url.searchParams.get('dl')) headers['Content-Disposition'] = `attachment; filename="${row.ref}-${row.pos + 1}.jpg"`
    return new Response(new Uint8Array(buf), { headers })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
