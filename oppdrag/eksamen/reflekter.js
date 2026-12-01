window.EKSAMEN = { id: "reflekter",
tittel: "Oppgavetype 3: Reflekter ut fra erfaringer",
intro: "Her får du ingen vedlegg. Bruk det du har opplevd i verksted og praksis, og vis at du kan tenke videre om det.",
bilde: { fil: "bilder/tenke.svg", alt: "Tegning: en person med hjelm og en tankeboble med spørsmålene Hva skjedde? og Hvorfor?" },
mal: ["Å kunne skille mellom å fortelle, forklare og reflektere", "Å kunne bruke egne erfaringer som eksempler i en tekst", "Å kunne veie fordeler og ulemper mot hverandre"],
deler: [
{ tittel: "God fagarbeider", blokker: [
  { type: "husk", tittel: "Pass på personvernet", tekst: "Ikke skriv navn på personer eller bedrifter. Skriv heller «en kollega» eller «bedriften». Du kan også finne på et eksempel." },
  { type: "sorter", id: "s1", q: "Er dette mest en kunnskap, en ferdighet eller en holdning?", kategorier: ["Kunnskap", "Ferdighet", "Holdning"], saker: [
    ["Vite hvilke regler som gjelder for arbeid i høyden", 0, "Noe du vet."],
    ["Montere et vindu slik at det blir tett", 1, "Noe du kan gjøre."],
    ["Si fra når du har gjort en feil", 2, "Noe som viser hvordan du velger å opptre."],
    ["Vite hvorfor betong må herde", 0],
    ["Sage et rett kapp", 1],
    ["Møte presis", 2]] },
  { type: "skriv", id: "t1", q: "Skriv ned to kunnskaper og to ferdigheter du trenger i yrket ditt.", rader: 5 }] },
{ tittel: "Fortelle, forklare, reflektere", blokker: [
  { type: "kort", tittel: "Tre trinn", kort: [
    { ikon: "bilder/ikon/bok.svg", tittel: "Fortelle", tekst: "Hva skjedde?", merke: "1" },
    { ikon: "bilder/ikon/tannhjul.svg", tittel: "Forklare", tekst: "Hvorfor skjedde det?", merke: "2" },
    { ikon: "bilder/ikon/hode.svg", tittel: "Reflektere", tekst: "Hva betyr det? Kan det ses fra flere sider? Hva har du kommet fram til?", merke: "3" }] },
  { type: "sorter", id: "s2", q: "Hvilket trinn er dette?", kategorier: ["Forteller", "Forklarer", "Reflekterer"], saker: [
    ["«Jeg kappet fire bord for korte.»", 0],
    ["«Det skjedde fordi jeg leste av feil mål på tegningen.»", 1],
    ["«Kanskje er en god fagarbeider ikke en som aldri bommer, men en som stopper og sjekker. Samtidig kan for mye tvil gjøre arbeidet tregt.»", 2, "Her veies to sider mot hverandre."],
    ["«I går hjalp jeg til med å støpe en såle.»", 0],
    ["«Vi dekket til sålen fordi den ikke skulle tørke for fort.»", 1],
    ["«Den dagen skjønte jeg at etterarbeidet teller like mye som selve støpen, selv om ingen ser det.»", 2]] },
  { type: "skriv", id: "t2", q: "Velg én erfaring. Fortell, forklar og reflekter med minst én setning på hvert trinn.", rader: 6, startere: ["En gang i verkstedet", "Det skjedde fordi", "Dette har lært meg at", "Samtidig"] }] },
{ tittel: "Skriveoppgave A", blokker: [
  { type: "husk", tittel: "Velg A eller B", tekst: "På eksamen svarer du bare på én. Her kan du øve på den du synes er vanskeligst." },
  { type: "oppgave", tittel: "Oppgave A: En god fagarbeider", tekst: ["Hvilke kunnskaper og ferdigheter trenger du mest i yrket ditt? Skriv en tekst der du reflekterer over hva det vil si å være en god fagarbeider. Bruk erfaringer fra praksis eller annen jobb.", "Skriv omtrent 400 ord."],
    vurdering: ["hvordan du gjør rede for både kunnskaper og ferdigheter", "hvordan du knytter refleksjonene til praksis og erfaring", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "t3", q: "Svar på oppgave A", rader: 18, ord: "omtrent 400 ord", bilde: true, startere: ["I yrket mitt må man kunne", "Det erfarte jeg da", "En god fagarbeider", "Likevel", "Alt i alt mener jeg"] }] },
{ tittel: "Skriveoppgave B", blokker: [
  { type: "oppgave", tittel: "Oppgave B: Mobilfri arbeidstid", tekst: ["En bransjeorganisasjon anbefaler mobilfri arbeidstid på byggeplasser. Skriv en tekst der du reflekterer over fordeler og ulemper ved anbefalingen. Bruk egne erfaringer.", "Skriv omtrent 400 ord. (Anbefalingen er oppdiktet til øvingen.)"],
    vurdering: ["hvordan du reflekterer over fordeler og ulemper", "hvordan du knytter refleksjonene til egne erfaringer", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "sorter", id: "s3", q: "Fordel eller ulempe?", kategorier: ["Fordel", "Ulempe"], saker: [
    ["Færre blir distrahert nær maskiner.", 0],
    ["Det blir vanskeligere å slå opp en monteringsanvisning.", 1],
    ["Arbeidslaget kan følge bedre med på hverandre.", 0],
    ["Familien kan få problemer med å nå deg raskt.", 1]] },
  { type: "kryss", id: "k1", q: "Hvilket avsnitt veier to sider mot hverandre?", valg: [
    "Mobil er dumt. Alle bruker den for mye. Den bør forbys.",
    "Uten mobil er det lettere å følge med når maskinene går. På den andre siden bruker mange den til å lese tegninger. Derfor bør regelen skille mellom jobbruk og privat bruk.",
    "Jeg har en mobil. Den ligger i lomma. Noen ganger ringer den."], riktig: [1], hvorfor: "Avsnittet har en fordel, en motside og en konklusjon." },
  { type: "pef", id: "p1", q: "Bygg ett avsnitt til oppgave B.", eksempel: "En erfaring eller en situasjon du kjenner til." },
  { type: "skriv", id: "t4", q: "Svar på oppgave B", rader: 18, ord: "omtrent 400 ord", bilde: true, startere: ["Anbefalingen går ut på at", "En fordel er", "På den andre siden", "Fra praksis vet jeg at", "Jeg har kommet fram til at"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har gjort det verbene i oppgaven ber om", "Jeg har brukt minst to erfaringer eller eksempler", "Jeg har sett saken fra mer enn én side", "Teksten har innledning, avsnitt og avslutning", "Det står ingen navn på personer eller bedrifter", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
