window.EKSAMEN = { id: "sangtekst",
tittel: "Oppgavetype 1: Sangtekst og stemning",
intro: "På eksamen kan den korte teksten være en sangtekst. Øv på å finne ut hva jeg-personen forteller, hvordan stemningen skapes, og hvordan en verselinje henger sammen med temaet.",
bilde: { fil: "bilder/hodetelefoner.svg", alt: "Tegning: hodetelefoner omgitt av noter." },
mal: ["Å kunne forklare hva jeg-personen i en sangtekst forteller om", "Å kunne vise hvordan et virkemiddel påvirker stemningen", "Å kunne knytte et tema til en bestemt verselinje"],
deler: [
{ tittel: "Les sangteksten", blokker: [
  { type: "kort", tittel: "Dette kan du se etter", kort: [
    { ikon: "bilder/ikon/note.svg", tittel: "Vers og refreng", tekst: "Hva gjentas, og hva forandrer seg?" },
    { ikon: "bilder/ikon/mikrofon.svg", tittel: "Jeg-personen", tekst: "Hvem snakker, og til hvem?" },
    { ikon: "bilder/ikon/vaer.svg", tittel: "Stemning", tekst: "Hvilken følelse sitter du igjen med?" },
    { ikon: "bilder/ikon/bobler.svg", tittel: "Muntlig språk", tekst: "Hva gjør dialekt og muntlige ord med teksten?" }] },
  { type: "vedlegg", id: "v1", dikt: true, sjanger: "Sangtekst", tittel: "Lyset i gangen", bilde: { fil: "bilder/lys-i-gangen.svg", alt: "Tegning: en halvåpen dør med lys som faller ut i et mørkt rom." },
    avsnitt: [
    "klokka mase sju over sju\næ slår ho av igjen\ndagen ligg som ei våt jakke\nover stolen ved senga",
    "dæm spør kordan det går\næ sir det går så bra\næ har øvd så lenge på det\nat æ nesten trur det sjøl",
    "men lyset står på i gangen\ndu har latt det stå\nlyset står på i gangen\nså æ finn veien når æ må",
    "æ har gjømt mæ bak ei hette\nbak ei dør og bak et smil\ndu banke ikke hardt\ndu bare sette dæ en stund",
    "og lyset står på i gangen\ndu har latt det stå\nlyset står på i gangen\nog i kveld\nså går æ ut dit"],
    ord: [["æ, mæ", "jeg, meg"], ["dæ, dæm", "deg, de"], ["ho", "her: den (klokka)"], ["kordan", "hvordan"], ["sir", "sier"], ["trur", "tror"], ["sjøl", "selv"], ["banke, sette", "banker, setter"]] },
  { type: "kryss", id: "k1", q: "Hva forteller jeg-personen mest om?", valg: [
    "Å ha det tungt og skjule det, mens noen likevel venter og er der",
    "Å glede seg til å stå opp og gå på jobb",
    "Å krangle om hvem som skal betale strømmen"], riktig: [0], hvorfor: "Se på «æ sir det går så bra» sammen med «du har latt det stå»." }] },
{ tittel: "Virkemidler og stemning", blokker: [
  { type: "sorter", id: "s1", q: "Hvilket virkemiddel er dette?", kategorier: ["Sammenligning", "Besjeling", "Gjentakelse", "Symbol"], saker: [
    ["«dagen ligg som ei våt jakke»", 0, "Dagen sammenlignes med noe tungt og ubehagelig."],
    ["«klokka mase»", 1, "Klokka får en menneskelig egenskap."],
    ["«bak ei hette / bak ei dør og bak et smil»", 2, "Ordet «bak» gjentas og viser hvor mye jeget skjuler."],
    ["Lyset i gangen som tegn på at noen venter", 3, "En konkret ting står for noe større."]] },
  { type: "kryss", id: "k2", q: "Hva skjer med stemningen gjennom teksten?", valg: ["Den går fra tung til mer håpefull", "Den går fra glad til sint", "Den er helt lik fra start til slutt"], riktig: [0], hvorfor: "Til slutt går jeget ut mot lyset." },
  { type: "pef", id: "p1", q: "Velg ett virkemiddel. Hva gjør det med stemningen?", eksempel: "Sitat fra sangteksten med « » rundt." }] },
{ tittel: "Tema og verselinje", blokker: [
  { type: "husk", tittel: "Slik knytter du tema til en verselinje", punkter: ["Si hvilket tema du har valgt.", "Siter verselinja.", "Forklar hva linja kan bety.", "Vis at resten av teksten støtter det du sier."] },
  { type: "kryss", id: "k3", q: "Hvilket svar knytter temaet best til linja «lyset står på i gangen»?", valg: [
    "Temaet er lys. Det står «lyset står på i gangen».",
    "Et tema er omsorg. «Lyset står på i gangen» kan bety at noen venter uten å presse. Det passer med at personen «bare» setter seg en stund.",
    "Linja kommer mange ganger, så den er sikkert viktig."], riktig: [1], hvorfor: "Svaret har tema, sitat, tolkning og støtte fra et annet sted i teksten." }] },
{ tittel: "Din tur", blokker: [
  { type: "oppgave", tittel: "Svar på a, b og c", tekst: ["Svarene bør til sammen være på 150–300 ord.", "a) Hva mener du jeg-personen forteller om? Begrunn svaret.", "b) Gjør rede for ett virkemiddel i sangteksten. Reflekter over hva det gjør med stemningen.", "c) Pek på ett tema i teksten, og vis hvordan det kan knyttes til verselinja «lyset står på i gangen»."],
    vurdering: ["om du viser at du forstår teksten", "om du kjenner igjen virkemidler og reflekterer", "om du svarer klart og med fullstendige setninger"] },
  { type: "skriv", id: "t1", q: "a) Hva jeg-personen forteller om", rader: 5, ord: "omtrent 50–100 ord", startere: ["Jeg mener at jeg-personen forteller om", "Det ser jeg når det står «"] },
  { type: "skriv", id: "t2", q: "b) Virkemiddel og stemning", rader: 5, ord: "omtrent 50–100 ord", startere: ["Et virkemiddel i sangteksten er", "Det skaper en stemning som er", "Grunnen er at"] },
  { type: "skriv", id: "t3", q: "c) Tema og verselinje", rader: 5, ord: "omtrent 50–100 ord", startere: ["Et tema i teksten er", "Linja «lyset står på i gangen» kan bety", "Dette passer med"] },
  { type: "sjekk", id: "c1", q: "Sjekk svarene", punkter: ["Jeg har svart på a, b og c og merket dem", "Jeg har begrunnet med sitater", "Jeg har forklart hva virkemiddelet gjør med stemningen", "Jeg har knyttet temaet til verselinja", "Til sammen er svarene på 150–300 ord"] }] },
] };
