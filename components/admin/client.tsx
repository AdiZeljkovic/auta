'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useActionState, useEffect, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { addNote, addUser, changePassword, login, setAdminLang, setStatus, type ActionState } from '@/app/admin/actions'
import type { AdminDict } from '@/lib/i18n/admin'
import { STATUSES } from '@/lib/vehicle'
import { DOT } from './ui'
import { ArrowLeft, ArrowRight, Check, Copy, Download, Grid, List, Cog, X } from '@/components/Icons'

export function NavLinks({ unseen, t, tabs = false }: { unseen: number; t: AdminDict['nav']; tabs?: boolean }) {
  const path = usePathname()
  const items = [
    { href: '/admin', label: t.overview, icon: Grid, exact: true },
    { href: '/admin/zahtjevi', label: t.requests, icon: List, badge: unseen },
    { href: '/admin/postavke', label: t.settings, icon: Cog },
  ]
  // Mobitel: donja traka s tri jednaka taba (ikona iznad naziva), na dohvat palca.
  if (tabs)
    return (
      <>
        {items.map(({ href, label, icon: I, exact, badge }) => {
          const on = exact ? path === href : path.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={on ? 'page' : undefined}
              className={`relative flex h-[58px] flex-1 flex-col items-center justify-center gap-1 text-[12.5px] font-semibold transition-colors ${on ? 'text-white' : 'text-white/55'}`}
            >
              {on && <span aria-hidden className="absolute inset-x-6 top-0 h-[2px] bg-rot" />}
              <span className="relative">
                <I width={21} height={21} />
                {!!badge && <span className="tnum absolute -right-3.5 -top-1.5 min-w-5 rounded-full bg-rot px-1 text-center text-[11px] font-bold leading-[18px] text-white">{badge}</span>}
              </span>
              {label}
            </Link>
          )
        })}
      </>
    )
  return (
    <>
      {items.map(({ href, label, icon: I, exact, badge }) => {
        const on = exact ? path === href : path.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? 'page' : undefined}
            className={`relative flex shrink-0 items-center gap-3 rounded-[8px] px-3 py-2.5 text-[15.5px] font-medium transition-colors ${
              on ? 'bg-white/[.08] text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
            }`}
          >
            {on && <span aria-hidden className="absolute inset-x-3 -bottom-2 h-[2px] bg-rot lg:inset-x-auto lg:-left-3 lg:bottom-2 lg:top-2 lg:h-auto lg:w-[3px]" />}
            <I width={18} height={18} className={on ? 'text-white' : 'text-white/50'} />
            <span className="flex-1">{label}</span>
            {!!badge && <span className="tnum min-w-6 rounded-[6px] bg-rot px-1.5 py-0.5 text-center text-[12px] font-bold text-white">{badge}</span>}
          </Link>
        )
      })}
    </>
  )
}

function Submit({ children, className = 'btn btn-ink !px-5 !py-2.5 !text-[15px]' }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className={`${className} disabled:opacity-60`}>
      {pending ? '…' : children}
    </button>
  )
}

function Msg({ s }: { s: ActionState }) {
  if (!s) return null
  return s.error ? (
    <p className="rounded-[8px] bg-rot-soft px-3 py-2 text-[14.5px] font-medium text-rot-2">{s.error}</p>
  ) : s.ok ? (
    <p className="flex items-center gap-1.5 text-[14.5px] font-medium text-emerald-700"><Check width={15} /> {s.ok}</p>
  ) : null
}

