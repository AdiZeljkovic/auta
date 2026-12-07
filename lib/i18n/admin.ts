// Tekstovi admin panela: bosanski (bs) i njemački (de).
// Jezik se bira u bočnom meniju i pamti u cookieju `admin_lang` (po uređaju).

export type AdminLang = 'bs' | 'de'
export const ADMIN_LANG_COOKIE = 'admin_lang'

const bs = {
  // opće
  lang: 'bs',
  locale: 'bs-BA',
  nav: { overview: 'Pregled', requests: 'Zahtjevi', settings: 'Postavke', website: 'Web stranica', loggedIn: 'Prijavljen', logout: 'Odjava', language: 'Jezik' },
  common: {
    save: 'Sačuvaj', saved: 'Sačuvano', cancel: 'Odustani', delete: 'Obriši', add: 'Dodaj', apply: 'Primijeni', reset: 'Poništi', copy: 'Kopiraj', copied: 'Kopirano',
    all: 'Svi', allArrow: 'Svi', none: '–', yes: 'Da', no: 'Ne', today: 'danas', direct: 'direktno', close: 'Zatvori', download: 'Preuzmi',
    prev: 'Prethodna', next: 'Sljedeća', page: 'Stranica', of: '/', confirmDelete: 'Obrisati?',
  },
  ago: { now: 'upravo', min: 'prije {n} min', h: 'prije {n} h', yesterday: 'jučer', days: 'prije {n} dana' },
  // prijava
  login: {
    title: 'Prijava', sub: 'Pristup samo za ovlaštene osobe.', user: 'Korisničko ime', pass: 'Lozinka', submit: 'Prijava',
    hero: 'Administracija', heroSub: 'Pregled i obrada ponuda vozila poslanih putem stranice {site}.', private: 'Stranica nije javna i ne pojavljuje se u pretraživačima.',
    tooMany: 'Previše pokušaja. Pokušajte ponovo za 15 minuta.', wrong: 'Pogrešno korisničko ime ili lozinka.',
  },
  // pregled
  dash: {
    title: 'Pregled', waiting1: 'zahtjev čeka pregled', waitingN: 'zahtjeva čeka pregled', allRequests: 'Svi zahtjevi',
    kTotal: 'Ukupno ponuda', kTotalSub: '{n} u zadnjih 7 dana', kUnseen: 'Nepregledano', kUnseenSub: '{n} sa statusom „Novi“',
    kOverdue: 'Bez odgovora 24 h+', kOverdueSub: 'novi zahtjevi stariji od 24 sata', kActive: 'Aktivni', kActiveSub: 'u obradi, pregovori, ponuda',
    kBought: 'Kupljeno', kBoughtSub: 'ukupno {sum}', kBoughtSubNone: 'realizovane kupovine',
    chart: 'Posjete i ponude, zadnjih 30 dana', visits: 'posjeta', leads: 'ponuda', conversion: 'konverzija', legendVisits: 'Posjete', legendLeads: 'Nove ponude',
    statuses: 'Statusi', recent: 'Najnovije ponude', empty: 'Još nema ponuda. Čim neko pošalje formular, pojavit će se ovdje.',
    activity: 'Posljednje aktivnosti', noActivity: 'Nema aktivnosti.',
    topPages: 'Najposjećenije stranice (30 dana)', noVisits: 'Još nema podataka o posjetama.', sources: 'Izvori posjeta (30 dana)', noSources: 'Nema vanjskih izvora, posjete su direktne.',
    leadSources: 'Odakle dolaze ponude (90 dana)', noLeads: 'Još nema ponuda.',
    deals: 'Pregovori', dealsAvg: 'Prosječno kupljeno ispod tražene cijene', dealsCount: '{n} kupovina s poznatom cijenom', dealsNone: 'Još nema kupovina s upisanom cijenom.',
    purge: '{n} zahtjeva bez kupovine starije je od 12 mjeseci. Prema Datenschutzerklärung trebaju biti obrisani.', purgeBtn: 'Obriši stare zahtjeve', purgeConfirm: 'Trajno obrisati {n} starih zahtjeva i njihove fotografije?',
    pushHint: 'Uključite obavijesti na ovom uređaju da odmah vidite nove zahtjeve.', pushCta: 'Uključi obavijesti',
  },
  act: {
    created: 'Novi zahtjev', status: 'Status', note: 'Bilješka', viewed: 'Pregledano', deleted: 'Brisanje', user: 'Korisnici', offer: 'Ponuda', message: 'Poruka', photos: 'Dodatne fotografije', link: 'Link za fotografije',
    createdLong: 'Zahtjev zaprimljen', statusLong: 'Promjena statusa', noteLong: 'Dodana bilješka', viewedLong: 'Prvi put pregledano', offerLong: 'Ponuda', messageLong: 'Poslana poruka', photosLong: 'Prodavač poslao fotografije', linkLong: 'Novi link za fotografije',
  },
  // lista
  list: {
    title: 'Zahtjevi', inSelection: 'u odabiru', one: 'ponuda', few: 'ponude', many: 'ponuda', deleted: 'Zahtjev i sve njegove fotografije su trajno obrisani.',
    tabs: { open: 'Otvoreni', novo: 'Novi', active: 'Aktivni', bought: 'Kupljeno', archive: 'Arhiva', all: 'Svi' },
    search: 'Pretraga: broj, ime, telefon, e-mail, vozilo …', allBrands: 'Sve marke', filter: 'Filtriraj', advanced: 'Napredni filteri',
    sort: { novo: 'Najnovije prvo', staro: 'Najstarije prvo', cijena: 'Cijena ↑', 'cijena-': 'Cijena ↓', km: 'Kilometraža ↑', godiste: 'Godište (novije)' },
    fModel: 'Model', fPrice: 'Cijena (€)', fYear: 'Godište', fKm: 'Kilometraža', fLoc: 'Lokacija (PLZ ili mjesto)', fLocPh: 'npr. 1 ili Graz', fFrom: 'od', fTo: 'do',
    fDateFrom: 'Datum od', fDateTo: 'Datum do', fStatus: 'Status', fOpen: 'Otvoreni (bez arhive)', fActive: 'Svi aktivni', fAll: 'Svi statusi',
    cVehicle: 'Vozilo', cYear: 'Godište', cKm: 'Km', cPrice: 'Cijena', cOffer: 'Naša ponuda', cLoc: 'Lokacija', cStatus: 'Status', cReceived: 'Primljeno',
    askOffer: 'traži ponudu', none: 'Nema zahtjeva za odabrane filtere.', unseen: 'Nepregledano', dup: 'Duplikat', dupTitle: 'Isti prodavač ima još zahtjeva',
  },
  // detalj
  d: {
    back: 'Svi zahtjevi', newer: 'Noviji', older: 'Stariji', received: 'Primljeno {ago}, {date}', wish: 'Željena cijena', askOffer: 'Prodavač traži ponudu',
    photos: 'Fotografije', noPhotos: 'Prodavač nije poslao fotografije.', vehicle: 'Podaci o vozilu', damages: 'Oštećenja i kvarovi', description: 'Opis vozila (od prodavača)',
    writtenIn: 'Tekstove je prodavač napisao na jeziku: {lang}. Izvor posjete: {src}', langDe: 'njemački', langBs: 'bosanski',
    specs: { marke: 'Marka', modell: 'Model', variante: 'Izvedba / motor', ez: 'Prva registracija', baujahr: 'Godina proizvodnje', km: 'Kilometraža', fuel: 'Gorivo', gear: 'Mjenjač', power: 'Snaga', condition: 'Opće stanje', drivable: 'U voznom stanju', pickerl: 'Pickerl (§57a)', until: 'do' },
    seller: 'Prodavač', prefers: 'Želi kontakt putem:', sellerLang: 'Jezik stranice:', call: 'Pozovi', status: 'Status', notes: 'Interne bilješke', notePh: 'Npr. razgovor, dogovor, cijena …', addNote: 'Dodaj bilješku', noteEmpty: 'Bilješka je prazna.', deleteNote: 'Obrisati bilješku?',
    history: 'Historija', manage: 'Upravljanje', markUnseen: 'Označi kao nepregledano', gdpr: 'Trajno obriši (GDPR)', gdprConfirm: 'Trajno obrisati zahtjev {ref} sa svim fotografijama i bilješkama? Ovo se ne može poništiti.',
    dupTitle: 'Isti prodavač je već slao zahtjeve', dupText: 'Isti telefon ili e-mail kao u:', dupPhone: 'telefon', dupEmail: 'e-mail',
  },
  // ponude
  offer: {
    title: 'Ponuda i pregovori', asked: 'Tražena cijena', ours: 'Naša ponuda', counter: 'Kontraponuda', max: 'Naš maksimum', bought: 'Kupljeno za', internal: 'interno, prodavač ne vidi',
    add: 'Upiši', amount: 'Iznos (€)', side: 'Vrsta', sideMi: 'Naša ponuda', sideProdavac: 'Kontraponuda prodavača', sideKupljeno: 'Kupljeno za (konačna cijena)', note: 'Napomena (opcionalno)',
    setMax: 'Postavi maksimum', maxPh: 'npr. 9500', history: 'Tok pregovora', empty: 'Još nema ponuda. Upišite prvu ponudu ili kontraponudu.',
    diff: '{p} od tražene', badAmount: 'Upišite iznos u eurima.', added: 'Upisano', deleteConfirm: 'Obrisati ovaj zapis?', overMax: 'Iznad našeg maksimuma',
    autoStatus: 'Status se automatski mijenja: naša ponuda → „Ponuda poslana“, kontraponuda → „U pregovorima“, kupljeno → „Kupljeno“.',
  },
  // poruke
  msg: {
    title: 'Poruka prodavaču', template: 'Šablon', pick: 'Odaberite šablon …', inLang: 'Jezik poruke', de: 'Njemački', bs: 'Bosanski', text: 'Tekst (možete ga prilagoditi prije slanja)',
    whatsapp: 'WhatsApp', sms: 'SMS', email: 'E-mail', copy: 'Kopiraj', copied: 'Kopirano', manage: 'Uredi šablone', noOffer: 'Upišite našu ponudu ispod, šablon je koristi kao {nasa_ponuda}.',
    subject: 'Ihr {vozilo}, Anfrage {ref}', subjectBs: 'Vaš {vozilo}, upit {ref}',
  },
  // link za fotografije
  upload: {
    title: 'Link za dodatne fotografije', text: 'Prodavač preko ovog linka može dodati fotografije na ovaj zahtjev, bez novog formulara. Šablon „Dodatne fotografije“ ga ubacuje automatski.',
    renew: 'Napravi novi link', renewConfirm: 'Stari link više neće raditi. Napraviti novi?', open: 'Otvori',
  },
  // postavke
  set: {
    title: 'Postavke', sub: 'Lozinka, administratori, šabloni i obavijesti.', password: 'Moja lozinka', current: 'Trenutna lozinka', newPass: 'Nova lozinka (min. 10 znakova)', change: 'Promijeni lozinku',
    wrongCurrent: 'Trenutna lozinka nije tačna.', short: 'Nova lozinka mora imati najmanje 10 znakova.', changed: 'Lozinka je promijenjena.',
    admins: 'Administratori', you: 'vi', lastLogin: 'Zadnja prijava:', never: 'nikad', addAdmin: 'Dodaj administratora', username: 'Korisničko ime', passMin: 'Lozinka (min. 10 znakova)',
    badUser: 'Korisničko ime: 3 do 40 znakova (slova, brojevi, . _ - @).', exists: 'Korisnik s tim imenom već postoji.', added: 'Korisnik {u} je dodan.', removeConfirm: 'Ukloniti korisnika {u}?',
    notify: 'Obavijesti', emailOn: 'E-mail obavijesti: aktivne → {to}', emailOff: 'E-mail obavijesti: nisu podešene', emailHelp: 'Postavite SMTP_HOST, SMTP_USER, SMTP_PASS i NOTIFY_EMAIL u okruženju servera. Zahtjevi se i bez toga čuvaju i vide ovdje.',
    push: 'Obavijesti na ovom uređaju', pushText: 'Obavijest na mobitel ili računar čim stigne novi zahtjev ili prodavač pošalje dodatne fotografije. Besplatno, bez WhatsApp Business naloga.',
    pushOn: 'Uključi na ovom uređaju', pushOff: 'Isključi na ovom uređaju', pushTest: 'Pošalji probnu obavijest', pushActive: 'Uključeno na ovom uređaju', pushInactive: 'Nije uključeno na ovom uređaju',
    pushDenied: 'Obavijesti su blokirane u pregledniku. Dozvolite ih u postavkama preglednika za ovu stranicu.', pushUnsupported: 'Ovaj preglednik ne podržava obavijesti.',
    pushIos: 'iPhone/iPad: prvo dodajte panel na početni ekran (Dijeli → Dodaj na početni ekran), otvorite ga odatle pa uključite obavijesti.',
    pushDevices: 'Uređaja s uključenim obavijestima: {n}', pushTestTitle: 'Probna obavijest', pushTestBody: 'Obavijesti rade na ovom uređaju.',
    templates: 'Šabloni poruka', templatesText: 'Poruke za prodavače. Svaki šablon ima tekst na njemačkom i bosanskom; u poruci se automatski šalje jezik kojim je prodavač poslao upit.',
    placeholders: 'Zamjene u tekstu:', tTitleBs: 'Naziv (bosanski)', tTitleDe: 'Naziv (njemački)', tBodyDe: 'Tekst na njemačkom', tBodyBs: 'Tekst na bosanskom', tNew: 'Novi šablon', tSave: 'Sačuvaj šablon', tDelete: 'Obriši šablon', tDeleteConfirm: 'Obrisati šablon?', tEmpty: 'Popunite sva polja.',
    ph: { ime: 'ime prodavača', vozilo: 'marka i model', ref: 'broj zahtjeva', trazena_cijena: 'tražena cijena', nasa_ponuda: 'naša zadnja ponuda', link_fotografije: 'link za dodatne fotografije', firma: 'naziv firme', telefon_firme: 'naš telefon' },
  },
  push: { newLead: 'Novi zahtjev {ref}', newPhotos: 'Nove fotografije: {ref}', newPhotosBody: '{n} fotografija za {vozilo}' },
}

