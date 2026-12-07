// Lokale Landingpages (Bundesländer + größere Städte).
// TODO: nur Regionen aktiv lassen, die tatsächlich bedient werden (Angebot, Kap. 07).

export type Location = {
  slug: string
  name: string
  kind: 'bundesland' | 'stadt'
  /** Slug des Bundeslandes (bei Städten) */
  state: string
  /** „in Wien“, „in der Steiermark“, „in Tirol“ … */
  inName: string
  plz: string
  intro: string
  local: string
  areas: string[]
}

export const LOCATIONS: Location[] = [
  // ——— Bundesländer ———
  {
    slug: 'wien', name: 'Wien', kind: 'bundesland', state: 'wien', inName: 'in Wien', plz: '1010–1230',
    intro: 'Sie möchten Ihr Auto in Wien verkaufen, ohne Inserat und ohne fremde Leute vor der Haustür? Schicken Sie uns Fahrzeugdaten und Fotos, wir melden uns persönlich mit einem Angebot.',
    local: 'Ob Parkpickerl-Zone im 7. Bezirk oder Garage in Floridsdorf: In Wien steht so manches Auto mehr, als es fährt. Gerade dann lohnt sich der Verkauf, bevor Versicherung, Steuer und Pickerl weiter Geld kosten. Wir nehmen Anfragen aus allen 23 Bezirken entgegen.',
    areas: ['Favoriten', 'Floridsdorf', 'Donaustadt', 'Simmering', 'Liesing', 'Ottakring', 'Leopoldstadt', 'Meidling', 'Penzing', 'Hietzing', 'Brigittenau', 'Landstraße'],
  },
  {
    slug: 'niederoesterreich', name: 'Niederösterreich', kind: 'bundesland', state: 'niederoesterreich', inName: 'in Niederösterreich', plz: '2xxx / 3xxx',
    intro: 'Autoankauf in Niederösterreich, vom Weinviertel bis ins Industrieviertel. Fahrzeugdaten online senden, Fotos dazu, fertig. Kein öffentliches Inserat, keine Besichtigungstouren.',
    local: 'Im flächengrößten Bundesland sind die Wege lang, und Interessenten aus Kleinanzeigen fahren selten für eine Besichtigung bis ins Waldviertel. Bei uns schicken Sie alles online, wir sichten Ihr Fahrzeug anhand der Fotos und melden uns direkt bei Ihnen.',
    areas: ['St. Pölten', 'Wiener Neustadt', 'Baden', 'Krems an der Donau', 'Amstetten', 'Mödling', 'Tulln', 'Mistelbach', 'Hollabrunn', 'Zwettl', 'Neunkirchen', 'Melk'],
  },
  {
    slug: 'oberoesterreich', name: 'Oberösterreich', kind: 'bundesland', state: 'oberoesterreich', inName: 'in Oberösterreich', plz: '4xxx',
    intro: 'Sie wollen Ihr Auto in Oberösterreich verkaufen? Ob Mühlviertel, Innviertel, Hausruck- oder Traunviertel: Anfrage online senden, wir melden uns persönlich.',
    local: 'Oberösterreich ist Pendlerland: Viele Autos haben hier überdurchschnittlich viele Kilometer am Tacho. Das ist für uns kein Hindernis: Wir bewerten das ganze Fahrzeug, nicht nur den Kilometerstand.',
    areas: ['Linz', 'Wels', 'Steyr', 'Leonding', 'Traun', 'Braunau am Inn', 'Ried im Innkreis', 'Vöcklabruck', 'Gmunden', 'Freistadt', 'Enns', 'Bad Ischl'],
  },
  {
    slug: 'salzburg-land', name: 'Salzburg (Land)', kind: 'bundesland', state: 'salzburg-land', inName: 'im Bundesland Salzburg', plz: '5xxx',
    intro: 'Autoankauf im Bundesland Salzburg: Flachgau, Tennengau, Pongau, Pinzgau und Lungau. Einfach Daten und Fotos online senden, ohne Inserat.',
    local: 'Zwischen Gebirge und Pass-Straßen werden Autos im Land Salzburg ordentlich gefordert: Winterbetrieb, Salz, Steigungen. Spuren davon sind normal. Beschreiben Sie den Zustand ehrlich, dann wird auch das Angebot realistisch.',
    areas: ['Salzburg Stadt', 'Hallein', 'Saalfelden', 'Bischofshofen', 'Zell am See', 'St. Johann im Pongau', 'Seekirchen', 'Tamsweg', 'Neumarkt am Wallersee', 'Wals-Siezenheim'],
  },
  {
    slug: 'steiermark', name: 'Steiermark', kind: 'bundesland', state: 'steiermark', inName: 'in der Steiermark', plz: '8xxx',
    intro: 'Auto verkaufen in der Steiermark, von Graz bis in die Obersteiermark. Anfrage mit Fotos in wenigen Minuten, ohne öffentliches Inserat.',
    local: 'Die Steiermark ist ein Autoland: In Graz-Liebenau werden seit Jahrzehnten Fahrzeuge gebaut, und von der Mur-Mürz-Furche bis in die Südsteiermark ist das Auto im Alltag unverzichtbar. Wir nehmen Fahrzeuge aus allen Regionen entgegen.',
    areas: ['Graz', 'Leoben', 'Kapfenberg', 'Bruck an der Mur', 'Feldbach', 'Weiz', 'Hartberg', 'Leibnitz', 'Knittelfeld', 'Liezen', 'Judenburg', 'Deutschlandsberg'],
  },
  {
    slug: 'tirol', name: 'Tirol', kind: 'bundesland', state: 'tirol', inName: 'in Tirol', plz: '6xxx / 99xx',
    intro: 'Autoankauf in Nord- und Osttirol. Fahrzeugdaten und Fotos online senden, wir melden uns persönlich mit einem Angebot.',
    local: 'Allrad, Anhängerkupplung, Winterreifen: Tiroler Autos sind oft gut ausgestattet. Geben Sie Extras im Formular an, denn sie fließen in die Bewertung ein. Auch Fahrzeuge aus den Seitentälern und aus Osttirol sind willkommen.',
    areas: ['Innsbruck', 'Kufstein', 'Schwaz', 'Wörgl', 'Hall in Tirol', 'Telfs', 'Lienz', 'Imst', 'Landeck', 'Kitzbühel', 'Reutte', 'Jenbach'],
  },
  {
    slug: 'kaernten', name: 'Kärnten', kind: 'bundesland', state: 'kaernten', inName: 'in Kärnten', plz: '9xxx',
    intro: 'Sie möchten Ihr Auto in Kärnten verkaufen? Vom Wörthersee bis ins Lavanttal: Anfrage online, ohne Inserat und ohne Besichtigungstouristen.',
    local: 'In Kärnten ist das Auto oft Zweit- oder Saisonfahrzeug. Steht es länger, verliert es Wert und kostet trotzdem Versicherung. Ein unkomplizierter Verkauf schafft Platz und Klarheit.',
    areas: ['Klagenfurt', 'Villach', 'Wolfsberg', 'Spittal an der Drau', 'Feldkirchen', 'St. Veit an der Glan', 'Völkermarkt', 'Hermagor', 'Velden', 'Ferlach'],
  },
  {
    slug: 'vorarlberg', name: 'Vorarlberg', kind: 'bundesland', state: 'vorarlberg', inName: 'in Vorarlberg', plz: '67xx–69xx',
    intro: 'Autoankauf in Vorarlberg: Rheintal, Walgau, Bregenzerwald und Montafon. Fahrzeug online anbieten, wir melden uns direkt bei Ihnen.',
    local: 'Im Rheintal reiht sich Ort an Ort. Entsprechend groß ist das Angebot an Gebrauchten in den Kleinanzeigen. Statt im Inserate-Dschungel unterzugehen, schicken Sie Ihr Fahrzeug direkt an uns.',
    areas: ['Dornbirn', 'Feldkirch', 'Bregenz', 'Bludenz', 'Hohenems', 'Lustenau', 'Rankweil', 'Götzis', 'Hard', 'Lauterach'],
  },
  {
    slug: 'burgenland', name: 'Burgenland', kind: 'bundesland', state: 'burgenland', inName: 'im Burgenland', plz: '7xxx',
    intro: 'Auto verkaufen im Burgenland, vom Neusiedler See bis ins Südburgenland. Daten und Fotos online, ohne Inserat und ohne Wartezeit auf Interessenten.',
    local: 'Im Burgenland pendeln viele täglich nach Wien oder Graz. Autos sammeln hier schnell Kilometer. Ob gepflegter Pendler-Kombi oder Zweitwagen mit Macken: Schicken Sie uns die Eckdaten.',
    areas: ['Eisenstadt', 'Neusiedl am See', 'Mattersburg', 'Oberwart', 'Güssing', 'Jennersdorf', 'Oberpullendorf', 'Pinkafeld', 'Parndorf', 'Rust'],
  },

  // ——— Städte ———
  {
    slug: 'graz', name: 'Graz', kind: 'stadt', state: 'steiermark', inName: 'in Graz', plz: '8010–8055',
    intro: 'Autoankauf in Graz: Fahrzeugdaten und Fotos online senden, kein Inserat, keine Probefahrten mit Fremden. Wir melden uns persönlich bei Ihnen.',
    local: 'Graz ist Österreichs zweitgrößte Stadt und Studentenstadt. Viele Autos wechseln hier den Besitzer, wenn Studium oder Job enden. Egal ob Kleinwagen aus Lend oder Familienauto aus Andritz: Wir nehmen Anfragen aus allen Bezirken und Graz-Umgebung entgegen.',
    areas: ['Lend', 'Gries', 'Andritz', 'Liebenau', 'Puntigam', 'St. Peter', 'Eggenberg', 'Wetzelsdorf', 'Seiersberg-Pirka', 'Gratkorn', 'Kalsdorf'],
  },
  {
    slug: 'linz', name: 'Linz', kind: 'stadt', state: 'oberoesterreich', inName: 'in Linz', plz: '4020–4040',
    intro: 'Auto verkaufen in Linz: schnell, diskret und ohne öffentliches Inserat. Anfrage mit Fotos online senden, Rückmeldung persönlich.',
    local: 'Industriestadt, Pendlerziel, Donaustadt: In Linz und im Zentralraum werden viele Kilometer gefahren. Ob Firmenleasing-Rückläufer oder Privatauto mit Geschichte: Schicken Sie uns die Daten aus Linz, Urfahr oder dem Umland.',
    areas: ['Urfahr', 'Ebelsberg', 'Kleinmünchen', 'Pichling', 'Bindermichl', 'Leonding', 'Traun', 'Ansfelden', 'Pasching', 'Puchenau', 'Steyregg'],
  },
  {
    slug: 'salzburg', name: 'Salzburg', kind: 'stadt', state: 'salzburg-land', inName: 'in Salzburg', plz: '5020–5071',
    intro: 'Autoankauf in der Stadt Salzburg und im Flachgau. Fahrzeugdaten online senden, ohne Inserat, ohne Besichtigungstermine mit Unbekannten.',
    local: 'In der Stadt Salzburg sind Parkplätze knapp und teuer. Ein Auto, das kaum bewegt wird, ist schnell eine Last. Wir nehmen Anfragen aus Lehen, Maxglan, Liefering und dem ganzen Umland entgegen.',
    areas: ['Lehen', 'Maxglan', 'Liefering', 'Gnigl', 'Aigen', 'Itzling', 'Wals-Siezenheim', 'Grödig', 'Anif', 'Bergheim', 'Eugendorf'],
  },
  {
    slug: 'innsbruck', name: 'Innsbruck', kind: 'stadt', state: 'tirol', inName: 'in Innsbruck', plz: '6020–6080',
    intro: 'Auto verkaufen in Innsbruck: Anfrage online, Fotos vom Handy, Rückmeldung persönlich. Ohne öffentliches Inserat.',
    local: 'Zwischen Nordkette und Patscherkofel brauchen Autos Winterfestigkeit. Allrad, Standheizung oder Dachträger? Geben Sie es an, denn das zählt. Anfragen aus Innsbruck, Hall und dem Inntal sind willkommen.',
    areas: ['Pradl', 'Wilten', 'Hötting', 'Reichenau', 'Amras', 'Mühlau', 'Hall in Tirol', 'Rum', 'Völs', 'Zirl', 'Telfs'],
  },
  {
    slug: 'klagenfurt', name: 'Klagenfurt', kind: 'stadt', state: 'kaernten', inName: 'in Klagenfurt', plz: '9020–9073',
    intro: 'Autoankauf in Klagenfurt am Wörthersee: Fahrzeug online anbieten, Fotos hochladen, persönliche Rückmeldung erhalten.',
    local: 'Ob Cabrio für den Sommer am See oder Alltagsauto für die Fahrt zur Arbeit: In Klagenfurt wird jedes Fahrzeug individuell betrachtet. Anfragen aus der Stadt und dem Umland sind willkommen.',
    areas: ['Viktring', 'Annabichl', 'St. Ruprecht', 'Waidmannsdorf', 'St. Peter', 'Wölfnitz', 'Krumpendorf', 'Pörtschach', 'Maria Saal', 'Ebenthal'],
  },
  {
    slug: 'villach', name: 'Villach', kind: 'stadt', state: 'kaernten', inName: 'in Villach', plz: '9500–9524',
    intro: 'Auto verkaufen in Villach, unkompliziert online. Daten und Fotos senden, kein Inserat, persönliche Rückmeldung.',
    local: 'Villach liegt im Dreiländereck. Viele Autos hier sind Langstrecken-Fahrzeuge Richtung Italien und Slowenien. Hohe Laufleistung ist für uns kein Ausschlussgrund.',
    areas: ['Lind', 'Landskron', 'Auen', 'Warmbad', 'Völkendorf', 'Velden', 'Arnoldstein', 'Finkenstein', 'Treffen', 'Wernberg'],
  },
  {
    slug: 'wels', name: 'Wels', kind: 'stadt', state: 'oberoesterreich', inName: 'in Wels', plz: '4600',
    intro: 'Autoankauf in Wels und Umgebung: Fahrzeugdaten online senden, ohne Inserat und ohne Besichtigungstouristen.',
    local: 'Wels ist Messestadt und Verkehrsknoten zwischen Linz und Salzburg. Ob Pendlerauto oder Familienvan: Schicken Sie uns die Eckdaten aus Wels, Marchtrenk oder dem Umland.',
    areas: ['Vogelweide', 'Lichtenegg', 'Pernau', 'Neustadt', 'Schafwiesen', 'Marchtrenk', 'Thalheim', 'Gunskirchen', 'Lambach', 'Buchkirchen'],
  },
  {
    slug: 'st-poelten', name: 'St. Pölten', kind: 'stadt', state: 'niederoesterreich', inName: 'in St. Pölten', plz: '3100–3151',
    intro: 'Auto verkaufen in St. Pölten, in der Landeshauptstadt und im Umland. Anfrage online, ohne Inserat.',
    local: 'Zwischen A1 und S33 ist St. Pölten Pendlerdrehscheibe in Richtung Wien und Linz. Wir nehmen Anfragen aus der Stadt und dem gesamten Zentralraum entgegen.',
    areas: ['Spratzern', 'Wagram', 'Viehofen', 'Harland', 'Pottenbrunn', 'Herzogenburg', 'Wilhelmsburg', 'Böheimkirchen', 'Obergrafendorf', 'Prinzersdorf'],
  },
  {
    slug: 'dornbirn', name: 'Dornbirn', kind: 'stadt', state: 'vorarlberg', inName: 'in Dornbirn', plz: '6850',
    intro: 'Autoankauf in Dornbirn: Vorarlbergs größte Stadt, unkomplizierter Verkauf. Daten und Fotos online senden.',
    local: 'Im dicht besiedelten Rheintal ist der Gebrauchtwagenmarkt groß, und die Konkurrenz in Inseraten auch. Bei uns müssen Sie sich nicht gegen hunderte Anzeigen behaupten.',
    areas: ['Hatlerdorf', 'Haselstauden', 'Oberdorf', 'Rohrbach', 'Markt', 'Lustenau', 'Hohenems', 'Schwarzach', 'Lauterach', 'Wolfurt'],
  },
  {
    slug: 'wiener-neustadt', name: 'Wiener Neustadt', kind: 'stadt', state: 'niederoesterreich', inName: 'in Wiener Neustadt', plz: '2700',
    intro: 'Auto verkaufen in Wiener Neustadt und im Industrieviertel. Anfrage online, ohne öffentliches Inserat.',
    local: 'Wiener Neustadt ist Zentrum des südlichen Niederösterreich. Ob aus der Stadt, aus Neunkirchen oder dem Steinfeld: Senden Sie uns Ihr Fahrzeug bequem online.',
    areas: ['Neunkirchen', 'Neudörfl', 'Ebenfurth', 'Bad Fischau-Brunn', 'Lanzenkirchen', 'Katzelsdorf', 'Theresienfeld', 'Felixdorf', 'Sollenau'],
  },
  {
    slug: 'steyr', name: 'Steyr', kind: 'stadt', state: 'oberoesterreich', inName: 'in Steyr', plz: '4400–4407',
    intro: 'Autoankauf in Steyr: Fahrzeugdaten und Fotos online, persönliche Rückmeldung, kein Inserat.',
    local: 'Steyr hat Fahrzeugtradition. Hier werden seit über hundert Jahren Motoren und Fahrzeuge gebaut. Wer hier ein Auto fährt, kennt es meist gut. Beschreiben Sie es genau, dann wird auch die Bewertung genau.',
    areas: ['Ennsleite', 'Tabor', 'Münichholz', 'Christkindl', 'Resthof', 'Garsten', 'Sierning', 'Dietach', 'Wolfern', 'St. Ulrich'],
  },
  {
    slug: 'feldkirch', name: 'Feldkirch', kind: 'stadt', state: 'vorarlberg', inName: 'in Feldkirch', plz: '6800',
    intro: 'Auto verkaufen in Feldkirch und im Vorderland, einfach online, ohne Inserat.',
    local: 'Nahe an der Schweizer und liechtensteinischen Grenze sind in Feldkirch viele Pendlerautos unterwegs. Wir nehmen Anfragen aus Feldkirch, Rankweil und dem Walgau entgegen.',
    areas: ['Altenstadt', 'Tosters', 'Tisis', 'Gisingen', 'Levis', 'Nofels', 'Rankweil', 'Frastanz', 'Göfis', 'Satteins'],
  },
  {
    slug: 'bregenz', name: 'Bregenz', kind: 'stadt', state: 'vorarlberg', inName: 'in Bregenz', plz: '6900',
    intro: 'Autoankauf in Bregenz am Bodensee: Fahrzeug online anbieten, persönliche Rückmeldung erhalten.',
    local: 'In der Landeshauptstadt am Bodensee wird viel zu Fuß und mit dem Rad erledigt. Das Auto steht oft. Wenn es nur noch Kosten verursacht, ist jetzt ein guter Zeitpunkt zum Verkaufen.',
    areas: ['Vorkloster', 'Rieden', 'Fluh', 'Weidach', 'Hard', 'Lochau', 'Lauterach', 'Kennelbach', 'Wolfurt', 'Hörbranz'],
  },
  {
    slug: 'leoben', name: 'Leoben', kind: 'stadt', state: 'steiermark', inName: 'in Leoben', plz: '8700',
    intro: 'Auto verkaufen in Leoben und der Obersteiermark: Daten und Fotos online, ohne Inserat.',
    local: 'Montanstadt, Uni-Stadt, Industriestandort: In Leoben und im Murtal sind Autos Alltagswerkzeug. Auch ältere Fahrzeuge mit Gebrauchsspuren sind bei uns willkommen.',
    areas: ['Göss', 'Donawitz', 'Leitendorf', 'Hinterberg', 'Judendorf', 'Niklasdorf', 'Trofaiach', 'Kapfenberg', 'St. Michael', 'Bruck an der Mur'],
  },
  {
    slug: 'eisenstadt', name: 'Eisenstadt', kind: 'stadt', state: 'burgenland', inName: 'in Eisenstadt', plz: '7000',
    intro: 'Autoankauf in Eisenstadt, in der Landeshauptstadt des Burgenlands und Umgebung. Anfrage online, ohne Inserat.',
    local: 'Eisenstadt ist klein, aber das Einzugsgebiet zwischen Leithagebirge und Neusiedler See ist groß. Ob aus der Stadt oder aus den umliegenden Weinbaugemeinden: Schicken Sie uns Ihr Fahrzeug.',
    areas: ['St. Georgen', 'Kleinhöflein', 'Großhöflein', 'Müllendorf', 'St. Margarethen', 'Trausdorf', 'Oslip', 'Siegendorf', 'Purbach', 'Schützen am Gebirge'],
  },
]

export const STATES = LOCATIONS.filter((l) => l.kind === 'bundesland')
export const CITIES = LOCATIONS.filter((l) => l.kind === 'stadt')

export function getLocation(slug: string) {
  return LOCATIONS.find((l) => l.slug === slug)
}
export function citiesOf(state: string) {
  return CITIES.filter((c) => c.state === state)
}
