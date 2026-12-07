import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand, Figure, Regions } from '@/components/Sections'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE } from '@/lib/site'

const PATH = '/ueber-uns'

// TODO: Texte mit dem Auftraggeber abstimmen (Geschichte, Team, Standort, eigenes Foto).
const T = {
  de: {
    title: 'Über uns',
    description: `${SITE.name}: Autoankauf in ganz Österreich, direkt und ohne öffentliches Inserat.`,
    h1: 'Autoankauf ohne Umwege',
    lead: 'Wer sein Auto verkaufen will, soll das tun können, ohne Inserat, ohne Schnäppchenjäger und ohne ein Dutzend Besichtigungstermine.',
    intro: `${SITE.name} kauft Gebrauchtwagen von Privatpersonen in ganz Österreich.`,
    paras: [
      'Statt eines öffentlichen Marktplatzes gibt es bei uns ein einfaches Formular: Sie beschreiben Ihr Auto, laden Fotos hoch, und wir melden uns persönlich.',
      'Ob Ihr Auto glänzt oder schon bessere Tage gesehen hat, spielt keine große Rolle. Fahrzeuge mit hohem Kilometerstand, ohne Pickerl oder mit Schäden sind genauso willkommen wie gepflegte Gebrauchte.',
      'Besichtigung, Kaufvertrag und Übergabe vereinbaren wir direkt mit Ihnen.',
    ],
    valuesTitle: 'Worauf Sie sich verlassen können',
    values: [
      { t: 'Diskret', d: 'Ihr Auto wird nirgends ausgestellt. Ihre Angaben sieht nur unser Team.' },
      { t: 'Ehrlich', d: 'Ein Angebot, das zum Zustand passt. Kein Lockpreis, der bei der Besichtigung plötzlich sinkt.' },
      { t: 'Persönlich', d: 'Kein Callcenter. Sie sprechen mit den Leuten, die auch entscheiden.' },
      { t: 'Sorgfältig mit Daten', d: 'Verschlüsselte Übertragung, Speicherung nach DSGVO, Löschung auf Wunsch.' },
    ],
  },
  bs: {
    title: 'O nama',
    description: `${SITE.name}: otkup auta u cijeloj Austriji, direktno i bez javnog oglasa.`,
    h1: 'Direktan otkup auta',
    lead: 'Ko želi prodati auto, treba to moći uraditi bez oglasa, bez lovaca na bagatelu i bez desetak termina za razgledanje.',
    intro: `${SITE.name} otkupljuje polovne automobile od privatnih lica u cijeloj Austriji.`,
    paras: [
      'Umjesto javnog oglasnika, kod nas postoji jednostavan formular: opišete svoj auto, učitate fotografije, a mi Vam se lično javimo.',
      'Da li Vaš auto blista ili je već vidio i bolje dane, nije presudno. Vozila s visokom kilometražom, bez Pickerla (važećeg tehničkog pregleda) ili s oštećenjima jednako su dobrodošla kao i održavani polovni automobili.',
      'Pregled, kupoprodajni ugovor i primopredaju dogovaramo direktno s Vama.',
    ],
    valuesTitle: 'Na šta se možete osloniti',
    values: [
      { t: 'Diskretno', d: 'Vaš auto nigdje nije izložen. Vaše podatke vidi samo naš tim.' },
      { t: 'Pošteno', d: 'Ponuda koja odgovara stanju. Bez primamljive cijene koja na pregledu odjednom padne.' },
      { t: 'Lično', d: 'Bez call centra. Razgovarate s ljudima koji i odlučuju.' },
      { t: 'Pažljivo s podacima', d: 'Šifrovan prenos, čuvanje prema DSGVO (EU uredba o zaštiti podataka), brisanje na zahtjev.' },
    ],
  },
}

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  return {
    title: t.title,
    description: t.description,
    alternates: alternates(lang, PATH),
    openGraph: {
      url: href(lang, PATH),
      title: t.title,
      description: t.description,
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      type: 'website',
    },
  }
}

export default async function AboutPage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  const label = ui(lang).nav[PATH]
  const crumbs = [{ href: PATH, label }]
  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={t.h1} lead={t.lead} photo={PHOTOS.enyaq} position="50% 60%" />

      <section className="wrap py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <div className="reveal max-w-[62ch]">
            <p className="display text-[30px] leading-[1.15] md:text-[38px]">{t.intro}</p>
            <div className="mt-8 space-y-5 text-[18px] leading-relaxed text-ink/80">
              {t.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot mt-10">
              {ui(lang).cta} <ArrowRight width={18} />
            </Link>
          </div>
          <Figure
            lang={lang}
            photo={PHOTOS.audi}
            position="35% 50%"
            className="reveal aspect-[4/3] rounded-[12px] lg:aspect-[4/5] [--d:120ms]"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="wrap py-20 md:py-28">
          <h2 className="h2 reveal max-w-[20ch]">{t.valuesTitle}</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((v, i) => (
              <div key={v.t} className="reveal border-t border-white/20 pt-5" style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                <dt className="text-[21px] font-semibold">{v.t}</dt>
                <dd className="mt-2 text-[16.5px] leading-relaxed text-white/70">{v.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Regions lang={lang} />
      <ContactBand lang={lang} />
      <JsonLd data={breadcrumbJsonLd([{ href: href(lang, PATH), label }], lang)} />
    </>
  )
}