/** Prekidač jezika panela (BS | DE), pamti se u cookieju. */
export function LangSwitch({ lang, dark = false, label }: { lang: 'bs' | 'de'; dark?: boolean; label: string }) {
  return (
    <form action={setAdminLang} role="group" aria-label={label} className={`inline-flex rounded-[8px] p-0.5 ${dark ? 'bg-white/[.07]' : 'border border-ink/15'}`}>
      {(['bs', 'de'] as const).map((l) => (
        <button
          key={l}
          name="lang"
          value={l}
          aria-pressed={lang === l}
          className={`rounded-[6px] px-2.5 py-1 text-[13px] font-bold tracking-wide transition ${
            lang === l ? (dark ? 'bg-white text-ink' : 'bg-ink text-white') : dark ? 'text-white/55 hover:text-white' : 'text-ink/55 hover:text-ink'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </form>
  )
}

export function LoginForm({ next, t }: { next?: string; t: AdminDict['login'] }) {
  const [state, action] = useActionState(login, undefined)
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next ?? ''} />
      <label className="block">
        <span className="label">{t.user}</span>
        <input name="username" className="field" autoComplete="username" required autoFocus />
      </label>
      <label className="block">
        <span className="label">{t.pass}</span>
        <input name="password" type="password" className="field" autoComplete="current-password" required />
      </label>
      <Msg s={state} />
      <Submit className="btn btn-rot w-full !py-3.5">{t.submit}</Submit>
    </form>
  )
}

export function StatusSelect({ id, status, lang }: { id: number; status: string; lang: 'bs' | 'de' }) {
  const ref = useRef<HTMLFormElement>(null)
  return (
    <form action={setStatus} ref={ref}>
      <input type="hidden" name="id" value={id} />
      <div className="grid grid-cols-2 gap-2">
        {STATUSES.map((s) => (
          <label
            key={s.v}
            className={`flex cursor-pointer items-center gap-2 rounded-[8px] border px-3 py-2.5 text-[14.5px] font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-rot ${
              status === s.v ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white hover:border-ink/50'
            }`}
          >
            <input type="radio" name="status" value={s.v} defaultChecked={status === s.v} className="sr-only" onChange={() => ref.current?.requestSubmit()} />
            <span className={`size-2 shrink-0 rounded-full ${DOT[s.tone]}`} />
            {s[lang]}
          </label>
        ))}
      </div>
    </form>
  )
}

export function NoteForm({ id, placeholder, label }: { id: number; placeholder: string; label: string }) {
  const [state, action] = useActionState(addNote, undefined)
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (state?.ok) ref.current?.reset()
  }, [state])
  return (
    <form action={action} ref={ref} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <textarea name="text" required className="field min-h-24 !text-[15.5px]" placeholder={placeholder} />
      <div className="flex items-center justify-between gap-3">
        <Msg s={state} />
        <Submit>{label}</Submit>
      </div>
    </form>
  )
}

export function ConfirmButton({ children, message, className }: { children: React.ReactNode; message: string; className?: string }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault()
      }}
    >
      {children}
    </button>
  )
}

export function CopyBtn({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false)
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(text).then(() => (setOk(true), setTimeout(() => setOk(false), 1400)))}
      className="grid size-9 place-items-center rounded-[8px] text-ink/40 transition hover:bg-paper hover:text-ink"
      aria-label={label}
      title={label}
    >
      {ok ? <Check width={15} className="text-emerald-600" /> : <Copy width={15} />}
    </button>
  )
}

export function Gallery({ photos, t }: { photos: { file: string }[]; t: { empty: string; download: string; close: string; prev: string; next: string } }) {
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => {
    if (open === null) return
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % photos.length))
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length))
    }
    window.addEventListener('keydown', on)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', on)
      document.documentElement.style.overflow = ''
    }
  }, [open, photos.length])

  if (!photos.length) return <p className="p-5 text-[15px] text-muted">{t.empty}</p>
  return (
    <>
      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <button key={p.file} type="button" onClick={() => setOpen(i)} className={`group relative overflow-hidden rounded-[8px] bg-paper-2 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/admin/foto/${p.file}${i === 0 ? '' : '?v=t'}`} alt={`# ${i + 1}`} loading="lazy" className="aspect-[4/3] size-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            <span className="tnum absolute bottom-2 left-2 rounded-[5px] bg-black/60 px-1.5 py-0.5 text-[12px] font-semibold text-white">{i + 1}</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between p-4" onClick={(e) => e.stopPropagation()}>
            <span className="tnum text-[14px] text-white/60">{open + 1} / {photos.length}</span>
            <div className="flex gap-2">
              <a href={`/api/admin/foto/${photos[open].file}?dl=1`} className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.download}><Download width={18} /></a>
              <button type="button" onClick={() => setOpen(null)} className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.close}><X width={18} /></button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/admin/foto/${photos[open].file}`} alt="" className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
            {photos.length > 1 && (
              <>
                <button type="button" onClick={(e) => (e.stopPropagation(), setOpen((open - 1 + photos.length) % photos.length))} className="absolute left-4 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.prev}><ArrowLeft /></button>
                <button type="button" onClick={(e) => (e.stopPropagation(), setOpen((open + 1) % photos.length))} className="absolute right-4 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t.next}><ArrowRight /></button>
              </>
            )}
          </div>
          <div className="flex justify-center gap-1.5 overflow-x-auto p-3" onClick={(e) => e.stopPropagation()}>
            {photos.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.file} src={`/api/admin/foto/${p.file}?v=t`} alt="" onClick={() => setOpen(i)} className={`h-14 w-20 shrink-0 cursor-pointer rounded-md object-cover transition ${i === open ? 'ring-2 ring-rot' : 'opacity-50 hover:opacity-100'}`} />
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export function PasswordForm({ t }: { t: AdminDict['set'] }) {
  const [state, action] = useActionState(changePassword, undefined)
  return (
    <form action={action} className="space-y-3 p-5">
      <input name="current" type="password" className="field" placeholder={t.current} autoComplete="current-password" required />
      <input name="password" type="password" className="field" placeholder={t.newPass} autoComplete="new-password" minLength={10} required />
      <div className="flex items-center justify-between gap-3"><Msg s={state} /><Submit>{t.change}</Submit></div>
    </form>
  )
}

export function AddUserForm({ t, add }: { t: AdminDict['set']; add: string }) {
  const [state, action] = useActionState(addUser, undefined)
  return (
    <form action={action} className="space-y-3 border-t border-line p-5">
      <p className="text-[16px] font-semibold">{t.addAdmin}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="username" className="field" placeholder={t.username} autoComplete="off" required />
        <input name="password" type="password" className="field" placeholder={t.passMin} autoComplete="new-password" minLength={10} required />
      </div>
      <div className="flex items-center justify-between gap-3"><Msg s={state} /><Submit>{add}</Submit></div>
    </form>
  )
}
