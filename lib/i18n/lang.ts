// Jezici javne stranice. Njemački je na korijenu (/auto-verkaufen), bosanski pod /bs
// (/bs/auto-verkaufen) – slugovi ostaju njemački, pa se jezik mijenja samo prefiksom.

export type Lang = 'de' | 'bs'
export const LANGS: Lang[] = ['de', 'bs']
export const isLang = (v: unknown): v is Lang => v === 'de' || v === 'bs'

/** HTML/hreflang oznaka jezika. */
export const HTML_LANG: Record<Lang, string> = { de: 'de-AT', bs: 'bs' }

/** Interni link u traženom jeziku: href('bs', '/faq') → '/bs/faq', href('bs', '/') → '/bs'. */
export function href(lang: Lang, path: string) {
  if (lang === 'de' || /^(https?:|mailto:|tel:|#)/.test(path)) return path
  return path === '/' ? '/bs' : `/bs${path.startsWith('/') ? path : `/${path}`}`
}

/** Putanja bez jezičkog prefiksa ('/bs/faq' → '/faq', '/de' → '/'). */
export function barePath(p: string) {
  return p.replace(/^\/(de|bs)(?=\/|$)/, '') || '/'
}

export const langOfPath = (p: string): Lang => (/^\/bs(\/|$)/.test(p) ? 'bs' : 'de')

/**
 * `alternates` za metadata: canonical za trenutni jezik + hreflang za oba jezika.
 * `path` je putanja bez prefiksa, npr. '/faq'.
 */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: href(lang, path),
    languages: { 'de-AT': href('de', path), bs: href('bs', path), 'x-default': href('de', path) },
  }
}

/** Za generateStaticParams u [lang] segmentu. */
export const langParams = () => LANGS.map((lang) => ({ lang }))
