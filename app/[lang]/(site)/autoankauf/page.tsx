import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { AustriaMap } from '@/components/AustriaMap'
import { ArrowRight } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand, HeroActions, Process, SectionTitle } from '@/components/Sections'
import { locName } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { photoIn } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { CITIES, STATES, citiesOf } from '@/lib/locations'
import { PHOTOS, locationPhoto } from '@/lib/photos'
import { SITE } from '@/lib/site'

type Props = { params: Promise<{ lang: string }> }

const T = {
  de: {
    metaTitle: 'Autoankauf in ganz Österreich – alle Bundesländer & Städte',
    metaDescription:
      'Autoankauf in Wien, Niederösterreich, Oberösterreich, Steiermark, Tirol, Kärnten, Salzburg, Vorarlberg und Burgenland. Auto online anbieten, ohne Inserat.',
    title: 'Autoankauf in ganz Österreich',
    lead: 'Die Anfrage läuft online, egal wo Ihr Auto steht. Wählen Sie Ihr Bundesland oder Ihre Stadt für lokale Informationen.',
    mapCredit: 'Kartendaten: Statistik Austria, Flooh Perlot (CC BY 4.0)',
    oneProcess: 'Neun Bundesländer, ein Ablauf',
    oneProcessLead:
      'Ob Wien, Bregenz oder Eisenstadt: Sie schicken uns Daten und Fotos, wir melden uns mit einem Angebot. Die Besichtigung vereinbaren wir dort, wo es für Sie am einfachsten ist.',
    count: (states: number, cities: number) => `${states} Bundesländer, ${cities} Städte mit eigener Seite`,
    listTitle: 'Bundesländer und Städte',
    plz: 'PLZ',
    city: (name: string) => `Stadt ${name}`,
  },
  bs: {
    metaTitle: 'Otkup auta u cijeloj Austriji – sve pokrajine i gradovi',
    metaDescription:
      'Otkup auta u Beču, Donjoj Austriji, Gornjoj Austriji, Štajerskoj, Tirolu, Koruškoj, Salzburgu, Vorarlbergu i Gradišću. Ponudite auto online, bez oglasa.',
    title: 'Otkup auta u cijeloj Austriji',
    lead: 'Upit šaljete online, bez obzira na to gdje Vaš auto stoji. Izaberite svoju pokrajinu ili grad za lokalne informacije.',
    mapCredit: 'Podaci za kartu: Statistik Austria, Flooh Perlot (CC BY 4.0)',
    oneProcess: 'Devet pokrajina, jedan postupak',
    oneProcessLead:
      'Bilo da ste iz Beča, Bregenza ili Eisenstadta: pošaljite nam podatke i fotografije, a mi Vam se javljamo s ponudom. Pregled vozila dogovaramo tamo gdje je Vama najjednostavnije.',
    count: (states: number, cities: number) => `${states} pokrajina, ${cities} gradova s vlastitom stranicom`,
    listTitle: 'Pokrajine i gradovi',
    plz: 'Poštanski brojevi',
    city: (name: string) => `Grad ${name}`,
  },
} satisfies Record<Lang, unknown>

/** Ime bez dodatka za pokrajinu: 'Salzburg (Land)' → 'Salzburg', 'Salzburg (pokrajina)' → 'Salzburg'. */
const cleanName = (n: string) => n.replace(/ \((Land|pokrajina)\)$/, '')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang
  const tx = T[lang]
  return {
    title: tx.metaTitle,
    description: tx.metaDescription,
    alternates: alternates(lang, '/autoankauf'),
    openGraph: {
      type: 'website',
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      url: href(lang, '/autoankauf'),
      title: tx.metaTitle,
      description: tx.metaDescription,
    },
  }
}

export default async function RegionenPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const tx = T[lang]
  const crumbs = [{ href: '/autoankauf', label: ui(lang).nav['/autoankauf'] }]
  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={tx.title} lead={tx.lead} photo={photoIn(PHOTOS.pass, lang)} position="50% 50%">
        <HeroActions lang={lang} />
      </PageHero>

      <section className="wrap py-20 md:py-28">
        <div className="grid items-start gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div className="reveal">
            <AustriaMap labels />
            <p className="mt-3 text-[12px] text-muted">{tx.mapCredit}</p>
          </div>
          <div className="reveal [--d:120ms]">
            <SectionTitle lang={lang} title={tx.oneProcess} lead={tx.oneProcessLead} />
            <p className="mt-8 text-[15px] text-muted">{tx.count(STATES.length, CITIES.length)}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-20 md:py-28">
          <SectionTitle lang={lang} className="reveal" title={tx.listTitle} />
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {STATES.map((s, i) => {
              const cities = citiesOf(s.slug)
              const photo = photoIn(locationPhoto(s.slug, s.slug), lang)
              return (
                <li key={s.slug} className="reveal" style={{ '--d': `${(i % 3) * 80}ms` } as React.CSSProperties}>
                  <Link href={href(lang, `/autoankauf/${s.slug}`)} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-paper-2">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-4 flex items-center justify-between text-[22px] font-semibold group-hover:text-rot">
                      {cleanName(locName(s.slug, lang))}
                      <ArrowRight width={18} className="text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-rot" />
                    </p>
                  </Link>
                  <p className="tnum mt-0.5 text-[14px] text-muted">
                    {tx.plz} {s.plz}
                  </p>
                  {cities.length > 0 && (
                    <p className="mt-2.5 text-[16px]">
                      {cities.map((c, j) => (
                        <span key={c.slug}>
                          {j > 0 && <span className="text-ink/40">, </span>}
                          <Link href={href(lang, `/autoankauf/${c.slug}`)} className="text-ink/75 hover:text-ink hover:underline">
                            {s.name.startsWith(c.name) ? tx.city(locName(c.slug, lang)) : locName(c.slug, lang)}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <div className="bg-paper">
        <Process lang={lang} />
      </div>
      <ContactBand lang={lang} />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ ...c, href: href(lang, c.href) })))} />
    </>
  )
}
