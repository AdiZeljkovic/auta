const TZ = 'Europe/Vienna'

type L = 'de' | 'bs'

export function toDate(s: string) {
  // SQLite datetime('now') je UTC bez oznake zone.
  return new Date(s.includes('T') ? s : s.replace(' ', 'T') + 'Z')
}

export function fmtDate(s: string, withTime = true) {
  return toDate(s).toLocaleString('de-AT', {
    timeZone: TZ,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  })
}

const AGO = {
  bs: { now: 'upravo', min: (n: number) => `prije ${n} min`, h: (n: number) => `prije ${n} h`, y: 'jučer', d: (n: number) => `prije ${n} dana` },
  de: { now: 'gerade eben', min: (n: number) => `vor ${n} Min.`, h: (n: number) => `vor ${n} Std.`, y: 'gestern', d: (n: number) => `vor ${n} Tagen` },
}

export function ago(s: string, lang: L = 'bs') {
  const t = AGO[lang]
  const diff = (Date.now() - toDate(s).getTime()) / 1000
  if (diff < 60) return t.now
  if (diff < 3600) return t.min(Math.floor(diff / 60))
  if (diff < 86400) return t.h(Math.floor(diff / 3600))
  const d = Math.floor(diff / 86400)
  if (d === 1) return t.y
  if (d < 30) return t.d(d)
  return fmtDate(s, false)
}

export const num = (n: number | null | undefined) => (n == null ? '–' : n.toLocaleString('de-AT'))
export const eur = (n: number | null | undefined) => (n == null ? '–' : `${n.toLocaleString('de-AT')} €`)
export const kwPs = (kw: number | null, lang: L = 'bs') => (kw ? `${kw} kW / ${Math.round(kw / 0.7355)} ${lang === 'de' ? 'PS' : 'KS'}` : '–')
