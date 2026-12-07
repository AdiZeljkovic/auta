import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Faq, faqJsonLd } from '@/components/Faq'
import { ArrowRight, Phone } from '@/components/Icons'
import { JsonLd } from '@/components/JsonLd'
import { QuickBar } from '@/components/QuickStart'
import { ContactBand, DamageSection, PrivacyFeature, Process, Regions, SectionTitle, TrustRow } from '@/components/Sections'
import { faqIn } from '@/lib/i18n/content'
import { photoIn } from '@/lib/i18n/sections'
import { alternates, href, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { PHOTOS } from '@/lib/photos'
import { SITE } from '@/lib/site'

const T = {
  de: {
    h1: 'Auto verkaufen ohne Inserat',
    lead: 'Schicken Sie uns Fotos und Eckdaten Ihres Autos. Wir sehen es uns an und melden uns mit einem Angebot. Kostenlos und unverbindlich.',
    call: 'Anrufen',
    allAtOnce: 'Lieber alles auf einmal?',
    fullForm: 'Zum vollständigen Formular',
    faqTitle: 'Häufige Fragen',
    allFaq: 'Alle Fragen ansehen',
  },
  bs: {
    h1: 'Prodajte auto bez oglasa',
    lead: 'Pošaljite nam fotografije i osnovne podatke o Vašem autu. Pogledamo ga i javimo Vam se s ponudom. Besplatno i bez obaveze.',
    call: 'Pozovite',
    allAtOnce: 'Radije sve odjednom?',
    fullForm: 'Na kompletan formular',
    faqTitle: 'Česta pitanja',
    allFaq: 'Sva pitanja',
  },
}

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l } = await params
  const lang = l as Lang
  const m = ui(lang).meta
  return {
    alternates: alternates(lang, '/'),
    openGraph: {
      url: href(lang, '/'),
      title: m.title,
      description: m.description,
      locale: lang === 'bs' ? 'bs_BA' : 'de_AT',
      siteName: SITE.name,
      type: 'website',
    },
  }
}

export default async function HomePage({ params }: Props) {
  const { lang: l } = await params
  const lang = l as Lang
  const t = T[lang]
  const u = ui(lang)
  const hero = photoIn(PHOTOS.hero, lang)
  const faq = faqIn(lang).slice(0, 6)
  return (
    <>
      <section data-hero-dark className="relative -mt-[68px]">
        <div className="relative isolate h-[84svh] min-h-[560px] max-h-[920px] overflow-hidden bg-[#1b2433] text-white lg:h-[100svh] lg:min-h-[700px]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-[50%_40%] lg:object-[50%_20%]"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(9,13,22,.55)_0%,rgba(9,13,22,.1)_40%,rgba(9,13,22,.15)_65%,rgba(9,13,22,.7)_100%)]" />
          <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(9,13,22,.55)_0%,rgba(9,13,22,0)_55%)] lg:block" />

          <div className="wrap flex h-full flex-col pb-8 pt-[68px] lg:pb-[132px]">
            <div className="pt-8 sm:pt-12 lg:pt-[11vh]">
              <h1 className="display max-w-[12ch] text-[50px] leading-[0.98] sm:text-[72px] lg:text-[100px]">{t.h1}</h1>
              <p className="mt-6 hidden max-w-[27rem] text-[20px] leading-relaxed text-white/85 lg:block">{t.lead}</p>
            </div>

            <div className="mt-auto">
              <div className="hidden lg:block">
                <TrustRow lang={lang} dark />
              </div>
              <div className="flex gap-2 lg:hidden">
                <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot flex-1 !py-3.5">
                  {u.cta} <ArrowRight width={18} />
                </Link>
                <a href={`tel:${SITE.contact.phone}`} className="btn btn-ghost-dark !px-4 !py-3.5" aria-label={t.call}>
                  <Phone width={20} height={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap relative z-10 lg:-mt-[96px]">
          <p className="pt-8 text-[18px] leading-relaxed text-ink/75 lg:hidden">{t.lead}</p>
          <div className="mt-6 lg:mt-0">
            <QuickBar />
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="lg:hidden">
              <TrustRow lang={lang} />
            </div>
            <p className="text-[15px] text-ink/70 lg:ml-auto">
              {t.allAtOnce}{' '}
              <Link href={href(lang, '/auto-verkaufen')} className="link">
                {t.fullForm}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <div className="mt-16 bg-paper md:mt-24">
        <Process lang={lang} />
      </div>
      <DamageSection lang={lang} />
      <PrivacyFeature lang={lang} />
      <Regions lang={lang} />

      <section className="border-t border-line">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div className="reveal">
            <SectionTitle lang={lang} title={t.faqTitle} />
            <Link href={href(lang, '/faq')} className="link mt-6 inline-block text-[16px]">
              {t.allFaq}
            </Link>
          </div>
          <div className="reveal [--d:100ms]">
            <Faq lang={lang} items={faq} />
          </div>
        </div>
      </section>

      <ContactBand lang={lang} />
      <JsonLd data={faqJsonLd(faq)} />
    </>
  )
}
