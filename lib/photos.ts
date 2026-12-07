// Fotografije: Unsplash License (besplatno, i komercijalno; navođenje nije obavezno,
// ali ih navodimo u Impressumu). Klijent ih može zamijeniti vlastitim – isti nazivi u public/img.

export type Photo = { src: string; w: number; h: number; alt: string; credit: string; place?: string }

const p = (file: string, w: number, h: number, alt: string, credit: string, place?: string): Photo => ({
  src: `/img/${file}.jpg`, w, h, alt, credit, place,
})

export const PHOTOS = {
  hero: p('hero-octavia', 2000, 1333, 'Blauer Škoda Octavia Kombi auf einer frostigen Wiese vor einem Nadelwald', 'Pavel Golasowski'),
  golfGti: p('golf-gti', 2000, 1334, 'Weißer VW Golf auf einer kurvigen Straße vor kahlen Bäumen', 'Autotrader UK'),
  golf: p('golf', 2000, 903, 'Silberner VW Golf, am Straßenrand geparkt', 'Luciano Oliveira'),
  audi: p('audi-abend', 1800, 1200, 'Blauer Audi A4 am Abend vor einem Gebäude', 'Arvid Skywalker'),
  schluessel: p('schluessel', 1400, 2100, 'Übergabe eines Autoschlüssels von Hand zu Hand', 'Mehmet Talha Onuk'),
  handy: p('handy-fotos', 1400, 2101, 'Autos werden mit dem Handy fotografiert', 'Swansway Motor Group'),
  werkstatt: p('werkstatt', 1800, 1200, 'Mechaniker prüft den Motorraum eines Autos', 'Dextar Studio'),
  motorraum: p('motorraum', 1800, 1013, 'Mechaniker beugt sich über einen offenen Motorraum', 'Kate Ibragimova'),
  pruefung: p('pruefung', 1400, 2100, 'Mechaniker und Kundin prüfen ein Auto auf der Hebebühne', 'Mehmet Talha Onuk'),
  unfall: p('unfall', 1400, 2100, 'Heck eines Autos mit Delle nach einem Auffahrunfall', 'Macourt Media'),
  oel: p('oel', 1800, 1200, 'Motoröl wird in einen Motor nachgefüllt', 'Tim Mossholder'),
  wien: p('wien', 2000, 1331, 'Blick über die Dächer Wiens auf den Stephansdom bei Sonnenuntergang', 'Jacek Dylag', 'Wien, Stephansdom'),
  wienKohlmarkt: p('wien-kohlmarkt', 1800, 1197, 'Kohlmarkt in Wien mit Blick auf die Hofburg', 'Anna Hunko', 'Wien, Kohlmarkt'),
  graz: p('graz', 1600, 2400, 'Grazer Uhrturm auf dem Schloßberg über der Altstadt', 'Leonhard Niederwimmer', 'Graz, Uhrturm'),
  steiermark: p('steiermark', 1600, 2134, 'Dächer der Grazer Altstadt mit Blick auf die Herrengasse', 'Vidisha Sanghvi', 'Graz, Altstadt'),
  linz: p('linz', 1600, 2134, 'Brücke in Linz am Abend mit beleuchtetem Lentos', 'Martin H', 'Linz'),
  salzburg: p('salzburg', 1800, 2400, 'Salzburger Altstadt mit der Festung Hohensalzburg', 'Victor Malyushev', 'Salzburg'),
  tirol: p('tirol', 1600, 2400, 'Kirchturm vor verschneiten Bergen in Tirol', 'Alexander Kaufmann'),
  alpenstrasse: p('alpenstrasse', 1600, 2842, 'Autos auf einer Bergstraße zwischen Wäldern und Felsen', 'Vinicius Eloy Bailo'),
  pass: p('passstrasse', 1800, 2400, 'Serpentinenstraße über einen Alpenpass', 'Zane Priedīte'),
  linzDonau: p('linz-donau', 2000, 1333, 'Linzer Donauufer mit Blick auf die Altstadt', 'Leonhard Niederwimmer', 'Linz, Donaulände'),
  salzburgSalzach: p('salzburg-salzach', 2000, 1125, 'Salzburger Altstadt an der Salzach mit der Festung Hohensalzburg', 'Arjun Raj', 'Salzburg, Salzachkai'),
  innsbruckInn: p('innsbruck-inn', 2000, 1333, 'Bunte Häuser am Inn in Innsbruck vor der Nordkette', 'Luca', 'Innsbruck, Mariahilf'),
  kaerntenSee: p('kaernten-see', 2000, 1333, 'Blick über einen Kärntner See bei Morgenlicht', 'Sebastian Kuss', 'Kärnten'),
  vorarlbergRheintal: p('vorarlberg-rheintal', 2000, 1507, 'Blick über das Vorarlberger Rheintal auf die Berge', 'Andreas Weilguny', 'Vorarlberg, Rheintal'),
  bregenzBodensee: p('bregenz-bodensee', 2000, 1125, 'Steg mit Pavillon am Bodensee', 'Wolfgang Weiser', 'Bodensee'),
  wachauDuernstein: p('wachau-duernstein', 2000, 1333, 'Herbstliche Gasse in Dürnstein in der Wachau', 'Radek Kozák', 'Dürnstein, Wachau'),
  wachauDonau: p('wachau-donau', 2000, 1333, 'Weg an der Donau in der Wachau mit Stiftskirche im Hintergrund', 'Scorn Pion', 'Wachau'),
  hallstatt: p('hallstatt', 2000, 1333, 'Hallstatt am See vor den Bergen des Salzkammerguts', 'GWANGJIN GO', 'Hallstatt'),
  grazMur: p('graz-mur', 2000, 1400, 'Brücke über die Mur in Graz mit dem Schloßberg', 'Lazar Gugleta', 'Graz, Mur'),
  karosserie: p('karosserie', 1720, 1333, 'Karosseriebauer arbeitet am Heck eines dunklen Autos', 'Zoshua Colah'),
  motorWerkzeug: p('motor-werkzeug', 2000, 1333, 'Mechaniker arbeitet mit einer Ratsche im Motorraum', 'Sasun Bughdaryan'),
  werkstattHalle: p('werkstatt-halle', 2000, 1009, 'Helle Werkstatthalle mit Hebebühnen', 'Mehmet Talha Onuk'),
  altesAuto: p('altes-auto', 2000, 1333, 'Graues Auto am Straßenrand mit Zettel unter dem Scheibenwischer', 'Claudio Schwarz'),
  schluesselbund: p('schluesselbund', 2000, 1125, 'Schlüsselbund mit Autoschlüssel auf einem Holztisch', 'Filip Szalbot'),
  kaufvertrag: p('kaufvertrag', 2000, 1125, 'Zwei Männer unterschreiben einen Vertrag am Tisch', 'Vitaly Gariev'),
  schaltknauf: p('schaltknauf', 2000, 1665, 'Hand am Schaltknauf eines Autos mit Schaltgetriebe', 'Todd Jiang'),
  tacho: p('tacho', 2000, 1333, 'Digitales Kombiinstrument mit Kilometerstand', 'William A'),
  enyaq: p('enyaq-einfahrt', 2000, 1400, 'Weißer Škoda in einer Hauseinfahrt vor herbstlichen Bäumen', 'Autotrader UK'),
} as const

/** Fotografija za lokalnu stranicu: grad, pa pokrajina, pa neutralna alpska. */
const BY_LOCATION: Record<string, Photo> = {
  wien: PHOTOS.wien,
  niederoesterreich: PHOTOS.wachauDuernstein,
  'st-poelten': PHOTOS.wachauDonau,
  'wiener-neustadt': PHOTOS.wachauDonau,
  oberoesterreich: PHOTOS.hallstatt,
  linz: PHOTOS.linzDonau,
  'salzburg-land': PHOTOS.salzburgSalzach,
  salzburg: PHOTOS.salzburgSalzach,
  steiermark: PHOTOS.grazMur,
  graz: PHOTOS.grazMur,
  tirol: PHOTOS.innsbruckInn,
  innsbruck: PHOTOS.innsbruckInn,
  kaernten: PHOTOS.kaerntenSee,
  vorarlberg: PHOTOS.vorarlbergRheintal,
  bregenz: PHOTOS.bregenzBodensee,
  burgenland: PHOTOS.audi,
}
export function locationPhoto(slug: string, state: string): Photo {
  return BY_LOCATION[slug] ?? BY_LOCATION[state] ?? PHOTOS.audi
}
