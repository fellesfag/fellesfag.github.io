window.EKSAMEN = { id: "referat",
tittel: "Oppgavetype 3: Møtereferat",
intro: "Et referat forteller kort og saklig hva et møte handlet om, og hva som ble bestemt. Øv på sjangeren før du skriver et helt referat.",
bilde: { fil: "bilder/mote.svg", alt: "Tegning: tre personer rundt et bord med papir, blyant og kaffekopper." },
mal: ["Å kunne sette opp et referat med de faste opplysningene", "Å kunne skrive saklig, uten egne meninger", "Å kunne gjengi hva som ble sagt og bestemt i hver sak"],
deler: [
{ tittel: "Sjangerkravene", blokker: [
  { type: "husk", tittel: "Dette har et referat", punkter: [
    "Øverst: tittel, dato, sted, tidspunkt, hvem som var til stede, og hvem som skrev referatet.",
    "Sakene i samme rekkefølge og med samme nummer som i sakslista.",
    "Kort og saklig språk. Dine egne meninger hører ikke hjemme her.",
    "Vedtak og avtaler: Hva skal gjøres, hvem gjør det, og når?",
    "Skriv roller, for eksempel «bas» og «lærling», ikke navn på virkelige personer."] },
  { type: "sorter", id: "s1", q: "Hører setningen hjemme i et referat?", kategorier: ["Ja", "Nei"], saker: [
    ["Verneombudet informerte om nye rutiner for hørselvern.", 0],
    ["Møtet var superkjedelig.", 1],
    ["Det ble vedtatt at avvik skal meldes samme dag.", 0],
    ["Jeg synes daglig leder snakket altfor lenge.", 1],
    ["Til stede: daglig leder, bas og to lærlinger.", 0]] },
  { type: "kryss", id: "k1", q: "Hvilken setning har referatstil?", valg: ["Så sa basen at vi bare må skjerpe oss, altså.", "Basen understreket at alle skal rydde arbeidsplassen før arbeidsdagen er slutt.", "Rydding er jo kjempeviktig, synes dere ikke?"], riktig: [1], hvorfor: "Saklig, kort og uten egne meninger." },
  { type: "sorter", id: "s2", q: "Hvor i referatet hører dette hjemme?", kategorier: ["Øverst", "Under en sak", "Til slutt"], saker: [
    ["Dato, sted og tidspunkt", 0],
    ["Hva som ble sagt og bestemt om verktøyet", 1],
    ["Tidspunkt for neste møte og navn på rollen til referenten", 2]] }] },
{ tittel: "Møtet du skal skrive fra", blokker: [
  { type: "vedlegg", id: "v1", sjanger: "Møteinnkalling", tittel: "Oppstartsmøte på ny byggeplass", bilde: { fil: "bilder/kalender.svg", alt: "Tegning: en kalender med en dato ringet rundt." },
    avsnitt: [
    "Dato: mandag 11. januar. Sted: brakke 2. Klokka: 07.00.",
    "1. Basen ønsker velkommen",
    "2. Framdriften den første uka",
    "3. Orden og rydding",
    "4. Verneombudet går gjennom sikker jobb-analyse",
    "5. Eventuelt"] },
  { type: "skriv", id: "t1", q: "Skriv stikkord til hver sak: Hva ble sagt? Hva ble bestemt?", rader: 7 },
  { type: "skriv", id: "t2", q: "Skriv sak 3, «Orden og rydding», i referatstil.", rader: 4, startere: ["Basen orienterte om", "En lærling spurte", "Det ble avtalt at"] }] },
{ tittel: "Skriv referatet", blokker: [
  { type: "oppgave", tittel: "Oppgave", tekst: ["Skriv et utfyllende referat fra oppstartsmøtet. Ta utgangspunkt i sakslista, og bruk egne erfaringer fra skole og praksis til å fylle ut sakene.", "Skriv omtrent 400 ord."],
    vurdering: ["om du skriver om alle sakene og bruker egne erfaringer", "om du følger sjangerkravene til et referat", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "t3", q: "Referatet ditt", rader: 24, ord: "omtrent 400 ord", bilde: true, startere: ["Referat fra oppstartsmøte", "Dato:", "Sted:", "Til stede:", "Referent:", "Sak 1", "Det ble orientert om", "Det ble vedtatt at"] },
  { type: "sjekk", id: "c1", punkter: ["Dato, sted, tidspunkt, deltakere og referent står øverst", "Alle fem sakene er med, i riktig rekkefølge", "Jeg har skrevet saklig, uten egne meninger", "Det går fram hva som er bestemt, og hvem som skal gjøre det", "Jeg har brukt erfaringer fra skole og praksis", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
