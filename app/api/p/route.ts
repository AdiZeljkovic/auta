import { db } from '@/lib/db'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios/i

// Anonimna statistika: putanja + domen izvora, po danu. Bez IP-a, bez kolačića.
export async function POST(req: Request) {
  if (BOT.test(req.headers.get('user-agent') ?? '')) return new Response(null, { status: 204 })
  let body: { p?: unknown; r?: unknown }
  try {
    body = await req.json()
  } catch {
    return new Response(null, { status: 204 })
  }
  const p = typeof body.p === 'string' ? body.p.slice(0, 120) : ''
  if (!p.startsWith('/') || p.startsWith('/admin') || p.startsWith('/api')) return new Response(null, { status: 204 })
  const r = typeof body.r === 'string' ? body.r.toLowerCase().replace(/^www\./, '').slice(0, 80) : ''
  const day = new Date().toISOString().slice(0, 10)
  db.prepare('INSERT INTO posjete (day, path, n) VALUES (?, ?, 1) ON CONFLICT(day, path) DO UPDATE SET n = n + 1').run(day, p)
  if (r && /^[a-z0-9.-]+$/.test(r)) {
    db.prepare('INSERT INTO izvori (day, host, n) VALUES (?, ?, 1) ON CONFLICT(day, host) DO UPDATE SET n = n + 1').run(day, r)
  }
  return new Response(null, { status: 204 })
}
