// Sadržaj (teme, FAQ, članci, lokacije) u traženom jeziku.
// Njemački izvor je u lib/content.ts, lib/ratgeber.ts, lib/locations.ts;
// bosanski prijevodi u *.bs.ts, vezani po slugu (FAQ i foto-lista po redoslijedu).
import { FAQ, PHOTO_SHOTS, STEPS, TOPICS, type QA, type Topic } from '../content'
import { FAQ_BS, PHOTO_SHOTS_BS, TOPICS_BS } from '../content.bs'
import { LOCATIONS, type Location } from '../locations'
import { LOCATIONS_BS } from '../locations.bs'
import { ARTICLES, type Article } from '../ratgeber'
import { ARTICLES_BS } from '../ratgeber.bs'
import type { Lang } from './lang'

/** Tema s tekstovima u jeziku `lang` (slug, foto, izvori ostaju isti). */
export function topicIn(t: Topic, lang: Lang): Topic {
  const b = lang === 'bs' ? TOPICS_BS[t.slug] : undefined
  return b ? { ...t, ...b } : t
}
export const topicsIn = (lang: Lang) => TOPICS.map((t) => topicIn(t, lang))

export const faqIn = (lang: Lang): QA[] => (lang === 'bs' ? FAQ.map((q, i) => FAQ_BS[i] ?? q) : FAQ)

export const photoShotsIn = (lang: Lang) => (lang === 'bs' ? PHOTO_SHOTS.map((p, i) => PHOTO_SHOTS_BS[i] ?? p) : PHOTO_SHOTS)

const STEPS_BS = [
  { t: 'Unesite podatke o vozilu', d: 'Marka, model, prva registracija, kilometraža. Nekoliko klikova, bez stručnog znanja.' },
  { t: 'Pošaljite fotografije', d: 'Do 15 fotografija direktno s mobitela. Automatski se smanjuju i brzo šalju.' },
  { t: 'Pošaljite, bez javnog oglasa', d: 'Vaš upit stiže šifrovano direktno nama. Bez oglasa, bez prosljeđivanja trećim licima.' },
  { t: 'Lični odgovor', d: 'Javljamo se u roku od 24 sata, pozivom, putem WhatsAppa ili e-mailom, kako Vam odgovara.' },
]
export const stepsIn = (lang: Lang) => (lang === 'bs' ? STEPS.map((s, i) => ({ ...s, ...STEPS_BS[i] })) : STEPS)

export function articleIn(a: Article, lang: Lang): Article {
  const b = lang === 'bs' ? ARTICLES_BS[a.slug] : undefined
  return b ? { ...a, ...b } : a
}
export const articlesIn = (lang: Lang) => ARTICLES.map((a) => articleIn(a, lang))

export function locationIn(l: Location, lang: Lang): Location {
  const b = lang === 'bs' ? LOCATIONS_BS[l.slug] : undefined
  return b ? { ...l, ...b } : l
}
export const locationsIn = (lang: Lang) => LOCATIONS.map((l) => locationIn(l, lang))
/** Samo ime mjesta/regije u jeziku (Wien → Beč). */
export const locName = (slug: string, lang: Lang) => (lang === 'bs' ? LOCATIONS_BS[slug]?.name : undefined) ?? LOCATIONS.find((l) => l.slug === slug)?.name ?? slug

/** Datum u jeziku: 7. Dezember 2026 / 7. decembar 2026. */
export const formatDateIn = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === 'bs' ? 'bs-BA' : 'de-AT', { day: 'numeric', month: 'long', year: 'numeric' })
