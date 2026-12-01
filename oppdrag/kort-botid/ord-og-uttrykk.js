window.EKSAMEN = { id: "kb-ord",
tittel: "Ord og uttrykk du trenger",
intro: "Faste uttrykk, oppgaveord og bindeord. Dette er ordene som går igjen på eksamen og på jobb.",
bilde: { fil: "bilder/blyant-nokkel.svg", alt: "Tegning: en blyant og en skiftenøkkel, med bokstavene Aa og tegnene punktum, komma og spørsmålstegn." },
tilbake: { href: "../../index.html#/norskopplaering/kort-botid", tekst: "Robust til eksamen: kort botid" },
mal: ["Å kunne forstå vanlige uttrykk som blir brukt på norsk arbeidsplass", "Å kunne bruke bindeord som viser rekkefølge, årsak og motsetning", "Å kunne variere ordvalget mitt i egne tekster"],
deler: [
{ tittel: "Faste uttrykk", blokker: [
  { type: "husk", tittel: "Hva er et fast uttrykk?", tekst: "Noen uttrykk betyr ikke det ordene sier hver for seg. «Å ta en kikk» betyr å se på noe, ikke å ta noe. Slike uttrykk må du lære som en hel bit." },
  { type: "sorter", id: "s1", q: "Hva betyr uttrykket?", kategorier: ["Å se på noe", "Å skynde seg", "Å si fra", "Å hjelpe til"], saker: [
    ["Ta en kikk på tegningen.", 0],
    ["Få opp farten.", 1],
    ["Gi beskjed til basen.", 2],
    ["Gi en hånd med platene.", 3],
    ["Kaste et blikk på målene.", 0]] },
  { type: "kryss", id: "k1", q: "Basen sier: «Dette tar vi på sparket.» Hva betyr det?", valg: ["Vi gjør det uten å planlegge først", "Vi sparker til det", "Vi gjør det i morgen"], riktig: [0], hvorfor: "«På sparket» betyr at noe skjer der og da, uten planlegging." },
  { type: "kryss", id: "k2", q: "En kollega sier: «Nå er jeg helt gåen.» Hva betyr det?", valg: ["Han er veldig sliten", "Han skal gå hjem", "Han går fort"], riktig: [0], hvorfor: "«Gåen» betyr veldig sliten." },
  { type: "fyll", id: "f1", q: "Skriv uttrykket som mangler: «Kan du ______ en hånd med stigen?»", svar: ["gi"], hint: "Å ______ en hånd betyr å hjelpe." }] },
{ tittel: "Oppgaveordene", blokker: [
  { type: "kort", tittel: "Fem ord som sier hva du skal gjøre", kort: [
    { ikon: "bilder/ikon/oye.svg", tittel: "Gjøre rede for", tekst: "Forklar så den som leser, forstår. Bruk eksempler." },
    { ikon: "bilder/ikon/hode.svg", tittel: "Reflektere", tekst: "Tenk videre. Se saken fra flere sider." },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Begrunne", tekst: "Si hvorfor du mener det. Bruk «fordi»." },
    { ikon: "bilder/ikon/vekt.svg", tittel: "Sammenligne", tekst: "Si hva som er likt, og hva som er forskjellig." },
    { ikon: "bilder/ikon/sitat.svg", tittel: "Vise til", tekst: "Hent et eksempel fra teksten og sett sitatet i « »." }] },
  { type: "sorter", id: "s2", q: "Hvilket oppgaveord passer?", kategorier: ["Gjøre rede for", "Reflektere", "Begrunne", "Sammenligne"], saker: [
    ["Forklar hva teksten handler om.", 0],
    ["Hva kan dette bety for en som er ny på jobb?", 1],
    ["Hvorfor mener du at punkt 2 er viktigst?", 2],
    ["Hva er likt og ulikt i de to tekstene?", 3]] }] },
{ tittel: "Bindeord", blokker: [
  { type: "kort", tittel: "Tre typer bindeord", kort: [
    { ikon: "bilder/ikon/piler.svg", tittel: "Rekkefølge", tekst: "først, deretter, til slutt" },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Årsak", tekst: "fordi, derfor, dermed" },
    { ikon: "bilder/ikon/mot.svg", tittel: "Motsetning", tekst: "men, likevel, på den andre siden" }] },
  { type: "farge", id: "fa1", q: "Finn bindeordene i teksten, og marker hva de viser.", kategorier: ["Rekkefølge", "Årsak", "Motsetning"],
    deler: [["Først", 0], " målte jeg lengden på veggen. ", ["Deretter", 0], " saget jeg stenderne. Jeg målte to ganger, ", ["fordi", 1],
      " jeg hadde gjort feil uka før. Den siste stenderen ble for kort, ", ["men", 2], " jeg sa fra med en gang. ", ["Derfor", 1],
      " mistet vi lite tid. ", ["Til slutt", 0], " ryddet vi opp."],
    hvorfor: "Bindeordene gjør at leseren ser hva som skjer først, hvorfor det skjer, og hva som er motsetninger." },
  { type: "fyll", id: "f2", q: "Bytt ut «og så» med et bedre ord: «Jeg saget feil, og så sa jeg fra til basen.»", svar: ["derfor", "deretter", "men"], hint: "Velg et ord som viser årsak eller rekkefølge." },
  { type: "skriv", id: "t1", q: "Skriv tre setninger om en arbeidsdag. Bruk minst tre bindeord.", rader: 5, startere: ["Først", "Deretter", "Fordi", "Men", "Til slutt"] },
  { type: "sjekk", id: "c1", q: "Dette kan jeg nå", punkter: ["Jeg kjenner igjen noen faste uttrykk", "Jeg vet hva «gjøre rede for» og «reflektere» betyr", "Jeg kan bruke bindeord i stedet for «og så»", "Jeg vet at jeg kan spørre om ord jeg ikke forstår"] }] },
] };
