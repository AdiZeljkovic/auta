/**
 * Zentrale Konfiguration der Website.
 *
 * ⚠ Alles, was mit TODO markiert ist, sind Platzhalter, die vor dem Livegang
 * durch die echten Daten des Auftraggebers ersetzt werden müssen
 * (Firmenname, Kontakt, Impressum-Angaben).
 */

export const SITE = {
  // TODO: Arbeitsname – durch den echten Marken-/Firmennamen ersetzen.
  name: 'Ankaufwerk',
  claim: 'Autoankauf in ganz Österreich',
  // Text auf dem Kennzeichen-Logo (Österreich-Kennzeichen: rot-weiß-rot).
  plate: 'ANKAUF',

  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),

  contact: {
    // TODO: echte Kontaktdaten
    phone: '+436600000000',
    phoneDisplay: '+43 660 000 00 00',
    whatsapp: '436600000000',
    email: 'office@ankaufwerk.at',
    hours: 'Mo–Sa, 8–20 Uhr',
  },

  // TODO: mit dem Auftraggeber abstimmen – wird auf der Website als Zusage genannt.
  responseTime: 'innerhalb von 24 Stunden',

  // TODO: Impressum-Angaben (§ 5 ECG, § 14 UGB bzw. § 63 GewO, § 25 MedienG)
  company: {
    legalName: '[Firmenwortlaut / Name des Inhabers]',
    legalForm: '[Rechtsform, z. B. Einzelunternehmen / GmbH]',
    street: '[Straße und Hausnummer]',
    zip: '[PLZ]',
    city: '[Ort]',
    country: 'Österreich',
    owner: '[Geschäftsführer / Inhaber]',
    register: '[Firmenbuchnummer, falls eingetragen]',
    court: '[Firmenbuchgericht, falls eingetragen]',
    uid: '[UID-Nummer, falls vorhanden]',
    trade: '[Gewerbewortlaut, z. B. Handelsgewerbe]',
    authority: '[Gewerbebehörde, z. B. Magistrat / Bezirkshauptmannschaft]',
    chamber: 'Wirtschaftskammer Österreich',
  },
} as const

export const NAV = [
  { href: '/so-funktionierts', label: "So funktioniert's" },
  { href: '/autoankauf', label: 'Regionen' },
  { href: '/ratgeber', label: 'Ratgeber' },
  { href: '/faq', label: 'FAQ' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/kontakt', label: 'Kontakt' },
] as const

export function absoluteUrl(path = '/') {
  return `${SITE.url}${path === '/' ? '' : path}`
}

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${SITE.contact.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}
