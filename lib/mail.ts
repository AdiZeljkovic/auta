import 'server-only'
import nodemailer from 'nodemailer'
import { SITE } from './site'

/**
 * SMTP iz env varijabli. Bez SMTP_HOST se ništa ne šalje – zahtjevi su i
 * dalje sačuvani u bazi i vidljivi u admin panelu.
 */
function transport() {
  const host = process.env.SMTP_HOST
  if (!host) return null
  const port = Number(process.env.SMTP_PORT || 587)
  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  })
}

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Jezik e-mail obavijesti za administratore (NOTIFY_LANG=de za njemački). */
const ADMIN_LANG: 'bs' | 'de' = process.env.NOTIFY_LANG === 'de' ? 'de' : 'bs'

type Lead = {
  id: number
  ref: string
  marke: string
  modell: string
  ez_jahr: number
  km: number
  preis: number | null
  plz: string
  ort: string
  name: string
  telefon: string
  email: string
  kontaktart: string | null
  lang: 'de' | 'bs'
  fotos: number
  token: string
}

const A = {
  bs: {
    subject: 'Novi zahtjev', vehicle: 'Vozilo', ez: 'Prva registracija', km: 'Kilometraža', price: 'Željena cijena', noPrice: 'traži ponudu', loc: 'Lokacija', photos: 'Fotografije',
    owner: 'Vlasnik', phone: 'Telefon', email: 'E-mail', contact: 'Kontakt', lang: 'Jezik', langDe: 'njemački', langBs: 'bosanski', open: 'Otvori zahtjev u panelu',
    dup: 'Pažnja: isti telefon ili e-mail već postoji u zahtjevima', morePhotos: 'Nove fotografije', morePhotosText: (n: number, v: string) => `Prodavač je poslao ${n} novih fotografija za ${v}.`,
  },
  de: {
    subject: 'Neue Anfrage', vehicle: 'Fahrzeug', ez: 'Erstzulassung', km: 'Kilometerstand', price: 'Wunschpreis', noPrice: 'möchte Angebot', loc: 'Ort', photos: 'Fotos',
    owner: 'Verkäufer', phone: 'Telefon', email: 'E-Mail', contact: 'Kontakt', lang: 'Sprache', langDe: 'Deutsch', langBs: 'Bosnisch', open: 'Anfrage in der Verwaltung öffnen',
    dup: 'Achtung: gleiche Telefonnummer oder E-Mail bereits in Anfragen', morePhotos: 'Neue Fotos', morePhotosText: (n: number, v: string) => `Der Verkäufer hat ${n} neue Fotos zu ${v} gesendet.`,
  },
}

function button(url: string, label: string) {
  return `<p style="margin:22px 0"><a href="${esc(url)}" style="background:#121417;color:#fff;padding:12px 18px;text-decoration:none;border-radius:8px;font-weight:bold">${esc(label)}</a></p>`
}

