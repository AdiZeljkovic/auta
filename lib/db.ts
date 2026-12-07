import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import type { DatabaseSync as DatabaseSyncType } from 'node:sqlite'

/**
 * SQLite preko ugrađenog `node:sqlite` (Node ≥ 22.13) – bez nativnih
 * zavisnosti i bez zasebnog DB servisa. Baza i fotografije žive u DATA_DIR
 * (u Dockeru: imenovani volumen), pa je backup = kopija jednog foldera.
 *
 * `process.getBuiltinModule` umjesto `import` da bundler ne pokušava
 * razriješiti `node:sqlite`.
 */
const { DatabaseSync } = process.getBuiltinModule('node:sqlite') as typeof import('node:sqlite')

export const DATA_DIR = path.resolve(process.env.DATA_DIR ?? path.join(process.cwd(), 'data'))
export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')

const SCHEMA = `
PRAGMA busy_timeout = 5000;
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  pass_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_login TEXT
);

CREATE TABLE IF NOT EXISTS anfragen (
  id INTEGER PRIMARY KEY,
  ref TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  status TEXT NOT NULL DEFAULT 'novo',
  seen INTEGER NOT NULL DEFAULT 0,
  marke TEXT NOT NULL,
  modell TEXT NOT NULL,
  variante TEXT,
  baujahr INTEGER,
  ez_monat INTEGER,
  ez_jahr INTEGER NOT NULL,
  km INTEGER NOT NULL,
  kraftstoff TEXT,
  getriebe TEXT,
  leistung_kw INTEGER,
  zustand TEXT,
  fahrbereit INTEGER,
  schaeden TEXT NOT NULL DEFAULT '[]',
  schaeden_text TEXT,
  pickerl TEXT,
  pickerl_bis TEXT,
  beschreibung TEXT,
  preis INTEGER,
  plz TEXT NOT NULL,
  ort TEXT NOT NULL,
  name TEXT NOT NULL,
  telefon TEXT NOT NULL,
  email TEXT NOT NULL,
  kontaktart TEXT,
  quelle TEXT
);
CREATE INDEX IF NOT EXISTS idx_anfragen_status ON anfragen(status);
CREATE INDEX IF NOT EXISTS idx_anfragen_created ON anfragen(created_at);

CREATE TABLE IF NOT EXISTS fotos (
  id INTEGER PRIMARY KEY,
  anfrage_id INTEGER NOT NULL REFERENCES anfragen(id) ON DELETE CASCADE,
  file TEXT NOT NULL,
  width INTEGER, height INTEGER, bytes INTEGER,
  pos INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_fotos_anfrage ON fotos(anfrage_id);

CREATE TABLE IF NOT EXISTS biljeske (
  id INTEGER PRIMARY KEY,
  anfrage_id INTEGER NOT NULL REFERENCES anfragen(id) ON DELETE CASCADE,
  author TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS aktivnosti (
  id INTEGER PRIMARY KEY,
  anfrage_id INTEGER REFERENCES anfragen(id) ON DELETE CASCADE,
  author TEXT,
  type TEXT NOT NULL,
  detail TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_akt_created ON aktivnosti(created_at);

CREATE TABLE IF NOT EXISTS posjete (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, path)
);
CREATE TABLE IF NOT EXISTS izvori (
  day TEXT NOT NULL,
  host TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, host)
);

-- Ponude i pregovori: svaka ponuda (naša ili prodavčeva) kao zaseban zapis.
CREATE TABLE IF NOT EXISTS ponude (
  id INTEGER PRIMARY KEY,
  anfrage_id INTEGER NOT NULL REFERENCES anfragen(id) ON DELETE CASCADE,
  side TEXT NOT NULL,            -- 'mi' | 'prodavac' | 'kupljeno'
  amount INTEGER NOT NULL,
  note TEXT,
  author TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_ponude_anfrage ON ponude(anfrage_id);

-- Šabloni poruka za prodavače (tekst na njemačkom i bosanskom).
CREATE TABLE IF NOT EXISTS sabloni (
  id INTEGER PRIMARY KEY,
  pos INTEGER NOT NULL DEFAULT 0,
  title_bs TEXT NOT NULL,
  title_de TEXT NOT NULL,
  body_de TEXT NOT NULL,
  body_bs TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Web Push pretplate (obavijesti na mobitel/računar).
CREATE TABLE IF NOT EXISTS push_subs (
  id INTEGER PRIMARY KEY,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  ua TEXT,
  lang TEXT NOT NULL DEFAULT 'bs',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS postavke (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`

