import type { Metadata } from 'next'
import Link from 'next/link'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { SITE } from '@/lib/site'

const PATH = '/datenschutz'

const T = {
  de: {
    title: 'Datenschutzerklärung',
    description: `Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO – ${SITE.name}.`,
  },
  bs: {
    title: 'Zaštita podataka',
    description: `${SITE.name}: informacije o obradi ličnih podataka prema DSGVO (Opća uredba EU o zaštiti podataka).`,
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
  }
}

// TODO: Vor Livegang mit dem Auftraggeber abstimmen und rechtlich prüfen lassen
// (Hosting-Anbieter, E-Mail-Anbieter, Aufbewahrungsfristen).
// Rechtlich verbindlich ist die deutsche Fassung; die bosnische ist eine Übersetzung und muss bei Änderungen mitgezogen werden.
export default async function DatenschutzPage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  return (
    <section className="mx-auto max-w-[860px] px-5 pb-24 pt-10 md:px-8 md:pt-14">
      {lang === 'bs' ? <DatenschutzBs /> : <DatenschutzDe />}
    </section>
  )
}

function DatenschutzDe() {
  const c = SITE.company
  return (
    <>
      <h1 className="display text-[42px] md:text-[56px]">Datenschutz&shy;erklärung</h1>
      <div className="prose-legal mt-10">
        <p>
          Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der
          gesetzlichen Bestimmungen (DSGVO, DSG, TKG 2021). Im Folgenden informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung
          auf dieser Website.
        </p>

        <h2>1. Verantwortlicher</h2>
        <p>
          {c.legalName}, {c.street}, {c.zip} {c.city}, {c.country}<br />
          E-Mail: <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a> · Telefon: {SITE.contact.phoneDisplay}
        </p>

        <h2>2. Anfrageformular „Auto anbieten“</h2>
        <p>Wenn Sie uns über das Formular ein Fahrzeug anbieten, verarbeiten wir folgende Daten:</p>
        <ul>
          <li>Fahrzeugdaten (Marke, Modell, Erstzulassung, Kilometerstand, Zustand, Schäden, Pickerl, Beschreibung, Wunschpreis)</li>
          <li>Fotos des Fahrzeugs, die Sie hochladen</li>
          <li>Kontaktdaten (Name, Telefonnummer, E-Mail-Adresse, bevorzugte Kontaktart) sowie PLZ und Ort des Fahrzeugstandorts</li>
          <li>die Seite, über die Sie unsere Website erstmals aufgerufen haben (zur Auswertung, welche Seiten hilfreich sind)</li>
        </ul>
        <p>
          <b>Zweck:</b> Bearbeitung Ihrer Anfrage, Bewertung des Fahrzeugs und Kontaktaufnahme mit einem Angebot.<br />
          <b>Rechtsgrundlage:</b> Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO) sowie Ihre Einwilligung
          (Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit mit Wirkung für die Zukunft widerrufen können.
        </p>
        <p>
          Ihre Angaben und Fotos werden <b>nicht veröffentlicht</b>, nicht an Dritte weitergegeben und sind ausschließlich für berechtigte
          Mitarbeiter in einem passwortgeschützten Verwaltungsbereich einsehbar. Fotos werden beim Hochladen verkleinert; dabei werden
          eingebettete Metadaten (z. B. GPS-Standort, Kameradaten) automatisch entfernt.
        </p>

        <h2>3. Speicherdauer</h2>
        <p>
          Anfragen, die nicht zu einem Ankauf führen, löschen wir, sobald sie für die Bearbeitung nicht mehr erforderlich sind, spätestens jedoch
          nach 12 Monaten. Kommt es zu einem Kaufvertrag, bewahren wir die dafür nötigen Daten gemäß den gesetzlichen Aufbewahrungspflichten
          (insbesondere § 132 BAO, 7 Jahre) auf. Auf Ihren Wunsch löschen wir Ihre Anfrage jederzeit vorzeitig.
        </p>

        <h2>4. E-Mail-Benachrichtigungen</h2>
        <p>
          Nach dem Absenden erhalten Sie eine Eingangsbestätigung per E-Mail, und unser Team wird über die neue Anfrage benachrichtigt. Für den
          Versand nutzen wir einen E-Mail-Dienstleister [Anbieter eintragen], der als Auftragsverarbeiter tätig ist.
        </p>

        <h2>5. Hosting & Server-Logfiles</h2>
        <p>
          Diese Website wird bei [Hosting-Anbieter, Serverstandort] betrieben. Beim Aufruf der Website werden technisch notwendige Daten
          (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp) kurzfristig in Server-Logfiles verarbeitet, um den sicheren Betrieb
          zu gewährleisten und Missbrauch abzuwehren (Art. 6 Abs. 1 lit. f DSGVO). Die Übertragung erfolgt ausschließlich verschlüsselt (TLS/HTTPS).
        </p>

        <h2>6. Besucherstatistik ohne Cookies</h2>
        <p>
          Wir zählen Seitenaufrufe mit einer eigenen, datensparsamen Statistik: Gespeichert werden nur die aufgerufene Seite, das Datum und
          gegebenenfalls die Domain der verweisenden Website (z. B. „google.com“). Es werden <b>keine Cookies</b> gesetzt, keine IP-Adressen
          gespeichert und keine Profile gebildet. Ein Rückschluss auf Ihre Person ist nicht möglich.
        </p>

        <h2>7. Cookies & lokale Speicherung</h2>
        <p>
          Für Besucher setzt diese Website keine Cookies. Damit Ihre Eingaben im Formular nicht verloren gehen, wird ein Entwurf (ohne Fotos)
          lokal in Ihrem Browser gespeichert (localStorage). Diese Daten verlassen Ihr Gerät erst, wenn Sie die Anfrage absenden, und werden
          danach gelöscht. Die Speicherung ist für den von Ihnen ausdrücklich gewünschten Dienst unbedingt erforderlich (§ 165 Abs. 3 TKG 2021).
        </p>

        <h2>8. Schriftarten</h2>
        <p>Schriftarten werden lokal von unserem Server ausgeliefert. Es findet keine Verbindung zu Servern von Google oder anderen Anbietern statt.</p>

        <h2>9. WhatsApp</h2>
        <p>
          Wenn Sie uns über einen WhatsApp-Link kontaktieren, verlassen Sie unsere Website. Für die Datenverarbeitung durch WhatsApp ist die
          WhatsApp Ireland Ltd. verantwortlich. Bitte beachten Sie deren Datenschutzhinweise.
        </p>

        <h2>10. Ihre Rechte</h2>
        <p>
          Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und
          Widerspruch sowie das Recht auf Widerruf einer erteilten Einwilligung zu. Wenden Sie sich dazu bitte an{' '}
          <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>.
        </p>
        <p>
          Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich bei der Aufsichtsbehörde
          beschweren. In Österreich ist dies die Datenschutzbehörde, Barichgasse 40–42, 1030 Wien,{' '}
          <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">www.dsb.gv.at</a>.
        </p>
      </div>
    </>
  )
}

