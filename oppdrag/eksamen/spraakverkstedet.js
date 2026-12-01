window.EKSAMEN = { id: "spraakverksted",
tittel: "Språkverkstedet",
intro: "Rettskriving, tegnsetting, sitater og sammenheng teller i de lange svarene. Her skrur du språket sammen.",
bilde: { fil: "bilder/blyant-nokkel.svg", alt: "Tegning: en blyant og en skiftenøkkel, med bokstavene Aa og tegnene punktum, komma og spørsmålstegn." },
mal: ["Å kunne sitere ryddig og skrive en enkel kildeliste", "Å kunne binde sammen setninger med passende bindeord", "Å kunne rette vanlige feil med komma, og/å, da/når og orddeling"],
deler: [
{ tittel: "Sitater og kilder", blokker: [
  { type: "kryss", id: "k1", q: "Hvilken setning bruker sitatet ryddig?", valg: [
    "Amir vil rette feilen så hentet han tvingene.",
    "Amir vil rette feilen, for til slutt står det: «Så hentet han tvingene.»",
    "Amir vil rette feilen «og det synes jeg er bra gjort av ham»."], riktig: [1], hvorfor: "Anførselstegnene står rundt tekstens egne ord." },
  { type: "kryss", id: "k2", q: "Hvilken linje passer i kildelista? (Boka er oppdiktet.)", valg: [
    "Boka Skuffen som jeg leste",
    "Berg, N. (2024). Skuffen. Eksempelforlaget.",
    "www.google.no"], riktig: [1], hvorfor: "Etternavn, forbokstav, år, tittel og utgiver. I dokumentet ditt setter du boktittelen i kursiv." },
  { type: "husk", tittel: "Kilder", tekst: "Bruker du andre kilder enn vedlegget, viser du til dem underveis i teksten og i kildelista til slutt." }] },
{ tittel: "Bindeord", blokker: [
  { type: "sorter", id: "s1", q: "Hva gjør bindeordet?", kategorier: ["Legger til", "Viser motsetning", "Viser årsak", "Oppsummerer"], saker: [
    ["i tillegg", 0], ["likevel", 1], ["fordi", 2], ["alt i alt", 3], ["derimot", 1], ["dessuten", 0]] },
  { type: "kryss", id: "k3", q: "«Mange vil ha læreplass. ___ er det få plasser.»", valg: ["Derfor", "Likevel", "For eksempel"], riktig: [1], hvorfor: "Den andre setningen går imot det vi venter." },
  { type: "kryss", id: "k4", q: "«Verkstedet er stengt. ___ får vi øvd mindre.»", valg: ["Derfor", "Derimot", "Selv om"], riktig: [0], hvorfor: "Setningen viser en følge." }] },
{ tittel: "Og eller å?", blokker: [
  { type: "fyll", id: "f1", q: "Jeg prøver ___ forstå teksten.", svar: ["å"], hint: "Står verbet etter i infinitiv?" },
  { type: "fyll", id: "f2", q: "Ada skriver tydelig ___ saklig.", svar: ["og"], hint: "Binder ordet sammen to like ting?" },
  { type: "fyll", id: "f3", q: "Det er viktig ___ si ifra.", svar: ["å"] }] },
{ tittel: "Da eller når?", blokker: [
  { type: "fyll", id: "f4", q: "___ jeg var utplassert i fjor, lærte jeg mye.", svar: ["da"], hint: "Skjedde det én gang i fortida?" },
  { type: "fyll", id: "f5", q: "Jeg leser tegningen hver gang ___ jeg starter en jobb.", svar: ["når"], hint: "Skjer det flere ganger?" }] },
{ tittel: "Komma", blokker: [
  { type: "kryss", id: "k5", q: "Hvor står kommaet riktig?", valg: ["Når jeg kommer på jobb, tar jeg på hjelmen.", "Når jeg kommer, på jobb tar jeg på hjelmen.", "Når jeg kommer på jobb tar jeg, på hjelmen."], riktig: [0], hvorfor: "Komma etter en leddsetning som står først." },
  { type: "kryss", id: "k6", q: "Hvor står kommaet riktig?", valg: ["Jeg ville øve men verkstedet var, stengt.", "Jeg ville øve, men verkstedet var stengt.", "Jeg ville øve men, verkstedet var stengt."], riktig: [1], hvorfor: "Komma foran «men»." },
  { type: "fyll", id: "f6", lang: true, noye: true, q: "Skriv setningen med riktig komma: Hvis det regner dekker vi til materialene.", svar: ["Hvis det regner, dekker vi til materialene."], hint: "Hvor slutter leddsetningen? Husk punktum til slutt." }] },
{ tittel: "Ett eller to ord?", blokker: [
  { type: "fyll", id: "f7", q: "Skriv riktig: lære plass", svar: ["læreplass"] },
  { type: "fyll", id: "f8", q: "Skriv riktig: leser innlegg", svar: ["leserinnlegg"] },
  { type: "fyll", id: "f9", q: "Skriv riktig: virke middel", svar: ["virkemiddel"] }] },
{ tittel: "Reparer avsnittet", blokker: [
  { type: "husk", tittel: "Avsnittet har flere feil", tekst: "«når jeg leste teksten så tenkte jeg at hun har rett fordi at det er vanskelig og få lære plass og kommunen må gjøre noe og de bygger mye»" },
  { type: "skriv", id: "t1", q: "Skriv avsnittet på nytt. Rett feilene, del opp i setninger og bruk bedre bindeord.", rader: 6 }] },
] };
