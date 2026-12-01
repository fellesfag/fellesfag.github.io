window.EKSAMEN = { id: "paavirkning",
tittel: "Oppgavetype 2: Hovedsyn og appellformer",
intro: "Les et leserinnlegg på nynorsk. Finn hva avsenderen vil, avslør hvordan hun overbeviser, og skriv din egen analyse.",
bilde: { fil: "bilder/megafon.svg", alt: "Tegning: en megafon med lydbølger." },
mal: ["Å kunne forklare hovedsynet i et leserinnlegg med egne ord", "Å kunne vise etos, patos og logos med sitater", "Å kunne skrive en tekst med innledning, hoveddel og avslutning"],
deler: [
{ tittel: "Teksten", blokker: [
  { type: "vedlegg", id: "v1", nynorsk: true, sjanger: "Leserinnlegg", tittel: "Vi treng meir enn gode ord", bilde: { fil: "bilder/avis.svg", alt: "Tegning: en avisforside med overskrift og spalter." },
    avsnitt: [
    "Kvar haust spør elevar på yrkesfag om det same: Får eg læreplass? Eg heiter Ada, eg er 17 år og går Vg2 anleggsteknikk. Til våren skal eg søkje, og eg er ikkje den einaste i klassen som ligg vaken om natta.",
    "Kommunen vår seier at han satsar på ungdom. Då må han vise det i handling. I år byggjer kommunen ny skule, ny gang- og sykkelveg og nytt vassverk. Berre i klassen min er vi tolv herifrå, men det finst berre tre lærlingar på desse prosjekta. Reknestykket går ikkje opp.",
    "Eg har vore utplassert hos ein entreprenør i seks veker. Der lærte eg meir om grøfter og maskinar enn eg kunne ha lese meg til. Eg lærte òg at ein god instruktør kan få ein usikker sekstenåring til å tru på seg sjølv.",
    "Tenk deg å ha gått to år på skule, og så stå utan ein stad å lære resten. Nokre gir opp heilt. Det er vondt for den det gjeld, og det er dumt for samfunnet, som kjem til å mangle fagfolk.",
    "Løysinga er klar: Kommunen må krevje fleire lærlingar i alle store byggjeprosjekt. Firma som vil ha oppdraga, må ta ansvar for å lære opp dei som kjem etter.",
    "Politikarar, de har makta til å gjere dette. Og til dykk andre unge: Møt opp, skriv innlegg og still spørsmål. Framtidige fagfolk veks ikkje på tre. Vi må få sleppe til."],
    kilde: "Øvingstekst generert av AI for Fellesfag. Avsenderen, kommunen og tallene er oppdiktet.",
    ord: [["kvar", "hver"], ["søkje", "søke"], ["vaken", "våken"], ["herifrå", "herfra"], ["reknestykket", "regnestykket"], ["òg", "også"], ["utan", "uten"], ["gjeld", "gjelder"], ["løysinga", "løsningen"], ["krevje", "kreve"], ["de, dykk", "dere"], ["veks", "vokser"], ["sleppe til", "slippe til"]] }] },
{ tittel: "Forstå", blokker: [
  { type: "kryss", id: "k1", q: "Hva er hovedsynet?", valg: ["Elever på yrkesfag bør studere lenger", "Kommunen må kreve flere lærlinger i store byggeprosjekter", "Det bygges for mye i kommunen"], riktig: [1], hvorfor: "Resten av teksten støtter dette synet." },
  { type: "skriv", id: "t1", q: "Gjør rede for hovedsynet med egne ord, og nevn tittel, avsender og sjanger.", rader: 4, startere: ["I leserinnlegget «", "Avsenderen mener at", "Hun begrunner dette med at"] }] },
{ tittel: "Avslør grepene", blokker: [
  { type: "kort", tittel: "Appellformene", kort: [
    { ikon: "bilder/ikon/etos.svg", tittel: "Etos", tekst: "Hvorfor skal vi stole på avsenderen?" },
    { ikon: "bilder/ikon/patos.svg", tittel: "Patos", tekst: "Hvilke følelser vekker teksten?" },
    { ikon: "bilder/ikon/logos.svg", tittel: "Logos", tekst: "Hvilke fakta, tall og grunner appellerer til fornuften?" }] },
  { type: "sorter", id: "s1", q: "Etos, patos eller logos?", kategorier: ["Etos", "Patos", "Logos"], saker: [
    ["«Eg heiter Ada, eg er 17 år og går Vg2 anleggsteknikk.»", 0, "Hun viser at saken angår henne selv."],
    ["«ikkje den einaste i klassen som ligg vaken om natta»", 1, "Vi kjenner uroen."],
    ["«vi tolv herifrå, men det finst berre tre lærlingar»", 2, "Tall som viser et problem."],
    ["«Eg har vore utplassert hos ein entreprenør i seks veker.»", 0, "Erfaring gir troverdighet."],
    ["«Tenk deg å ha gått to år på skule, og så stå utan ein stad å lære resten.»", 1, "Leseren skal sette seg inn i situasjonen."],
    ["«samfunnet, som kjem til å mangle fagfolk»", 2, "En saklig følge som begrunnelse."]] },
  { type: "kryss", id: "k2", q: "Hvilke virkemidler finner du i siste avsnitt?", valg: ["Direkte tiltale", "Imperativ", "Rim", "Et språklig bilde"], riktig: [0, 1, 3], hvorfor: "«de», «Møt opp» og «veks ikkje på tre»." }] },
{ tittel: "Bygg avsnittene", blokker: [
  { type: "pef", id: "p1", q: "Hvordan bruker Ada etos?" },
  { type: "pef", id: "p2", q: "Hvordan bruker Ada patos eller logos?" }] },
{ tittel: "Skriv hele svaret", blokker: [
  { type: "oppgave", tittel: "Eksamenslik oppgave", tekst: ["Gjør rede for hovedsynet i leserinnlegget. Forklar hvordan avsenderen bruker etos, patos og logos for å påvirke mottakeren. Reflekter over hvorfor det er viktig for ungdom å si ifra i saker som angår dem."],
    vurdering: ["hvordan du gjør rede for hovedsynet", "hvordan du forklarer appellformene", "hvordan du reflekterer", "eksempler og fagbegreper", "avsnitt, struktur og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "t2", q: "Svaret ditt", rader: 22, ord: "omtrent 600 ord", bilde: true, startere: ["Leserinnlegget «Vi treng meir enn gode ord» handler om", "Hovedsynet er at", "Avsenderen bygger etos når", "Et eksempel på patos er «", "I tillegg bruker hun logos", "Dette påvirker leseren fordi", "Det er viktig at unge sier ifra, for", "På den andre siden", "Alt i alt"] },
  { type: "sjekk", id: "c1", punkter: ["Innledningen sier tittel, avsender og sjanger", "Hovedsynet er forklart med egne ord", "Alle tre appellformene har et sitat", "Jeg forklarer virkningen, ikke bare navnet", "Jeg har reflektert, ikke bare gjentatt teksten", "Hvert avsnitt handler om én ting", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
