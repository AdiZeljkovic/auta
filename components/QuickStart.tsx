'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { href } from '@/lib/i18n/lang'
import { useLang } from '@/lib/i18n/use-lang'
import { BRANDS, CURRENT_YEAR, MIN_YEAR, MODELS } from '@/lib/vehicle'
import { ArrowRight } from './Icons'

const T = {
  de: {
    aria: 'Auto anbieten, Schnellstart',
    marke: 'Marke',
    choose: 'Bitte wählen',
    other: 'Andere Marke',
    modell: 'Modell',
    modellPh: 'z. B. Golf',
    ez: 'Erstzulassung',
    year: 'Jahr',
    km: 'Kilometerstand',
    kmPh: 'z. B. 120.000',
    submit: 'Angebot anfordern',
  },
  bs: {
    aria: 'Ponudite auto, brzi početak',
    marke: 'Marka',
    choose: 'Odaberite',
    other: 'Druga marka',
    modell: 'Model',
    modellPh: 'npr. Golf',
    ez: 'Prva registracija',
    year: 'Godina',
    km: 'Kilometraža',
    kmPh: 'npr. 120.000',
    submit: 'Zatražite ponudu',
  },
}

/** Traka za brzi start: prva 4 polja, nastavak je puni formular s popunjenim podacima. */
export function QuickBar() {
  const lang = useLang()
  const t = T[lang]
  const router = useRouter()
  const [marke, setMarke] = useState('')
  const [modell, setModell] = useState('')
  const [jahr, setJahr] = useState('')
  const [km, setKm] = useState('')

  const go = (e: React.FormEvent) => {
    e.preventDefault()
    const q = new URLSearchParams()
    if (marke) q.set('marke', marke)
    if (modell) q.set('modell', modell)
    if (jahr) q.set('ez_jahr', jahr)
    if (km) q.set('km', km.replace(/\D/g, ''))
    router.push(`${href(lang, '/auto-verkaufen')}${q.size ? `?${q}` : ''}`)
  }

  const years = Array.from({ length: CURRENT_YEAR - MIN_YEAR + 1 }, (_, i) => CURRENT_YEAR - i)

  return (
    <form
      onSubmit={go}
      aria-label={t.aria}
      className="grid gap-4 rounded-[12px] border border-line bg-white p-5 shadow-[0_2px_4px_rgba(18,20,23,.04),0_12px_32px_-12px_rgba(18,20,23,.18)] sm:grid-cols-2 md:p-6 lg:grid-cols-[1.15fr_1.15fr_1fr_1fr_auto] lg:items-end"
    >
      <label className="block">
        <span className="label">{t.marke}</span>
        <select className="field" value={marke} onChange={(e) => (setMarke(e.target.value), setModell(''))}>
          <option value="">{t.choose}</option>
          {BRANDS.map((b) => (
            <option key={b}>{b}</option>
          ))}
          <option value="Andere">{t.other}</option>
        </select>
      </label>
      <label className="block">
        <span className="label">{t.modell}</span>
        <input
          className="field"
          placeholder={t.modellPh}
          value={modell}
          onChange={(e) => setModell(e.target.value)}
          list="qb-models"
          autoComplete="off"
        />
        <datalist id="qb-models">
          {(MODELS[marke] ?? []).map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>
      </label>
      <label className="block">
        <span className="label">{t.ez}</span>
        <select className="field" value={jahr} onChange={(e) => setJahr(e.target.value)}>
          <option value="">{t.year}</option>
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label">{t.km}</span>
        <span className="relative block">
          <input
            className="field tnum pr-11"
            inputMode="numeric"
            placeholder={t.kmPh}
            value={km}
            onChange={(e) => {
              const n = e.target.value.replace(/\D/g, '').slice(0, 7)
              setKm(n ? Number(n).toLocaleString('de-AT') : '')
            }}
          />
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[15px] text-muted">km</span>
        </span>
      </label>
      <button type="submit" className="btn btn-rot h-[50px] sm:col-span-2 lg:col-span-1">
        {t.submit} <ArrowRight width={18} />
      </button>
    </form>
  )
}
