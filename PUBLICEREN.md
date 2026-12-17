# Paacty publiceren

[Terug naar de README](README.md) · [Website](https://paacty.com/) · [Publicaties op GitHub](https://github.com/wiard/paacty.com/actions)

Wiard beheert de publicatie. De openbare repository [wiard/paacty.com](https://github.com/wiard/paacty.com) bestaat al. GitHub Pages publiceert de hoofdmap van de branch `main`.

## Een wijziging publiceren

Voor een gewone wijziging volstaan een commit en een push. De domeinkoppeling en DNS kunnen blijven staan. Controleer vanuit de projectmap de branch, gewijzigde bestanden en alle nog te publiceren commits. Dit voorbeeld werkt de twee handleidingen bij.

```sh
git fetch origin main
git status --short --branch
git log --oneline origin/main..HEAD
git diff -- README.md PUBLICEREN.md
git add -- README.md PUBLICEREN.md
git diff --cached --check
git diff --cached -- README.md PUBLICEREN.md
git commit -m "Werk de projectuitleg en publicatiehandleiding bij" -- README.md PUBLICEREN.md
git diff --stat origin/main..main
git push origin main
```

Controleer de uitkomst bij [Actions](https://github.com/wiard/paacty.com/actions). Test daarna de [homepage](https://paacty.com/), het [leenspel](https://paacty.com/leenspel.html), [Samen](https://paacty.com/samen.html) en beide downloads voor [Samen 01.2](https://paacty.com/docs/Paacty-Samen-01.2.pdf) en [PAACT 1.0](https://paacty.com/docs/PAACT-NL-1.0.pdf).

## 1. GitHub voorbereiden

De site is al ingericht. Gebruik deze stappen bij controle of herstel.

1. Controleer of `paacty.com` bij de [Pages-instellingen van het GitHub-account](https://github.com/settings/pages) is geverifieerd. Volg zo nodig de [handleiding voor domeinverificatie](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages). Bewaar in Hostnet het TXT-record voor `_github-pages-challenge-wiard.paacty.com` met de door GitHub getoonde code.
2. Alle bestanden van een openbare repository zijn zichtbaar. Controleer vóór publicatie ook de [downloadbare pdf](docs/PAACT-NL-1.0.pdf) en de ingesloten bijlagen. Controleer ook de [vier lege proefbladen](docs/Paacty-Samen-01.2.pdf). Houd ingevulde bladen, het checkpointpakket, privésleutels, databases en echte spelgeschiedenissen buiten de repository.
3. Kies bij [Settings → Pages](https://github.com/wiard/paacty.com/settings/pages) onder **Build and deployment** voor **Deploy from a branch**, vervolgens `main` en `/ (root)`. Sla eventuele wijzigingen op. Zie [GitHub over de publicatiebron](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Controleer vóór een DNS-wijziging of **Custom domain** op `paacty.com` staat. Het bestand [`CNAME`](CNAME) bevat alleen die domeinnaam. [`.nojekyll`](.nojekyll) zorgt dat GitHub de statische bestanden rechtstreeks publiceert.

## 2. DNS voor paacty.com bij Hostnet

**Gecontroleerd op 17 december 2026.** De werkende configuratie heeft voor `paacty.com` één A-record met `185.199.108.153` en geen AAAA-record. Het CNAME-record voor `www.paacty.com` verwijst naar `wiard.github.io`. De TTL van deze records is 14400 seconden, dus vier uur.

Ga voor wijzigingen naar **Mijn Hostnet → Diensten → paacty.com → ⋯ → DNS wijzigen**. Exporteer eerst de huidige zone. Vergelijk de records met de actuele instellingen en bewaar de export voor herstel. Zie [Hostnet over DNS wijzigen](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360014581437-DNS-wijzigen).

- Bij een verhuizing vanaf de oorspronkelijke Hostnet-configuratie vervang je het oude A-record `91.184.0.200` en verwijder of vervang je het oude AAAA-record `2a02:2268:1:0:f816:3eff:fe7b:63c6`. Maak waar nodig eerst de nieuwe records aan en schakel daarna de overeenkomstige standaardrecords uit. Laat geen oude webadressen naast die van GitHub staan.
- Gebruik voor `www.paacty.com` de GitHub Pages-host van de eigenaar, zonder protocol, repositorynaam of pad.
- De oorspronkelijke zone had een wildcard `*.paacty.com`. Controleer vóór verwijdering welke diensten die gebruiken. Maak zo nodig expliciete records voor de betrokken subdomeinen. Laat een wildcard nooit naar GitHub Pages wijzen.
- Laat de mailinstellingen intact, waaronder SPF, DMARC, DKIM en eventuele MX-records. Het oorspronkelijke SPF-record bevat het [mechanisme a uit RFC 7208](https://www.rfc-editor.org/rfc/rfc7208.html#section-5.3). Laat de mailbeheerder beoordelen wat een gewijzigd webadres voor de toegestane verzenders betekent. Vermijd het overschrijven van de zone met een algemene DNS-template.

### Referentietabel voor GitHub Pages

Onderstaande adressen zijn op 17 december 2026 gecontroleerd in de [officiële GitHub Pages-handleiding](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Controleer ze opnieuw vóór een latere DNS-wijziging. Elke regel staat voor één record. De tabel geeft de volledige reeks GitHub-adressen, inclusief de optionele IPv6-records.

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

Houd rekening met bestaande DNS-caches. Controleer na het opslaan de antwoorden.

```sh
dig +short paacty.com A
dig +short paacty.com AAAA
dig +short www.paacty.com CNAME
```

## 3. HTTPS en paacty.nl

### paacty.com

**Enforce HTTPS** is ingeschakeld. Bij een nieuwe koppeling vink je in **Settings → Pages** deze optie aan zodra GitHub de DNS heeft gecontroleerd en het certificaat klaarstaat. Volgens [GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) kan het tot 24 uur duren voordat de optie beschikbaar is.

Controleer of beide domeinnamen naar de beveiligde site leiden en of de pdf opent.

```sh
curl -fsSIL http://paacty.com/
curl -fsSIL http://www.paacty.com/
curl -fsSI https://paacty.com/
curl -fsSIL https://www.paacty.com/
curl -fsSI https://paacty.com/docs/PAACT-NL-1.0.pdf
```

### paacty.nl doorsturen

**Open stap op 17 december 2026.** De HTTPS-controle voor `paacty.nl` en `www.paacty.nl` gaf een certificaatfout. Een certificaat voor de .com-site dekt de .nl-adressen niet.

Stel in [Mijn Hostnet onder Domeinnaam doorsturen](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360015283298-Hoe-kan-ik-de-functie-domeinnaam-doorsturen-instellen) een permanente [301-omleiding](https://helpdesk.hostnet.nl/hc/nl-nl/articles/360014825697-Doorsturen-met-de-functie-domeinnaam-doorsturen) naar `https://paacty.com/` in. Controleer of de doorstuurdienst ook `www.paacty.nl` ondersteunt en voor beide .nl-namen een geldig certificaat aanbiedt. Test alle vier de adressen. De laatste respons hoort de homepage op `https://paacty.com/` te zijn.

```sh
curl -fsSIL http://paacty.nl/
curl -fsSIL https://paacty.nl/
curl -fsSIL http://www.paacty.nl/
curl -fsSIL https://www.paacty.nl/
```
