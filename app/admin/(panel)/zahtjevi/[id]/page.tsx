import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deleteAnfrage, deleteNote, deleteOffer, renewLink, setMaxPreis, toggleSeen } from '@/app/admin/actions'
import { ConfirmButton, CopyBtn, Gallery, NoteForm, StatusSelect } from '@/components/admin/client'
import { MessagePanel, OfferForm } from '@/components/admin/deal'
import { Label, Panel, StatusBadge } from '@/components/admin/ui'
import { ArrowLeft, ArrowRight, External, Mail, Phone, Trash, Whatsapp } from '@/components/Icons'
import { activityText } from '@/lib/activity'
import { getAnfrage, type Ponuda } from '@/lib/anfragen'
import { requireUser } from '@/lib/auth'
import { db, logActivity } from '@/lib/db'
import { ago, eur, fmtDate, kwPs, num } from '@/lib/format'
import { fill, type AdminDict } from '@/lib/i18n/admin'
import { getT } from '@/lib/i18n/admin-server'
import { uploadLink } from '@/lib/mail'
import { SITE } from '@/lib/site'
import { waNumber } from '@/lib/template-fill'
import { listTemplates } from '@/lib/templates'
import { CONDITIONS, CONTACT_METHODS, DAMAGES, FUELS, GEARBOXES, PICKERL, label } from '@/lib/vehicle'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const r = db.prepare('SELECT ref, marke, modell FROM anfragen WHERE id = ?').get(Number((await params).id)) as { ref: string; marke: string; modell: string } | undefined
  return { title: r ? `${r.ref} ${r.marke} ${r.modell}` : '404' }
}

const pct = (a: number, base: number | null) => {
  if (!base) return null
  const p = ((a - base) / base) * 100
  return `${p > 0 ? '+' : ''}${p.toFixed(1).replace('.', ',')} %`
}

