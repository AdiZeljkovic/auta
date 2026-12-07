import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AustriaMap } from '@/components/AustriaMap'
import { Faq, faqJsonLd } from '@/components/Faq'
import { ArrowRight } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand, DamageSection, FaqSection, HeroActions, Process, TrustRow } from '@/components/Sections'
import { FAQ } from '@/lib/content'
import { faqIn, locationIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { photoIn } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { LOCATIONS, citiesOf, getLocation, type Location } from '@/lib/locations'
import { locationPhoto } from '@/lib/photos'
import { SITE, absoluteUrl } from '@/lib/site'

export const dynamicParams = false
export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ ort: l.slug }))
}

type Props = { params: Promise<{ lang: string; ort: string }> }

/** Ime bez dodatka za pokrajinu: 'Salzburg (Land)' → 'Salzburg', 'Salzburg (pokrajina)' → 'Salzburg'. */
const cleanName = (n: string) => n.replace(/ \((Land|pokrajina)\)$/, '')

// Njemački: „Autoankauf Wien“ + „in Wien“. Bosanski uvijek s lokativom: „Otkup auta u Beču“.
const T = {
  de: {
    metaTitle: (l: Location, n: string) => `Autoankauf ${n} – Auto verkaufen ${l.inName} ohne Inserat`,
    metaDescription: (l: Location) =>
      `Auto verkaufen ${l.inName}: Fahrzeugdaten und Fotos online senden, persönliches Angebot erhalten. Kostenlos, unverbindlich, ohne öffentliches Inserat.`,
    title: (l: Location, n: string) => `Autoankauf ${n}`,
    h2: (l: Location) => `Auto verkaufen ${l.inName}`,
    state: 'Bundesland',
    response: 'Rückmeldung',
    plz: 'Postleitzahlen',
    areasCity: 'Stadtteile und Umgebung',
    areasState: 'Städte und Bezirke',
    notListed: 'Ihr Ort ist nicht dabei? Wir nehmen Anfragen aus dem ganzen Bundesland entgegen.',
    mapCredit: 'Kartendaten: Statistik Austria, Flooh Perlot (CC BY 4.0)',
    process: (l: Location) => `So läuft der Verkauf ${l.inName} ab`,
    faqTitle: (l: Location) => `Fragen zum Autoankauf ${l.inName}`,
    more: (inName: string) => `Weitere Regionen ${inName}`,
    moreItem: (l: Location, n: string) => `Autoankauf ${n}`,
    allRegions: 'Alle Regionen',
    contact: (l: Location) => `Auto ${l.inName} verkaufen?`,
    serviceType: 'Gebrauchtwagenankauf',
    faq: (l: Location) => [
      {
        q: `Kaufen Sie Autos überall ${l.inName}?`,
        a: `Ja. Sie können uns Fahrzeuge ${l.inName} und aus der Umgebung anbieten, zum Beispiel aus ${l.areas.slice(0, 3).join(', ')}. Wie Besichtigung und Übergabe ablaufen, besprechen wir persönlich mit Ihnen.`,
      },
      {
        q: 'Muss ich mit dem Auto irgendwo hinfahren?',
        a: 'Nein. Die Anfrage läuft komplett online. Erst wenn unser Angebot für Sie passt, vereinbaren wir die nächsten Schritte direkt mit Ihnen.',
      },
    ],
  },
  bs: {
    metaTitle: (l: Location) => `Otkup auta ${l.inName} – prodajte auto bez oglasa`,
    metaDescription: (l: Location) =>
      `Prodajte auto ${l.inName}: pošaljite podatke o vozilu i fotografije online i dobijte ličnu ponudu. Besplatno, bez obaveze i bez javnog oglasa.`,
    title: (l: Location) => `Otkup auta ${l.inName}`,
    h2: (l: Location) => `Prodaja auta ${l.inName}`,
    state: 'Pokrajina',
    response: 'Odgovor',
    plz: 'Poštanski brojevi',
    areasCity: 'Gradski dijelovi i okolina',
    areasState: 'Gradovi i okruzi',
    notListed: 'Vašeg mjesta nema na listi? Primamo upite iz cijele pokrajine.',
    mapCredit: 'Podaci za kartu: Statistik Austria, Flooh Perlot (CC BY 4.0)',
    process: (l: Location) => `Ovako teče prodaja ${l.inName}`,
    faqTitle: (l: Location) => `Pitanja o otkupu auta ${l.inName}`,
    more: (inName: string) => `Druge regije ${inName}`,
    moreItem: (l: Location) => `Otkup auta ${l.inName}`,
    allRegions: 'Sve regije',
    contact: (l: Location) => `Prodajete auto ${l.inName}?`,
    serviceType: 'Otkup polovnih automobila',
    faq: (l: Location) => [
      {
        q: `Da li otkupljujete automobile svuda ${l.inName}?`,
        a: `Da. Možete nam ponuditi vozila ${l.inName} i iz okoline, na primjer iz ovih mjesta: ${l.areas.slice(0, 3).join(', ')}. Kako će teći pregled vozila i primopredaja, dogovaramo lično s Vama.`,
      },
      {
        q: 'Da li moram negdje voziti auto?',
        a: 'Ne. Upit šaljete potpuno online. Tek kada Vam naša ponuda odgovara, sljedeće korake dogovaramo direktno s Vama.',
      },
    ],
  },
} satisfies Record<Lang, unknown>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: lg, ort } = await params
  const lang = lg as Lang
  const base = getLocation(ort)
  if (!base) return {}
  const l = locationIn(base, lang)
  const n = cleanName(l.name)
  const tx = T[lang]
  const path = `/autoankauf/${l.slug}`
  const title = tx.metaTitle(l, n)
  const description = tx.metaDescription(l)
  return {
    title,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      type: 'website',
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      url: href(lang, path),
      title,
      description,
    },
  }
}