function open(): DatabaseSyncType {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true })
  const db = new DatabaseSync(path.join(DATA_DIR, 'ankauf.db'))
  db.exec(SCHEMA)
  migrate(db)
  return db
}

/** Kolone dodane nakon prve verzije (SQLite nema ADD COLUMN IF NOT EXISTS). */
const COLUMNS: [table: string, col: string, def: string][] = [
  ['anfragen', 'lang', "TEXT NOT NULL DEFAULT 'de'"],
  ['anfragen', 'tel_norm', 'TEXT'],
  ['anfragen', 'email_norm', 'TEXT'],
  ['anfragen', 'angebot', 'INTEGER'],
  ['anfragen', 'max_preis', 'INTEGER'],
  ['anfragen', 'kaufpreis', 'INTEGER'],
  ['anfragen', 'upload_token', 'TEXT'],
]
function migrate(db: DatabaseSyncType) {
  for (const [table, col, def] of COLUMNS) {
    const cols = db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]
    if (!cols.some((c) => c.name === col)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`)
  }
  db.exec('CREATE INDEX IF NOT EXISTS idx_anfragen_tel ON anfragen(tel_norm)')
  db.exec('CREATE INDEX IF NOT EXISTS idx_anfragen_email ON anfragen(email_norm)')
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_anfragen_token ON anfragen(upload_token)')
  // Popuni normalizovane kontakte za stare zapise (provjera duplikata).
  const rows = db.prepare('SELECT id, telefon, email FROM anfragen WHERE tel_norm IS NULL OR email_norm IS NULL').all() as { id: number; telefon: string; email: string }[]
  const up = db.prepare('UPDATE anfragen SET tel_norm = ?, email_norm = ? WHERE id = ?')
  for (const r of rows) up.run(normTel(r.telefon), normEmail(r.email), r.id)
}

/** Telefon bez razmaka i pozivnog broja: +43 660 123, 0043660123 i 0660123 daju isto. */
export function normTel(s: string) {
  let d = String(s ?? '').replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('43')) d = d.slice(2)
  d = d.replace(/^0+/, '')
  return d.length >= 6 ? d : null
}
export function normEmail(s: string) {
  const e = String(s ?? '').trim().toLowerCase()
  return e.includes('@') ? e : null
}

// Lijeno otvaranje: baza se otvara tek pri prvom upitu, ne pri importu.
// Inače `next build` (više workera koji importuju rute) zaključava bazu,
// a Docker build bi kreirao bazu unutar image-a.
const g = globalThis as unknown as { __db?: DatabaseSyncType }
function getDb() {
  return g.__db ?? (g.__db = open())
}
export const db = new Proxy({} as DatabaseSyncType, {
  get(_, prop) {
    const real = getDb()
    const v = Reflect.get(real, prop, real)
    return typeof v === 'function' ? v.bind(real) : v
  },
})

export type Row = Record<string, unknown>

export function tx<T>(fn: () => T): T {
  db.exec('BEGIN IMMEDIATE')
  try {
    const r = fn()
    db.exec('COMMIT')
    return r
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  }
}

export function logActivity(anfrageId: number | null, type: string, detail: string | null, author: string | null) {
  db.prepare('INSERT INTO aktivnosti (anfrage_id, type, detail, author) VALUES (?, ?, ?, ?)').run(anfrageId, type, detail, author)
}
