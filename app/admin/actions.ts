'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { renewUploadToken } from '@/lib/anfragen'
import { checkPassword, endSession, ensureAdminSeed, hashPassword, requireUser, startSession } from '@/lib/auth'
import { db, logActivity, tx } from '@/lib/db'
import { ADMIN_LANG_COOKIE, fill } from '@/lib/i18n/admin'
import { getT } from '@/lib/i18n/admin-server'
import { deletePhotoFiles } from '@/lib/images'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { STATUS_KEYS } from '@/lib/vehicle'

export type ActionState = { error?: string; ok?: string } | undefined

// ——— Jezik panela ———
export async function setAdminLang(fd: FormData) {
  const lang = fd.get('lang') === 'de' ? 'de' : 'bs'
  ;(await cookies()).set(ADMIN_LANG_COOKIE, lang, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', httpOnly: false })
  revalidatePath('/admin', 'layout')
}

// ——— Prijava ———
export async function login(_: ActionState, fd: FormData): Promise<ActionState> {
  ensureAdminSeed()
  const { t } = await getT()
  const ip = await clientIp()
  if (!rateLimit(`login:${ip}`, 8, 15 * 60 * 1000)) return { error: t.login.tooMany }
  const username = String(fd.get('username') ?? '').trim()
  const password = String(fd.get('password') ?? '')
  const row = db.prepare('SELECT id, pass_hash FROM users WHERE username = ?').get(username) as { id: number; pass_hash: string } | undefined
  if (!row || !checkPassword(password, row.pass_hash)) return { error: t.login.wrong }
  db.prepare("UPDATE users SET last_login = datetime('now') WHERE id = ?").run(row.id)
  await startSession(row.id)
  const next = String(fd.get('next') ?? '')
  redirect(next.startsWith('/admin') ? next : '/admin')
}

export async function logout() {
  await endSession()
  redirect('/admin/prijava')
}

// ——— Zahtjevi ———
function idOf(fd: FormData) {
  const id = Number(fd.get('id'))
  if (!Number.isInteger(id) || id <= 0) throw new Error('bad id')
  return id
}

/** Promjena statusa; u historiju ide `stari>novi` (prevodi se pri prikazu). */
function changeStatus(id: number, status: string, author: string) {
  const cur = db.prepare('SELECT status FROM anfragen WHERE id = ?').get(id) as { status: string } | undefined
  if (!cur || cur.status === status) return
  db.prepare("UPDATE anfragen SET status = ?, updated_at = datetime('now'), seen = 1 WHERE id = ?").run(status, id)
  logActivity(id, 'status', `${cur.status}>${status}`, author)
}

export async function setStatus(fd: FormData) {
  const u = await requireUser()
  const id = idOf(fd)
  const status = String(fd.get('status'))
  if (!STATUS_KEYS.includes(status as never)) return
  changeStatus(id, status, u.username)
  revalidatePath('/admin', 'layout')
}

export async function addNote(_: ActionState, fd: FormData): Promise<ActionState> {
  const u = await requireUser()
  const { t } = await getT()
  const id = idOf(fd)
  const text = String(fd.get('text') ?? '').trim().slice(0, 5000)
  if (!text) return { error: t.d.noteEmpty }
  db.prepare('INSERT INTO biljeske (anfrage_id, author, text) VALUES (?, ?, ?)').run(id, u.username, text)
  db.prepare("UPDATE anfragen SET updated_at = datetime('now') WHERE id = ?").run(id)
  logActivity(id, 'note', text.slice(0, 120), u.username)
  revalidatePath(`/admin/zahtjevi/${id}`)
  return { ok: t.common.saved }
}

export async function deleteNote(fd: FormData) {
  await requireUser()
  const noteId = Number(fd.get('note'))
  const id = idOf(fd)
  db.prepare('DELETE FROM biljeske WHERE id = ? AND anfrage_id = ?').run(noteId, id)
  revalidatePath(`/admin/zahtjevi/${id}`)
}

export async function toggleSeen(fd: FormData) {
  await requireUser()
  const id = idOf(fd)
  db.prepare('UPDATE anfragen SET seen = 1 - seen WHERE id = ?').run(id)
  revalidatePath('/admin', 'layout')
}

// ——— Ponude i pregovori ———
const amountOf = (v: FormDataEntryValue | null) => {
  const n = Number(String(v ?? '').replace(/[^\d]/g, ''))
  return Number.isFinite(n) && n > 0 && n < 10_000_000 ? n : null
}

/** Usklađuje angebot (zadnja naša ponuda) i kaufpreis (zadnja kupovina) s tokom pregovora. */
function syncOffers(id: number) {
  const last = (side: string) =>
    (db.prepare('SELECT amount FROM ponude WHERE anfrage_id = ? AND side = ? ORDER BY created_at DESC, id DESC LIMIT 1').get(id, side) as { amount: number } | undefined)?.amount ?? null
  db.prepare("UPDATE anfragen SET angebot = ?, kaufpreis = ?, updated_at = datetime('now') WHERE id = ?").run(last('mi'), last('kupljeno'), id)
}

export async function addOffer(_: ActionState, fd: FormData): Promise<ActionState> {
  const u = await requireUser()
  const { t } = await getT()
  const id = idOf(fd)
  const side = String(fd.get('side'))
  if (!['mi', 'prodavac', 'kupljeno'].includes(side)) return { error: t.offer.badAmount }
  const amount = amountOf(fd.get('amount'))
  if (!amount) return { error: t.offer.badAmount }
  const note = String(fd.get('note') ?? '').trim().slice(0, 500) || null
  const cur = db.prepare('SELECT status FROM anfragen WHERE id = ?').get(id) as { status: string } | undefined
  if (!cur) return { error: 'Not found' }

  tx(() => {
    db.prepare('INSERT INTO ponude (anfrage_id, side, amount, note, author) VALUES (?, ?, ?, ?, ?)').run(id, side, amount, note, u.username)
    syncOffers(id)
    logActivity(id, 'offer', `${side}:${amount}${note ? '|' + note.slice(0, 100) : ''}`, u.username)
    // Status prati pregovore, ali ne vraća zahtjev unazad.
    if (side === 'mi' && ['novo', 'obrada', 'kontaktiran'].includes(cur.status)) changeStatus(id, 'ponuda', u.username)
    if (side === 'prodavac' && !['pregovori', 'kupljeno', 'odbijeno', 'arhivirano'].includes(cur.status)) changeStatus(id, 'pregovori', u.username)
    if (side === 'kupljeno') changeStatus(id, 'kupljeno', u.username)
  })
  revalidatePath('/admin', 'layout')
  return { ok: t.offer.added }
}

export async function deleteOffer(fd: FormData) {
  const u = await requireUser()
  const id = idOf(fd)
  const pid = Number(fd.get('offer'))
  const row = db.prepare('SELECT side, amount FROM ponude WHERE id = ? AND anfrage_id = ?').get(pid, id) as { side: string; amount: number } | undefined
  if (!row) return
  tx(() => {
    db.prepare('DELETE FROM ponude WHERE id = ?').run(pid)
    syncOffers(id)
    logActivity(id, 'offer', `del:${row.side}:${row.amount}`, u.username)
  })
  revalidatePath(`/admin/zahtjevi/${id}`)
}

export async function setMaxPreis(fd: FormData) {
  const u = await requireUser()
  const id = idOf(fd)
  const v = amountOf(fd.get('max'))
  db.prepare('UPDATE anfragen SET max_preis = ? WHERE id = ?').run(v, id)
  logActivity(id, 'offer', `max:${v ?? ''}`, u.username)
  revalidatePath(`/admin/zahtjevi/${id}`)
}

// ——— Poruke i link za fotografije ———
export async function logMessage(fd: FormData) {
  const u = await requireUser()
  const id = idOf(fd)
  const channel = String(fd.get('channel') ?? '').slice(0, 20)
  const title = String(fd.get('title') ?? '').slice(0, 80)
  logActivity(id, 'message', `${channel}|${title}`, u.username)
  db.prepare("UPDATE anfragen SET updated_at = datetime('now'), seen = 1 WHERE id = ?").run(id)
  revalidatePath(`/admin/zahtjevi/${id}`)
}

export async function renewLink(fd: FormData) {
  const u = await requireUser()
  const id = idOf(fd)
  renewUploadToken(id)
  logActivity(id, 'link', null, u.username)
  revalidatePath(`/admin/zahtjevi/${id}`)
}

async function removeAnfragen(ids: number[]) {
  const files: string[] = []
  tx(() => {
    for (const id of ids) {
      const f = db.prepare('SELECT file FROM fotos WHERE anfrage_id = ?').all(id) as { file: string }[]
      files.push(...f.map((x) => x.file))
      db.prepare('DELETE FROM anfragen WHERE id = ?').run(id)
    }
  })
  await Promise.all(files.map(deletePhotoFiles))
}

/** Trajno brisanje (GDPR): zahtjev, bilješke, historija i sve fotografije s diska. */
export async function deleteAnfrage(fd: FormData) {
  const u = await requireUser()
  const id = idOf(fd)
  const a = db.prepare('SELECT ref FROM anfragen WHERE id = ?').get(id) as { ref: string } | undefined
  if (!a) redirect('/admin/zahtjevi')
  await removeAnfragen([id])
  logActivity(null, 'deleted', a.ref, u.username)
  revalidatePath('/admin', 'layout')
  redirect('/admin/zahtjevi?obrisano=1')
}

/** Brisanje starih zahtjeva bez kupovine (rok iz Datenschutzerklärung: 12 mjeseci). */
export async function purgeOld() {
  const u = await requireUser()
  const rows = db
    .prepare("SELECT id FROM anfragen WHERE status != 'kupljeno' AND updated_at < datetime('now', '-12 months')")
    .all() as { id: number }[]
  if (!rows.length) return
  await removeAnfragen(rows.map((r) => r.id))
  logActivity(null, 'deleted', `purge:${rows.length}`, u.username)
  revalidatePath('/admin', 'layout')
}

// ——— Šabloni ———
export async function saveTemplate(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser()
  const { t } = await getT()
  const tid = Number(fd.get('tid') || 0)
  const v = (k: string, max: number) => String(fd.get(k) ?? '').trim().slice(0, max)
  const row = { title_bs: v('title_bs', 80), title_de: v('title_de', 80), body_de: v('body_de', 4000), body_bs: v('body_bs', 4000) }
  if (!row.title_bs || !row.title_de || !row.body_de || !row.body_bs) return { error: t.set.tEmpty }
  if (tid) db.prepare('UPDATE sabloni SET title_bs = :title_bs, title_de = :title_de, body_de = :body_de, body_bs = :body_bs WHERE id = :id').run({ ...row, id: tid })
  else {
    const pos = (db.prepare('SELECT COALESCE(MAX(pos), -1) + 1 AS p FROM sabloni').get() as { p: number }).p
    db.prepare('INSERT INTO sabloni (pos, title_bs, title_de, body_de, body_bs) VALUES (:pos, :title_bs, :title_de, :body_de, :body_bs)').run({ ...row, pos })
  }
  revalidatePath('/admin', 'layout')
  return { ok: t.common.saved }
}

export async function deleteTemplate(fd: FormData) {
  await requireUser()
  db.prepare('DELETE FROM sabloni WHERE id = ?').run(Number(fd.get('tid')))
  revalidatePath('/admin', 'layout')
}

// ——— Korisnici ———
export async function changePassword(_: ActionState, fd: FormData): Promise<ActionState> {
  const u = await requireUser()
  const { t } = await getT()
  const cur = String(fd.get('current') ?? '')
  const pw = String(fd.get('password') ?? '')
  const row = db.prepare('SELECT pass_hash FROM users WHERE id = ?').get(u.id) as { pass_hash: string }
  if (!checkPassword(cur, row.pass_hash)) return { error: t.set.wrongCurrent }
  if (pw.length < 10) return { error: t.set.short }
  db.prepare('UPDATE users SET pass_hash = ? WHERE id = ?').run(hashPassword(pw), u.id)
  return { ok: t.set.changed }
}

export async function addUser(_: ActionState, fd: FormData): Promise<ActionState> {
  const u = await requireUser()
  const { t } = await getT()
  const username = String(fd.get('username') ?? '').trim()
  const pw = String(fd.get('password') ?? '')
  if (!/^[\w.@-]{3,40}$/.test(username)) return { error: t.set.badUser }
  if (pw.length < 10) return { error: t.set.short }
  try {
    db.prepare('INSERT INTO users (username, pass_hash) VALUES (?, ?)').run(username, hashPassword(pw))
  } catch {
    return { error: t.set.exists }
  }
  logActivity(null, 'user', `+${username}`, u.username)
  revalidatePath('/admin/postavke')
  return { ok: fill(t.set.added, { u: username }) }
}

export async function removeUser(fd: FormData) {
  const u = await requireUser()
  const id = Number(fd.get('user'))
  if (id === u.id) return
  const count = (db.prepare('SELECT COUNT(*) AS c FROM users').get() as { c: number }).c
  if (count <= 1) return
  const row = db.prepare('SELECT username FROM users WHERE id = ?').get(id) as { username: string } | undefined
  db.prepare('DELETE FROM users WHERE id = ?').run(id)
  if (row) logActivity(null, 'user', `-${row.username}`, u.username)
  revalidatePath('/admin/postavke')
}
