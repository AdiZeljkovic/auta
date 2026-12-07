import type { MetadataRoute } from 'next'
import { TOPICS } from '@/lib/content'
import { href, LANGS } from '@/lib/i18n/lang'
import { LOCATIONS } from '@/lib/locations'
import { ARTICLES } from '@/lib/ratgeber'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  type F = 'weekly' | 'monthly' | 'yearly'
  const pages: [path: string, priority: number, freq: F, modified?: Date][] = [
    ['/', 1, 'weekly'],
    ['/auto-verkaufen', 0.9, 'monthly'],
    ['/so-funktionierts', 0.7, 'monthly'],
    ['/autoankauf', 0.8, 'monthly'],
    ...LOCATIONS.map((l): [string, number, F] => [`/autoankauf/${l.slug}`, l.kind === 'bundesland' ? 0.8 : 0.7, 'monthly']),
    ...TOPICS.map((t): [string, number, F] => [`/${t.slug}`, 0.8, 'monthly']),
    ['/ratgeber', 0.6, 'monthly'],
    ...ARTICLES.map((a): [string, number, F, Date] => [`/ratgeber/${a.slug}`, 0.6, 'monthly', new Date(a.updated)]),
    ['/faq', 0.6, 'monthly'],
    ['/ueber-uns', 0.5, 'monthly'],
    ['/kontakt', 0.5, 'monthly'],
    ['/impressum', 0.2, 'yearly'],
    ['/datenschutz', 0.2, 'yearly'],
  ]
  // Svaka stranica u oba jezika, s hreflang parovima.
  return pages.flatMap(([path, priority, changeFrequency, modified]) =>
    LANGS.map((lang) => ({
      url: absoluteUrl(href(lang, path)),
      lastModified: modified ?? now,
      changeFrequency,
      priority: lang === 'de' ? priority : Math.round(priority * 0.9 * 10) / 10,
      alternates: { languages: { 'de-AT': absoluteUrl(href('de', path)), bs: absoluteUrl(href('bs', path)) } },
    })),
  )
}