export default async function OrtPage({ params }: Props) {
  const { lang: lg, ort } = await params
  const lang = lg as Lang
  const base = getLocation(ort)
  if (!base) notFound()
  const tx = T[lang]
  const l = locationIn(base, lang)
  const n = cleanName(l.name)
  const state = locationIn(getLocation(l.state)!, lang)
  const siblings =
    l.kind === 'bundesland'
      ? citiesOf(l.slug).filter((c) => c.name !== base.name)
      : citiesOf(l.state).filter((c) => c.slug !== l.slug)
  const photo = photoIn(locationPhoto(l.slug, l.state), lang)

  const crumbs = [
    { href: '/autoankauf', label: ui(lang).nav['/autoankauf'] },
    ...(l.kind === 'stadt' ? [{ href: `/autoankauf/${state.slug}`, label: cleanName(state.name) }] : []),
    { href: `/autoankauf/${l.slug}`, label: n },
  ]

  // Opšta pitanja biramo po njemačkom tekstu, prikazujemo ih u jeziku stranice.
  const general = faqIn(lang).filter((_, i) => /kostet|inseriert|Welche Autos/i.test(FAQ[i].q))
  const localFaq = [...tx.faq(l), ...general]

  const more = [
    ...(l.kind === 'stadt' ? [{ ...state, name: cleanName(state.name) }] : []),
    ...siblings.map((s) => locationIn(s, lang)),
  ]

  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={tx.title(l, n)} lead={l.intro} photo={photo}>
        <HeroActions lang={lang} />
        <div className="mt-7 hidden md:block">
          <TrustRow lang={lang} dark />
        </div>
      </PageHero>

      <section className="wrap py-20 md:py-28">
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="reveal">
            <h2 className="h2 max-w-[18ch]">{tx.h2(l)}</h2>
            <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink/75">{l.local}</p>

            <dl className="mt-10 grid grid-cols-2 border-t border-line">
              <div className="border-b border-line py-4 pr-4">
                <dt className="text-[14px] text-muted">{l.kind === 'stadt' ? tx.state : tx.response}</dt>
                <dd className="mt-0.5 text-[17px] font-semibold">
                  {l.kind === 'stadt' ? cleanName(state.name) : ui(lang).site.responseTime}
                </dd>
              </div>
              <div className="border-b border-l border-line py-4 pl-5">
                <dt className="text-[14px] text-muted">{tx.plz}</dt>
                <dd className="tnum mt-0.5 text-[17px] font-semibold">{l.plz}</dd>
              </div>
            </dl>

            <h3 className="mt-10 text-[17px] font-semibold">{l.kind === 'stadt' ? tx.areasCity : tx.areasState}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {l.areas.map((a) => (
                <li key={a} className="rounded-[6px] border border-line px-3 py-1.5 text-[15px] text-ink/80">
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] text-muted">{tx.notListed}</p>
          </div>
          <div className="reveal [--d:120ms]">
            <AustriaMap highlight={l.slug} labels />
            <p className="mt-3 text-[12px] text-muted">{tx.mapCredit}</p>
          </div>
        </div>
      </section>

      <div className="bg-paper">
        <Process lang={lang} title={tx.process(l)} />
      </div>

      <DamageSection lang={lang} />

      <FaqSection lang={lang} title={tx.faqTitle(l)}>
        <Faq lang={lang} items={localFaq} />
      </FaqSection>

      {more.length > 0 && (
        <section className="border-t border-line">
          <div className="wrap py-16 md:py-20">
            <h2 className="text-[22px] font-semibold">{tx.more(l.kind === 'stadt' ? state.inName : l.inName)}</h2>
            <ul className="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8">
              {more.map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link
                    href={href(lang, `/autoankauf/${s.slug}`)}
                    className="group flex items-center justify-between py-4 font-semibold hover:text-rot"
                  >
                    {tx.moreItem(s, s.name)}
                    <ArrowRight width={16} className="text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-rot" />
                  </Link>
                </li>
              ))}
              <li className="border-b border-line">
                <Link href={href(lang, '/autoankauf')} className="group flex items-center justify-between py-4 font-semibold hover:text-rot">
                  {tx.allRegions}
                  <ArrowRight width={16} className="text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-rot" />
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

      <ContactBand lang={lang} title={tx.contact(l)} />

      <JsonLd data={faqJsonLd(localFaq)} />
      <JsonLd
        data={breadcrumbJsonLd([
          crumbs[0],
          ...crumbs.slice(1).map((c) => (c.href === `/autoankauf/${l.slug}` ? { ...c, label: tx.title(l, n) } : c)),
        ].map((c) => ({ ...c, href: href(lang, c.href) })))}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: tx.serviceType,
          name: tx.title(l, n),
          url: absoluteUrl(href(lang, `/autoankauf/${l.slug}`)),
          provider: { '@id': absoluteUrl('/#business') },
          areaServed: { '@type': l.kind === 'stadt' ? 'City' : 'AdministrativeArea', name: n },
        }}
      />
    </>
  )
}
