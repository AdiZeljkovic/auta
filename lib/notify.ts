import 'server-only'
import { ADMIN_DICT, fill } from './i18n/admin'
import { confirmSeller, notifyAdmin, notifyAdminPhotos } from './mail'
import { sendPush } from './push'

type Lead = Parameters<typeof notifyAdmin>[0]

const log = (r: PromiseSettledResult<unknown>[]) => r.forEach((x) => x.status === 'rejected' && console.error('[notify]', x.reason))

/** Novi zahtjev: e-mail administratoru, potvrda prodavaču, push na uređaje. Ne blokira odgovor. */
export function onNewLead(lead: Lead, duplicates: string[]) {
  Promise.allSettled([
    notifyAdmin(lead, duplicates),
    confirmSeller(lead),
    sendPush((l) => {
      const t = ADMIN_DICT[l]
      const price = lead.preis ? `${lead.preis.toLocaleString('de-AT')} €` : t.list.askOffer
      return {
        title: `${duplicates.length ? '⚠ ' : ''}${fill(t.push.newLead, { ref: lead.ref })}`,
        body: `${lead.marke} ${lead.modell}, ${lead.ez_jahr} · ${lead.km.toLocaleString('de-AT')} km · ${price} · ${lead.plz} ${lead.ort}`,
        url: `/admin/zahtjevi/${lead.id}`,
        tag: `lead-${lead.id}`,
      }
    }),
  ]).then(log)
}

export function onNewPhotos(a: { id: number; ref: string; marke: string; modell: string }, n: number) {
  Promise.allSettled([
    notifyAdminPhotos(a, n),
    sendPush((l) => {
      const t = ADMIN_DICT[l]
      return {
        title: fill(t.push.newPhotos, { ref: a.ref }),
        body: fill(t.push.newPhotosBody, { n, vozilo: `${a.marke} ${a.modell}` }),
        url: `/admin/zahtjevi/${a.id}`,
        tag: `fotos-${a.id}`,
      }
    }),
  ]).then(log)
}
