// Popunjavanje šablona poruka. Bez server-only: koristi se i u pregledniku.

export const PLACEHOLDERS = ['ime', 'vozilo', 'ref', 'trazena_cijena', 'nasa_ponuda', 'link_fotografije', 'firma', 'telefon_firme'] as const
export type Placeholder = (typeof PLACEHOLDERS)[number]

export type Sablon = { id: number; pos: number; title_bs: string; title_de: string; body_de: string; body_bs: string }

const eur = (n: number | null | undefined) => (n == null ? '' : `${n.toLocaleString('de-AT')} €`)

export function templateVars(
  a: { name: string; marke: string; modell: string; ref: string; preis: number | null; angebot: number | null },
  extra: { link: string; firma: string; telefon: string },
): Record<Placeholder, string> {
  return {
    ime: a.name.split(/\s+/)[0] || a.name,
    vozilo: `${a.marke} ${a.modell}`,
    ref: a.ref,
    trazena_cijena: eur(a.preis),
    nasa_ponuda: eur(a.angebot),
    link_fotografije: extra.link,
    firma: extra.firma,
    telefon_firme: extra.telefon,
  }
}

export function fillTemplate(body: string, vars: Record<string, string>) {
  return body.replace(/\{(\w+)\}/g, (m, k) => (k in vars && vars[k] !== '' ? vars[k] : m))
}

/** Telefon za wa.me / sms: samo cifre, austrijski broj s pozivnim 43. */
export function waNumber(tel: string) {
  let d = tel.replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  else if (d.startsWith('0')) d = '43' + d.slice(1)
  return d
}
