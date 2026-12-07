'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { href, LANGS } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { useBarePath, useLang } from '@/lib/i18n/use-lang'
import { NAV, SITE } from '@/lib/site'
import { Logo } from './Plate'
import { Menu, Phone, X } from './Icons'

/**
 * Stranice čiji hero počinje tamnom fotografijom ispod headera (header je tad proziran dok se ne skrola).
 * Prvi render pogađa po putanji, nakon hidratacije se provjerava stvarni [data-hero-dark] u DOM-u.
 */
const LIGHT = ['/auto-verkaufen', '/impressum', '/datenschutz', '/admin']
const guessDark = (p: string) => !LIGHT.some((l) => p === l || p.startsWith(l + '/'))

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = useBarePath()
  const lang = useLang()
  const t = ui(lang)
  const [overPhoto, setOverPhoto] = useState(() => guessDark(pathname))

  useEffect(() => {
    setOpen(false)
    setOverPhoto(!!document.querySelector('[data-hero-dark]'))
  }, [pathname, lang])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const onForm = pathname === '/auto-verkaufen'
  const clear = overPhoto && !scrolled && !open

  return (
    <header
      data-clear={clear || undefined}
      className={`group/h sticky top-0 z-50 transition-[background-color,border-color,color] duration-300 ${
        clear ? 'border-b border-white/15 bg-transparent text-white' : 'border-b border-line bg-white/95 text-ink backdrop-blur'
      }`}
    >
      <div className="wrap flex h-[68px] items-center gap-8">
        <Link href={href(lang, '/')} className="shrink-0" aria-label={`${SITE.name}, ${t.home}`}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.mainNav}>
          {NAV.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + '/')
            return (
              <Link
                key={n.href}
                href={href(lang, n.href)}
                className={`relative py-1 text-[16px] font-medium transition-colors ${
                  active ? '' : clear ? 'text-white/80 hover:text-white' : 'text-ink/65 hover:text-ink'
                }`}
              >
                {t.nav[n.href] ?? n.label}
                {active && <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-rot" />}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-4 xl:gap-5">
          <LangSwitch lang={lang} path={pathname} clear={clear} label={t.langSwitch} />
          <a href={`tel:${SITE.contact.phone}`} className="tnum hidden items-center gap-2 text-[16px] font-semibold xl:inline-flex">
            <Phone width={18} height={18} className={clear ? '' : 'text-rot'} />
            {SITE.contact.phoneDisplay}
          </a>
          {!onForm && (
            <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot hidden !py-2.5 sm:inline-flex">
              {t.cta}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="-mr-2 grid size-11 place-items-center lg:hidden"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-white text-ink lg:hidden">
          <nav className="wrap flex min-h-full flex-col pb-8 pt-2" aria-label={t.mobileNav}>
            {[{ href: '/', label: t.home }, ...NAV].map((n) => (
              <Link key={n.href} href={href(lang, n.href)} className="border-b border-line py-4 text-[20px] font-medium">
                {t.nav[n.href] ?? n.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-6">
              {LANGS.map((l) => (
                <Link key={l} href={href(l, pathname)} hrefLang={l === 'de' ? 'de-AT' : 'bs'} lang={l === 'de' ? 'de-AT' : 'bs'} aria-current={l === lang ? 'true' : undefined} className={`btn flex-1 !py-3 ${l === lang ? 'btn-ink' : 'btn-ghost'}`}>
                  {t.langName[l]}
                </Link>
              ))}
            </div>
            <div className="mt-auto grid gap-3 pt-8">
              <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot w-full !py-3.5">{t.cta}</Link>
              <a href={`tel:${SITE.contact.phone}`} className="btn btn-ghost tnum w-full !py-3.5">
                <Phone width={18} className="text-rot" /> {SITE.contact.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

/** DE | BS: isti sadržaj u drugom jeziku (slugovi su isti, mijenja se samo prefiks). */
function LangSwitch({ lang, path, clear, label }: { lang: 'de' | 'bs'; path: string; clear: boolean; label: string }) {
  return (
    <nav aria-label={label} className="hidden items-center text-[14px] font-bold tracking-wide sm:flex">
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden className={`mx-1.5 h-3.5 w-px ${clear ? 'bg-white/30' : 'bg-ink/20'}`} />}
          <Link
            href={href(l, path)}
            hrefLang={l === 'de' ? 'de-AT' : 'bs'}
            lang={l === 'de' ? 'de-AT' : 'bs'}
            aria-current={l === lang ? 'true' : undefined}
            className={`rounded-[4px] px-1 py-0.5 transition-colors ${l === lang ? '' : clear ? 'text-white/55 hover:text-white' : 'text-ink/45 hover:text-ink'}`}
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  )
}