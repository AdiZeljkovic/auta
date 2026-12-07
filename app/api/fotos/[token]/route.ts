import { NextResponse } from 'next/server'
import { anfrageByToken } from '@/lib/anfragen'
import { db, logActivity, tx } from '@/lib/db'
import { deletePhotoFiles, savePhoto, type SavedPhoto } from '@/lib/images'
import { onNewPhotos } from '@/lib/notify'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { MAX_TOTAL_PHOTOS } from '@/lib/vehicle'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_PHOTO_BYTES = 15 * 1024 * 1024
const MAX_TOTAL_BYTES = 80 * 1024 * 1024

const MSG = {
  de: {
    gone: 'Dieser Link ist nicht mehr gültig. Bitte kontaktieren Sie uns.',
    tooBig: 'Die Fotos sind zu groß. Bitte weniger Fotos auf einmal senden.',
    tooMany: 'Zu viele Uploads in kurzer Zeit. Bitte später erneut versuchen.',
    none: 'Bitte mindestens ein Foto auswählen.',
    full: 'Für diese Anfrage sind bereits genug Fotos vorhanden.',
    photo: 'Ein Foto konnte nicht verarbeitet werden. Bitte entfernen Sie es und versuchen Sie es erneut.',
  },
  bs: {
    gone: 'Ovaj link više ne važi. Molimo kontaktirajte nas.',
    tooBig: 'Fotografije su prevelike. Pošaljite manje fotografija odjednom.',
    tooMany: 'Previše slanja u kratkom vremenu. Pokušajte kasnije.',
    none: 'Odaberite barem jednu fotografiju.',
    full: 'Za ovaj upit već imamo dovoljno fotografija.',
    photo: 'Jedna fotografija se ne može obraditi. Uklonite je i pokušajte ponovo.',
  },
}

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const m = MSG[req.headers.get('x-lang') === 'bs' ? 'bs' : 'de']

  const ip = await clientIp()
  if (!rateLimit(`fotos:${ip}`, 10, 60 * 60 * 1000)) return NextResponse.json({ ok: false, error: m.tooMany }, { status: 429 })

  const a = anfrageByToken(token)
  if (!a) return NextResponse.json({ ok: false, error: m.gone }, { status: 404 })
  if (Number(req.headers.get('content-length') ?? 0) > MAX_TOTAL_BYTES) return NextResponse.json({ ok: false, error: m.tooBig }, { status: 413 })

  const room = MAX_TOTAL_PHOTOS - a.fotoCount
  if (room <= 0) return NextResponse.json({ ok: false, error: m.full }, { status: 422 })

  let fd: FormData
  try {
    fd = await req.formData()
  } catch {
    return NextResponse.json({ ok: false, error: m.tooBig }, { status: 400 })
  }
  const files = fd
    .getAll('fotos')
    .filter((f): f is File => typeof f === 'object' && 'arrayBuffer' in f && f.size > 0 && f.size <= MAX_PHOTO_BYTES)
    .slice(0, room)
  if (!files.length) return NextResponse.json({ ok: false, error: m.none }, { status: 422 })

  const saved: SavedPhoto[] = []
  try {
    for (const f of files) saved.push(await savePhoto(Buffer.from(await f.arrayBuffer())))
  } catch (e) {
    await Promise.all(saved.map((s) => deletePhotoFiles(s.file)))
    console.error('[fotos] obrada', e)
    return NextResponse.json({ ok: false, error: m.photo }, { status: 422 })
  }

  try {
    tx(() => {
      const start = (db.prepare('SELECT COALESCE(MAX(pos), -1) + 1 AS p FROM fotos WHERE anfrage_id = ?').get(a.id) as { p: number }).p
      const ins = db.prepare('INSERT INTO fotos (anfrage_id, file, width, height, bytes, pos) VALUES (?, ?, ?, ?, ?, ?)')
      saved.forEach((s, i) => ins.run(a.id, s.file, s.width, s.height, s.bytes, start + i))
      db.prepare("UPDATE anfragen SET seen = 0, updated_at = datetime('now') WHERE id = ?").run(a.id)
      logActivity(a.id, 'photos', String(saved.length), null)
    })
  } catch (e) {
    await Promise.all(saved.map((s) => deletePhotoFiles(s.file)))
    console.error('[fotos] db', e)
    return NextResponse.json({ ok: false, error: m.photo }, { status: 500 })
  }

  onNewPhotos(a, saved.length)
  return NextResponse.json({ ok: true, count: saved.length, total: a.fotoCount + saved.length, room: room - saved.length })
}
