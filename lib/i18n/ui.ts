// Zajednički tekstovi javne stranice (DE/BS). Tekstovi pojedinih stranica i
// komponenti stoje uz njih (lokalni `T = { de, bs }`), ovdje samo ono što dijele.
import { SITE } from '../site'
import type { Lang } from './lang'

const de = {
  meta: {
    title: `Auto verkaufen in Österreich ohne Inserat | ${SITE.name}`,
    description:
      'Auto verkaufen ohne öffentliches Inserat: Fahrzeugdaten und bis zu 15 Fotos online senden, persönliches Angebot erhalten. Kostenlos und unverbindlich in ganz Österreich.',
    business: 'Ankauf von Gebrauchtwagen in ganz Österreich. Fahrzeug online anbieten, ohne öffentliches Inserat.',
  },
  skip: 'Zum Inhalt springen',
  home: 'Startseite',
  crumbHome: 'Start',
  nav: {
    '/so-funktionierts': "So funktioniert's",
    '/autoankauf': 'Regionen',
    '/ratgeber': 'Ratgeber',
    '/faq': 'FAQ',
    '/ueber-uns': 'Über uns',
    '/kontakt': 'Kontakt',
  } as Record<string, string>,
  mainNav: 'Hauptnavigation',
  mobileNav: 'Mobile Navigation',
  menuOpen: 'Menü öffnen',
  menuClose: 'Menü schließen',
  cta: 'Auto anbieten',
  langSwitch: 'Sprache',
  langName: { de: 'Deutsch', bs: 'Bosanski' },
  site: { claim: SITE.claim as string, hours: SITE.contact.hours as string, responseTime: SITE.responseTime as string, country: 'Österreich' },
  notFound: { title: 'Seite nicht gefunden', text: 'Diese Adresse gibt es nicht oder nicht mehr.', offer: 'Auto anbieten', home: 'Zur Startseite' },
}

export type UI = typeof de

const bs: UI = {
  meta: {
    title: `Prodajte auto u Austriji bez oglasa | ${SITE.name}`,
    description:
      'Prodaja auta bez javnog oglasa: pošaljite podatke o vozilu i do 15 fotografija online i dobijte ličnu ponudu. Besplatno i bez obaveze u cijeloj Austriji.',
    business: 'Otkup polovnih automobila u cijeloj Austriji. Ponudite vozilo online, bez javnog oglasa.',
  },
  skip: 'Preskoči na sadržaj',
  home: 'Početna',
  crumbHome: 'Početna',
  nav: {
    '/so-funktionierts': 'Kako funkcioniše',
    '/autoankauf': 'Regije',
    '/ratgeber': 'Savjeti',
    '/faq': 'Pitanja',
    '/ueber-uns': 'O nama',
    '/kontakt': 'Kontakt',
  },
  mainNav: 'Glavna navigacija',
  mobileNav: 'Mobilna navigacija',
  menuOpen: 'Otvori meni',
  menuClose: 'Zatvori meni',
  cta: 'Ponudite auto',
  langSwitch: 'Jezik',
  langName: { de: 'Deutsch', bs: 'Bosanski' },
  site: { claim: 'Otkup auta u cijeloj Austriji', hours: 'Pon–Sub, 8–20 h', responseTime: 'u roku od 24 sata', country: 'Austrija' },
  notFound: { title: 'Stranica nije pronađena', text: 'Ova adresa ne postoji ili više ne postoji.', offer: 'Ponudite auto', home: 'Na početnu' },
}

const UI_DICT: Record<Lang, UI> = { de, bs }
export const ui = (lang: Lang): UI => UI_DICT[lang] ?? de
