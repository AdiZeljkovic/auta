// Bosanski prijevod lokalnih landing stranica (ključ = slug iz lib/locations.ts).
// `areas` se ne prevode (nazivi okruga i mjesta ostaju na njemačkom).

export type LocationText = { name: string; inName: string; intro: string; local: string }

export const LOCATIONS_BS: Record<string, LocationText> = {
  // ——— Savezne pokrajine ———
  wien: {
    name: 'Beč',
    inName: 'u Beču',
    intro: 'Želite prodati auto u Beču, bez oglasa i bez nepoznatih ljudi pred Vašim vratima? Pošaljite nam podatke o vozilu i fotografije, a mi ćemo Vam se lično javiti s ponudom.',
    local: 'Bilo da je riječ o zoni s Parkpickerlom u 7. okrugu ili o garaži u Floridsdorfu: u Beču mnogi automobili više stoje nego što se voze. Upravo tada se prodaja isplati, prije nego što Vas osiguranje, porez i Pickerl koštaju još novca. Primamo upite iz sva 23 okruga.',
  },
  niederoesterreich: {
    name: 'Donja Austrija',
    inName: 'u Donjoj Austriji',
    intro: 'Otkup auta u Donjoj Austriji, od Weinviertela do Industrieviertela. Pošaljite podatke o vozilu online, priložite fotografije i to je sve. Bez javnog oglasa i bez niza termina za razgledanje.',
    local: 'U površinski najvećoj saveznoj pokrajini putevi su dugi, a zainteresovani kupci iz malih oglasa rijetko dolaze na razgledanje čak do Waldviertela. Kod nas sve šaljete online, mi pregledamo Vaše vozilo na osnovu fotografija i javljamo Vam se direktno.',
  },
  oberoesterreich: {
    name: 'Gornja Austrija',
    inName: 'u Gornjoj Austriji',
    intro: 'Želite prodati auto u Gornjoj Austriji? Bilo da ste iz Mühlviertela, Innviertela, Hausruckviertela ili Traunviertela: pošaljite upit online, a mi ćemo Vam se lično javiti.',
    local: 'U Gornjoj Austriji mnogi svaki dan putuju na posao, pa mnogi automobili ovdje imaju natprosječno mnogo kilometara na brojaču. Za nas to nije prepreka: procjenjujemo cijelo vozilo, a ne samo kilometražu.',
  },
  'salzburg-land': {
    name: 'Salzburg (pokrajina)',
    inName: 'u pokrajini Salzburg',
    intro: 'Otkup auta u pokrajini Salzburg: Flachgau, Tennengau, Pongau, Pinzgau i Lungau. Jednostavno pošaljite podatke i fotografije online, bez oglasa.',
    local: 'Između planina i strmih planinskih cesta automobili u pokrajini Salzburg su itekako opterećeni: zimska vožnja, so na cestama, usponi. Tragovi toga su normalni. Opišite stanje iskreno, pa će i ponuda biti realna.',
  },
  steiermark: {
    name: 'Štajerska',
    inName: 'u Štajerskoj',
    intro: 'Prodajte auto u Štajerskoj, od Graza do Gornje Štajerske. Upit s fotografijama za nekoliko minuta, bez javnog oglasa.',
    local: 'Štajerska je zemlja automobila: u Grazu, u četvrti Liebenau, vozila se proizvode već decenijama, a od doline Mur-Mürz do Južne Štajerske auto je u svakodnevnom životu nezamjenjiv. Primamo vozila iz svih krajeva pokrajine.',
  },
  tirol: {
    name: 'Tirol',
    inName: 'u Tirolu',
    intro: 'Otkup auta u Sjevernom i Istočnom Tirolu. Pošaljite podatke o vozilu i fotografije online, a mi ćemo Vam se lično javiti s ponudom.',
    local: 'Pogon na sva četiri točka, kuka za prikolicu, zimske gume: automobili iz Tirola su često dobro opremljeni. Navedite dodatnu opremu u obrascu, jer ona utiče na procjenu. Dobrodošla su i vozila iz bočnih dolina i iz Istočnog Tirola.',
  },
  kaernten: {
    name: 'Koruška',
    inName: 'u Koruškoj',
    intro: 'Želite prodati auto u Koruškoj? Od jezera Wörthersee do doline Lavanttal: upit online, bez oglasa i bez znatiželjnika koji dolaze samo da pogledaju.',
    local: 'U Koruškoj je auto često drugo vozilo u porodici ili se koristi samo sezonski. Ako duže stoji, gubi na vrijednosti, a osiguranje se svejedno plaća. Jednostavnom prodajom dobijate prostor i jasnu situaciju.',
  },
  vorarlberg: {
    name: 'Vorarlberg',
    inName: 'u Vorarlbergu',
    intro: 'Otkup auta u Vorarlbergu: Rheintal, Walgau, Bregenzerwald i Montafon. Ponudite vozilo online, a mi ćemo Vam se direktno javiti.',
    local: 'U Rheintalu se mjesto nadovezuje na mjesto. Zato je i ponuda polovnih automobila u malim oglasima velika. Umjesto da se Vaš auto izgubi u džungli oglasa, pošaljite ga direktno nama.',
  },
  burgenland: {
    name: 'Gradišće (Burgenland)',
    inName: 'u Gradišću',
    intro: 'Prodajte auto u Gradišću, od jezera Neusiedler See do južnog Gradišća. Podaci i fotografije online, bez oglasa i bez čekanja na zainteresovane kupce.',
    local: 'Iz Gradišća mnogi svakodnevno putuju na posao u Beč ili Graz, pa automobili ovdje brzo skupljaju kilometre. Bilo da je riječ o održavanom karavanu za put na posao ili o drugom autu s ponekom manom: pošaljite nam osnovne podatke.',
  },

  // ——— Gradovi ———
  graz: {
    name: 'Graz',
    inName: 'u Grazu',
    intro: 'Otkup auta u Grazu: pošaljite podatke o vozilu i fotografije online, bez oglasa i bez probnih vožnji s nepoznatim ljudima. Javit ćemo Vam se lično.',
    local: 'Graz je drugi najveći grad u Austriji i studentski grad. Mnogi automobili ovdje mijenjaju vlasnika kada se završi studij ili posao. Bilo da je riječ o malom autu iz Lenda ili porodičnom autu iz Andritza: primamo upite iz svih gradskih okruga i iz okoline Graza.',
  },
  linz: {
    name: 'Linz',
    inName: 'u Linzu',
    intro: 'Prodajte auto u Linzu: brzo, diskretno i bez javnog oglasa. Pošaljite upit s fotografijama online, a mi Vam se javljamo lično.',
    local: 'Industrijski grad, grad u koji mnogi putuju na posao, grad na Dunavu: u Linzu i širem području oko njega prelazi se mnogo kilometara. Bilo da je riječ o autu vraćenom nakon službenog lizinga ili o privatnom autu koji ima svoju priču: pošaljite nam podatke iz Linza, Urfahra ili okoline.',
  },
  salzburg: {
    name: 'Salzburg',
    inName: 'u Salzburgu',
    intro: 'Otkup auta u gradu Salzburgu i u regiji Flachgau. Pošaljite podatke o vozilu online, bez oglasa i bez termina za razgledanje s nepoznatim ljudima.',
    local: 'U gradu Salzburgu parking mjesta su rijetka i skupa. Auto koji se jedva koristi brzo postaje teret. Primamo upite iz Lehena, Maxglana, Lieferinga i cijele okoline.',
  },
  innsbruck: {
    name: 'Innsbruck',
    inName: 'u Innsbrucku',
    intro: 'Prodajte auto u Innsbrucku: upit online, fotografije s mobitela, a mi Vam se javljamo lično. Bez javnog oglasa.',
    local: 'Između planina Nordkette i Patscherkofel automobili moraju biti spremni za zimu. Pogon na sva četiri točka, nezavisno grijanje ili krovni nosač? Navedite to, jer se računa. Dobrodošli su upiti iz Innsbrucka, Halla i Inntala.',
  },
  klagenfurt: {
    name: 'Klagenfurt',
    inName: 'u Klagenfurtu',
    intro: 'Otkup auta u Klagenfurtu na jezeru Wörthersee: ponudite vozilo online, postavite fotografije i dobijte lični odgovor.',
    local: 'Bilo da je riječ o kabrioletu za ljeto na jezeru ili o autu za svakodnevnu vožnju na posao: u Klagenfurtu svako vozilo posmatramo pojedinačno. Dobrodošli su upiti iz grada i okoline.',
  },
  villach: {
    name: 'Villach',
    inName: 'u Villachu',
    intro: 'Prodajte auto u Villachu, jednostavno online. Pošaljite podatke i fotografije, bez oglasa, a mi Vam se javljamo lično.',
    local: 'Villach leži na tromeđi, pa mnogi automobili odavde često voze duge relacije prema Italiji i Sloveniji. Visoka kilometraža za nas nije razlog za odbijanje.',
  },
  wels: {
    name: 'Wels',
    inName: 'u Welsu',
    intro: 'Otkup auta u Welsu i okolini: pošaljite podatke o vozilu online, bez oglasa i bez znatiželjnika koji dolaze samo da pogledaju.',
    local: 'Wels je sajamski grad i saobraćajno čvorište između Linza i Salzburga. Bilo da je riječ o autu za svakodnevni put na posao ili o porodičnom monovolumenu: pošaljite nam osnovne podatke iz Welsa, Marchtrenka ili okoline.',
  },
  'st-poelten': {
    name: 'St. Pölten',
    inName: 'u St. Pöltenu',
    intro: 'Prodajte auto u St. Pöltenu, glavnom gradu pokrajine, i u okolini. Upit online, bez oglasa.',
    local: 'Između autoputa A1 i brze ceste S33, St. Pölten je čvorište za sve koji putuju na posao prema Beču i Linzu. Primamo upite iz grada i cijele središnje regije.',
  },
  dornbirn: {
    name: 'Dornbirn',
    inName: 'u Dornbirnu',
    intro: 'Otkup auta u Dornbirnu, najvećem gradu Vorarlberga, bez komplikacija. Pošaljite podatke i fotografije online.',
    local: 'U gusto naseljenom Rheintalu tržište polovnih automobila je veliko, a time i konkurencija među oglasima. Kod nas se ne morate boriti sa stotinama drugih oglasa.',
  },
  'wiener-neustadt': {
    name: 'Wiener Neustadt',
    inName: 'u Wiener Neustadtu',
    intro: 'Prodajte auto u Wiener Neustadtu i u regiji Industrieviertel. Upit online, bez javnog oglasa.',
    local: 'Wiener Neustadt je centar južnog dijela Donje Austrije. Bilo da ste iz grada, iz Neunkirchena ili s područja Steinfeld: ponudite nam Vaše vozilo jednostavno online.',
  },
  steyr: {
    name: 'Steyr',
    inName: 'u Steyru',
    intro: 'Otkup auta u Steyru: podaci o vozilu i fotografije online, lični odgovor, bez oglasa.',
    local: 'Steyr je grad s tradicijom u proizvodnji vozila: ovdje se već više od sto godina grade motori i vozila. Ko ovdje vozi auto, obično ga dobro poznaje. Opišite ga tačno, pa će i procjena biti tačna.',
  },
  feldkirch: {
    name: 'Feldkirch',
    inName: 'u Feldkirchu',
    intro: 'Prodajte auto u Feldkirchu i u regiji Vorderland, jednostavno online, bez oglasa.',
    local: 'Feldkirch je blizu švicarske i lihtenštajnske granice, pa je ovdje na cestama mnogo automobila ljudi koji putuju na posao. Primamo upite iz Feldkircha, Rankweila i Walgaua.',
  },
  bregenz: {
    name: 'Bregenz',
    inName: 'u Bregenzu',
    intro: 'Otkup auta u Bregenzu na Bodenskom jezeru: ponudite vozilo online i dobijte lični odgovor.',
    local: 'U glavnom gradu pokrajine na Bodenskom jezeru mnogo toga se obavlja pješice i biciklom, pa auto često stoji. Ako Vam stvara samo još troškove, sada je dobar trenutak za prodaju.',
  },
  leoben: {
    name: 'Leoben',
    inName: 'u Leobenu',
    intro: 'Prodajte auto u Leobenu i Gornjoj Štajerskoj: podaci i fotografije online, bez oglasa.',
    local: 'Grad rudarstva i metalurgije, univerzitetski grad, industrijsko središte: u Leobenu i u Murtalu automobili su svakodnevno radno sredstvo. Kod nas su dobrodošla i starija vozila s tragovima korištenja.',
  },
  eisenstadt: {
    name: 'Eisenstadt',
    inName: 'u Eisenstadtu',
    intro: 'Otkup auta u Eisenstadtu, glavnom gradu Gradišća, i u okolini. Upit online, bez oglasa.',
    local: 'Eisenstadt je mali grad, ali je područje oko njega, između planine Leithagebirge i jezera Neusiedler See, veliko. Bilo da ste iz grada ili iz okolnih vinogradarskih općina: ponudite nam Vaše vozilo.',
  },
}
