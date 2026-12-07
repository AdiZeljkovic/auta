import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand, SectionTitle, topicHero } from '@/components/Sections'
import { articlesIn, topicsIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { photoIn } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE } from '@/lib/site'

type Props = { params: Promise<{ lang: string }> }

const T = {
  de: {
    metaTitle: 'Ratgeber Autoverkauf – Abmeldung, Kaufvertrag, Checkliste',
    metaDescription:
      'Praktische Ratgeber zum Autoverkauf in Österreich: Auto abmelden, Kaufvertrag für Privatpersonen und eine Checkliste für den Verkauf. Mit Quellen.',
    title: 'Ratgeber zum Autoverkauf',
    lead: 'Abmeldung, Kaufvertrag, Unterlagen: was Sie vor und nach dem Verkauf wissen sollten. Kurz, verständlich und mit Quellen.',
    readMore: 'Weiterlesen',
    topicsTitle: 'Ihr Auto hat einen Haken?',
    topicsLead:
      'Für typische Sonderfälle haben wir eigene Seiten: was wir brauchen, worauf es ankommt und wie Sie Ihr Auto trotzdem gut verkaufen.',
  },
  bs: {
    metaTitle: 'Savjeti za prodaju auta – odjava, kupoprodajni ugovor, kontrolna lista',
    metaDescription:
      'Praktični savjeti za prodaju auta u Austriji: odjava auta, kupoprodajni ugovor za privatna lica i kontrolna lista za prodaju. S izvorima.',
    title: 'Savjeti za prodaju auta',
    lead: 'Odjava, kupoprodajni ugovor, dokumenti: šta trebate znati prije i poslije prodaje. Kratko, razumljivo i s izvorima.',
    readMore: 'Pročitajte više',
    topicsTitle: 'Vaš auto ima neku manu?',
    topicsLead:
      'Za tipične posebne slučajeve imamo zasebne stranice: šta nam treba, na šta treba paziti i kako Vaš auto ipak možete dobro prodati.',
  },
} satisfies Record<Lang, unknown>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang
  const tx = T[lang]
  return {
    title: tx.metaTitle,
    description: tx.metaDescription,
    alternates: alternates(lang, '/ratgeber'),
    openGraph: {
      type: 'website',
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      url: href(lang, '/ratgeber'),
      title: tx.metaTitle,
      description: tx.metaDescription,
    },
  }
}

export default async function RatgeberPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const tx = T[lang]
  const crumbs = [{ href: '/ratgeber', label: ui(lang).nav['/ratgeber'] }]
  return (
    <>
      <PageHero
        lang={lang}
        crumbs={crumbs}
        title={tx.title}
        lead={tx.lead}
        photo={photoIn(PHOTOS.schluessel, lang)}
        position="50% 40%"
        size="sm"
      />

      <section className="wrap py-20 md:py-28">
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {articlesIn(lang).map((a, i) => (
            <li key={a.slug} className="reveal" style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
              <Link href={href(lang, `/ratgeber/${a.slug}`)} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-paper-2">
                  <Image
                    src={a.photo.src}
                    alt={photoIn(a.photo, lang).alt}
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={{ objectPosition: a.position }}
                  />
                </div>
                <h2 className="display mt-5 text-[28px] group-hover:text-rot">{a.h1}</h2>
                <p className="mt-2 text-[16.5px] leading-relaxed text-ink/70">{a.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold">
                  {tx.readMore} <ArrowRight width={17} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <SectionTitle lang={lang} className="reveal" title={tx.topicsTitle} lead={tx.topicsLead} />
          <ul className="mt-12 grid border-t border-ink/10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
            {topicsIn(lang).map((t) => {
              const h = topicHero(t.slug, lang)
              return (
                <li key={t.slug} className="min-w-0 border-b border-ink/10">
                  <Link href={href(lang, `/${t.slug}`)} className="group flex items-center gap-4 py-4">
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-[8px] bg-paper-2">
                      <Image src={h.photo.src} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold group-hover:text-rot">{t.h1}</span>
                      <span className="block truncate text-[14.5px] text-ink/60">{t.teaser}</span>
                    </span>
                    <ArrowRight width={16} className="shrink-0 text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-rot" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <ContactBand lang={lang} />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ ...c, href: href(lang, c.href) })))} />
    </>
  )
}
