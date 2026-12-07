import type { Metadata } from 'next'
import Link from 'next/link'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE } from '@/lib/site'

const PATH = '/impressum'

const T = {
  de: {
    title: 'Impressum',
    description: `Impressum und Offenlegung gemäß § 5 ECG, § 14 UGB und § 25 MedienG – ${SITE.name}.`,
  },
  bs: {
    title: 'Impressum',
    description: `${SITE.name}: Impressum i objava podataka prema § 5 ECG, § 14 UGB i § 25 MedienG.`,
    binding: 'Pravno obavezujuća je njemačka verzija ove stranice.',
    bindingLink: 'Njemačka verzija',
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
    robots: { index: true, follow: true },
  }
}

const credits = () => [...new Set(Object.values(PHOTOS).map((p) => p.credit))].join(', ')

// TODO: Angaben in lib/site.ts (SITE.company) vor Livegang vervollständigen.
// Nicht zutreffende Zeilen (z. B. Firmenbuch bei Einzelunternehmen ohne Eintragung) entfernen.
// Rechtlich verbindlich ist die deutsche Fassung; die bosnische ist eine Übersetzung und muss bei Änderungen mitgezogen werden.
export default async function ImpressumPage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  return (
    <section className="mx-auto max-w-[860px] px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <h1 className="display text-[42px] md:text-[56px]">Impressum</h1>
      {lang === 'bs' ? <ImpressumBs /> : <ImpressumDe />}
    </section>
  )
}

function ImpressumDe() {
  const c = SITE.company
  return (
    <div className="prose-legal mt-10">
      <p>Informationen und Offenlegung gemäß § 5 ECG, § 14 UGB, § 63 GewO und § 25 MedienG.</p>

      <h2>Medieninhaber & Diensteanbieter</h2>
      <p>
        {c.legalName}<br />
        {c.legalForm}<br />
        {c.street}<br />
        {c.zip} {c.city}, {c.country}
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: {SITE.contact.phoneDisplay}<br />
        E-Mail: <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
      </p>

      <h2>Unternehmensangaben</h2>
      <ul>
        <li>Geschäftsführung / Inhaber: {c.owner}</li>
        <li>Firmenbuchnummer: {c.register}</li>
        <li>Firmenbuchgericht: {c.court}</li>
        <li>UID-Nummer: {c.uid}</li>
        <li>Gewerbe: {c.trade}</li>
        <li>Gewerbebehörde: {c.authority}</li>
        <li>Mitglied der {c.chamber}</li>
        <li>Anwendbare Rechtsvorschriften: Gewerbeordnung (GewO), abrufbar unter <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener">www.ris.bka.gv.at</a></li>
      </ul>

      <h2>Blattlinie</h2>
      <p>Information über den Ankauf von Gebrauchtfahrzeugen und Entgegennahme von Fahrzeugangeboten durch Privatpersonen.</p>

      <h2>Haftung für Inhalte und Links</h2>
      <p>
        Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine
        Gewähr übernommen werden. Für Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.
      </p>

      <h2>Bildnachweise und Kartendaten</h2>
      <p>
        Österreich-Karte: GeoJSON-TopoJSON-Austria von Flooh Perlot, basierend auf Daten der Statistik Austria (data.statistik.gv.at),
        lizenziert unter <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, für die Darstellung vereinfacht.
      </p>
      <p>
        Fotos: <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> (Unsplash-Lizenz), aufgenommen von{' '}
        {credits()}.
      </p>
    </div>
  )
}

function ImpressumBs() {
  const c = SITE.company
  const t = T.bs
  return (
    <>
      <p className="mt-6 rounded-[12px] border border-line bg-paper px-5 py-4 text-[15.5px] leading-relaxed text-ink/75">
        {t.binding}{' '}
        <Link href={href('de', PATH)} hrefLang="de-AT" className="link">
          {t.bindingLink}
        </Link>
      </p>
      <div className="prose-legal mt-10">
        <p>Informacije i objava podataka prema § 5 ECG, § 14 UGB, § 63 GewO i § 25 MedienG.</p>

        <h2>Vlasnik medija i pružalac usluga</h2>
        <p>
          {c.legalName}<br />
          {c.legalForm}<br />
          {c.street}<br />
          {c.zip} {c.city}, {ui('bs').site.country}
        </p>

        <h2>Kontakt</h2>
        <p>
          Telefon: {SITE.contact.phoneDisplay}<br />
          E-mail: <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
        </p>

        <h2>Podaci o preduzeću</h2>
        <ul>
          <li>Uprava / vlasnik: {c.owner}</li>
          <li>Broj u registru firmi (Firmenbuchnummer): {c.register}</li>
          <li>Registarski sud (Firmenbuchgericht): {c.court}</li>
          <li>PDV identifikacijski broj (UID-Nummer): {c.uid}</li>
          <li>Djelatnost (Gewerbe): {c.trade}</li>
          <li>Nadležni organ za djelatnost (Gewerbebehörde): {c.authority}</li>
          <li>Član komore: {c.chamber} (Privredna komora Austrije)</li>
          <li>
            Primjenjivi propisi: Zakon o obrtu i djelatnostima (Gewerbeordnung, GewO), dostupan na{' '}
            <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener">www.ris.bka.gv.at</a>
          </li>
        </ul>

        <h2>Osnovna usmjerenost medija (Blattlinie)</h2>
        <p>Informacije o otkupu polovnih vozila i primanju ponuda vozila od privatnih lica.</p>

        <h2>Odgovornost za sadržaj i linkove</h2>
        <p>
          Sadržaj ove web stranice izrađen je s najvećom pažnjom. Ipak, ne možemo garantovati njegovu tačnost, potpunost i aktuelnost. Za
          sadržaj povezanih vanjskih stranica odgovorni su isključivo njihovi operateri.
        </p>

        <h2>Izvori fotografija i podaci za kartu</h2>
        <p>
          Karta Austrije: GeoJSON-TopoJSON-Austria, autor Flooh Perlot, na osnovu podataka Statistik Austria (data.statistik.gv.at),
          licencirano pod <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, pojednostavljeno za prikaz.
        </p>
        <p>
          Fotografije: <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> (Unsplash licenca), autori:{' '}
          {credits()}.
        </p>
      </div>
    </>
  )
}