export type AdminDict = typeof bs

const de: AdminDict = {
  lang: 'de',
  locale: 'de-AT',
  nav: { overview: 'Übersicht', requests: 'Anfragen', settings: 'Einstellungen', website: 'Website', loggedIn: 'Angemeldet', logout: 'Abmelden', language: 'Sprache' },
  common: {
    save: 'Speichern', saved: 'Gespeichert', cancel: 'Abbrechen', delete: 'Löschen', add: 'Hinzufügen', apply: 'Anwenden', reset: 'Zurücksetzen', copy: 'Kopieren', copied: 'Kopiert',
    all: 'Alle', allArrow: 'Alle', none: '–', yes: 'Ja', no: 'Nein', today: 'heute', direct: 'direkt', close: 'Schließen', download: 'Herunterladen',
    prev: 'Zurück', next: 'Weiter', page: 'Seite', of: '/', confirmDelete: 'Löschen?',
  },
  ago: { now: 'gerade eben', min: 'vor {n} Min.', h: 'vor {n} Std.', yesterday: 'gestern', days: 'vor {n} Tagen' },
  login: {
    title: 'Anmelden', sub: 'Zugang nur für berechtigte Personen.', user: 'Benutzername', pass: 'Passwort', submit: 'Anmelden',
    hero: 'Verwaltung', heroSub: 'Übersicht und Bearbeitung der Fahrzeugangebote, die über {site} eingehen.', private: 'Diese Seite ist nicht öffentlich und erscheint nicht in Suchmaschinen.',
    tooMany: 'Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.', wrong: 'Benutzername oder Passwort ist falsch.',
  },
  dash: {
    title: 'Übersicht', waiting1: 'Anfrage wartet auf Sichtung', waitingN: 'Anfragen warten auf Sichtung', allRequests: 'Alle Anfragen',
    kTotal: 'Anfragen gesamt', kTotalSub: '{n} in den letzten 7 Tagen', kUnseen: 'Ungesehen', kUnseenSub: '{n} mit Status „Neu“',
    kOverdue: 'Ohne Antwort 24 Std.+', kOverdueSub: 'neue Anfragen älter als 24 Stunden', kActive: 'Aktiv', kActiveSub: 'Bearbeitung, Verhandlung, Angebot',
    kBought: 'Gekauft', kBoughtSub: 'gesamt {sum}', kBoughtSubNone: 'abgeschlossene Ankäufe',
    chart: 'Besuche und Anfragen, letzte 30 Tage', visits: 'Besuche', leads: 'Anfragen', conversion: 'Conversion', legendVisits: 'Besuche', legendLeads: 'Neue Anfragen',
    statuses: 'Status', recent: 'Neueste Anfragen', empty: 'Noch keine Anfragen. Sobald jemand das Formular sendet, erscheint sie hier.',
    activity: 'Letzte Aktivitäten', noActivity: 'Keine Aktivitäten.',
    topPages: 'Meistbesuchte Seiten (30 Tage)', noVisits: 'Noch keine Besuchsdaten.', sources: 'Besucherquellen (30 Tage)', noSources: 'Keine externen Quellen, Besuche sind direkt.',
    leadSources: 'Herkunft der Anfragen (90 Tage)', noLeads: 'Noch keine Anfragen.',
    deals: 'Verhandlungen', dealsAvg: 'Im Schnitt unter dem Wunschpreis gekauft', dealsCount: '{n} Ankäufe mit bekanntem Preis', dealsNone: 'Noch keine Ankäufe mit eingetragenem Preis.',
    purge: '{n} Anfragen ohne Ankauf sind älter als 12 Monate. Laut Datenschutzerklärung sind sie zu löschen.', purgeBtn: 'Alte Anfragen löschen', purgeConfirm: '{n} alte Anfragen samt Fotos endgültig löschen?',
    pushHint: 'Aktivieren Sie Benachrichtigungen auf diesem Gerät, um neue Anfragen sofort zu sehen.', pushCta: 'Benachrichtigungen aktivieren',
  },
  act: {
    created: 'Neue Anfrage', status: 'Status', note: 'Notiz', viewed: 'Gesichtet', deleted: 'Löschung', user: 'Benutzer', offer: 'Angebot', message: 'Nachricht', photos: 'Weitere Fotos', link: 'Foto-Link',
    createdLong: 'Anfrage eingegangen', statusLong: 'Statusänderung', noteLong: 'Notiz hinzugefügt', viewedLong: 'Erstmals gesichtet', offerLong: 'Angebot', messageLong: 'Nachricht gesendet', photosLong: 'Verkäufer hat Fotos gesendet', linkLong: 'Neuer Foto-Link',
  },
  list: {
    title: 'Anfragen', inSelection: 'in der Auswahl', one: 'Anfrage', few: 'Anfragen', many: 'Anfragen', deleted: 'Die Anfrage und alle Fotos wurden endgültig gelöscht.',
    tabs: { open: 'Offen', novo: 'Neu', active: 'Aktiv', bought: 'Gekauft', archive: 'Archiv', all: 'Alle' },
    search: 'Suche: Nummer, Name, Telefon, E-Mail, Fahrzeug …', allBrands: 'Alle Marken', filter: 'Filtern', advanced: 'Erweiterte Filter',
    sort: { novo: 'Neueste zuerst', staro: 'Älteste zuerst', cijena: 'Preis ↑', 'cijena-': 'Preis ↓', km: 'Kilometer ↑', godiste: 'Baujahr (neuere)' },
    fModel: 'Modell', fPrice: 'Preis (€)', fYear: 'Erstzulassung', fKm: 'Kilometerstand', fLoc: 'Ort (PLZ oder Ort)', fLocPh: 'z. B. 1 oder Graz', fFrom: 'von', fTo: 'bis',
    fDateFrom: 'Datum von', fDateTo: 'Datum bis', fStatus: 'Status', fOpen: 'Offen (ohne Archiv)', fActive: 'Alle aktiven', fAll: 'Alle Status',
    cVehicle: 'Fahrzeug', cYear: 'EZ', cKm: 'km', cPrice: 'Preis', cOffer: 'Unser Angebot', cLoc: 'Ort', cStatus: 'Status', cReceived: 'Eingang',
    askOffer: 'will Angebot', none: 'Keine Anfragen für diese Filter.', unseen: 'Ungesehen', dup: 'Duplikat', dupTitle: 'Derselbe Verkäufer hat weitere Anfragen',
  },
  d: {
    back: 'Alle Anfragen', newer: 'Neuere', older: 'Ältere', received: 'Eingegangen {ago}, {date}', wish: 'Wunschpreis', askOffer: 'Verkäufer möchte ein Angebot',
    photos: 'Fotos', noPhotos: 'Der Verkäufer hat keine Fotos gesendet.', vehicle: 'Fahrzeugdaten', damages: 'Schäden und Mängel', description: 'Beschreibung (vom Verkäufer)',
    writtenIn: 'Der Verkäufer hat auf {lang} geschrieben. Quelle: {src}', langDe: 'Deutsch', langBs: 'Bosnisch',
    specs: { marke: 'Marke', modell: 'Modell', variante: 'Ausführung / Motor', ez: 'Erstzulassung', baujahr: 'Baujahr', km: 'Kilometerstand', fuel: 'Kraftstoff', gear: 'Getriebe', power: 'Leistung', condition: 'Zustand', drivable: 'Fahrbereit', pickerl: 'Pickerl (§57a)', until: 'bis' },
    seller: 'Verkäufer', prefers: 'Bevorzugter Kontakt:', sellerLang: 'Sprache der Website:', call: 'Anrufen', status: 'Status', notes: 'Interne Notizen', notePh: 'z. B. Gespräch, Vereinbarung, Preis …', addNote: 'Notiz hinzufügen', noteEmpty: 'Die Notiz ist leer.', deleteNote: 'Notiz löschen?',
    history: 'Verlauf', manage: 'Verwaltung', markUnseen: 'Als ungesehen markieren', gdpr: 'Endgültig löschen (DSGVO)', gdprConfirm: 'Anfrage {ref} mit allen Fotos und Notizen endgültig löschen? Das kann nicht rückgängig gemacht werden.',
    dupTitle: 'Derselbe Verkäufer hat bereits Anfragen gesendet', dupText: 'Gleiche Telefonnummer oder E-Mail wie bei:', dupPhone: 'Telefon', dupEmail: 'E-Mail',
  },
  offer: {
    title: 'Angebot und Verhandlung', asked: 'Wunschpreis', ours: 'Unser Angebot', counter: 'Gegenangebot', max: 'Unser Maximum', bought: 'Gekauft für', internal: 'intern, für Verkäufer nicht sichtbar',
    add: 'Eintragen', amount: 'Betrag (€)', side: 'Art', sideMi: 'Unser Angebot', sideProdavac: 'Gegenangebot Verkäufer', sideKupljeno: 'Gekauft für (Endpreis)', note: 'Notiz (optional)',
    setMax: 'Maximum festlegen', maxPh: 'z. B. 9500', history: 'Verhandlungsverlauf', empty: 'Noch keine Angebote. Tragen Sie das erste Angebot oder Gegenangebot ein.',
    diff: '{p} vom Wunschpreis', badAmount: 'Bitte Betrag in Euro eingeben.', added: 'Eingetragen', deleteConfirm: 'Diesen Eintrag löschen?', overMax: 'Über unserem Maximum',
    autoStatus: 'Der Status ändert sich automatisch: unser Angebot → „Angebot gesendet“, Gegenangebot → „In Verhandlung“, gekauft → „Gekauft“.',
  },
  msg: {
    title: 'Nachricht an den Verkäufer', template: 'Vorlage', pick: 'Vorlage wählen …', inLang: 'Sprache der Nachricht', de: 'Deutsch', bs: 'Bosnisch', text: 'Text (vor dem Senden anpassbar)',
    whatsapp: 'WhatsApp', sms: 'SMS', email: 'E-Mail', copy: 'Kopieren', copied: 'Kopiert', manage: 'Vorlagen bearbeiten', noOffer: 'Tragen Sie unten unser Angebot ein, die Vorlage verwendet es als {nasa_ponuda}.',
    subject: 'Ihr {vozilo}, Anfrage {ref}', subjectBs: 'Vaš {vozilo}, upit {ref}',
  },
  upload: {
    title: 'Link für weitere Fotos', text: 'Über diesen Link kann der Verkäufer Fotos zu dieser Anfrage nachreichen, ohne neues Formular. Die Vorlage „Weitere Fotos“ fügt ihn automatisch ein.',
    renew: 'Neuen Link erstellen', renewConfirm: 'Der alte Link funktioniert dann nicht mehr. Neuen Link erstellen?', open: 'Öffnen',
  },
  set: {
    title: 'Einstellungen', sub: 'Passwort, Administratoren, Vorlagen und Benachrichtigungen.', password: 'Mein Passwort', current: 'Aktuelles Passwort', newPass: 'Neues Passwort (mind. 10 Zeichen)', change: 'Passwort ändern',
    wrongCurrent: 'Das aktuelle Passwort ist falsch.', short: 'Das neue Passwort muss mindestens 10 Zeichen haben.', changed: 'Das Passwort wurde geändert.',
    admins: 'Administratoren', you: 'Sie', lastLogin: 'Letzte Anmeldung:', never: 'nie', addAdmin: 'Administrator hinzufügen', username: 'Benutzername', passMin: 'Passwort (mind. 10 Zeichen)',
    badUser: 'Benutzername: 3 bis 40 Zeichen (Buchstaben, Ziffern, . _ - @).', exists: 'Diesen Benutzer gibt es bereits.', added: 'Benutzer {u} wurde hinzugefügt.', removeConfirm: 'Benutzer {u} entfernen?',
    notify: 'Benachrichtigungen', emailOn: 'E-Mail-Benachrichtigungen: aktiv → {to}', emailOff: 'E-Mail-Benachrichtigungen: nicht eingerichtet', emailHelp: 'SMTP_HOST, SMTP_USER, SMTP_PASS und NOTIFY_EMAIL in der Serverumgebung setzen. Anfragen werden auch ohne E-Mail gespeichert und sind hier sichtbar.',
    push: 'Benachrichtigungen auf diesem Gerät', pushText: 'Benachrichtigung aufs Handy oder den Computer, sobald eine neue Anfrage eingeht oder ein Verkäufer Fotos nachreicht. Kostenlos, ohne WhatsApp-Business-Konto.',
    pushOn: 'Auf diesem Gerät aktivieren', pushOff: 'Auf diesem Gerät deaktivieren', pushTest: 'Testbenachrichtigung senden', pushActive: 'Auf diesem Gerät aktiv', pushInactive: 'Auf diesem Gerät nicht aktiv',
    pushDenied: 'Benachrichtigungen sind im Browser blockiert. Bitte in den Browser-Einstellungen für diese Seite erlauben.', pushUnsupported: 'Dieser Browser unterstützt keine Benachrichtigungen.',
    pushIos: 'iPhone/iPad: Verwaltung zuerst zum Home-Bildschirm hinzufügen (Teilen → Zum Home-Bildschirm), von dort öffnen und dann Benachrichtigungen aktivieren.',
    pushDevices: 'Geräte mit aktiven Benachrichtigungen: {n}', pushTestTitle: 'Testbenachrichtigung', pushTestBody: 'Benachrichtigungen funktionieren auf diesem Gerät.',
    templates: 'Nachrichtenvorlagen', templatesText: 'Nachrichten an Verkäufer. Jede Vorlage hat einen deutschen und einen bosnischen Text; verwendet wird automatisch die Sprache, in der der Verkäufer angefragt hat.',
    placeholders: 'Platzhalter im Text:', tTitleBs: 'Name (Bosnisch)', tTitleDe: 'Name (Deutsch)', tBodyDe: 'Text auf Deutsch', tBodyBs: 'Text auf Bosnisch', tNew: 'Neue Vorlage', tSave: 'Vorlage speichern', tDelete: 'Vorlage löschen', tDeleteConfirm: 'Vorlage löschen?', tEmpty: 'Bitte alle Felder ausfüllen.',
    ph: { ime: 'Name des Verkäufers', vozilo: 'Marke und Modell', ref: 'Anfragenummer', trazena_cijena: 'Wunschpreis', nasa_ponuda: 'unser letztes Angebot', link_fotografije: 'Link für weitere Fotos', firma: 'Firmenname', telefon_firme: 'unsere Telefonnummer' },
  },
  push: { newLead: 'Neue Anfrage {ref}', newPhotos: 'Neue Fotos: {ref}', newPhotosBody: '{n} Fotos zu {vozilo}' },
}

export const ADMIN_DICT: Record<AdminLang, AdminDict> = { bs, de }

/** Zamjena {kljuc} u tekstu. */
export function fill(s: string, v: Record<string, string | number>) {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m))
}
