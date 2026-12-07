import 'server-only'
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from './db'
import { SESSION_COOKIE, SESSION_DAYS, signSession, verifySession } from './session'

export type User = { id: number; username: string }

export function hashPassword(pw: string) {
  const salt = randomBytes(16)
  const hash = scryptSync(pw, salt, 64)
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`
}

export function checkPassword(pw: string, stored: string) {
  const [alg, saltB64, hashB64] = stored.split('$')
  if (alg !== 'scrypt' || !saltB64 || !hashB64) return false
  const expected = Buffer.from(hashB64, 'base64')
  const actual = scryptSync(pw, Buffer.from(saltB64, 'base64'), expected.length)
  return timingSafeEqual(actual, expected)
}

/**
 * Admin iz env varijabli (ADMIN_USERNAME / ADMIN_PASSWORD) upisuje se pri
 * prvom pristupu. Ako se lozinka u env-u promijeni, hash se ažurira –
 * tako se zaboravljena lozinka resetuje redeployem.
 */
let seeded = false
export function ensureAdminSeed() {
  if (seeded) return
  seeded = true
  const u = process.env.ADMIN_USERNAME?.trim()
  const p = process.env.ADMIN_PASSWORD
  if (!u || !p) {
    const count = (db.prepare('SELECT COUNT(*) AS c FROM users').get() as { c: number }).c
    if (count === 0) console.warn('[auth] Nema admin korisnika – postavite ADMIN_USERNAME i ADMIN_PASSWORD.')
    return
  }
  const row = db.prepare('SELECT id, pass_hash FROM users WHERE username = ?').get(u) as { id: number; pass_hash: string } | undefined
  if (!row) db.prepare('INSERT INTO users (username, pass_hash) VALUES (?, ?)').run(u, hashPassword(p))
  else if (!checkPassword(p, row.pass_hash)) db.prepare('UPDATE users SET pass_hash = ? WHERE id = ?').run(hashPassword(p), row.id)
}

export async function startSession(userId: number) {
  const jar = await cookies()
  jar.set(SESSION_COOKIE, await signSession(userId), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 86400,
  })
}

export async function endSession() {
  ;(await cookies()).delete(SESSION_COOKIE)
}

export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  const id = await verifySession(token)
  if (!id) return null
  const row = db.prepare('SELECT id, username FROM users WHERE id = ?').get(id) as User | undefined
  return row ?? null
}

/** Za server komponente i akcije u adminu. */
export async function requireUser(): Promise<User> {
  const u = await currentUser()
  if (!u) redirect('/admin/prijava')
  return u
}
