window.EKSAMEN = { id: "kb-jobb",
tittel: "Oppgave 3b: Skriv om jobben",
intro: "Du skal reflektere over noe du kjenner fra yrket ditt, og vise til egne erfaringer. Her øver du på å tenke videre og å gi eksempler.",
bilde: { fil: "bilder/mote.svg", alt: "Tegning: tre personer rundt et bord med papir, blyant og kaffekopper." },
tilbake: { href: "../../index.html#/norskopplaering/kort-botid", tekst: "Robust til eksamen: kort botid" },
mal: ["Å kunne reflektere skriftlig over erfaringer fra yrket mitt", "Å kunne bruke eksempler til å vise hva jeg mener", "Å kunne bruke fagord fra yrket mitt i en tekst"],
deler: [
{ tittel: "Fortelle, forklare, reflektere", blokker: [
  { type: "kort", tittel: "Tre trinn", kort: [
    { ikon: "bilder/ikon/bok.svg", tittel: "Fortelle", tekst: "Hva skjedde? Et kort eksempel fra skolen eller praksis.", merke: "1" },
    { ikon: "bilder/ikon/tannhjul.svg", tittel: "Forklare", tekst: "Hvorfor skjedde det? Hva gjorde du?", merke: "2" },
    { ikon: "bilder/ikon/hode.svg", tittel: "Reflektere", tekst: "Hva lærte du? Hva vil du gjøre neste gang?", merke: "3" }] },
  { type: "sorter", id: "s1", q: "Hvilket trinn er setningen?", kategorier: ["Fortelle", "Forklare", "Reflektere"], saker: [
    ["Første uka i praksis skulle jeg hente materialer.", 0],
    ["Jeg hentet feil lengde fordi jeg ikke turte å spørre.", 1],
    ["Nå vet jeg at det tar mindre tid å spørre enn å gjøre om igjen.", 2],
    ["Basen viste meg tegningen en gang til.", 0],
    ["Jeg tror mange nye er redde for å virke dumme.", 2]] },
  { type: "kryss", id: "k1", q: "Hvilken setning reflekterer?", valg: [
    "Vi ryddet verkstedet på fredag.",
    "Da jeg ryddet, fant jeg verktøy som manglet.",
    "Etter dette forstår jeg hvorfor rydding handler om sikkerhet og ikke bare om orden."], riktig: [2], hvorfor: "Setningen trekker en slutning og sier hva du har kommet fram til." }] },
{ tittel: "Ord du kan bruke", blokker: [
  { type: "kort", tittel: "Ord om arbeidsmiljø", kort: [
    { ikon: "bilder/ikon/person.svg", tittel: "Kollega", tekst: "En du jobber sammen med." },
    { ikon: "bilder/ikon/etos.svg", tittel: "Pålitelig", tekst: "En som holder avtaler og gjør det han har sagt." },
    { ikon: "bilder/ikon/bobler.svg", tittel: "Samarbeid", tekst: "Å jobbe sammen mot det samme målet." },
    { ikon: "bilder/ikon/hus.svg", tittel: "Arbeidsmiljø", tekst: "Hvordan folk har det sammen på jobb." }] },
  { type: "fyll", id: "f1", q: "Fyll inn: «En god kollega er ______, han kommer når han har sagt at han skal komme.»", svar: ["pålitelig"], hint: "Ordet står i kortene over." },
  { type: "sorter", id: "s2", q: "Hva viser at noen er en god kollega?", kategorier: ["Ja", "Nei"], saker: [
    ["Han sier fra med en gang når noe går galt.", 0],
    ["Hun hjelper den som er ny.", 0],
    ["Han lar andre rydde etter seg.", 1],
    ["Hun spør hvordan det går med de andre på laget.", 0],
    ["Han snakker om feilene til andre bak ryggen deres.", 1]] },
  { type: "skriv", id: "t1", q: "Skriv tre stikkord om en gang du fikk hjelp, eller ga hjelp, på skolen eller i praksis.", rader: 4 },
  { type: "husk", tittel: "Pass på personvernet", tekst: "Ikke skriv navn på personer eller bedrifter. Skriv heller «en kollega», «en medelev» eller «bedriften»." }] },
{ tittel: "Skriv teksten", blokker: [
  { type: "oppgave", tittel: "Oppgave 3b", tekst: ["Kollegaer er viktige for at folk skal trives på jobb. Skriv en tekst der du reflekterer over hvordan du kan være en god kollega for dem du jobber sammen med. Vis til eksempler og erfaringer fra yrkesfaget ditt eller tekster du har lest.", "Skriv omtrent 200–250 ord. Teksten skal ha en innledning, en hoveddel og en avslutning."],
    vurdering: ["om du svarer på oppgaven", "om du reflekterer", "om du viser til eksempler og erfaringer", "om teksten har struktur og sammenheng", "om du bruker sentrale regler i norsk språk"] },
  { type: "skriv", id: "t2", q: "Skriv teksten din", rader: 18, ord: "omtrent 200–250 ord", bilde: true, startere: ["Å være en god kollega handler om", "For det første", "Et eksempel fra praksisen min er", "Dette lærte meg at", "I tillegg mener jeg at", "Til slutt vil jeg si at"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har skrevet hva jeg mener en god kollega er", "Jeg har minst ett eksempel fra skolen eller praksis", "Jeg har tenkt videre og sagt hva jeg har lært", "Teksten har innledning, hoveddel og avslutning", "Jeg har ikke skrevet navn på personer eller bedrifter", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
