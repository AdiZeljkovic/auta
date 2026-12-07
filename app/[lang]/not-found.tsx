'use client'

import Link from 'next/link'
import { Plate } from '@/components/Plate'
import { href } from '@/lib/i18n/lang'
import { ui } from '@/lib/i18n/ui'
import { useLang } from '@/lib/i18n/use-lang'

export default function NotFound() {
  const lang = useLang()
  const t = ui(lang).notFound
  return (
    <div className="grid min-h-[70dvh] place-items-center bg-paper px-5 py-20">
      <div className="text-center">
        <Plate size="lg" text="404" />
        <h1 className="display mt-10 text-[40px] md:text-[52px]">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-[18px] text-ink/70">{t.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href={href(lang, '/auto-verkaufen')} className="btn btn-rot">{t.offer}</Link>
          <Link href={href(lang, '/')} className="btn btn-ghost">{t.home}</Link>
        </div>
      </div>
    </div>
  )
}
