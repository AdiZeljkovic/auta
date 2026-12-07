import { SITE } from './site'

export type QA = { q: string; a: string }

export const FAQ: QA[] = [
  {
    q: 'Kostet mich die Anfrage etwas?',
    a: 'Nein. Das Senden Ihrer Fahrzeugdaten ist kostenlos und völlig unverbindlich. Sie entscheiden erst nach unserem Angebot, ob Sie verkaufen möchten.',
  },
  {
    q: 'Wird mein Auto irgendwo öffentlich inseriert?',
    a: 'Nein. Ihre Angaben und Fotos sind ausschließlich für uns sichtbar. Es gibt kein öffentliches Inserat, keine Anzeige in Suchmaschinen und keine Weitergabe an Dritte.',
  },
  {
    q: 'Welche Autos kaufen Sie an?',
    a: 'Grundsätzlich alle Marken und Modelle, auch Fahrzeuge mit hohem Kilometerstand, ohne gültiges Pickerl, mit Unfall-, Motor- oder Getriebeschaden. Beschreiben Sie den Zustand einfach so ehrlich wie möglich.',
  },
  {
    q: 'Wie schnell melden Sie sich?',
    a: `In der Regel ${SITE.responseTime}. Wir melden uns auf dem Weg, den Sie im Formular auswählen: per Anruf, WhatsApp, SMS oder E-Mail.`,
  },
  {
    q: 'Muss ich mich registrieren oder eine App installieren?',
    a: 'Nein. Das Formular funktioniert direkt im Browser, am Handy genauso wie am Computer. Ein Benutzerkonto ist nicht nötig.',
  },
  {
    q: 'Welche Fotos soll ich hochladen?',
    a: 'Am besten bei Tageslicht: Front und Heck schräg, beide Seiten, Innenraum vorne und hinten, das Kombiinstrument mit Kilometerstand und alle Schäden aus der Nähe. Bis zu 15 Fotos sind möglich. Sie werden beim Hochladen automatisch verkleinert.',
  },
  {
    q: 'Ist mein Wunschpreis verbindlich?',
    a: 'Nein. Der Wunschpreis hilft uns, Ihre Vorstellung einzuschätzen. Sie können das Feld auch leer lassen, wenn Sie lieber ein Angebot von uns erhalten möchten.',
  },
  {
    q: 'Wie läuft der eigentliche Verkauf ab?',
    a: 'Wenn unser Angebot für Sie passt, vereinbaren wir alles Weitere direkt mit Ihnen: Besichtigung, schriftlicher Kaufvertrag, Übergabe und Bezahlung. Über die Website selbst wird weder gekauft noch bezahlt.',
  },
  {
    q: 'Welche Unterlagen sollte ich bereithalten?',
    a: 'Zulassungsschein, Typenschein (falls vorhanden), das letzte §57a-Gutachten (Pickerl), Serviceheft bzw. Rechnungen sowie alle Schlüssel. Für die Anfrage selbst brauchen Sie noch keine Unterlagen.',
  },
  {
    q: 'Was passiert mit meinen Daten?',
    a: 'Wir verwenden Ihre Angaben ausschließlich, um Ihre Anfrage zu bearbeiten und Sie zu kontaktieren. Die Übertragung ist verschlüsselt, und auf Wunsch löschen wir Ihre Daten jederzeit. Details finden Sie in der Datenschutzerklärung.',
  },
]

export type Topic = {
  slug: string
  title: string
  h1: string
  lead: string
  description: string
  sections: { h: string; p: string }[]
  faq: QA[]
  damage?: string
  /** Kratki opis za kartice (DamageSection). */
  teaser: string
  sources?: Source[]
}

export type Source = { label: string; href: string }

