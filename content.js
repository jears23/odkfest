/*
  ODK-FEST — alle inhoud van de website staat in dit bestand.
  Pas hier teksten, data, artiesten en nieuws aan; alle pagina's passen zich vanzelf aan.
*/
const SITE = {
  editie: "2027",
  // Laat leeg zolang de data niet vastliggen, bv. "16 & 17 juli 2027"
  data: "",
  plaats: "Maasmechelen",
  // Link naar de ticketverkoop. Leeg = knop toont "Tickets binnenkort".
  ticketUrl: "",
  email: "organisatie@odkfest.be",
  socials: [
    { naam: "Instagram", url: "https://www.instagram.com/odk_fest/" },
    { naam: "Facebook", url: "https://www.facebook.com/profile.php?id=100090534021722" },
    { naam: "WhatsApp", url: "https://wa.me/32477839162" }
  ],

  // Zet op true om onder de titels een melding "voorbeeldinhoud" te tonen.
  voorbeeld: false,

  // Festivaldagen. Elke artiest verwijst met "dag" naar een id hieronder.
  // Zet er de datum bij zodra die vastligt, bv. "Vrijdag 16 juli".
  dagen: [
    { id: "vr", naam: "Vrijdag" },
    { id: "za", naam: "Zaterdag" }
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
  ],

  /*
    Ander nieuws dan artiesten. Verschijnt mee in "Laatste nieuws", gesorteerd op datum.
    { datum: "2027-01-15", type: "locatie", titel: "...", tekst: "...", foto: "img/x.jpg", link: "locatie.html", linkLabel: "Bekijk de locatie" }
    - type: "locatie" | "partner" | "tickets" | "algemeen"  (bepaalt het label bovenaan het bericht)
    - foto, link en linkLabel zijn optioneel.
  */
  nieuws: [
  ],

  // Vorige edities: aftermovies en foto's. Nieuwste bovenaan.
  edities: [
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

  locatie: {
    tekst: "Het festival vindt plaats op de festivalweide achter de Ganzenpoelstraat in Maasmechelen. Navigeer naar de Elisabeth Gruytersdreef en volg vanaf daar de borden.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Elisabeth+Gruytersdreef+Maasmechelen"
  },

  /*
    Partners: { naam, url, logo: "img/partner.png", intro, aangekondigd: "JJJJ-MM-DD" }
    Met een aankondigingsdatum + intro verschijnt de partner als "Partner in de kijker" in het nieuws.
  */
  partners: [],
  sponsordossierUrl: "",

  // FAQ: { vraag: "...", antwoord: "..." }
  faq: [],
  // Huisregels: één regel per item
  huisregels: []
};
