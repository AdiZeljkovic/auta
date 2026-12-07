import type { Block } from './ratgeber'

export type ArticleText = {
  title: string
  h1: string
  short: string
  lead: string
  description: string
  blocks: Block[]
}

export const ARTICLES_BS: Record<string, ArticleText> = {
  'auto-abmelden': {
    title: 'Odjava auta u Austriji – postupak, dokumenti, troškovi',
    h1: 'Odjava auta u Austriji',
    short: 'Gdje, s kojim dokumentima i šta se dešava s registarskim tablicama.',
    lead: 'Gdje možete odjaviti svoj auto, šta trebate ponijeti i šta se dešava s registarskim tablicama i Zulassungsscheinom (saobraćajnom dozvolom).',
    description: 'Odjava auta u Austriji: u bilo kojoj Zulassungsstelle i bez taksi. Koji dokumenti Vam trebaju i šta se dešava s registarskim tablicama.',
    blocks: [
      {
        h: 'Gdje mogu odjaviti auto?',
        p: [
          'U bilo kojoj Zulassungsstelle (ured za registraciju) u Austriji. Dakle, ne morate ići tamo gdje je auto registrovan. Urede za registraciju naći ćete kod osiguravajućih kuća za motorna vozila.',
        ],
      },
      {
        h: 'Koliko košta odjava?',
        p: ['Ništa. Za odjavu se ne plaćaju nikakve takse.'],
      },
      {
        h: 'Ovi dokumenti Vam trebaju',
        list: [
          'Službeni lični dokument s fotografijom',
          'Zulassungsbescheinigung (saobraćajna dozvola), dio I i dio II',
          'Dokaz o homologaciji, na primjer Typenschein',
          'Obje registarske tablice',
          'Punomoć, ako neko drugi odjavljuje auto umjesto Vas',
        ],
        check: true,
        p: ['Ako niste sigurni, isplati se kratko nazvati Zulassungsstelle prije nego što krenete.'],
      },
      {
        h: 'Šta se dešava s registarskim tablicama?',
        p: [
          'Registarske tablice predajete prilikom odjave i one se poništavaju. Ako kasnije želite ponovo koristiti svoju registarsku oznaku, možete je dati rezervisati do dvanaest mjeseci.',
        ],
      },
      {
        h: 'A šta je sa saobraćajnom dozvolom?',
        p: [
          'Dio I saobraćajne dozvole ostaje kod Vas nakon odjave, s potvrdom o odjavi. Saobraćajne dozvole u formatu bankovne kartice pritom se buše.',
        ],
      },
      {
        h: 'Bez tablica auto ne smije na javni put',
        p: [
          'Odjavljeni auto bez registarskih tablica ne smije ostati parkiran na javnom putu. Unaprijed razjasnite gdje će auto stajati do primopredaje, na primjer u garaži ili na privatnom parking mjestu.',
        ],
      },
      {
        h: 'Odjava pri prodaji nama',
        p: ['Kada i ko odjavljuje auto, dogovaramo s Vama prilikom prodaje. Tako ništa ne morate obavljati dvaput.'],
      },
    ],
  },
  'kaufvertrag-auto': {
    title: 'Kupoprodajni ugovor (Kaufvertrag) za auto – šta u njega spada',
    h1: 'Kupoprodajni ugovor (Kaufvertrag) pri prodaji auta',
    short: 'Šta treba pisati u ugovoru i gdje ćete naći obrazac.',
    lead: 'Pisani kupoprodajni ugovor donosi jasnoću objema stranama. Šta u njega spada, na šta trebate paziti kao privatno lice i gdje ćete naći obrazac.',
    description: 'Kupoprodajni ugovor za privatnu prodaju auta u Austriji: šta u njega spada, isključenje odgovornosti za nedostatke, vrijeme primopredaje i obrazac ugovora od ÖAMTC-a.',
    blocks: [
      {
        h: 'Zašto pismeno?',
        p: [
          'Tada je crno na bijelo zapisano ko je šta prodao, po kojoj cijeni i u kakvom stanju. To sprječava sporove nakon primopredaje.',
          'Kupcu je Kaufvertrag osim toga potreban kada auto registruje na sebe. Uz to mu trebaju važeći nalaz pregleda po §57a, ako je potreban, dokaz o homologaciji i potvrda o osiguranju.',
        ],
      },
      {
        h: 'Ovo treba biti u ugovoru',
        list: [
          'Ime, adresa i datum rođenja prodavca i kupca',
          'Marka, model, broj šasije i registarska oznaka',
          'Datum prve registracije i kilometraža pri primopredaji',
          'Kupoprodajna cijena i način plaćanja',
          'Poznata oštećenja i nedostaci',
          'Predani dokumenti, ključevi i dodatna oprema',
          'Datum i vrijeme primopredaje',
          'Potpisi obiju strana',
        ],
        check: true,
      },
      {
        h: 'Oštećenja otvoreno navedite u ugovoru',
        p: ['Ono što znate o oštećenjima i nedostacima, treba biti u ugovoru. Jasno opisan nedostatak bolji je za obje strane od iznenađenja nakon prodaje.'],
      },
      {
        h: 'Odgovornost za nedostatke kao privatno lice',
        p: ['Ako prodajete privatno, možete isključiti odgovornost za nedostatke (Gewährleistung). To bi trebalo izričito pisati u ugovoru.'],
      },
      {
        h: 'Obrazac od ÖAMTC-a',
        p: ['ÖAMTC (austrijski auto-moto klub) nudi obrazac ugovora za kupoprodaju između privatnih lica. Sadrži sva važna polja i dobra je osnova. Link ćete naći ispod, kod izvora.'],
      },
      {
        h: 'Pri prodaji nama',
        p: ['Kaufvertrag sastavljamo zajedno s Vama prilikom primopredaje i prolazimo ga tačku po tačku, prije nego što novac i ključevi promijene vlasnika.'],
      },
    ],
  },
  'checkliste-auto-verkaufen': {
    title: 'Kontrolna lista: prodaja auta u Austriji',
    h1: 'Kontrolna lista za prodaju auta',
    short: 'Dokumenti, priprema, fotografije, primopredaja. Za štikliranje.',
    lead: 'Od dokumenata do odjave: na šta trebate misliti kada prodajete svoj auto. Za štikliranje, tačku po tačku.',
    description: 'Kontrolna lista za prodaju auta u Austriji: dokumenti, priprema, fotografije, Pickerl, Kaufvertrag, primopredaja i odjava na jednom mjestu.',
    blocks: [
      {
        h: 'Pripremite dokumente',
        list: [
          'Zulassungsbescheinigung (saobraćajna dozvola), dio I i dio II',
          'Typenschein odnosno dokaz o homologaciji',
          'Posljednji nalaz pregleda po §57a s listom nedostataka',
          'Servisna knjižica i računi iz servisa',
          'Svi ključevi, kartica s kodom, adapter za sigurnosne vijke na felgama',
        ],
        check: true,
      },
      {
        h: 'Pripremite auto',
        list: [
          'Očistiti iznutra i izvana',
          'Izvaditi lične stvari, i iz pretinca za rukavice i prtljažnika',
          'Izbrisati uparene mobitele i sačuvane adrese u navigaciji',
          'Zapisati poznata oštećenja, da se ništa ne zaboravi',
        ],
        check: true,
      },
      {
        h: 'Napravite fotografije',
        list: [
          'Po dnevnom svjetlu i s malo razmaka',
          'Prednji i zadnji dio ukoso, obje strane',
          'Unutrašnjost naprijed i pozadi',
          'Instrument tabla s kilometražom',
          'Svako oštećenje izbliza',
        ],
        check: true,
        p: [
          'Za javni oglas ÖAMTC (austrijski auto-moto klub) savjetuje da registarsku oznaku na fotografijama učinite nečitljivom. Kod upita nama to nije potrebno, jer fotografije vidi samo naš tim.',
        ],
      },
      {
        h: 'Provjerite Pickerl',
        p: [
          'Važeći Pickerl (tehnički pregled po §57a) olakšava prodaju privatnim kupcima, ali za prodaju nije obavezan. Pregled je trenutno moguć od mjesec dana prije do četiri mjeseca nakon probušenog mjeseca. Prema ÖAMTC-u, od 19. maja 2027. mijenjaju se intervali i rokovi.',
        ],
      },
      {
        h: 'Prodaja i primopredaja',
        list: [
          'Pisani Kaufvertrag (kupoprodajni ugovor) s datumom i vremenom primopredaje',
          'Riješiti plaćanje prije predaje ključeva',
          'Predati dokumente i sve ključeve',
          'Odjaviti auto i predati registarske tablice',
        ],
        check: true,
      },
    ],
  },
}
