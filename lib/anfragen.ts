import 'server-only'
import { randomBytes } from 'node:crypto'
import { db, normEmail, normTel, type Row } from './db'
import { ACTIVE_STATUSES, BRANDS, CONDITIONS, CONTACT_METHODS, DAMAGES, FUELS, GEARBOXES, MIN_YEAR, PICKERL, STATUS_KEYS } from './vehicle'

export type Anfrage = {
  id: number
  ref: string
  created_at: string
  updated_at: string
  status: string
  seen: number
  marke: string
  modell: string
  variante: string | null
  baujahr: number | null
  ez_monat: number | null
  ez_jahr: number
  km: number
  kraftstoff: string | null
  getriebe: string | null
  leistung_kw: number | null
  zustand: string | null
  fahrbereit: number | null
  schaeden: string
  schaeden_text: string | null
  pickerl: string | null
  pickerl_bis: string | null
  beschreibung: string | null
  preis: number | null
  plz: string
  ort: string
  name: string
  telefon: string
  email: string
  kontaktart: string | null
  quelle: string | null
  /** Jezik stranice s koje je prodavač poslao upit. */
  lang: 'de' | 'bs'
  tel_norm: string | null
  email_norm: string | null
  /** Naša zadnja ponuda (€). */
  angebot: number | null
  /** Interni maksimum (€), prodavač ga ne vidi. */
  max_preis: number | null
  /** Konačna kupovna cijena (€). */
  kaufpreis: number | null
  upload_token: string | null
}

export type Ponuda = { id: number; anfrage_id: number; side: 'mi' | 'prodavac' | 'kupljeno'; amount: number; note: string | null; author: string | null; created_at: string }
export type Duplicate = { id: number; ref: string; marke: string; modell: string; ez_jahr: number; status: string; created_at: string; same_tel: number; same_email: number }

// ——— Validacija javnog formulara ———

