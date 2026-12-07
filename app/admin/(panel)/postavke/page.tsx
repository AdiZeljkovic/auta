import { deleteTemplate, removeUser } from '@/app/admin/actions'
import { AddUserForm, ConfirmButton, PasswordForm } from '@/components/admin/client'
import { PlaceholderList, TemplateForm } from '@/components/admin/deal'
import { PushSettings } from '@/components/admin/push'
import { PageHead, Panel } from '@/components/admin/ui'
import { Trash } from '@/components/Icons'
import { requireUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { fmtDate } from '@/lib/format'
import { fill } from '@/lib/i18n/admin'
import { getT } from '@/lib/i18n/admin-server'
import { subscriptionCount } from '@/lib/push'
import { listTemplates } from '@/lib/templates'

export async function generateMetadata() {
  const { t } = await getT()
  return { title: t.set.title }
}

export default async function PostavkePage() {
  const me = await requireUser()
  const { t, lang } = await getT()
  const users = db.prepare('SELECT id, username, created_at, last_login FROM users ORDER BY id').all() as {
    id: number; username: string; created_at: string; last_login: string | null
  }[]
  const smtp = !!process.env.SMTP_HOST && !!process.env.NOTIFY_EMAIL
  const templates = listTemplates()

  return (
    <div className="mx-auto max-w-[1000px] space-y-6">
      <PageHead title={t.set.title} sub={t.set.sub} />

      <Panel title={t.set.push}>
        <PushSettings t={t.set} initialDevices={subscriptionCount()} />
      </Panel>

      <Panel title={t.set.notify}>
        <div className="space-y-2 p-5 text-[15px]">
          <p className="flex items-center gap-2">
            <span className={`size-2.5 shrink-0 rounded-full ${smtp ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <b>{smtp ? fill(t.set.emailOn, { to: process.env.NOTIFY_EMAIL ?? '' }) : t.set.emailOff}</b>
          </p>
          {!smtp && <p className="text-muted">{t.set.emailHelp}</p>}
        </div>
      </Panel>

      <section id="sabloni" className="scroll-mt-24">
        <Panel title={t.set.templates}>
          <div className="space-y-3 border-b border-line p-5">
            <p className="text-[15px] text-ink/75">{t.set.templatesText}</p>
            <p className="text-[14px] font-semibold text-ink/70">{t.set.placeholders}</p>
            <PlaceholderList t={t.set} />
          </div>
          <ul className="divide-y divide-line">
            {templates.map((tpl) => (
              <li key={tpl.id}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-paper/60 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">
                      <span className="block font-semibold">{lang === 'de' ? tpl.title_de : tpl.title_bs}</span>
                      <span className="block truncate text-[14px] text-muted">{(lang === 'de' ? tpl.body_de : tpl.body_bs).replace(/\s+/g, ' ').slice(0, 110)}</span>
                    </span>
                    <span aria-hidden className="text-[20px] leading-none text-ink/40 group-open:rotate-45">+</span>
                  </summary>
                  <div className="space-y-3 bg-paper/40 px-5 pb-5 pt-2">
                    <TemplateForm t={t.set} tpl={tpl} />
                    <form action={deleteTemplate} className="flex justify-end">
                      <input type="hidden" name="tid" value={tpl.id} />
                      <ConfirmButton message={t.set.tDeleteConfirm} className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-rot hover:underline">
                        <Trash width={14} /> {t.set.tDelete}
                      </ConfirmButton>
                    </form>
                  </div>
                </details>
              </li>
            ))}
          </ul>
          <div className="border-t border-line p-5">
            <p className="mb-3 text-[16px] font-semibold">{t.set.tNew}</p>
            <TemplateForm t={t.set} />
          </div>
        </Panel>
      </section>

      <Panel title={t.set.password}>
        <PasswordForm t={t.set} />
      </Panel>

      <Panel title={t.set.admins}>
        <ul className="divide-y divide-line">
          {users.map((u) => (
            <li key={u.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="font-semibold">{u.username} {u.id === me.id && <span className="ml-1 rounded-[5px] bg-paper-2 px-1.5 py-0.5 text-[13px] font-semibold text-muted">{t.set.you}</span>}</p>
                <p className="text-[14px] text-muted">{t.set.lastLogin} {u.last_login ? fmtDate(u.last_login) : t.set.never}</p>
              </div>
              {u.id !== me.id && users.length > 1 && (
                <form action={removeUser}>
                  <input type="hidden" name="user" value={u.id} />
                  <ConfirmButton message={fill(t.set.removeConfirm, { u: u.username })} className="grid size-9 place-items-center rounded-[8px] text-muted hover:bg-rot-soft hover:text-rot">
                    <Trash width={16} />
                  </ConfirmButton>
                </form>
              )}
            </li>
          ))}
        </ul>
        <AddUserForm t={t.set} add={t.common.add} />
      </Panel>
    </div>
  )
}
