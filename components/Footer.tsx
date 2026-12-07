import Link from 'next/link'
import { articlesIn, topicsIn } from '@/lib/i18n/content'
import type { Lang } from '@/lib/i18n/lang'
import { localHref, placeName, topicShort } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { CITIES, STATES } from '@/lib/locations'
import { NAV, SITE, whatsappLink } from '@/lib/site'
import { Plate } from './Plate'

const T = {
  de: {
    about: 'Wir kaufen Gebrauchtwagen von privat in ganz Österreich. Ohne Inserat, kostenlos und unverbindlich.',
    phone: 'Telefon',
    email: 'E-Mail',
    hours: 'Erreichbar',
    service: 'Service',
    sell: 'Auto verkaufen',
    states: 'Bundesländer',
    cities: 'Städte',
    allRegions: 'Alle Regionen',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },
  bs: {
    about: 'Otkupljujemo polovne automobile od privatnih lica u cijeloj Austriji. Bez oglasa, besplatno i bez obaveze.',
    phone: 'Telefon',
    email: 'E-mail',
    hours: 'Dostupni smo',
    service: 'Usluga',
    sell: 'Prodaja auta',
    states: 'Savezne pokrajine',
    cities: 'Gradovi',
    allRegions: 'Sve regije',
    imprint: 'Impressum',
    privacy: 'Zaštita podataka',
  },
} as const

export function Footer({ lang }: { lang: Lang }) {
  const year = new Date().getFullYear()
  const t = T[lang]
  const u = ui(lang)
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.15fr_1fr_1fr]">
        <div>
          <Plate size="md" lang={lang} />
          <p className="mt-5 max-w-xs text-[16px] leading-relaxed text-white/65">{t.about}</p>
          <dl className="mt-6 grid gap-1.5 text-[16px]">
            <div><dt className="sr-only">{t.phone}</dt><dd><a href={`tel:${SITE.contact.phone}`} className="tnum font-semibold hover:underline">{SITE.contact.phoneDisplay}</a></dd></div>
            <div><dt className="sr-only">{t.email}</dt><dd><a href={`mailto:${SITE.contact.email}`} className="text-white/80 hover:underline">{SITE.contact.email}</a></dd></div>
            <div><dt className="sr-only">WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noopener" className="text-white/80 hover:underline">WhatsApp</a></dd></div>
            <div><dt className="sr-only">{t.hours}</dt><dd className="text-white/50">{u.site.hours}</dd></div>
          </dl>
        </div>
        <Col title={t.service}>
          <L href={localHref(lang, '/auto-verkaufen')}>{u.cta}</L>
          {NAV.map((n) => <L key={n.href} href={localHref(lang, n.href)}>{u.nav[n.href] ?? n.label}</L>)}
        </Col>
        <Col title={t.sell}>
          {topicsIn(lang).map((x) => <L key={x.slug} href={localHref(lang, `/${x.slug}`)}>{topicShort(x, lang)}</L>)}
          {articlesIn(lang).map((a) => <L key={a.slug} href={localHref(lang, `/ratgeber/${a.slug}`)}>{a.h1}</L>)}
        </Col>
        <Col title={t.states}>
          {STATES.map((s) => <L key={s.slug} href={localHref(lang, `/autoankauf/${s.slug}`)}>{placeName(s.slug, lang)}</L>)}
        </Col>
        <Col title={t.cities}>
          {CITIES.slice(0, 9).map((s) => <L key={s.slug} href={localHref(lang, `/autoankauf/${s.slug}`)}>{placeName(s.slug, lang)}</L>)}
          <L href={localHref(lang, '/autoankauf')}>{t.allRegions}</L>
        </Col>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[14px] text-white/50 max-md:pb-28 md:flex-row md:items-center md:justify-between">
          <p>© {year} {SITE.name}</p>
          <div className="flex gap-6">
            <Link href={localHref(lang, '/impressum')} className="hover:text-white">{t.imprint}</Link>
            <Link href={localHref(lang, '/datenschutz')} className="hover:text-white">{t.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-[15px] font-semibold text-white">{title}</p>
      <ul className="grid gap-2 text-[15px]">{children}</ul>
    </div>
  )
}
function L({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-white/60 transition-colors hover:text-white">{children}</Link>
    </li>
  )
}
