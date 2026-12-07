'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { href } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { useBarePath, useLang } from '@/lib/i18n/use-lang'
import { SITE } from '@/lib/site'
import { Phone } from './Icons'

const T = { de: { call: 'Anrufen' }, bs: { call: 'Nazovite' } } as const

/** Elementi s klasom .reveal se diskretno pojavljuju pri skrolanju (bez JS-a su odmah vidljivi). */
export function RevealObserver() {
  const pathname = usePathname()
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [pathname])
  return null
}

/** Donja traka na mobitelu: pojavi se nakon prvog ekrana. */
export function MobileCta() {
  const pathname = useBarePath()
  const lang = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  // Na formularu i na stranici za dodatne fotografije prodavač je već „u procesu“.
  if (pathname === '/auto-verkaufen' || pathname.startsWith('/fotos/')) return null
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!show}
    >
      <div className="flex gap-2">
        <Link href={href(lang, '/auto-verkaufen')} tabIndex={show ? 0 : -1} className="btn btn-rot flex-1">
          {ui(lang).cta}
        </Link>
        <a href={`tel:${SITE.contact.phone}`} tabIndex={show ? 0 : -1} className="btn btn-ghost px-4" aria-label={T[lang].call}>
          <Phone width={20} height={20} />
        </a>
      </div>
    </div>
  )
}
