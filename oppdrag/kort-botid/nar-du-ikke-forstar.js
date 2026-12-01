window.EKSAMEN = { id: "kb-forsta",
tittel: "Oppgave 2b: Når du ikke forstår",
intro: "En sammensatt tekst med bilde og snakkebobler. Du skal forklare hva som skjer, og tenke videre om hva vi kan gjøre når vi ikke forstår.",
bilde: { fil: "bilder/samtale.svg", alt: "Tegning: to personer i et pauserom. Den ene snakker, og ordene i snakkeboblen mangler biter." },
tilbake: { href: "../../index.html#/norskopplaering/kort-botid", tekst: "Robust til eksamen: kort botid" },
mal: ["Å kunne lese en tekst der bilde og ord hører sammen", "Å kunne reflektere over hva jeg kan gjøre når jeg ikke forstår", "Å kunne bruke faste uttrykk for å be om hjelp på norsk"],
deler: [
{ tittel: "Les teksten", blokker: [
  { type: "vedlegg", id: "v1", sjanger: "Vedlegg: sammensatt tekst", tittel: "Pausen",
    bilde: { fil: "bilder/samtale.svg", alt: "Tegning: to personer i et pauserom. Den ene snakker, og snakkeboblen har ord som mangler biter. Den andre har en liten snakkeboble med bare noen få ord." },
    avsnitt: [
      "Bildet viser pauserommet på en byggeplass. Amal står ved bordet med matboksen sin. En kollega snakker til henne.",
      "Tekst i snakkeboblene:\n«Hei! Ska du … mm … kaffe?»\n«Hei …»\n«… du … he … kaffe … åh … helga?»",
      "Tekst i bildet:\n«Kollegaen snakker.\nAmal hører en lang setning.\nNoen ord kjenner hun igjen:\nKaffe.\nHelg.\nBra.\nAmal smiler.\nHun nikker.\nHun later som om hun forstår alt.»"],
    ord: [["sammensatt tekst", "en tekst der bilde og ord hører sammen"], ["pauserom", "rom der de som jobber spiser og hviler"], ["kollega", "en du jobber sammen med"], ["å late som", "å vise noe utenpå som ikke er sant inni"], ["å nikke", "å bevege hodet opp og ned for å si ja"]],
    kilde: "Øvingstekst og tegning generert av AI for Fellesfag. Personer og hendelser er oppdiktet." }] },
{ tittel: "Øv først", blokker: [
  { type: "kryss", id: "k1", q: "Hva gjør Amal når hun ikke forstår?", valg: ["Hun spør hva kollegaen mener", "Hun smiler og nikker, og later som om hun forstår", "Hun går ut av rommet"], riktig: [1], hvorfor: "I teksten står det at hun smiler, nikker og later som om hun forstår alt." },
  { type: "kryss", id: "k2", q: "Hvorfor tror du teksten viser ord som mangler biter, som «… du … he … kaffe …»?", valg: ["Fordi kollegaen snakker utydelig til alle", "Fordi vi skal høre samtalen slik Amal hører den", "Fordi teksten har skrivefeil"], riktig: [1], hvorfor: "Bildet og ordene viser hvordan det kjennes å forstå bare noen få ord." },
  { type: "kort", tittel: "Fire ting du kan gjøre", kort: [
    { ikon: "bilder/ikon/bobler.svg", tittel: "Be om gjentakelse", tekst: "«Kan du si det en gang til?»" },
    { ikon: "bilder/ikon/klokke.svg", tittel: "Be om roligere tempo", tekst: "«Kan du snakke litt saktere?»" },
    { ikon: "bilder/ikon/lupe.svg", tittel: "Spør om ordet", tekst: "«Hva betyr …?»" },
    { ikon: "bilder/ikon/tommel.svg", tittel: "Sjekk at du forsto", tekst: "«Så jeg skal hente to plater. Stemmer det?»" }] },
  { type: "sorter", id: "s1", q: "Hjelper dette, eller hjelper det ikke?", kategorier: ["Hjelper", "Hjelper ikke"], saker: [
    ["Du sier at du ikke forsto, og spør en gang til.", 0],
    ["Du nikker og håper at det går bra.", 1],
    ["Du gjentar beskjeden med dine egne ord og spør om den er riktig.", 0],
    ["Du later som du forsto, og gjør noe annet enn det du fikk beskjed om.", 1],
    ["Du ber kollegaen peke eller vise hva han mener.", 0]] },
  { type: "fyll", id: "f1", q: "Skriv en høflig setning du kan bruke når noen snakker for fort.", svar: ["kan du snakke litt saktere", "kan du snakke saktere", "kan du snakke litt saktere?", "kan du snakke saktere?"], hint: "Begynn med «Kan du …».", lang: true },
  { type: "pef", id: "p1", q: "Hvorfor kan det være vanskelig å si at man ikke forstår?", eksempel: "Noe fra teksten om Amal, eller noe du har sett selv." }] },
{ tittel: "Skriv teksten", blokker: [
  { type: "oppgave", tittel: "Oppgave 2b", tekst: ["Les den sammensatte teksten «Pausen». Hva gjør Amal når hun ikke forstår hva kollegaen sier? Reflekter over hva vi kan gjøre hvis vi ikke forstår den vi snakker med. Vis til eksempler og/eller egne erfaringer.", "Skriv omtrent 150–200 ord. Teksten skal være sammenhengende og delt inn i avsnitt."],
    vurdering: ["om du har forstått teksten og svarer på oppgaven", "om du reflekterer og viser til eksempler eller erfaringer", "om teksten din har struktur og sammenheng", "om du bruker sentrale regler i norsk språk"] },
  { type: "skriv", id: "t1", q: "Skriv teksten din", rader: 16, ord: "omtrent 150–200 ord", bilde: true, startere: ["I teksten «Pausen» ser vi at Amal", "Hun gjør dette fordi", "Jeg tror mange kjenner seg igjen i", "Noe som kan hjelpe, er", "En gang opplevde jeg at", "Derfor mener jeg at"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har svart på hva Amal gjør", "Jeg har tenkt videre om hva vi kan gjøre", "Jeg har brukt minst ett eksempel", "Teksten min har avsnitt", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
