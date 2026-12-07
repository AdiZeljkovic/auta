'use client'

import { useCallback, useEffect, useState } from 'react'
import type { AdminDict } from '@/lib/i18n/admin'
import { Check, X } from '@/components/Icons'

type State = 'loading' | 'unsupported' | 'ios' | 'denied' | 'off' | 'on'

function b64ToBytes(b64: string) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4)
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(raw, (c) => c.charCodeAt(0))
}

const isIos = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true

async function registration() {
  return navigator.serviceWorker.register('/admin-sw.js', { scope: '/admin' })
}

function usePush() {
  const [state, setState] = useState<State>('loading')
  const [sub, setSub] = useState<PushSubscription | null>(null)
  const [devices, setDevices] = useState<number | null>(null)

  const refresh = useCallback(async () => {
    const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
    if (!supported) return setState(isIos() && !isStandalone() ? 'ios' : 'unsupported')
    if (Notification.permission === 'denied') return setState('denied')
    const reg = await registration()
    const s = await reg.pushManager.getSubscription()
    setSub(s)
    setState(s ? 'on' : 'off')
  }, [])

  useEffect(() => {
    refresh().catch(() => setState('unsupported'))
  }, [refresh])

  const enable = async () => {
    setState('loading')
    try {
      const perm = await Notification.requestPermission()
      if (perm !== 'granted') return setState(perm === 'denied' ? 'denied' : 'off')
      const { key } = await (await fetch('/api/admin/push')).json()
      const reg = await registration()
      await navigator.serviceWorker.ready
      const s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(key) })
      const r = await fetch('/api/admin/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'subscribe', subscription: s.toJSON() }) })
      setDevices((await r.json()).devices ?? null)
      setSub(s)
      setState('on')
    } catch (e) {
      console.error(e)
      await refresh()
    }
  }

  const disable = async () => {
    if (!sub) return
    setState('loading')
    const endpoint = sub.endpoint
    await sub.unsubscribe().catch(() => {})
    const r = await fetch('/api/admin/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'unsubscribe', endpoint }) })
    setDevices((await r.json()).devices ?? null)
    setSub(null)
    setState('off')
  }

  const test = async () => {
    if (!sub) return false
    const r = await fetch('/api/admin/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'test', endpoint: sub.endpoint }) })
    return (await r.json()).ok as boolean
  }

  return { state, enable, disable, test, devices }
}

/** Kartica u postavkama: uključi/isključi obavijesti na ovom uređaju. */
export function PushSettings({ t, initialDevices }: { t: AdminDict['set']; initialDevices: number }) {
  const { state, enable, disable, test, devices } = usePush()
  const [tested, setTested] = useState<boolean | null>(null)
  return (
    <div className="space-y-4 p-5">
      <p className="text-[15px] text-ink/75">{t.pushText}</p>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`inline-flex items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-[14px] font-semibold ${state === 'on' ? 'bg-emerald-100/80 text-emerald-900' : 'bg-paper-2 text-ink/70'}`}>
          <span className={`size-2 rounded-full ${state === 'on' ? 'bg-emerald-500' : 'bg-zinc-400'}`} />
          {state === 'on' ? t.pushActive : t.pushInactive}
        </span>
        <span className="text-[14px] text-muted">{t.pushDevices.replace('{n}', String(devices ?? initialDevices))}</span>
      </div>
      {state === 'ios' && <p className="rounded-[8px] bg-paper px-3.5 py-3 text-[14.5px]">{t.pushIos}</p>}
      {state === 'unsupported' && <p className="rounded-[8px] bg-paper px-3.5 py-3 text-[14.5px]">{t.pushUnsupported}</p>}
      {state === 'denied' && <p className="rounded-[8px] bg-rot-soft px-3.5 py-3 text-[14.5px] text-rot-2">{t.pushDenied}</p>}
      <div className="flex flex-wrap gap-2">
        {(state === 'off' || state === 'loading') && (
          <button type="button" onClick={enable} disabled={state === 'loading'} className="btn btn-rot !px-5 !py-2.5 !text-[15px] disabled:opacity-60">
            {state === 'loading' ? '…' : t.pushOn}
          </button>
        )}
        {state === 'on' && (
          <>
            <button type="button" onClick={async () => setTested(await test())} className="btn btn-ink !px-5 !py-2.5 !text-[15px]">{t.pushTest}</button>
            <button type="button" onClick={disable} className="btn btn-ghost !px-5 !py-2.5 !text-[15px]">{t.pushOff}</button>
          </>
        )}
        {tested !== null && (
          <span className={`inline-flex items-center gap-1.5 text-[14.5px] font-medium ${tested ? 'text-emerald-700' : 'text-rot'}`}>
            {tested ? <Check width={15} /> : <X width={15} />}
          </span>
        )}
      </div>
      {state !== 'ios' && <p className="text-[13.5px] text-muted">{t.pushIos}</p>}
    </div>
  )
}

/** Diskretna traka na pregledu dok obavijesti na ovom uređaju nisu uključene. */
export function PushHint({ text, cta }: { text: string; cta: string }) {
  const { state, enable } = usePush()
  const [hidden, setHidden] = useState(true)
  useEffect(() => setHidden(localStorage.getItem('push-hint') === '0'), [])
  if (hidden || state !== 'off') return null
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-line bg-white px-5 py-3.5">
      <p className="text-[15px]">{text}</p>
      <div className="flex items-center gap-1">
        <button type="button" onClick={enable} className="btn btn-ink !px-4 !py-2 !text-[14.5px]">{cta}</button>
        <button type="button" onClick={() => (localStorage.setItem('push-hint', '0'), setHidden(true))} className="grid size-9 place-items-center rounded-[8px] text-ink/40 hover:bg-paper hover:text-ink" aria-label="×">
          <X width={16} />
        </button>
      </div>
    </div>
  )
}
