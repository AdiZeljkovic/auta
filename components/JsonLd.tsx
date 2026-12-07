import { langOfPath, type Lang } from '@/lib/i18n/lang'
import { localHref } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { absoluteUrl } from '@/lib/site'

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

/**
 * BreadcrumbList; prva stavka (Start / Početna) se dodaje automatski.
 * `items` imaju već lokalizovane putanje; bez `lang` jezik se čita iz prve putanje (/bs/... = bosanski).
 * S `lang` se i putanje bez prefiksa lokalizuju (lokalizacija je idempotentna).
 */
export function breadcrumbJsonLd(items: { href: string; label: string }[], lang?: Lang) {
  const l = lang ?? (items[0] ? langOfPath(items[0].href) : 'de')
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ href: localHref(l, '/'), label: ui(l).crumbHome }, ...items].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(localHref(l, c.href)),
    })),
  }
}
