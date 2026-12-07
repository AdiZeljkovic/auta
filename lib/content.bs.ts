import type { QA } from './content'

export const FAQ_BS: QA[] = [
  {
    q: 'Da li me upit nešto košta?',
    a: 'Ne. Slanje podataka o Vašem vozilu je besplatno i potpuno neobavezujuće. Tek nakon naše ponude odlučujete da li želite prodati.',
  },
  {
    q: 'Da li će moj auto biti negdje javno oglašen?',
    a: 'Ne. Vaše podatke i fotografije vidimo isključivo mi. Nema javnog oglasa, nema prikaza u internet pretraživačima i ništa se ne prosljeđuje trećim licima.',
  },
  {
    q: 'Koje automobile otkupljujete?',
    a: 'U principu sve marke i modele, i vozila s velikom kilometražom, bez važećeg Pickerla (tehnički pregled po §57a), s oštećenjem od nesreće, kvarom motora ili mjenjača. Jednostavno opišite stanje što iskrenije možete.',
  },
  {
    q: 'Koliko brzo se javljate?',
    a: 'Obično u roku od 24 sata. Javljamo se na način koji izaberete u formularu: pozivom, putem WhatsAppa, SMS-om ili e-mailom.',
  },
  {
    q: 'Da li se moram registrovati ili instalirati aplikaciju?',
    a: 'Ne. Formular radi direktno u internet pregledniku, na mobitelu jednako kao na računaru. Korisnički račun nije potreban.',
  },
  {
    q: 'Koje fotografije trebam učitati?',
    a: 'Najbolje po dnevnom svjetlu: prednji i zadnji dio ukoso, obje strane, unutrašnjost naprijed i pozadi, instrument tablu s kilometražom i sva oštećenja izbliza. Moguće je do 15 fotografija. Prilikom učitavanja automatski se smanjuju.',
  },
  {
    q: 'Da li je moja željena cijena obavezujuća?',
    a: 'Ne. Željena cijena nam pomaže da procijenimo Vaša očekivanja. Polje možete ostaviti i prazno ako radije želite dobiti našu ponudu.',
  },
  {
    q: 'Kako izgleda sama prodaja?',
    a: 'Ako Vam naša ponuda odgovara, sve ostalo dogovaramo direktno s Vama: pregled vozila, pisani Kaufvertrag (kupoprodajni ugovor), primopredaju i plaćanje. Preko same web stranice ništa se ne kupuje niti plaća.',
  },
  {
    q: 'Koje dokumente trebam pripremiti?',
    a: 'Zulassungsschein (saobraćajna dozvola), Typenschein (ako postoji), posljednji nalaz pregleda po §57a (Pickerl), servisnu knjižicu odnosno račune te sve ključeve. Za sam upit Vam još ne trebaju nikakvi dokumenti.',
  },
  {
    q: 'Šta se dešava s mojim podacima?',
    a: 'Vaše podatke koristimo isključivo da obradimo Vaš upit i da Vas kontaktiramo. Prijenos je šifrovan, a na Vaš zahtjev podatke brišemo u bilo kojem trenutku. Detalje ćete naći u Izjavi o zaštiti podataka.',
  },
]

export type TopicText = {
  title: string
  h1: string
  lead: string
  description: string
  sections: { h: string; p: string }[]
  faq: QA[]
  teaser: string
}

