window.EKSAMEN = { id: "knekk",
tittel: "Knekk oppgaveteksten",
intro: "Den som forstår spørsmålet, har allerede kommet langt. Bli kjent med de tre oppgavetypene og ordene som styrer svaret.",
bilde: { fil: "bilder/oppgaveark.svg", alt: "Tegning: et oppgaveark med understreket tekst, blyant og tre fargeprikker." },
mal: ["Å kunne skille mellom de tre oppgavetypene på skriftlig eksamen", "Å kunne finne instruksjonsverbet, temaet og vedlegget i en oppgave", "Å kunne bruke oppgaveteksten til å bestemme rekkefølgen i svaret"],
deler: [
{ tittel: "De tre oppgavetypene", blokker: [
  { type: "kort", tittel: "Slik er prøven bygd opp", kort: [
    { ikon: "bilder/ikon/type1.svg", tittel: "Oppgavetype 1", tekst: "En kort, ukjent tekst og tre spørsmål. 150–300 ord til sammen.", merke: "om lag 20 %" },
    { ikon: "bilder/ikon/type2.svg", tittel: "Oppgavetype 2", tekst: "Velg a eller b. Lengre tekst med utgangspunkt i vedlegg. Omtrent 600 ord.", merke: "om lag 45 %" },
    { ikon: "bilder/ikon/type3.svg", tittel: "Oppgavetype 3", tekst: "Velg a eller b. Lengre tekst uten vedlegg, om egne erfaringer og meninger. Omtrent 400 ord.", merke: "om lag 35 %" }],
    tekst: "Les nøye hvor du skal skrive. Skriver du i et eget dokument, merker du svarene tydelig, for eksempel 1a, 1b og 1c." },
  { type: "sorter", id: "s1", q: "Hvilken oppgavetype er dette?", kategorier: ["Type 1", "Type 2", "Type 3"], saker: [
    ["«Forklar kort hva diktet handler om. Bruk to til tre setninger.»", 0, "Kort svar til en kort tekst."],
    ["«Gjør rede for hovedsynet i leserinnlegget, og forklar bruken av appellformer.»", 1, "En lengre tekst som bygger på et vedlegg."],
    ["«Skriv en e-post til rektor der du argumenterer mot en ny regel på skolen.»", 2, "Ingen vedlegg. Du skriver ut fra egne meninger."],
    ["«Fortell om hvilke tekster du møter i yrket ditt. Bruk egne erfaringer.»", 2, "Egne erfaringer er utgangspunktet."],
    ["«Beskriv møtet mellom de to personene i utdraget, og reflekter over hva det sier om holdninger.»", 1, "Du må bruke vedlegget og reflektere."]] },
  { type: "kryss", id: "k1", q: "Du har lite tid igjen. Hvilket svar betyr mest for karakteren?", valg: ["Oppgavetype 1", "Oppgavetype 2", "Oppgavetype 3"], riktig: [1], hvorfor: "Type 2 teller om lag 45 %." }] },
{ tittel: "Verbene bestemmer", blokker: [
  { type: "sorter", id: "s2", q: "Hva ber verbet deg om å gjøre?", kategorier: ["Gjør rede for", "Reflekter", "Argumenter", "Sammenlign", "Tolk"], saker: [
    ["Legg fram saklig hva noe går ut på, slik at leseren forstår det.", 0],
    ["Tenk høyt: Se saken fra flere sider og si hva du har kommet fram til.", 1],
    ["Si hva du mener, og gi gode grunner som skal overbevise.", 2],
    ["Finn likheter og forskjeller.", 3],
    ["Forklar hva teksten kan bety, og vis hva i teksten som gjør at du mener det.", 4]] },
  { type: "kryss", id: "k2", q: "Oppgaven sier: «Gi eksempler på to virkemidler. Forklar hvilken funksjon de har.» Hva må svaret ha?", valg: ["Navnet på mange virkemidler", "To virkemidler, et eksempel på hvert og hva de gjør i teksten", "Et sammendrag av hele teksten"], riktig: [1], hvorfor: "Svar på det oppgaven spør om, og bare det." },
  { type: "sorter", id: "s3", q: "Flere ord du kan møte. Hva ber de deg om?", kategorier: ["Diskuter", "Pek på", "Begrunn", "Forklar"], saker: [
    ["Vei flere sider av saken mot hverandre.", 0],
    ["Finn fram og nevn noe konkret i teksten.", 1],
    ["Si hvorfor du mener det, gjerne med et eksempel.", 2],
    ["Gjør noe forståelig ved å vise hvordan eller hvorfor.", 3]] }] },
{ tittel: "Fargekod oppgaven", blokker: [
  { type: "husk", tittel: "Eksamenstriks", tekst: "Kopier oppgaveteksten inn i dokumentet ditt. Gi verbene én farge, temaet en annen og vedlegg eller eksempler en tredje. Slett oppgaveteksten før du leverer." },
  { type: "farge", id: "f1", q: "Oppgave A", kategorier: ["Verb", "Tema", "Vedlegg"], deler: [
    ["Gjør rede for", 0], " ", ["hovedsynet", 1], " i ", ["leserinnlegget", 2], ". ", ["Forklar", 0], " hvordan avsenderen bruker ", ["appellformer", 1], ". ", ["Reflekter", 0], " over hvorfor ", ["ungdom bør engasjere seg", 1], "."] },
  { type: "farge", id: "f2", q: "Oppgave B", kategorier: ["Verb", "Tema", "Vedlegg"], deler: [
    ["Beskriv", 0], " ", ["jentas første skoledag", 1], " i ", ["romanutdraget", 2], ". ", ["Reflekter", 0], " over hva møtet sier om ", ["holdninger til språk", 1], "."] },
  { type: "kryss", id: "k3", q: "Se på oppgave A. Hvilken rekkefølge bør hoveddelen ha?", valg: ["Engasjement → appellformer → hovedsyn", "Hovedsyn → appellformer → engasjement", "Appellformer → engasjement → hovedsyn"], riktig: [1], hvorfor: "Følg rekkefølgen i oppgaveteksten. Da får du med alt." }] },
{ tittel: "Din tur", blokker: [
  { type: "skriv", id: "t1", q: "Lag en disposisjon til oppgave A med stikkord: innledning, tre hoveddeler og avslutning.", rader: 7, bilde: true },
  { type: "skriv", id: "t2", q: "Hvilken oppgavetype tror du blir vanskeligst for deg? Hva vil du øve mer på?", rader: 3 }] },
] };
