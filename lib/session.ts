// Potpisani session cookie (HMAC-SHA256 preko Web Crypto) – radi i u
// middlewareu (edge) i na serveru (Node). Bez node:* importa.

export const SESSION_COOKIE = 'admin_session'
export const SESSION_DAYS = 14

let warned = false
function secret() {
  const s = process.env.SESSION_SECRET
  if (s && s.length >= 16) return s
  if (process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET nije postavljen (min. 16 znakova)')
  if (!warned) {
    console.warn('[auth] SESSION_SECRET nije postavljen – koristi se razvojni ključ.')
    warned = true
  }
  return 'dev-secret-nicht-in-produktion-verwenden'
}

const enc = new TextEncoder()

function b64url(buf: ArrayBuffer) {
  let s = ''
  for (const b of new Uint8Array(buf)) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function hmac(data: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)))
}

export async function signSession(userId: number) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400
  const body = `${userId}.${exp}`
  return `${body}.${await hmac(body)}`
}

/** Vraća userId ili null. */
export async function verifySession(token: string | undefined | null): Promise<number | null> {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length !== 3) return null
  const [uid, exp, sig] = parts
  if (!/^\d+$/.test(uid) || !/^\d+$/.test(exp)) return null
  if (Number(exp) < Date.now() / 1000) return null
  const expected = await hmac(`${uid}.${exp}`)
  if (expected.length !== sig.length) return null
  let diff = 0
  for (let i = 0; i < sig.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i)
  return diff === 0 ? Number(uid) : null
}
