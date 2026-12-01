window.EKSAMEN = { id: "sjekkteksten",
tittel: "Sjekk teksten før du leverer",
intro: "Struktur, språk og rettskriving teller i skriveoppgavene. Øv på å finne det du kan gjøre bedre, og bruk sjekklistene på egne tekster.",
bilde: { fil: "bilder/sjekkliste.svg", alt: "Tegning: en sjekkliste der tre av fire punkter er krysset av." },
mal: ["Å kunne dele en tekst i avsnitt med innledning, hoveddel og avslutning", "Å kunne variere språket og binde setningene sammen", "Å kunne rette egne feil i rettskriving og tegnsetting"],
deler: [
{ tittel: "Avsnitt og struktur", blokker: [
  { type: "husk", tittel: "Temasetning", tekst: "Den første setningen i et avsnitt forteller hva avsnittet handler om. Ett avsnitt har ett hovedpoeng." },
  { type: "sorter", id: "s1", q: "Hvor i teksten hører setningen hjemme?", kategorier: ["Innledning", "Hoveddel", "Avslutning"], saker: [
    ["«I denne teksten skal jeg se på hva som gjør en arbeidsplass trygg.»", 0],
    ["«Et eksempel på dette er morgenmøtet i bedriften.»", 1],
    ["«Alt i alt mener jeg at trygghet er et felles ansvar.»", 2]] },
  { type: "kryss", id: "k1", q: "Avsnittet handler om hørselvern, støy fra kappsaga og skader som ikke går over. Hvilken temasetning passer best?", valg: ["Hørselvern er viktig fordi støyen på jobb kan gi varige skader.", "Nå kommer et avsnitt.", "Kappsaga vår er blå og ganske ny."], riktig: [0], hvorfor: "Setningen sier hva hele avsnittet handler om." }] },
{ tittel: "Variert språk og sammenheng", blokker: [
  { type: "kort", tittel: "Bytt ut «så» og «og så»", kort: [
    { ikon: "bilder/ikon/piler.svg", tittel: "Rekkefølge", tekst: "først, deretter, til slutt" },
    { ikon: "bilder/ikon/fordi.svg", tittel: "Årsak", tekst: "fordi, derfor, dermed" },
    { ikon: "bilder/ikon/mot.svg", tittel: "Motsetning", tekst: "men, likevel, på den andre siden" }] },
  { type: "kryss", id: "k2", q: "Hvilken versjon har best sammenheng?", valg: [
    "Vi målte opp veggen. Så kappet vi stenderne. Så var to for korte. Så måtte vi kappe nye.",
    "Først målte vi opp veggen, og deretter kappet vi stenderne. Fordi to ble for korte, måtte vi kappe nye.",
    "Veggen. Målt opp. Stendere kappet, to korte, nye."], riktig: [1], hvorfor: "Bindeordene viser rekkefølge og årsak." },
  { type: "skriv", id: "t1", q: "Skriv teksten om med variert språk: «Jeg var på jobb. Så skulle jeg sage. Så saget jeg feil. Så måtte jeg sage på nytt. Så ble basen sur.»", rader: 4 }] },
{ tittel: "Rettskriving og tegnsetting", blokker: [
  { type: "fyll", id: "f1", q: "Skriv ordet riktig: «arbeids tegning»", svar: ["arbeidstegning"], noye: false, hint: "Sammensatte ord skrives i ett." },
  { type: "fyll", id: "f2", q: "«Jeg liker og jobbe ute.» Hvilket ord skal stå i stedet for «og»?", svar: ["å"], hint: "Det står foran et verb i infinitiv." },
  { type: "fyll", id: "f3", q: "Rett setningen: «Når jeg var liten, ville jeg bli snekker.»", lang: true, svar: ["Da jeg var liten, ville jeg bli snekker"], hint: "Det skjedde i én periode i fortiden. Husk kommaet." },
  { type: "kryss", id: "k3", q: "Hvilken setning har riktig komma?", valg: ["Hvis det regner, dekker vi til materialene.", "Hvis det regner dekker, vi til materialene.", "Hvis, det regner dekker vi til materialene."], riktig: [0], hvorfor: "Komma etter leddsetningen når den står først." }] },
{ tittel: "Sjekklister til eksamen", blokker: [
  { type: "skriv", id: "t2", q: "Lim inn et avsnitt fra en tekst du har skrevet. Bruk sjekklistene, og forbedre avsnittet.", rader: 8, bilde: true },
  { type: "sjekk", id: "c1", q: "Oppgavetype 1", punkter: ["Jeg har svart på a, b og c", "Jeg har begrunnet med eksempler fra teksten", "Jeg har brukt fagbegreper", "Jeg har skrevet hele setninger"] },
  { type: "sjekk", id: "c2", q: "Oppgavetype 2", punkter: ["Jeg har brukt vedlegget", "Jeg har både gjort rede for og reflektert", "Jeg har relevante eksempler og fagbegreper", "Jeg har avsnitt og klar struktur", "Språket er variert, og setningene henger sammen", "Jeg har sjekket rettskriving og tegnsetting"] },
  { type: "sjekk", id: "c3", q: "Oppgavetype 3", punkter: ["Jeg har knyttet teksten til egne erfaringer eller meninger", "Jeg har gjort det verbene ber om", "Jeg har avsnitt og klar struktur", "Språket er variert, og setningene henger sammen", "Jeg har sjekket rettskriving og tegnsetting"] },
  { type: "skriv", id: "t3", q: "Hvilken feil gjør du oftest? Hva vil du se etter neste gang?", rader: 3 }] },
] };
