import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { langParams } from '@/lib/i18n/lang'
import { SITE } from '@/lib/site'

export const alt = `${SITE.name}: Auto verkaufen ohne Inserat`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const generateStaticParams = langParams

const T = {
  de: { h: 'Auto verkaufen ohne Inserat', sub: 'Kostenlos und unverbindlich, in ganz Österreich' },
  bs: { h: 'Prodajte auto bez oglasa', sub: 'Besplatno i bez obaveze, u cijeloj Austriji' },
}

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const t = T[lang === 'bs' ? 'bs' : 'de']
  const photo = await readFile(join(process.cwd(), 'public/img/golf.jpg'))
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', fontFamily: 'sans-serif', color: '#fff' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1396} height={630} style={{ position: 'absolute', left: 0, top: 0, width: 1396, height: 630, objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', background: 'linear-gradient(90deg, rgba(10,11,13,.82) 0%, rgba(10,11,13,.5) 45%, rgba(10,11,13,0) 75%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'stretch', height: 56, background: '#fff', borderRadius: 6, border: '3px solid #121417', alignSelf: 'flex-start', overflow: 'hidden' }}>
            <div style={{ width: 34, background: '#1a3d9b', color: '#fff', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 5, fontSize: 15, fontWeight: 700 }}>A</div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ height: 6, background: '#c8102e' }} />
              <div style={{ color: '#121417', fontSize: 30, fontWeight: 700, padding: '0 16px', letterSpacing: 1 }}>{SITE.plate}</div>
              <div style={{ height: 6, background: '#c8102e' }} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
            <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.02 }}>{t.h}</div>
            <div style={{ marginTop: 28, fontSize: 30, color: 'rgba(255,255,255,.88)' }}>{t.sub}</div>
          </div>
        </div>
      </div>
    ),
    size,
  )
}
