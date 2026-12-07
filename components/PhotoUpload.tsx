'use client'

import { useEffect, useRef, useState } from 'react'
import { compressImage, isImageFile } from '@/lib/compress'
import type { Lang } from '@/lib/i18n/lang'
import { useLang } from '@/lib/i18n/use-lang'
import { MAX_PHOTOS } from '@/lib/vehicle'
import { ArrowRight, Camera, Check, Trash, Upload } from './Icons'

type Photo = { id: string; blob: Blob | null; url: string; state: 'busy' | 'ok' | 'err' }

/** Bosanska množina: 1 fotografija, 2 fotografije, 5 fotografija. */
function plural(n: number, one: string, few: string, many: string) {
  const a = n % 10
  const b = n % 100
  if (a === 1 && b !== 11) return one
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few
  return many
}

const T: Record<Lang, {
  drop: string; dropHint: string; camera: string
  count: (n: number, max: number) => string
  room: (n: number) => string
  tooMany: (max: number, over: number) => string
  busy: string; unreadable: string; remove: string; alt: (i: number) => string
  send: (n: number) => string; sending: (p: number) => string; processing: string
  done: (n: number) => string; doneText: string; more: string
  full: string; fullAfter: string
  failed: string; offline: string
}> = {
  de: {
    drop: 'Fotos auswählen oder hierher ziehen',
    dropHint: 'Am Handy öffnet sich Kamera oder Galerie. JPG, PNG oder HEIC.',
    camera: 'Foto aufnehmen',
    count: (n, max) => `${n} von ${max} ${max === 1 ? 'Foto' : 'Fotos'}`,
    room: (n) => `Sie können noch ${n} ${n === 1 ? 'Foto' : 'Fotos'} senden, bis zu ${MAX_PHOTOS} auf einmal.`,
    tooMany: (max, over) => `Maximal ${max} ${max === 1 ? 'Foto' : 'Fotos'} auf einmal. ${over} ${over === 1 ? 'Foto wurde' : 'Fotos wurden'} nicht hinzugefügt.`,
    busy: 'Fotos werden noch optimiert …',
    unreadable: 'Format nicht lesbar',
    remove: 'Foto entfernen',
    alt: (i) => `Foto ${i}`,
    send: (n) => (n ? `${n} ${n === 1 ? 'Foto' : 'Fotos'} senden` : 'Fotos senden'),
    sending: (p) => `Wird gesendet … ${p}%`,
    processing: 'Wird verarbeitet …',
    done: (n) => (n === 1 ? 'Danke, 1 Foto ist angekommen.' : `Danke, ${n} Fotos sind angekommen.`),
    doneText: 'Wir sehen uns die Fotos an und melden uns bei Ihnen.',
    more: 'Weitere Fotos senden',
    full: 'Für diese Anfrage haben wir bereits genug Fotos. Wenn Sie uns noch etwas zeigen möchten, schreiben Sie uns einfach.',
    fullAfter: 'Damit ist die Höchstzahl an Fotos für diese Anfrage erreicht.',
    failed: 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut.',
    offline: 'Keine Verbindung. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',
  },
  bs: {
    drop: 'Odaberite fotografije ili ih prevucite ovdje',
    dropHint: 'Na mobitelu se otvara kamera ili galerija. JPG, PNG ili HEIC.',
    camera: 'Snimite fotografiju',
    count: (n, max) => `${n} od ${max} ${plural(max, 'fotografije', 'fotografije', 'fotografija')}`,
    room: (n) => `Možete poslati još ${n} ${plural(n, 'fotografiju', 'fotografije', 'fotografija')}, do ${MAX_PHOTOS} odjednom.`,
    tooMany: (max, over) => `Najviše ${max} ${plural(max, 'fotografija', 'fotografije', 'fotografija')} odjednom. Višak (${over}) nije dodan.`,
    busy: 'Fotografije se još obrađuju …',
    unreadable: 'Format nije čitljiv',
    remove: 'Ukloni fotografiju',
    alt: (i) => `Fotografija ${i}`,
    send: (n) => (n ? `Pošaljite ${n} ${plural(n, 'fotografiju', 'fotografije', 'fotografija')}` : 'Pošaljite fotografije'),
    sending: (p) => `Šalje se … ${p}%`,
    processing: 'Obrađuje se …',
    done: (n) => `Hvala, ${n} ${plural(n, 'fotografija je stigla', 'fotografije su stigle', 'fotografija je stiglo')}.`,
    doneText: 'Pregledat ćemo ih i javiti Vam se.',
    more: 'Pošaljite još fotografija',
    full: 'Za ovaj upit već imamo dovoljno fotografija. Ako nam želite još nešto pokazati, jednostavno nam pišite.',
    fullAfter: 'Time je dostignut najveći broj fotografija za ovaj upit.',
    failed: 'Slanje nije uspjelo. Pokušajte ponovo.',
    offline: 'Nema veze s internetom. Provjerite vezu i pokušajte ponovo.',
  },
}