export const TOPICS_BS: Record<string, TopicText> = {
  'auto-ohne-pickerl-verkaufen': {
    title: 'Prodaja auta bez Pickerla – otkup u cijeloj Austriji',
    h1: 'Prodaja auta bez Pickerla',
    lead: 'Pickerl (tehnički pregled po §57a) je istekao ili vozilo nije prošlo pregled? To ne mora postati skup problem. Ponudite nam svoje vozilo online, i bez važeće naljepnice Pickerl.',
    description: 'Pickerl istekao ili vozilo nije prošlo pregled po §57a? Ponudite auto bez Pickerla online: besplatno, neobavezujuće, bez javnog oglasa.',
    sections: [
      {
        h: 'Zašto je auto bez Pickerla teško prodati',
        p: 'Bez važeće naljepnice Pickerl prema §57a KFG vozilo se nakon isteka tolerancijskog roka više ne smije voziti na javnim putevima. To odbija privatne kupce: nema probne vožnje, troškovi popravka su nejasni, potreban je prevoz. Zato mnogi oglasi ostaju online sedmicama.',
      },
      {
        h: 'Popraviti ili prodati?',
        p: 'Kada je lista nedostataka duga, troškovi popravka često su veći od dodatne vrijednosti koju donosi novi Pickerl. Iskrena prodaja u trenutnom stanju tada je najčešće ekonomski bolje rješenje, bez rizika u servisu i bez ulaganja unaprijed.',
      },
      {
        h: 'Rokovi za Pickerl',
        p: 'Periodični pregled trenutno je moguć od mjesec dana prije do četiri mjeseca nakon mjeseca koji je probušen na naljepnici. Prema ÖAMTC-u (austrijski auto-moto klub), intervali i rokovi mijenjaju se od 19. maja 2027. Ko ionako želi prodati auto, ne mora prije toga raditi novi Pickerl.',
      },
      {
        h: 'Kako ponuditi auto bez Pickerla',
        p: 'U formularu navedite da je Pickerl istekao i, ako ga imate, učitajte fotografiju posljednjeg nalaza s listom nedostataka. Što su podaci precizniji, to je naša ponuda realnija. Kako će vozilo biti preuzeto odnosno prevezeno, dogovaramo direktno s Vama.',
      },
    ],
    faq: [
      { q: 'Da li uopšte smijem prodati auto bez Pickerla?', a: 'Da. Prodaja je dozvoljena. Samo vožnja na javnim putevima nakon isteka tolerancijskog roka više nije dozvoljena. Nedostatke biste trebali otvoreno predočiti kupcu.' },
      { q: 'Da li Vam treba posljednji nalaz?', a: 'Mnogo pomaže, ali nije uslov. Fotografija liste nedostataka dovoljna je za prvu procjenu.' },
    ],
    teaser: 'Pickerl je istekao ili vozilo nije prošlo pregled po §57a.',
  },
  'auto-mit-motorschaden-verkaufen': {
    title: 'Prodaja auta s kvarom motora – besplatan upit',
    h1: 'Prodaja auta s kvarom motora',
    lead: 'Zaribani klip, brtva glave motora, lanac razvoda ili turbo: kvar motora je neugodan, ali Vaš auto i dalje ima vrijednost. Ponudite nam ga u trenutnom stanju.',
    description: 'Prodaja auta s kvarom motora: pošaljite podatke o vozilu i fotografije online i dobijte ličnu ponudu. Bez oglasa, bez popravka, bez ulaganja unaprijed.',
    sections: [
      {
        h: 'Popravak se često ne isplati',
        p: 'Zamjenski motor ili generalni remont brzo koštaju nekoliko hiljada eura, kod starijih vozila više nego što auto nakon toga vrijedi. Umjesto da ulažete u skup popravak, vozilo možete prodati takvo kakvo jeste.',
      },
      {
        h: 'Šta nam treba za procjenu',
        p: 'Opišite simptome: da li se motor još pali? Čuju li se zvukovi, ima li dima, gubitka ulja ili rashladne tečnosti? Postoji li već dijagnoza ili predračun iz servisa? Dodatno pomažu fotografije motornog prostora i instrument table s upaljenim kontrolnim lampicama.',
      },
      {
        h: 'Iskrenost se isplati',
        p: 'Jasno opisan kvar za nas nije problem. Iznenađenja prilikom pregleda jesu. Ko otvoreno kaže šta je pokvareno, dobija ponudu koja i ostaje na snazi.',
      },
    ],
    faq: [
      { q: 'Da li otkupljujete i automobile koji se više uopšte ne pale?', a: 'Da, možete nam ponuditi i vozila koja nisu u voznom stanju. U formularu kod stanja izaberite „Neispravno / nije u voznom stanju“.' },
      { q: 'Da li moram kvar prethodno dati na dijagnostiku?', a: 'Ne. Dijagnoza iz servisa pomaže, ali nije potrebna. Jednostavno opišite šta ste primijetili.' },
    ],
    teaser: 'Zaribani klip, lanac razvoda, turbo ili brtva glave motora.',
  },
  'unfallauto-verkaufen': {
    title: 'Prodaja havarisanog auta – otkup vozila nakon nesreće u Austriji',
    h1: 'Prodaja havarisanog auta',
    lead: 'Oštećen lim, totalna šteta prema osiguranju ili samo udubljenje s posljedicama? Ponudite nam svoje havarisano vozilo online, s fotografijama oštećenja i bez javnog oglasa.',
    description: 'Prodaja havarisanog auta u Austriji: učitajte fotografije oštećenja i dobijte neobavezujuću ponudu. Besplatno, diskretno, bez javnog oglasa.',
    sections: [
      {
        h: 'Privatna prodaja havarisanog auta je naporna',
        p: 'Kod havarisanih vozila na male oglase javljaju se uglavnom lovci na jeftine prilike s preniskim ponudama. Tu su i pregledi vozila, rasprave o visini štete i pitanje kako se auto uopšte može pomjeriti.',
      },
      {
        h: 'Fotografije su ovdje ključne',
        p: 'Fotografišite oštećenje iz više uglova i izbliza, a uz to i cijelo vozilo sa svih strana. Ako imate: fotografiju nalaza vještaka ili predračuna. Tako možemo realno procijeniti štetu.',
      },
      {
        h: 'Nakon nesreće: prvo razjasniti, onda prodati',
        p: 'Prije prodaje razjasnite postupak sa svojim osiguranjem odnosno s osiguranjem druge strane, na primjer da li vještak još mora pogledati vozilo. Nakon toga ništa ne stoji na putu prodaji.',
      },
    ],
    faq: [
      { q: 'Da li otkupljujete i vozila s totalnom štetom?', a: 'Možete nam ponuditi i vozila s ekonomskom totalnom štetom. Da li ćemo kupiti i po kojoj cijeni, zavisi od vozila i oštećenja.' },
      { q: 'Da li auto mora biti u voznom stanju?', a: 'Ne. U formularu navedite da li je vozilo u voznom stanju. Sve ostalo dogovaramo direktno s Vama.' },
    ],
    teaser: 'Od oštećenja lima do ekonomske totalne štete.',
  },
  'auto-mit-getriebeschaden-verkaufen': {
    title: 'Prodaja auta s kvarom mjenjača – bez popravka',
    h1: 'Prodaja auta s kvarom mjenjača',
    lead: 'Brzina koja više ne ulazi, trzanje pri polasku ili automatik u režimu nužde: kvarovi mjenjača su skupi. Ponudite nam svoj auto takav kakav jeste.',
    description: 'Prodaja auta s kvarom mjenjača: manuelni, automatski ili s dvostrukim kvačilom. Pošaljite fotografije i podatke online i dobijte ponudu, bez oglasa.',
    sections: [
      {
        h: 'Tipični znakovi',
        p: 'Zvukovi pri mijenjanju brzina, brzina koja iskače ili se teško ubacuje, trzanje pri polasku, režim nužde kod automatika ili dvostrukog kvačila, ulje ispod mjenjača. Često su zahvaćeni i kvačilo ili dvomaseni zamajac.',
      },
      {
        h: 'Popraviti ili prodati?',
        p: 'Remont mjenjača ili zamjenski mjenjač, zavisno od izvedbe, može koštati nekoliko hiljada eura. Kod starijih automobila to je rijetko u srazmjeri s vrijednošću vozila. Prodaja u trenutnom stanju štedi Vam ulaganje unaprijed i rizik da se nakon popravka pojavi sljedeći kvar.',
      },
      {
        h: 'Šta nam treba za procjenu',
        p: 'Manuelni ili automatski mjenjač, od kada problem postoji, da li auto još vozi i, ako imate, dijagnozu ili predračun iz servisa. Kratak video sa zvukom slobodno nam možete poslati putem WhatsAppa.',
      },
    ],
    faq: [
      { q: 'Da li otkupljujete i automobile s neispravnim automatskim mjenjačem?', a: 'Da. Bilo da je manuelni mjenjač, automatik s hidrauličnim pretvaračem ili dvostruko kvačilo: opišite kvar i u formularu kod oštećenja izaberite „Kvar mjenjača“.' },
      { q: 'Auto još vozi, samo mijenjanje brzina zapinje. Trebam li ipak poslati upit?', a: 'Rado. I problemi koji tek počinju spadaju u opis. Tako će naša ponuda vrijediti i prilikom pregleda.' },
    ],
    teaser: 'Manuelni, automatski ili s dvostrukim kvačilom, i s kvarom kvačila.',
  },
  'auto-mit-hohem-kilometerstand-verkaufen': {
    title: 'Prodaja auta s velikom kilometražom – bez oglasa',
    h1: 'Prodaja auta s velikom kilometražom',
    lead: '200.000 kilometara i više često odbija privatne kupce. Nas ne. Dobro održavani automobili još dugo voze, a i inače Vaše vozilo ima vrijednost.',
    description: 'Prodaja auta s velikom kilometražom: i preko 200.000 km. Pošaljite upit online i dobijte ličnu ponudu, besplatno i bez javnog oglasa.',
    sections: [
      {
        h: 'Zašto se auta s puno kilometara teško prodaju privatno',
        p: 'Na portalima za polovne automobile mnogi kupci filtriraju po kilometraži. Iznad određene granice Vaš oglas se uopšte više ne pojavljuje, a ko se ipak javi, uglavnom želi oboriti cijenu.',
      },
      {
        h: 'Šta ipak održava vrijednost',
        p: 'Potpuna servisna knjižica, računi za veće servise poput remena razvoda ili kvačila, važeći Pickerl (tehnički pregled po §57a) i njegovana unutrašnjost. Napišite to u formular, uzimamo to u obzir u našoj ponudi.',
      },
      {
        h: 'Ispravno navedite kilometražu',
        p: 'Navedite kilometražu koja trenutno stoji na instrument tabli i učitajte njenu fotografiju. Ako je brzinomjer nekada mijenjan, molimo Vas da i to napišete.',
      },
    ],
    faq: [
      { q: 'Postoji li gornja granica kilometraže?', a: 'Ne. Možete nam ponuditi automobile s bilo kojom kilometražom. Kakva će biti naša ponuda, zavisi od ukupnog stanja.' },
      { q: 'Nemam potpunu servisnu knjižicu. Da li je to problem?', a: 'Ne. Računi ili bilješke o servisima pomažu, ali nisu uslov.' },
    ],
    teaser: 'Puno kilometara, ali dobro održavan. I daleko preko 200.000 km.',
  },
  'altes-auto-verkaufen': {
    title: 'Prodaja starog auta – otkup starijih vozila u Austriji',
    h1: 'Prodaja starog auta',
    lead: 'Auto je star 15 ili 20 godina, mjesecima stoji u garaži ili Vam jednostavno više ne treba? Ponudite nam ga prije nego što dodatno izgubi na vrijednosti.',
    description: 'Prodaja starog auta u Austriji: i odjavljenog, dugo neupotrebljavanog ili bez Pickerla. Besplatan upit online, bez javnog oglasa.',
    sections: [
      {
        h: 'Kad auto samo stoji',
        p: 'Drugi auto u garaži, auto roditelja ili vozilo iz ostavštine: što duže auto stoji, to više trpe akumulator, gume i kočnice. Brza prodaja je često najbolje rješenje.',
      },
      {
        h: 'I bez Pickerla i s nedostacima',
        p: 'Hrđa, umoran motor ili duga lista nedostataka s posljednjeg Pickerla (tehnički pregled po §57a) kod starijih automobila su uobičajeni. Opišite ono što znate. Ono što ne znate, razjasnit ćemo prilikom pregleda.',
      },
      {
        h: 'Prikupljanje dokumenata',
        p: 'Zulassungsschein (saobraćajna dozvola), Typenschein i stari nalazi pregleda kod starijih automobila često su razbacani na sve strane. Za upit Vam ništa od toga ne treba, za prodaju da. Naša kontrolna lista pomaže pri prikupljanju.',
      },
    ],
    faq: [
      { q: 'Da li otkupljujete i automobile koji su već dugo odjavljeni?', a: 'Da, možete nam ponuditi i odjavljena vozila. U opisu napišite koliko dugo auto već stoji.' },
      { q: 'Da li se upit za veoma star auto uopšte isplati?', a: 'To zavisi od modela i stanja. Upit ne košta ništa, a odluku donosite tek nakon naše ponude.' },
    ],
    teaser: '15 godina i stariji, dugo stajao ili već odjavljen.',
  },
}

export const PHOTO_SHOTS_BS: string[] = [
  'Prednji dio ukoso',
  'Zadnji dio ukoso',
  'Lijeva strana',
  'Desna strana',
  'Unutrašnjost naprijed',
  'Zadnja sjedišta / prtljažnik',
  'Brzinomjer s kilometražom',
  'Oštećenja izbliza',
]
