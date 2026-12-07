import type { Metadata } from 'next'
import Link from 'next/link'
import { Faq, faqJsonLd } from '@/components/Faq'
import { ArrowRight, Mail, Phone, Whatsapp } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand } from '@/components/Sections'
import { FAQ, type QA } from '@/lib/content'
import { faqIn, topicsIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE, whatsappLink } from '@/lib/site'

const PATH = '/faq'

const T = {
  de: {
    title: 'Häufige Fragen zum Autoankauf',
    description:
      'Kostet die Anfrage etwas? Wird mein Auto inseriert? Welche Fotos brauche ich? Antworten auf die häufigsten Fragen zum Autoverkauf ohne Inserat.',
    h1: 'Häufige Fragen',
    lead: 'Alles Wichtige zu Anfrage, Datenschutz und Verkauf. Ihre Frage ist nicht dabei? Rufen Sie uns an oder schreiben Sie uns.',
    topics: 'Themen',
    groups: {
      anfrage: 'Anfrage und Kosten',
      auto: 'Ihr Auto und die Fotos',
      verkauf: 'Verkauf und Unterlagen',
      datenschutz: 'Datenschutz',
      schaeden: 'Schäden und Sonderfälle',
    },
    more: 'Noch Fragen?',
    reach: `Erreichbar ${ui('de').site.hours}`,
    email: 'E-Mail',
    offer: 'Oder gleich Auto anbieten',
  },
  bs: {
    title: 'Česta pitanja o otkupu auta',
    description:
      'Da li upit nešto košta? Da li se moj auto oglašava? Koje fotografije trebam? Odgovori na najčešća pitanja o prodaji auta bez oglasa.',
    h1: 'Česta pitanja',
    lead: 'Sve važno o upitu, zaštiti podataka i prodaji. Vašeg pitanja nema ovdje? Nazovite nas ili nam pišite.',
    topics: 'Teme',
    groups: {
      anfrage: 'Upit i troškovi',
      auto: 'Vaš auto i fotografije',
      verkauf: 'Prodaja i dokumenti',
      datenschutz: 'Zaštita podataka',
      schaeden: 'Oštećenja i posebni slučajevi',
    },
    more: 'Još pitanja?',
    reach: `Dostupni smo ${ui('bs').site.hours}`,
    email: 'E-mail',
    offer: 'Ili odmah ponudite auto',
  },
}

/** FAQ stavke odabrane po njemačkom pitanju, vraćene u traženom jeziku. */
function pickFaq(lang: Lang, re: RegExp) {
  const loc = faqIn(lang)
  return FAQ.flatMap((f, i) => (re.test(f.q) ? [loc[i]] : []))
}

function groupsIn(lang: Lang): { id: string; t: string; items: QA[] }[] {
  const g = T[lang].groups
  return [
    { id: 'anfrage', t: g.anfrage, items: pickFaq(lang, /kostet|registrieren|schnell|Wunschpreis/i) },
    { id: 'auto', t: g.auto, items: pickFaq(lang, /Welche Autos|Welche Fotos/i) },
    { id: 'verkauf', t: g.verkauf, items: pickFaq(lang, /eigentliche Verkauf|Unterlagen/i) },
    { id: 'datenschutz', t: g.datenschutz, items: pickFaq(lang, /inseriert|Daten\?/i) },
    { id: 'schaeden', t: g.schaeden, items: topicsIn(lang).flatMap((t) => t.faq) },
  ]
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

export default async function FaqPage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  const label = ui(lang).nav[PATH]
  const crumbs = [{ href: PATH, label }]
  const groups = groupsIn(lang)
  const all = groups.flatMap((g) => g.items)
  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={t.h1} lead={t.lead} photo={PHOTOS.oel} position="50% 50%" size="sm" />

      <div className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <nav aria-label={t.topics} className="wrap flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="shrink-0 rounded-full border border-line px-4 py-1.5 text-[15px] text-ink/75 hover:border-ink hover:text-ink">
              {g.t}
            </a>
          ))}
        </nav>
      </div>

      <section className="wrap py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.8fr_1fr] lg:gap-20">
          <div className="grid gap-16">
            {groups.map((g) => (
              <div key={g.id} id={g.id} className="scroll-mt-40">
                <h2 className="display text-[28px] md:text-[32px]">{g.t}</h2>
                <div className="mt-5">
                  <Faq lang={lang} items={g.items} />
                </div>
              </div>
            ))}
          </div>
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <div className="rounded-[12px] bg-ink p-7 text-white">
              <p className="display text-[26px]">{t.more}</p>
              <p className="mt-1 text-[15px] text-white/65">{t.reach}</p>
              <div className="mt-6 grid gap-2">
                <a href={`tel:${SITE.contact.phone}`} className="btn btn-rot tnum w-full">
                  <Phone width={18} height={18} /> {SITE.contact.phoneDisplay}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ghost-dark w-full">
                  <Whatsapp width={18} height={18} /> WhatsApp
                </a>
                <a href={`mailto:${SITE.contact.email}`} className="btn btn-ghost-dark w-full">
                  <Mail width={18} height={18} /> {t.email}
                </a>
              </div>
            </div>
            <Link href={href(lang, '/auto-verkaufen')} className="mt-5 inline-flex items-center gap-2 px-1 text-[16px] font-semibold hover:text-rot">
              {t.offer} <ArrowRight width={17} />
            </Link>
          </aside>
        </div>
      </section>
      <ContactBand lang={lang} />
      <JsonLd data={faqJsonLd(all)} />
      <JsonLd data={breadcrumbJsonLd([{ href: href(lang, PATH), label }], lang)} />
    </>
  )
}
