import Image from 'next/image'
import Link from 'next/link'
import { topicsIn } from '@/lib/i18n/content'
import type { Lang } from '@/lib/i18n/lang'
import { localHref, photoIn, placeName, topicShort } from '@/lib/i18n/sections'
import { ui } from '@/lib/i18n/ui'
import { citiesOf, STATES } from '@/lib/locations'
import { PHOTOS, type Photo } from '@/lib/photos'
import { SITE, whatsappLink } from '@/lib/site'
import { AustriaMap } from './AustriaMap'
import { ArrowRight, Check, Lock, Phone, Whatsapp, X } from './Icons'

const T = {
  de: {
    processTitle: 'So läuft der Verkauf ab',
    process: (responseTime: string) => [
      {
        t: 'Fotos und Eckdaten senden',
        d: 'Marke, Modell, Kilometerstand und ein paar Fotos vom Handy. Das dauert etwa fünf Minuten, ein Konto brauchen Sie nicht.',
      },
      {
        t: 'Angebot bekommen',
        d: `Wir sehen uns Ihre Angaben an und melden uns ${responseTime}. Per Anruf, WhatsApp oder E-Mail, wie Sie es möchten.`,
      },
      {
        t: 'Besichtigen und verkaufen',
        d: 'Passt das Angebot, vereinbaren wir einen Termin. Kaufvertrag, Bezahlung und Übergabe erledigen wir direkt mit Ihnen.',
      },
    ],
    processMore: 'Ablauf im Detail',
    privacyTitle: 'Ihr Auto steht nirgends öffentlich',
    privacyLead:
      'Statt eines Inserats, auf das sich dutzende Fremde melden, geht Ihre Anfrage nur an uns. Sie bekommen eine Antwort, kein Postfach voller Nachrichten.',
    privacyColA: 'Inserat auf einer Plattform',
    privacyColB: `Anfrage bei ${SITE.name}`,
    privacyRows: [
      ['Fotos, Preis und oft der Standort sind für alle sichtbar', 'Ihre Angaben sieht nur unser Team'],
      ['Anrufe, Nachrichten, Lowball-Angebote', 'Ein Ansprechpartner, eine Antwort'],
      ['Besichtigungen mit Fremden vor der Haustür', 'Ein Termin, wenn das Angebot für Sie passt'],
    ] as [string, string][],
    damageTitle: 'Auch mit Schaden oder ohne Pickerl',
    damageLead:
      'Wir kaufen nicht nur gepflegte Gebrauchtwagen. Beschreiben Sie ehrlich, was am Auto nicht passt, dann ist auch unser Angebot verlässlich.',
    more: 'Mehr erfahren',
    alsoWelcome: 'Ebenso willkommen:',
    regionsTitle: 'Wir kaufen in ganz Österreich',
    regionsLead:
      'Anfragen nehmen wir aus allen neun Bundesländern entgegen. Die Besichtigung vereinbaren wir dort, wo es für Sie am einfachsten ist.',
    mapCredit: 'Kartendaten: Statistik Austria, Flooh Perlot (CC BY 4.0)',
    city: (name: string) => `Stadt ${name}`,
    contactTitle: 'Bereit, Ihr Auto anzubieten?',
    contactText: 'Das Formular dauert etwa fünf Minuten. Lieber persönlich? Wir sind',
    contactTextEnd: 'erreichbar.',
    whatsapp: 'Hallo, ich möchte mein Auto verkaufen.',
    call: 'Anrufen',
    faqTitle: 'Häufige Fragen',
    faqAll: 'Alle Fragen ansehen',
    sources: 'Quellen',
    updated: (d: string) => `Stand: ${d}. Keine Rechtsberatung.`,
    trust: ['Kostenlos und unverbindlich', 'Kein öffentliches Inserat', 'Ohne Konto'],
    docs: [
      { t: 'Zulassungsschein', d: 'Zulassungsbescheinigung Teil I und II' },
      { t: 'Typenschein', d: 'falls vorhanden; bei finanzierten Autos liegt er oft bei der Bank' },
      { t: '§57a-Gutachten', d: 'das letzte Pickerl-Gutachten mit Mängelliste' },
      { t: 'Serviceheft und Rechnungen', d: 'zeigen Wartung und Reparaturen' },
      { t: 'Alle Schlüssel', d: 'auch Zweitschlüssel und Codekarte' },
    ],
    privacyNote: 'Angaben und Fotos sind nur für uns sichtbar, werden verschlüsselt übertragen und nicht an Dritte weitergegeben.',
  },
  bs: {
    processTitle: 'Ovako teče prodaja',
    process: (responseTime: string) => [
      {
        t: 'Pošaljite fotografije i osnovne podatke',
        d: 'Marka, model, kilometraža i nekoliko fotografija s mobitela. To traje oko pet minuta, a korisnički račun Vam ne treba.',
      },
      {
        t: 'Dobijte ponudu',
        d: `Pregledamo Vaše podatke i javljamo Vam se ${responseTime}. Pozivom, putem WhatsAppa ili e-mailom, kako Vam odgovara.`,
      },
      {
        t: 'Pregled i prodaja',
        d: 'Ako Vam ponuda odgovara, dogovaramo termin. Kupoprodajni ugovor, plaćanje i predaju vozila rješavamo direktno s Vama.',
      },
    ],
    processMore: 'Detaljno o postupku',
    privacyTitle: 'Vaš auto nije nigdje javno izložen',
    privacyLead:
      'Umjesto oglasa na koji se javljaju deseci nepoznatih ljudi, Vaš upit stiže samo nama. Dobijate jedan odgovor, a ne gomilu poruka.',
    privacyColA: 'Oglas na platformi',
    privacyColB: `Upit kod ${SITE.name}`,
    privacyRows: [
      ['Fotografije, cijenu i često lokaciju vide svi', 'Vaše podatke vidi samo naš tim'],
      ['Pozivi, poruke, smiješno niske ponude', 'Jedna kontakt osoba, jedan odgovor'],
      ['Razgledanja s nepoznatim ljudima pred Vašim vratima', 'Jedan termin, ako Vam ponuda odgovara'],
    ] as [string, string][],
    damageTitle: 'I s kvarom ili bez Pickerla',
    damageLead:
      'Ne otkupljujemo samo dobro održavane polovne automobile. Opišite iskreno šta s autom nije u redu, pa će i naša ponuda biti pouzdana.',
    more: 'Saznajte više',
    alsoWelcome: 'Rado otkupljujemo i:',
    regionsTitle: 'Otkupljujemo u cijeloj Austriji',
    regionsLead:
      'Primamo upite iz svih devet saveznih pokrajina. Pregled vozila dogovaramo tamo gdje Vam je najjednostavnije.',
    mapCredit: 'Podaci karte: Statistik Austria, Flooh Perlot (CC BY 4.0)',
    city: (name: string) => `Grad ${name}`,
    contactTitle: 'Spremni da ponudite svoj auto?',
    contactText: 'Obrazac se popunjava za oko pet minuta. Radije razgovarate lično? Dostupni smo',
    contactTextEnd: '',
    whatsapp: 'Zdravo, želim prodati svoj auto.',
    call: 'Nazovite',
    faqTitle: 'Česta pitanja',
    faqAll: 'Pogledajte sva pitanja',
    sources: 'Izvori',
    updated: (d: string) => `Ažurirano: ${d.replace(/\.$/, '')}. Nije pravni savjet.`,
    trust: ['Besplatno i bez obaveze', 'Bez javnog oglasa', 'Bez korisničkog računa'],
    docs: [
      { t: 'Zulassungsschein', d: 'saobraćajna dozvola (Zulassungsbescheinigung), dio I i II' },
      { t: 'Typenschein', d: 'tipski list vozila, ako postoji; kod auta na kredit često je u banci' },
      { t: '§57a-Gutachten', d: 'posljednji nalaz tehničkog pregleda (Pickerl) s listom nedostataka' },
      { t: 'Servisna knjižica i računi', d: 'pokazuju održavanje i popravke' },
      { t: 'Svi ključevi', d: 'i rezervni ključ i kartica s kodom' },
    ],
    privacyNote: 'Podatke i fotografije vidimo samo mi, šalju se šifrovano i ne prosljeđujemo ih trećim licima.',
  },
} as const

