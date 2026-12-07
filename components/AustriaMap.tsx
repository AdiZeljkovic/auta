'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { CITY_POINTS, MAP_VIEWBOX, STATE_PATHS } from '@/lib/austria-map'
import { href, type Lang } from '@/lib/i18n/lang'
import { useLang } from '@/lib/i18n/use-lang'
import { CITIES, STATES, type Location } from '@/lib/locations'
import { LOCATIONS_BS } from '@/lib/locations.bs'

const T = {
  de: { map: 'Karte von Österreich mit Bundesländern', title: (l: Location) => `Autoankauf ${l.name}` },
  bs: { map: 'Karta Austrije sa saveznim pokrajinama', title: (l: Location) => `Otkup auta ${LOCATIONS_BS[l.slug]?.inName ?? l.inName}` },
} as const

/** Naziv u jeziku, bez dodatka „(Land)“ / „(pokrajina)“ (bez uvoza cijelog sadržaja u klijentski bundle). */
const nameIn = (l: Location, lang: Lang) =>
  ((lang === 'bs' ? LOCATIONS_BS[l.slug]?.name : undefined) ?? l.name).replace(/ \((Land|pokrajina)\)$/, '')

/** Interaktivna karta Austrije – pokrajine su linkovi na lokalne stranice. */
/** Glavni gradovi pokrajina s pozicijom natpisa: [dx, dy, poravnanje] */
const LABELS: Record<string, [number, number, 'start' | 'middle' | 'end']> = {
  wien: [0, -14, 'middle'],
  'st-poelten': [0, -14, 'middle'],
  linz: [0, -14, 'middle'],
  salzburg: [-12, 5, 'end'],
  innsbruck: [0, 26, 'middle'],
  bregenz: [12, -2, 'start'],
  graz: [12, 5, 'start'],
  klagenfurt: [0, 26, 'middle'],
  eisenstadt: [6, 24, 'middle'],
}

export function AustriaMap({ highlight, dark = false, interactive = true, labels = false }: { highlight?: string; dark?: boolean; interactive?: boolean; labels?: boolean }) {
  const [hover, setHover] = useState<string | null>(null)
  const router = useRouter()
  const lang = useLang()
  const t = T[lang]
  const active = hover ?? highlight ?? null
  const activeState = STATES.find((s) => s.slug === active)
  const highlightCity = CITIES.find((c) => c.slug === highlight)
  const fillState = highlightCity ? highlightCity.state : active

  const base = dark ? 'fill-white/[.06] stroke-white/25' : 'fill-[#dedfdb] stroke-white'
  const on = 'fill-rot stroke-white'

  return (
    <div className="relative">
      <svg viewBox={MAP_VIEWBOX} className="h-auto w-full overflow-visible" role="img" aria-label={t.map}>
        <g>
          {STATES.map((s) => {
            const d = STATE_PATHS[s.slug]
            if (!d) return null
            const isOn = fillState === s.slug
            return (
              <path
                key={s.slug}
                d={d}
                className={`${isOn ? on : base} transition-colors duration-300 ${interactive ? 'cursor-pointer' : ''} ${
                  interactive && !isOn ? (dark ? 'hover:fill-white/15' : 'hover:fill-[#c9cbc6]') : ''
                }`}
                strokeWidth={2.2}
                strokeLinejoin="round"
                onMouseEnter={interactive ? () => setHover(s.slug) : undefined}
                onMouseLeave={interactive ? () => setHover(null) : undefined}
                onClick={interactive ? () => router.push(href(lang, `/autoankauf/${s.slug}`)) : undefined}
              >
                <title>{t.title(s)}</title>
              </path>
            )
          })}
        </g>
        {CITIES.map((c) => {
          const pt = CITY_POINTS[c.slug]
          if (!pt) return null
          const hl = c.slug === highlight
          return (
            <g key={c.slug} transform={`translate(${pt[0]} ${pt[1]})`} className="pointer-events-none">
              <circle r={hl ? 7 : 4.2} className={hl ? 'fill-rot stroke-white' : dark ? 'fill-white' : 'fill-ink'} strokeWidth={hl ? 2.5 : 0} />
            </g>
          )
        })}
        {labels &&
          Object.entries(LABELS).map(([slug, [dx, dy, anchor]]) => {
            const pt = CITY_POINTS[slug]
            const c = CITIES.find((x) => x.slug === slug) ?? STATES.find((x) => x.slug === slug)
            if (!pt || !c) return null
            return (
              <text
                key={slug}
                x={pt[0] + dx}
                y={pt[1] + dy}
                textAnchor={anchor}
                className={`pointer-events-none select-none text-[17px] font-semibold max-sm:hidden ${dark ? 'fill-white' : 'fill-ink'}`}
                style={{ paintOrder: 'stroke', stroke: dark ? '#121417' : '#fff', strokeWidth: 4, strokeLinejoin: 'round' }}
              >
                {nameIn(c, lang)}
              </text>
            )
          })}
        {/* Beč kao glavni grad – uvijek vidljiv */}
        {CITY_POINTS.wien && (
          <g transform={`translate(${CITY_POINTS.wien[0]} ${CITY_POINTS.wien[1]})`} className="pointer-events-none">
            <circle r="5.5" className={dark ? 'fill-white' : 'fill-ink'} />
          </g>
        )}
      </svg>
      {interactive && (
        <div
          className={`pointer-events-none absolute left-0 top-0 rounded-[6px] px-3 py-1.5 text-[14px] font-semibold transition-opacity duration-150 ${
            dark ? 'bg-white text-ink' : 'bg-ink text-white'
          } ${activeState ? 'opacity-100' : 'opacity-0'}`}
        >
          {activeState ? nameIn(activeState, lang) : '·'}
        </div>
      )}
    </div>
  )
}

export function RegionChips({ dark = false }: { dark?: boolean }) {
  const lang = useLang()
  return (
    <div className="flex flex-wrap gap-2">
      {CITIES.map((c) => (
        <Link
          key={c.slug}
          href={href(lang, `/autoankauf/${c.slug}`)}
          className={`rounded-[8px] border px-3 py-1.5 text-[15px] transition ${
            dark ? 'border-white/15 text-white/75 hover:border-white hover:text-white' : 'border-ink/12 bg-white text-ink/75 hover:border-ink hover:text-ink'
          }`}
        >
          {nameIn(c, lang)}
        </Link>
      ))}
    </div>
  )
}
