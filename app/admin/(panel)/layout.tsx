import Link from 'next/link'
import { logout } from '@/app/admin/actions'
import { LangSwitch, NavLinks } from '@/components/admin/client'
import { External, Logout } from '@/components/Icons'
import { Logo } from '@/components/Plate'
import { ensureAdminSeed, requireUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { getT } from '@/lib/i18n/admin-server'

export const dynamic = 'force-dynamic'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  ensureAdminSeed()
  const user = await requireUser()
  const { t, lang } = await getT()
  const unseen = (db.prepare('SELECT COUNT(*) AS c FROM anfragen WHERE seen = 0').get() as { c: number }).c

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[256px_1fr]">
      <aside className="bg-ink text-white lg:sticky lg:top-0 lg:z-40 lg:h-dvh">
        <div className="flex h-full flex-col">
          <div className="flex h-[60px] items-center justify-between gap-3 px-4 lg:h-[76px] lg:px-6">
            <Link href="/admin" className="shrink-0" aria-label={t.nav.overview}>
              <Logo />
            </Link>
            <div className="flex items-center gap-1 lg:hidden">
              <LangSwitch lang={lang} dark label={t.nav.language} />
              <form action={logout}>
                <button className="grid size-10 place-items-center rounded-[8px] text-white/70 hover:bg-white/10 hover:text-white" aria-label={t.nav.logout}>
                  <Logout width={19} />
                </button>
              </form>
            </div>
          </div>
          <nav
            aria-label="Admin"
            className="hidden lg:flex lg:flex-1 lg:flex-col lg:gap-1 lg:px-3 lg:py-4"
          >
            <NavLinks unseen={unseen} t={t.nav} />
          </nav>
          <div className="hidden border-t border-white/10 p-3 lg:block">
            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="text-[14px] text-white/50">{t.nav.language}</span>
              <LangSwitch lang={lang} dark label={t.nav.language} />
            </div>
            <Link href={lang === 'bs' ? '/bs' : '/'} target="_blank" className="flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[15px] text-white/60 hover:bg-white/5 hover:text-white">
              <External width={17} /> {t.nav.website}
            </Link>
            <div className="mt-1 flex items-center justify-between gap-2 px-3 py-2">
              <p className="min-w-0 truncate text-[15px]">
                <span className="text-white/50">{t.nav.loggedIn}: </span>
                <span className="font-semibold">{user.username}</span>
              </p>
              <form action={logout}>
                <button className="grid size-9 place-items-center rounded-[8px] text-white/60 hover:bg-white/10 hover:text-white" title={t.nav.logout} aria-label={t.nav.logout}>
                  <Logout width={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 pb-[calc(96px+env(safe-area-inset-bottom))] pt-6 md:px-8 md:pt-10 lg:px-12 lg:pb-16">{children}</main>
      <nav
        aria-label="Admin"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] text-white lg:hidden"
      >
        <NavLinks unseen={unseen} t={t.nav} tabs />
      </nav>
    </div>
  )
}