export const SOURCES = {
  abmeldung: { label: 'oesterreich.gv.at: Abmeldung eines Kraftfahrzeuges', href: 'https://www.oesterreich.gv.at/de/themen/mobilitaet/kfz/2/Seite.060900' },
  privatverkauf: { label: 'ÖAMTC: Privater Autoverkauf, worauf muss ich achten?', href: 'https://www.oeamtc.at/news/privater-autoverkauf-worauf-muss-ich-achten-62941011' },
  autokauf: { label: 'ÖAMTC: Autokauf', href: 'https://www.oeamtc.at/thema/autokauf/' },
  gewaehrleistung: { label: 'ÖAMTC: Garantie und Gewährleistung beim Autokauf', href: 'https://www.oeamtc.at/thema/autokauf/garantie-und-gewaehrleistung-tipps-fuer-den-autokauf-16181720' },
  kaufvertrag: { label: 'ÖAMTC: Kaufvertrag für Privatpersonen (PDF)', href: 'https://www.oeamtc.at/Kaufvertrag+Privatperson+bf+Sept+26.pdf/17.930.500' },
  pickerl: { label: 'ÖAMTC: Neue §57a-Pickerl-Regelung in Österreich', href: 'https://www.oeamtc.at/thema/pickerl/neue-57a-pickerl-regelung-in-oesterreich-jetzt-intervall-fristen-berechnen-89430229' },
} satisfies Record<string, Source>

