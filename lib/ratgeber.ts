import { SOURCES, type Source } from './content'
import { PHOTOS, type Photo } from './photos'

/**
 * Ratgeber-Artikel. Rechtliche Angaben nur mit Quelle (oesterreich.gv.at, ÖAMTC),
 * Stand siehe `updated`. Vor dem Livegang vom Auftraggeber gegenlesen lassen.
 */
export type Block = { h: string; p?: string[]; list?: string[]; check?: boolean }

export type Article = {
  slug: string
  title: string
  h1: string
  short: string
  lead: string
  description: string
  photo: Photo
  position?: string
  updated: string
  blocks: Block[]
  sources: Source[]
  related: { href: string; label: string }[]
}

export const ARTICLES: Article[] = [
  {
    slug: 'auto-abmelden',
    title: 'Auto abmelden in Österreich – Ablauf, Unterlagen, Kosten',
    h1: 'Auto abmelden in Österreich',
    short: 'Wo, mit welchen Unterlagen und was mit den Kennzeichen passiert.',
    lead: 'Wo Sie Ihr Auto abmelden können, was Sie mitbringen müssen und was mit Kennzeichen und Zulassungsschein passiert.',
    description: 'Auto abmelden in Österreich: bei jeder Zulassungsstelle und ohne Gebühren. Welche Unterlagen Sie brauchen und was mit den Kennzeichen passiert.',
    photo: PHOTOS.golf,
    position: '50% 60%',
    updated: '2026-12-07',
    blocks: [
      {
        h: 'Wo kann ich mein Auto abmelden?',
        p: [
          'Bei jeder Zulassungsstelle in Österreich. Sie müssen also nicht dorthin, wo das Auto angemeldet wurde. Zulassungsstellen finden Sie bei den Kfz-Versicherungen.',
        ],
      },
      {
        h: 'Was kostet die Abmeldung?',
        p: ['Nichts. Für die Abmeldung fallen keine Gebühren an.'],
      },
      {
        h: 'Diese Unterlagen brauchen Sie',
        list: [
          'Amtlicher Lichtbildausweis',
          'Zulassungsbescheinigung Teil I und Teil II',
          'Genehmigungsnachweis, zum Beispiel den Typenschein',
          'Beide Kennzeichentafeln',
          'Eine Vollmacht, wenn jemand anderer für Sie abmeldet',
        ],
        check: true,
        p: ['Im Zweifel lohnt sich ein kurzer Anruf bei der Zulassungsstelle, bevor Sie hinfahren.'],
      },
      {
        h: 'Was passiert mit den Kennzeichen?',
        p: [
          'Die Kennzeichentafeln geben Sie bei der Abmeldung ab, sie werden entwertet. Wenn Sie Ihr Kennzeichen später wieder verwenden möchten, können Sie es bis zu zwölf Monate lang freihalten lassen.',
        ],
      },
      {
        h: 'Und der Zulassungsschein?',
        p: [
          'Teil I der Zulassungsbescheinigung bleibt nach der Abmeldung bei Ihnen, mit der Bestätigung der Abmeldung. Zulassungsbescheinigungen im Scheckkartenformat werden dabei gelocht.',
        ],
      },
      {
        h: 'Ohne Kennzeichen nicht auf die Straße',
        p: [
          'Ein abgemeldetes Auto ohne Kennzeichen darf nicht auf einer öffentlichen Straße stehen bleiben. Klären Sie vorher, wo das Auto bis zur Übergabe parkt, etwa in der Garage oder auf einem privaten Stellplatz.',
        ],
      },
      {
        h: 'Abmeldung beim Verkauf an uns',
        p: ['Wann und von wem das Auto abgemeldet wird, stimmen wir beim Verkauf mit Ihnen ab. So müssen Sie keine Wege doppelt machen.'],
      },
    ],
    sources: [SOURCES.abmeldung, SOURCES.privatverkauf],
    related: [
      { href: '/ratgeber/kaufvertrag-auto', label: 'Kaufvertrag beim Autoverkauf' },
      { href: '/ratgeber/checkliste-auto-verkaufen', label: 'Checkliste fürs Auto verkaufen' },
    ],
  },
  {
    slug: 'kaufvertrag-auto',
    title: 'Kaufvertrag beim Autoverkauf – was hineingehört',
    h1: 'Kaufvertrag beim Autoverkauf',
    short: 'Was drinstehen sollte und wo Sie eine Vorlage finden.',
    lead: 'Ein schriftlicher Kaufvertrag schafft Klarheit für beide Seiten. Was hineingehört, worauf Sie als Privatperson achten sollten und wo Sie eine Vorlage finden.',
    description: 'Kaufvertrag für den privaten Autoverkauf in Österreich: Was hineingehört, Gewährleistungsausschluss, Übergabezeitpunkt und Mustervertrag vom ÖAMTC.',
    photo: PHOTOS.kaufvertrag,
    position: '50% 45%',
    updated: '2026-12-07',
    blocks: [
      {
        h: 'Warum schriftlich?',
        p: [
          'Schwarz auf weiß steht dann, wer was verkauft hat, zu welchem Preis und in welchem Zustand. Das vermeidet Streit nach der Übergabe.',
          'Der Käufer braucht den Kaufvertrag außerdem, wenn er das Auto auf sich anmeldet. Dazu kommen ein gültiges §57a-Gutachten, falls eines nötig ist, der Genehmigungsnachweis und eine Versicherungsbestätigung.',
        ],
      },
      {
        h: 'Das gehört hinein',
        list: [
          'Name, Adresse und Geburtsdatum von Verkäufer und Käufer',
          'Marke, Modell, Fahrgestellnummer und Kennzeichen',
          'Erstzulassung und Kilometerstand bei der Übergabe',
          'Kaufpreis und Art der Bezahlung',
          'Bekannte Schäden und Mängel',
          'Mitgegebene Unterlagen, Schlüssel und Zubehör',
          'Datum und Uhrzeit der Übergabe',
          'Unterschriften beider Seiten',
        ],
        check: true,
      },
      {
        h: 'Schäden offen hineinschreiben',
        p: ['Was Sie über Schäden und Mängel wissen, gehört in den Vertrag. Ein klar beschriebener Mangel ist für beide Seiten besser als eine Überraschung nach dem Verkauf.'],
      },
      {
        h: 'Gewährleistung als Privatperson',
        p: ['Wenn Sie privat verkaufen, können Sie die Gewährleistung ausschließen. Das sollte ausdrücklich im Vertrag stehen.'],
      },
      {
        h: 'Vorlage vom ÖAMTC',
        p: ['Der ÖAMTC stellt einen Mustervertrag für den Kauf zwischen Privatpersonen bereit. Er enthält alle wichtigen Felder und ist eine gute Grundlage. Den Link finden Sie unten bei den Quellen.'],
      },
      {
        h: 'Beim Verkauf an uns',
        p: ['Den Kaufvertrag setzen wir bei der Übergabe gemeinsam mit Ihnen auf und gehen ihn Punkt für Punkt durch, bevor Geld und Schlüssel den Besitzer wechseln.'],
      },
    ],
    sources: [SOURCES.kaufvertrag, SOURCES.autokauf, SOURCES.gewaehrleistung],
    related: [
      { href: '/ratgeber/auto-abmelden', label: 'Auto abmelden in Österreich' },
      { href: '/ratgeber/checkliste-auto-verkaufen', label: 'Checkliste fürs Auto verkaufen' },
    ],
  },
  {
    slug: 'checkliste-auto-verkaufen',
    title: 'Checkliste: Auto verkaufen in Österreich',
    h1: 'Checkliste fürs Auto verkaufen',
    short: 'Unterlagen, Vorbereitung, Fotos, Übergabe. Zum Abhaken.',
    lead: 'Von den Unterlagen bis zur Abmeldung: woran Sie beim Verkauf Ihres Autos denken sollten. Zum Abhaken, Punkt für Punkt.',
    description: 'Checkliste zum Autoverkauf in Österreich: Unterlagen, Vorbereitung, Fotos, Pickerl, Kaufvertrag, Übergabe und Abmeldung auf einen Blick.',
    photo: PHOTOS.schluesselbund,
    position: '50% 55%',
    updated: '2026-12-07',
    blocks: [
      {
        h: 'Unterlagen bereitlegen',
        list: [
          'Zulassungsbescheinigung Teil I und Teil II',
          'Typenschein bzw. Genehmigungsnachweis',
          'Letztes §57a-Gutachten mit Mängelliste',
          'Serviceheft und Werkstattrechnungen',
          'Alle Schlüssel, Codekarte, Felgenschloss-Adapter',
        ],
        check: true,
      },
      {
        h: 'Auto vorbereiten',
        list: [
          'Innen und außen reinigen',
          'Persönliche Sachen ausräumen, auch Handschuhfach und Kofferraum',
          'Gekoppelte Handys und gespeicherte Adressen im Navi löschen',
          'Bekannte Schäden notieren, damit nichts vergessen wird',
        ],
        check: true,
      },
      {
        h: 'Fotos machen',
        list: [
          'Bei Tageslicht und mit etwas Abstand',
          'Front und Heck schräg, beide Seiten',
          'Innenraum vorne und hinten',
          'Kombiinstrument mit Kilometerstand',
          'Jeden Schaden aus der Nähe',
        ],
        check: true,
        p: [
          'Für ein öffentliches Inserat rät der ÖAMTC, das Kennzeichen auf den Fotos unkenntlich zu machen. Bei einer Anfrage an uns ist das nicht nötig, weil die Fotos nur unser Team sieht.',
        ],
      },
      {
        h: 'Pickerl prüfen',
        p: [
          'Ein gültiges Pickerl macht den Verkauf an Privatkäufer leichter, Pflicht für den Verkauf ist es nicht. Die Begutachtung ist derzeit ab einem Monat vor bis vier Monate nach dem gelochten Monat möglich. Mit 19. Mai 2027 ändern sich laut ÖAMTC Intervalle und Fristen.',
        ],
      },
      {
        h: 'Verkauf und Übergabe',
        list: [
          'Schriftlicher Kaufvertrag mit Datum und Uhrzeit der Übergabe',
          'Bezahlung klären, bevor die Schlüssel übergeben werden',
          'Unterlagen und alle Schlüssel übergeben',
          'Auto abmelden und Kennzeichentafeln abgeben',
        ],
        check: true,
      },
    ],
    sources: [SOURCES.privatverkauf, SOURCES.pickerl, SOURCES.abmeldung],
    related: [
      { href: '/ratgeber/kaufvertrag-auto', label: 'Kaufvertrag beim Autoverkauf' },
      { href: '/ratgeber/auto-abmelden', label: 'Auto abmelden in Österreich' },
    ],
  },
]

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug)
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' })