export default async function ZahtjevPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser()
  const { t, lang } = await getT()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()
  let data = getAnfrage(id)
  if (!data) notFound()
  if (!data.a.seen) {
    db.prepare('UPDATE anfragen SET seen = 1 WHERE id = ?').run(id)
    logActivity(id, 'viewed', null, user.username)
    data = getAnfrage(id)!
  }
  const { a, fotos, notes, activity, ponude, duplicates, prevId, nextId } = data
  const templates = listTemplates()
  const schaeden = (JSON.parse(a.schaeden || '[]') as string[]).map((s) => label(DAMAGES, s, lang))
  const tel = a.telefon.replace(/[^\d+]/g, '')
  const ez = `${a.ez_monat ? String(a.ez_monat).padStart(2, '0') + '/' : ''}${a.ez_jahr}`
  const greet = a.lang === 'bs' ? `Dobar dan ${a.name.split(' ')[0]}, ` : `Grüß Gott ${a.name.split(' ')[0]}, `
  const sp = t.d.specs

  const specs: [string, React.ReactNode][] = [
    [sp.marke, a.marke],
    [sp.modell, a.modell],
    [sp.variante, a.variante || '–'],
    [sp.ez, ez],
    [sp.baujahr, a.baujahr ?? '–'],
    [sp.km, `${num(a.km)} km`],
    [sp.fuel, label(FUELS, a.kraftstoff, lang)],
    [sp.gear, label(GEARBOXES, a.getriebe, lang)],
    [sp.power, kwPs(a.leistung_kw, lang)],
    [sp.condition, label(CONDITIONS, a.zustand, lang)],
    [sp.drivable, a.fahrbereit == null ? '–' : a.fahrbereit ? t.common.yes : t.common.no],
    [sp.pickerl, `${label(PICKERL, a.pickerl, lang)}${a.pickerl_bis ? `, ${sp.until} ${a.pickerl_bis.slice(5)}/${a.pickerl_bis.slice(0, 4)}` : ''}`],
  ]

  const cover = fotos[0]?.file
  const mailHref = `mailto:${a.email}?subject=${encodeURIComponent(fill(a.lang === 'bs' ? t.msg.subjectBs : t.msg.subject, { vozilo: `${a.marke} ${a.modell}`, ref: a.ref }))}`
  const waHref = `https://wa.me/${waNumber(a.telefon)}?text=${encodeURIComponent(greet)}`
  const link = uploadLink(a.upload_token!, a.lang)
  const lastCounter = [...ponude].reverse().find((p) => p.side === 'prodavac')?.amount ?? null
  const defaultSide = a.kaufpreis ? 'kupljeno' : a.angebot ? (lastCounter && ponude.at(-1)?.side === 'prodavac' ? 'mi' : 'prodavac') : 'mi'

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 max-lg:pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/zahtjevi" className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink/65 hover:text-ink">
          <ArrowLeft width={16} /> {t.d.back}
        </Link>
        <div className="flex gap-2">
          {prevId && <Link href={`/admin/zahtjevi/${prevId}`} className="btn btn-ghost !px-3.5 !py-2 !text-[14px]"><ArrowLeft width={15} /> {t.d.newer}</Link>}
          {nextId && <Link href={`/admin/zahtjevi/${nextId}`} className="btn btn-ghost !px-3.5 !py-2 !text-[14px]">{t.d.older} <ArrowRight width={15} /></Link>}
        </div>
      </div>

      <header className="relative isolate overflow-hidden rounded-[12px] bg-[#1b2433] text-white">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/api/admin/foto/${cover}`} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(9,13,22,.35)_0%,rgba(9,13,22,.55)_45%,rgba(9,13,22,.9)_100%)]" />
        <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(9,13,22,.6)_0%,rgba(9,13,22,0)_70%)] md:block" />
        <div className="flex min-h-[300px] flex-wrap items-end justify-between gap-6 p-6 md:min-h-[340px] md:p-9">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="tnum rounded-[6px] bg-white/15 px-2.5 py-1 text-[14px] font-semibold backdrop-blur">{a.ref}</span>
              <StatusBadge status={a.status} lang={lang} className="!bg-white" />
              {duplicates.length > 0 && <span className="rounded-[6px] bg-amber-300 px-2.5 py-1 text-[13px] font-semibold text-amber-950">{t.list.dup} · {duplicates.length}</span>}
            </div>
            <h1 className="display mt-4 text-[40px] leading-none md:text-[60px]">{a.marke} {a.modell}</h1>
            <p className="tnum mt-3 text-[17px] text-white/80">{ez} · {num(a.km)} km · {label(FUELS, a.kraftstoff, lang)} · {a.plz} {a.ort}</p>
            <p className="mt-1 text-[14px] text-white/60">{fill(t.d.received, { ago: ago(a.created_at, lang), date: fmtDate(a.created_at) })}</p>
          </div>
          <div className="md:text-right">
            <p className="text-[14px] text-white/65">{t.d.wish}</p>
            <p className="display tnum mt-1 text-[44px] leading-none md:text-[56px]">{a.preis ? eur(a.preis) : '—'}</p>
            {!a.preis && <p className="mt-1 text-[14px] text-white/65">{t.d.askOffer}</p>}
            {(a.kaufpreis || a.angebot) && (
              <p className="tnum mt-2 text-[15px] text-white/80">
                {a.kaufpreis ? `${t.offer.bought} ${eur(a.kaufpreis)}` : `${t.offer.ours}: ${eur(a.angebot)}`}
              </p>
            )}
          </div>
        </div>
      </header>

      {duplicates.length > 0 && (
        <section className="rounded-[12px] border border-amber-300 bg-amber-50 p-5" aria-label={t.d.dupTitle}>
          <p className="text-[16px] font-semibold text-amber-950">⚠ {t.d.dupTitle}</p>
          <p className="mt-1 text-[14.5px] text-amber-900">{t.d.dupText}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {duplicates.map((d) => (
              <li key={d.id}>
                <Link href={`/admin/zahtjevi/${d.id}`} className="flex items-center justify-between gap-3 rounded-[8px] border border-amber-200 bg-white px-3.5 py-2.5 text-[14.5px] hover:border-amber-500">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{d.ref} · {d.marke} {d.modell} ({d.ez_jahr})</span>
                    <span className="block text-[13.5px] text-muted">
                      {[d.same_tel ? t.d.dupPhone : null, d.same_email ? t.d.dupEmail : null].filter(Boolean).join(' + ')} · {fmtDate(d.created_at, false)}
                    </span>
                  </span>
                  <StatusBadge status={d.status} lang={lang} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="contents xl:block xl:min-w-0 xl:space-y-6">
          <Panel title={`${t.d.photos} (${fotos.length})`} className="max-xl:order-1">
            <Gallery photos={fotos} t={{ empty: t.d.noPhotos, download: t.common.download, close: t.common.close, prev: t.common.prev, next: t.common.next }} />
          </Panel>

          <Panel title={t.offer.title} className="max-xl:order-4">
            <OfferSummary a={a} t={t} lastCounter={lastCounter} />
            <div className="border-t border-line p-5">
              <OfferForm id={a.id} t={t.offer} defaultSide={defaultSide} />
            </div>
            <OfferTimeline id={a.id} ponude={ponude} preis={a.preis} max={a.max_preis} t={t} />
          </Panel>

          <Panel title={t.msg.title} className="max-xl:order-5" action={<Link href="/admin/postavke#sabloni" className="text-[14px] font-semibold text-ink/60 hover:text-ink">{t.msg.manage}</Link>}>
            <MessagePanel
              lead={{ id: a.id, name: a.name, marke: a.marke, modell: a.modell, ref: a.ref, preis: a.preis, angebot: a.angebot, lang: a.lang, telefon: a.telefon, email: a.email, token: a.upload_token! }}
              templates={templates}
              siteUrl={SITE.url}
              firma={SITE.name}
              telefonFirme={SITE.contact.phoneDisplay}
              t={t.msg}
              uiLang={lang}
            />
          </Panel>

          <Panel title={t.d.vehicle} className="max-xl:order-6">
            <dl className="grid sm:grid-cols-2">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line px-5 py-3 text-[15px] sm:odd:border-r">
                  <dt className="text-ink/60">{k}</dt>
                  <dd className="tnum text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-6 p-5">
              <div>
                <Label>{t.d.damages}</Label>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {schaeden.length ? (
                    schaeden.map((s) => (
                      <span key={s} className="rounded-[6px] border border-line px-2.5 py-1 text-[14px] font-medium">{s}</span>
                    ))
                  ) : (
                    <span className="text-muted">–</span>
                  )}
                </div>
                {a.schaeden_text && <p className="mt-3 whitespace-pre-wrap rounded-[8px] bg-paper p-4 text-[15.5px] leading-relaxed">{a.schaeden_text}</p>}
              </div>
              {a.beschreibung && (
                <div>
                  <Label>{t.d.description}</Label>
                  <p className="mt-2.5 whitespace-pre-wrap rounded-[8px] bg-paper p-4 text-[15.5px] leading-relaxed">{a.beschreibung}</p>
                </div>
              )}
              <p className="text-[14px] text-muted">{fill(t.d.writtenIn, { lang: a.lang === 'bs' ? t.d.langBs : t.d.langDe, src: a.quelle || t.common.direct })}</p>
            </div>
          </Panel>
        </div>

        <div className="contents xl:block xl:min-w-0 xl:space-y-6">
          <Panel title={t.d.seller} className="max-xl:order-2">
            <div className="p-5">
              <p className="display text-[26px] leading-tight">{a.name}</p>
              <p className="mt-1 text-[15px] text-ink/65">
                {t.d.prefers} <b className="text-ink">{label(CONTACT_METHODS, a.kontaktart, lang)}</b>
              </p>
              <p className="mt-0.5 text-[15px] text-ink/65">
                {t.d.sellerLang} <b className="text-ink">{a.lang === 'bs' ? t.d.langBs : t.d.langDe}</b>
              </p>
              <ul className="mt-5 divide-y divide-line border-y border-line text-[15.5px]">
                <li className="flex items-center justify-between gap-2 py-1.5"><span className="tnum truncate">{a.telefon}</span><CopyBtn text={a.telefon} label={t.common.copy} /></li>
                <li className="flex items-center justify-between gap-2 py-1.5"><span className="truncate">{a.email}</span><CopyBtn text={a.email} label={t.common.copy} /></li>
                <li className="flex items-center justify-between gap-2 py-1.5"><span className="tnum truncate">{a.plz} {a.ort}</span><CopyBtn text={`${a.plz} ${a.ort}`} label={t.common.copy} /></li>
              </ul>
              <div className="mt-5 hidden gap-2 lg:grid">
                <a href={`tel:${tel}`} className="btn btn-ink w-full"><Phone width={18} /> {t.d.call}</a>
                <div className="grid grid-cols-2 gap-2">
                  <a href={waHref} target="_blank" rel="noopener" className="btn btn-ghost"><Whatsapp width={18} className="text-[#1fa855]" /> WhatsApp</a>
                  <a href={mailHref} className="btn btn-ghost"><Mail width={18} /> {t.msg.email}</a>
                </div>
              </div>
            </div>
          </Panel>

          <Panel title={t.d.status} className="max-xl:order-3">
            <div className="p-4"><StatusSelect id={a.id} status={a.status} lang={lang} /></div>
          </Panel>

          <Panel title={t.upload.title} className="max-xl:order-7">
            <div className="space-y-3 p-5">
              <p className="text-[14.5px] text-ink/70">{t.upload.text}</p>
              <div className="flex items-center gap-1 rounded-[8px] border border-line bg-paper pl-3">
                <code className="min-w-0 flex-1 truncate text-[13.5px]">{link}</code>
                <CopyBtn text={link} label={t.common.copy} />
                <a href={link} target="_blank" rel="noopener" className="grid size-9 place-items-center rounded-[8px] text-ink/40 transition hover:bg-white hover:text-ink" aria-label={t.upload.open} title={t.upload.open}>
                  <External width={15} />
                </a>
              </div>
              <form action={renewLink}>
                <input type="hidden" name="id" value={a.id} />
                <ConfirmButton message={t.upload.renewConfirm} className="text-[14px] font-semibold text-ink/60 underline-offset-4 hover:text-ink hover:underline">
                  {t.upload.renew}
                </ConfirmButton>
              </form>
            </div>
          </Panel>

          <Panel title={`${t.d.notes} (${notes.length})`} className="max-xl:order-8">
            <div className="p-5">
              <NoteForm id={a.id} placeholder={t.d.notePh} label={t.d.addNote} />
              {notes.length > 0 && (
                <ul className="mt-5 divide-y divide-line border-t border-line">
                  {notes.map((n) => (
                    <li key={String(n.id)} className="group py-4">
                      <div className="flex items-center justify-between gap-2 text-[14px] text-muted">
                        <span><b className="text-ink">{String(n.author)}</b> · {fmtDate(String(n.created_at))}</span>
                        <form action={deleteNote}>
                          <input type="hidden" name="id" value={a.id} />
                          <input type="hidden" name="note" value={String(n.id)} />
                          <ConfirmButton message={t.d.deleteNote} className="grid size-8 place-items-center rounded-[6px] transition hover:bg-rot-soft hover:text-rot lg:opacity-0 lg:group-hover:opacity-100">
                            <Trash width={15} />
                          </ConfirmButton>
                        </form>
                      </div>
                      <p className="mt-1.5 whitespace-pre-wrap text-[15.5px] leading-relaxed">{String(n.text)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Panel>

          <Panel title={t.d.history} className="max-xl:order-9">
            <ol className="relative space-y-4 p-5 before:absolute before:bottom-7 before:left-[24.5px] before:top-7 before:w-px before:bg-line">
              {activity.map((k) => {
                const x = activityText(String(k.type), k.detail as string | null, t)
                return (
                  <li key={String(k.id)} className="relative flex gap-3 text-[14.5px]">
                    <span className={`relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full ring-4 ring-white ${k.type === 'created' || k.type === 'photos' ? 'bg-rot' : k.type === 'offer' ? 'bg-violet-500' : 'bg-ink/35'}`} />
                    <div className="min-w-0">
                      <p className="font-semibold">{x.label}</p>
                      <p className="text-muted">
                        {x.text ? `${x.text} · ` : ''}{k.author ? `${String(k.author)} · ` : ''}{fmtDate(String(k.created_at))}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </Panel>

          <Panel title={t.d.manage} className="max-xl:order-10">
            <div className="flex flex-wrap gap-2 p-5">
              <form action={toggleSeen}>
                <input type="hidden" name="id" value={a.id} />
                <button className="btn btn-ghost !px-4 !py-2.5 !text-[14.5px]">{t.d.markUnseen}</button>
              </form>
              <form action={deleteAnfrage}>
                <input type="hidden" name="id" value={a.id} />
                <ConfirmButton message={fill(t.d.gdprConfirm, { ref: a.ref })} className="btn border border-rot/40 !px-4 !py-2.5 !text-[14.5px] text-rot hover:bg-rot hover:text-white">
                  <Trash width={15} /> {t.d.gdpr}
                </ConfirmButton>
              </form>
            </div>
          </Panel>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(58px+env(safe-area-inset-bottom))] z-40 border-t border-line bg-white/95 px-4 py-2.5 backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1fr_auto_auto] gap-2">
          <a href={`tel:${tel}`} className="btn btn-ink"><Phone width={18} /> {t.d.call}</a>
          <a href={waHref} target="_blank" rel="noopener" className="btn btn-ghost !px-4" aria-label="WhatsApp"><Whatsapp width={20} className="text-[#1fa855]" /></a>
          <a href={mailHref} className="btn btn-ghost !px-4" aria-label={t.msg.email}><Mail width={20} /></a>
        </div>
      </div>
    </div>
  )
}

type A = { id: number; preis: number | null; angebot: number | null; max_preis: number | null; kaufpreis: number | null; status: string }

function OfferSummary({ a, t, lastCounter }: { a: A; t: AdminDict; lastCounter: number | null }) {
  const cells: { l: string; v: number | null; tone?: string; sub?: string | null }[] = [
    { l: t.offer.asked, v: a.preis, sub: a.preis ? null : t.d.askOffer },
    { l: t.offer.ours, v: a.angebot, sub: a.angebot ? pct(a.angebot, a.preis) : null },
    { l: t.offer.counter, v: lastCounter, tone: 'text-violet-700', sub: lastCounter ? pct(lastCounter, a.preis) : null },
    { l: t.offer.bought, v: a.kaufpreis, tone: 'text-emerald-700', sub: a.kaufpreis ? pct(a.kaufpreis, a.preis) : null },
  ]
  return (
    <div>
      <dl className="grid grid-cols-2 md:grid-cols-4">
        {cells.map((c, i) => (
          <div key={c.l} className={`border-line px-5 py-4 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} md:border-r md:last:border-r-0`}>
            <dt className="text-[14px] font-semibold text-ink/60">{c.l}</dt>
            <dd className={`display tnum mt-1 whitespace-nowrap text-[24px] leading-none 2xl:text-[28px] ${c.v ? c.tone ?? '' : 'text-ink/25'}`}>{c.v ? eur(c.v) : '–'}</dd>
            {c.sub && <dd className="tnum mt-1 text-[13px] text-muted">{c.sub}</dd>}
          </div>
        ))}
      </dl>
      <form action={setMaxPreis} className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dashed border-ink/20 bg-paper/60 px-5 py-3">
        <input type="hidden" name="id" value={a.id} />
        <label htmlFor={`max-${a.id}`} className="text-[14.5px] font-semibold">
          {t.offer.max} <span className="font-normal text-muted">({t.offer.internal})</span>
        </label>
        <span className="flex flex-1 items-center justify-end gap-2">
          <span className="relative">
            <input id={`max-${a.id}`} name="max" defaultValue={a.max_preis ?? ''} inputMode="numeric" placeholder={t.offer.maxPh} className="field tnum !h-10 !w-36 !pr-8 !text-[15px]" />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">€</span>
          </span>
          <button className="btn btn-ghost !h-10 !px-4 !py-0 !text-[14.5px]">{t.common.save}</button>
        </span>
        {a.max_preis && lastCounter && lastCounter > a.max_preis && <p className="w-full text-[14px] font-semibold text-rot">{t.offer.overMax}: {eur(lastCounter)} &gt; {eur(a.max_preis)}</p>}
      </form>
    </div>
  )
}

function OfferTimeline({ id, ponude, preis, max, t }: { id: number; ponude: Ponuda[]; preis: number | null; max: number | null; t: AdminDict }) {
  const side = { mi: { l: t.offer.ours, dot: 'bg-ink' }, prodavac: { l: t.offer.counter, dot: 'bg-violet-500' }, kupljeno: { l: t.offer.bought, dot: 'bg-emerald-500' } }
  return (
    <div className="border-t border-line p-5">
      <Label>{t.offer.history}</Label>
      {ponude.length === 0 ? (
        <p className="mt-2 text-[14.5px] text-muted">{t.offer.empty}</p>
      ) : (
        <ol className="mt-3 divide-y divide-line">
          {[...ponude].reverse().map((p) => (
            <li key={p.id} className="group flex items-start gap-3 py-3">
              <span className={`mt-2 size-2.5 shrink-0 rounded-full ${side[p.side].dot}`} />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-semibold">{side[p.side].l}</span>
                  <span className="tnum text-[17px] font-bold">{eur(p.amount)}</span>
                  {preis ? <span className="tnum text-[13.5px] text-muted">{fill(t.offer.diff, { p: pct(p.amount, preis)! })}</span> : null}
                  {max && p.side === 'prodavac' && p.amount > max && <span className="text-[13px] font-semibold text-rot">{t.offer.overMax}</span>}
                </p>
                {p.note && <p className="mt-0.5 text-[14.5px] text-ink/75">{p.note}</p>}
                <p className="mt-0.5 text-[13px] text-muted">{p.author} · {fmtDate(p.created_at)}</p>
              </div>
              <form action={deleteOffer}>
                <input type="hidden" name="id" value={id} />
                <input type="hidden" name="offer" value={p.id} />
                <ConfirmButton message={t.offer.deleteConfirm} className="grid size-8 place-items-center rounded-[6px] text-ink/40 transition hover:bg-rot-soft hover:text-rot lg:opacity-0 lg:group-hover:opacity-100">
                  <Trash width={15} />
                </ConfirmButton>
              </form>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

