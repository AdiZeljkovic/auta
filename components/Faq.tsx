import type { QA } from '@/lib/content'
import type { Lang } from '@/lib/i18n/lang'
import { Plus } from './Icons'

/** Lista pitanja; tekstovi dolaze već u jeziku (faqIn / topicIn), `lang` je zbog ugovora komponenti. */
export function Faq({ items }: { lang: Lang; items: QA[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <details key={i} className="group" name="faq">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left hover:text-rot">
            <span className="text-[18px] font-semibold leading-snug">{it.q}</span>
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center text-ink transition-transform duration-200 group-open:rotate-45">
              <Plus width={20} height={20} />
            </span>
          </summary>
          <p className="-mt-1 max-w-3xl pb-6 pr-12 text-[16.5px] leading-relaxed text-ink/75">{it.a}</p>
        </details>
      ))}
    </div>
  )
}

export function faqJsonLd(items: QA[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}
