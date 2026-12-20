/*
  ODK-FEST — alle inhoud van de website staat in dit bestand.
  Pas hier teksten, data, artiesten en nieuws aan; alle pagina's passen zich vanzelf aan.
*/
const SITE = {
  editie: "2027",
  // Laat leeg zolang de data niet vastliggen, bv. "16 & 17 juli 2027"
  data: "16 & 17 juli 2027",
  // Thema of naam van deze editie, verschijnt onder de titel op de homepagina. Leeg = niets tonen.
  thema: "The final chapter",
  plaats: "Maasmechelen",
  // Link naar de ticketverkoop. Leeg = knop toont "Tickets binnenkort".
  ticketUrl: "",
  email: "organisatie@odkfest.be",
  socials: [
    { naam: "Instagram", url: "https://www.instagram.com/odk_fest/" },
    { naam: "Facebook", url: "https://www.facebook.com/profile.php?id=100090534021722" },
    { naam: "WhatsApp", url: "https://wa.me/32477839162" }
  ],

  // Gele balk bovenaan elke pagina, bv. { tekst: "De tickets zijn online!", link: "https://...", linkLabel: "Koop je tickets" }.
  // Leeg (null) = geen balk. link en linkLabel zijn optioneel.
  banner: null,

  // Zet op true om onder de titels een melding "voorbeeldinhoud" te tonen.
  voorbeeld: false,

  // Festivaldagen. Elke artiest verwijst met "dag" naar een id hieronder.
  // Zet er de datum bij zodra die vastligt, bv. "Vrijdag 16 juli".
  dagen: [
    { id: "vr", naam: "Vrijdag 16 juli" },
    { id: "za", naam: "Zaterdag 17 juli" }
  ],

  /*
    Artiesten. Voorbeeld van één artiest:
    { naam: "Naam", dag: "vr", headliner: true, aangekondigd: "2027-02-01", foto: "img/naam.jpg", intro: "Korte voorstelling." }

    - dag: "vr" of "za" (zie dagen hierboven)
    - aangekondigd: datum (JJJJ-MM-DD) waarop je de artiest bekendmaakt. Artiesten met dezelfde
      datum verschijnen samen als één nieuwsbericht op de homepagina. Leeg = geen nieuwsbericht.
    - headliner: true = grote kaart bovenaan de dag.
    - foto: pad naar een afbeelding in de map "img" (mag leeg).
    - intro: korte voorstelling (een paar zinnen).
  */
  artiesten: [
    { naam: "John Tana", dag: "vr", aangekondigd: "2026-12-13", foto: "img/artiest-john-tana.jpg", intro: "Back like he never left! John Tana keert terug naar ODK. Met feestnummers als 'L'Amour auwhoer' zet hij gegarandeerd de hele tent in polonaise." },
    { naam: "Rutger van Barneveld", dag: "za", aangekondigd: "2026-12-13", foto: "img/artiest-rutger-van-barneveld.jpg", intro: "Bekend van de meezingers 'Helena 2.0' en 'Zwoele zomernachten'. Zet je stem maar alvast klaar, want deze worden keihard meegebruld." },
    { naam: "Dino", dag: "za", aangekondigd: "2026-12-13", foto: "img/artiest-dino.jpg", intro: "Dino, alias Nore Lauwers, won MNM Start To DJ 2026 en noemt zichzelf 'your ultimate girls night dj'. Op MNM hoor je haar in 'F*ck de dinsdagdip'." },
    { naam: "Lethal MG", dag: "za", aangekondigd: "2026-12-13", foto: "img/artiest-lethal-mg.jpg", intro: "Belgische jumpstyle-DJ en producer, al sinds 2004 actief in de harddance-scene. Hij mixt razendsnel met extra vocals erbovenop, waardoor zijn sets voelen als één grote live-mashup. Speelde al op Reverze, Tomorrowland en Flashback." },
    { naam: "Radio Ronny & Tonny", dag: "za", aangekondigd: "2026-12-13", foto: "img/artiest-radio-ronny-tonny.jpg", intro: "Dikke fiejest met de golden oldies: sixties, seventies en eighties all the way. Van een stevige rock-'n-roll en een goeie swing tot een sexy slow." }
  ],

  /*
    Ander nieuws dan artiesten. Verschijnt mee in "Laatste nieuws", gesorteerd op datum.
    { datum: "2027-01-15", type: "locatie", titel: "...", tekst: "...", foto: "img/x.jpg", link: "locatie.html", linkLabel: "Bekijk de locatie" }
    - type: "locatie" | "partner" | "tickets" | "algemeen"  (bepaalt het label bovenaan het bericht)
    - foto, link en linkLabel zijn optioneel.
  */
  nieuws: [
    { datum: "2026-12-20", type: "locatie", titel: "Vertrouwd terrein", tekst: "ODK-FEST 2027 vindt opnieuw plaats op de festivalweide aan de Ganzenpoelstraat in Maasmechelen. Dezelfde plek als vorig jaar, nog meer kitsch!", link: "locatie.html", linkLabel: "Bekijk de locatie" },
    { datum: "2026-12-13", type: "tickets", titel: "Eerste tickets binnenkort online", tekst: "De eerste tickets voor ODK-FEST 2027 komen binnenkort online. Volg ons op Instagram of Facebook, zodat je er als eerste bij bent!" },
    { datum: "2026-12-02", type: "algemeen", titel: "Het thema voor 2027: The final chapter", tekst: "ODK-FEST 2027 krijgt een thema met een knipoog: The final chapter. Bekijk de teaser op Instagram!", link: "https://www.instagram.com/odk_fest/reel/Dgc-8F5I6IP/", linkLabel: "Bekijk de teaser" },
    { datum: "2026-11-06", type: "algemeen", titel: "Save the date: 16 & 17 juli 2027", tekst: "OverDreven Kitsch komt terug! We vieren ons 5-jarig bestaan met een jubileumeditie. Zet het in je agenda en deel het met je vrienden." }
  ],

  // Vorige edities: aftermovies en foto's. Nieuwste bovenaan.
  edities: [
    { jaar: "2026", naam: "OverDreven Kitsch", links: [
      { label: "Aftermovie", url: "https://www.instagram.com/odk_fest/reel/DbD9aKvCse7/" },
      { label: "Foto's vrijdag (deel 1)", url: "https://www.facebook.com/media/set/?set=a.978293701865088&type=3" },
      { label: "Foto's vrijdag (deel 2)", url: "https://www.facebook.com/media/set/?set=a.978315868529538&type=3" },
      { label: "Foto's zaterdag (deel 1)", url: "https://www.facebook.com/media/set/?set=a.978338225193969&type=3" },
      { label: "Foto's zaterdag (deel 2)", url: "https://www.facebook.com/media/set/?set=a.978361078525017&type=3" }
    ]},
    { jaar: "2025", naam: "OverDreven Kitsch", links: [
      { label: "Aftermovie", url: "https://next.frame.io/share/7366b97e-64ce-4254-a29d-71af11b8f1d4/view/9131eb2c-1c6f-4d41-8242-7a80bbcba723" },
      { label: "Foto's vrijdag", url: "https://www.facebook.com/media/set/?set=a.681521928208935&type=3" },
      { label: "Foto's zaterdag", url: "https://www.facebook.com/media/set/?set=a.683727634655031&type=3" }
    ]},
    { jaar: "2024", naam: "ODKitsch", links: [
      { label: "Aftermovie", url: "https://www.facebook.com/100090534021722/videos/2690657021096095" },
      { label: "Foto's vrijdag", url: "https://www.facebook.com/media/set/?set=a.424546567239807&type=3" },
      { label: "Foto's zaterdag", url: "https://www.facebook.com/media/set/?set=a.424564627238001&type=3" }
    ]},
    { jaar: "2023", naam: "Disco Edition", links: [
      { label: "Aftermovie", url: "https://youtu.be/qHExiQMZ7Nw" },
      { label: "Foto's", url: "https://www.facebook.com/media/set/?set=a.204444199250046&type=3" }
    ]}
  ],

  // Over ODK (homepagina)
  over: [
    "ODK-FEST is in enkele jaren uitgegroeid tot het warmste, gekste en snelst groeiende festival van Maasmechelen.",
    "Wat begon met een geïmproviseerd podium en een handvol vrienden, is vandaag een tweedaags themafestival waar duizenden bezoekers in de gekste outfits samenkomen om te lachen, te feesten en te genieten van muziek in alle stijlen."
  ],
  quote: {
    tekst: "Wat maakt ODK-Fest zo buitengewoon? Het is geworteld in het hart van een familie en wordt gedragen door nauwe vriendschappen. De warmte, de persoonlijke touch en het gevoel van samenzijn maken van ODK-Fest een festival waar iedereen onvergetelijke herinneringen aan overhoudt.",
    wie: "Organisator Toon Opdekamp in HBVL"
  },

  // Sfeerbeelden op de homepagina (eerste foto wordt groot getoond)
  sfeer: [
    { foto: "img/sfeer-1.jpg", alt: "Een volle festivalweide voor het podium in de zomerzon" },
    { foto: "img/sfeer-2.jpg", alt: "Publiek met de handen in de lucht, met bloemenkransen en hoedjes" },
    { foto: "img/sfeer-3.jpg", alt: "Optreden op het podium voor een volle tent" },
    { foto: "img/sfeer-4.jpg", alt: "Feestend publiek 's avonds onder de lichtslingers" },
    { foto: "img/sfeer-5.jpg", alt: "Lasershow boven het publiek in de tent" },
    { foto: "img/sfeer-6.jpg", alt: "De ingang met het bord 'Welkom op Overdreven Kitsch'" },
    { foto: "img/sfeer-8.jpg", alt: "Een danseres in een rood lippenkostuum op het podium" },
    { foto: "img/sfeer-7.jpg", alt: "Het festivalterrein bij zonsondergang" }
  ],

  // Locatie. Zet bekend op true zodra de locatie aangekondigd is en vul de velden in.
  locatie: {
    bekend: true,
    naam: "Festivalweide",                            // naam van de plek
    adres: "Ganzenpoelstraat z/n, Maasmechelen",      // adres zoals op de affiche
    navigeer: "Elisabeth Gruytersdreef",              // straat voor de gps
    tekst: "ODK-FEST 2027 strijkt opnieuw neer op de festivalweide aan de Ganzenpoelstraat in Maasmechelen, net als vorig jaar. Navigeer naar de Elisabeth Gruytersdreef en volg vanaf daar de borden.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Elisabeth+Gruytersdreef+Maasmechelen"
  },

  /*
    Partners: { naam, url, logo: "img/partner.png", intro, aangekondigd: "JJJJ-MM-DD" }
    Met een aankondigingsdatum + intro verschijnt de partner als "Partner in de kijker" in het nieuws.
  */
  partners: [],
  sponsordossierUrl: "",

  /*
    FAQ, per categorie: { categorie: "...", vragen: [ { vraag: "...", antwoord: "..." } ] }
    Een e-mailadres in een antwoord wordt vanzelf een klikbare link.
  */
  faq: [
    { categorie: "Algemeen", vragen: [
      { vraag: "Waar en wanneer vindt ODK-FEST plaats?", antwoord: "ODK-FEST 2027 vindt plaats op 16 en 17 juli 2027, op de festivalweide aan de Ganzenpoelstraat in Maasmechelen." }
    ]},
    { categorie: "Toegang", vragen: [
      { vraag: "Vanaf welk tijdstip is het terrein toegankelijk?", antwoord: "De openingsuren maken we bekend samen met de timetable." },
      { vraag: "Kan ik het festival verlaten en later terugkomen?", antwoord: "Binnen = binnen! Zodra je het festivalterrein verlaat, kan je niet meer terug binnen en is je ticket niet meer geldig." }
    ]},
    { categorie: "Tickets", vragen: [
      { vraag: "Waar kan ik tickets kopen?", antwoord: "Tickets koop je online, via de knop \"Tickets\" op deze website of via de link in de bio van onze Facebook, Instagram en TikTok. De ticketverkoop voor 2027 is nog niet gestart." },
      { vraag: "Hoeveel kosten de tickets?", antwoord: "De prijzen maken we bekend bij de start van de ticketverkoop. Tip: een weekendticket is voordeliger dan twee losse dagtickets." },
      { vraag: "Moet ik mijn ticket afdrukken?", antwoord: "Nee, een digitale versie op je smartphone volstaat. Download je ticket op voorhand om problemen met slecht bereik te vermijden. Een screenshot werkt ook." },
      { vraag: "Kan ik last minute nog een ticket kopen aan de ingang?", antwoord: "Nee. Als er nog tickets beschikbaar zijn, kan je die enkel via onze online ticketshop kopen. Aan de ingang worden geen tickets verkocht, dus koop je ticket zeker op voorhand." },
      { vraag: "Ik ben mijn ticket kwijt, wat nu?", antwoord: "Neem contact op via organisatie@odkfest.be. We helpen je zo snel mogelijk verder." },
      { vraag: "Ik heb een verkeerd e-mailadres opgegeven. Wie kan me helpen?", antwoord: "Neem contact op via organisatie@odkfest.be. We helpen je zo snel mogelijk verder." }
    ]},
    { categorie: "Bereikbaarheid & parking", vragen: [
      { vraag: "Hoe geraak ik op het festival?", antwoord: "Navigeer naar de Elisabeth Gruytersdreef in Maasmechelen en volg daar de borden. Meer info vind je op de pagina Locatie." },
      { vraag: "Is er een fietsenstalling?", antwoord: "Ja, aan de ingang van het festivalterrein is er een fietsenstalling." },
      { vraag: "Waar kan ik mijn wagen parkeren?", antwoord: "Er is een betalende parking vlak bij het festivalterrein. Volg de bewegwijzering bij aankomst." }
    ]},
    { categorie: "Eten & drinken", vragen: [
      { vraag: "Hoe betaal ik eten en drinken?", antwoord: "Met eet- en drankbonnen. Die koop je op het festivalterrein aan onze bonnenautomaten, met cash of bankkaart." },
      { vraag: "Is er eten?", antwoord: "Ja, er zijn meerdere foodstands met voor elk wat wils. Alles betaal je met bonnen." },
      { vraag: "Mag ik eten of drinken meebrengen?", antwoord: "Nee, eigen eten en drank zijn niet toegestaan op het festivalterrein." },
      { vraag: "Hoe werkt het bekersysteem?", antwoord: "Bij binnenkomst krijg je een gratis eco-bon. Die geldt als waarborg voor een herbruikbare beker. Verlies je je eco-bon, dan betaal je één extra drankbon om toch een beker te krijgen." }
    ]},
    { categorie: "Festivalbeleving", vragen: [
      { vraag: "Is er een dresscode?", antwoord: "JAAA! Hoe gekker hoe beter. We verwachten je beide dagen in je meest kitscherige outfit!" },
      { vraag: "Zijn er oordoppen?", antwoord: "Ja, aan elke bar krijg je gratis oordoppen." },
      { vraag: "Is er een vestiaire?", antwoord: "Nee, er is geen vestiaire op het terrein." }
    ]},
    { categorie: "Regels & veiligheid", vragen: [
      { vraag: "Is het festival toegankelijk voor minderjarigen?", antwoord: "ODK-FEST is toegankelijk voor alle leeftijden. Bezoekers jonger dan 16 jaar moeten wel begeleid worden door een volwassene." },
      { vraag: "Mag ik roken op het terrein?", antwoord: "Roken mag enkel in de aangeduide rookzones. Hou rekening met de andere bezoekers." },
      { vraag: "Zijn er bagagecontroles aan de ingang?", antwoord: "Ja, er kunnen op elk moment bagagecontroles gebeuren." },
      { vraag: "Wat gebeurt er bij ongepast gedrag?", antwoord: "Bij ongepast, gewelddadig of grensoverschrijdend gedrag word je van het terrein verwijderd en worden indien nodig de hulpdiensten verwittigd. Respecteer elkaar!" }
    ]},
    { categorie: "Praktisch", vragen: [
      { vraag: "Is er medische hulp?", antwoord: "Ja, er is een EHBO-post met professionele hulpverleners. Spreek hen gerust aan als je hulp nodig hebt." },
      { vraag: "Wat bij slecht weer?", antwoord: "Het weer houdt ons niet tegen, dus kies je outfit slim. De mainstage is volledig overdekt en er zijn nog enkele extra overdekte zones op het terrein." },
      { vraag: "Iets verloren op ODK-FEST?", antwoord: "Mail naar organisatie@odkfest.be met een zo duidelijk mogelijke beschrijving van wat je kwijt bent. Als we je spullen gevonden hebben, nemen we zo snel mogelijk contact met je op." },
      { vraag: "Wordt er gefilmd of gefotografeerd?", antwoord: "Ja. Door het terrein te betreden ga je ermee akkoord dat je gefotografeerd of gefilmd kan worden voor promotionele doeleinden." }
    ]}
  ],

  // Huisregels, per onderdeel: { titel: "...", regels: [ "...", "..." ] }
  huisregels: [
    { titel: "Algemeen", regels: [
      "Door het festivalterrein te betreden ga je akkoord met deze huisregels en aansprakelijkheidsvoorwaarden. Ze gelden voor alle bezoekers, medewerkers, artiesten en leveranciers.",
      "Het festival vindt plaats op een openluchtweide. Natuurlijke omstandigheden zoals oneffen terrein, modder, stof en het weer horen daarbij."
    ]},
    { titel: "Toegang & tickets", regels: [
      "Een geldig ticket is vereist voor toegang.",
      "Tickets worden niet terugbetaald.",
      "De organisatie kan de toegang weigeren bij ongepast gedrag, dronkenschap of gevaarlijke situaties, zonder terugbetaling.",
      "Aan de ingang kan een bagage- en fouillecontrole plaatsvinden. Wie dit weigert, kan de toegang ontzegd worden."
    ]},
    { titel: "Aansprakelijkheid", regels: [
      "De organisatie is niet aansprakelijk voor verlies, diefstal of beschadiging van persoonlijke bezittingen.",
      "Je betreedt het terrein op eigen risico.",
      "De organisatie is niet verantwoordelijk voor ongevallen veroorzaakt door derden of door het niet naleven van de huisregels, behalve bij opzet of zware fout van de organisatie."
    ]},
    { titel: "Artiesten & programma", regels: [
      "Het programma kan op elk moment wijzigen, zonder recht op terugbetaling.",
      "Optredens van artiesten kunnen niet gegarandeerd worden. Annuleringen of wijzigingen geven geen recht op compensatie."
    ]},
    { titel: "Veiligheid & gedrag", regels: [
      "Volg altijd de instructies van security en organisatie.",
      "Agressie, discriminatie, vandalisme of gevaarlijk gedrag leidt tot onmiddellijke verwijdering, zonder terugbetaling.",
      "Crowdsurfen, stagediven en andere risicovolle handelingen zijn verboden.",
      "Eigen alcohol, glas, wapens en gevaarlijke voorwerpen zijn verboden.",
      "Aan minderjarigen vanaf 16 jaar schenken we enkel bier of wijn. Sterkere drank wordt niet geschonken aan minderjarigen.",
      "Gebruik, bezit of verhandelen van drugs is strikt verboden en wordt gemeld aan de bevoegde diensten.",
      "Roken (ook e-sigaretten) mag enkel in de voorziene zones.",
      "Huisdieren zijn niet toegelaten, met uitzondering van erkende assistentiehonden."
    ]},
    { titel: "Weer & overmacht", regels: [
      "Het festival gaat door bij elk weer, behalve wanneer de veiligheid niet gegarandeerd kan worden.",
      "Bezoekers zorgen zelf voor aangepaste kleding en schoenen.",
      "Bij extreem weer kan de organisatie het terrein tijdelijk of volledig ontruimen.",
      "Bij overmacht (o.a. overheidsmaatregelen, natuurramp, stroomuitval, terreurdreiging) kan het festival ingekort, gewijzigd of geannuleerd worden zonder recht op schadevergoeding."
    ]},
    { titel: "Parking & fietsenstalling", regels: [
      "Parkeren en fietsen stallen gebeurt op eigen risico.",
      "De organisatie is niet aansprakelijk voor schade, diefstal of ongevallen op de parking of in de fietsenstalling.",
      "Volg altijd de aanwijzingen van de parkeerwachters."
    ]},
    { titel: "Foto & video", regels: [
      "Door het terrein te betreden stem je ermee in dat je op foto's en video's kan verschijnen die voor promotie gebruikt worden.",
      "Professioneel foto- of videomateriaal maken mag enkel met schriftelijke toestemming.",
      "Wil je niet herkenbaar in beeld komen of wil je dat beeldmateriaal verwijderd wordt? Neem contact op via organisatie@odkfest.be."
    ]},
    { titel: "Gezondheid & hygiëne", regels: [
      "Er is EHBO aanwezig. Volg hun instructies bij medische problemen.",
      "Bezoekers met gezondheidsproblemen schatten zelf de risico's in."
    ]},
    { titel: "Milieu & terrein", regels: [
      "Respecteer het terrein, de natuur en de omgeving.",
      "Gooi afval in de voorziene vuilnisbakken.",
      "Afgesloten zones betreden is verboden."
    ]},
    { titel: "Toepasselijk recht", regels: [
      "Op deze huisregels is het Belgisch recht van toepassing. Bij geschillen zijn enkel de rechtbanken bevoegd van het arrondissement waar het festival plaatsvindt."
    ]},
    { titel: "Contact", regels: [
      "Vragen of opmerkingen? Mail naar organisatie@odkfest.be."
    ]}
  ]
};

