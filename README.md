# Paacty

[Home](index.html) · [Lenen](lenen.html) · [Het leenspel](leenspel.html) · [Protocol](protocol.html) · [PAACT 1.0](docs/PAACT-NL-1.0.pdf)

Nederlandstalige, statische website voor **paacty.com**. De bonnen zijn fictief. De site verwerkt geen betalingen en vraagt geen persoonsgegevens. De bronbestanden staan op de lokale Git-branch `main`. Publicatie en de instellingen bij Hostnet zijn aparte stappen.

## Lokaal bekijken

Dubbelklik op `index.html`. Alle pagina’s, afbeeldingen, scripts en lettertypen staan in deze map. Je hebt geen server, pakketbeheerder of bouwstap nodig.

- Open [Lenen](lenen.html). Kies 23:59 en 00:01. De uitkomst wisselt tussen op tijd en te laat. De twee proeven in de pdf toetsen de grens op de seconde.
- Open [Test de bonnen](index.html#bonnen). Wissel tussen A en B met een klik, een tik of met Tab en de pijltjestoetsen. Bon A toont ‘Op tijd!’ en bon B ‘We weten het niet zeker’. Beide gaan over dezelfde betaling. Op 17 december is 10:59:58 in Amsterdam gelijk aan 09:59:58 UTC.
- Vergroot de illustratie met het pictogram rechtsonder. Sluit met Escape. De volledige PNG wordt pas op verzoek geladen. De kleine WebP is voor schermen tot en met 700 CSS-pixels.
- Open ‘Protocol’ en controleer de vijf uitkomsten. De webeditie bevat de proefbestanden van versie 1.0 zoals beschreven in het werkdocument. Bij openen via een lokaal bestand kan een browser de pdf direct tonen.
- In het netwerkpaneel van Chrome horen bij de eerste weergave uitsluitend bestanden uit deze map te staan. Test ook op 375 pixels en met minder beweging ingeschakeld. De demo werkt zonder JavaScript. Voor confetti en de vergrote illustratie in een dialoog is JavaScript nodig.

## Het leenspel lokaal testen

Open [Het leenspel](leenspel.html) direct of via Home of Lenen. Het spel werkt met fictieve bedragen en heeft JavaScript nodig. Er is geen account, opslag van spelkeuzes of communicatie met een bank. Alle spelgegevens zitten in het geheugen van de pagina. Bij online gebruik ontvangt de webhost wel de normale aanvragen voor de pagina en de bijbehorende bestanden.

| Plafond | Keuze | Route | Oordeel over de bon | Over | Sterren |
| --- | --- | --- | --- | ---: | ---: |
| € 0 | Zelf plakken | Pontje | Op tijd | € 35 | 3 |
| € 15 | Op papier | Omfietsen | Onzeker | € 5 | 3 |
| € 20 | Speelbank | Omfietsen | Op tijd | € 5 | 3 |
| € 20 | Speelbank | Pontje | Op tijd | € 0 | 2 |

Controleer ook dat je bij de papieren afspraak geen kaartje voor het pontje kunt kopen. Vraag na het oordeel om de exacte tijd. De aanvullende verklaring maakt de terugbetaling aantoonbaar op tijd. Bij de speelbank is 16.35 precies op de grens. Het bericht komt pas om 17.20 binnen. Herstart met Opnieuw om terug te gaan naar het standaardplafond van € 15.

## Nog in te vullen

1. **Contactadres**. Zoek in de vier HTML-bestanden naar `CONTACT_EMAIL`. Vervang de bijbehorende contacttekst door een mailto-link zodra het adres beschikbaar is. Er staat nu ‘Contact · e-mailadres volgt’.
2. **GitHub-eigenaar**. Gebruik hieronder de gebruikersnaam of organisatienaam die de repository beheert. Deze bepaalt ook het doel voor `www`.
3. **Engels, eventueel later**. Zet vertalingen onder `en/`, met `lang="en"`, eigen metadata en relatieve verwijzingen naar `../assets/` en `../docs/`. Voeg de taalkeuze pas toe zodra er vertalingen zijn.

## Publiceren door Wiard

### 1. GitHub voorbereiden

1. Verifieer bij voorkeur eerst `paacty.com` in de [Pages-instellingen van het GitHub-account](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages). Voeg bij Hostnet alleen het daarvoor getoonde TXT-record toe en laat het daarna staan.
2. Maak op GitHub een lege repository `paacty.com` aan zonder README of andere startbestanden. Controleer vóór publicatie ook de inhoud van de downloadbare pdf, inclusief de bijlagen. Alle bestanden van een openbare repository zijn zichtbaar.
3. Voer de volgende opdrachten uit vanuit de lokale projectmap. Vervang `GITHUB_NAAM` door de eigenaar van de repository.

```sh
git remote add origin https://github.com/GITHUB_NAAM/paacty.com.git
git push -u origin main
```

4. Ga binnen de repository naar **Settings → Pages → Build and deployment**. Kies **Deploy from a branch**, vervolgens **main** en **/ (root)**. Sla op. Zie [GitHub over de publicatiebron](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
5. Controleer bij **Custom domain** dat `paacty.com` is opgeslagen voordat je het webverkeer bij Hostnet omleidt. Het bestand [CNAME](CNAME) bevat alleen die domeinnaam. `.nojekyll` zorgt dat GitHub de statische bestanden direct publiceert.

### 2. DNS voor paacty.com bij Hostnet

Ga naar **Mijn Hostnet → Diensten → paacty.com → ⋯ → DNS wijzigen**. Exporteer eerst de huidige zone. Vergelijk de actuele regels met de schermafbeelding van 17 december 2026. Zie [Hostnet over DNS wijzigen](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360014581437-DNS-wijzigen).

- Vervang voor `paacty.com` het oude A-record `91.184.0.200` en het AAAA-record `2a02:2268:1:0:f816:3eff:fe7b:63c6` door de onderstaande acht records. Schakel overeenkomstige standaardrecords uit als Hostnet dat vereist. Laat de oude webadressen niet naast die van GitHub staan.
- Wijzig het bestaande CNAME-record voor `www.paacty.com`. Het doel wordt de GitHub Pages-host van de eigenaar, zonder https, repositorynaam of pad.
- Op de schermafbeelding staat `*.paacty.com` nog op Hostnet. Controleer eerst of andere diensten dit gebruiken. Vervang benodigde subdomeinen door expliciete records en verwijder de wildcard als hij overbodig is. Laat een wildcard nooit naar GitHub Pages wijzen.
- Laat de mailinstellingen, waaronder SPF, DMARC, DKIM en eventuele MX-records, intact. Het SPF-record op de schermafbeelding bevat ook het [mechanisme `a` uit RFC 7208](https://www.rfc-editor.org/rfc/rfc7208.html#section-5.3). Laat de mailbeheerder nagaan of de gewijzigde webadressen gevolgen hebben voor de gewenste verzenders. Neem geen algemene DNS-template over.

De adressen hieronder zijn op 17 december 2026 gecontroleerd in de [officiële GitHub Pages-handleiding](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Elke adresregel is één afzonderlijk record.

| Recordnaam | Type | Inhoud |
| --- | --- | --- |
| paacty.com | A | 185.199.108.153 |
| paacty.com | A | 185.199.109.153 |
| paacty.com | A | 185.199.110.153 |
| paacty.com | A | 185.199.111.153 |
| paacty.com | AAAA | 2606:50c0:8000::153 |
| paacty.com | AAAA | 2606:50c0:8001::153 |
| paacty.com | AAAA | 2606:50c0:8002::153 |
| paacty.com | AAAA | 2606:50c0:8003::153 |
| www.paacty.com | CNAME | wiard.github.io |

De huidige TTL van 14400 seconden is vier uur. Houd rekening met bestaande caches. Controleer na het opslaan de uitkomst met deze opdrachten.

```sh
dig +short paacty.com A
dig +short paacty.com AAAA
dig +short www.paacty.com CNAME
```

### 3. HTTPS en paacty.nl

Zodra GitHub Pages de DNS heeft gecontroleerd en het certificaat klaar is, vink je in **Settings → Pages** de optie **Enforce HTTPS** aan. Volgens GitHub kan het tot 24 uur duren voordat die optie beschikbaar is. Controleer `https://paacty.com` en `https://www.paacty.com` en test de pdf-download.

Ga daarna in [Mijn Hostnet naar Domeinnaam doorsturen](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360015283298-Hoe-kan-ik-de-functie-domeinnaam-doorsturen-instellen) voor **paacty.nl**. Kies voor een permanente [301-omleiding](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360014825697-Doorsturen-met-de-functie-domeinnaam-doorsturen) naar `https://paacty.com/`. Controleer of de doorstuurdienst ook `www.paacty.nl` en HTTPS voor beide bronadressen ondersteunt. Test beide namen met en zonder www via HTTP en HTTPS. Een certificaat voor de .com-site dekt de .nl-adressen niet.

## Materiaal

De winkelscène komt uit figuur 1 van de door Wiard aangeleverde pdf. De PNG en beide WebP-bestanden zijn afgeleid van de ingesloten JPEG van 1536 × 1024 pixels. De site laat uitsneden van dezelfde afbeelding zien. De deelafbeelding is de volledige PNG. Het woordmerk en de tekst gebruiken lokaal opgeslagen [Fredoka](assets/fonts/fredoka-OFL.txt) en [Nunito](assets/fonts/nunito-OFL.txt) met de SIL Open Font License.
