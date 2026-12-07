import Image from 'next/image'
import Link from 'next/link'
import type { Lang } from '@/lib/i18n/lang'
import { localHref, photoIn } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import type { Photo } from '@/lib/photos'

type Crumb = { href: string; label: string }

const T = {
  de: { crumbs: 'Brotkrümel' },
  bs: { crumbs: 'Putanja stranice' },
} as const

/** `crumbs` imaju putanje bez jezičkog prefiksa; početna stavka se dodaje automatski. */
function Crumbs({ lang, crumbs, dark }: { lang: Lang; crumbs: Crumb[]; dark: boolean }) {
  return (
    <nav aria-label={T[lang].crumbs} className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] ${dark ? 'text-white/70' : 'text-muted'}`}>
      <Link href={localHref(lang, '/')} className={dark ? 'hover:text-white' : 'hover:text-ink'}>{ui(lang).crumbHome}</Link>
      {crumbs.map((c, i) => (
        <span key={c.href} className="flex items-center gap-2">
          <span aria-hidden className={dark ? 'text-white/35' : 'text-ink/30'}>/</span>
          {i === crumbs.length - 1 ? (
            <span aria-current="page" className={dark ? 'text-white' : 'text-ink'}>{c.label}</span>
          ) : (
            <Link href={localHref(lang, c.href)} className={dark ? 'hover:text-white' : 'hover:text-ink'}>{c.label}</Link>
          )}
        </span>
      ))}
    </nav>
  )
}

/**
 * Zaglavlje podstranice u stilu naslovnice: fotografija preko cijele širine,
 * header iznad nje je proziran (vidi data-hero-dark u Header.tsx).
 * Bez fotografije: tamna ploha. Varijanta `plain` je svijetla (pravne stranice, forma).
 */
export function PageHero({
  lang,
  title,
  lead,
  crumbs,
  children,
  photo: photoProp,
  position = '50% 50%',
  plain = false,
  size = 'md',
}: {
  lang: Lang
  title: React.ReactNode
  lead?: React.ReactNode
  crumbs?: Crumb[]
  children?: React.ReactNode
  photo?: Photo
  /** object-position za fotografiju, npr. '50% 30%' */
  position?: string
  plain?: boolean
  size?: 'sm' | 'md'
}) {
  const photo = photoProp && photoIn(photoProp, lang)
  if (plain) {
    return (
      <section className="border-b border-line">
        <div className="wrap max-w-[1240px] pb-10 pt-8 md:pb-14 md:pt-12">
          {crumbs && <Crumbs lang={lang} crumbs={crumbs} dark={false} />}
          <h1 className="display mt-6 max-w-[18ch] text-[42px] sm:text-[54px] lg:text-[64px]">{title}</h1>
          {lead && <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink/75 md:text-[19px]">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </section>
    )
  }

  return (
    <section data-hero-dark className="relative -mt-[68px]">
      <div
        className={`relative isolate flex overflow-hidden bg-[#1b2433] text-white ${
          size === 'sm' ? 'min-h-[440px] md:min-h-[480px]' : 'min-h-[560px] md:min-h-[600px] lg:min-h-[min(78svh,720px)]'
        }`}
      >
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
            style={{ objectPosition: position }}
          />
        )}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(9,13,22,.6)_0%,rgba(9,13,22,.15)_32%,rgba(9,13,22,.3)_60%,rgba(9,13,22,.82)_100%)]" />
        <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(9,13,22,.6)_0%,rgba(9,13,22,0)_62%)] lg:block" />

        <div className="wrap flex w-full flex-col justify-end pb-10 pt-[124px] md:pb-14 lg:pb-16">
          {crumbs && <Crumbs lang={lang} crumbs={crumbs} dark />}
          <h1 className="display mt-5 max-w-[15ch] text-[44px] leading-[1] sm:text-[60px] lg:text-[80px]">{title}</h1>
          {lead && <p className="mt-5 max-w-[36rem] text-[18px] leading-relaxed text-white/85 md:text-[20px]">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {photo?.place && (
          <p className="absolute bottom-3 right-5 hidden text-[12px] text-white/55 md:block">{photo.place}</p>
        )}
      </div>
    </section>
  )
}
