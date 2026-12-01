window.EKSAMEN = { id: "fagbegreper",
tittel: "Oppgavetype 3: Fagbegreper i yrket",
intro: "Hvorfor holder det ikke å si «den greia der»? Øv på fagord og på å forklare hvorfor de er viktige.",
bilde: { fil: "bilder/verktoy.svg", alt: "Tegning: hjelm, hammer, vater og tommestokk på en benk." },
mal: ["Å kunne bruke og forklare fagbegreper fra mitt eget yrke", "Å kunne vise hvordan fagbegreper brukes muntlig og skriftlig", "Å kunne forklare hvorfor presist språk betyr noe på jobb"],
deler: [
{ tittel: "Presise ord", blokker: [
  { type: "husk", tittel: "Fagbegrep", tekst: "Et fagbegrep er et ord med en bestemt betydning i et fag. Når alle legger det samme i ordet, blir det færre misforståelser." },
  { type: "sorter", id: "s1", q: "Tømrer: Hvilket fagord passer?", kategorier: ["Stender", "Svill", "Losholt", "Dampsperre"], saker: [
    ["Loddrett trevirke i en vegg av bindingsverk", 0],
    ["Vannrett trevirke nederst eller øverst i veggen", 1],
    ["Vannrett trestykke mellom stenderne, for eksempel over eller under et vindu", 2],
    ["Sjikt som hindrer fuktig inneluft i å trenge inn i veggen", 3]] },
  { type: "sorter", id: "s2", q: "Anlegg: Hvilket fagord passer?", kategorier: ["Planum", "Bærelag", "Fiberduk", "Komprimering"], saker: [
    ["Den ferdig formede flaten som vegoverbygningen legges på", 0],
    ["Lag i vegen under dekket som fordeler belastningen", 1],
    ["Duk som kan hindre at ulike masser blander seg", 2],
    ["Å pakke massene tettere, for eksempel med vibroplate", 3]] },
  { type: "figur", fil: "bilder/veggsnitt.svg", alt: "Tegning: en yttervegg av bindingsverk sett fra innsiden, med fire nummererte deler.",
    tekst: "Tømrer: Kjenner du igjen de fire delene?", navn: ["Stender", "Svill", "Losholt", "Dampsperre"] },
  { type: "figur", fil: "bilder/vegsnitt.svg", alt: "Tegning: tverrsnitt av en veg under bygging, med fire nummererte steder og en vibroplate på toppen.",
    tekst: "Anlegg: Kjenner du igjen de fire?", navn: ["Planum", "Bærelag", "Fiberduk", "Komprimering"] },
  { type: "kryss", id: "k1", q: "Hvilken beskjed er mest presis?", valg: ["Hent noen sånne lange greier til veggen.", "Hent seks stendere i 48 × 98, lengde 2,40 meter.", "Hent litt tre."], riktig: [1], hvorfor: "Antall, fagord og mål gjør at det ikke kan misforstås." },
  { type: "skriv", id: "t1", q: "Skriv tre fagbegreper fra ditt yrke, og forklar dem med egne ord.", rader: 5 }] },
{ tittel: "Muntlig og skriftlig", blokker: [
  { type: "sorter", id: "s3", q: "Muntlig eller skriftlig bruk?", kategorier: ["Muntlig", "Skriftlig"], saker: [
    ["Basen forklarer dagens oppgaver på morgenmøtet.", 0],
    ["Du fyller ut en avviksmelding.", 1],
    ["Du roper en beskjed til maskinføreren på sambandet.", 0],
    ["Du leser mål og materialer på en arbeidstegning.", 1]] },
  { type: "pef", id: "p1", q: "Velg ett fagbegrep. Hvorfor er det viktig at alle forstår det?", eksempel: "En situasjon fra verksted eller praksis, muntlig eller skriftlig." },
  { type: "skriv", id: "t2", q: "Hva kan skje hvis to personer legger ulik betydning i samme ord? Gi et eksempel.", rader: 4 }] },
{ tittel: "Skriv svaret", blokker: [
  { type: "oppgave", tittel: "Oppgave", tekst: ["Forklar hvorfor fagbegreper er viktige i yrket du utdanner deg til. Gi eksempler som viser hvordan de blir brukt muntlig, skriftlig eller begge deler.", "Skriv omtrent 400 ord."],
    vurdering: ["om du gjør rede for det oppgaven ber om", "relevante eksempler", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "t3", q: "Skriv teksten din", rader: 18, ord: "omtrent 400 ord", bilde: true, startere: ["I yrket mitt er fagbegreper viktige fordi", "Et eksempel på muntlig bruk er", "Skriftlig møter jeg fagbegreper når", "Hvis ordene blir brukt feil, kan", "Kort sagt"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har forklart hvorfor fagbegreper er viktige", "Jeg har brukt og forklart flere fagbegreper", "Jeg har eksempler på muntlig eller skriftlig bruk", "Teksten har innledning, avsnitt og avslutning", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
