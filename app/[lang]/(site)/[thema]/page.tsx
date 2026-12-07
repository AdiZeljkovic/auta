import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Faq, faqJsonLd } from '@/components/Faq'
import { ArrowRight } from '@/components/Icons'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import {
  ContactBand,
  DamageSection,
  FaqSection,
  HeroActions,
  PrivacyNote,
  Process,
  SourceList,
  TrustRow,
  topicHero,
} from '@/components/Sections'
import { TOPICS, getTopic } from '@/lib/content'
import { articlesIn, topicIn } from '@/lib/i18n/content'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { SITE } from '@/lib/site'

export const dynamicParams = false
export function generateStaticParams() {
  return TOPICS.map((t) => ({ thema: t.slug }))
}

type Props = { params: Promise<{ lang: string; thema: string }> }

const T = {
  de: {
    heroCta: 'Fahrzeug anbieten',
    asideTitle: 'Im aktuellen Zustand anbieten',
    asideText: 'Eckdaten, Fotos und Kontakt. Wir melden uns persönlich mit einem Angebot.',
    faqTitle: (h1: string) => `Fragen zum Thema ${h1.replace(/ verkaufen$/, '')}`,
    alsoBuy: 'Wir kaufen auch',
    sourcesNote: '',
  },
  bs: {
    heroCta: 'Ponudite vozilo',
    asideTitle: 'Ponudite auto u trenutnom stanju',
    asideText: 'Osnovni podaci, fotografije i kontakt. Javljamo Vam se lično s ponudom.',
    faqTitle: (h1: string) => (/^Prodaja /.test(h1) ? `Pitanja o prodaji ${h1.replace(/^Prodaja /, '')}` : `Pitanja na temu: ${h1}`),
    alsoBuy: 'Otkupljujemo i druga vozila',
    sourcesNote: 'Izvori su na njemačkom jeziku.',
  },
} satisfies Record<Lang, unknown>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l, thema } = await params
  const lang = l as Lang
  const base = getTopic(thema)
  if (!base) return {}
  const t = topicIn(base, lang)
  const path = `/${t.slug}`
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: alternates(lang, path),
    openGraph: {
      type: 'website',
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      url: href(lang, path),
      title: t.title,
      description: t.description,
    },
  }
}

export default async function TopicPage({ params }: Props) {
  const { lang: l, thema } = await params
  const lang = l as Lang
  const base = getTopic(thema)
  if (!base) notFound()
  const t = topicIn(base, lang)
  const tx = T[lang]
  const u = ui(lang)
  const cta = `/auto-verkaufen${t.damage ? `?schaden=${t.damage}` : ''}`
  const hero = topicHero(t.slug, lang)
  const crumbs = [{ href: `/${t.slug}`, label: t.h1 }]

  return (
    <>
      <PageHero lang={lang} crumbs={crumbs} title={t.h1} lead={t.lead} photo={hero.photo} position={hero.position}>
        <HeroActions lang={lang} href={cta} label={tx.heroCta} />
        <div className="mt-7 hidden md:block">
          <TrustRow lang={lang} dark />
        </div>
      </PageHero>

      <section className="wrap py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:gap-24">
          <article className="max-w-[68ch]">
            {t.sections.map((s, i) => (
              <div key={s.h} className={`reveal ${i > 0 ? 'mt-14 border-t border-line pt-12' : ''}`}>
                <h2 className="display text-[30px] md:text-[36px]">{s.h}</h2>
                <p className="mt-4 text-[18px] leading-relaxed text-ink/80">{s.p}</p>
              </div>
            ))}
            {t.sources && (
              <div className="mt-14">
                <SourceList lang={lang} sources={t.sources} />
                {tx.sourcesNote && <p className="mt-2 text-[14px] text-muted">{tx.sourcesNote}</p>}
              </div>
            )}
          </article>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[12px] bg-ink p-7 text-white">
              <p className="display text-[26px]">{tx.asideTitle}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-white/75">{tx.asideText}</p>
              <Link href={href(lang, cta)} className="btn btn-rot mt-6 w-full">
                {u.cta} <ArrowRight width={18} />
              </Link>
            </div>
            <div className="mt-6 px-1">
              <PrivacyNote lang={lang} />
            </div>
            <div className="mt-8 border-t border-line px-1 pt-6">
              <p className="text-[15px] font-semibold">{u.nav['/ratgeber']}</p>
              <ul className="mt-3 grid gap-2.5 text-[16px]">
                {articlesIn(lang).map((a) => (
                  <li key={a.slug}>
                    <Link href={href(lang, `/ratgeber/${a.slug}`)} className="group inline-flex items-start gap-2 hover:text-rot">
                      <ArrowRight width={16} className="mt-1 shrink-0 text-ink/30 group-hover:text-rot" />
                      {a.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <div className="bg-paper">
        <Process lang={lang} />
      </div>

      <FaqSection lang={lang} title={tx.faqTitle(t.h1)} border={false}>
        <Faq lang={lang} items={t.faq} />
      </FaqSection>

      <div className="border-t border-line">
        <DamageSection lang={lang} exclude={t.slug} title={tx.alsoBuy} />
      </div>
      <ContactBand lang={lang} />
      <JsonLd data={faqJsonLd(t.faq)} />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ ...c, href: href(lang, c.href) })))} />
    </>
  )
}
