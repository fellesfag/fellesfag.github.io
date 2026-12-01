// Egne, enkle tegninger til den oppdiktede kampanjen
const tegning = innhold => `<svg viewBox="0 0 240 180" aria-hidden="true"><rect width="240" height="180" fill="#d9b98a"/>${innhold}</svg>`;
const PLANKER = tegning([0, 1, 2, 3].map(i => `<rect x="35" y="${48 + i * 28}" width="170" height="16" rx="2" fill="#8a5a2b"/><rect x="60" y="${64 + i * 28}" width="10" height="12" fill="#4a2f17"/><rect x="170" y="${64 + i * 28}" width="10" height="12" fill="#4a2f17"/>`).join(""));
const SNEKKER = tegning('<path d="M55 180c4-42 32-58 65-58s61 16 65 58z" fill="#3f5c46"/><circle cx="120" cy="82" r="42" fill="#e8bd98"/><path d="M76 82a44 46 0 0 1 88 0" fill="none" stroke="#2b1d10" stroke-width="8"/><rect x="66" y="70" width="18" height="34" rx="8" fill="#b3471d"/><rect x="156" y="70" width="18" height="34" rx="8" fill="#b3471d"/><circle cx="106" cy="80" r="4" fill="#2b1d10"/><circle cx="134" cy="80" r="4" fill="#2b1d10"/><path d="M102 98q18 16 36 0" fill="none" stroke="#2b1d10" stroke-width="4" stroke-linecap="round"/>');
const BORD = tegning('<g fill="#8a5a2b"><rect x="55" y="78" width="130" height="12"/><rect x="65" y="90" width="10" height="68"/><rect x="165" y="90" width="10" height="68"/><rect x="14" y="52" width="9" height="106"/><rect x="14" y="108" width="40" height="9"/><rect x="45" y="108" width="9" height="50"/><rect x="215" y="96" width="7" height="62"/><rect x="190" y="124" width="32" height="7"/><rect x="190" y="124" width="7" height="34"/></g><ellipse cx="120" cy="75" rx="22" ry="4" fill="#f4ead9"/>');

