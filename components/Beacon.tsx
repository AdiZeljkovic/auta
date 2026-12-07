'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Statistika posjeta bez kolačića i bez IP adresa: šalje se samo putanja i
 * domen izvora (referrer). Zato nije potreban cookie banner.
 * Prva stranica posjete pamti se u sessionStorage → zapisuje se uz zahtjev
 * kao „izvor“ (koja SEO stranica je donijela upit).
 */
export function Beacon() {
  const path = usePathname()
  useEffect(() => {
    if (navigator.webdriver) return
    let ref = ''
    try {
      const r = document.referrer ? new URL(document.referrer) : null
      if (r && r.host !== location.host) ref = r.host
      if (!sessionStorage.getItem('landing')) sessionStorage.setItem('landing', path + (ref ? ` ← ${ref}` : ''))
    } catch {}
    const body = JSON.stringify({ p: path, r: ref })
    if (navigator.sendBeacon) navigator.sendBeacon('/api/p', new Blob([body], { type: 'application/json' }))
    else fetch('/api/p', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {})
  }, [path])
  return null
}
