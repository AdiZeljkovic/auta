// Gemeinsame Stammdaten für Formular (DE) und Admin-Panel (BS).

export const BRANDS = [
  'Volkswagen', 'Audi', 'BMW', 'Mercedes-Benz', 'Škoda', 'Seat', 'Cupra', 'Opel', 'Ford',
  'Toyota', 'Renault', 'Peugeot', 'Citroën', 'Hyundai', 'Kia', 'Dacia', 'Fiat', 'Mazda',
  'Nissan', 'Volvo', 'Suzuki', 'Mitsubishi', 'Honda', 'Mini', 'Tesla', 'Porsche', 'Land Rover',
  'Jeep', 'Alfa Romeo', 'Subaru', 'Lexus', 'Jaguar', 'Smart', 'MG', 'BYD', 'Lancia', 'Chevrolet',
] as const

export const POPULAR_BRANDS = ['Volkswagen', 'BMW', 'Audi', 'Mercedes-Benz', 'Škoda', 'Seat', 'Opel', 'Ford'] as const

export const MODELS: Record<string, string[]> = {
  Volkswagen: ['Golf', 'Polo', 'Passat', 'Tiguan', 'Touran', 'T-Roc', 'Caddy', 'Sharan', 'Up!', 'Arteon', 'ID.3', 'ID.4', 'Transporter', 'T-Cross', 'Touareg'],
  Audi: ['A1', 'A3', 'A4', 'A5', 'A6', 'A8', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'TT', 'e-tron'],
  BMW: ['1er', '2er', '3er', '4er', '5er', '7er', 'X1', 'X2', 'X3', 'X5', 'X6', 'i3', 'iX'],
  'Mercedes-Benz': ['A-Klasse', 'B-Klasse', 'C-Klasse', 'E-Klasse', 'S-Klasse', 'CLA', 'GLA', 'GLB', 'GLC', 'GLE', 'Vito', 'Sprinter'],
  Škoda: ['Octavia', 'Fabia', 'Superb', 'Kodiaq', 'Karoq', 'Kamiq', 'Scala', 'Rapid', 'Yeti', 'Enyaq'],
  Seat: ['Leon', 'Ibiza', 'Ateca', 'Arona', 'Tarraco', 'Alhambra', 'Toledo'],
  Cupra: ['Formentor', 'Leon', 'Born', 'Ateca'],
  Opel: ['Astra', 'Corsa', 'Insignia', 'Mokka', 'Zafira', 'Meriva', 'Grandland', 'Crossland', 'Vivaro'],
  Ford: ['Focus', 'Fiesta', 'Mondeo', 'Kuga', 'Puma', 'S-Max', 'Galaxy', 'Transit', 'C-Max', 'EcoSport'],
  Toyota: ['Yaris', 'Corolla', 'Auris', 'RAV4', 'C-HR', 'Aygo', 'Prius', 'Land Cruiser', 'Hilux'],
  Renault: ['Clio', 'Mégane', 'Captur', 'Scénic', 'Kadjar', 'Twingo', 'Zoe', 'Kangoo', 'Trafic'],
  Peugeot: ['208', '308', '2008', '3008', '5008', '508', 'Partner', 'Rifter'],
  Citroën: ['C3', 'C4', 'C5 Aircross', 'Berlingo', 'C1', 'Jumpy'],
  Hyundai: ['i10', 'i20', 'i30', 'Tucson', 'Kona', 'Santa Fe', 'Ioniq'],
  Kia: ['Ceed', 'Sportage', 'Picanto', 'Rio', 'Niro', 'Sorento', 'Stonic', 'XCeed'],
  Dacia: ['Sandero', 'Duster', 'Logan', 'Jogger', 'Spring', 'Lodgy'],
  Fiat: ['500', 'Panda', 'Punto', 'Tipo', 'Doblò', 'Ducato', '500X'],
  Mazda: ['2', '3', '6', 'CX-3', 'CX-30', 'CX-5', 'MX-5'],
  Nissan: ['Qashqai', 'Juke', 'Micra', 'X-Trail', 'Leaf', 'Note'],
  Volvo: ['V40', 'V60', 'V90', 'XC40', 'XC60', 'XC90', 'S60'],
  Suzuki: ['Swift', 'Vitara', 'S-Cross', 'Ignis', 'Jimny', 'SX4'],
  Tesla: ['Model 3', 'Model Y', 'Model S', 'Model X'],
}

export const FUELS = [
  { v: 'benzin', de: 'Benzin', bs: 'Benzin' },
  { v: 'diesel', de: 'Diesel', bs: 'Dizel' },
  { v: 'hybrid', de: 'Hybrid', bs: 'Hibrid' },
  { v: 'plugin', de: 'Plug-in-Hybrid', bs: 'Plug-in hibrid' },
  { v: 'elektro', de: 'Elektro', bs: 'Električni' },
  { v: 'gas', de: 'Erdgas / LPG', bs: 'Plin (CNG/LPG)' },
] as const

