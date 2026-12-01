window.EKSAMEN = { id: "kb-skriv",
tittel: "Oppgave 3a: Skriv til noen",
intro: "Du skal skrive til en bestemt mottaker og argumentere for det du mener. Her øver du på tiltale, argumenter og høflig språk.",
bilde: { fil: "bilder/epost.svg", alt: "Tegning: en pc-skjerm med en tekst og en e-postkonvolutt." },
tilbake: { href: "../../index.html#/norskopplaering/kort-botid", tekst: "Robust til eksamen: kort botid" },
mal: ["Å kunne skrive en tekst som passer til mottakeren og formålet", "Å kunne begrunne meningene mine", "Å kunne bygge en tekst med innledning, hoveddel og avslutning"],
deler: [
{ tittel: "Mottaker og språk", blokker: [
  { type: "husk", tittel: "Tenk deg dette", tekst: "Skolen har bestemt at alle elevene må legge mobilen i et skap i første time. Du mener dette ikke er en god idé. Du skriver en e-post til rektor." },
  { type: "kort", tittel: "Slik ser e-posten ut", kort: [
    { ikon: "bilder/ikon/avsnitt.svg", tittel: "Emne og hilsen", tekst: "Emne: Mobil i første time. Start med «Hei rektor,»." },
    { ikon: "bilder/ikon/oye.svg", tittel: "Innledning", tekst: "Si hvem du er og hva saken gjelder. Én til to setninger." },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Hoveddel", tekst: "To eller tre argumenter. Ett avsnitt per argument, hvert med «fordi»." },
    { ikon: "bilder/ikon/tommel.svg", tittel: "Avslutning", tekst: "Foreslå en løsning, takk for at hun leser, og skriv «Med vennlig hilsen»." }] },
  { type: "kryss", id: "k1", q: "Hvilken setning passer best i en e-post til rektor?", valg: [
    "Dette er helt teit og dere skjønner ingenting.",
    "Jeg mener regelen er feil fordi vi bruker mobilen til å lese arbeidsplaner.",
    "ka driver dokker med egentlig"], riktig: [1], hvorfor: "Den sier hva du mener, og hvorfor. Språket passer til en rektor." },
  { type: "sorter", id: "s1", q: "Passer ordet i en e-post til rektor?", kategorier: ["Passer", "Passer ikke"], saker: [
    ["Med vennlig hilsen", 0],
    ["Hei!!!! 😡", 1],
    ["Jeg håper du vil vurdere forslaget mitt.", 0],
    ["Dette er bare tull.", 1],
    ["Takk for at du leser.", 0]] },
  { type: "fyll", id: "f1", q: "Skriv en høflig avslutning på e-posten (to ord).", svar: ["med vennlig hilsen", "vennlig hilsen"], hint: "Tre ord som står rett før navnet ditt." }] },
{ tittel: "Bygg argumentene", blokker: [
  { type: "kort", tittel: "Et argument har tre deler", kort: [
    { ikon: "bilder/ikon/sitat.svg", tittel: "Påstand", tekst: "Det du mener: «Elevene bør få ha mobilen i sekken.»" },
    { ikon: "bilder/ikon/lupe.svg", tittel: "Grunn", tekst: "Hvorfor: «… fordi vi bruker den til arbeidsplaner og tegninger.»" },
    { ikon: "bilder/ikon/hode.svg", tittel: "Følge", tekst: "Hva skjer da: «Da mister vi mindre tid i verkstedet.»" }] },
  { type: "skriv", id: "t1", q: "Skriv to argumenter som stikkord. Husk påstand, grunn og følge.", rader: 5 },
  { type: "pef", id: "p1", q: "Skriv ett av argumentene dine helt ferdig.", eksempel: "En situasjon fra skolen eller praksis." },
  { type: "husk", tittel: "Pass på", tekst: "Ikke skriv navn på elever, lærere eller bedrifter. Skriv «en lærer», «en medelev» eller «bedriften»." }] },
{ tittel: "Skriv teksten", blokker: [
  { type: "oppgave", tittel: "Oppgave 3a", tekst: ["Skolen har bestemt at alle elevene må legge mobilen i et skap i første time. Skriv en tekst til rektor, for eksempel en e-post, der du argumenterer for at dette ikke er en god idé.", "Skriv omtrent 200–250 ord. Teksten skal ha en innledning, en hoveddel og en avslutning."],
    vurdering: ["om du svarer på oppgaven", "om språket er tilpasset mottaker og formål", "om du begrunner meningene dine", "om teksten har struktur og sammenheng", "om du bruker sentrale regler i norsk språk"] },
  { type: "skriv", id: "t2", q: "Skriv teksten din", rader: 18, ord: "omtrent 200–250 ord", bilde: true, startere: ["Hei rektor,", "Jeg er elev på Vg2", "Jeg skriver til deg fordi", "For det første", "For det andre", "Jeg foreslår derfor at", "Takk for at du leser.", "Med vennlig hilsen"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har skrevet hvem jeg skriver til, og hvorfor", "Jeg har minst to argumenter med «fordi»", "Jeg har foreslått en løsning", "Teksten har innledning, hoveddel og avslutning", "Språket passer til en rektor", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