export const TOPICS: Topic[] = [
  {
    slug: 'auto-ohne-pickerl-verkaufen',
    title: 'Auto ohne Pickerl verkaufen – Ankauf in ganz Österreich',
    h1: 'Auto ohne Pickerl verkaufen',
    lead: 'Pickerl abgelaufen oder die §57a-Überprüfung nicht bestanden? Das muss kein teures Problem werden. Schicken Sie uns Ihr Fahrzeug online, auch ohne gültige Begutachtungsplakette.',
    description: 'Pickerl abgelaufen oder §57a-Überprüfung nicht bestanden? Auto ohne Pickerl online anbieten – kostenlos, unverbindlich, ohne öffentliches Inserat.',
    sections: [
      {
        h: 'Warum ein Auto ohne Pickerl schwer zu verkaufen ist',
        p: 'Ohne gültige Begutachtungsplakette nach §57a KFG darf ein Fahrzeug nach Ablauf der Toleranzfrist nicht mehr auf öffentlichen Straßen gefahren werden. Private Käufer schreckt das ab: keine Probefahrt, unklare Reparaturkosten, Transport nötig. Viele Inserate bleiben deshalb wochenlang online.',
      },
      {
        h: 'Reparieren oder verkaufen?',
        p: 'Wenn die Mängelliste lang ist, übersteigen die Reparaturkosten oft den Mehrwert, den ein neues Pickerl bringt. Ein ehrlicher Verkauf im aktuellen Zustand ist dann meist die wirtschaftlich bessere Lösung, ohne Werkstatt-Risiko und ohne Vorleistung.',
      },
      {
        h: 'Fristen beim Pickerl',
        p: 'Die wiederkehrende Begutachtung ist derzeit ab einem Monat vor bis vier Monate nach dem Monat möglich, der auf der Plakette gelocht ist. Laut ÖAMTC ändern sich Intervalle und Fristen mit 19. Mai 2027. Wer sein Auto ohnehin verkaufen will, muss vorher aber kein neues Pickerl machen lassen.',
      },
      {
        h: 'So bieten Sie Ihr Auto ohne Pickerl an',
        p: 'Geben Sie im Formular an, dass das Pickerl abgelaufen ist, und laden Sie, falls vorhanden, ein Foto des letzten Gutachtens mit der Mängelliste hoch. Je genauer die Angaben, desto realistischer unser Angebot. Wie das Fahrzeug abgeholt bzw. überstellt wird, besprechen wir direkt mit Ihnen.',
      },
    ],
    faq: [
      { q: 'Darf ich ein Auto ohne Pickerl überhaupt verkaufen?', a: 'Ja. Der Verkauf ist erlaubt. Nur das Fahren auf öffentlichen Straßen ist nach Ablauf der Toleranzfrist nicht mehr zulässig. Den Mängelzustand sollten Sie dem Käufer offenlegen.' },
      { q: 'Brauchen Sie das letzte Gutachten?', a: 'Es hilft sehr, ist aber keine Voraussetzung. Ein Foto der Mängelliste reicht für eine erste Einschätzung.' },
    ],
    damage: 'pickerl',
    teaser: 'Pickerl abgelaufen oder die §57a-Überprüfung nicht bestanden.',
    sources: [SOURCES.pickerl],
  },
  {
    slug: 'auto-mit-motorschaden-verkaufen',
    title: 'Auto mit Motorschaden verkaufen – kostenlos anfragen',
    h1: 'Auto mit Motorschaden verkaufen',
    lead: 'Kolbenfresser, Zylinderkopfdichtung, Steuerkette oder Turbo: Ein Motorschaden ist ärgerlich, aber Ihr Auto hat trotzdem einen Wert. Bieten Sie es uns im aktuellen Zustand an.',
    description: 'Auto mit Motorschaden verkaufen: Fahrzeugdaten und Fotos online senden, persönliches Angebot erhalten. Ohne Inserat, ohne Reparatur, ohne Vorleistung.',
    sections: [
      {
        h: 'Reparatur lohnt sich oft nicht',
        p: 'Ein Austauschmotor oder eine Generalüberholung kostet schnell mehrere tausend Euro, bei älteren Fahrzeugen mehr, als das Auto danach wert ist. Statt in eine teure Reparatur zu investieren, können Sie das Fahrzeug so verkaufen, wie es ist.',
      },
      {
        h: 'Was wir für eine Einschätzung brauchen',
        p: 'Beschreiben Sie die Symptome: Springt der Motor noch an? Gibt es Geräusche, Rauch, Öl- oder Kühlwasserverlust? Gibt es bereits eine Diagnose oder einen Kostenvoranschlag der Werkstatt? Fotos vom Motorraum und vom Kombiinstrument mit Warnleuchten helfen zusätzlich.',
      },
      {
        h: 'Ehrlichkeit zahlt sich aus',
        p: 'Ein klar beschriebener Schaden ist für uns kein Problem. Überraschungen bei der Besichtigung schon. Wer offen sagt, was kaputt ist, bekommt ein Angebot, das auch hält.',
      },
    ],
    faq: [
      { q: 'Kaufen Sie auch Autos, die gar nicht mehr anspringen?', a: 'Ja, auch nicht fahrbereite Fahrzeuge können Sie uns anbieten. Wählen Sie im Formular beim Zustand „Defekt / nicht fahrbereit“.' },
      { q: 'Muss ich den Schaden vorher diagnostizieren lassen?', a: 'Nein. Eine Werkstatt-Diagnose hilft, ist aber nicht nötig. Beschreiben Sie einfach, was Sie bemerkt haben.' },
    ],
    damage: 'motor',
    teaser: 'Kolbenfresser, Steuerkette, Turbo oder Zylinderkopfdichtung.',
  },
  {
    slug: 'unfallauto-verkaufen',
    title: 'Unfallauto verkaufen – Ankauf von Unfallfahrzeugen in Österreich',
    h1: 'Unfallauto verkaufen',
    lead: 'Blechschaden, Totalschaden laut Versicherung oder nur eine Delle mit Folgen? Bieten Sie uns Ihr Unfallfahrzeug online an, mit Fotos vom Schaden und ohne öffentliches Inserat.',
    description: 'Unfallauto verkaufen in Österreich: Fotos vom Schaden hochladen, unverbindliches Angebot erhalten. Kostenlos, diskret, ohne öffentliches Inserat.',
    sections: [
      {
        h: 'Unfallwagen privat verkaufen ist mühsam',
        p: 'Bei Unfallfahrzeugen melden sich in Kleinanzeigen vor allem Schnäppchenjäger mit Lowball-Angeboten. Dazu kommen Besichtigungen, Diskussionen über die Schadenshöhe und die Frage, wie das Auto überhaupt bewegt werden kann.',
      },
      {
        h: 'Fotos sind hier entscheidend',
        p: 'Fotografieren Sie den Schaden aus mehreren Winkeln und aus der Nähe, dazu das ganze Fahrzeug von allen Seiten. Falls vorhanden: ein Foto des Gutachtens oder Kostenvoranschlags. So können wir den Schaden realistisch einschätzen.',
      },
      {
        h: 'Nach dem Unfall: erst klären, dann verkaufen',
        p: 'Klären Sie vor dem Verkauf die Abwicklung mit Ihrer Versicherung bzw. der gegnerischen Versicherung, etwa ob ein Gutachter das Fahrzeug noch sehen muss. Danach steht einem Verkauf nichts im Weg.',
      },
    ],
    faq: [
      { q: 'Kaufen Sie auch Fahrzeuge mit Totalschaden?', a: 'Sie können uns auch wirtschaftliche Totalschäden anbieten. Ob und zu welchem Preis wir kaufen, hängt vom Fahrzeug und Schaden ab.' },
      { q: 'Muss das Auto fahrbereit sein?', a: 'Nein. Geben Sie im Formular an, ob das Fahrzeug fahrbereit ist. Alles Weitere besprechen wir direkt mit Ihnen.' },
    ],
    damage: 'unfall',
    teaser: 'Vom Blechschaden bis zum wirtschaftlichen Totalschaden.',
  },
  {
    slug: 'auto-mit-getriebeschaden-verkaufen',
    title: 'Auto mit Getriebeschaden verkaufen – ohne Reparatur',
    h1: 'Auto mit Getriebeschaden verkaufen',
    lead: 'Ein Gang, der nicht mehr hineingeht, ruckelndes Anfahren oder eine Automatik im Notlauf: Getriebeschäden sind teuer. Bieten Sie uns Ihr Auto so an, wie es ist.',
    description: 'Auto mit Getriebeschaden verkaufen: Schaltgetriebe, Automatik oder Doppelkupplung. Fotos und Daten online senden, Angebot erhalten, ohne Inserat.',
    sections: [
      {
        h: 'Typische Anzeichen',
        p: 'Geräusche beim Schalten, ein Gang, der herausspringt oder sich nur schwer einlegen lässt, Ruckeln beim Anfahren, ein Notlaufprogramm bei Automatik oder Doppelkupplung, Öl unter dem Getriebe. Oft sind auch Kupplung oder Zweimassenschwungrad beteiligt.',
      },
      {
        h: 'Reparieren oder verkaufen?',
        p: 'Eine Getriebeinstandsetzung oder ein Tauschgetriebe kann je nach Bauart mehrere tausend Euro kosten. Bei älteren Autos steht das selten im Verhältnis zum Fahrzeugwert. Ein Verkauf im aktuellen Zustand erspart Ihnen die Vorleistung und das Risiko, dass nach der Reparatur der nächste Fehler auftaucht.',
      },
      {
        h: 'Was wir für eine Einschätzung brauchen',
        p: 'Schaltgetriebe oder Automatik, seit wann das Problem besteht, ob das Auto noch fährt und, falls vorhanden, Diagnose oder Kostenvoranschlag der Werkstatt. Ein kurzes Video vom Geräusch können Sie uns gern per WhatsApp schicken.',
      },
    ],
    faq: [
      { q: 'Kaufen Sie auch Autos mit defektem Automatikgetriebe?', a: 'Ja. Ob Schaltgetriebe, Wandlerautomatik oder Doppelkupplung: Beschreiben Sie den Fehler und wählen Sie im Formular beim Schaden „Getriebeschaden“.' },
      { q: 'Das Auto fährt noch, nur das Schalten hakt. Soll ich trotzdem anfragen?', a: 'Gerne. Auch beginnende Probleme gehören in die Beschreibung. Dann passt unser Angebot auch noch bei der Besichtigung.' },
    ],
    damage: 'getriebe',
    teaser: 'Schaltgetriebe, Automatik oder Doppelkupplung, auch mit Kupplungsschaden.',
  },
  {
    slug: 'auto-mit-hohem-kilometerstand-verkaufen',
    title: 'Auto mit hohem Kilometerstand verkaufen – ohne Inserat',
    h1: 'Auto mit hohem Kilometerstand verkaufen',
    lead: '200.000 Kilometer und mehr schrecken private Käufer oft ab. Uns nicht. Gut gewartete Autos fahren noch lange, und auch sonst hat Ihr Fahrzeug einen Wert.',
    description: 'Auto mit hohem Kilometerstand verkaufen: auch über 200.000 km. Online anfragen, persönliches Angebot erhalten, kostenlos und ohne öffentliches Inserat.',
    sections: [
      {
        h: 'Warum Vielfahrer-Autos privat schwer weggehen',
        p: 'Auf Gebrauchtwagenportalen filtern viele Käufer nach Kilometerstand. Ab einer gewissen Grenze taucht Ihr Inserat gar nicht mehr auf, und wer sich trotzdem meldet, will vor allem den Preis drücken.',
      },
      {
        h: 'Was den Wert trotzdem stützt',
        p: 'Ein lückenloses Serviceheft, Rechnungen über große Wartungen wie Zahnriemen oder Kupplung, ein gültiges Pickerl und ein gepflegter Innenraum. Schreiben Sie das ins Formular, es fließt in unser Angebot ein.',
      },
      {
        h: 'Kilometerstand richtig angeben',
        p: 'Geben Sie den Stand an, der aktuell im Kombiinstrument steht, und laden Sie ein Foto davon hoch. Wurde der Tacho einmal getauscht, schreiben Sie das bitte dazu.',
      },
    ],
    faq: [
      { q: 'Gibt es eine Obergrenze beim Kilometerstand?', a: 'Nein. Sie können uns Autos mit jedem Kilometerstand anbieten. Wie unser Angebot ausfällt, hängt vom Gesamtzustand ab.' },
      { q: 'Ich habe kein vollständiges Serviceheft. Ist das ein Problem?', a: 'Nein. Rechnungen oder Notizen über Wartungen helfen, sind aber keine Voraussetzung.' },
    ],
    teaser: 'Viele Kilometer, aber gut gewartet. Auch weit über 200.000 km.',
  },
  {
    slug: 'altes-auto-verkaufen',
    title: 'Altes Auto verkaufen – Ankauf älterer Fahrzeuge in Österreich',
    h1: 'Altes Auto verkaufen',
    lead: 'Das Auto ist 15 oder 20 Jahre alt, steht seit Monaten in der Garage oder wird einfach nicht mehr gebraucht? Bieten Sie es uns an, bevor es weiter an Wert verliert.',
    description: 'Altes Auto verkaufen in Österreich: auch abgemeldet, lange gestanden oder ohne Pickerl. Kostenlos online anfragen, ohne öffentliches Inserat.',
    sections: [
      {
        h: 'Wenn das Auto nur noch steht',
        p: 'Der Zweitwagen in der Garage, das Auto der Eltern oder ein Fahrzeug aus einer Verlassenschaft: Je länger ein Auto steht, desto mehr leiden Batterie, Reifen und Bremsen. Ein zügiger Verkauf ist oft die beste Lösung.',
      },
      {
        h: 'Auch ohne Pickerl und mit Mängeln',
        p: 'Rost, ein müder Motor oder eine lange Mängelliste vom letzten Pickerl gehören bei älteren Autos dazu. Beschreiben Sie, was Sie wissen. Was Sie nicht wissen, klären wir bei der Besichtigung.',
      },
      {
        h: 'Unterlagen zusammensuchen',
        p: 'Zulassungsschein, Typenschein und alte Gutachten liegen bei älteren Autos oft verstreut. Für die Anfrage brauchen Sie nichts davon, für den Verkauf schon. Unsere Checkliste hilft beim Zusammensuchen.',
      },
    ],
    faq: [
      { q: 'Kaufen Sie auch Autos, die schon lange abgemeldet sind?', a: 'Ja, auch abgemeldete Fahrzeuge können Sie uns anbieten. Schreiben Sie in die Beschreibung, wie lange das Auto schon steht.' },
      { q: 'Lohnt sich die Anfrage bei einem sehr alten Auto überhaupt?', a: 'Das hängt von Modell und Zustand ab. Die Anfrage kostet nichts, und Sie entscheiden erst nach unserem Angebot.' },
    ],
    teaser: '15 Jahre und älter, lange gestanden oder schon abgemeldet.',
  },
]

export function getTopic(slug: string) {
  return TOPICS.find((t) => t.slug === slug)
}

export const STEPS = [
  { n: '01', t: 'Fahrzeugdaten eingeben', d: 'Marke, Modell, Erstzulassung, Kilometerstand. Ein paar Klicks, kein Fachwissen nötig.' },
  { n: '02', t: 'Fotos hochladen', d: 'Bis zu 15 Fotos direkt vom Handy. Sie werden automatisch verkleinert und sind schnell übertragen.' },
  { n: '03', t: 'Absenden, nicht öffentlich', d: 'Ihre Anfrage landet verschlüsselt direkt bei uns. Kein Inserat, keine Weitergabe an Dritte.' },
  { n: '04', t: 'Persönliche Rückmeldung', d: `Wir melden uns ${SITE.responseTime}, per Anruf, WhatsApp oder E-Mail, wie Sie es wünschen.` },
]

export const PHOTO_SHOTS = [
  'Front schräg',
  'Heck schräg',
  'Linke Seite',
  'Rechte Seite',
  'Innenraum vorne',
  'Rückbank / Kofferraum',
  'Tacho mit km-Stand',
  'Schäden aus der Nähe',
]
