# Autoankauf – web stranica za otkup polovnih automobila (Austrija)

Implementacija ponude od 22.11.2026. (`ponuda.html`): javna stranica na njemačkom i bosanskom (njemački na korijenu, bosanski pod `/bs`, isti slugovi, hreflang), formular za ponudu vozila s do 15 fotografija, privatni admin panel (bosanski/njemački, prekidač u meniju) i lokalne SEO stranice.

## Admin: obrada zahtjeva

- **Šabloni poruka** (Postavke → Šabloni): tekst na njemačkom i bosanskom, zamjene `{ime}`, `{vozilo}`, `{nasa_ponuda}`, `{link_fotografije}` … Na zahtjevu se šablon popuni i šalje preko WhatsAppa, SMS-a, e-maila ili kopira; jezik poruke je automatski jezik prodavača.
- **Ponuda i pregovori**: naše ponude, kontraponude prodavača, interni maksimum i konačna kupovna cijena, s historijom. Status se mijenja automatski.
- **Link za dodatne fotografije**: svaki zahtjev ima tajni link (`/fotos/<token>`, `/bs/fotos/<token>`) preko kojeg prodavač šalje još fotografija; link je i u e-mail potvrdi. Novi link poništava stari.
- **Obavijesti**: e-mail (SMTP) i push na mobitel/računar (Postavke → Obavijesti na ovom uređaju). Na iPhoneu panel treba dodati na početni ekran.
- **Duplikati**: upozorenje kad isti telefon ili e-mail već postoji u drugom zahtjevu (lista, detalj, e-mail, push).

## Stack

- **Next.js 15** (App Router, `output: standalone`) + **Tailwind 4**, TypeScript
- **SQLite preko ugrađenog `node:sqlite`** (Node ≥ 22.13): bez zasebnog DB servisa i bez nativnih DB zavisnosti. Baza i fotografije su u jednom folderu (`DATA_DIR`), pa je backup kopija tog foldera.
- **sharp**: svaka fotografija se na serveru re-enkodira (max. 2000 px), uklanjaju se EXIF/GPS podaci i pravi se thumbnail
- **nodemailer**: e-mail obavijest adminu + potvrda prodavaču (opcionalno, preko SMTP-a)
- **web-push**: push obavijesti adminima (VAPID, bez vanjskog servisa)
- Font (Barlow) se preuzima pri buildu i servira s vlastite domene, bez poziva prema Googleu (DSGVO).

## Lokalno

```bash
npm install
cp .env.example .env.local   # popuniti SESSION_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD
npm run dev                  # http://localhost:3000, admin: /admin
```

## Deploy (Dokploy / Docker Compose)

`docker-compose.yml` ima jedan servis (`app`, port 3000) i volumen `data` za bazu i fotografije. U Dokployu domenu treba usmjeriti na `app:3000`.

| Varijabla | Obavezna | Opis |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **DA** | Javni URL, npr. `https://www.domena.at`. Ulazi u build (canonical, sitemap). |
| `SESSION_SECRET` | **DA** | Nasumičan string, npr. `openssl rand -base64 32` |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | **DA** | Admin se kreira pri pokretanju. Promjena lozinke ovdje resetuje lozinku. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | preporučeno | Bez `SMTP_HOST` se ne šalju mailovi, a zahtjevi se i dalje čuvaju |
| `NOTIFY_EMAIL` | preporučeno | Adresa na koju stižu obavijesti o novim zahtjevima |
| `NOTIFY_LANG` | ne | Jezik e-mail obavijesti adminu: `bs` (zadano) ili `de` |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | ne | Push obavijesti. Bez njih se ključevi generišu jednom i čuvaju u `DATA_DIR/vapid.json` (zato `DATA_DIR` mora biti trajni volumen). Push radi samo preko HTTPS-a (i na `localhost`). |
| `SEND_CONFIRMATION` | ne | `false` isključuje potvrdu prodavaču |
| `NOINDEX` | ne | `true` na stagingu (robots.txt blokira indeksiranje) |

**Backup:** kopirati volumen `data` (`ankauf.db`, `ankauf.db-wal`, folder `uploads/`). Za konzistentnu kopiju baze dok aplikacija radi koristiti `sqlite3 ankauf.db ".backup backup.db"`.

## Struktura

```
app/(site)/            javne stranice (DE)
  page.tsx             početna
  auto-verkaufen/      formular u 4 koraka
  autoankauf/[ort]/    25 lokalnih SEO stranica (9 pokrajina + 16 gradova)
  [thema]/             3 tematske stranice (ohne Pickerl, Motorschaden, Unfallauto)
app/admin/             admin panel (BS): prijava, pregled, zahtjevi, postavke
app/api/anfrage        prijem formulara (validacija, anti-spam, fotografije)
app/api/p              anonimna statistika posjeta (bez kolačića, bez IP adrese)
app/api/admin/foto     fotografije, samo za prijavljene administratore
lib/site.ts            ⚠ naziv, kontakt i Impressum podaci: ovdje se sve mijenja
lib/locations.ts       sadržaj lokalnih stranica
lib/content.ts         FAQ, tematske stranice, koraci
lib/vehicle.ts         marke, modeli, statusi
lib/austria-map.ts     SVG karta (generiše scripts/geo2svg.py)
```

## Prije puštanja u rad

1. **`lib/site.ts`**: pravi naziv firme (radni naziv je „Ankaufwerk“), telefon, WhatsApp, e-mail, radno vrijeme i podaci za Impressum (sve vrijednosti u `[...]`).
2. **Rok odgovora** („innerhalb von 24 Stunden“) potvrditi s klijentom, jer se na stranici navodi kao obećanje.
3. **Regije u `lib/locations.ts`**: ostaviti samo one koje klijent stvarno pokriva.
4. **Datenschutzerklärung**: upisati hosting i e-mail provajdera, a tekst dati na pravnu provjeru.
5. **Über uns**: tekst prilagoditi klijentu, idealno dodati pravu fotografiju.
6. Nakon objave: Google Search Console, poslati `sitemap.xml`, Google Business profil.

## Zaštita i privatnost (ukratko)

- Fotografije i podaci nisu javni. Fotografije servira samo autentificirana ruta, a `/admin` i `/api` imaju `noindex`.
- Anti-spam: honeypot polje, vremenska zamka (min. 4 s), rate limit (6 zahtjeva na sat po IP adresi), serverska validacija i provjera da je upload zaista slika.
- Prijava: scrypt hash, potpisani HttpOnly cookie, rate limit na prijavu.
- GDPR: trajno brisanje zahtjeva sa svim fotografijama, a dashboard upozorava na zahtjeve bez kupovine starije od 12 mjeseci.

Karta: GeoJSON-TopoJSON-Austria (Flooh Perlot), podaci Statistik Austria, CC BY 4.0. Navedeno je u Impressumu i ispod karte.
