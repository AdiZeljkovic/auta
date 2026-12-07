import type { Metadata } from 'next'
import { Suspense } from 'react'
import { OfferForm } from '@/components/OfferForm'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { SITE } from '@/lib/site'

const T = {
  de: {
    title: 'Jetzt Auto anbieten – kostenlos & unverbindlich',
    description: 'Fahrzeugdaten und bis zu 15 Fotos online senden. Kein öffentliches Inserat – nur wir sehen Ihre Angaben. Persönliches Angebot in ganz Österreich.',
    h1: 'Auto anbieten',
    lead: `Kostenlos und unverbindlich. Wir melden uns ${ui('de').site.responseTime} persönlich bei Ihnen.`,
  },
  bs: {
    title: 'Ponudite auto – besplatno i bez obaveze',
    description: 'Pošaljite podatke o vozilu i do 15 fotografija online. Bez javnog oglasa, Vaše podatke vidimo samo mi. Lična ponuda u cijeloj Austriji.',
    h1: 'Ponudite auto',
    lead: `Besplatno i bez obaveze. Javljamo Vam se lično ${ui('bs').site.responseTime}.`,
  },
}

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  return {
    title: t.title,
    description: t.description,
    alternates: alternates(lang, '/auto-verkaufen'),
    openGraph: {
      url: href(lang, '/auto-verkaufen'),
      title: t.title,
      description: t.description,
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      type: 'website',
    },
  }
}

export default async function AutoVerkaufenPage({ params }: Props) {
  const { lang: l } = await params
  const t = T[l as Lang]
  return (
    <section className="bg-paper">
      <div className="wrap pb-20 pt-8 md:pb-28 md:pt-12">
        <div className="mb-8 max-w-3xl">
          <h1 className="display text-[40px] sm:text-[52px]">{t.h1}</h1>
          <p className="mt-3 text-[18px] text-ink/75">{t.lead}</p>
        </div>
        <Suspense fallback={<div className="card h-[600px]" />}>
          <OfferForm />
        </Suspense>
      </div>
    </section>
  )
}