function DatenschutzBs() {
  const c = SITE.company
  const t = T.bs
  return (
    <>
      <h1 className="display text-[42px] md:text-[56px]">Zaštita podataka</h1>
      <p className="mt-6 rounded-[12px] border border-line bg-paper px-5 py-4 text-[15.5px] leading-relaxed text-ink/75">
        {t.binding}{' '}
        <Link href={href('de', PATH)} hrefLang="de-AT" className="link">
          {t.bindingLink}
        </Link>
      </p>
      <div className="prose-legal mt-10">
        <p>
          Zaštita Vaših ličnih podataka nam je posebno važna. Vaše podatke obrađujemo isključivo na osnovu zakonskih propisa: DSGVO (Opća
          uredba EU o zaštiti podataka), DSG (austrijski Zakon o zaštiti podataka) i TKG 2021 (austrijski Zakon o telekomunikacijama). U
          nastavku Vas informišemo o najvažnijim aspektima obrade podataka na ovoj web stranici.
        </p>

        <h2>1. Odgovorni za obradu podataka</h2>
        <p>
          {c.legalName}, {c.street}, {c.zip} {c.city}, {ui('bs').site.country}<br />
          E-mail: <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a> · Telefon: {SITE.contact.phoneDisplay}
        </p>

        <h2>2. Formular za upit „Ponudite auto“</h2>
        <p>Kada nam putem formulara ponudite vozilo, obrađujemo sljedeće podatke:</p>
        <ul>
          <li>podatke o vozilu (marka, model, prva registracija, kilometraža, stanje, oštećenja, Pickerl, opis, željena cijena)</li>
          <li>fotografije vozila koje učitate</li>
          <li>kontakt podatke (ime, broj telefona, e-mail adresa, željeni način kontakta) te poštanski broj i mjesto gdje se vozilo nalazi</li>
          <li>stranicu preko koje ste prvi put otvorili našu web stranicu (kako bismo procijenili koje su stranice korisne)</li>
        </ul>
        <p>
          <b>Svrha:</b> obrada Vašeg upita, procjena vozila i kontakt s ponudom.<br />
          <b>Pravni osnov:</b> provođenje predugovornih mjera na Vaš zahtjev (čl. 6 st. 1 tač. b DSGVO) te Vaša saglasnost (čl. 6 st. 1 tač. a
          DSGVO), koju u svakom trenutku možete opozvati s djelovanjem za budućnost.
        </p>
        <p>
          Vaši podaci i fotografije se <b>ne objavljuju</b>, ne prosljeđuju se trećim licima i vidljivi su isključivo ovlaštenim zaposlenicima u
          administrativnom dijelu zaštićenom lozinkom. Fotografije se pri učitavanju smanjuju, pri čemu se ugrađeni metapodaci (npr. GPS lokacija,
          podaci o kameri) automatski uklanjaju.
        </p>

        <h2>3. Trajanje čuvanja</h2>
        <p>
          Upite koji ne dovedu do otkupa brišemo čim više nisu potrebni za obradu, a najkasnije nakon 12 mjeseci. Ako dođe do kupoprodajnog
          ugovora, potrebne podatke čuvamo u skladu sa zakonskim obavezama čuvanja (posebno § 132 BAO, 7 godina). Na Vaš zahtjev upit
          brišemo i ranije, u bilo kojem trenutku.
        </p>

        <h2>4. Obavještenja putem e-maila</h2>
        <p>
          Nakon slanja dobijate potvrdu prijema putem e-maila, a naš tim dobija obavještenje o novom upitu. Za slanje koristimo pružaoca
          e-mail usluga [Anbieter eintragen], koji djeluje kao obrađivač po nalogu (Auftragsverarbeiter).
        </p>

        <h2>5. Hosting i serverski log fajlovi</h2>
        <p>
          Ova web stranica je smještena kod [Hosting-Anbieter, Serverstandort]. Prilikom otvaranja web stranice tehnički neophodni podaci
          (IP adresa, datum i vrijeme, otvorena stranica, vrsta preglednika) kratkotrajno se obrađuju u serverskim log fajlovima, kako bi se
          osigurao siguran rad i spriječila zloupotreba (čl. 6 st. 1 tač. f DSGVO). Prenos podataka je isključivo šifrovan (TLS/HTTPS).
        </p>

        <h2>6. Statistika posjeta bez kolačića</h2>
        <p>
          Posjete stranicama brojimo vlastitom statistikom koja prikuplja što manje podataka: čuvaju se samo otvorena stranica, datum i po
          potrebi domena web stranice s koje ste došli (npr. „google.com“). <b>Kolačići (cookies) se ne postavljaju</b>, IP adrese se ne čuvaju
          i ne prave se profili. Nije moguće utvrditi o kome se radi.
        </p>

        <h2>7. Kolačići i lokalno spremanje</h2>
        <p>
          Ova web stranica posjetiocima ne postavlja kolačiće. Kako se Vaši unosi u formularu ne bi izgubili, nacrt (bez fotografija) se
          sprema lokalno u Vašem pregledniku (localStorage). Ovi podaci napuštaju Vaš uređaj tek kada pošaljete upit, a nakon toga se brišu.
          Spremanje je neophodno za uslugu koju ste izričito zatražili (§ 165 st. 3 TKG 2021).
        </p>

        <h2>8. Fontovi</h2>
        <p>Fontovi se isporučuju lokalno s našeg servera. Ne uspostavlja se nikakva veza sa serverima Googlea ili drugih pružalaca usluga.</p>

        <h2>9. WhatsApp</h2>
        <p>
          Ako nas kontaktirate preko WhatsApp linka, napuštate našu web stranicu. Za obradu podataka putem WhatsAppa odgovorna je WhatsApp
          Ireland Ltd. Molimo Vas da pročitate njihove informacije o zaštiti podataka.
        </p>

        <h2>10. Vaša prava</h2>
        <p>
          U načelu imate pravo na pristup, ispravku, brisanje, ograničenje obrade, prenosivost podataka i prigovor, kao i pravo na opoziv date
          saglasnosti. Za to nam se obratite na{' '}
          <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>.
        </p>
        <p>
          Ako smatrate da obrada Vaših podataka krši propise o zaštiti podataka, možete podnijeti pritužbu nadzornom organu. U Austriji je to
          Datenschutzbehörde (austrijski organ za zaštitu podataka), Barichgasse 40–42, 1030 Wien,{' '}
          <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">www.dsb.gv.at</a>.
        </p>
      </div>
    </>
  )
}