/** Naslov sekcije: lijevo poravnat, bez ukrasa. */
export function SectionTitle({
  title,
  lead,
  as: H = 'h2',
  className = '',
}: {
  lang: Lang
  title: React.ReactNode
  lead?: React.ReactNode
  as?: 'h2' | 'h3'
  className?: string
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <H className="h2">{title}</H>
      {lead && <p className="mt-4 text-[18px] leading-relaxed text-ink/70">{lead}</p>}
    </div>
  )
}

export function Figure({
  lang,
  photo,
  className = '',
  sizes,
  priority = false,
  position,
}: {
  lang: Lang
  photo: Photo
  className?: string
  sizes: string
  priority?: boolean
  position?: string
}) {
  const p = photoIn(photo, lang)
  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  )
}

/** Ablauf: lijevo koraci jedan ispod drugog, desno jedna velika fotografija. */
export function Process({ lang, title, cta = true }: { lang: Lang; title?: string; cta?: boolean }) {
  const t = T[lang]
  const steps = t.process(ui(lang).site.responseTime)
  return (
    <section className="wrap grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-20">
      <div>
        <SectionTitle lang={lang} className="reveal" title={title ?? t.processTitle} />
        <ol className="mt-10">
          {steps.map((s, i) => (
            <li
              key={s.t}
              className="reveal relative grid grid-cols-[40px_1fr] gap-x-5 pb-9 last:pb-0"
              style={{ '--d': `${i * 90}ms` } as React.CSSProperties}
            >
              {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[19.5px] top-11 w-px bg-ink/15" />}
              <span className="tnum grid size-10 place-items-center rounded-full border border-ink/20 bg-white text-[16px] font-semibold">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="text-[22px] font-semibold leading-snug">{s.t}</h3>
                <p className="mt-1.5 max-w-lg text-[17px] leading-relaxed text-ink/70">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 pl-[60px]">
          <Link href={localHref(lang, '/auto-verkaufen')} className="btn btn-rot">
            {ui(lang).cta} <ArrowRight width={18} />
          </Link>
          {cta && (
            <Link href={localHref(lang, '/so-funktionierts')} className="link text-[16px]">
              {t.processMore}
            </Link>
          )}
        </div>
      </div>
      <Figure
        lang={lang}
        photo={PHOTOS.schluessel}
        position="50% 45%"
        className="reveal aspect-[4/3] rounded-[12px] lg:aspect-[4/5]"
        sizes="(min-width: 1024px) 480px, 100vw"
      />
    </section>
  )
}
export function PrivacyFeature({ lang }: { lang: Lang }) {
  const t = T[lang]
  const bg = photoIn(PHOTOS.audi, lang)
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={bg.src} alt={bg.alt} fill sizes="100vw" className="-z-10 object-cover object-[30%_50%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgba(12,14,17,.94)_0%,rgba(12,14,17,.86)_45%,rgba(12,14,17,.35)_75%,rgba(12,14,17,.15)_100%)] max-lg:bg-[rgba(12,14,17,.82)]" />
      <div className="wrap grid py-24 md:py-32 lg:grid-cols-[1fr_minmax(0,560px)]">
        <div className="lg:col-start-2">
          <div className="reveal">
            <h2 className="h2">{t.privacyTitle}</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-white/75">{t.privacyLead}</p>
          </div>
          <div className="reveal mt-10 grid grid-cols-2 border-t border-white/15 text-[15.5px] [--d:120ms]">
            <p className="py-3 pr-4 text-[14px] text-white/50">{t.privacyColA}</p>
            <p className="py-3 pl-4 text-[14px] font-semibold text-white">{t.privacyColB}</p>
            {t.privacyRows.map(([a, b]) => (
              <div key={a} className="contents">
                <p className="flex gap-2.5 border-t border-white/15 py-4 pr-4 text-white/55">
                  <X width={18} height={18} className="mt-0.5 shrink-0 text-white/35" /> {a}
                </p>
                <p className="flex gap-2.5 border-t border-white/15 py-4 pl-4">
                  <Check width={18} height={18} className="mt-0.5 shrink-0 text-rot" /> {b}
                </p>
              </div>
            ))}
          </div>
          <Link href={localHref(lang, '/auto-verkaufen')} className="btn btn-rot mt-10">
            {ui(lang).cta} <ArrowRight width={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/** hero: široka fotografija za zaglavlje teme; card: fotografija za uspravnu karticu. */
const TOPIC_PHOTO: Record<string, { hero: Photo; card: Photo; position?: string }> = {
  'auto-ohne-pickerl-verkaufen': { hero: PHOTOS.werkstattHalle, card: PHOTOS.pruefung, position: '50% 60%' },
  'auto-mit-motorschaden-verkaufen': { hero: PHOTOS.motorWerkzeug, card: PHOTOS.motorraum, position: '50% 40%' },
  'unfallauto-verkaufen': { hero: PHOTOS.karosserie, card: PHOTOS.unfall, position: '50% 50%' },
  'auto-mit-getriebeschaden-verkaufen': { hero: PHOTOS.schaltknauf, card: PHOTOS.schaltknauf, position: '50% 45%' },
  'auto-mit-hohem-kilometerstand-verkaufen': { hero: PHOTOS.tacho, card: PHOTOS.tacho, position: '50% 50%' },
  'altes-auto-verkaufen': { hero: PHOTOS.altesAuto, card: PHOTOS.altesAuto, position: '50% 50%' },
}
/** Fotografija za zaglavlje teme; s `lang` je alt-tekst u tom jeziku. */
export function topicHero(slug: string, lang: Lang = 'de') {
  const t = TOPIC_PHOTO[slug]
  return { photo: photoIn(t?.hero ?? PHOTOS.werkstatt, lang), position: t?.position }
}

export function DamageSection({ lang, exclude, title }: { lang: Lang; exclude?: string; title?: string }) {
  const t = T[lang]
  const others = topicsIn(lang).filter((x) => x.slug !== exclude)
  const list = others.slice(0, 3)
  const more = others.slice(3)
  return (
    <section className="py-20 md:py-28">
      <div className="wrap">
        <SectionTitle lang={lang} className="reveal" title={title ?? t.damageTitle} lead={t.damageLead} />
      </div>
      <div
        className={`mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-auto md:grid md:max-w-[1240px] md:gap-6 md:overflow-visible md:px-8 ${
          list.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {list.map((x, i) => {
          const card = photoIn(TOPIC_PHOTO[x.slug].card, lang)
          return (
            <Link
              key={x.slug}
              href={localHref(lang, `/${x.slug}`)}
              style={{ '--d': `${i * 90}ms` } as React.CSSProperties}
              className="reveal group relative block aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-[12px] bg-ink text-white md:w-auto"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 768px) 33vw, 80vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="display text-[28px]">{x.h1}</h3>
                <p className="mt-1.5 text-[15.5px] text-white/80">{x.teaser}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold">
                  {t.more} <ArrowRight width={17} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
      {more.length > 0 && (
        <div className="wrap mt-10 flex flex-col gap-3 text-[16.5px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <span className="text-ink/60">{t.alsoWelcome}</span>
          {more.map((x) => (
            <Link key={x.slug} href={localHref(lang, `/${x.slug}`)} className="group inline-flex items-center gap-1.5 font-semibold hover:text-rot">
              {topicShort(x, lang)}
              <ArrowRight width={16} className="text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-rot" />
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export function Regions({ lang, title, highlight }: { lang: Lang; title?: string; highlight?: string }) {
  const t = T[lang]
  return (
    <section className="border-t border-line">
      <div className="wrap py-20 md:py-28">
        <SectionTitle lang={lang} className="reveal" title={title ?? t.regionsTitle} lead={t.regionsLead} />
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="reveal">
            <AustriaMap highlight={highlight} labels />
            <p className="mt-3 text-[12px] text-muted">{t.mapCredit}</p>
          </div>
          <ul className="reveal grid content-start gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 [--d:120ms]">
            {STATES.map((s) => {
              const cities = citiesOf(s.slug)
              const stateName = placeName(s.slug, lang)
              return (
                <li key={s.slug} className="border-t border-line py-3.5">
                  <Link href={localHref(lang, `/autoankauf/${s.slug}`)} className="group flex items-center justify-between font-semibold hover:text-rot">
                    {stateName}
                    <ArrowRight width={16} className="text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-rot" />
                  </Link>
                  {cities.length > 0 && (
                    <p className="mt-0.5 text-[15px] text-ink/60">
                      {cities.map((c, i) => {
                        const cityName = placeName(c.slug, lang)
                        return (
                          <span key={c.slug}>
                            {i > 0 && ', '}
                            <Link href={localHref(lang, `/autoankauf/${c.slug}`)} className="hover:text-ink hover:underline">
                              {stateName === cityName ? t.city(cityName) : cityName}
                            </Link>
                          </span>
                        )
                      })}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Završni poziv: fotografija preko cijele širine, tekst lijevo. */
export function ContactBand({ lang, title }: { lang: Lang; title?: string }) {
  const t = T[lang]
  const bg = photoIn(PHOTOS.golfGti, lang)
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[66%]">
        <Image src={bg.src} alt={bg.alt} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover object-[50%_55%]" />
        <div className="absolute inset-0 max-lg:bg-[rgba(12,14,17,.78)] lg:bg-[linear-gradient(90deg,#121417_0%,rgba(18,20,23,.55)_28%,rgba(18,20,23,0)_55%)]" />
      </div>
      <div className="wrap py-24 md:py-32">
        <div className="reveal max-w-xl">
          <h2 className="display text-[40px] md:text-[56px]">{title ?? t.contactTitle}</h2>
          <p className="mt-4 text-[18px] leading-relaxed text-white/80">
            {t.contactText} <span className="whitespace-nowrap">{ui(lang).site.hours}</span>
            {t.contactTextEnd ? ` ${t.contactTextEnd}` : '.'}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={localHref(lang, '/auto-verkaufen')} className="btn btn-rot">
              {ui(lang).cta} <ArrowRight width={18} />
            </Link>
            <a href={`tel:${SITE.contact.phone}`} className="btn btn-ghost-dark tnum">
              <Phone width={18} height={18} /> {SITE.contact.phoneDisplay}
            </a>
            <a href={whatsappLink(t.whatsapp)} target="_blank" rel="noopener" className="btn btn-ghost-dark">
              <Whatsapp width={18} height={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
/** Glavni gumbi u tamnom hero-u podstranice. `href` je putanja bez jezičkog prefiksa. */
export function HeroActions({ lang, href = '/auto-verkaufen', label }: { lang: Lang; href?: string; label?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={localHref(lang, href)} className="btn btn-rot max-sm:flex-1">
        {label ?? ui(lang).cta} <ArrowRight width={18} />
      </Link>
      <a href={`tel:${SITE.contact.phone}`} className="btn btn-ghost-dark tnum max-sm:!px-4" aria-label={`${T[lang].call}: ${SITE.contact.phoneDisplay}`}>
        <Phone width={18} height={18} /> <span className="max-sm:hidden">{SITE.contact.phoneDisplay}</span>
      </a>
    </div>
  )
}

/** FAQ blok: naslov lijevo, pitanja desno. */
export function FaqSection({
  lang,
  title,
  children,
  more = true,
  border = true,
}: {
  lang: Lang
  title?: string
  children: React.ReactNode
  more?: boolean
  border?: boolean
}) {
  const t = T[lang]
  return (
    <section className={border ? 'border-t border-line' : ''}>
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div className="reveal">
          <SectionTitle lang={lang} title={title ?? t.faqTitle} />
          {more && (
            <Link href={localHref(lang, '/faq')} className="link mt-6 inline-block text-[16px]">
              {t.faqAll}
            </Link>
          )}
        </div>
        <div className="reveal [--d:100ms]">{children}</div>
      </div>
    </section>
  )
}

export function SourceList({ lang, sources, updated }: { lang: Lang; sources: { label: string; href: string }[]; updated?: string }) {
  const t = T[lang]
  return (
    <div className="border-t border-line pt-6 text-[15px]">
      <p className="font-semibold">{t.sources}</p>
      <ul className="mt-2 grid gap-1.5">
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener" className="text-ink/70 underline decoration-ink/25 underline-offset-[3px] hover:text-ink hover:decoration-ink">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      {updated && <p className="mt-4 text-[14px] text-muted">{t.updated(updated)}</p>}
    </div>
  )
}

export function TrustRow({ lang, dark = false }: { lang: Lang; dark?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-[15px] ${dark ? 'text-white/85' : 'text-ink/70'}`}>
      {T[lang].trust.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <Check width={17} height={17} className={dark ? 'text-white' : 'text-rot'} />
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Documents({ lang }: { lang: Lang }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {T[lang].docs.map((d) => (
        <li key={d.t} className="flex items-start gap-4 py-4">
          <Check width={20} height={20} className="mt-0.5 shrink-0 text-rot" />
          <p>
            <span className="font-semibold">{d.t}</span>
            <span className="block text-[15.5px] text-ink/65">{d.d}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}

export function PrivacyNote({ lang }: { lang: Lang }) {
  return (
    <p className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/70">
      <Lock width={18} height={18} className="mt-0.5 shrink-0 text-ink" />
      <span>{T[lang].privacyNote}</span>
    </p>
  )
}
