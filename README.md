# Paacty

[Website](https://paacty.com/) · [Het verhaal van Noor](index.html) · [Lenen](lenen.html) · [Speel het leenspel](leenspel.html) · [Protocol](protocol.html) · [Werkdocument 1.0 (pdf)](docs/PAACT-NL-1.0.pdf)

[In het kort](#in-het-kort) · [Begrippen](#de-ontologie-van-paact) · [Worlds](#paacty-als-economie-van-vertrouwen) · [Planning](#planning) · [Lokaal bekijken](#lokaal-bekijken) · [Publiceren](#publiceren-via-github-pages)

## In het kort

**PAACT** staat voor *Protocol for Actors, Agreements, Context and Time*. Het beschrijft hoe je een afspraak vastlegt, wiens verklaring meetelt en hoe je later controleert waarop een beslissing berustte.

**Paacty** laat je dat uitproberen. Vergelijk twee betaalbonnen, kijk wat er gebeurt als Daan een voorschot terugbetaalt of speel het leenspel. De voorbeelden zijn fictief. De site voert geen betalingen uit en verstrekt geen leningen.

De volgende onderzoeksvraag is of twee spelers onder een pseudoniem zelf afspraken kunnen maken die een derde kan controleren. De proef **Trust** voor twee spelers is in ontwikkeling. Het huidige leenspel speel je alleen.

## De vraag van Noor

Noor koopt een mok bij Studio Noord voor € 24,50. De winkel wil het geld uiterlijk om 10.00 uur op de rekening hebben. Om tien uur staat de factuur nog open. Heeft Noor te laat betaald?

| Tijd op 17 december 2026 (UTC) | Wat gebeurt er? |
| --- | --- |
| 09:59:58 | De bank schrijft het geld bij op de rekening van Studio Noord. |
| 10:00:00 | De winkel controleert het register. Daar staat alleen het betaalverzoek. |
| 10:00:07 | De bevestiging van de bank komt in het register. |

**Noor heeft op tijd betaald.** Om tien uur kon de winkel dat nog niet uit het register afleiden. Bewijst de bon alleen de boekdag, dan blijft de betaling bevestigd en de tijdigheid onzeker. [Vergelijk beide bonnen](index.html#bonnen).

Bij een [voorschot onder vrienden](lenen.html) kunnen Noor en Daan vooraf afspreken dat Noors eigen ontvangstverklaring volstaat. Dezelfde tijdregel werkt dan met een andere bron.

## De ontologie van PAACT

### Negen begrippen

| Begrip | Betekenis | Voorbeeld |
| --- | --- | --- |
| Namespace | Een domein waarbinnen namen betekenis hebben | `klanten` |
| Avatar | De naam waaronder een partij optreedt | `klanten/noor` |
| World | Een versie van de regels voor een bepaald soort afspraken | `studio-noord/facturen/v2` |
| Afspraak | Wat de partijen vastleggen, inclusief bedrag, termijn en toegelaten bron | Factuur F-104 |
| Bron | De avatar van wie een verklaring voor deze afspraak telt | De bank van Studio Noord |
| Bewijs | Het oorspronkelijke bericht waartegen je een verklaring kunt controleren | De bevestiging van de bijschrijving |
| Transition | Een genummerde stap in de geschiedenis van een afspraak | `requested`, `paid` of `supplement` |
| Register | De opslag die de stappen in volgorde vastlegt | De eerste twee rijen van F-104 |
| Beslissing | Een oordeel met het tijdstip en de laatste meegewogen stap | Open bij stap 1, op tijd betaald bij stap 2 |

### Drie soorten tijd

1. **Gebeurtenistijd** geeft aan wanneer iets volgens het bewijs gebeurde. Dat kan een enkele seconde zijn of een interval.
2. **Registratietijd** geeft aan wanneer de verklaring in het register kwam.
3. **Beslismoment** geeft aan wanneer iemand op basis van de beschikbare rijen een oordeel vormde.

De deadline is een voorwaarde van de afspraak. Voor F-104 telt de laatste toegestane seconde mee. Ligt het hele mogelijke boekingsinterval uiterlijk op de deadline, dan is de betaling op tijd. Ligt het er helemaal na, dan is ze te laat. Bij een interval dat de grens overspant of een onbekende boekingstijd blijft de tijdigheid onzeker.

### Vier regels voor het register in PAACT 1.0

1. Het register voegt alleen rijen toe. Eerdere rijen blijven ongewijzigd.
2. Per afspraak beginnen de volgnummers bij 1 en lopen ze zonder gaten op.
3. Dezelfde combinatie van bron en betaalreferentie mag maar één keer als `paid` voorkomen, ook over afspraken heen. Sterker bewijs voor die betaling krijgt een eigen `supplement`.
4. Elke rij bevat de SHA-256-hash van de exacte bytes van het afgesproken regelbestand.

### Waar staat de geschiedenis?

De World wijst een beheerder aan. PAACT gebruikt een gewoon register en geen blockchain. Het oorspronkelijke bewijs en de regelbestanden worden apart bewaard. Een hash maakt het mogelijk de bewaarde bytes te vergelijken. De herkomst van het bewijs en de instemming van de partijen vragen elk een eigen controle.

Bij de beslissing bewaart de lezer het tijdstip en het laatst geziene volgnummer `k`. Met de eerste `k` rijen kan een volgende lezer de beslissing reconstrueren zolang het bewijs nog beschikbaar is. Nieuwe informatie mag het oordeel veranderen. De eerdere beslissing blijft verklaarbaar.

## Paacty als economie van vertrouwen

> Je begint met niets. Behalve het vertrouwen van een ander.

Dit is het uitgangspunt van **Trust**, een van zeven voorgestelde spelwerelden. Elke World heeft eigen regels. De tabel beschrijft het onderzoeksplan.

| World | Wat onderzoeken we? |
| --- | --- |
| Village | Wat gebeurt er als iedereen met evenveel spelpunten begint? |
| Trust | Welke afspraken ontstaan als spelers elkaar persoonlijk uitstel geven? |
| Circle | Wat verandert er als iemand per afspraak uitdrukkelijk instaat voor een ander? |
| Time | Hoe ruilen spelers diensten als ze in uren rekenen? |
| Bank | Hoe gaan spelers om met een fictieve spelbank, een limiet en rente in spelpunten? |
| Commons | Hoe nemen deelnemers samen beslissingen over een gezamenlijke kas? |
| Agents | Hoe verandert het spel wanneer herkenbare AI-actoren deelnemen? |

### Waarom Trust een register nodig heeft

Groene Uil staat Rode Vos toe voor maximaal tien spelpunten op de pof te kopen. Beiden tekenen voor een kaart én een kompas van elk zeven punten. Welke aankoop past nog binnen de limiet?

| Volgorde bij Uil | Voorstel | Beslissing | Nog beschikbaar |
| --- | --- | --- | ---: |
| 1 | Kaart · 7 punten | Aanvaard | 3 |
| 2 | Kompas · 7 punten | Boven de limiet | 3 |
| 3 | Touw · 3 punten | Aanvaard | 0 |

Alle drie de voorstellen hebben geldige handtekeningen van Uil en Vos. Het register controleert de beschikbare ruimte en legt de beslissing in dezelfde bewerking vast. Voorstellen die dezelfde limiet gebruiken, krijgen daarom ook een volgorde **over de afspraken heen**. Komt het kompas als eerste, dan past de kaart niet meer.

Het tegoed van Uil is een persoonlijke vordering op Vos. Uil kan het nergens anders uitgeven. Wie twee eigen avatars elkaar duizenden punten laat toekennen, krijgt daarmee geen koopkracht bij een derde.

## Uitgangspunten voor het spel

- Spelers kiezen een pseudoniem. Een herkenbare geschiedenis kan alsnog naar iemand leiden. Afspraken blijven in beginsel bij de betrokken partijen en de aangewezen beheerder.
- Deelname aan de voorgestelde proef is gratis. Alle artikelen en punten bestaan alleen in het spel. Er is geen aankoop, uitbetaling, omwisseling of prijs met geldwaarde.
- AI-actoren krijgen altijd een zichtbaar label en een eigen World. Aan de eerste Trust-ronde doen alleen mensen mee.

## Planning

| Stap | Doel | Stand |
| --- | --- | --- |
| 1 | Noors betaling en het voorschot aan Daan controleerbaar maken | [PAACT 1.0](docs/PAACT-NL-1.0.pdf) met proefbestanden in de pdf |
| 2 | Een speler laten oefenen met lenen, tijd en bewijs | [Leenspel](leenspel.html) beschikbaar |
| 3 | Ondertekenen met twee sleutelparen en één persoonlijke limiet testen | Herhaalbaar pakket lokaal getest, nog niet gepubliceerd in deze repository |
| 4 | Twee mensen op afzonderlijke computers laten tekenen en een derde laten controleren | Nog te beproeven |
| 5 | Een besloten Trust-ronde spelen en evalueren | Voorstel |

De lokale proef gebruikt vier aparte mappen op één computer voor de twee spelers, het register en de controleur. Twee parallel gestarte processen konden samen de limiet niet overschrijden. Het pakket bevat code, fictieve invoer, verwachte uitvoer en SHA-256-hashes. Deze proef staat los van de bijlagen bij PAACT 1.0.

### Vier acceptatiecriteria voor de volgende stap

1. Beide avatars ondertekenen exact hetzelfde voorstel met dezelfde regelversie.
2. Het register geeft elke nieuwe beslissing op de gedeelde kredietlijn een volgnummer en registratietijd. Een herhaling telt maar één keer.
3. Een derde kan met het voorstel, de twee vertrouwde publieke sleutels en het regelbestand beide handtekeningen en de regelhash controleren.
4. Met de relevante geschiedenis kan die derde de beschikbare ruimte en het oordeel bij elke stap zelfstandig narekenen.

**Open vraag.** Als de laatste rij ontbreekt, kan het resterende deel van de geschiedenis nog steeds kloppen. Hoe kan de lezer onafhankelijk vaststellen dat de aangeleverde reeks compleet is tot het beslismoment?

### Spelregels voor de besloten proef

Het voorstel is een ronde van veertien dagen met tien volwassen spelers. Iedereen begint met nul schuld en nul kredietruimte. Iedere speler wordt uitgenodigd om voor drie anderen een persoonlijke limiet te kiezen. Nul blijft een geldige keuze. Een kleine catalogus met een kaart, kompas, touw en lamp geeft spelers iets om te ruilen.

Een onafhankelijke spelleider zonder eigen avatar in deze World behandelt geschillen. Betwiste ruimte blijft bezet tot de beslissing is vastgelegd. Deelnemers krijgen vooraf uitleg over spelgegevens, bewaartermijnen en stoppen. Deelname aan aanvullend gedragsonderzoek is een afzonderlijke, vrijwillige keuze.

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

De keuze van een licentie voor de eigen code en het werkdocument staat nog open. De lettertypen hebben hun eigen licenties, zoals vermeld onder Materiaal.
