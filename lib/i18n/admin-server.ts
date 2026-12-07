import 'server-only'
import { cookies } from 'next/headers'
import { ADMIN_DICT, ADMIN_LANG_COOKIE, type AdminLang } from './admin'

export async function getAdminLang(): Promise<AdminLang> {
  const v = (await cookies()).get(ADMIN_LANG_COOKIE)?.value
  return v === 'de' ? 'de' : 'bs'
}

/** Rječnik + jezik za trenutni zahtjev. */
export async function getT() {
  const lang = await getAdminLang()
  return { lang, t: ADMIN_DICT[lang] }
}
