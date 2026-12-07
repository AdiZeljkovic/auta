import { STATUSES } from '@/lib/vehicle'

const TONES: Record<string, string> = {
  red: 'bg-rot/[.08] text-rot',
  amber: 'bg-amber-100/80 text-amber-900',
  blue: 'bg-blue-100/80 text-blue-900',
  violet: 'bg-violet-100/80 text-violet-900',
  sky: 'bg-sky-100/80 text-sky-900',
  green: 'bg-emerald-100/80 text-emerald-900',
  gray: 'bg-zinc-100 text-zinc-600',
  slate: 'bg-slate-200/60 text-slate-600',
}
export const DOT: Record<string, string> = {
  red: 'bg-rot', amber: 'bg-amber-500', blue: 'bg-blue-500', violet: 'bg-violet-500',
  sky: 'bg-sky-500', green: 'bg-emerald-500', gray: 'bg-zinc-400', slate: 'bg-slate-400',
}

export function StatusBadge({ status, lang = 'bs', className = '' }: { status: string; lang?: 'bs' | 'de'; className?: string }) {
  const s = STATUSES.find((x) => x.v === status)
  const tone = s?.tone ?? 'gray'
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2 py-1 text-[13px] font-semibold ${TONES[tone]} ${className}`}>
      <span className={`size-1.5 rounded-full ${DOT[tone]}`} />
      {s?.[lang] ?? status}
    </span>
  )
}

/** Zaglavlje admin stranice: naslov lijevo, akcije desno. */
export function PageHead({ title, sub, children }: { title: React.ReactNode; sub?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-line pb-6">
      <div className="min-w-0">
        <h1 className="display text-[34px] md:text-[44px]">{title}</h1>
        {sub && <p className="mt-1.5 text-[16px] text-ink/65">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

export function Panel({ title, action, children, className = '' }: { title?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`overflow-hidden rounded-[12px] border border-line bg-white ${className}`}>
      {title && (
        <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
          <h2 className="text-[16px] font-semibold">{title}</h2>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

export function Thumb({ file, className = '' }: { file: string | null; className?: string }) {
  if (!file)
    return (
      <span className={`grid place-items-center bg-paper-2 text-ink/25 ${className}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 15v-3l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 7l2 5v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><circle cx="7.5" cy="16.5" r="2" /><circle cx="16.5" cy="16.5" r="2" /></svg>
      </span>
    )
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/api/admin/foto/${file}?v=t`} alt="" loading="lazy" className={`object-cover ${className}`} />
}

/** Mala oznaka iznad bloka (bez velikih slova). */
export function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[14px] font-semibold text-muted">{children}</p>
}
