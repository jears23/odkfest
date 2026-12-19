---
name: social-sync
description: Zet nieuwe ODK-FEST posts van Instagram en Facebook op de website. Gebruik wanneer de gebruiker vraagt om de socials te checken, nieuwe posts over te nemen, de site bij te werken met wat op Facebook/Instagram staat, of /social-sync typt.
---

# ODK-FEST: socials → website

Nieuwe posts van Instagram (@odk_fest) en Facebook (ODK-FEST pagina) overnemen in `content.js`,
de gebruiker laten goedkeuren, en publiceren op GitHub Pages.

Bronnen:
- Instagram: https://www.instagram.com/odk_fest/
- Facebook: https://www.facebook.com/profile.php?id=100090534021722

Bestanden in deze map:
- `state.json`: `laatsteSync` (datum JJJJ-MM-DD van de vorige run) en `verwerkt` (permalinks van
  alle posts die al bekeken zijn, ook de genegeerde). Zo vraag je nooit twee keer over dezelfde post.
- `resize.ps1`: verkleint een foto naar 1600px JPEG voor `img/`.

## 1. Posts ophalen

Lees de posts **via Claude in Chrome** (de Chrome van de gebruiker, waar die zelf is ingelogd).
Laad de `anthropic-skills:chrome-browser` skill en volg die (eigen tabblad, achteraf sluiten).

- Open beide profielen, scroll tot je posts ouder dan `laatsteSync` ziet. Vastgepinde posts
  bovenaan kunnen oud zijn: kijk naar de datum, niet naar de volgorde.
- Open elke nieuwe post om de volledige tekst te lezen (captions worden afgekapt met "meer").
- Noteer per post: platform, datum, permalink, volledige tekst, wat er op de foto('s) staat.
- Sla posts over waarvan de permalink al in `verwerkt` staat.
- Stories en reels zonder tekst: alleen meenemen als ze duidelijk nieuws bevatten.

**Lukt Chrome niet** (extensie niet verbonden, geen toegang tot de site, loginscherm):
probeer het niet op een andere manier (geen scrapers, geen onofficiële API's). Vraag de
gebruiker om de teksten te plakken of screenshots in een map te zetten, en werk daarmee verder.

## 2. Ontdubbelen

Dezelfde aankondiging staat vaak op beide platformen, soms met iets andere tekst of een dag
verschil. Voeg samen tot één item; neem de vollediger tekst. Iets dat maar op één platform staat
telt gewoon mee.

## 3. Indelen

Bekijk eerst de huidige `content.js` (de commentaren daarin beschrijven alle velden). Per post:

| Soort post | Wat aanpassen in `content.js` |
|---|---|
| Artiest(en) aangekondigd | `artiesten`: naam, dag (`vr`/`za` als bekend), `aangekondigd` = postdatum, `intro` (2–3 zinnen in eigen woorden), `foto`. Line-up in één post → zelfde `aangekondigd`, wordt één nieuwsbericht. Headliner alleen als de post dat zegt. |
| Datum van de editie | `data` (bv. "16 & 17 juli 2027"), en de datums in `dagen` |
| Tickets in verkoop | `ticketUrl` + een `nieuws`-item type `tickets` |
| Locatie bekend | `locatie` invullen en `bekend: true` + `nieuws`-item type `locatie`, link `locatie.html` |
| Partner/sponsor in de kijker | `partners`: naam, url, logo, intro, `aangekondigd` |
| Ander festivalnieuws | `nieuws`-item type `algemeen` |
| Aftermovie / fotoalbum vorige editie | link toevoegen in `edities` |
| Memes, throwbacks, wedstrijdjes, "nog X dagen", reposts | niets doen, wel in `verwerkt` zetten |

Regels:
- Schrijf in het Nederlands, in de toon van de site: enthousiast, kort, geen emoji-spam,
  geen hashtags. Kopieer captions niet letterlijk als ze vol hashtags of tags staan.
- Verzin niets. Staat iets niet in de post (dag, uur, prijs), laat het veld leeg.
- Nooit op de site: prijzen of bedragen van sponsors, contracten, persoonsgegevens van
  vrijwilligers, privé-telefoonnummers. De repo is publiek en git onthoudt alles.
- Spreken posts elkaar tegen (bv. datum gewijzigd), dan geldt de nieuwste; meld dit.

Foto's: zet ze in `img/` met een korte naam (`artiest-naam.jpg`, `locatie.jpg`), max 1600px:
`powershell -NoProfile -File .claude/skills/social-sync/resize.ps1 -src <bron> -out img/<naam>.jpg`.
Kun je een foto niet zelf bewaren, vraag de gebruiker om ze in een map te zetten. Gebruik
geen posterafbeeldingen met datums of teksten erin als artiestfoto als er een betere is.

## 4. Voorstel tonen en wachten

Toon vóór je iets wijzigt een overzicht: per post de datum, het platform, wat je ermee doet
(of waarom je hem negeert) en de tekst die op de site komt. Wacht op het akkoord van de
gebruiker en verwerk opmerkingen.

## 5. Doorvoeren en publiceren

1. Pas `content.js` aan (bestand lezen en schrijven als UTF-8 zonder BOM).
2. Controleer de pagina's die veranderen met een headless Chrome-screenshot
   (`C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new --disable-gpu
   --hide-scrollbars --user-data-dir=<scratchpad>\chrome --window-size=1280,2000
   --virtual-time-budget=6000 --screenshot=<bestand> <file:///…/index.html>`; mobiel 520 breed).
3. Werk `state.json` bij: `laatsteSync` = vandaag, alle bekeken permalinks in `verwerkt`.
4. Commit (de repo heeft al de juiste identiteit, jears23 met noreply-adres) met een bericht
   zoals "Nieuws van de socials: <kort>", schrijf het bericht naar een bestand zonder BOM en
   gebruik `git commit -F`. Push naar `main`.
5. Wacht ~1 minuut en controleer dat https://jears23.github.io/odkfest/ de nieuwe inhoud toont.
6. Meld kort wat er nu op de site staat en wat je genegeerd hebt.
