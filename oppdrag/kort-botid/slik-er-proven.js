window.EKSAMEN = { id: "kb-slik",
tittel: "Slik er prøven",
intro: "Eksamen har tre oppgaver. Her blir du kjent med dem, og med ordene som sier hva du skal gjøre.",
bilde: { fil: "bilder/oppgaveark.svg", alt: "Tegning: et oppgaveark med understreket tekst, blyant og tre fargeprikker." },
tilbake: { href: "../../index.html#/norskopplaering/kort-botid", tekst: "Robust til eksamen: kort botid" },
mal: ["Å kunne vite hvordan skriftlig eksamen er bygd opp", "Å kunne forstå hva oppgaveordene ber meg om å gjøre", "Å kunne planlegge svaret mitt før jeg skriver"],
deler: [
{ tittel: "De tre oppgavene", blokker: [
  { type: "kort", tittel: "Slik er prøven bygd opp", kort: [
    { ikon: "bilder/ikon/type1.svg", tittel: "Oppgave 1", tekst: "Du leser et kort tekstutdrag og svarer på 1a, 1b og 1c. Svar med hele setninger.", merke: "tre spørsmål" },
    { ikon: "bilder/ikon/type2.svg", tittel: "Oppgave 2", tekst: "Velg a eller b. Du skriver om et vedlegg du har lest. Teksten skal ha avsnitt.", merke: "150–200 ord" },
    { ikon: "bilder/ikon/type3.svg", tittel: "Oppgave 3", tekst: "Velg a eller b. Du skriver uten vedlegg, om egne meninger og erfaringer.", merke: "200–250 ord" }],
    tekst: "Alle vedleggene har ordforklaringer. Les dem først. Du får lov til å bruke ordbok." },
  { type: "kryss", id: "k1", q: "Hvor mange oppgaver skal du svare på til sammen?", valg: ["Alle fem", "Tre: oppgave 1, én i oppgave 2 og én i oppgave 3", "Bare oppgave 1"], riktig: [1], hvorfor: "Du svarer på oppgave 1, og velger a eller b i oppgave 2 og i oppgave 3." },
  { type: "sorter", id: "s1", q: "Hvilken oppgave er dette?", kategorier: ["Oppgave 1", "Oppgave 2", "Oppgave 3"], saker: [
    ["Tre korte spørsmål om et tekstutdrag", 0],
    ["Skriv omtrent 150–200 ord om en artikkel du har lest", 1],
    ["Skriv omtrent 200–250 ord om dine egne erfaringer, uten vedlegg", 2],
    ["Teksten skal ha innledning, hoveddel og avslutning", 2]] }] },
{ tittel: "Ordene som styrer svaret", blokker: [
  { type: "kort", tittel: "Fire oppgaveord", kort: [
    { ikon: "bilder/ikon/oye.svg", tittel: "Hva handler om", tekst: "Fortell kort hva teksten handler om. Svaret står i teksten." },
    { ikon: "bilder/ikon/bobler.svg", tittel: "Hva mener", tekst: "Forklar hva en person vil si med ordene sine." },
    { ikon: "bilder/ikon/sitat.svg", tittel: "Begrunn", tekst: "Si hvorfor du mener det. Bruk ordet «fordi»." },
    { ikon: "bilder/ikon/hode.svg", tittel: "Reflekter", tekst: "Tenk videre: Hva betyr dette? Kan andre tenke annerledes?" }] },
  { type: "sorter", id: "s2", q: "Hva skal du gjøre?", kategorier: ["Finne svaret i teksten", "Forklare med egne ord", "Si din egen mening"], saker: [
    ["Hva handler utdraget om?", 0],
    ["Hva mener faren når han sier «du er ikke som dem»?", 1],
    ["Hvilke to punkter mener du er viktigst? Begrunn.", 2],
    ["Hvem er personene i teksten?", 0],
    ["Reflekter over hva du kan gjøre når du ikke forstår.", 2]] },
  { type: "fyll", id: "f1", q: "Fyll inn ordet som mangler: «Jeg mener punkt 3 er viktigst, ______ en lærling må tørre å spørre.»", svar: ["fordi"], hint: "Ordet viser årsak." }] },
{ tittel: "Plan før du skriver", blokker: [
  { type: "kort", tittel: "Fire minutter som lønner seg", kort: [
    { ikon: "bilder/ikon/lupe.svg", tittel: "1 Les", tekst: "Les oppgaven og vedlegget. Les ordforklaringene." },
    { ikon: "bilder/ikon/avsnitt.svg", tittel: "2 Marker", tekst: "Strek under ordet som sier hva du skal gjøre." },
    { ikon: "bilder/ikon/piler.svg", tittel: "3 Planlegg", tekst: "Skriv tre stikkord: innledning, hoveddel, avslutning." },
    { ikon: "bilder/ikon/tommel.svg", tittel: "4 Skriv", tekst: "Skriv ett avsnitt om hvert stikkord. Les gjennom til slutt." }] },
  { type: "skriv", id: "t1", q: "Hvilken oppgave gruer du deg mest til? Skriv én setning om hvorfor.", rader: 3 },
  { type: "sjekk", id: "c1", q: "Dette kan jeg nå", punkter: ["Jeg vet at jeg skal svare på tre oppgaver", "Jeg vet omtrent hvor mye jeg skal skrive", "Jeg vet hva «begrunn» og «reflekter» betyr", "Jeg vet at vedleggene har ordforklaringer"] }] },
] };
