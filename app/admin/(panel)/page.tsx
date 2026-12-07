import Link from 'next/link'
import { purgeOld } from '@/app/admin/actions'
import { ConfirmButton } from '@/components/admin/client'
import { PushHint } from '@/components/admin/push'
import { DOT, PageHead, Panel, StatusBadge, Thumb } from '@/components/admin/ui'
import { ArrowRight } from '@/components/Icons'
import { activityText } from '@/lib/activity'
import { dashboardStats } from '@/lib/anfragen'
import { db } from '@/lib/db'
import { ago, eur, num } from '@/lib/format'
import { fill } from '@/lib/i18n/admin'
import { getT } from '@/lib/i18n/admin-server'
import { STATUSES } from '@/lib/vehicle'

export async function generateMetadata() {
  const { t } = await getT()
  return { title: t.dash.title }
}

function days30() {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date(Date.now() - (29 - i) * 86400000)
    return d.toISOString().slice(0, 10)
  })
}

export default async function Dashboard() {
  const { t, lang } = await getT()
  const s = dashboardStats()
  const days = days30()
  const visits = new Map(s.visitsByDay.map((d) => [d.day, d.n]))
  const leads = new Map(s.leadsByDay.map((d) => [d.day, d.n]))
  const maxV = Math.max(1, ...days.map((d) => visits.get(d) ?? 0))
  const totalVisits = days.reduce((a, d) => a + (visits.get(d) ?? 0), 0)
  const totalLeads30 = days.reduce((a, d) => a + (leads.get(d) ?? 0), 0)
  const conv = totalVisits ? ((totalLeads30 / totalVisits) * 100).toFixed(1) : '0'
  const old = (db.prepare("SELECT COUNT(*) AS c FROM anfragen WHERE status != 'kupljeno' AND updated_at < datetime('now','-12 months')").get() as { c: number }).c
  const statusTotal = Math.max(1, s.byStatus.reduce((a, b) => a + b.n, 0))

  const today = new Date().toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Vienna' })
  const kpis = [
    { l: t.dash.kTotal, v: s.total, sub: fill(t.dash.kTotalSub, { n: s.week }), href: '/admin/zahtjevi?status=svi' },
    { l: t.dash.kUnseen, v: s.unseen, sub: fill(t.dash.kUnseenSub, { n: s.novo }), href: '/admin/zahtjevi?status=novo', hot: s.unseen > 0 },
    { l: t.dash.kOverdue, v: s.overdue, sub: t.dash.kOverdueSub, href: '/admin/zahtjevi?status=novo&sort=staro', hot: s.overdue > 0 },
    { l: t.dash.kActive, v: s.active, sub: t.dash.kActiveSub, href: '/admin/zahtjevi?status=aktivni' },
    { l: t.dash.kBought, v: s.bought, sub: s.boughtSum ? fill(t.dash.kBoughtSub, { sum: eur(s.boughtSum) }) : t.dash.kBoughtSubNone, href: '/admin/zahtjevi?status=kupljeno' },
  ]

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <PageHead
        title={t.dash.title}
        sub={
          <>
            <span className="capitalize">{today}</span>
            {s.unseen > 0 && (
              <>
                {' · '}
                <Link href="/admin/zahtjevi?status=novo" className="font-semibold text-rot hover:underline">
                  {s.unseen} {s.unseen === 1 ? t.dash.waiting1 : t.dash.waitingN}
                </Link>
              </>
            )}
          </>
        }
      >
        <Link href="/admin/zahtjevi" className="btn btn-ink !px-5 !py-2.5 !text-[15px]">{t.dash.allRequests} <ArrowRight width={16} /></Link>
      </PageHead>

      <PushHint text={t.dash.pushHint} cta={t.dash.pushCta} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5 [&>*:last-child]:col-span-2 md:[&>*:last-child]:col-span-1">
        {kpis.map((k) => (
          <Link key={k.l} href={k.href} className={`group relative rounded-[12px] border bg-white p-5 transition-colors ${k.hot ? 'border-rot' : 'border-line hover:border-ink/40'}`}>
            <p className="flex items-center gap-2 text-[15px] font-semibold text-ink/70">
              {k.hot && <span className="size-2 shrink-0 rounded-full bg-rot" />}
              {k.l}
            </p>
            <p className={`display tnum mt-3 text-[44px] leading-none ${k.hot ? 'text-rot' : ''}`}>{k.v}</p>
            <p className="mt-2 text-[14px] text-muted">{k.sub}</p>
          </Link>
        ))}
      </div>

      {/* Na mobitelu prvo najnoviji zahtjevi, pa tek onda grafikon i statusi. */}
      <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel
          title={t.dash.chart}
          action={<span className="tnum hidden text-[14px] text-muted sm:inline">{num(totalVisits)} {t.dash.visits} · {totalLeads30} {t.dash.leads} · {conv}% {t.dash.conversion}</span>}
        >
          <div className="p-5">
            <div className="flex h-44 items-end gap-[3px]">
              {days.map((d) => {
                const v = visits.get(d) ?? 0
                const l = leads.get(d) ?? 0
                return (
                  <div key={d} className="group relative flex h-full flex-1 flex-col justify-end" title={`${d}: ${v} ${t.dash.visits}, ${l} ${t.dash.leads}`}>
                    <div className="w-full rounded-t-[2px] bg-ink/75 transition group-hover:bg-ink" style={{ height: `${(v / maxV) * 100}%`, minHeight: v ? 2 : 0 }} />
                    {l > 0 && <span className="absolute left-1/2 grid size-4 -translate-x-1/2 place-items-center rounded-full bg-rot text-[9px] font-bold text-white" style={{ bottom: `calc(${(v / maxV) * 100}% + 4px)` }}>{l}</span>}
                  </div>
                )
              })}
            </div>
            <div className="mt-3 flex justify-between text-[13px] text-muted">
              <span>{days[0].slice(8, 10)}.{days[0].slice(5, 7)}.</span>
              <span className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-[2px] bg-ink/75" /> {t.dash.legendVisits}</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-rot" /> {t.dash.legendLeads}</span>
              </span>
              <span>{t.common.today}</span>
            </div>
          </div>
        </Panel>

        <Panel title={t.dash.statuses}>
          <div className="p-5">
            <div className="flex h-2.5 gap-px overflow-hidden rounded-[3px] bg-paper-2">
              {STATUSES.map((st) => {
                const n = s.byStatus.find((b) => b.status === st.v)?.n ?? 0
                return n ? <span key={st.v} className={DOT[st.tone]} style={{ width: `${(n / statusTotal) * 100}%` }} /> : null
              })}
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {STATUSES.map((st) => (
                <li key={st.v}>
                  <Link href={`/admin/zahtjevi?status=${st.v}`} className="flex items-center justify-between gap-2 text-[15px] hover:underline">
                    <span className="flex min-w-0 items-center gap-2"><span className={`size-2 shrink-0 rounded-full ${DOT[st.tone]}`} /><span className="truncate">{st[lang]}</span></span>
                    <span className="tnum font-semibold">{s.byStatus.find((b) => b.status === st.v)?.n ?? 0}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-[15px] font-semibold">{t.dash.deals}</p>
              {s.deals.n > 0 && s.deals.avg != null ? (
                <>
                  <p className="display tnum mt-2 text-[34px] leading-none">{(s.deals.avg * 100).toFixed(1)} %</p>
                  <p className="mt-1.5 text-[14px] text-muted">{t.dash.dealsAvg} · {fill(t.dash.dealsCount, { n: s.deals.n })}</p>
                </>
              ) : (
                <p className="mt-1.5 text-[14px] text-muted">{t.dash.dealsNone}</p>
              )}
            </div>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 max-xl:-order-1 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel title={t.dash.recent} action={<Link href="/admin/zahtjevi" className="inline-flex items-center gap-1.5 text-[14px] font-semibold hover:text-rot">{t.common.all} <ArrowRight width={15} /></Link>}>
          {s.recent.length === 0 ? (
            <p className="p-8 text-center text-[15px] text-muted">{t.dash.empty}</p>
          ) : (
            <ul className="divide-y divide-line">
              {s.recent.map((a) => (
                <li key={a.id}>
                  <Link href={`/admin/zahtjevi/${a.id}`} className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-paper/60">
                    <Thumb file={a.cover} className="h-14 w-20 shrink-0 rounded-[8px]" />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 truncate font-semibold">
                        {!a.seen && <span className="size-2 shrink-0 rounded-full bg-rot" />}
                        {a.marke} {a.modell} <span className="font-normal text-muted">· {a.ez_jahr}</span>
                      </p>
                      <p className="tnum truncate text-[14px] text-muted">{num(a.km)} km · {a.plz} {a.ort} · {ago(a.created_at, lang)}</p>
                    </div>
                    <span className="tnum hidden font-bold sm:block">{eur(a.preis)}</span>
                    <span className="hidden md:block"><StatusBadge status={a.status} lang={lang} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title={t.dash.activity}>
          <ul className="max-h-[420px] divide-y divide-line overflow-y-auto">
            {s.activity.length === 0 && <li className="p-5 text-[15px] text-muted">{t.dash.noActivity}</li>}
            {s.activity.map((k) => {
              const x = activityText(String(k.type), k.detail as string | null, t)
              return (
                <li key={String(k.id)} className="px-5 py-3 text-[14.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold">{x.label}</span>
                    <span className="shrink-0 text-[13px] text-muted">{ago(String(k.created_at), lang)}</span>
                  </div>
                  <p className="mt-0.5 truncate text-muted">
                    {k.ref ? <Link href={`/admin/zahtjevi/${k.anfrage_id}`} className="font-medium text-ink hover:underline">{k.ref} {k.marke} {k.modell}</Link> : null}
                    {x.text ? `${k.ref ? ' · ' : ''}${x.text}` : ''}
                    {k.author ? ` · ${k.author}` : ''}
                  </p>
                </li>
              )
            })}
          </ul>
        </Panel>
      </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <MiniTable title={t.dash.topPages} rows={s.topPages.map((p) => [p.path, p.n])} empty={t.dash.noVisits} />
        <MiniTable title={t.dash.sources} rows={s.topSources.map((p) => [p.host, p.n])} empty={t.dash.noSources} />
        <MiniTable title={t.dash.leadSources} rows={s.leadSources.map((p) => [p.quelle ?? `(${t.common.direct})`, p.n])} empty={t.dash.noLeads} />
      </div>

      {old > 0 && (
        <Panel>
          <form action={purgeOld} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <p className="text-[15px]">{fill(t.dash.purge, { n: old })}</p>
            <ConfirmButton message={fill(t.dash.purgeConfirm, { n: old })} className="btn btn-rot !px-5 !py-2.5 !text-[15px]">
              {t.dash.purgeBtn}
            </ConfirmButton>
          </form>
        </Panel>
      )}
    </div>
  )
}

function MiniTable({ title, rows, empty }: { title: string; rows: [string, number][]; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => r[1]))
  return (
    <Panel title={title}>
      {rows.length === 0 ? (
        <p className="p-5 text-[15px] text-muted">{empty}</p>
      ) : (
        <ul className="space-y-1 p-3">
          {rows.map(([k, n]) => (
            <li key={k} className="relative overflow-hidden rounded-[6px] px-3 py-2 text-[14.5px]">
              <span className="absolute inset-y-0 left-0 rounded-[6px] bg-paper" style={{ width: `${(n / max) * 100}%` }} />
              <span className="relative flex justify-between gap-3">
                <span className="truncate">{k}</span>
                <span className="tnum font-semibold">{n}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}
