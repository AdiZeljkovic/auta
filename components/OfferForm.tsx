'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BRANDS, CONDITIONS, CONTACT_METHODS, CURRENT_YEAR, DAMAGES, FUELS, GEARBOXES, MAX_PHOTOS, MIN_YEAR, MODELS, PICKERL, POPULAR_BRANDS, label,
} from '@/lib/vehicle'
import { compressImage, isImageFile } from '@/lib/compress'
import { photoShotsIn } from '@/lib/i18n/content'
import { formText, type FormText } from '@/lib/i18n/form'
import { href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { useLang } from '@/lib/i18n/use-lang'
import { SITE } from '@/lib/site'
import { Plate } from './Plate'
import { ArrowLeft, ArrowRight, Camera, Check, Lock, Trash, Upload, Whatsapp } from './Icons'

type V = {
  marke: string; modell: string; variante: string; ez_monat: string; ez_jahr: string; baujahr: string; km: string
  kraftstoff: string; getriebe: string; leistung: string; leistung_einheit: 'ps' | 'kw'
  zustand: string; fahrbereit: string; schaeden: string[]; schaeden_text: string; pickerl: string; pickerl_bis: string
  beschreibung: string; preis: string; angebot: boolean
  name: string; telefon: string; email: string; kontaktart: string; plz: string; ort: string; datenschutz: boolean
}
type Photo = { id: string; blob: Blob | null; url: string; state: 'busy' | 'ok' | 'err' }
type Errors = Partial<Record<keyof V | 'fotos' | 'form', string>>
type Opt = { v: string; de: string; bs: string }

const EMPTY: V = {
  marke: '', modell: '', variante: '', ez_monat: '', ez_jahr: '', baujahr: '', km: '',
  kraftstoff: '', getriebe: '', leistung: '', leistung_einheit: 'ps',
  zustand: '', fahrbereit: '', schaeden: [], schaeden_text: '', pickerl: '', pickerl_bis: '',
  beschreibung: '', preis: '', angebot: false,
  name: '', telefon: '', email: '', kontaktart: 'telefon', plz: '', ort: '', datenschutz: false,
}
const DRAFT_KEY = 'ankauf-entwurf-v1'
const YEARS = Array.from({ length: CURRENT_YEAR - MIN_YEAR + 1 }, (_, i) => CURRENT_YEAR - i)
const fmt = (n: string) => (n ? Number(n).toLocaleString('de-AT') : '')
const digits = (s: string, max = 7) => s.replace(/\D/g, '').slice(0, max)

function validate(step: number, v: V, photos: Photo[], m: FormText['err']): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (!v.marke) e.marke = m.marke
    if (!v.modell.trim()) e.modell = m.modell
    if (!v.ez_jahr) e.ez_jahr = m.ez_jahr
    if (!v.km) e.km = m.km
    if (!v.kraftstoff) e.kraftstoff = m.kraftstoff
    if (!v.getriebe) e.getriebe = m.getriebe
  }
  if (step === 1) {
    if (!v.zustand) e.zustand = m.zustand
    if (!v.pickerl) e.pickerl = m.pickerl
    if (!v.schaeden.length) e.schaeden = m.schaeden
    if (!v.preis && !v.angebot) e.preis = m.preis
  }
  if (step === 2) {
    if (photos.some((p) => p.state === 'busy')) e.fotos = m.fotosBusy
  }
  if (step === 3) {
    if (v.name.trim().length < 2) e.name = m.name
    if (v.telefon.replace(/\D/g, '').length < 6) e.telefon = m.telefon
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = m.email
    if (!/^\d{4}$/.test(v.plz)) e.plz = m.plz
    if (!v.ort.trim()) e.ort = m.ort
    if (!v.datenschutz) e.datenschutz = m.datenschutz
  }
  return e
}
const STEP_OF: Record<string, number> = {
  marke: 0, modell: 0, ez_jahr: 0, km: 0, kraftstoff: 0, getriebe: 0,
  zustand: 1, pickerl: 1, schaeden: 1, preis: 1, fotos: 2,
  name: 3, telefon: 3, email: 3, plz: 3, ort: 3, datenschutz: 3,
}