export async function notifyAdmin(lead: Lead, duplicates: string[] = []) {
  const t = transport()
  const to = process.env.NOTIFY_EMAIL
  if (!t || !to) return
  const L = A[ADMIN_LANG]
  const url = `${SITE.url}/admin/zahtjevi/${lead.id}`
  const rows: [string, string][] = [
    [L.vehicle, `${lead.marke} ${lead.modell}`],
    [L.ez, String(lead.ez_jahr)],
    [L.km, `${lead.km.toLocaleString('de-AT')} km`],
    [L.price, lead.preis ? `${lead.preis.toLocaleString('de-AT')} €` : L.noPrice],
    [L.loc, `${lead.plz} ${lead.ort}`],
    [L.photos, String(lead.fotos)],
    [L.owner, lead.name],
    [L.phone, lead.telefon],
    [L.email, lead.email],
    [L.contact, lead.kontaktart ?? '–'],
    [L.lang, lead.lang === 'bs' ? L.langBs : L.langDe],
  ]
  const dup = duplicates.length ? `${L.dup}: ${duplicates.join(', ')}` : ''
  await t.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject: `${dup ? '⚠ ' : ''}${L.subject} ${lead.ref}: ${lead.marke} ${lead.modell} (${lead.ez_jahr})`,
    text: `${dup ? dup + '\n\n' : ''}${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${L.open}: ${url}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px">
      <p style="font-size:13px;color:#666;margin:0 0 6px">${esc(L.subject)} · ${esc(lead.ref)}</p>
      <h2 style="margin:0 0 16px;font-size:22px">${esc(lead.marke)} ${esc(lead.modell)}</h2>
      ${dup ? `<p style="background:#fff4e0;border:1px solid #f0c674;padding:10px 12px;border-radius:8px;font-size:14px;margin:0 0 16px"><b>${esc(dup)}</b></p>` : ''}
      <table style="border-collapse:collapse;width:100%;font-size:14px">${rows
        .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;border-bottom:1px solid #eee">${esc(k)}</td><td style="padding:6px 0;border-bottom:1px solid #eee"><b>${esc(v)}</b></td></tr>`)
        .join('')}</table>
      ${button(url, L.open)}
    </div>`,
  })
}

export async function notifyAdminPhotos(a: { id: number; ref: string; marke: string; modell: string }, n: number) {
  const t = transport()
  const to = process.env.NOTIFY_EMAIL
  if (!t || !to) return
  const L = A[ADMIN_LANG]
  const url = `${SITE.url}/admin/zahtjevi/${a.id}`
  const text = L.morePhotosText(n, `${a.marke} ${a.modell} (${a.ref})`)
  await t.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject: `${L.morePhotos}: ${a.ref} ${a.marke} ${a.modell}`,
    text: `${text}\n\n${L.open}: ${url}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px"><p style="font-size:15px">${esc(text)}</p>${button(url, L.open)}</div>`,
  })
}

const S = {
  de: (l: Lead, link: string) => ({
    subject: `Ihre Anfrage ${l.ref} ist eingegangen, ${SITE.name}`,
    text: `Hallo ${l.name},

vielen Dank für Ihre Anfrage zu Ihrem ${l.marke} ${l.modell}. Wir haben Ihre Angaben${l.fotos ? ` und ${l.fotos} Fotos` : ''} erhalten und melden uns ${SITE.responseTime}.

Ihre Anfragenummer: ${l.ref}

Möchten Sie später noch Fotos nachreichen? Das geht hier, ohne neues Formular:
${link}

Ihre Daten sind nicht öffentlich sichtbar und werden nicht an Dritte weitergegeben.

Freundliche Grüße
${SITE.name}
${SITE.contact.phoneDisplay} · ${SITE.contact.email}`,
  }),
  bs: (l: Lead, link: string) => ({
    subject: `Vaš upit ${l.ref} je zaprimljen, ${SITE.name}`,
    text: `Dobar dan ${l.name},

hvala Vam na upitu za Vaš ${l.marke} ${l.modell}. Primili smo Vaše podatke${l.fotos ? ` i ${l.fotos} fotografija` : ''} i javit ćemo Vam se u roku od 24 sata.

Broj Vašeg upita: ${l.ref}

Želite li kasnije poslati još fotografija? To možete ovdje, bez novog formulara:
${link}

Vaši podaci nisu javno vidljivi i ne prosljeđujemo ih trećim licima.

Srdačan pozdrav
${SITE.name}
${SITE.contact.phoneDisplay} · ${SITE.contact.email}`,
  }),
}

export async function confirmSeller(lead: Lead) {
  const t = transport()
  if (!t || process.env.SEND_CONFIRMATION === 'false') return
  const link = uploadLink(lead.token, lead.lang)
  const m = S[lead.lang === 'bs' ? 'bs' : 'de'](lead, link)
  await t.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: lead.email,
    replyTo: SITE.contact.email,
    subject: m.subject,
    text: m.text,
  })
}

/** Javni link za dodatne fotografije (njemački na korijenu, bosanski pod /bs). */
export function uploadLink(token: string, lang: 'de' | 'bs') {
  return `${SITE.url}${lang === 'bs' ? '/bs' : ''}/fotos/${token}`
}
