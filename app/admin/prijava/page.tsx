import Image from 'next/image'
import { redirect } from 'next/navigation'
import { LangSwitch, LoginForm } from '@/components/admin/client'
import { Logo } from '@/components/Plate'
import { currentUser, ensureAdminSeed } from '@/lib/auth'
import { fill } from '@/lib/i18n/admin'
import { getT } from '@/lib/i18n/admin-server'
import { PHOTOS } from '@/lib/photos'
import { SITE } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const { t } = await getT()
  return { title: t.login.title }
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  ensureAdminSeed()
  if (await currentUser()) redirect('/admin')
  const { t, lang } = await getT()
  const { next } = await searchParams
  return (
    <main className="grid min-h-dvh bg-white lg:grid-cols-[1.1fr_1fr]">
      <div className="relative isolate hidden overflow-hidden bg-[#1b2433] text-white lg:block">
        <Image src={PHOTOS.hero.src} alt="" fill priority sizes="55vw" className="-z-10 object-cover object-[50%_30%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(9,13,22,.55)_0%,rgba(9,13,22,.1)_40%,rgba(9,13,22,.8)_100%)]" />
        <div className="flex h-full flex-col justify-between p-12">
          <Logo />
          <div>
            <p className="display text-[64px] leading-[1]">{t.login.hero}</p>
            <p className="mt-4 max-w-md text-[18px] leading-relaxed text-white/75">{fill(t.login.heroSub, { site: SITE.name })}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="lg:invisible">
            <Logo />
          </div>
          <LangSwitch lang={lang} label={t.nav.language} />
        </div>
        <div className="my-auto w-full max-w-[380px] self-center py-12">
          <h1 className="display text-[44px]">{t.login.title}</h1>
          <p className="mb-9 mt-2 text-[16px] text-ink/65">{t.login.sub}</p>
          <LoginForm next={next} t={t.login} />
        </div>
        <p className="text-center text-[14px] text-muted lg:text-left">{t.login.private}</p>
      </div>
    </main>
  )
}
