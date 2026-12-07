import 'server-only'
import { db } from './db'
import type { Sablon } from './template-fill'

const DEFAULTS: Omit<Sablon, 'id' | 'pos'>[] = [
  {
    title_bs: 'Potvrda prijema',
    title_de: 'Eingangsbestätigung',
    body_de:
      'Grüß Gott {ime},\n\ndanke für Ihre Anfrage zu Ihrem {vozilo} (Nr. {ref}). Wir sehen uns die Angaben und Fotos an und melden uns heute noch mit einer Einschätzung.\n\nFreundliche Grüße\n{firma}\n{telefon_firme}',
    body_bs:
      'Dobar dan {ime},\n\nhvala Vam na upitu za Vaš {vozilo} (br. {ref}). Pregledat ćemo podatke i fotografije i javiti Vam se još danas s procjenom.\n\nSrdačan pozdrav\n{firma}\n{telefon_firme}',
  },
  {
    title_bs: 'Dodatne fotografije',
    title_de: 'Weitere Fotos',
    body_de:
      'Grüß Gott {ime},\n\nfür ein genaues Angebot zu Ihrem {vozilo} bräuchten wir noch ein paar Fotos: Tacho mit Kilometerstand, Innenraum vorne und hinten, Motorraum sowie eventuelle Schäden aus der Nähe.\n\nSie können die Fotos direkt hier hochladen, ohne Anmeldung:\n{link_fotografije}\n\nDanke und freundliche Grüße\n{firma}',
    body_bs:
      'Dobar dan {ime},\n\nza tačnu ponudu za Vaš {vozilo} trebalo bi nam još nekoliko fotografija: brzinomjer s kilometražom, unutrašnjost naprijed i nazad, motorni prostor i eventualna oštećenja izbliza.\n\nFotografije možete poslati direktno ovdje, bez prijave:\n{link_fotografije}\n\nHvala i srdačan pozdrav\n{firma}',
  },
  {
    title_bs: 'Naša ponuda',
    title_de: 'Unser Angebot',
    body_de:
      'Grüß Gott {ime},\n\nnach Durchsicht Ihrer Angaben können wir Ihnen für Ihren {vozilo} {nasa_ponuda} anbieten. Bezahlt wird bei der Übergabe, die Abmeldung erledigen wir gemeinsam mit Ihnen.\n\nDas Angebot setzt voraus, dass das Fahrzeug bei der Besichtigung den Angaben entspricht. Passt Ihnen das? Dann vereinbaren wir gleich einen Termin.\n\nFreundliche Grüße\n{firma}\n{telefon_firme}',
    body_bs:
      'Dobar dan {ime},\n\nnakon pregleda Vaših podataka za Vaš {vozilo} možemo Vam ponuditi {nasa_ponuda}. Isplata je pri preuzimanju, a odjavu vozila obavljamo zajedno s Vama.\n\nPonuda važi ako vozilo pri pregledu odgovara navedenim podacima. Odgovara li Vam? Onda odmah dogovorimo termin.\n\nSrdačan pozdrav\n{firma}\n{telefon_firme}',
  },
  {
    title_bs: 'Termin za pregled',
    title_de: 'Besichtigungstermin',
    body_de:
      'Grüß Gott {ime},\n\nwann würde Ihnen eine Besichtigung Ihres {vozilo} passen? Wir kommen zu Ihnen. Bitte halten Sie Typenschein, Zulassungsschein, alle Schlüssel und, falls vorhanden, das Serviceheft bereit.\n\nFreundliche Grüße\n{firma}\n{telefon_firme}',
    body_bs:
      'Dobar dan {ime},\n\nkada bi Vam odgovarao pregled Vašeg vozila {vozilo}? Dolazimo kod Vas. Molimo pripremite Typenschein, Zulassungsschein, sve ključeve i servisnu knjižicu ako je imate.\n\nSrdačan pozdrav\n{firma}\n{telefon_firme}',
  },
  {
    title_bs: 'Podsjetnik',
    title_de: 'Nachfrage',
    body_de:
      'Grüß Gott {ime},\n\nwir wollten kurz nachfragen, ob Sie Ihren {vozilo} noch verkaufen möchten. Unser Angebot steht weiterhin. Melden Sie sich einfach, wenn Sie Fragen haben.\n\nFreundliche Grüße\n{firma}\n{telefon_firme}',
    body_bs:
      'Dobar dan {ime},\n\nsamo da provjerimo da li još želite prodati Vaš {vozilo}. Naša ponuda i dalje važi. Javite nam se ako imate pitanja.\n\nSrdačan pozdrav\n{firma}\n{telefon_firme}',
  },
  {
    title_bs: 'Ljubazno odbijanje',
    title_de: 'Absage',
    body_de:
      'Grüß Gott {ime},\n\ndanke für Ihr Vertrauen und Ihre Anfrage zu Ihrem {vozilo}. Leider passt das Fahrzeug derzeit nicht in unseren Ankauf, daher können wir Ihnen kein Angebot machen.\n\nWir wünschen Ihnen viel Erfolg beim Verkauf.\n\nFreundliche Grüße\n{firma}',
    body_bs:
      'Dobar dan {ime},\n\nhvala Vam na povjerenju i upitu za Vaš {vozilo}. Nažalost, vozilo trenutno ne odgovara našem otkupu, pa Vam ne možemo dati ponudu.\n\nŽelimo Vam uspjeh u prodaji.\n\nSrdačan pozdrav\n{firma}',
  },
]

function seed() {
  const n = (db.prepare('SELECT COUNT(*) AS c FROM sabloni').get() as { c: number }).c
  if (n > 0) return
  // Ako je korisnik obrisao sve šablone, ne vraćamo ih ponovo.
  const done = db.prepare("SELECT value FROM postavke WHERE key = 'sabloni_seeded'").get()
  if (done) return
  const ins = db.prepare('INSERT INTO sabloni (pos, title_bs, title_de, body_de, body_bs) VALUES (?, ?, ?, ?, ?)')
  DEFAULTS.forEach((t, i) => ins.run(i, t.title_bs, t.title_de, t.body_de, t.body_bs))
  db.prepare("INSERT OR REPLACE INTO postavke (key, value) VALUES ('sabloni_seeded', '1')").run()
}

export function listTemplates(): Sablon[] {
  seed()
  return (db.prepare('SELECT id, pos, title_bs, title_de, body_de, body_bs FROM sabloni ORDER BY pos, id').all() as Sablon[]).map((t) => ({ ...t }))
}