export function OfferForm() {
  const lang = useLang()
  const t = formText(lang)
  const params = useSearchParams()
  const [v, setV] = useState<V>(EMPTY)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Errors>({})
  const [photos, setPhotos] = useState<Photo[]>([])
  const [drag, setDrag] = useState(false)
  const [sending, setSending] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState<{ ref: string } | null>(null)
  const [restored, setRestored] = useState(false)
  const startedAt = useRef(Date.now())
  const topRef = useRef<HTMLDivElement>(null)
  const loaded = useRef(false)

  // Nacrt iz localStorage + parametri iz Schnellstarta
  useEffect(() => {
    let base = EMPTY
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (raw) {
        base = { ...EMPTY, ...JSON.parse(raw), datenschutz: false }
        setRestored(true)
      }
    } catch {}
    const q: Partial<V> = {}
    for (const k of ['marke', 'modell', 'ez_jahr', 'km'] as const) {
      const val = params.get(k)
      if (val) q[k] = k === 'km' ? digits(val) : val.slice(0, 80)
    }
    if (params.get('schaden')) {
      const s = params.get('schaden')!
      if (s === 'pickerl') q.pickerl = 'abgelaufen'
      else if (DAMAGES.some((d) => d.v === s)) q.schaeden = [s]
    }
    setV({ ...base, ...q })
    loaded.current = true
  }, [params])

  useEffect(() => {
    if (!loaded.current || done) return
    const tm = setTimeout(() => {
      try {
        const { datenschutz, ...rest } = v
        void datenschutz
        localStorage.setItem(DRAFT_KEY, JSON.stringify(rest))
      } catch {}
    }, 300)
    return () => clearTimeout(tm)
  }, [v, done])

  const set = useCallback(<K extends keyof V>(k: K, val: V[K]) => {
    setV((o) => ({ ...o, [k]: val }))
    setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e))
  }, [])

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const next = () => {
    const e = validate(step, v, photos, t.err)
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"], [data-error]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return
    }
    setStep((s) => Math.min(3, s + 1))
    scrollTop()
  }
  const back = () => {
    setStep((s) => Math.max(0, s - 1))
    setErrors({})
    scrollTop()
  }
  const goto = (i: number) => {
    if (i === step) return
    if (i < step) {
      setStep(i)
      setErrors({})
      scrollTop()
      return
    }
    for (let s = step; s < i; s++) {
      const e = validate(s, v, photos, t.err)
      if (Object.keys(e).length) {
        setStep(s)
        setErrors(e)
        return
      }
    }
    setStep(i)
    scrollTop()
  }

  // ——— Fotografije ———
  const addFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).filter(isImageFile)
    const room = MAX_PHOTOS - photos.length
    if (!room) return
    const take = list.slice(0, room)
    const items: Photo[] = take.map(() => ({ id: Math.random().toString(36).slice(2), blob: null, url: '', state: 'busy' }))
    setPhotos((p) => [...p, ...items])
    setErrors((e) => ({ ...e, fotos: list.length > room ? t.err.tooMany(list.length - room) : undefined }))
    for (let i = 0; i < take.length; i++) {
      const it = items[i]
      try {
        const blob = await compressImage(take[i])
        const url = URL.createObjectURL(blob)
        setPhotos((p) => p.map((x) => (x.id === it.id ? { ...x, blob, url, state: 'ok' } : x)))
      } catch {
        setPhotos((p) => p.map((x) => (x.id === it.id ? { ...x, state: 'err' } : x)))
      }
    }
  }
  const removePhoto = (id: string) =>
    setPhotos((p) => {
      const x = p.find((y) => y.id === id)
      if (x?.url) URL.revokeObjectURL(x.url)
      return p.filter((y) => y.id !== id)
    })
  const makeCover = (id: string) => setPhotos((p) => [...p.filter((x) => x.id === id), ...p.filter((x) => x.id !== id)])

  // ——— Slanje ———
  const submit = () => {
    const e = validate(3, v, photos, t.err)
    setErrors(e)
    if (Object.keys(e).length) return
    const fd = new FormData()
    for (const [k, val] of Object.entries(v)) {
      if (k === 'schaeden') (val as string[]).forEach((s) => fd.append('schaeden', s))
      else if (k === 'datenschutz') fd.set('datenschutz', val ? 'on' : '')
      else if (k === 'angebot') continue
      else if (k === 'preis') fd.set('preis', v.angebot ? '' : String(val))
      else fd.set(k, String(val))
    }
    fd.set('lang', lang)
    fd.set('website', (document.getElementById('hp-website') as HTMLInputElement | null)?.value ?? '')
    fd.set('t', String(Date.now() - startedAt.current))
    try {
      fd.set('quelle', sessionStorage.getItem('landing') ?? '')
    } catch {}
    photos.filter((p) => p.state === 'ok' && p.blob).forEach((p, i) => fd.append('fotos', p.blob!, `foto-${i + 1}.jpg`))

    setSending(true)
    setProgress(0)
    const xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/anfrage')
    xhr.setRequestHeader('x-lang', lang)
    xhr.upload.onprogress = (ev) => ev.lengthComputable && setProgress(Math.round((ev.loaded / ev.total) * 100))
    xhr.onload = () => {
      setSending(false)
      let res: { ok?: boolean; ref?: string; errors?: Errors; error?: string } = {}
      try {
        res = JSON.parse(xhr.responseText)
      } catch {}
      if (xhr.status === 200 && res.ok && res.ref) {
        setDone({ ref: res.ref })
        try {
          localStorage.removeItem(DRAFT_KEY)
        } catch {}
        scrollTop()
        return
      }
      if (res.errors) {
        const first = Object.keys(res.errors)[0]
        setStep(STEP_OF[first] ?? 3)
        setErrors(res.errors)
      } else setErrors({ form: res.error ?? t.err.send })
    }
    xhr.onerror = () => {
      setSending(false)
      setErrors({ form: t.err.offline })
    }
    xhr.send(fd)
  }

  const reset = () => {
    setV(EMPTY)
    photos.forEach((p) => p.url && URL.revokeObjectURL(p.url))
    setPhotos([])
    setStep(0)
    setRestored(false)
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {}
  }

  const okPhotos = photos.filter((p) => p.state === 'ok').length
  const [plateA, plateB] = t.aside.plate
  const plateText = useMemo(() => {
    const m = v.marke ? v.marke.replace('Mercedes-Benz', 'MB').replace('Volkswagen', 'VW') : ''
    return (m || plateA) + ' ' + (v.modell ? v.modell.slice(0, 7) : m ? '' : plateB)
  }, [v.marke, v.modell, plateA, plateB])
  const shots = photoShotsIn(lang)

  if (done) return <Success ref_={done.ref} name={v.name} kontaktart={v.kontaktart} lang={lang} t={t} />

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Stepper */}
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label={t.progress}>
        {t.steps.map((l, i) => (
          <li key={l}>
            <button type="button" onClick={() => goto(i)} className="group w-full text-left" aria-current={i === step ? 'step' : undefined}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span className={`block h-full rounded-full bg-rot transition-all duration-500 ${i < step ? 'w-full' : i === step ? 'w-1/2' : 'w-0'}`} />
              </span>
              <span className={`mt-2.5 flex items-center gap-2 text-[13px] font-semibold ${i <= step ? 'text-ink' : 'text-ink/40'}`}>
                <span className={`tnum hidden size-5 place-items-center rounded-full text-[11px] sm:grid ${i < step ? 'bg-ink text-white' : i === step ? 'bg-rot text-white' : 'bg-ink/10'}`}>
                  {i < step ? <Check width={12} height={12} /> : i + 1}
                </span>
                {l}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {restored && step === 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[8px] bg-paper px-5 py-3.5 text-[15px]">
          <span>{t.restored}</span>
          <button type="button" onClick={reset} className="font-semibold text-rot underline-offset-4 hover:underline">{t.restart}</button>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="card p-6 md:p-10">
          {/* Honeypot – ljudi ga ne vide */}
          <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
            <label>Website <input id="hp-website" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <input type="hidden" name="lang" value={lang} />

          {step === 0 && (
            <Step title={t.s0.title} sub={t.s0.sub}>
              <Field label={t.s0.marke} error={errors.marke}>
                <div className="mb-3 flex flex-wrap gap-2">
                  {POPULAR_BRANDS.map((b) => (
                    <button key={b} type="button" onClick={() => (set('marke', b), set('modell', ''))}
                      className={`rounded-[8px] border px-3 py-1.5 text-[15px] transition ${v.marke === b ? 'border-ink bg-ink text-white' : 'border-ink/20 bg-white hover:border-ink/50'}`}>
                      {b === 'Mercedes-Benz' ? 'Mercedes' : b}
                    </button>
                  ))}
                </div>
                <select className="field" value={v.marke} onChange={(e) => (set('marke', e.target.value), set('modell', ''))} aria-invalid={!!errors.marke}>
                  <option value="">{t.choose}</option>
                  {BRANDS.map((b) => <option key={b}>{b}</option>)}
                  <option value="Andere">{t.s0.otherBrand}</option>
                </select>
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.s0.modell} error={errors.modell}>
                  <input className="field" value={v.modell} onChange={(e) => set('modell', e.target.value)} list="models" placeholder={t.s0.modellPh} aria-invalid={!!errors.modell} autoComplete="off" />
                  <datalist id="models">{(MODELS[v.marke] ?? []).map((m) => <option key={m} value={m} />)}</datalist>
                </Field>
                <Field label={t.s0.variante} optional={t.optional} hint={t.s0.varianteHint}>
                  <input className="field" value={v.variante} onChange={(e) => set('variante', e.target.value)} autoComplete="off" />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-[1fr_1fr_1.2fr] sm:gap-x-5">
                <Field label={t.s0.ez} error={errors.ez_jahr}>
                  <select className="field" value={v.ez_monat} onChange={(e) => set('ez_monat', e.target.value)} aria-label={t.s0.monthAria}>
                    <option value="">{t.s0.month}</option>
                    {t.months.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                  </select>
                </Field>
                <Field label={<span className="opacity-0">{t.s0.year}</span>}>
                  <select className="field" value={v.ez_jahr} onChange={(e) => set('ez_jahr', e.target.value)} aria-invalid={!!errors.ez_jahr} aria-label={t.s0.yearAria}>
                    <option value="">{t.s0.year}</option>
                    {YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                </Field>
                <div className="col-span-2 sm:col-span-1">
                  <Field label={t.s0.baujahr} optional={t.optional}>
                    <select className="field" value={v.baujahr} onChange={(e) => set('baujahr', e.target.value)}>
                      <option value="">{t.s0.baujahrSame}</option>
                      {YEARS.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </Field>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.s0.km} error={errors.km}>
                  <div className="relative">
                    <input className="field tnum pr-12" inputMode="numeric" value={fmt(v.km)} onChange={(e) => set('km', digits(e.target.value))} placeholder={t.s0.kmPh} aria-invalid={!!errors.km} />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted">km</span>
                  </div>
                </Field>
                <Field label={t.s0.leistung} optional={t.optional}>
                  <div className="flex gap-2">
                    <input className="field tnum" inputMode="numeric" value={v.leistung} onChange={(e) => set('leistung', digits(e.target.value, 4))} placeholder={t.s0.leistungPh[v.leistung_einheit]} />
                    <div className="flex shrink-0 rounded-[8px] border border-ink/20 bg-paper p-1">
                      {(['ps', 'kw'] as const).map((u) => (
                        <button key={u} type="button" onClick={() => set('leistung_einheit', u)}
                          className={`rounded-[6px] px-3 text-[14px] font-semibold uppercase transition ${v.leistung_einheit === u ? 'bg-ink text-white' : 'text-muted'}`}>{t.s0.unit[u]}</button>
                      ))}
                    </div>
                  </div>
                </Field>
              </div>
              <Field label={t.s0.kraftstoff} error={errors.kraftstoff} group>
                <Radios name="kraftstoff" options={FUELS} value={v.kraftstoff} onChange={(x) => set('kraftstoff', x)} lang={lang} />
              </Field>
              <Field label={t.s0.getriebe} error={errors.getriebe} group>
                <Radios name="getriebe" options={GEARBOXES} value={v.getriebe} onChange={(x) => set('getriebe', x)} lang={lang} />
              </Field>
            </Step>
          )}

          {step === 1 && (
            <Step title={t.s1.title} sub={t.s1.sub}>
              <Field label={t.s1.zustand} error={errors.zustand} group>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {CONDITIONS.map((c) => (
                    <label key={c.v} className={`flex cursor-pointer items-start gap-3 rounded-[8px] border p-4 transition ${v.zustand === c.v ? 'border-ink bg-paper ring-1 ring-ink' : 'border-ink/20 bg-white hover:border-ink/50'}`}>
                      <input type="radio" name="zustand" className="sr-only" checked={v.zustand === c.v} onChange={() => set('zustand', c.v)} />
                      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 ${v.zustand === c.v ? 'border-ink bg-ink' : 'border-ink/30'}`}>
                        {v.zustand === c.v && <span className="size-1.5 rounded-full bg-white" />}
                      </span>
                      <span>
                        <span className="block font-semibold">{c[lang]}</span>
                        <span className="text-[14px] text-muted">{t.s1.conditionHints[c.v] ?? c.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </Field>
              <Field label={t.s1.fahrbereit} optional={t.optional} group>
                <Radios name="fahrbereit" options={t.s1.yesNo} value={v.fahrbereit} onChange={(x) => set('fahrbereit', x)} lang={lang} />
              </Field>
              <Field label={t.s1.schaeden} error={errors.schaeden} hint={t.s1.schaedenHint} group>
                <div className="flex flex-wrap gap-2">
                  {DAMAGES.map((d) => {
                    const on = v.schaeden.includes(d.v)
                    return (
                      <label key={d.v} className="chip">
                        <input type="checkbox" checked={on} onChange={() => {
                          let s = on ? v.schaeden.filter((x) => x !== d.v) : [...v.schaeden, d.v]
                          if (!on && d.v === 'keine') s = ['keine']
                          else if (!on) s = s.filter((x) => x !== 'keine')
                          set('schaeden', s)
                        }} />
                        {on && <Check width={15} height={15} />}
                        {d[lang]}
                      </label>
                    )
                  })}
                </div>
              </Field>
              {v.schaeden.some((s) => s !== 'keine') && (
                <Field label={t.s1.schaedenText} optional={t.optional}>
                  <textarea className="field min-h-24" value={v.schaeden_text} onChange={(e) => set('schaeden_text', e.target.value)} placeholder={t.s1.schaedenTextPh} />
                </Field>
              )}
              <Field label={t.s1.pickerl} error={errors.pickerl} group>
                <div className="flex flex-wrap items-center gap-3">
                  <Radios name="pickerl" options={PICKERL} value={v.pickerl} onChange={(x) => set('pickerl', x)} lang={lang} />
                  {v.pickerl === 'gueltig' && (
                    <label className="flex items-center gap-2 text-[14px]">
                      {t.s1.pickerlBis}
                      <input type="month" className="field !w-auto !py-2" value={v.pickerl_bis} onChange={(e) => set('pickerl_bis', e.target.value)} />
                    </label>
                  )}
                </div>
              </Field>
              <Field label={t.s1.beschreibung} optional={t.optional} hint={t.s1.beschreibungHint}>
                <textarea className="field min-h-32" value={v.beschreibung} onChange={(e) => set('beschreibung', e.target.value)} />
              </Field>
              <Field label={t.s1.preis} error={errors.preis}>
                <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto]">
                  <div className="relative">
                    <input className="field tnum pr-10 text-lg font-semibold disabled:bg-paper disabled:text-muted" inputMode="numeric" disabled={v.angebot}
                      value={fmt(v.preis)} onChange={(e) => set('preis', digits(e.target.value))} placeholder={t.s1.preisPh} aria-invalid={!!errors.preis} />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-muted">€</span>
                  </div>
                  <label className="chip">
                    <input type="checkbox" checked={v.angebot} onChange={(e) => (set('angebot', e.target.checked), setErrors((x) => ({ ...x, preis: undefined })))} />
                    {v.angebot && <Check width={15} height={15} />} {t.s1.angebot}
                  </label>
                </div>
              </Field>
            </Step>
          )}

          {step === 2 && (
            <Step title={t.s2.title} sub={t.s2.sub}>
              <label
                onDragOver={(e) => (e.preventDefault(), setDrag(true))}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => (e.preventDefault(), setDrag(false), addFiles(e.dataTransfer.files))}
                className={`relative flex cursor-pointer flex-col items-center justify-center rounded-[12px] border-2 border-dashed px-6 py-12 text-center transition ${
                  drag ? 'border-rot bg-rot-soft' : 'border-ink/15 bg-paper hover:border-ink/40'
                } ${photos.length >= MAX_PHOTOS ? 'pointer-events-none opacity-50' : ''}`}
              >
                <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => (e.target.files && addFiles(e.target.files), (e.target.value = ''))} />
                <Upload width={30} height={30} className="text-ink" />
                <span className="mt-4 text-[19px] font-semibold">{t.s2.drop}</span>
                <span className="mt-1 text-[15px] text-muted">{t.s2.dropHint}</span>
                <span className="tnum mt-4 text-[14px] font-semibold">{t.s2.count(photos.length)}</span>
              </label>
              {errors.fotos && <p className="err" data-error>{errors.fotos}</p>}

              {photos.length > 0 && (
                <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                  {photos.map((p, i) => (
                    <li key={p.id} className="group relative aspect-[4/3] overflow-hidden rounded-[8px] bg-paper-2">
                      {p.state === 'ok' && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.url} alt={t.s2.alt(i + 1)} className="size-full object-cover" />
                      )}
                      {p.state === 'busy' && <span className="absolute inset-0 grid place-items-center"><span className="size-6 animate-spin rounded-full border-2 border-ink/20 border-t-rot" /></span>}
                      {p.state === 'err' && <span className="absolute inset-0 grid place-items-center p-2 text-center text-[11px] font-medium text-rot">{t.s2.unreadable}</span>}
                      {i === 0 && p.state === 'ok' && <span className="absolute left-1.5 top-1.5 rounded-[4px] bg-ink px-1.5 py-0.5 text-[11px] font-semibold text-white">{t.s2.cover}</span>}
                      <div className="absolute inset-x-1.5 bottom-1.5 flex justify-end gap-1 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
                        {i > 0 && p.state === 'ok' && (
                          <button type="button" onClick={() => makeCover(p.id)} className="rounded-[4px] bg-white px-2 py-1 text-[11px] font-semibold">{t.s2.makeCover}</button>
                        )}
                        <button type="button" onClick={() => removePhoto(p.id)} className="grid size-7 place-items-center rounded-[4px] bg-white" aria-label={t.s2.remove}>
                          <Trash width={14} height={14} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="rounded-[8px] bg-paper p-5">
                <p className="flex items-center gap-2 text-[15px] font-semibold"><Camera width={18} /> {t.s2.shots}</p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[14.5px] text-ink/75 sm:grid-cols-4">
                  {shots.map((s, i) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className={`tnum grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${i < okPhotos ? 'bg-ink text-white' : 'bg-white'}`}>{i < okPhotos ? <Check width={11} height={11} /> : i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              {photos.length === 0 && (
                <p className="text-[15px] text-muted">{t.s2.none}</p>
              )}
            </Step>
          )}

          {step === 3 && (
            <Step title={t.s3.title} sub={t.s3.sub}>
              <Field label={t.s3.name} error={errors.name}>
                <input className="field" value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" aria-invalid={!!errors.name} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.s3.telefon} error={errors.telefon}>
                  <input className="field tnum" type="tel" value={v.telefon} onChange={(e) => set('telefon', e.target.value)} autoComplete="tel" placeholder="+43 …" aria-invalid={!!errors.telefon} />
                </Field>
                <Field label={t.s3.email} error={errors.email}>
                  <input className="field" type="email" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" aria-invalid={!!errors.email} />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                <Field label={t.s3.plz} error={errors.plz}>
                  <input className="field tnum" inputMode="numeric" value={v.plz} onChange={(e) => set('plz', digits(e.target.value, 4))} autoComplete="postal-code" placeholder="1100" aria-invalid={!!errors.plz} />
                </Field>
                <Field label={t.s3.ort} error={errors.ort}>
                  <input className="field" value={v.ort} onChange={(e) => set('ort', e.target.value)} autoComplete="address-level2" placeholder={t.s3.ortPh} aria-invalid={!!errors.ort} />
                </Field>
              </div>
              <Field label={t.s3.kontaktart} group>
                <Radios name="kontaktart" options={CONTACT_METHODS} value={v.kontaktart} onChange={(x) => set('kontaktart', x)} lang={lang} />
              </Field>
              <label className={`flex cursor-pointer items-start gap-3 rounded-[8px] border p-4 text-[15px] leading-relaxed ${errors.datenschutz ? 'border-rot bg-rot-soft' : 'border-line'}`} data-error={errors.datenschutz ? '' : undefined}>
                <input type="checkbox" className="mt-1 size-4 accent-[#121417]" checked={v.datenschutz} onChange={(e) => set('datenschutz', e.target.checked)} />
                <span>
                  {t.s3.privacy[0]}<Link href={href(lang, '/datenschutz')} target="_blank" className="font-semibold underline decoration-rot underline-offset-4">{t.s3.privacy[1]}</Link>{t.s3.privacy[2]}
                </span>
              </label>
              {errors.form && <p className="rounded-[8px] bg-rot-soft px-4 py-3 text-[15px] font-medium text-rot-2" data-error>{errors.form}</p>}
            </Step>
          )}

          <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-6">
            {step > 0 ? (
              <button type="button" onClick={back} className="btn btn-ghost !px-5" disabled={sending}>
                <ArrowLeft width={18} /> {t.back}
              </button>
            ) : <span />}
            {step < 3 ? (
              <button type="button" onClick={next} className="btn btn-ink !px-7">
                {t.next} <ArrowRight width={18} />
              </button>
            ) : (
              <button type="button" onClick={submit} disabled={sending} className="btn btn-rot relative min-w-[220px] overflow-hidden !px-7 disabled:opacity-90">
                {sending && <span className="absolute inset-y-0 left-0 bg-rot-2 transition-all" style={{ width: `${progress}%` }} />}
                <span className="relative inline-flex items-center gap-2">
                  {sending ? (progress < 100 ? t.sending(progress) : t.processing) : <>{t.submit} <ArrowRight width={18} /></>}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Sažetak */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="card overflow-hidden">
              {photos.find((p) => p.state === 'ok') ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photos.find((p) => p.state === 'ok')!.url} alt="" className="aspect-[16/10] w-full object-cover" />
              ) : (
                <div className="grid aspect-[16/10] place-items-center bg-paper">
                  <Plate size="md" text={plateText.trim().toUpperCase()} />
                </div>
              )}
              <div className="p-5">
                <p className="text-[14px] text-muted">{t.aside.vehicle}</p>
                <p className="mt-0.5 text-[20px] font-semibold leading-tight">
                  {v.marke || v.modell ? `${lang === 'bs' && v.marke === 'Andere' ? t.s0.otherBrand : v.marke} ${v.modell}`.trim() : t.aside.empty}
                </p>
                {v.variante && <p className="text-[15px] text-ink/65">{v.variante}</p>}
                <dl className="mt-4 divide-y divide-line border-t border-line text-[15px]">
                  {[
                    [t.aside.ez, v.ez_jahr ? `${v.ez_monat ? String(v.ez_monat).padStart(2, '0') + '/' : ''}${v.ez_jahr}` : '–'],
                    [t.aside.km, v.km ? `${fmt(v.km)} km` : '–'],
                    [t.aside.kraftstoff, label(FUELS, v.kraftstoff, lang)],
                    [t.aside.getriebe, label(GEARBOXES, v.getriebe, lang)],
                    [t.aside.zustand, label(CONDITIONS, v.zustand, lang)],
                    [t.aside.fotos, t.aside.fotosVal(okPhotos)],
                    [t.aside.preis, v.angebot ? t.aside.angebot : v.preis ? `${fmt(v.preis)} €` : '–'],
                  ].map(([k, val]) => (
                    <div key={k} className="flex justify-between gap-4 py-2">
                      <dt className="text-muted">{k}</dt>
                      <dd className="tnum truncate text-right font-medium">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p className="mt-5 flex items-start gap-3 px-1 text-[14.5px] leading-relaxed text-ink/70">
              <Lock width={18} height={18} className="mt-0.5 shrink-0 text-ink" />
              <span>{t.aside.privacy}</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Step({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="display text-[28px] md:text-[32px]">{title}</h2>
      <p className="mt-1.5 text-[16px] text-ink/65">{sub}</p>
      <div className="mt-8 space-y-6">{children}</div>
    </div>
  )
}

function Field({ label, children, error, hint, optional, group }: {
  /** `optional` je tekst oznake, npr. „(optional)“. */
  label: React.ReactNode; children: React.ReactNode; error?: string; hint?: string; optional?: string; group?: boolean
}) {
  const Tag = group ? 'fieldset' : 'label'
  const Lbl = group ? 'legend' : 'span'
  return (
    <Tag className="block min-w-0" {...(error ? { 'data-error': '' } : {})}>
      <Lbl className="label">
        {label} {optional && <span className="font-normal text-muted">{optional}</span>}
      </Lbl>
      {children}
      {error ? <p className="err">{error}</p> : hint ? <p className="hint">{hint}</p> : null}
    </Tag>
  )
}

function Radios({ name, options, value, onChange, lang }: { name: string; options: readonly Opt[]; value: string; onChange: (v: string) => void; lang: Lang }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o.v} className="chip">
          <input type="radio" name={name} checked={value === o.v} onChange={() => onChange(o.v)} />
          {o[lang]}
        </label>
      ))}
    </div>
  )
}

function Success({ ref_, name, kontaktart, lang, t }: { ref_: string; name: string; kontaktart: string; lang: Lang; t: FormText }) {
  const via = t.done.via[kontaktart] ?? t.done.via.telefon
  return (
    <div className="card max-w-3xl p-8 md:p-12">
      <span className="grid size-12 place-items-center rounded-full bg-ink text-white">
        <Check width={24} height={24} strokeWidth={2.4} />
      </span>
      <h2 className="display mt-6 text-[36px] md:text-[44px]">{t.done.thanks(name ? name.split(' ')[0] : '')}</h2>
      <p className="mt-4 text-[18px] leading-relaxed text-ink/75">{t.done.text(ui(lang).site.responseTime, via)}</p>
      <p className="mt-4 text-[16px] leading-relaxed text-ink/75">{t.done.mail}</p>
      <p className="mt-8 text-[15px] text-muted">{t.done.ref}</p>
      <p className="display tnum text-[30px]">{ref_}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(t.done.waText(ref_))}`} target="_blank" rel="noopener" className="btn btn-ghost">
          <Whatsapp width={18} height={18} /> {t.done.wa}
        </a>
        <Link href={href(lang, '/')} className="btn btn-ink">{t.done.home}</Link>
      </div>
    </div>
  )
}
