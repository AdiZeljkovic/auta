import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Beacon } from '@/components/Beacon'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { MobileCta, RevealObserver } from '@/components/Motion'
import { fontVars, JS_FLAG } from '@/lib/fonts'
import { alternates, HTML_LANG, isLang, langParams, type Lang } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { SITE, absoluteUrl } from '@/lib/site'
import '../globals.css'

export const dynamicParams = false
export const generateStaticParams = langParams

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const t = ui(lang as Lang)
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.title, template: `%s | ${SITE.name}` },
    description: t.meta.description,
    applicationName: SITE.name,
    formatDetection: { telephone: false },
    alternates: alternates(lang as Lang, '/'),
    openGraph: { locale: lang === 'bs' ? 'bs_BA' : 'de_AT', siteName: SITE.name, type: 'website' },
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = ui(lang)
  return (
    <html lang={HTML_LANG[lang]} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body className="min-h-dvh">
        <a href="#inhalt" className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          {t.skip}
        </a>
        <Header />
        <main id="inhalt">{children}</main>
        <Footer lang={lang} />
        <Beacon />
        <RevealObserver />
        <MobileCta />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'AutomotiveBusiness',
            '@id': absoluteUrl('/#business'),
            name: SITE.name,
            url: absoluteUrl('/'),
            telephone: SITE.contact.phone,
            email: SITE.contact.email,
            areaServed: { '@type': 'Country', name: lang === 'bs' ? 'Austrija' : 'Österreich' },
            description: t.meta.business,
            knowsLanguage: ['de', 'bs'],
          }}
        />
      </body>
    </html>
  )
}