/**
 * Naknadno slanje fotografija uz postojeći upit (stranica /fotos/[token]).
 * `room` = koliko još fotografija smije stići (MAX_TOTAL_PHOTOS − već poslane).
 */
export function PhotoUpload({ token, room: initialRoom }: { token: string; room: number }) {
  const lang = useLang()
  const t = T[lang]
  const [photos, setPhotos] = useState<Photo[]>([])
  const [room, setRoom] = useState(Math.max(0, initialRoom))
  const [drag, setDrag] = useState(false)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [progress, setProgress] = useState(0)
  const [sent, setSent] = useState<number | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const urls = useRef(new Set<string>())

  useEffect(() => {
    const set = urls.current
    return () => set.forEach((u) => URL.revokeObjectURL(u))
  }, [])

  const limit = Math.min(MAX_PHOTOS, room)
  const okPhotos = photos.filter((p) => p.state === 'ok' && p.blob)
  const busy = photos.some((p) => p.state === 'busy')

  const addFiles = async (files: FileList | File[]) => {
    setError('')
    const list = Array.from(files).filter(isImageFile)
    const free = limit - photos.length
    if (free <= 0) return
    const take = list.slice(0, free)
    const items: Photo[] = take.map(() => ({ id: Math.random().toString(36).slice(2), blob: null, url: '', state: 'busy' }))
    setPhotos((p) => [...p, ...items])
    setNote(list.length > free ? t.tooMany(limit, list.length - free) : '')
    for (let i = 0; i < take.length; i++) {
      const it = items[i]
      try {
        const blob = await compressImage(take[i])
        const url = URL.createObjectURL(blob)
        urls.current.add(url)
        setPhotos((p) => p.map((x) => (x.id === it.id ? { ...x, blob, url, state: 'ok' } : x)))
      } catch {
        setPhotos((p) => p.map((x) => (x.id === it.id ? { ...x, state: 'err' } : x)))
      }
    }
  }

  const removePhoto = (id: string) => {
    setNote('')
    setPhotos((p) => {
      const x = p.find((y) => y.id === id)
      if (x?.url) {
        URL.revokeObjectURL(x.url)
        urls.current.delete(x.url)
      }
      return p.filter((y) => y.id !== id)
    })
  }

  const clear = () => {
    photos.forEach((p) => {
      if (p.url) {
        URL.revokeObjectURL(p.url)
        urls.current.delete(p.url)
      }
    })
    setPhotos([])
    setNote('')
  }

  const submit = () => {
    if (busy) return setError(t.busy)
    if (!okPhotos.length || sending) return
    setError('')
    const fd = new FormData()
    okPhotos.forEach((p, i) => fd.append('fotos', p.blob!, `foto-${i + 1}.jpg`))

    setSending(true)
    setProgress(0)
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `/api/fotos/${encodeURIComponent(token)}`)
    xhr.setRequestHeader('x-lang', lang)
    xhr.upload.onprogress = (ev) => ev.lengthComputable && setProgress(Math.round((ev.loaded / ev.total) * 100))
    xhr.onload = () => {
      setSending(false)
      let res: { ok?: boolean; count?: number; room?: number; error?: string } = {}
      try {
        res = JSON.parse(xhr.responseText)
      } catch {}
      if (xhr.status === 200 && res.ok) {
        clear()
        setSent(res.count ?? okPhotos.length)
        if (typeof res.room === 'number') setRoom(Math.max(0, res.room))
        topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      setError(res.error ?? t.failed)
    }
    xhr.onerror = () => {
      setSending(false)
      setError(t.offline)
    }
    xhr.send(fd)
  }

  if (sent !== null) {
    return (
      <div ref={topRef} className="scroll-mt-24">
        <span className="grid size-12 place-items-center rounded-full bg-ink text-white">
          <Check width={24} height={24} strokeWidth={2.4} />
        </span>
        <h2 className="display mt-6 text-[28px] md:text-[32px]">{t.done(sent)}</h2>
        <p className="mt-2 text-[17px] leading-relaxed text-ink/75">{t.doneText}</p>
        {room > 0 ? (
          <>
            <p className="mt-6 text-[15px] text-muted">{t.room(room)}</p>
            <button type="button" onClick={() => setSent(null)} className="btn btn-ghost mt-4">
              <Upload width={18} height={18} /> {t.more}
            </button>
          </>
        ) : (
          <p className="mt-6 text-[15px] text-muted">{t.fullAfter}</p>
        )}
      </div>
    )
  }

  if (room <= 0) {
    return <p className="rounded-[8px] bg-paper px-5 py-4 text-[16px] leading-relaxed">{t.full}</p>
  }

  return (
    <div ref={topRef} className="scroll-mt-24 space-y-5">
      <label
        onDragOver={(e) => (e.preventDefault(), setDrag(true))}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => (e.preventDefault(), setDrag(false), addFiles(e.dataTransfer.files))}
        className={`relative flex cursor-pointer flex-col items-center justify-center rounded-[12px] border-2 border-dashed px-6 py-12 text-center transition ${
          drag ? 'border-rot bg-rot-soft' : 'border-ink/15 bg-paper hover:border-ink/40'
        } ${photos.length >= limit || sending ? 'pointer-events-none opacity-50' : ''}`}
      >
        <input type="file" accept="image/*" multiple className="sr-only" disabled={sending} onChange={(e) => (e.target.files && addFiles(e.target.files), (e.target.value = ''))} />
        <Upload width={30} height={30} className="text-ink" />
        <span className="mt-4 text-[19px] font-semibold">{t.drop}</span>
        <span className="mt-1 text-[15px] text-muted">{t.dropHint}</span>
        <span className="tnum mt-4 text-[14px] font-semibold">{t.count(photos.length, limit)}</span>
      </label>

      <label className={`btn btn-ghost w-full cursor-pointer md:hidden ${photos.length >= limit || sending ? 'pointer-events-none opacity-50' : ''}`}>
        <input type="file" accept="image/*" capture="environment" className="sr-only" disabled={sending} onChange={(e) => (e.target.files && addFiles(e.target.files), (e.target.value = ''))} />
        <Camera width={18} height={18} /> {t.camera}
      </label>

      {note && <p className="err">{note}</p>}

      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
          {photos.map((p, i) => (
            <li key={p.id} className="group relative aspect-[4/3] overflow-hidden rounded-[8px] bg-paper-2">
              {p.state === 'ok' && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.url} alt={t.alt(i + 1)} className="size-full object-cover" />
              )}
              {p.state === 'busy' && <span className="absolute inset-0 grid place-items-center"><span className="size-6 animate-spin rounded-full border-2 border-ink/20 border-t-rot" /></span>}
              {p.state === 'err' && <span className="absolute inset-0 grid place-items-center p-2 text-center text-[11px] font-medium text-rot">{t.unreadable}</span>}
              {!sending && (
                <div className="absolute inset-x-1.5 bottom-1.5 flex justify-end opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
                  <button type="button" onClick={() => removePhoto(p.id)} className="grid size-7 place-items-center rounded-[4px] bg-white" aria-label={t.remove}>
                    <Trash width={14} height={14} />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="text-[15px] text-muted">{t.room(room)}</p>

      {error && <p className="rounded-[8px] bg-rot-soft px-4 py-3 text-[15px] font-medium text-rot-2" role="alert">{error}</p>}

      <div className="flex justify-end border-t border-line pt-6">
        <button type="button" onClick={submit} disabled={sending || !okPhotos.length} className={`btn btn-rot relative min-w-[220px] overflow-hidden !px-7 ${sending ? 'disabled:opacity-90' : 'disabled:opacity-50'}`}>
          {sending && <span className="absolute inset-y-0 left-0 bg-rot-2 transition-all" style={{ width: `${progress}%` }} />}
          <span className="relative inline-flex items-center gap-2">
            {sending ? (progress < 100 ? t.sending(progress) : t.processing) : <>{t.send(okPhotos.length)} <ArrowRight width={18} /></>}
          </span>
        </button>
      </div>
    </div>
  )
}