// Tijdelijke tijdschakelaar: de ticketverkoop start op 20 december 2026 om 19:30.
// Na de lancering: zet de link gewoon in ticketUrl, het nieuws en de FAQ, en verwijder dit blok.
if (Date.now() >= Date.parse("2026-12-20T19:30:00+01:00")) {
  const url = atob("aHR0cHM6Ly9vdmVyZHJldmVuLWtpdHNjaC10aGUtZmluYWwtY2hhcHRlci50aWNrZXRncmlkLmlv");
  SITE.ticketUrl = url;
  SITE.banner = { tekst: "De tickets voor ODK-FEST 2027 zijn online!", link: url, linkLabel: "Koop je tickets" };
  SITE.nieuws.unshift({ datum: "2026-12-20", type: "tickets", titel: "De tickets zijn online!", tekst: "De ticketverkoop voor ODK-FEST 2027 is gestart. Wees er snel bij en haal je tickets voor The final chapter!", link: url, linkLabel: "Koop je tickets" });
  const tickets = SITE.faq.find(c => c.categorie === "Tickets").vragen;
  tickets[0].antwoord = tickets[0].antwoord.replace(" De ticketverkoop voor 2027 is nog niet gestart.", "");
  tickets[1].antwoord = tickets[1].antwoord.replace("De prijzen maken we bekend bij de start van de ticketverkoop.", "Alle prijzen vind je in onze online ticketshop.");
}
