# Paacty

**Je begint met niets. Behalve het vertrouwen van een ander.**

[Home](index.html) · [Lenen](lenen.html) · [Het leenspel](leenspel.html) · [Protocol](protocol.html) · [PAACT 1.0 (pdf)](docs/PAACT-NL-1.0.pdf)

Dit is de broncode van de Nederlandstalige, statische website [paacty.com](https://paacty.com). De site laat zien wat Paacty is en wat het protocol PAACT doet, aan de hand van fictieve voorbeelden. De site verwerkt geen betalingen. De demonstraties vragen geen persoonsgegevens. De webhost ontvangt bij een bezoek wel de gebruikelijke verzoeken voor webbestanden.

> **In ontwikkeling.** Je kunt nog niet via Paacty betalen, lenen of afspraken vastleggen. Alle bedragen, bonnen en personen op deze site zijn fictief.

[In het kort](#in-het-kort) · [Begrippen](#de-ontologie-van-paact) · [Worlds](#paacty-als-economie-van-vertrouwen) · [Planning](#planning) · [Lokaal bekijken](#lokaal-bekijken) · [Publiceren](#publiceren-via-github-pages)

---

## In het kort

| | Wat het is |
|---|---|
| **PAACT** | *Protocol for Actors, Agreements, Context and Time*. Een voorstel voor een open protocol voor afspraken en vertrouwen. Het legt vast wie wat heeft afgesproken, wie mag verklaren dat de afspraak is nagekomen, en welke informatie een beslissing onderbouwde. |
| **Paacty** | De website waarop je PAACT uitprobeert. Het plan is een speleconomie waarin mensen onder een pseudoniem afspraken maken en vertrouwen opbouwen. |

PAACT verplaatst zelf geen geld en geen goederen. Met de regels, de relevante geschiedenis en het bijbehorende bewijs kan een controleur een eerder oordeel narekenen.

## De vraag waar het mee begon

Noor moet € 24,50 betalen, uiterlijk om 10.00.00 uur UTC. De bank schrijft het bedrag om 09.59.58 bij. Het bewijs bereikt de winkel om 10.00.07.

Om tien uur stond alleen het betaalverzoek in het register. Toch betaalde Noor op tijd. Beide uitspraken zijn waar. PAACT bewaart ze allebei, en laat zien hoe de precisie van het bewijs bepaalt welk oordeel mogelijk is. Bij deze betaling toont bon A de precieze seconde en is de uitkomst ‘op tijd’. Bon B vermeldt alleen de dag. De deadline valt binnen die dag, dus blijft de tijdigheid onzeker. [Vergelijk beide bonnen](index.html#bonnen). Het werkdocument [PAACT 1.0](docs/PAACT-NL-1.0.pdf) werkt dit uit, met een proef die iedereen kan herhalen.

## De ontologie van PAACT

### Negen begrippen

| Begrip | Betekenis | Voorbeeld |
|---|---|---|
| **Namespace** | Het domein waarin namen een vaste betekenis hebben | `paacty/trust` |
| **Avatar** | Een actor onder pseudoniem. In Trust heeft deze een eigen tekensleutel | Rode Vos, `banken/voorbeeldbank` |
| **World** | De spelregels, vastgelegd in een regelbestand met een SHA-256-hash | Trust, `studio-noord/facturen/v2` |
| **Agreement** | Een afspraak tussen avatars onder één versie van de regels | factuur F-104, een vriendenlening |
| **History** | De geordende stappen bij een afspraak. H(k) omvat de eerste k rijen | open, daarna betaald |
| **Transition** | Eén genummerde stap in een afspraak | `requested`, `paid`, `supplement` |
| **Evidence** | Bewijs buiten het register, waarnaar een hash verwijst | een bankbericht, een ontvangstverklaring |
| **Register** | Bepaalt per afspraak de volgorde en de registratietijd | `beheer/archief` |
| **Decision** | Een oordeel bij een bepaalde stand van het register | "om 10.00 uur: open" |

### Drie soorten tijd

- **Gebeurtenistijd** beschrijft wanneer iets volgens de bron gebeurde. Dat is een interval van L tot U, omdat bewijs niet altijd op de seconde is.
- **Registratietijd** beschrijft wanneer het register de verklaring opnam.
- **Beslistijd** geeft het moment aan waarop iemand oordeelde. Het volgnummer k vermeldt welke rijen meetelden.

### Vier uitgangspunten

1. Het register voegt alleen toe. Per afspraak lopen de volgnummers vanaf 1, zonder gaten.
2. De World bepaalt welke bronnen zijn toegestaan. De afspraak legt vast wiens verklaring meetelt.
3. Een bewaard oordeel moet uit dezelfde geschiedenis, het bewijs en de afgesproken regels opnieuw af te leiden zijn.
4. Zolang de afspraak later bewijs toelaat, verandert een latere registratie van hetzelfde bewijs de tijdigheid van die betaling niet.

De kern beschrijft **hoe** afspraken worden vastgelegd. Een World beschrijft **wat** een afspraak in die wereld betekent. Daardoor draagt hetzelfde protocol een factuur, een vriendenlening en een spel van vertrouwen.

### Waar de geschiedenis staat

- **Het register** legt de volgorde vast. In Trust krijgen ook verschillende voorstellen voor dezelfde kredietlijn samen één volgorde.
- **De avatars** kunnen in de lokale proef na elke stap een ondertekende stand van het register bewaren. De beheerder maakt die aan en deelt hem afzonderlijk.
- **Het oorspronkelijke betaalbewijs** blijft in PAACT 1.0 buiten het register. De rij bevat onder meer een verwijzing en een hash. Zonder het oorspronkelijke bewijs is volledige hercontrole niet mogelijk. Gegevens in de rij kunnen nog steeds herleidbaar zijn.

PAACT gebruikt geen blockchain. Het register is gewone opslag die alleen toevoegt, met een beheerder die de World aanwijst.

## Paacty als economie van vertrouwen

**Kies wie je bent. Bepaal wie je vertrouwt.**

In de voorgestelde spelwerelden kiezen spelers een avatar met een eigen sleutel. Ze kunnen een afspraak samen ondertekenen onder een pseudoniem. Een pseudoniem met een herkenbare geschiedenis kan alsnog naar iemand leiden. Het huidige leenspel op de website speel je alleen.

### Zeven voorgestelde Worlds

| World | Beginpositie | Principe | Onderzoeksvraag |
|---|---:|---|---|
| **Village** | 100 punten | Gelijk startkapitaal | Ontstaat ongelijkheid vanzelf? |
| **Trust** | 0 punten | Persoonlijk wederzijds krediet | Aan wie durf je iets te lenen? |
| **Circle** | 0 punten | Een vriend staat per afspraak uitdrukkelijk in voor een ander | Hoe verspreidt vertrouwen zich? |
| **Time** | 0 uur | Uren als rekeneenheid | Wat gebeurt er zonder geldprijzen? |
| **Bank** | 0 punten | Centrale spelbank met rente | Hoe gaan spelers om met schuld? |
| **Commons** | Gezamenlijke pot | Gemeenschappelijk beheer | Hoe deel je bezit en opbrengst? |
| **Agents** | Variabel | Zichtbaar gelabelde AI-actoren | Hoe handelen mensen met agents? |

### World Trust

Iedereen begint op nul, en iedere vertrouwenslimiet ook. Stel dat Groene Uil de limiet voor Rode Vos op 50 punten zet. Rode Vos koopt voor 20 punten bij Groene Uil. Rode Vos staat dan op −20, Groene Uil op +20, en er is nog 30 punten vertrouwen over. Samen blijft het nul.

Krediet is in Trust **persoonlijk en niet overdraagbaar**. Een tegoed bij Rode Vos is een vordering op Rode Vos, en niemand anders hoeft het te accepteren. Twee eigen avatars kunnen elkaar een groot tegoed geven. Daarmee krijgen ze geen bestedingsruimte bij een derde. Het idee van persoonlijke kredietlimieten komt uit het [oorspronkelijke Ripple-ontwerp van Ryan Fugger (2004)](https://ripple.ryanfugger.com/decentralizedcurrency.pdf).

### Waarom een register nodig is

Uil geeft Vos in de technische proef een limiet van tien punten. Beiden tekenen voor een kaart van zeven en een kompas van zeven. Het register aanvaardt de kaart en weigert het kompas. Voor een touw van drie punten is precies genoeg ruimte. Twee geldige handtekeningen zeggen op zichzelf niets over de ruimte die op dat moment nog vrij was.

### Is het verhaal compleet?

Als de rij voor het touw ontbreekt, kloppen de eerste twee rijen nog steeds. In Trust-proef 02 bewaart Vos daarom apart een **checkpoint**. Het register ondertekent voor deze kredietlijn het aantal rijen, de hash van de reeks en het tijdstip dat het zelf opgeeft.

| Aangeboden geschiedenis | Onafhankelijk bewaarde stand | Wat kan de lezer vaststellen? |
| --- | --- | --- |
| Drie rijen | 3 | De eerste drie rijen kloppen als de hash overeenkomt. |
| Twee rijen | 3 | Er ontbreekt minstens één rij. |
| Twee rijen | 2 | De eerste twee kloppen. De lezer kan de derde niet ontdekken. |
| Twee ondertekende standen voor dezelfde lijn en lengte | Verschillende hashes | Het register heeft tegenstrijdige standen afgegeven. |

De beslissing bewaart het gebruikte volgnummer, het beslismoment en de ondertekende stand. Bij Noor zou een stand voor rij 1 de verklaring van het register over de openstaande factuur onderbouwen. De werkelijke ontvangsttijd bij Studio Noord en de juistheid van de registerklok zijn daarmee nog niet bewezen.

Beide Trust-proeven zijn lokaal herhaald met fictieve gegevens. De pakketten zijn nog niet in deze repository gepubliceerd. De [pdf van PAACT 1.0](docs/PAACT-NL-1.0.pdf) bevat de eerdere proeven voor de tijdregel en de beslissingen.

### Uitgangspunten voor het spel

- Geen verplichte echte naam, e-mail of telefoonnummer.
- Een eigen sleutel per avatar. De technische proef heeft nog geen herstelmogelijkheid.
- Geen openbare schuldgeschiedenis als standaard. De speler kiest wat zichtbaar is.
- Geen automatische koppeling tussen avatars van dezelfde persoon.
- De huidige proef gebruikt fictieve gegevens en voert geen kredietbeoordeling uit.
- Spelpunten hebben geen waarde buiten het spel en zijn niet te kopen of in te wisselen.
- AI-agenten zijn altijd herkenbaar als agent.

## Planning

| Stap | Inhoud | Status |
|---|---|---|
| 1 | Website met bonnen, lenen en leenspel | Online |
| 2 | Werkdocument PAACT 1.0 met herhaalbare proeven | Gereed |
| 3 | Twee mensen op verschillende computers ondertekenen een afspraak en testen een ontbrekende laatste rij | Volgende mijlpaal |
| 4 | Besloten proef in World Trust met tien volwassenen gedurende veertien dagen | Gepland |
| 5 | PAACT 1.1 met instemming, vertrouwenslimieten en ondertekende standen | Gepland |

### Vijf voorgestelde acceptatiecriteria voor PAACT 1.1

1. Beide avatars ondertekenen exact dezelfde afspraak en dezelfde regelversie.
2. Het register geeft elke nieuwe beslissing op dezelfde kredietlijn een volgnummer en registratietijd. Dubbele berichten tellen één keer.
3. Een onafhankelijke toepassing kan de handtekeningen en de regelversie controleren.
4. Een onafhankelijke toepassing kan met de relevante, controleerbare geschiedenis reconstrueren of de afspraak op dat moment was toegestaan.
5. Een onafhankelijke controleur kan met een apart bewaard, door het register ondertekend checkpoint of gelijkwaardig ontvangstbewijs toetsen of de aangeboden geschiedenis tot en met de bevestigde positie compleet en ongewijzigd is.

### Spelregels voor de besloten proef

Iedereen start op nul en kiest een pseudoniem. Iedere vertrouwenslimiet begint op nul. Iedere deelnemer kan voor drie anderen een limiet kiezen. Nul is een geldige keuze. Een kleine catalogus biedt fictieve artikelen om te ruilen. Er is geen rente en er zijn geen overdraagbare vorderingen. Betwiste afspraken worden geblokkeerd en beoordeeld door een vooraf aangewezen spelleider, die zelf niet meespeelt in dezelfde World. Deelnemers krijgen vooraf duidelijke informatie over het gebruik van hun gegevens. Aanvullend gedragsonderzoek is een afzonderlijke, vrijwillige keuze. Deelname is gratis, er zijn geen prijzen met geldwaarde, en de groep bestaat uit volwassenen.

Een eventuele betaaldienst in euro’s valt buiten deze spelproef en de huidige planning.

---

## Lokaal bekijken

Dubbelklik op [index.html](index.html). Alle pagina’s, afbeeldingen, scripts en lettertypen staan in deze map. Je hebt geen server, pakketbeheerder of bouwstap nodig.

- Open [Lenen](lenen.html). Kies 23:59 en 00:01. De uitkomst wisselt tussen op tijd en te laat. De twee proeven in de pdf toetsen de grens op de seconde.
- Open [Test de bonnen](index.html#bonnen). Wissel tussen A en B met een klik, een tik of met Tab en de pijltjestoetsen. Bon A toont ‘Op tijd!’ en bon B ‘We weten het niet zeker’. Beide gaan over dezelfde betaling. Op 17 december is 10:59:58 in Amsterdam gelijk aan 09:59:58 UTC.
- Vergroot de illustratie met het pictogram rechtsonder. Sluit met Escape. De volledige PNG wordt pas op verzoek geladen. De kleine WebP is voor schermen tot en met 700 CSS-pixels.
- Open [Protocol](protocol.html) en controleer de vijf uitkomsten. De webeditie bevat de proefbestanden van versie 1.0 zoals beschreven in het werkdocument. Bij openen via een lokaal bestand kan een browser de pdf direct tonen.
- In het netwerkpaneel van Chrome horen bij de eerste weergave uitsluitend bestanden uit deze map te staan. Test ook op 375 pixels en met minder beweging ingeschakeld. De bonnen op de homepage werken ook zonder JavaScript. Voor confetti en de vergrote illustratie in een dialoog is JavaScript nodig.

## Het leenspel lokaal testen

Open [Het leenspel](leenspel.html) direct of via Home of Lenen. Het spel werkt met fictieve bedragen en heeft JavaScript nodig. Er is geen account, opslag van spelkeuzes of communicatie met een bank. Alle spelgegevens zitten in het geheugen van de pagina. Bij online gebruik ontvangt de webhost wel de normale aanvragen voor de pagina en de bijbehorende bestanden.

| Plafond | Keuze | Route | Oordeel over de bon | Over | Sterren |
| --- | --- | --- | --- | ---: | ---: |
| € 0 | Zelf plakken | Pontje | Op tijd | € 35 | 3 |
| € 15 | Op papier | Omfietsen | Onzeker | € 5 | 3 |
| € 20 | Speelbank | Omfietsen | Op tijd | € 5 | 3 |
| € 20 | Speelbank | Pontje | Op tijd | € 0 | 2 |

Controleer ook dat je bij de papieren afspraak geen kaartje voor het pontje kunt kopen. Vraag na het oordeel om de exacte tijd. De aanvullende verklaring maakt de terugbetaling aantoonbaar op tijd. Bij de speelbank is 16:35 precies op de grens. Het bericht komt pas om 17:20 binnen. Herstart met Opnieuw om terug te gaan naar het standaardplafond van € 15.

## Onderhoud

- Vind de contacttekst in de HTML-bestanden met `git grep -l CONTACT_EMAIL -- '*.html'`. Vervang de bijbehorende contacttekst door een mailto-link zodra het adres beschikbaar is. Er staat nu ‘Contact · e-mailadres volgt’.
- Plaats een eventuele Engelse vertaling onder `en/` met `lang="en"`, eigen metadata en relatieve verwijzingen naar `../assets/` en `../docs/`. Voeg de taalkeuze pas toe zodra er vertalingen zijn.

## Publiceren via GitHub Pages

### Bestaande site bijwerken

De openbare repository is [wiard/paacty.com](https://github.com/wiard/paacty.com). GitHub Pages publiceert de hoofdmap van `main`. Controleer vóór publicatie de gewijzigde bestanden en eventuele pdf-bijlagen. Houd privésleutels, databases en echte spelgeschiedenissen buiten de repository.

Voer vanuit de lokale projectmap de controles uit. Dit voorbeeld publiceert alleen de README. Controleer vooraf ook welke lokale commits nog op publicatie wachten.

```sh
git status --short --branch
git log --oneline origin/main..HEAD
git diff -- README.md
git add -- README.md
git diff --cached --check
git diff --cached --stat
git commit -m "Werk de projectuitleg bij" -- README.md
git push origin main
```

Controleer daarna de [publicatie](https://github.com/wiard/paacty.com/actions), [paacty.com](https://paacty.com/), [www.paacty.com](https://www.paacty.com/) en de [pdf](docs/PAACT-NL-1.0.pdf).

### Instellingen bij herstel

De koppeling bestaat al. De onderstaande gegevens zijn bedoeld voor controle of herstel.

- De remote `origin` hoort bij `https://github.com/wiard/paacty.com.git`. Alleen als de remote ontbreekt, voeg je die toe met `git remote add origin https://github.com/wiard/paacty.com.git`.
- Bij [Settings → Pages](https://github.com/wiard/paacty.com/settings/pages) staat de [publicatiebron](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) op **Deploy from a branch**, **main**, **/ (root)**.
- **Custom domain** is `paacty.com`. Het bestand [CNAME](CNAME) bevat die domeinnaam. [.nojekyll](.nojekyll) zorgt dat GitHub de statische bestanden direct publiceert.
- Het domein is [geverifieerd voor het account wiard](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages). Bewaar het TXT-record voor `_github-pages-challenge-wiard.paacty.com` bij Hostnet.

### DNS bij Hostnet

Voor een gewone websitewijziging kan de DNS blijven staan. Exporteer vóór een eventuele DNS-wijziging de huidige zone via **Mijn Hostnet → Diensten → paacty.com → DNS wijzigen**. Zie [Hostnet over DNS wijzigen](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360014581437-DNS-wijzigen).

- Houd het hoofddomein en `www` vrij van conflicterende webadressen. Schakel overeenkomstige standaardrecords uit als Hostnet dat vereist. Laat geen wildcard naar GitHub Pages wijzen.
- Laat SPF, DMARC, DKIM, MX en andere mailinstellingen intact. Laat bij verhuizing van het webadres ook het [SPF-mechanisme a](https://www.rfc-editor.org/rfc/rfc7208.html#section-5.3) beoordelen. Een algemene DNS-template kan bestaande instellingen overschrijven.
- De [GitHub Pages-handleiding](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) vermeldt de volgende adressen. Dit is een referentietabel. De werkende configuratie op 17 december 2026 gebruikte voor het hoofddomein één A-record, `185.199.108.153`, en geen AAAA-record. Het CNAME-doel voor `www` is `wiard.github.io`.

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

Een TTL van 14400 seconden is vier uur. Met deze opdrachten controleer je de DNS-antwoorden.

```sh
dig +short paacty.com A
dig +short paacty.com AAAA
dig +short www.paacty.com CNAME
```

### HTTPS en paacty.nl

**Enforce HTTPS** is ingeschakeld voor GitHub Pages. Controleer na herstel van de domeinkoppeling of het certificaat voor beide adressen geldig is en of HTTP via een doorverwijzing eindigt op HTTPS.

```sh
curl -fsSIL http://paacty.com/
curl -fsSIL http://www.paacty.com/
curl -fsSI https://paacty.com/docs/PAACT-NL-1.0.pdf
```

Voor een eventuele doorverwijzing van **paacty.nl** kun je in [Mijn Hostnet](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360015283298-Hoe-kan-ik-de-functie-domeinnaam-doorsturen-instellen) een permanente [301-omleiding](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360014825697-Doorsturen-met-de-functie-domeinnaam-doorsturen) naar `https://paacty.com/` instellen. Test beide .nl-adressen met en zonder www via HTTP en HTTPS. Voor HTTPS op de .nl-adressen moet de doorstuurdienst ook die namen met een geldig certificaat bedienen.

## Materiaal

De winkelscène komt uit figuur 1 van de door Wiard aangeleverde pdf. De PNG en beide WebP-bestanden zijn afgeleid van de ingesloten JPEG van 1536 × 1024 pixels. De site laat uitsneden van dezelfde afbeelding zien. De deelafbeelding is de volledige PNG. Het woordmerk en de tekst gebruiken lokaal opgeslagen [Fredoka](assets/fonts/fredoka-OFL.txt) en [Nunito](assets/fonts/nunito-OFL.txt) met de SIL Open Font License.

## Licentie

© Wiard Vasen. De keuze van een licentie voor de eigen code en het werkdocument staat nog open. De lettertypen hebben hun eigen licenties, zoals vermeld onder Materiaal.
