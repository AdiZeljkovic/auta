// Pomoćne funkcije za zajedničke komponente (Sections, PageHero, Footer, karta):
// alt-tekstovi fotografija, kratki nazivi tema i nazivi pokrajina u jeziku.
import type { Topic } from '../content'
import { PHOTOS, type Photo } from '../photos'
import { barePath, href, type Lang } from './lang'
import { locName } from './content'

/** Interni link u jeziku; radi i ako putanja već ima prefiks (/bs/faq ostaje /bs/faq). */
export const localHref = (lang: Lang, path: string) => href(lang, barePath(path))

type PhotoText = { alt: string; place?: string }

const PHOTOS_BS: Record<keyof typeof PHOTOS, PhotoText> = {
  hero: { alt: 'Plava Škoda Octavia karavan na zaleđenoj livadi ispred četinarske šume' },
  golfGti: { alt: 'Bijeli VW Golf na krivudavoj cesti ispred golih stabala' },
  golf: { alt: 'Srebrni VW Golf parkiran uz cestu' },
  audi: { alt: 'Plavi Audi A4 navečer ispred zgrade' },
  schluessel: { alt: 'Predaja ključa auta iz ruke u ruku' },
  handy: { alt: 'Automobili se fotografišu mobitelom' },
  werkstatt: { alt: 'Mehaničar pregleda motorni prostor auta' },
  motorraum: { alt: 'Mehaničar se naginje nad otvoreni motorni prostor' },
  pruefung: { alt: 'Mehaničar i mušterija pregledaju auto na dizalici' },
  unfall: { alt: 'Zadnji dio auta s udubljenjem nakon sudara' },
  oel: { alt: 'Dolijevanje motornog ulja u motor' },
  wien: { alt: 'Pogled preko krovova Beča na katedralu Svetog Stjepana u zalazak sunca', place: 'Beč, Stephansdom' },
  wienKohlmarkt: { alt: 'Kohlmarkt u Beču s pogledom na Hofburg', place: 'Beč, Kohlmarkt' },
  graz: { alt: 'Sahat-kula Uhrturm na brdu Schloßberg iznad starog dijela Graza', place: 'Graz, Uhrturm' },
  steiermark: { alt: 'Krovovi starog dijela Graza s pogledom na ulicu Herrengasse', place: 'Graz, stari grad' },
  linz: { alt: 'Most u Linzu navečer s osvijetljenim muzejom Lentos', place: 'Linz' },
  salzburg: { alt: 'Stari dio Salzburga s tvrđavom Hohensalzburg', place: 'Salzburg' },
  tirol: { alt: 'Crkveni toranj ispred zasniježenih planina u Tirolu' },
  alpenstrasse: { alt: 'Automobili na planinskoj cesti između šuma i stijena' },
  pass: { alt: 'Serpentine preko alpskog prijevoja' },
  linzDonau: { alt: 'Obala Dunava u Linzu s pogledom na stari grad', place: 'Linz, Donaulände' },
  salzburgSalzach: { alt: 'Stari dio Salzburga uz rijeku Salzach s tvrđavom Hohensalzburg', place: 'Salzburg, Salzachkai' },
  innsbruckInn: { alt: 'Šarene kuće uz rijeku Inn u Innsbrucku ispred planine Nordkette', place: 'Innsbruck, Mariahilf' },
  kaerntenSee: { alt: 'Pogled preko jezera u Koruškoj u jutarnjem svjetlu', place: 'Koruška' },
  vorarlbergRheintal: { alt: 'Pogled preko doline Rajne u Vorarlbergu prema planinama', place: 'Vorarlberg, Rheintal' },
  bregenzBodensee: { alt: 'Drveni mol s paviljonom na Bodenskom jezeru', place: 'Bodensko jezero' },
  wachauDuernstein: { alt: 'Jesenja uličica u Dürnsteinu u dolini Wachau', place: 'Dürnstein, Wachau' },
  wachauDonau: { alt: 'Staza uz Dunav u dolini Wachau sa samostanskom crkvom u pozadini', place: 'Wachau' },
  hallstatt: { alt: 'Hallstatt na jezeru ispred planina Salzkammerguta', place: 'Hallstatt' },
  grazMur: { alt: 'Most preko rijeke Mur u Grazu s brdom Schloßberg', place: 'Graz, Mur' },
  karosserie: { alt: 'Limar radi na zadnjem dijelu tamnog auta' },
  motorWerkzeug: { alt: 'Mehaničar radi ključem u motornom prostoru' },
  werkstattHalle: { alt: 'Svijetla radionička hala s dizalicama' },
  altesAuto: { alt: 'Sivi auto uz cestu s papirićem ispod brisača' },
  schluesselbund: { alt: 'Svežanj ključeva s ključem auta na drvenom stolu' },
  kaufvertrag: { alt: 'Dva muškarca potpisuju ugovor za stolom' },
  schaltknauf: { alt: 'Ruka na ručici manuelnog mjenjača' },
  tacho: { alt: 'Digitalna instrument tabla s kilometražom' },
  enyaq: { alt: 'Bijela Škoda na prilazu kući ispred jesenjeg drveća' },
}

const BY_SRC: Record<string, PhotoText> = Object.fromEntries(
  (Object.keys(PHOTOS) as (keyof typeof PHOTOS)[]).map((k) => [PHOTOS[k].src, PHOTOS_BS[k]]),
)

/** Fotografija s alt-tekstom (i oznakom mjesta) u jeziku `lang`. */
export function photoIn(photo: Photo, lang: Lang): Photo {
  const b = lang === 'bs' ? BY_SRC[photo.src] : undefined
  return b ? { ...photo, alt: b.alt, place: photo.place ? (b.place ?? photo.place) : undefined } : photo
}

const TOPIC_SHORT_BS: Record<string, string> = {
  'auto-ohne-pickerl-verkaufen': 'Auto bez Pickerla',
  'auto-mit-motorschaden-verkaufen': 'Auto s kvarom motora',
  'unfallauto-verkaufen': 'Havarisano auto',
  'auto-mit-getriebeschaden-verkaufen': 'Auto s kvarom mjenjača',
  'auto-mit-hohem-kilometerstand-verkaufen': 'Auto s velikom kilometražom',
  'altes-auto-verkaufen': 'Staro auto',
}

/** Kratki naziv teme za liste: „Auto ohne Pickerl“ / „Auto bez Pickerla“. */
export const topicShort = (t: Topic, lang: Lang) =>
  (lang === 'bs' ? TOPIC_SHORT_BS[t.slug] : undefined) ?? t.h1.replace(/ verkaufen$/, '')

/** Naziv lokacije bez dodatka „(Land)“ / „(pokrajina)“. */
export const placeName = (slug: string, lang: Lang) => locName(slug, lang).replace(/ \((Land|pokrajina)\)$/, '')
