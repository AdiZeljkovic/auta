import { NextResponse } from 'next/server'
import { currentUser } from '@/lib/auth'
import { ADMIN_DICT } from '@/lib/i18n/admin'
import { getAdminLang } from '@/lib/i18n/admin-server'
import { removeSubscription, saveSubscription, sendPush, subscriptionCount, vapidKeys, type PushSub } from '@/lib/push'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Javni VAPID ključ za pretplatu u pregledniku. */
export async function GET() {
  if (!(await currentUser())) return new NextResponse('Unauthorized', { status: 401 })
  return NextResponse.json({ key: vapidKeys().publicKey, devices: subscriptionCount() })
}

/** { action: 'subscribe' | 'unsubscribe' | 'test', subscription } */
export async function POST(req: Request) {
  const u = await currentUser()
  if (!u) return new NextResponse('Unauthorized', { status: 401 })
  const body = (await req.json().catch(() => null)) as { action?: string; subscription?: PushSub; endpoint?: string } | null
  const lang = await getAdminLang()

  if (body?.action === 'subscribe') {
    const s = body.subscription
    if (!s?.endpoint || !/^https:\/\//.test(s.endpoint) || !s.keys?.p256dh || !s.keys?.auth) return NextResponse.json({ ok: false }, { status: 400 })
    saveSubscription(s, u.id, lang, req.headers.get('user-agent'))
    return NextResponse.json({ ok: true, devices: subscriptionCount() })
  }
  if (body?.action === 'unsubscribe' && body.endpoint) {
    removeSubscription(body.endpoint)
    return NextResponse.json({ ok: true, devices: subscriptionCount() })
  }
  if (body?.action === 'test' && body.endpoint) {
    const sent = await sendPush(
      (l) => ({ title: ADMIN_DICT[l].set.pushTestTitle, body: ADMIN_DICT[l].set.pushTestBody, url: '/admin/postavke', tag: 'test' }),
      { endpoint: body.endpoint },
    )
    return NextResponse.json({ ok: sent > 0 })
  }
  return NextResponse.json({ ok: false }, { status: 400 })
}
