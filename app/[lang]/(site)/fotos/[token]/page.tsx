import type { Metadata } from 'next'
import Link from 'next/link'
import { Camera, Lock, Mail, Phone, Whatsapp } from '@/components/Icons'
import { PhotoUpload } from '@/components/PhotoUpload'
import { anfrageByToken } from '@/lib/anfragen'
import { photoShotsIn } from '@/lib/i18n/content'
import { href, isLang, type Lang } from '@/lib/i18n/lang'
import { SITE, whatsappLink } from '@/lib/site'
import { MAX_TOTAL_PHOTOS } from '@/lib/vehicle'

// Javna stranica iz linka koji šaljemo prodavcu: naknadno slanje fotografija uz postojeći upit.
export const dynamic = 'force-dynamic'
export const dynamicParams = true

type Props = { params: Promise<{ lang: string; token: string }> }

const T = {
  de: {
    title: 'Weitere Fotos senden',
    lead: (first: string) =>
      `${first ? `Hallo ${first}, hier` : 'Hier'} können Sie zu Ihrer Anfrage weitere Fotos hochladen. Je mehr wir von Ihrem Fahrzeug sehen, desto genauer wird unser Angebot.`,
    request: 'Ihre Anfrage',
    ref: 'Anfragenummer',
    shots: 'Diese Motive helfen uns am meisten',
    tip: 'Am besten bei Tageslicht und mit dem ganzen Fahrzeug im Bild. Schäden bitte zusätzlich aus der Nähe.',
    privacy: 'Die Fotos sieht nur unser Team. Sie werden nicht veröffentlicht.',
    gone: {
      title: 'Dieser Link ist nicht mehr gültig',
      text: 'Der Link ist abgelaufen oder die Anfrage ist bereits abgeschlossen. Melden Sie sich gerne bei uns, wir helfen Ihnen weiter.',
      wa: 'WhatsApp',
      waText: 'Hallo, ich möchte Fotos zu meiner Anfrage senden.',
      offer: 'Oder Fahrzeug neu anbieten',
    },
  },
  bs: {
    title: 'Pošaljite još fotografija',
    lead: (first: string) =>
      `${first ? `Zdravo ${first}, ovdje` : 'Ovdje'} možete dodati još fotografija uz Vaš upit. Što više vidimo od Vašeg vozila, to je naša ponuda tačnija.`,
    request: 'Vaš upit',
    ref: 'Broj upita',
    shots: 'Ovi snimci nam najviše pomažu',
    tip: 'Najbolje po dnevnom svjetlu, s cijelim vozilom u kadru. Oštećenja snimite i izbliza.',
    privacy: 'Fotografije vidi samo naš tim. Ne objavljujemo ih.',
    gone: {
      title: 'Ovaj link više ne važi',
      text: 'Link je istekao ili je upit već zatvoren. Javite nam se, rado ćemo Vam pomoći.',
      wa: 'WhatsApp',
      waText: 'Zdravo, želim poslati fotografije uz svoj upit.',
      offer: 'Ili ponudite vozilo ponovo',
    },
  },
}

const langOf = (l: string): Lang => (isLang(l) ? l : 'de')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return {
    title: T[langOf(lang)].title,
    robots: { index: false, follow: false },
    // Token je u adresi: ne šaljemo ga dalje u Referer zaglavlju, i bez canonical/hreflang.
    referrer: 'no-referrer',
    alternates: { canonical: null, languages: {} },
  }
}

export default async function FotosPage({ params }: Props) {
  const { lang: l, token } = await params
  const lang = langOf(l)
  const t = T[lang]
  const a = anfrageByToken(token)

  if (!a) {
    return (
      <section className="bg-paper">
        <div className="wrap pb-20 pt-8 md:pb-28 md:pt-12">
          <div className="card max-w-3xl p-8 md:p-12">
            <h1 className="display text-[36px] sm:text-[44px]">{t.gone.title}</h1>
            <p className="mt-4 text-[18px] leading-relaxed text-ink/75">{t.gone.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${SITE.contact.phone}`} className="btn btn-ink">
                <Phone width={18} height={18} /> <span className="tnum">{SITE.contact.phoneDisplay}</span>
              </a>
              <a href={whatsappLink(t.gone.waText)} target="_blank" rel="noopener" className="btn btn-ghost">
                <Whatsapp width={18} height={18} /> {t.gone.wa}
              </a>
              <a href={`mailto:${SITE.contact.email}`} className="btn btn-ghost">
                <Mail width={18} height={18} /> {SITE.contact.email}
              </a>
            </div>
            <p className="mt-8 text-[15px]">
              <Link href={href(lang, '/auto-verkaufen')} className="font-semibold underline decoration-rot underline-offset-4">
                {t.gone.offer}
              </Link>
            </p>
          </div>
        </div>
      </section>
    )
  }

  const first = (a.name ?? '').trim().split(/\s+/)[0] ?? ''
  const vehicle = `${a.marke === 'Andere' ? '' : a.marke ?? ''} ${a.modell ?? ''}`.trim()
  const shots = photoShotsIn(lang)

  return (
    <section className="bg-paper">
      <div className="wrap pb-20 pt-8 md:pb-28 md:pt-12">
        <div className="mb-8 max-w-3xl">
          <h1 className="display text-[40px] sm:text-[52px]">{t.title}</h1>
          <p className="mt-3 text-[18px] leading-relaxed text-ink/75">{t.lead(first)}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="card p-6 md:p-10">
            <PhotoUpload token={token} room={MAX_TOTAL_PHOTOS - a.fotoCount} />
          </div>

          <aside>
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="card p-5">
                <p className="text-[14px] text-muted">{t.request}</p>
                {vehicle && <p className="mt-0.5 text-[20px] font-semibold leading-tight">{vehicle}</p>}
                <dl className="mt-4 border-t border-line pt-2 text-[15px]">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-muted">{t.ref}</dt>
                    <dd className="tnum font-medium">{a.ref}</dd>
                  </div>
                </dl>
              </div>

              <div className="card p-5">
                <p className="flex items-center gap-2 text-[15px] font-semibold">
                  <Camera width={18} /> {t.shots}
                </p>
                <ol className="mt-3 space-y-1.5 text-[14.5px] text-ink/75">
                  {shots.map((s, i) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="tnum grid size-5 shrink-0 place-items-center rounded-full bg-paper text-[10px] font-bold">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 border-t border-line pt-4 text-[14.5px] leading-relaxed text-ink/70">{t.tip}</p>
              </div>

              <p className="flex items-start gap-3 px-1 text-[14.5px] leading-relaxed text-ink/70">
                <Lock width={18} height={18} className="mt-0.5 shrink-0 text-ink" />
                <span>{t.privacy}</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
