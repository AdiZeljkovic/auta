import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ContactBand, PrivacyNote, SourceList } from '@/components/Sections'
import { articleIn, articlesIn, formatDateIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { photoIn } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { ARTICLES, getArticle } from '@/lib/ratgeber'
import { SITE, absoluteUrl } from '@/lib/site'

export const dynamicParams = false
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ artikel: a.slug }))
}

type Props = { params: Promise<{ lang: string; artikel: string }> }

const T = {
  de: {
    updated: (d: string) => `Aktualisiert am ${d}`,
    toc: 'Inhalt',
    asideTitle: 'Auto verkaufen, ohne Inserat',
    asideText: (rt: string) => `Daten und Fotos senden, wir melden uns ${rt} mit einem Angebot.`,
    more: 'Weiterlesen',
    sourcesNote: '',
    inLanguage: 'de-AT',
  },
  bs: {
    updated: (d: string) => `Ažurirano: ${d}`,
    toc: 'Sadržaj',
    asideTitle: 'Prodajte auto, bez oglasa',
    asideText: (rt: string) => `Pošaljite podatke i fotografije, a mi Vam se javljamo ${rt} s ponudom.`,
    more: 'Pročitajte još',
    sourcesNote: 'Izvori su na njemačkom jeziku.',
    inLanguage: 'bs',
  },
} satisfies Record<Lang, unknown>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: lg, artikel } = await params
  const lang = lg as Lang
  const base = getArticle(artikel)
  if (!base) return {}
  const a = articleIn(base, lang)
  const path = `/ratgeber/${a.slug}`
  return {
    title: { absolute: a.title },
    description: a.description,
    alternates: alternates(lang, path),
    openGraph: {
      type: 'article',
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      url: href(lang, path),
      title: a.title,
      description: a.description,
      images: [{ url: a.photo.src, width: a.photo.w, height: a.photo.h }],
    },
  }
}

const anchor = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/đ/g, 'dj')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export default async function ArtikelPage({ params }: Props) {
  const { lang: lg, artikel } = await params
  const lang = lg as Lang
  const base = getArticle(artikel)
  if (!base) notFound()
  const a = articleIn(base, lang)
  const tx = T[lang]
  const u = ui(lang)
  const crumbs = [
    { href: '/ratgeber', label: u.nav['/ratgeber'] },
    { href: `/ratgeber/${a.slug}`, label: a.h1 },
  ]
  const others = articlesIn(lang).filter((x) => x.slug !== a.slug)
  const updated = formatDateIn(a.updated, lang)

  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={a.h1} lead={a.lead} photo={photoIn(a.photo, lang)} position={a.position}>
        <p className="text-[14px] text-white/65">{tx.updated(updated)}</p>
      </PageHero>

      <section className="wrap py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[240px_minmax(0,1fr)_300px] lg:gap-14 xl:gap-20">
          <nav aria-label={tx.toc} className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <p className="text-[14px] font-semibold text-muted">{tx.toc}</p>
            <ol className="mt-3 grid gap-2 border-l border-line text-[15px]">
              {a.blocks.map((b) => (
                <li key={b.h}>
                  <a href={`#${anchor(b.h)}`} className="-ml-px block border-l border-transparent pl-4 text-ink/65 hover:border-ink hover:text-ink">
                    {b.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-[66ch]">
            {a.blocks.map((b, i) => (
              <div key={b.h} id={anchor(b.h)} className={`scroll-mt-24 ${i > 0 ? 'mt-12' : ''}`}>
                <h2 className="display text-[28px] md:text-[32px]">{b.h}</h2>
                {b.list && (
                  <ul className={`mt-5 ${b.check ? 'divide-y divide-line border-y border-line' : 'list-disc pl-5'}`}>
                    {b.list.map((li) => (
                      <li key={li} className={b.check ? 'flex items-start gap-3.5 py-3.5 text-[17.5px]' : 'py-1 text-[18px] text-ink/80'}>
                        {b.check && (
                          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-[6px] border border-ink/20">
                            <Check width={15} height={15} className="text-rot" />
                          </span>
                        )}
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
                {b.p?.map((p) => (
                  <p key={p} className="mt-4 text-[18px] leading-relaxed text-ink/80">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <div className="mt-16">
              <SourceList lang={lang} sources={a.sources} updated={updated} />
              {tx.sourcesNote && <p className="mt-2 text-[14px] text-muted">{tx.sourcesNote}</p>}
            </div>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[12px] bg-ink p-7 text-white">
              <p className="display text-[26px]">{tx.asideTitle}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-white/75">{tx.asideText(u.site.responseTime)}</p>
              <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot mt-6 w-full">
                {u.cta} <ArrowRight width={18} />
              </Link>
            </div>
            <div className="mt-6 px-1">
              <PrivacyNote lang={lang} />
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="wrap py-16 md:py-24">
          <h2 className="h2">{tx.more}</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={href(lang, `/ratgeber/${o.slug}`)}
                  className="group grid grid-cols-[120px_1fr] items-center gap-5 sm:grid-cols-[180px_1fr]"
                >
                  <span className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-paper-2">
                    <Image src={o.photo.src} alt="" fill sizes="180px" className="object-cover" style={{ objectPosition: o.position }} />
                  </span>
                  <span>
                    <span className="display block text-[24px] group-hover:text-rot">{o.h1}</span>
                    <span className="mt-1 block text-[15.5px] text-ink/65">{o.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand lang={lang} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.h1,
          description: a.description,
          image: absoluteUrl(a.photo.src),
          dateModified: a.updated,
          datePublished: a.updated,
          inLanguage: tx.inLanguage,
          mainEntityOfPage: absoluteUrl(href(lang, `/ratgeber/${a.slug}`)),
          author: { '@type': 'Organization', name: SITE.name, url: absoluteUrl(href(lang, '/')) },
          publisher: { '@id': absoluteUrl('/#business') },
        }}
      />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ ...c, href: href(lang, c.href) })))} />
    </>
  )
}
