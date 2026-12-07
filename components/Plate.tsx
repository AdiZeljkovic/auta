import type { Lang } from '@/lib/i18n/lang'
import { SITE } from '@/lib/site'

const LABEL = { de: 'Kennzeichen', bs: 'Registarska tablica' } as const

/** Austrijska registarska tablica: EU traka + crveno-bijelo-crveni rub. */
export function Plate({
  text = SITE.plate,
  size = 'md',
  className = '',
  lang = 'de',
}: {
  text?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  /** Jezik aria-oznake (opcionalno, jer se koristi i u klijentskim komponentama i adminu). */
  lang?: Lang
}) {
  const s = {
    sm: { h: 26, font: 15, eu: 15, pad: 8 },
    md: { h: 34, font: 20, eu: 19, pad: 10 },
    lg: { h: 56, font: 34, eu: 30, pad: 16 },
    xl: { h: 84, font: 54, eu: 44, pad: 22 },
  }[size]
  return (
    <span
      className={`inline-flex shrink-0 select-none items-stretch overflow-hidden rounded-[5px] bg-white text-ink ring-[1.5px] ring-ink ${className}`}
      style={{ height: s.h }}
      aria-label={`${LABEL[lang]} ${text}`}
    >
      <span className="flex flex-col items-center justify-center bg-eu text-white" style={{ width: s.eu }}>
        <Stars size={s.eu * 0.62} />
        <span className="font-bold leading-none" style={{ fontSize: s.eu * 0.42, marginTop: s.eu * 0.06 }}>
          A
        </span>
      </span>
      <span className="relative flex items-center" style={{ paddingInline: s.pad }}>
        <span className="absolute inset-x-0 top-0 bg-rot" style={{ height: Math.max(2, s.h * 0.11) }} />
        <span className="absolute inset-x-0 bottom-0 bg-rot" style={{ height: Math.max(2, s.h * 0.11) }} />
        <span className="narrow font-bold uppercase leading-none tracking-[0.03em]" style={{ fontSize: s.font, paddingTop: s.h * 0.04 }}>
          {text}
        </span>
      </span>
    </span>
  )
}

function Stars({ size }: { size: number }) {
  const pts = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    return [50 + Math.cos(a) * 34, 50 + Math.sin(a) * 34]
  })
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill="#ffd400" />
      ))}
    </svg>
  )
}

export function Logo({ className = '', lang }: { className?: string; lang?: Lang }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Plate size="sm" lang={lang} />
      <span className="display hidden text-[22px] sm:inline">{SITE.name}</span>
    </span>
  )
}
