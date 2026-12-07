// Prikaz historije u jeziku panela. Detalji se čuvaju kao podaci (npr. `novo>ponuda`,
// `mi:9500`), a stariji zapisi kao gotov bosanski tekst, pa se prikazuju takvi kakvi jesu.
import type { AdminDict } from './i18n/admin'
import { statusLabel } from './vehicle'

const eur = (n: string | number) => `${Number(n).toLocaleString('de-AT')} €`

export function activityText(type: string, detail: string | null, t: AdminDict): { label: string; text: string } {
  const L = t.lang as 'bs' | 'de'
  const d = detail ?? ''
  const photos = (n: string) => {
    const k = Number(n)
    if (L === 'de') return `${n} ${k === 1 ? 'Foto' : 'Fotos'}`
    const few = k % 10 >= 2 && k % 10 <= 4 && !(k % 100 >= 12 && k % 100 <= 14)
    return `${n} ${k % 10 === 1 && k % 100 !== 11 ? 'fotografija' : few ? 'fotografije' : 'fotografija'}`
  }
  switch (type) {
    case 'created': {
      const n = d.match(/^(\d+)/)?.[1]
      return { label: t.act.createdLong, text: n ? photos(n) : d }
    }
    case 'status': {
      const m = d.match(/^(\w+)>(\w+)$/)
      return { label: t.act.statusLong, text: m ? `${statusLabel(m[1], L)} → ${statusLabel(m[2], L)}` : d }
    }
    case 'offer': {
      const side: Record<string, string> = { mi: t.offer.ours, prodavac: t.offer.counter, kupljeno: t.offer.bought, max: t.offer.max }
      let m = d.match(/^del:(\w+):(\d+)$/)
      if (m) return { label: t.act.offerLong, text: `${side[m[1]] ?? m[1]} ${eur(m[2])} · ${t.common.delete.toLowerCase()}` }
      m = d.match(/^max:(\d*)$/)
      if (m) return { label: t.act.offerLong, text: `${t.offer.max}: ${m[1] ? eur(m[1]) : '–'}` }
      m = d.match(/^(\w+):(\d+)(?:\|(.*))?$/)
      if (m) return { label: t.act.offerLong, text: `${side[m[1]] ?? m[1]}: ${eur(m[2])}${m[3] ? ` · ${m[3]}` : ''}` }
      return { label: t.act.offerLong, text: d }
    }
    case 'message': {
      const [ch, title] = d.split('|')
      const chan: Record<string, string> = { whatsapp: 'WhatsApp', sms: 'SMS', email: t.msg.email, copy: t.msg.copy }
      return { label: t.act.messageLong, text: [chan[ch] ?? ch, title].filter(Boolean).join(' · ') }
    }
    case 'photos':
      return { label: t.act.photosLong, text: /^\d+$/.test(d) ? photos(d) : d }
    case 'link':
      return { label: t.act.linkLong, text: '' }
    case 'note':
      return { label: t.act.noteLong, text: d }
    case 'viewed':
      return { label: t.act.viewedLong, text: d }
    case 'deleted': {
      const m = d.match(/^purge:(\d+)$/)
      if (m) return { label: t.act.deleted, text: L === 'de' ? `${m[1]} Anfragen älter als 12 Monate gelöscht` : `Obrisano ${m[1]} zahtjeva starijih od 12 mjeseci` }
      if (/^A\d{2}-\d+$/.test(d)) return { label: t.act.deleted, text: L === 'de' ? `Anfrage ${d} endgültig gelöscht` : `Zahtjev ${d} trajno obrisan` }
      return { label: t.act.deleted, text: d }
    }
    case 'user': {
      const m = d.match(/^([+-])(.+)$/)
      if (m) return { label: t.act.user, text: L === 'de' ? `Benutzer ${m[2]} ${m[1] === '+' ? 'hinzugefügt' : 'entfernt'}` : `${m[1] === '+' ? 'Dodan' : 'Uklonjen'} korisnik ${m[2]}` }
      return { label: t.act.user, text: d }
    }
    default:
      return { label: type, text: d }
  }
}
