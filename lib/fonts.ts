import { Barlow, Barlow_Semi_Condensed } from 'next/font/google'

// next/font preuzima fontove pri buildu i servira ih s naše domene –
// nema poziva prema Google serverima iz browsera (bitno za DSGVO).
const barlow = Barlow({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})
const barlowCond = Barlow_Semi_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-barlow-cond',
  display: 'swap',
})

export const fontVars = `${barlow.variable} ${barlowCond.variable}`

/** Označava da JS radi – tek tada se elementi .reveal animiraju. */
export const JS_FLAG = "document.documentElement.classList.add('js')"