export const GEARBOXES = [
  { v: 'schalt', de: 'Schaltgetriebe', bs: 'Manuelni' },
  { v: 'automatik', de: 'Automatik', bs: 'Automatski' },
] as const

export const CONDITIONS = [
  { v: 'sehr-gut', de: 'Sehr gut', hint: 'Gepflegt, kaum Gebrauchsspuren', bs: 'Vrlo dobro' },
  { v: 'gut', de: 'Gut', hint: 'Normale Gebrauchsspuren', bs: 'Dobro' },
  { v: 'gebraucht', de: 'Deutliche Spuren', hint: 'Kratzer, Dellen, Abnutzung', bs: 'Vidljivi tragovi korištenja' },
  { v: 'reparatur', de: 'Reparaturbedürftig', hint: 'Technische Mängel vorhanden', bs: 'Potrebna popravka' },
  { v: 'defekt', de: 'Defekt / nicht fahrbereit', hint: 'Unfall, Motor- oder Getriebeschaden', bs: 'Neispravno / nije u voznom stanju' },
] as const

export const DAMAGES = [
  { v: 'keine', de: 'Keine bekannten Schäden', bs: 'Bez poznatih oštećenja' },
  { v: 'unfall', de: 'Unfallschaden', bs: 'Oštećenje od nesreće' },
  { v: 'motor', de: 'Motorschaden', bs: 'Kvar motora' },
  { v: 'getriebe', de: 'Getriebeschaden', bs: 'Kvar mjenjača' },
  { v: 'karosserie', de: 'Dellen / Kratzer', bs: 'Udubljenja / ogrebotine' },
  { v: 'hagel', de: 'Hagelschaden', bs: 'Oštećenje od grada' },
  { v: 'rost', de: 'Rost', bs: 'Hrđa' },
  { v: 'elektrik', de: 'Elektrik / Elektronik', bs: 'Elektrika / elektronika' },
  { v: 'klima', de: 'Klimaanlage', bs: 'Klima uređaj' },
  { v: 'kupplung', de: 'Kupplung / Bremsen', bs: 'Kvačilo / kočnice' },
  { v: 'innenraum', de: 'Innenraum', bs: 'Unutrašnjost' },
  { v: 'sonstige', de: 'Sonstiges', bs: 'Ostalo' },
] as const

export const PICKERL = [
  { v: 'gueltig', de: 'Gültig', bs: 'Važeći' },
  { v: 'abgelaufen', de: 'Abgelaufen / keines', bs: 'Istekao / nema' },
  { v: 'unbekannt', de: 'Weiß ich nicht', bs: 'Nepoznato' },
] as const

export const CONTACT_METHODS = [
  { v: 'telefon', de: 'Anruf', bs: 'Poziv' },
  { v: 'whatsapp', de: 'WhatsApp', bs: 'WhatsApp' },
  { v: 'sms', de: 'SMS', bs: 'SMS' },
  { v: 'email', de: 'E-Mail', bs: 'E-mail' },
] as const

export const STATUSES = [
  { v: 'novo', bs: 'Novi zahtjev', de: 'Neue Anfrage', tone: 'red' },
  { v: 'obrada', bs: 'U obradi', de: 'In Bearbeitung', tone: 'amber' },
  { v: 'kontaktiran', bs: 'Kontaktiran', de: 'Kontaktiert', tone: 'blue' },
  { v: 'pregovori', bs: 'U pregovorima', de: 'In Verhandlung', tone: 'violet' },
  { v: 'ponuda', bs: 'Ponuda poslana', de: 'Angebot gesendet', tone: 'sky' },
  { v: 'kupljeno', bs: 'Kupljeno', de: 'Gekauft', tone: 'green' },
  { v: 'odbijeno', bs: 'Odbijeno', de: 'Abgelehnt', tone: 'gray' },
  { v: 'arhivirano', bs: 'Arhivirano', de: 'Archiviert', tone: 'slate' },
] as const

export type StatusKey = (typeof STATUSES)[number]['v']
export const STATUS_KEYS = STATUSES.map((s) => s.v) as StatusKey[]
/** Statusi koji se računaju kao „aktivni“ (u radu). */
export const ACTIVE_STATUSES: StatusKey[] = ['obrada', 'kontaktiran', 'pregovori', 'ponuda']

type Opt = { v: string; de: string; bs: string }
export function label(list: readonly Opt[], v: string | null | undefined, lang: 'de' | 'bs' = 'bs') {
  if (!v) return '–'
  return list.find((o) => o.v === v)?.[lang] ?? v
}
export function statusLabel(v: string, lang: 'de' | 'bs' = 'bs') {
  return STATUSES.find((s) => s.v === v)?.[lang] ?? v
}

export const MAX_PHOTOS = 15
/** Najviše fotografija po zahtjevu (formular + naknadno poslane preko linka). */
export const MAX_TOTAL_PHOTOS = 40
export const CURRENT_YEAR = new Date().getFullYear()
export const MIN_YEAR = 1960
