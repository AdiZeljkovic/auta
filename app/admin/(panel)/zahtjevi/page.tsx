import Link from 'next/link'
import { PageHead, StatusBadge, Thumb } from '@/components/admin/ui'
import { Camera, Search } from '@/components/Icons'
import { brandsInUse, listAnfragen, type Filters } from '@/lib/anfragen'
import { ago, eur, num } from '@/lib/format'
import { getT } from '@/lib/i18n/admin-server'
import { STATUSES } from '@/lib/vehicle'

export async function generateMetadata() {
  const { t } = await getT()
  return { title: t.list.title }
}

const FILTER_KEYS: (keyof Filters)[] = ['q', 'status', 'marke', 'modell', 'preis_od', 'preis_do', 'god_od', 'god_do', 'km_od', 'km_do', 'lokacija', 'datum_od', 'datum_do', 'sort']

export default async function ZahtjeviPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { t, lang } = await getT()
  const sp = await searchParams
  const f: Filters = {}
  for (const k of FILTER_KEYS) if (sp[k]) f[k] = String(sp[k]).slice(0, 80)
  f.str = sp.str
  const { rows, total, page, pages } = listAnfragen(f)
  const brands = brandsInUse()
  const advanced = ['modell', 'preis_od', 'preis_do', 'god_od', 'god_do', 'km_od', 'km_do', 'lokacija', 'datum_od', 'datum_do'].some((k) => sp[k])
  const qs = (extra: Record<string, string | number>) => {
    const p = new URLSearchParams()
    for (const k of FILTER_KEYS) if (f[k]) p.set(k, f[k]!)
    for (const [k, v] of Object.entries(extra)) p.set(k, String(v))
    return `?${p}`
  }
  const tabs = [
    { v: '', l: t.list.tabs.open },
    { v: 'novo', l: t.list.tabs.novo },
    { v: 'aktivni', l: t.list.tabs.active },
    { v: 'kupljeno', l: t.list.tabs.bought },
    { v: 'arhivirano', l: t.list.tabs.archive },
    { v: 'svi', l: t.list.tabs.all },
  ]
  const word =
    total === 1 ? t.list.one : [2, 3, 4].includes(total % 10) && ![12, 13, 14].includes(total % 100) ? t.list.few : t.list.many

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      {sp.obrisano && <p className="rounded-[8px] bg-emerald-50 px-4 py-3 text-[15px] font-medium text-emerald-800">{t.list.deleted}</p>}
      <PageHead title={t.list.title} sub={<span className="tnum">{total} {word} {t.list.inSelection}</span>} />

      <div className="-mb-px flex gap-1 overflow-x-auto border-b border-line [scrollbar-width:none]">
        {tabs.map((tab) => {
          const on = (f.status ?? '') === tab.v
          const p = new URLSearchParams()
          if (tab.v) p.set('status', tab.v)
          return (
            <Link key={tab.v} href={`/admin/zahtjevi${p.size ? `?${p}` : ''}`} aria-current={on ? 'page' : undefined} className={`relative shrink-0 px-3.5 pb-3 pt-1 text-[16px] font-semibold transition-colors ${on ? 'text-ink' : 'text-ink/50 hover:text-ink'}`}>
              {tab.l}
              {on && <span aria-hidden className="absolute inset-x-3.5 -bottom-px h-[2px] bg-rot" />}
            </Link>
          )
        })}
      </div>

      <form className="rounded-[12px] border border-line bg-white p-4" method="get">
        {f.status && <input type="hidden" name="status" value={f.status} />}
        <div className="grid gap-3 md:grid-cols-[1fr_200px_180px_auto]">
          <label className="relative">
            <Search width={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input name="q" defaultValue={f.q} className="field !h-11 !pl-11 !text-[15.5px]" placeholder={t.list.search} />
          </label>
          <select name="marke" defaultValue={f.marke ?? ''} className="field !h-11 !text-[15.5px]">
            <option value="">{t.list.allBrands}</option>
            {brands.map((b) => <option key={b.marke} value={b.marke}>{b.marke} ({b.n})</option>)}
          </select>
          <select name="sort" defaultValue={f.sort ?? 'novo'} className="field !h-11 !text-[15.5px]">
            {Object.entries(t.list.sort).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <button className="btn btn-ink !h-11 !py-0 !text-[15px]">{t.list.filter}</button>
        </div>
        <details className="group mt-3" open={advanced}>
          <summary className="inline-flex cursor-pointer items-center gap-1.5 text-[15px] font-semibold text-ink/65 hover:text-ink">{t.list.advanced} <span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Fld label={t.list.fModel}><input name="modell" defaultValue={f.modell} className="field !h-11 !text-[15px]" /></Fld>
            <Fld label={t.list.fPrice}><Range a="preis_od" b="preis_do" f={f} from={t.list.fFrom} to={t.list.fTo} /></Fld>
            <Fld label={t.list.fYear}><Range a="god_od" b="god_do" f={f} from={t.list.fFrom} to={t.list.fTo} /></Fld>
            <Fld label={t.list.fKm}><Range a="km_od" b="km_do" f={f} from={t.list.fFrom} to={t.list.fTo} /></Fld>
            <Fld label={t.list.fLoc}><input name="lokacija" defaultValue={f.lokacija} className="field !h-11 !text-[15px]" placeholder={t.list.fLocPh} /></Fld>
            <Fld label={t.list.fDateFrom}><input type="date" name="datum_od" defaultValue={f.datum_od} className="field !h-11 !text-[15px]" /></Fld>
            <Fld label={t.list.fDateTo}><input type="date" name="datum_do" defaultValue={f.datum_do} className="field !h-11 !text-[15px]" /></Fld>
            <Fld label={t.list.fStatus}>
              <select name="status" defaultValue={f.status ?? ''} className="field !h-11 !text-[15px]">
                <option value="">{t.list.fOpen}</option>
                <option value="aktivni">{t.list.fActive}</option>
                {STATUSES.map((s) => <option key={s.v} value={s.v}>{s[lang]}</option>)}
                <option value="svi">{t.list.fAll}</option>
              </select>
            </Fld>
            <div className="flex items-end gap-2 lg:col-span-2">
              <button className="btn btn-ink !h-11 !py-0 !text-[15px]">{t.common.apply}</button>
              <Link href="/admin/zahtjevi" className="btn btn-ghost !h-11 !py-0 !text-[15px]">{t.common.reset}</Link>
            </div>
          </div>
        </details>
      </form>

      <div className="overflow-hidden rounded-[12px] border border-line bg-white">
        {rows.length === 0 ? (
          <p className="p-12 text-center text-[16px] text-muted">{t.list.none}</p>
        ) : (
          <table className="w-full text-[15px]">
            <thead className="hidden border-b border-line bg-paper/60 text-left text-[14px] text-muted xl:table-header-group">
              <tr>
                <th className="px-4 py-3 font-semibold">{t.list.cVehicle}</th>
                <th className="px-4 py-3 font-semibold">{t.list.cYear}</th>
                <th className="px-4 py-3 font-semibold">{t.list.cKm}</th>
                <th className="px-4 py-3 font-semibold">{t.list.cPrice}</th>
                <th className="px-4 py-3 font-semibold">{t.list.cOffer}</th>
                <th className="px-4 py-3 font-semibold">{t.list.cLoc}</th>
                <th className="px-4 py-3 font-semibold">{t.list.cStatus}</th>
                <th className="px-4 py-3 text-right font-semibold">{t.list.cReceived}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((a) => (
                <tr key={a.id} className={`group relative transition hover:bg-paper/60 ${!a.seen ? 'bg-rot/[.025]' : ''}`}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/zahtjevi/${a.id}`} className="flex items-center gap-3.5 after:absolute after:inset-0">
                      <span className="relative shrink-0">
                        <Thumb file={a.cover} className="h-14 w-20 rounded-[8px] md:h-16 md:w-24" />
                        {a.foto_count > 0 && (
                          <span className="tnum absolute bottom-1 right-1 flex items-center gap-0.5 rounded-[4px] bg-black/60 px-1 text-[11px] font-semibold text-white">
                            <Camera width={10} height={10} /> {a.foto_count}
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 font-semibold">
                          {!a.seen && <span className="size-2 shrink-0 rounded-full bg-rot" title={t.list.unseen} />}
                          <span className="truncate">{a.marke} {a.modell}</span>
                        </span>
                        <span className="tnum flex flex-wrap items-center gap-x-2 text-[14px] text-muted">
                          <span>{a.ref} · {a.name}</span>
                          {a.lang === 'bs' && <span className="rounded-[4px] border border-line px-1 text-[11.5px] font-semibold text-ink/60">BS</span>}
                          {a.dup_count > 0 && (
                            <span title={t.list.dupTitle} className="rounded-[4px] bg-amber-100 px-1.5 text-[12px] font-semibold text-amber-900">
                              {t.list.dup} · {a.dup_count}
                            </span>
                          )}
                        </span>
                        <span className="tnum mt-1 block text-[14px] text-muted xl:hidden">
                          {a.ez_jahr} · {num(a.km)} km · {eur(a.preis)}{a.angebot ? ` → ${eur(a.angebot)}` : ''} · {a.ort}
                        </span>
                        <span className="mt-2 block xl:hidden"><StatusBadge status={a.status} lang={lang} /></span>
                      </span>
                    </Link>
                  </td>
                  <td className="tnum hidden px-4 py-3 xl:table-cell">{a.ez_jahr}</td>
                  <td className="tnum hidden px-4 py-3 xl:table-cell">{num(a.km)}</td>
                  <td className="tnum hidden px-4 py-3 font-semibold xl:table-cell">{a.preis ? eur(a.preis) : <span className="font-normal text-muted">{t.list.askOffer}</span>}</td>
                  <td className="tnum hidden px-4 py-3 xl:table-cell">
                    {a.kaufpreis ? <span className="font-semibold text-emerald-700">{eur(a.kaufpreis)}</span> : a.angebot ? eur(a.angebot) : <span className="text-muted">–</span>}
                  </td>
                  <td className="hidden px-4 py-3 xl:table-cell"><span className="tnum">{a.plz}</span> {a.ort}</td>
                  <td className="hidden px-4 py-3 xl:table-cell"><StatusBadge status={a.status} lang={lang} /></td>
                  <td className="hidden whitespace-nowrap px-4 py-3 text-right text-[14px] text-muted xl:table-cell">{ago(a.created_at, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {pages > 1 && (
        <nav className="flex items-center justify-center gap-2">
          {page > 1 && <Link href={qs({ str: page - 1 })} className="btn btn-ghost !px-4 !py-2 !text-[15px]">← {t.common.prev}</Link>}
          <span className="tnum px-3 text-[14px] text-muted">{t.common.page} {page} / {pages}</span>
          {page < pages && <Link href={qs({ str: page + 1 })} className="btn btn-ghost !px-4 !py-2 !text-[15px]">{t.common.next} →</Link>}
        </nav>
      )}
    </div>
  )
}

function Fld({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[14px] font-semibold text-ink/70">{label}</span>
      {children}
    </label>
  )
}
function Range({ a, b, f, from, to }: { a: keyof Filters; b: keyof Filters; f: Filters; from: string; to: string }) {
  return (
    <span className="flex gap-1.5">
      <input name={a} defaultValue={f[a]} inputMode="numeric" placeholder={from} className="field !h-11 !text-[15px]" />
      <input name={b} defaultValue={f[b]} inputMode="numeric" placeholder={to} className="field !h-11 !text-[15px]" />
    </span>
  )
}