const str = (v: FormDataEntryValue | null, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const int = (v: FormDataEntryValue | null) => {
  const s = typeof v === 'string' ? v.replace(/[^\d]/g, '') : ''
  return s ? Number(s) : null
}
const oneOf = (v: string, list: readonly { v: string }[]) => (list.some((o) => o.v === v) ? v : null)

export type LeadInput = Omit<
  Anfrage,
  'id' | 'ref' | 'created_at' | 'updated_at' | 'status' | 'seen' | 'tel_norm' | 'email_norm' | 'angebot' | 'max_preis' | 'kaufpreis' | 'upload_token'
>

const ERR = {
  de: {
    marke: 'Bitte Marke wählen', modell: 'Bitte Modell angeben', ez_jahr: 'Ungültiges Jahr', km: 'Bitte Kilometerstand angeben', plz: 'Bitte gültige PLZ (4 Ziffern)',
    ort: 'Bitte Ort angeben', name: 'Bitte Namen angeben', telefon: 'Bitte gültige Telefonnummer', email: 'Bitte gültige E-Mail-Adresse', datenschutz: 'Bitte Datenschutzhinweis bestätigen',
  },
  bs: {
    marke: 'Odaberite marku', modell: 'Navedite model', ez_jahr: 'Neispravna godina', km: 'Navedite kilometražu', plz: 'Unesite ispravan PLZ (4 cifre)',
    ort: 'Navedite mjesto', name: 'Navedite ime', telefon: 'Unesite ispravan broj telefona', email: 'Unesite ispravnu e-mail adresu', datenschutz: 'Potvrdite napomenu o zaštiti podataka',
  },
}

export const leadLang = (fd: FormData): 'de' | 'bs' => (fd.get('lang') === 'bs' ? 'bs' : 'de')

export function parseLead(fd: FormData): { ok: true; data: LeadInput } | { ok: false; errors: Record<string, string> } {
  const e: Record<string, string> = {}
  const lang = leadLang(fd)
  const m = ERR[lang]
  const year = new Date().getFullYear()

  const marke = str(fd.get('marke'), 60)
  const modell = str(fd.get('modell'), 80)
  const ez_jahr = int(fd.get('ez_jahr'))
  const ez_monat = int(fd.get('ez_monat'))
  const baujahr = int(fd.get('baujahr'))
  const km = int(fd.get('km'))
  const leistung = int(fd.get('leistung'))
  const leistungEinheit = str(fd.get('leistung_einheit'), 3)
  const plz = str(fd.get('plz'), 4)
  const name = str(fd.get('name'), 120)
  const telefon = str(fd.get('telefon'), 40)
  const email = str(fd.get('email'), 160)

  if (!marke) e.marke = m.marke
  if (!modell) e.modell = m.modell
  if (!ez_jahr || ez_jahr < MIN_YEAR || ez_jahr > year) e.ez_jahr = m.ez_jahr
  if (km === null || km > 2_000_000) e.km = m.km
  if (!/^\d{4}$/.test(plz)) e.plz = m.plz
  if (!str(fd.get('ort'), 80)) e.ort = m.ort
  if (name.length < 2) e.name = m.name
  if (telefon.replace(/[^\d]/g, '').length < 6) e.telefon = m.telefon
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = m.email
  if (fd.get('datenschutz') !== 'on') e.datenschutz = m.datenschutz

  if (Object.keys(e).length) return { ok: false, errors: e }

  const schaeden = fd
    .getAll('schaeden')
    .map(String)
    .filter((v) => DAMAGES.some((d) => d.v === v))
  const pickerlBis = str(fd.get('pickerl_bis'), 7)
  const fahrbereit = str(fd.get('fahrbereit'), 4)

  return {
    ok: true,
    data: {
      marke: BRANDS.includes(marke as (typeof BRANDS)[number]) ? marke : marke.replace(/[<>]/g, ''),
      modell,
      variante: str(fd.get('variante'), 120) || null,
      baujahr: baujahr && baujahr >= MIN_YEAR && baujahr <= year ? baujahr : null,
      ez_monat: ez_monat && ez_monat >= 1 && ez_monat <= 12 ? ez_monat : null,
      ez_jahr: ez_jahr!,
      km: km!,
      kraftstoff: oneOf(str(fd.get('kraftstoff'), 20), FUELS),
      getriebe: oneOf(str(fd.get('getriebe'), 20), GEARBOXES),
      leistung_kw: leistung ? (leistungEinheit === 'ps' ? Math.round(leistung * 0.7355) : leistung) : null,
      zustand: oneOf(str(fd.get('zustand'), 20), CONDITIONS),
      fahrbereit: fahrbereit === 'ja' ? 1 : fahrbereit === 'nein' ? 0 : null,
      schaeden: JSON.stringify(schaeden),
      schaeden_text: str(fd.get('schaeden_text'), 2000) || null,
      pickerl: oneOf(str(fd.get('pickerl'), 20), PICKERL),
      pickerl_bis: /^\d{4}-\d{2}$/.test(pickerlBis) ? pickerlBis : null,
      beschreibung: str(fd.get('beschreibung'), 4000) || null,
      preis: int(fd.get('preis')),
      plz,
      ort: str(fd.get('ort'), 80),
      name,
      telefon,
      email,
      kontaktart: oneOf(str(fd.get('kontaktart'), 20), CONTACT_METHODS),
      quelle: str(fd.get('quelle'), 200) || null,
      lang,
    },
  }
}

function nextRef() {
  const yy = String(new Date().getFullYear()).slice(2)
  // MAX umjesto COUNT – obrisani zahtjevi ne smiju dovesti do duplog broja.
  const row = db.prepare('SELECT COALESCE(MAX(CAST(substr(ref, 5) AS INTEGER)), 0) AS c FROM anfragen WHERE ref LIKE ?').get(`A${yy}-%`) as { c: number }
  return `A${yy}-${String(row.c + 1).padStart(4, '0')}`
}

export const newToken = () => randomBytes(18).toString('base64url')

export function insertLead(data: LeadInput): { id: number; ref: string; token: string } {
  const ref = nextRef()
  const token = newToken()
  const row = { ...data, tel_norm: normTel(data.telefon), email_norm: normEmail(data.email), upload_token: token }
  const cols = Object.keys(row)
  const res = db
    .prepare(`INSERT INTO anfragen (ref, ${cols.join(', ')}) VALUES (:ref, ${cols.map((c) => ':' + c).join(', ')})`)
    .run({ ref, ...row } as Record<string, string | number | null>)
  return { id: Number(res.lastInsertRowid), ref, token }
}

// ——— Duplikati (isti telefon ili e-mail) ———

export function findDuplicates(a: Pick<Anfrage, 'id' | 'tel_norm' | 'email_norm'>): Duplicate[] {
  if (!a.tel_norm && !a.email_norm) return []
  return (
    db
      .prepare(
        `SELECT id, ref, marke, modell, ez_jahr, status, created_at,
                (tel_norm IS NOT NULL AND tel_norm = :tel) AS same_tel,
                (email_norm IS NOT NULL AND email_norm = :email) AS same_email
         FROM anfragen
         WHERE id != :id AND ((:tel IS NOT NULL AND tel_norm = :tel) OR (:email IS NOT NULL AND email_norm = :email))
         ORDER BY created_at DESC LIMIT 10`,
      )
      .all({ id: a.id, tel: a.tel_norm, email: a.email_norm }) as Duplicate[]
  ).map((d) => ({ ...d }))
}

// ——— Link za dodatne fotografije ———

export function renewUploadToken(id: number) {
  const t = newToken()
  db.prepare('UPDATE anfragen SET upload_token = ? WHERE id = ?').run(t, id)
  return t
}
export function ensureUploadToken(id: number) {
  const r = db.prepare('SELECT upload_token FROM anfragen WHERE id = ?').get(id) as { upload_token: string | null } | undefined
  if (!r) return null
  return r.upload_token || renewUploadToken(id)
}
export function anfrageByToken(token: string) {
  if (!/^[\w-]{20,40}$/.test(token)) return null
  const a = db
    .prepare("SELECT id, ref, marke, modell, name, lang, status FROM anfragen WHERE upload_token = ? AND status NOT IN ('arhivirano','odbijeno')")
    .get(token) as Pick<Anfrage, 'id' | 'ref' | 'marke' | 'modell' | 'name' | 'lang' | 'status'> | undefined
  if (!a) return null
  const count = (db.prepare('SELECT COUNT(*) AS c FROM fotos WHERE anfrage_id = ?').get(a.id) as { c: number }).c
  return { ...a, fotoCount: count }
}

// ——— Admin upiti ———

export type Filters = {
  q?: string
  status?: string
  marke?: string
  modell?: string
  preis_od?: string
  preis_do?: string
  god_od?: string
  god_do?: string
  km_od?: string
  km_do?: string
  lokacija?: string
  datum_od?: string
  datum_do?: string
  sort?: string
  str?: string
}

const SORTS: Record<string, string> = {
  novo: 'a.created_at DESC',
  staro: 'a.created_at ASC',
  cijena: 'a.preis IS NULL, a.preis ASC',
  'cijena-': 'a.preis DESC',
  km: 'a.km ASC',
  godiste: 'a.ez_jahr DESC',
}

export const PAGE_SIZE = 25

export function listAnfragen(f: Filters) {
  const where: string[] = []
  const p: Record<string, string | number> = {}
  const num = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : null)

  if (f.status === 'aktivni') where.push(`a.status IN (${ACTIVE_STATUSES.map((s) => `'${s}'`).join(',')})`)
  else if (f.status && STATUS_KEYS.includes(f.status as never)) (where.push('a.status = :status'), (p.status = f.status))
  else if (f.status !== 'svi') where.push("a.status != 'arhivirano'")

  if (f.q) {
    where.push('(a.ref LIKE :q OR a.name LIKE :q OR a.telefon LIKE :q OR a.email LIKE :q OR a.marke LIKE :q OR a.modell LIKE :q OR a.beschreibung LIKE :q)')
    p.q = `%${f.q}%`
  }
  if (f.marke) (where.push('a.marke = :marke'), (p.marke = f.marke))
  if (f.modell) (where.push('a.modell LIKE :modell'), (p.modell = `%${f.modell}%`))
  const nums: [keyof Filters, string][] = [
    ['preis_od', 'a.preis >= '], ['preis_do', 'a.preis <= '],
    ['god_od', 'a.ez_jahr >= '], ['god_do', 'a.ez_jahr <= '],
    ['km_od', 'a.km >= '], ['km_do', 'a.km <= '],
  ]
  for (const [k, sql] of nums) {
    const v = num(f[k])
    if (v !== null) (where.push(`${sql}:${k}`), (p[k] = v))
  }
  if (f.lokacija) (where.push('(a.plz LIKE :lok_plz OR a.ort LIKE :lok)'), (p.lok_plz = `${f.lokacija}%`), (p.lok = `%${f.lokacija}%`))
  if (f.datum_od && /^\d{4}-\d{2}-\d{2}$/.test(f.datum_od)) (where.push('date(a.created_at) >= :datum_od'), (p.datum_od = f.datum_od))
  if (f.datum_do && /^\d{4}-\d{2}-\d{2}$/.test(f.datum_do)) (where.push('date(a.created_at) <= :datum_do'), (p.datum_do = f.datum_do))

  const w = where.length ? `WHERE ${where.join(' AND ')}` : ''
  const order = SORTS[f.sort ?? ''] ?? SORTS.novo
  const page = Math.max(1, num(f.str) ?? 1)

  const total = (db.prepare(`SELECT COUNT(*) AS c FROM anfragen a ${w}`).get(p) as { c: number }).c
  const rows = db
    .prepare(
      `SELECT a.*, (SELECT file FROM fotos WHERE anfrage_id = a.id ORDER BY pos LIMIT 1) AS cover,
              (SELECT COUNT(*) FROM fotos WHERE anfrage_id = a.id) AS foto_count,
              (SELECT COUNT(*) FROM anfragen d WHERE d.id != a.id AND
                 ((a.tel_norm IS NOT NULL AND d.tel_norm = a.tel_norm) OR (a.email_norm IS NOT NULL AND d.email_norm = a.email_norm))) AS dup_count
       FROM anfragen a ${w} ORDER BY ${order} LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`,
    )
    .all(p) as (Anfrage & { cover: string | null; foto_count: number; dup_count: number })[]
  return { rows, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export function getAnfrage(id: number) {
  const raw = db.prepare('SELECT * FROM anfragen WHERE id = ?').get(id) as Anfrage | undefined
  if (!raw) return null
  const a = { ...raw }
  if (!a.upload_token) a.upload_token = ensureUploadToken(id)
  // node:sqlite vraća objekte bez prototipa – za Client Components trebaju obični objekti.
  const fotos = (db.prepare('SELECT id, file, width, height FROM fotos WHERE anfrage_id = ? ORDER BY pos').all(id) as {
    id: number
    file: string
    width: number
    height: number
  }[]).map((f) => ({ ...f }))
  const notes = db.prepare('SELECT * FROM biljeske WHERE anfrage_id = ? ORDER BY created_at DESC, id DESC').all(id) as Row[]
  const activity = db.prepare('SELECT * FROM aktivnosti WHERE anfrage_id = ? ORDER BY created_at DESC, id DESC LIMIT 50').all(id) as Row[]
  const ponude = (db.prepare('SELECT * FROM ponude WHERE anfrage_id = ? ORDER BY created_at ASC, id ASC').all(id) as Ponuda[]).map((p) => ({ ...p }))
  const prev = db.prepare("SELECT id FROM anfragen WHERE created_at > ? OR (created_at = ? AND id > ?) ORDER BY created_at ASC, id ASC LIMIT 1").get(a.created_at, a.created_at, a.id) as { id: number } | undefined
  const next = db.prepare("SELECT id FROM anfragen WHERE created_at < ? OR (created_at = ? AND id < ?) ORDER BY created_at DESC, id DESC LIMIT 1").get(a.created_at, a.created_at, a.id) as { id: number } | undefined
  return { a, fotos, notes, activity, ponude, duplicates: findDuplicates(a), prevId: prev?.id ?? null, nextId: next?.id ?? null }
}

export function brandsInUse() {
  return (db.prepare('SELECT marke, COUNT(*) AS n FROM anfragen GROUP BY marke ORDER BY n DESC').all() as { marke: string; n: number }[])
}

export function dashboardStats() {
  const one = (sql: string, ...a: (string | number)[]) => (db.prepare(sql).get(...a) as { c: number }).c
  const active = ACTIVE_STATUSES.map((s) => `'${s}'`).join(',')
  return {
    total: one('SELECT COUNT(*) AS c FROM anfragen'),
    unseen: one('SELECT COUNT(*) AS c FROM anfragen WHERE seen = 0'),
    novo: one("SELECT COUNT(*) AS c FROM anfragen WHERE status = 'novo'"),
    active: one(`SELECT COUNT(*) AS c FROM anfragen WHERE status IN (${active})`),
    overdue: one("SELECT COUNT(*) AS c FROM anfragen WHERE status = 'novo' AND created_at < datetime('now','-1 day')"),
    bought: one("SELECT COUNT(*) AS c FROM anfragen WHERE status = 'kupljeno'"),
    boughtSum: one("SELECT COALESCE(SUM(kaufpreis), 0) AS c FROM anfragen WHERE status = 'kupljeno'"),
    deals: { ...(db.prepare('SELECT COUNT(*) AS n, AVG(1.0 - kaufpreis * 1.0 / preis) AS avg FROM anfragen WHERE kaufpreis IS NOT NULL AND preis > 0').get() as { n: number; avg: number | null }) },
    week: one("SELECT COUNT(*) AS c FROM anfragen WHERE created_at >= datetime('now','-7 days')"),
    byStatus: db.prepare('SELECT status, COUNT(*) AS n FROM anfragen GROUP BY status').all() as { status: string; n: number }[],
    leadsByDay: db
      .prepare("SELECT date(created_at) AS day, COUNT(*) AS n FROM anfragen WHERE created_at >= date('now','-29 days') GROUP BY day")
      .all() as { day: string; n: number }[],
    visitsByDay: db
      .prepare("SELECT day, SUM(n) AS n FROM posjete WHERE day >= date('now','-29 days') GROUP BY day")
      .all() as { day: string; n: number }[],
    topPages: db
      .prepare("SELECT path, SUM(n) AS n FROM posjete WHERE day >= date('now','-29 days') GROUP BY path ORDER BY n DESC LIMIT 8")
      .all() as { path: string; n: number }[],
    topSources: db
      .prepare("SELECT host, SUM(n) AS n FROM izvori WHERE day >= date('now','-29 days') GROUP BY host ORDER BY n DESC LIMIT 8")
      .all() as { host: string; n: number }[],
    leadSources: db
      .prepare("SELECT quelle, COUNT(*) AS n FROM anfragen WHERE created_at >= date('now','-89 days') GROUP BY quelle ORDER BY n DESC LIMIT 8")
      .all() as { quelle: string | null; n: number }[],
    recent: db
      .prepare(
        `SELECT a.id, a.ref, a.marke, a.modell, a.ez_jahr, a.km, a.preis, a.plz, a.ort, a.status, a.seen, a.created_at,
                (SELECT file FROM fotos WHERE anfrage_id = a.id ORDER BY pos LIMIT 1) AS cover
         FROM anfragen a ORDER BY a.created_at DESC, a.id DESC LIMIT 6`,
      )
      .all() as (Anfrage & { cover: string | null })[],
    activity: db
      .prepare(
        `SELECT k.*, a.ref, a.marke, a.modell FROM aktivnosti k LEFT JOIN anfragen a ON a.id = k.anfrage_id
         ORDER BY k.created_at DESC, k.id DESC LIMIT 12`,
      )
      .all() as (Row & { ref: string; marke: string; modell: string })[],
  }
}