window.EKSAMEN = { id: "reklamekampanje",
tittel: "Oppgavetype 2: Reklamekampanje",
intro: "En kampanje snakker med bilder, farger og ord på én gang. Finn ut hva bedriften vil, og hvordan den prøver å få deg med.",
bilde: { fil: "bilder/reklametavle.svg", alt: "Tegning: en stor reklametavle ved en veg." },
mal: ["Å kunne forklare formålet med en kampanje", "Å kunne vise hvordan bilde og tekst bruker etos, patos og logos", "Å kunne reflektere over hvordan appellformene kan påvirke mottakeren"],
deler: [
{ tittel: "Se på kampanjen", blokker: [
  { type: "husk", tittel: "Sammensatt tekst", punkter: [
    "Se på bildet før du leser teksten. Hva ser du først?",
    "Legg merke til blikk, ting, farger, plassering og størrelsen på skriften.",
    "Spør: Hvem er mottakeren, og hva vil avsenderen at mottakeren skal tenke eller gjøre?"] },
  { type: "plakater", id: "v1", tittel: "«Laget for å vare» – kampanje for Granli Trevare", logo: "Granli Trevare", plakater: [
    { stor: "Tålmodighet", hvem: "Nadia, snekkerlærling", tekst: "Vi lar planken tørke ferdig før vi rører den. Et godt bord kan ikke hastes fram.", svg: PLANKER, alt: "Fire brune planker ligger stablet med små klosser mellom, på lys brun bakgrunn." },
    { stor: "Naboskap", hvem: "Egil, møbelsnekker i 31 år", tekst: "Tømmeret hentes under tre mil fra verkstedet. Jeg vet hvem som har hogd det.", svg: SNEKKER, alt: "En tegnet person med rødt hørselvern og grønn arbeidsjakke smiler og ser rett på betrakteren." },
    { stor: "Laget for å vare", tekst: "Heltre furu. Kan slipes og oljes om igjen. Ti års garanti.", svg: BORD, alt: "Et solid trebord med en stor stol på den ene siden og en liten barnestol på den andre. En tallerken står på bordet." }],
    kilde: "Øvingstekst og tegninger generert av AI for Fellesfag. Bedriften og personene er oppdiktet." },
  { type: "skriv", id: "t1", q: "Velg én plakat. Beskriv hva du ser, før du tolker.", rader: 4, startere: ["Øverst ser jeg", "Bildet viser", "Fargene er", "Den største skriften sier"] },
  { type: "kryss", id: "k1", q: "Hva ønsker Granli Trevare mest å oppnå med kampanjen?", valg: ["At mottakeren skal se møblene som kvalitet det er verdt å betale for", "At mottakeren skal lære å snekre selv", "At mottakeren skal få vite åpningstidene"], riktig: [0], hvorfor: "Alle plakatene viser grunner til at møblene holder høy kvalitet." }] },
{ tittel: "Finn virkemidlene", blokker: [
  { type: "sorter", id: "s1", q: "Hvilken appellform ser du tydeligst?", kategorier: ["Etos", "Patos", "Logos"], saker: [
    ["«møbelsnekker i 31 år»", 0, "Lang erfaring skaper tillit."],
    ["«Ti års garanti»", 2, "Et konkret faktum som kan kontrolleres."],
    ["Den lille barnestolen ved bordet", 1, "Den vekker følelser for familie og framtid."],
    ["«Kan slipes og oljes om igjen»", 2, "Et saklig argument for at bordet holder lenge."]] },
  { type: "sorter", id: "s2", q: "Hvor ligger virkemidlet?", kategorier: ["Bilde", "Skrift og farge", "Ordvalg"], saker: [
    ["Barnestolen ved siden av den store stolen", 0],
    ["Snekkeren ser rett på betrakteren", 0],
    ["Ett uttrykk står mye større enn resten av teksten", 1],
    ["Varme brunfarger går igjen på alle plakatene", 1],
    ["«hastes fram» settes opp mot det å la planken «tørke ferdig»", 2]] },
  { type: "pef", id: "p1", q: "Velg én appellform. Hvordan blir den brukt?", eksempel: "Noe konkret fra et bilde eller en tekst i kampanjen." }] },
{ tittel: "Fra å forklare til å reflektere", blokker: [
  { type: "husk", tittel: "Reflekter", tekst: "Å reflektere er å tenke videre: Hvorfor kan dette virke? Virker det likt på alle? Hva blir ikke sagt?" },
  { type: "kryss", id: "k2", q: "Hvilket svar reflekterer?", valg: [
    "Kampanjen bruker etos.",
    "Egil har vært møbelsnekker i 31 år, og det er etos.",
    "Erfaringen til Egil kan skape tillit. Samtidig bør mottakeren huske at det er bedriften selv som har valgt hva han skal si."], riktig: [2], hvorfor: "Svaret ser på virkningen og tar med en kritisk side." },
  { type: "skriv", id: "t2", q: "Virker kampanjen like godt på en ungdom med lite penger som på en småbarnsfamilie? Reflekter.", rader: 4, startere: ["En småbarnsfamilie vil kanskje", "For en ungdom kan", "På den andre siden"] }] },
{ tittel: "Skriv svaret", blokker: [
  { type: "oppgave", tittel: "Oppgave", tekst: ["Hva tror du Granli Trevare ønsker å oppnå med kampanjen? Gjør rede for bruken av de retoriske appellformene. Reflekter over hvordan appellformene kan påvirke mottakerne. Begrunn med eksempler fra kampanjen.", "Skriv omtrent 600 ord."],
    vurdering: ["hvordan du gjør rede for formålet med kampanjen", "hvordan du gjør rede for appellformene", "hvordan du reflekterer over virkningen", "eksempler og fagbegreper", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "t3", q: "Disposisjon i stikkord: innledning, formål, etos, patos, logos, avslutning", rader: 6 },
  { type: "skriv", id: "t4", q: "Skriv teksten din", rader: 24, ord: "omtrent 600 ord", bilde: true, startere: ["Kampanjen «Laget for å vare» er laget av", "Jeg tror formålet er å", "Etos ser vi når", "Dette kan påvirke mottakeren fordi", "Samtidig", "Alt i alt"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har sagt hva jeg mener formålet er", "Jeg har eksempler fra både bilde og tekst", "Jeg har reflektert over virkningen, ikke bare navngitt appellformene", "Teksten har innledning, avsnitt og avslutning", "Sitatene har « » rundt seg", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
