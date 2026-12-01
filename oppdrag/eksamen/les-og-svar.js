window.EKSAMEN = { id: "lesogsvar",
tittel: "Oppgavetype 1: Les og svar",
intro: "Tre korte tekster: et dikt, en reklame og et romanutdrag. Les nøye, svar presist og bevis det med teksten.",
bilde: { fil: "bilder/lupe-tekst.svg", alt: "Tegning: et ark med tekst og en lupe over." },
mal: ["Å kunne forklare kort hva en ukjent tekst handler om", "Å kunne finne virkemidler og forklare hva de gjør i teksten", "Å kunne bruke korte sitater med anførselstegn i hele setninger"],
deler: [
{ tittel: "Oppskriften", blokker: [
  { type: "kort", tittel: "Slik løser du oppgavetype 1", kort: [
    { ikon: "bilder/ikon/lupe.svg", tittel: "Les to ganger", tekst: "Les vedlegget nøye før du ser på spørsmålene." },
    { ikon: "bilder/ikon/avsnitt.svg", tittel: "Strek under verbene", tekst: "Verbet sier hva du skal gjøre: gjøre rede for, forklare, vise." },
    { ikon: "bilder/ikon/sitat.svg", tittel: "Vis med eksempel", tekst: "Svar i hele setninger, og sett sitatet i « »." },
    { ikon: "bilder/ikon/klokke.svg", tittel: "150–300 ord", tekst: "Omtrent 50–100 ord på hvert av svarene 1a, 1b og 1c." }],
    tekst: "Ber en deloppgave om et bestemt antall setninger, følger du det og skriver mer i de andre svarene." }] },
{ tittel: "Dikt", blokker: [
  { type: "vedlegg", id: "v1", dikt: true, sjanger: "Dikt", tittel: "Morgenskift", bilde: { fil: "bilder/brakke-morgen.svg", alt: "Tegning: en brakke og en gravemaskin i morgenlys." },
    avsnitt: [
    "Brakka sover.\nVinduene har ikke åpnet øynene.\nKaffetrakteren hoster dagen i gang.",
    "Ute står gravemaskinen\nmed bøyd nakke\nog venter.",
    "Første uka.\nHjelmen er for stor.\nHanskene er for stive.",
    "Så nikker basen\nog sier navnet mitt\nriktig."] },
  { type: "kryss", id: "k1", q: "«Kaffetrakteren hoster dagen i gang.» Hvilket virkemiddel er dette?", valg: ["Sammenligning", "Besjeling", "Gjentakelse"], riktig: [1], hvorfor: "En ting får en menneskelig egenskap: den hoster." },
  { type: "kryss", id: "k2", q: "Hvorfor er det viktig at basen sier navnet «riktig»?", valg: ["Det viser at jeg-personen blir sett og tatt imot", "Det viser at basen er streng", "Det viser at arbeidsdagen er over"], riktig: [0], hvorfor: "Slutten snur stemningen fra usikkerhet til å høre til." },
  { type: "skriv", id: "t1", q: "1a) Forklar kort hva diktet handler om. Bruk to til tre setninger.", rader: 3, startere: ["Diktet handler om", "Jeg-personen"] },
  { type: "pef", id: "p1", q: "1b) Hvordan blir jeg-personen skildret?" }] },
{ tittel: "Reklame", blokker: [
  { type: "vedlegg", id: "v2", sjanger: "Reklame", tittel: "Kalde fingre? Ikke med Nordvott.", bilde: { fil: "bilder/hanske.svg", alt: "Tegning: en arbeidshanske omgitt av snøfnugg." },
    avsnitt: [
    "Nordvott arbeidshansker har fôr i tre lag og forsterket grep.",
    "«Jeg har brukt dem på stillaset hele vinteren», sier Jonas, forskalingssnekker i 14 år.",
    "Du bygger landet. Vi holder hendene dine varme.",
    "Nordvott – godt grep om vinteren."], kilde: "Øvingstekst generert av AI for Fellesfag. Merkevaren og personen er oppdiktet." },
  { type: "sorter", id: "s1", q: "Hvilken appellform bruker reklamen her?", kategorier: ["Etos", "Patos", "Logos"], saker: [
    ["«fôr i tre lag og forsterket grep»", 2, "Konkrete fakta om produktet."],
    ["«sier Jonas, forskalingssnekker i 14 år»", 0, "En erfaren fagperson gir troverdighet."],
    ["«Du bygger landet.»", 1, "Spiller på stolthet."]] },
  { type: "pef", id: "p2", q: "Velg ett virkemiddel i reklamen. Hvordan skal det få deg til å kjøpe?" }] },
{ tittel: "Romanutdrag", blokker: [
  { type: "vedlegg", id: "v3", sjanger: "Romanutdrag", tittel: "Skuffen", bilde: { fil: "bilder/skuffe.svg", alt: "Tegning: en skuff av tre på en høvelbenk, med en klokke på veggen." },
    avsnitt: [
    "Amir ble stående i døråpningen. Det var ingen andre i verkstedet ennå. Høvelbenkene sto på rekke, og sagflisen lå som et tynt teppe over gulvet. Han kjente lukten av furu og trakk den langt ned i lungene.",
    "På benk nummer fire lå skuffen han hadde laget i går. Hjørnet gapte. Han hadde sagt til læreren at den var ferdig.",
    "Han tok den opp. Veide den i hånda. Klokka over døra tikket høyt, nesten sint. Tjue minutter til de andre kom.",
    "Så hentet han tvingene."] },
  { type: "sorter", id: "s2", q: "Hvilket virkemiddel er dette?", kategorier: ["Sammenligning", "Besjeling", "Sanseskildring", "Korte setninger"], saker: [
    ["«sagflisen lå som et tynt teppe»", 0, "Ordet «som» viser sammenligningen."],
    ["«Klokka over døra tikket høyt, nesten sint.»", 1, "Klokka får en følelse."],
    ["«Han kjente lukten av furu»", 2, "Vi får være med gjennom luktesansen."],
    ["«Han tok den opp. Veide den i hånda.»", 3, "Tempoet blir langsomt og spent."]] },
  { type: "husk", tittel: "Vær sensor", tekst: "Tre elever har svart på spørsmålet «Hvordan blir Amir skildret?». Hvem har det beste svaret?" },
  { type: "kryss", id: "k3", q: "Velg det beste svaret.", valg: [
    "Amir er en gutt. Han er i verkstedet. Det er en skuff der og en klokke.",
    "Amir blir skildret som en som vil gjøre det godt, selv om han først tar en snarvei. Han har sagt at skuffen er ferdig, men «så hentet han tvingene». Handlingen viser at han vil rette opp feilen.",
    "Amir er veldig snill og flink, og jeg liker ham fordi jeg også går på tømrer."], riktig: [1], hvorfor: "Det har en påstand, et sitat og en forklaring." },
  { type: "skriv", id: "t2", q: "1c) Gi eksempler på to virkemidler som skildrer miljøet i «Skuffen». Forklar hvilken funksjon de har.", rader: 6, startere: ["Et virkemiddel i utdraget er", "Det ser vi når det står «", "Funksjonen er å", "Et annet virkemiddel er"] }] },
{ tittel: "Sjekk svarene", blokker: [
  { type: "sjekk", id: "c1", punkter: ["Jeg har forklart hva teksten beskriver", "Jeg har brukt eksempler fra teksten", "Sitatene har « » rundt seg", "Jeg har koblet virkemidlene til det de gjør i teksten", "Jeg har skrevet hele setninger"] }] },
] };
