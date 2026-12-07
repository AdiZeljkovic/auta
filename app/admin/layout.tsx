import type { Metadata, Viewport } from 'next'
import { fontVars, JS_FLAG } from '@/lib/fonts'
import { getAdminLang } from '@/lib/i18n/admin-server'
import { SITE } from '@/lib/site'
import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Admin', template: '%s · Admin' },
  robots: { index: false, follow: false },
  manifest: '/admin.webmanifest',
  icons: { apple: '/admin-icon-192.png' },
  appleWebApp: { capable: true, title: 'Ankaufwerk', statusBarStyle: 'black' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = { themeColor: '#121417', width: 'device-width', initialScale: 1 }

// Admin ima vlastiti root layout (html/body), odvojen od javne stranice.
export default async function AdminRoot({ children }: { children: React.ReactNode }) {
  const lang = await getAdminLang()
  return (
    <html lang={lang === 'de' ? 'de-AT' : 'bs'} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body className="min-h-dvh bg-paper">{children}</body>
    </html>
  )
}
