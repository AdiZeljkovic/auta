import { NextResponse } from 'next/server'
import { findDuplicates, insertLead, leadLang, parseLead } from '@/lib/anfragen'
import { db, logActivity, normEmail, normTel, tx } from '@/lib/db'
import { deletePhotoFiles, savePhoto, type SavedPhoto } from '@/lib/images'
import { onNewLead } from '@/lib/notify'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { MAX_PHOTOS } from '@/lib/vehicle'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_PHOTO_BYTES = 15 * 1024 * 1024
const MAX_TOTAL_BYTES = 80 * 1024 * 1024

const MSG = {
  de: {
    tooBig: 'Die Fotos sind zu groß. Bitte weniger Fotos auswählen.',
    tooMany: 'Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es später erneut oder rufen Sie uns an.',
    bad: 'Ungültige Anfrage.',
    photo: 'Ein Foto konnte nicht verarbeitet werden. Bitte entfernen Sie es und versuchen Sie es erneut.',
    save: 'Speichern fehlgeschlagen. Bitte versuchen Sie es erneut.',
  },
  bs: {
    tooBig: 'Fotografije su prevelike. Odaberite manje fotografija.',
    tooMany: 'Previše upita u kratkom vremenu. Pokušajte kasnije ili nas nazovite.',
    bad: 'Neispravan upit.',
    photo: 'Jedna fotografija se ne može obraditi. Uklonite je i pokušajte ponovo.',
    save: 'Spremanje nije uspjelo. Pokušajte ponovo.',
  },
}

export async function POST(req: Request) {
  const hdrLang = req.headers.get('x-lang') === 'bs' ? 'bs' : 'de'
  const len = Number(req.headers.get('content-length') ?? 0)
  if (len > MAX_TOTAL_BYTES) return NextResponse.json({ ok: false, error: MSG[hdrLang].tooBig }, { status: 413 })

  const ip = await clientIp()
  if (!rateLimit(`anfrage:${ip}`, 6, 60 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: MSG[hdrLang].tooMany }, { status: 429 })
  }

  let fd: FormData
  try {
    fd = await req.formData()
  } catch {
    return NextResponse.json({ ok: false, error: MSG[hdrLang].bad }, { status: 400 })
  }
  const m = MSG[leadLang(fd)]

  // Zaštita od botova: honeypot + minimalno vrijeme popunjavanja.
  // Botu se vraća „uspjeh“ da ne bi pokušavao drugačije.
  const elapsed = Number(fd.get('t') ?? 0)
  if (String(fd.get('website') ?? '') !== '' || elapsed < 4000) {
    return NextResponse.json({ ok: true, ref: 'A00-0000' })
  }

  const parsed = parseLead(fd)
  if (!parsed.ok) return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 422 })

  const files = fd.getAll('fotos').filter((f): f is File => typeof f === 'object' && 'arrayBuffer' in f).slice(0, MAX_PHOTOS)
  const saved: SavedPhoto[] = []
  try {
    for (const f of files) {
      if (f.size === 0 || f.size > MAX_PHOTO_BYTES) continue
      saved.push(await savePhoto(Buffer.from(await f.arrayBuffer())))
    }
  } catch (e) {
    await Promise.all(saved.map((s) => deletePhotoFiles(s.file)))
    console.error('[anfrage] foto', e)
    return NextResponse.json({ ok: false, errors: { fotos: m.photo } }, { status: 422 })
  }

  let created: { id: number; ref: string; token: string }
  try {
    created = tx(() => {
      const c = insertLead(parsed.data)
      const ins = db.prepare('INSERT INTO fotos (anfrage_id, file, width, height, bytes, pos) VALUES (?, ?, ?, ?, ?, ?)')
      saved.forEach((s, i) => ins.run(c.id, s.file, s.width, s.height, s.bytes, i))
      logActivity(c.id, 'created', String(saved.length), null)
      return c
    })
  } catch (e) {
    await Promise.all(saved.map((s) => deletePhotoFiles(s.file)))
    console.error('[anfrage] db', e)
    return NextResponse.json({ ok: false, error: m.save }, { status: 500 })
  }

  const dups = findDuplicates({ id: created.id, tel_norm: normTel(parsed.data.telefon), email_norm: normEmail(parsed.data.email) }).map((d) => d.ref)
  // Mail i push ne smiju blokirati ni oboriti odgovor korisniku.
  onNewLead({ ...parsed.data, ...created, fotos: saved.length }, dups)

  return NextResponse.json({ ok: true, ref: created.ref })
}
