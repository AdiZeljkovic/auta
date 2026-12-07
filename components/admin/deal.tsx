'use client'

import { useActionState, useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { useFormStatus } from 'react-dom'
import { addOffer, logMessage, saveTemplate, type ActionState } from '@/app/admin/actions'
import type { AdminDict } from '@/lib/i18n/admin'
import { fillTemplate, PLACEHOLDERS, templateVars, waNumber, type Sablon } from '@/lib/template-fill'
import { Check, Copy, Mail, Whatsapp } from '@/components/Icons'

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

// ——— Unos ponude / kontraponude / kupovine ———
export function OfferForm({ id, t, defaultSide }: { id: number; t: AdminDict['offer']; defaultSide: 'mi' | 'prodavac' | 'kupljeno' }) {
  const [state, action] = useActionState(addOffer, undefined)
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (state?.ok) ref.current?.reset()
  }, [state])
  const sides = [
    { v: 'mi', l: t.sideMi, dot: 'bg-ink' },
    { v: 'prodavac', l: t.sideProdavac, dot: 'bg-violet-500' },
    { v: 'kupljeno', l: t.sideKupljeno, dot: 'bg-emerald-500' },
  ]
  return (
    <form ref={ref} action={action} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <fieldset>
        <legend className="sr-only">{t.side}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {sides.map((s) => (
            <label
              key={s.v}
              className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-ink/15 bg-white px-3 py-2.5 text-[14.5px] font-medium transition hover:border-ink/50 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-rot"
            >
              <input type="radio" name="side" value={s.v} defaultChecked={s.v === defaultSide} className="sr-only" />
              <span className={`size-2 shrink-0 rounded-full ${s.dot}`} />
              {s.l}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2 sm:grid-cols-[180px_1fr_auto]">
        <label className="relative">
          <span className="sr-only">{t.amount}</span>
          <input name="amount" inputMode="numeric" required placeholder={t.amount} className="field !h-11 !pr-8 !text-[15.5px] tnum" />
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">€</span>
        </label>
        <label>
          <span className="sr-only">{t.note}</span>
          <input name="note" maxLength={500} placeholder={t.note} className="field !h-11 !text-[15px]" />
        </label>
        <Submit className="btn btn-rot !h-11 !px-5 !py-0 !text-[15px]">{t.add}</Submit>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13.5px] text-muted">{t.autoStatus}</p>
        <Msg s={state} />
      </div>
    </form>
  )
}

// ——— Poruka prodavaču iz šablona ———
type Lead = { id: number; name: string; marke: string; modell: string; ref: string; preis: number | null; angebot: number | null; lang: 'de' | 'bs'; telefon: string; email: string; token: string }

export function MessagePanel({
  lead,
  templates,
  siteUrl,
  firma,
  telefonFirme,
  t,
  uiLang,
}: {
  lead: Lead
  templates: Sablon[]
  siteUrl: string
  firma: string
  telefonFirme: string
  t: AdminDict['msg']
  uiLang: 'de' | 'bs'
}) {
  const [tid, setTid] = useState<number | ''>('')
  const [lang, setLang] = useState<'de' | 'bs'>(lead.lang)
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)
  const [, start] = useTransition()

  const vars = useMemo(
    () => (l: 'de' | 'bs') => templateVars(lead, { link: `${siteUrl}${l === 'bs' ? '/bs' : ''}/fotos/${lead.token}`, firma, telefon: telefonFirme }),
    [lead, siteUrl, firma, telefonFirme],
  )
  const tpl = templates.find((x) => x.id === tid)
  const apply = (id: number | '', l: 'de' | 'bs') => {
    const x = templates.find((y) => y.id === id)
    setText(x ? fillTemplate(l === 'de' ? x.body_de : x.body_bs, vars(l)) : '')
  }

  const missing = Array.from(new Set(text.match(/\{(\w+)\}/g) ?? []))
  const subject = fillTemplate(lang === 'de' ? t.subject : t.subjectBs, vars(lang))
  const title = tpl ? (uiLang === 'de' ? tpl.title_de : tpl.title_bs) : ''
  const log = (channel: string) =>
    start(async () => {
      const fd = new FormData()
      fd.set('id', String(lead.id))
      fd.set('channel', channel)
      fd.set('title', title)
      await logMessage(fd)
    })

  const enc = encodeURIComponent(text)
  const tel = lead.telefon.replace(/[^\d+]/g, '')
  const disabled = !text.trim()
  const btn = 'btn btn-ghost !px-3.5 !py-2.5 !text-[14.5px] aria-disabled:pointer-events-none aria-disabled:opacity-40'

  return (
    <div className="space-y-3 p-5">
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <label>
          <span className="sr-only">{t.template}</span>
          <select
            value={tid}
            onChange={(e) => {
              const v = e.target.value ? Number(e.target.value) : ''
              setTid(v)
              apply(v, lang)
            }}
            className="field !h-11 !text-[15px]"
          >
            <option value="">{t.pick}</option>
            {templates.map((x) => (
              <option key={x.id} value={x.id}>{uiLang === 'de' ? x.title_de : x.title_bs}</option>
            ))}
          </select>
        </label>
        <div role="group" aria-label={t.inLang} className="inline-flex rounded-[8px] border border-ink/15 p-1">
          {(['de', 'bs'] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => (setLang(l), apply(tid, l))}
              className={`rounded-[6px] px-3 py-1.5 text-[14px] font-semibold transition ${lang === l ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink'}`}
            >
              {l === 'de' ? t.de : t.bs}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="sr-only">{t.text}</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={9} className="field min-h-48 !text-[15px] !leading-relaxed" placeholder={t.text} />
      </label>
      {missing.length > 0 && (
        <p className="rounded-[8px] bg-amber-50 px-3 py-2 text-[14px] text-amber-900">
          {missing.join(', ')}{missing.includes('{nasa_ponuda}') ? ` · ${t.noOffer}` : ''}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <a aria-disabled={disabled} href={`https://wa.me/${waNumber(lead.telefon)}?text=${enc}`} target="_blank" rel="noopener" onClick={() => log('whatsapp')} className={btn}>
          <Whatsapp width={17} className="text-[#1fa855]" /> {t.whatsapp}
        </a>
        <a aria-disabled={disabled} href={`sms:${tel}?&body=${enc}`} onClick={() => log('sms')} className={btn}>
          SMS
        </a>
        <a aria-disabled={disabled} href={`mailto:${lead.email}?subject=${encodeURIComponent(subject)}&body=${enc}`} onClick={() => log('email')} className={btn}>
          <Mail width={17} /> {t.email}
        </a>
        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            navigator.clipboard.writeText(text).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
              log('copy')
            })
          }
          className="btn btn-ghost !px-3.5 !py-2.5 !text-[14.5px] disabled:opacity-40"
        >
          {copied ? <Check width={16} className="text-emerald-600" /> : <Copy width={16} />} {copied ? t.copied : t.copy}
        </button>
      </div>
    </div>
  )
}

