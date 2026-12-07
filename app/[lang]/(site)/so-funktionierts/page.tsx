import type { Metadata } from 'next'
import Link from 'next/link'
import { Faq, faqJsonLd } from '@/components/Faq'
import { Check } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand, Documents, FaqSection, Figure, HeroActions, PrivacyFeature, Process, SectionTitle } from '@/components/Sections'
import { FAQ } from '@/lib/content'
import { faqIn, photoShotsIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE } from '@/lib/site'

const PATH = '/so-funktionierts'

const T = {
  de: {
    title: "So funktioniert's – Auto online anbieten",
    description:
      'Fahrzeugdaten eingeben, Fotos hochladen, absenden: Wir melden uns persönlich mit einem Angebot. So verkaufen Sie Ihr Auto ohne öffentliches Inserat.',
    h1: 'So funktioniert der Verkauf',
    lead: 'Von der Anfrage bis zur Übergabe: was Sie angeben, was danach passiert und was Sie für den Verkauf bereithalten sollten.',
    process: 'Drei Schritte bis zum Verkauf',
    neededTitle: 'Was wir von Ihnen brauchen',
    needed: [
      ['Fahrzeug', 'Marke, Modell, Ausführung, Erstzulassung'],
      ['Technik', 'Kilometerstand, Kraftstoff, Getriebe, Leistung'],
      ['Zustand', 'Schäden, Mängel und ob das Pickerl gültig ist'],
      ['Fotos', 'Bis zu 15 Stück, direkt vom Handy'],
      ['Kontakt', 'Ihr Name und wie wir Sie erreichen'],
    ],
    neededNote: 'Kein Konto, keine App. Das Formular funktioniert am Handy genauso wie am Computer.',
    afterTitle: 'Was danach passiert',
    after: [
      ['Rückmeldung', `Wir sehen uns Ihre Angaben an und melden uns ${ui('de').site.responseTime}.`],
      ['Angebot', 'Sie bekommen eine erste Einschätzung oder ein konkretes Angebot.'],
      ['Besichtigung', 'Passt es für Sie, vereinbaren wir einen Termin.'],
      ['Verkauf', 'Kaufvertrag, Bezahlung und Übergabe erledigen wir direkt mit Ihnen.'],
    ],
    afterNote: 'Über die Website wird weder gekauft noch bezahlt. Sie dient nur der Anfrage.',
    photosTitle: 'Gute Fotos, gutes Angebot',
    photosLead: 'Bei Tageslicht und mit etwas Abstand. Je besser wir das Auto sehen, desto genauer wird unser Angebot. Diese Motive helfen am meisten:',
    photosNote: 'Das Kennzeichen müssen Sie nicht abdecken. Die Fotos sieht nur unser Team.',
    docsTitle: 'Unterlagen für den Verkauf',
    docsLead: 'Für die Anfrage brauchen Sie nichts davon. Wenn es zum Verkauf kommt, sollten diese Dokumente bereitliegen.',
    checklist: 'Zur vollständigen Checkliste',
    howto: {
      name: 'Auto online zum Ankauf anbieten',
      steps: [
        ['Fotos und Eckdaten senden', 'Marke, Modell, Kilometerstand und Fotos im Formular angeben.'],
        ['Angebot bekommen', `Wir melden uns ${ui('de').site.responseTime} mit einer Einschätzung oder einem Angebot.`],
        ['Besichtigen und verkaufen', 'Besichtigung, Kaufvertrag, Bezahlung und Übergabe vereinbaren wir direkt.'],
      ],
    },
  },
  bs: {
    title: 'Kako funkcioniše – ponudite auto online',
    description:
      'Unesite podatke o vozilu, učitajte fotografije i pošaljite: javljamo Vam se lično s ponudom. Tako prodajete auto bez javnog oglasa.',
    h1: 'Kako izgleda prodaja',
    lead: 'Od upita do primopredaje: šta navodite, šta se dešava poslije i šta trebate pripremiti za prodaju.',
    process: 'Tri koraka do prodaje',
    neededTitle: 'Šta nam treba od Vas',
    needed: [
      ['Vozilo', 'Marka, model, izvedba, prva registracija'],
      ['Tehnika', 'Kilometraža, gorivo, mjenjač, snaga'],
      ['Stanje', 'Oštećenja, nedostaci i da li je Pickerl (tehnički pregled) važeći'],
      ['Fotografije', 'Do 15 komada, direktno s mobitela'],
      ['Kontakt', 'Vaše ime i kako Vas možemo dobiti'],
    ],
    neededNote: 'Bez korisničkog računa, bez aplikacije. Formular radi na mobitelu jednako dobro kao na računaru.',
    afterTitle: 'Šta se dešava poslije',
    after: [
      ['Odgovor', `Pregledamo Vaše podatke i javljamo se ${ui('bs').site.responseTime}.`],
      ['Ponuda', 'Dobijate prvu procjenu ili konkretnu ponudu.'],
      ['Pregled', 'Ako Vam odgovara, dogovaramo termin.'],
      ['Prodaja', 'Kupoprodajni ugovor, plaćanje i primopredaju obavljamo direktno s Vama.'],
    ],
    afterNote: 'Preko web stranice se ništa ne kupuje niti plaća. Ona služi samo za upit.',
    photosTitle: 'Dobre fotografije, dobra ponuda',
    photosLead: 'Pri dnevnom svjetlu i s malo razmaka. Što bolje vidimo auto, to je naša ponuda tačnija. Ovi motivi najviše pomažu:',
    photosNote: 'Registarsku tablicu ne morate prekrivati. Fotografije vidi samo naš tim.',
    docsTitle: 'Dokumenti za prodaju',
    docsLead: 'Za upit Vam ništa od ovoga ne treba. Kada dođe do prodaje, ovi dokumenti bi trebali biti spremni.',
    checklist: 'Na kompletnu listu za prodaju',
    howto: {
      name: 'Ponudite auto online za otkup',
      steps: [
        ['Pošaljite fotografije i osnovne podatke', 'U formularu navedite marku, model, kilometražu i dodajte fotografije.'],
        ['Dobijte ponudu', `Javljamo se ${ui('bs').site.responseTime} s procjenom ili ponudom.`],
        ['Pregled i prodaja', 'Pregled, kupoprodajni ugovor, plaćanje i primopredaju dogovaramo direktno.'],
      ],
    },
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

export default async function HowPage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  const label = ui(lang).nav[PATH]
  const crumbs = [{ href: PATH, label }]
  const faq = pickFaq(lang, /Fotos|Wunschpreis|eigentliche Verkauf|schnell/i)
  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={t.h1} lead={t.lead} photo={PHOTOS.handy} position="50% 62%">
        <HeroActions lang={lang} />
      </PageHero>

      <Process lang={lang} title={t.process} cta={false} />

      <section className="border-t border-line">
        <div className="wrap grid gap-16 py-20 md:grid-cols-2 md:py-28 lg:gap-24">
          <div className="reveal">
            <h2 className="h2">{t.neededTitle}</h2>
            <dl className="mt-8 border-t border-line">
              {t.needed.map(([dt, dd]) => (
                <div key={dt} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[130px_1fr]">
                  <dt className="font-semibold">{dt}</dt>
                  <dd className="text-ink/75">{dd}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[15.5px] text-muted">{t.neededNote}</p>
          </div>
          <div className="reveal [--d:120ms]">
            <h2 className="h2">{t.afterTitle}</h2>
            <ol className="mt-8 border-t border-line">
              {t.after.map(([s, d], i) => (
                <li key={s} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[130px_1fr]">
                  <span className="font-semibold">
                    <span className="tnum mr-2 text-ink/35">{i + 1}</span>
                    {s}
                  </span>
                  <span className="text-ink/75">{d}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15.5px] text-muted">{t.afterNote}</p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-20">
          <Figure
            lang={lang}
            photo={PHOTOS.handy}
            position="50% 40%"
            className="reveal aspect-[4/3] rounded-[12px] lg:aspect-[4/5]"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
          <div className="reveal [--d:120ms]">
            <SectionTitle lang={lang} title={t.photosTitle} lead={t.photosLead} />
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {photoShotsIn(lang).map((s) => (
                <li key={s} className="flex items-center gap-3 border-b border-ink/10 py-3 text-[17px]">
                  <Check width={18} height={18} className="shrink-0 text-rot" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15.5px] text-ink/65">{t.photosNote}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="reveal">
            <SectionTitle lang={lang} title={t.docsTitle} lead={t.docsLead} />
            <Link href={href(lang, '/ratgeber/checkliste-auto-verkaufen')} className="link mt-6 inline-flex items-center gap-2 text-[16px]">
              {t.checklist}
            </Link>
          </div>
          <div className="reveal [--d:120ms]">
            <Documents lang={lang} />
          </div>
        </div>
      </section>

      <PrivacyFeature lang={lang} />

      <FaqSection lang={lang} border={false}>
        <Faq lang={lang} items={faq} />
      </FaqSection>

      <ContactBand lang={lang} />
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd data={breadcrumbJsonLd([{ href: href(lang, PATH), label }], lang)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: t.howto.name,
          step: t.howto.steps.map(([name, text]) => ({ '@type': 'HowToStep', name, text })),
        }}
      />
    </>
  )
}
