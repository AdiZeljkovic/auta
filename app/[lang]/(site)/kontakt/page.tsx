import type { Metadata } from 'next'
import Link from 'next/link'
import { Faq, faqJsonLd } from '@/components/Faq'
import { ArrowRight, Mail, Phone, Whatsapp } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { FaqSection, PrivacyNote } from '@/components/Sections'
import { FAQ } from '@/lib/content'
import { faqIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE, whatsappLink } from '@/lib/site'

const PATH = '/kontakt'

const T = {
  de: {
    title: 'Kontakt',
    description: `Kontakt zu ${SITE.name}: Telefon, WhatsApp und E-Mail. Oder Auto direkt online anbieten.`,
    h1: 'Kontakt',
    lead: 'Am schnellsten geht es über das Formular, weil wir dann gleich alle Angaben und Fotos haben. Sie können uns aber auch anrufen oder schreiben.',
    toForm: 'Zum Formular',
    phone: 'Telefon',
    waAction: 'Nachricht schreiben',
    waText: 'Hallo, ich möchte mein Auto verkaufen.',
    waNote: 'Fotos können Sie gleich mitschicken',
    email: 'E-Mail',
    emailNote: `Antwort ${ui('de').site.responseTime}`,
    seat: 'Firmensitz',
    reach: 'Erreichbarkeit',
    formAnytime: 'Anfragen über das Formular jederzeit',
    privacy: 'Datenschutz',
  },
  bs: {
    title: 'Kontakt',
    description: `Kontakt s ${SITE.name}: telefon, WhatsApp i e-mail. Ili ponudite auto direktno online.`,
    h1: 'Kontakt',
    lead: 'Najbrže ide preko formulara, jer tada odmah imamo sve podatke i fotografije. Možete nas i nazvati ili nam pisati.',
    toForm: 'Na formular',
    phone: 'Telefon',
    waAction: 'Napišite poruku',
    waText: 'Zdravo, želim prodati svoj auto.',
    waNote: 'Fotografije možete odmah poslati uz poruku',
    email: 'E-mail',
    emailNote: `Odgovor ${ui('bs').site.responseTime}`,
    seat: 'Sjedište firme',
    reach: 'Dostupnost',
    formAnytime: 'Upiti preko formulara u bilo koje vrijeme',
    privacy: 'Zaštita podataka',
  },
}

/** FAQ stavke odabrane po njemačkom pitanju, vraćene u traženom jeziku. */
function pickFaq(lang: Lang, re: RegExp) {
  const loc = faqIn(lang)
  return FAQ.flatMap((f, i) => (re.test(f.q) ? [loc[i]] : []))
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

export default async function KontaktPage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  const u = ui(lang)
  const c = SITE.company
  const label = u.nav[PATH]
  const crumbs = [{ href: PATH, label }]
  const faq = pickFaq(lang, /schnell|kostet|Daten/i)
  const ways = [
    { icon: Phone, t: t.phone, v: SITE.contact.phoneDisplay, href: `tel:${SITE.contact.phone}`, d: u.site.hours },
    {
      icon: Whatsapp,
      t: 'WhatsApp',
      v: t.waAction,
      href: whatsappLink(t.waText),
      d: t.waNote,
      ext: true,
    },
    { icon: Mail, t: t.email, v: SITE.contact.email, href: `mailto:${SITE.contact.email}`, d: t.emailNote },
  ]
  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={t.h1} lead={t.lead} photo={PHOTOS.wienKohlmarkt} position="50% 55%" size="sm">
        <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot">
          {t.toForm} <ArrowRight width={18} />
        </Link>
      </PageHero>

      <section className="wrap py-16 md:py-24">
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {ways.map(({ icon: I, t: title, v, href: link, d, ext }, i) => (
            <li key={title} className="reveal" style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
              <a
                href={link}
                {...(ext ? { target: '_blank', rel: 'noopener' } : {})}
                className="group flex h-full flex-col rounded-[12px] border border-line p-6 transition-colors hover:border-ink md:p-7"
              >
                <span className="grid size-11 place-items-center rounded-full bg-paper text-ink">
                  <I width={20} height={20} />
                </span>
                <span className="mt-6 text-[15px] text-muted">{title}</span>
                <span className="tnum mt-1 break-words text-[22px] font-semibold group-hover:text-rot md:text-[24px]">{v}</span>
                <span className="mt-1 text-[15px] text-ink/65">{d}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          <div>
            <h2 className="text-[17px] font-semibold">{t.seat}</h2>
            <address className="mt-2 not-italic leading-relaxed text-ink/75">
              {c.legalName}
              <br />
              {c.street}
              <br />
              {c.zip} {c.city}
              <br />
              {lang === 'de' ? c.country : u.site.country}
            </address>
          </div>
          <div>
            <h2 className="text-[17px] font-semibold">{t.reach}</h2>
            <p className="mt-2 leading-relaxed text-ink/75">
              {u.site.hours}
              <br />
              {t.formAnytime}
            </p>
          </div>
          <div>
            <h2 className="text-[17px] font-semibold">{t.privacy}</h2>
            <div className="mt-2">
              <PrivacyNote lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <FaqSection lang={lang}>
        <Faq lang={lang} items={faq} />
      </FaqSection>
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd data={breadcrumbJsonLd([{ href: href(lang, PATH), label }], lang)} />
    </>
  )
}