// ——— Uređivanje šablona (postavke) ———
export function TemplateForm({ t, tpl }: { t: AdminDict['set']; tpl?: Sablon }) {
  const [state, action] = useActionState(saveTemplate, undefined)
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (state?.ok && !tpl) ref.current?.reset()
  }, [state, tpl])
  return (
    <form ref={ref} action={action} className="space-y-3">
      {tpl && <input type="hidden" name="tid" value={tpl.id} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[14px] font-semibold text-ink/70">{t.tTitleBs}</span>
          <input name="title_bs" defaultValue={tpl?.title_bs} required maxLength={80} className="field !h-11 !text-[15px]" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[14px] font-semibold text-ink/70">{t.tTitleDe}</span>
          <input name="title_de" defaultValue={tpl?.title_de} required maxLength={80} className="field !h-11 !text-[15px]" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[14px] font-semibold text-ink/70">{t.tBodyDe}</span>
          <textarea name="body_de" defaultValue={tpl?.body_de} required rows={9} className="field !text-[14.5px] !leading-relaxed" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[14px] font-semibold text-ink/70">{t.tBodyBs}</span>
          <textarea name="body_bs" defaultValue={tpl?.body_bs} required rows={9} className="field !text-[14.5px] !leading-relaxed" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Msg s={state} />
        <Submit>{tpl ? t.tSave : t.tNew}</Submit>
      </div>
    </form>
  )
}

export function PlaceholderList({ t }: { t: AdminDict['set'] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {PLACEHOLDERS.map((p) => (
        <li key={p} className="rounded-[6px] border border-line bg-white px-2 py-1 text-[13.5px]">
          <code className="font-semibold">{`{${p}}`}</code> <span className="text-muted">{t.ph[p]}</span>
        </li>
      ))}
    </ul>
  )
}
