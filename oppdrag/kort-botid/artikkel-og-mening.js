window.EKSAMEN = { id: "kb-artikkel",
tittel: "Oppgave 2a: Artikkel og mening",
intro: "Les en artikkel, velg noen punkter du mener er viktigst, og begrunn valget ditt.",
bilde: { fil: "bilder/avis.svg", alt: "Tegning: en avisforside med overskrift og spalter." },
tilbake: { href: "../../index.html#/norskopplaering/kort-botid", tekst: "Robust til eksamen: kort botid" },
mal: ["Å kunne finne hovedpunktene i en artikkel", "Å kunne begrunne meningene mine med eksempler", "Å kunne skrive en sammenhengende tekst med avsnitt"],
deler: [
{ tittel: "Les artikkelen", blokker: [
  { type: "vedlegg", id: "v1", sjanger: "Vedlegg 1: artikkel", tittel: "Seks ting som gjør deg til en god lærling",
    bilde: { fil: "bilder/verktoy.svg", alt: "Tegning: hjelm, hammer, vater og tommestokk på en benk." },
    avsnitt: [
      "Mange bedrifter sier det samme: En god lærling trenger ikke å kunne alt. Men noen vaner betyr mye. Her er seks av dem.",
      "1. Du møter opp. Du kommer i tide, og du sier fra i god tid hvis du blir syk.",
      "2. Du spør. Det er bedre å spørre to ganger enn å gjøre jobben feil én gang.",
      "3. Du skriver ned. En liten bok i lomma hjelper deg å huske mål, fagord og beskjeder.",
      "4. Du rydder. Et ryddig arbeidssted er tryggere, og andre ser at du tar ansvar.",
      "5. Du sier fra om feil. Alle gjør feil. Den som sier fra med en gang, sparer bedriften for penger.",
      "6. Du lærer ordene. Når du bruker fagordene, forstår de andre deg raskere, og du forstår dem.",
      "Ingen venter at du skal få til alt den første uka. Men disse seks vanene kan du starte med i morgen."],
    ord: [["lærling", "en som lærer et yrke i en bedrift og får lønn"], ["vane", "noe du gjør ofte, nesten uten å tenke"], ["i tide", "tidsnok, ikke for sent"], ["å ta ansvar", "å sørge for at noe blir gjort"], ["fagord", "ord som hører til yrket ditt"]],
    kilde: "Øvingstekst generert av AI for Fellesfag. Artikkelen er oppdiktet." }] },
{ tittel: "Øv først", blokker: [
  { type: "kort", tittel: "Slik bygger du svaret", kort: [
    { ikon: "bilder/ikon/avsnitt.svg", tittel: "Innledning", tekst: "Si kort hva artikkelen handler om, og hvilke punkter du har valgt." },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Hoveddel", tekst: "Ett avsnitt per punkt. Forklar hvorfor det er viktig, med ordet «fordi»." },
    { ikon: "bilder/ikon/tommel.svg", tittel: "Avslutning", tekst: "Skriv én til to setninger om hva du mener er viktigst av alt." }] },
  { type: "kryss", id: "k1", q: "Hvilken setning begrunner best?", valg: [
    "Punkt 2 er viktig. Det er bra å spørre.",
    "Punkt 2 er viktig fordi en lærling som spør, unngår feil som koster tid og penger.",
    "Jeg liker punkt 2 best."], riktig: [1], hvorfor: "Setningen sier hvorfor, og den viser en følge: feil koster tid og penger." },
  { type: "sorter", id: "s1", q: "Hvor i teksten hører setningen hjemme?", kategorier: ["Innledning", "Hoveddel", "Avslutning"], saker: [
    ["Artikkelen handler om hva som gjør en god lærling.", 0],
    ["Jeg har valgt punkt 2 og punkt 5.", 0],
    ["Dette er viktig fordi basen må vite om feilen med en gang.", 1],
    ["I min praksis opplevde jeg at …", 1],
    ["Av alt dette mener jeg at det å spørre er viktigst.", 2]] },
  { type: "fyll", id: "f1", q: "Skriv et ord som binder sammen to grunner: «Punkt 3 er nyttig. ______ hjelper det deg å huske fagordene.»", svar: ["i tillegg", "dessuten", "også"], hint: "Ordet legger til én grunn til." },
  { type: "skriv", id: "t1", q: "Velg to punkter fra artikkelen. Skriv ett stikkord om hvorfor hvert av dem er viktig.", rader: 4 }] },
{ tittel: "Skriv teksten", blokker: [
  { type: "oppgave", tittel: "Oppgave 2a", tekst: ["Les artikkelen «Seks ting som gjør deg til en god lærling». Velg to eller tre punkter fra teksten som du mener er viktige for å være en god lærling. Begrunn hvorfor du mener de er viktige.", "Skriv omtrent 150–200 ord. Teksten skal være sammenhengende og delt inn i avsnitt."],
    vurdering: ["om du har forstått teksten og svarer på oppgaven", "om du gir eksempler fra teksten og begrunner meningene dine", "om teksten din har struktur og sammenheng", "om du bruker sentrale regler i norsk språk"] },
  { type: "skriv", id: "t2", q: "Skriv teksten din", rader: 16, ord: "omtrent 150–200 ord", bilde: true, startere: ["Artikkelen handler om", "Jeg har valgt punkt", "Dette er viktig fordi", "I tillegg mener jeg at", "Et eksempel fra teksten er", "Til slutt vil jeg si at"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har valgt to eller tre punkter", "Jeg har begrunnet hvert valg med «fordi»", "Jeg har vist til teksten", "Teksten min har avsnitt", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
