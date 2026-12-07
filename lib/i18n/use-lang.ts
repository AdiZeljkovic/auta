'use client'

import { usePathname } from 'next/navigation'
import { barePath, langOfPath, type Lang } from './lang'

/** Jezik u klijentskim komponentama, iz URL-a (/bs/... = bosanski). */
export function useLang(): Lang {
  return langOfPath(usePathname() ?? '/')
}

/** Trenutna putanja bez jezičkog prefiksa (za aktivni link u meniju i prekidač jezika). */
export function useBarePath() {
  return barePath(usePathname() ?? '/')
}
