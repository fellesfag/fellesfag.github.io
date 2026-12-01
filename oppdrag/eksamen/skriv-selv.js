window.EKSAMEN = { id: "skrivselv",
tittel: "Oppgavetype 3: Mene og forklare",
intro: "Her er det ingen vedlegg. Du bruker egne meninger og erfaringer. Øv på å overbevise en rektor og på å forklare yrket ditt.",
bilde: { fil: "bilder/epost.svg", alt: "Tegning: en pc-skjerm med en tekst og en e-postkonvolutt." },
mal: ["Å kunne bygge opp saklige argumenter og møte et motargument", "Å kunne tilpasse språket til mottakeren", "Å kunne forklare hvordan du bruker fagtekster i yrket"],
deler: [
{ tittel: "Saken", blokker: [
  { type: "husk", tittel: "Tenk deg dette", tekst: "Rektor har bestemt at verkstedet skal låses rett etter siste time. Du vil ha det åpent én ettermiddag i uka, så elevene kan øve mer. Du skriver en e-post." },
  { type: "kryss", id: "k1", q: "Hvilken åpning virker best på rektor?", valg: [
    "Heisann! Dere kan jo ikke mene alvor med dette her??",
    "Hei! Jeg går Vg2 og skriver fordi jeg vil foreslå at verkstedet holdes åpent én ettermiddag i uka.",
    "Til den det måtte angå. Undertegnede tillater seg herved å henvende seg til Dem."], riktig: [1], hvorfor: "Høflig, tydelig og rett på saken." },
  { type: "sorter", id: "s1", q: "Saklig eller usaklig?", kategorier: ["Saklig", "Usaklig"], saker: [
    ["Flere av oss har ikke verktøy eller plass til å øve hjemme.", 0, "En grunn som kan undersøkes."],
    ["Du bryr deg tydeligvis ikke om elevene.", 1, "Angriper personen i stedet for saken."],
    ["Mer øving kan gjøre oss tryggere før læretida.", 0, "Knytter forslaget til et mål skolen har."],
    ["Alle andre skoler i hele verden har åpent.", 1, "En overdrivelse du ikke kan vise."]] }] },
{ tittel: "Bygg argumentene", blokker: [
  { type: "sorter", id: "s2", q: "Hvilken appellform bruker setningen?", kategorier: ["Etos", "Patos", "Logos"], saker: [
    ["Jeg har vært tillitselev i to år og vet hva klassen er opptatt av.", 0],
    ["Det er tungt å møte til utplassering og føle at man ikke kan nok.", 1],
    ["En vakt på to timer i uka gir hver elev rundt 76 timer ekstra øving i året, hvis eleven møter hver gang.", 2, "Et regnestykke: 2 timer × 38 skoleuker."]] },
  { type: "pef", id: "p1", q: "Ditt sterkeste argument", eksempel: "Et konkret eksempel fra egen erfaring." },
  { type: "pef", id: "p2", q: "Ditt nest sterkeste argument", eksempel: "Et konkret eksempel fra egen erfaring." },
  { type: "skriv", id: "t1", q: "Hva vil rektor si imot? Skriv motargumentet, og svar på det.", rader: 4, startere: ["Jeg forstår at", "Likevel mener jeg at", "En løsning kan være"] }] },
{ tittel: "Skriv e-posten", blokker: [
  { type: "oppgave", tittel: "Eksamenslik oppgave (3a)", tekst: ["Skriv en tekst til rektor, for eksempel en e-post, der du argumenterer for at verkstedet bør være åpent én ettermiddag i uka. Bruk retoriske appellformer."],
    vurdering: ["saklige argumenter", "retoriske appellformer", "avsnitt og struktur", "språk tilpasset mottakeren", "sammenheng, rettskriving og tegnsetting"] },
  { type: "skriv", id: "t2", q: "E-posten din", rader: 18, ord: "omtrent 400 ord", startere: ["Emne:", "Hei", "Jeg skriver til deg fordi", "For det første", "I tillegg", "Jeg forstår at", "Derfor foreslår jeg", "Med vennlig hilsen"] }] },
{ tittel: "Fagtekster i yrket", blokker: [
  { type: "sorter", id: "s3", q: "Hvilken fagtekst trenger du?", kategorier: ["Arbeidstegning", "Sikkerhetsdatablad", "Sikker jobb-analyse", "Monteringsanvisning", "Avviksmelding"], saker: [
    ["Du skal bruke et lim og må vite om det er farlig å puste inn.", 1],
    ["Du skal finne ut hvor døråpningen skal være, og hvor bred den er.", 0],
    ["Dere skal gjøre en risikofylt jobb og vil finne farene før dere starter.", 2],
    ["Du har oppdaget et stillas uten rekkverk og vil dokumentere det.", 4],
    ["Du skal sette inn et nytt vindu slik produsenten krever.", 3]] },
  { type: "oppgave", tittel: "Eksamenslik oppgave (3b)", tekst: ["Gjør rede for hvilke fagtekster, digitale og på papir, som er viktige i yrket ditt. Forklar hvordan du kan bruke dem i arbeidet. Bruk erfaringer eller situasjoner du kjenner til."],
    vurdering: ["hvordan du gjør rede for ulike fagtekster", "hvordan du knytter eksemplene til egne erfaringer", "avsnitt og struktur", "sammenheng, rettskriving og tegnsetting"] },
  { type: "skriv", id: "t3", q: "Teksten din", rader: 18, ord: "omtrent 400 ord", bilde: true, startere: ["I yrket mitt møter jeg", "En viktig digital fagtekst er", "På papir bruker vi", "Da jeg var utplassert", "Hvis jeg ikke leser denne teksten, kan", "Kort sagt"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har valgt 3a eller 3b og svart på hele oppgaven", "Teksten har innledning, hoveddel og avslutning", "Jeg har konkrete eksempler", "Språket passer til mottakeren", "Jeg bruker bindeord mellom setninger og avsnitt", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
