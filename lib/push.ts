import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import webpush from 'web-push'
import { DATA_DIR, db } from './db'
import { SITE } from './site'

/**
 * Web Push (obavijesti na mobitel/računar) preko VAPID ključeva.
 * Ključevi iz env (VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY), a ako ih nema,
 * generišu se jednom i čuvaju u DATA_DIR/vapid.json (preživljavaju restart).
 */
type Keys = { publicKey: string; privateKey: string }
const g = globalThis as unknown as { __vapid?: Keys }

export function vapidKeys(): Keys {
  if (g.__vapid) return g.__vapid
  let k: Keys
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    k = { publicKey: process.env.VAPID_PUBLIC_KEY, privateKey: process.env.VAPID_PRIVATE_KEY }
  } else {
    const file = path.join(DATA_DIR, 'vapid.json')
    try {
      k = JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch {
      k = webpush.generateVAPIDKeys()
      fs.mkdirSync(DATA_DIR, { recursive: true })
      fs.writeFileSync(file, JSON.stringify(k), { mode: 0o600 })
    }
  }
  const subject = process.env.VAPID_SUBJECT || `mailto:${SITE.contact.email}`
  webpush.setVapidDetails(subject, k.publicKey, k.privateKey)
  return (g.__vapid = k)
}

export type PushSub = { endpoint: string; keys: { p256dh: string; auth: string } }

export function saveSubscription(sub: PushSub, userId: number, lang: 'bs' | 'de', ua: string | null) {
  db.prepare(
    `INSERT INTO push_subs (endpoint, p256dh, auth, user_id, ua, lang) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth, user_id = excluded.user_id, ua = excluded.ua, lang = excluded.lang`,
  ).run(sub.endpoint, sub.keys.p256dh, sub.keys.auth, userId, ua?.slice(0, 200) ?? null, lang)
}

export function removeSubscription(endpoint: string) {
  db.prepare('DELETE FROM push_subs WHERE endpoint = ?').run(endpoint)
}

export const subscriptionCount = () => (db.prepare('SELECT COUNT(*) AS c FROM push_subs').get() as { c: number }).c

type Msg = { title: string; body: string; url: string; tag?: string }

/** Šalje obavijest svim pretplatama; tekst bira prema jeziku pretplate. */
export async function sendPush(make: (lang: 'bs' | 'de') => Msg, where?: { endpoint: string }) {
  vapidKeys()
  const subs = (
    where
      ? db.prepare('SELECT endpoint, p256dh, auth, lang FROM push_subs WHERE endpoint = ?').all(where.endpoint)
      : db.prepare('SELECT endpoint, p256dh, auth, lang FROM push_subs').all()
  ) as { endpoint: string; p256dh: string; auth: string; lang: 'bs' | 'de' }[]
  let sent = 0
  await Promise.all(
    subs.map(async (s) => {
      try {
        await webpush.sendNotification(
          { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          JSON.stringify(make(s.lang === 'de' ? 'de' : 'bs')),
          { TTL: 60 * 60 * 24, urgency: 'high' },
        )
        sent++
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode
        // 404/410: pretplata više ne postoji (odjava, novi preglednik …)
        if (code === 404 || code === 410) removeSubscription(s.endpoint)
        else console.error('push', code ?? e)
      }
    }),
  )
  return sent
}
