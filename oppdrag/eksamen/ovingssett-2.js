// Egne, enkle tegninger til den oppdiktede kampanjen
const rute = innhold => `<svg viewBox="0 0 240 180" aria-hidden="true"><rect width="240" height="180" fill="#bcd6cf"/>${innhold}</svg>`;
const hjul = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1f2d2a" stroke-width="6"/>`;
const sykkel = (x, y, r) => hjul(x, y, r) + hjul(x + r * 3, y, r) + `<path d="M${x} ${y}l${r} -${r * 1.4}h${r * 1.4}l${r * .6} ${r * 1.4}M${x + r} ${y - r * 1.4}l${r * .5} ${r * 1.4}l${r * .9} -${r * 1.4}M${x} ${y}h${r * 1.5}M${x + r * .7} ${y - r * 1.7}h${r * .7}M${x + r * 2.4} ${y - r * 1.4}l-${r * .15} -${r * .45}h${r * .5}" fill="none" stroke="#b3471d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const NOKKELEN = rute('<g transform="rotate(-35 120 90)" fill="#1f2d2a"><rect x="60" y="80" width="120" height="20" rx="8"/><circle cx="60" cy="90" r="30"/><circle cx="180" cy="90" r="22"/><rect x="20" y="80" width="38" height="20" fill="#bcd6cf"/><circle cx="180" cy="90" r="9" fill="#bcd6cf"/></g>');
const BARNET = rute(sykkel(60, 135, 28) + '<circle cx="103" cy="40" r="15" fill="#e8bd98"/><path d="M88 36a15 15 0 0 1 30 0z" fill="#b3471d"/><path d="M103 55l-6 34l18 14l-4 22M101 62l33 24" fill="none" stroke="#1f2d2a" stroke-width="7" stroke-linecap="round"/>');
const SYKKELEN = rute(sykkel(55, 125, 34));

window.EKSAMEN = { id: "ovingssett2",
tittel: "Øvingssett 2: hele prøven",
intro: "Et nytt helt sett, bygd opp som eksamen. Svar på oppgave 1, velg 2a eller 2b, og velg 3a eller 3b.",
bilde: { fil: "bilder/kalender.svg", alt: "Tegning: en kalender med en dato ringet rundt og ordet frist under." },
mal: ["Å kunne løse alle tre oppgavetypene på egen hånd", "Å kunne velge oppgave og planlegge svaret før du skriver", "Å kunne forbedre teksten ut fra vurderingspunktene"],
deler: [
{ tittel: "Oppgave 1", blokker: [
  { type: "vedlegg", id: "v1", dikt: true, nynorsk: true, sjanger: "Dikt", tittel: "Etter skiftet", bilde: { fil: "bilder/lasteplan.svg", alt: "Tegning: to kaffekopper på lasteplanet til en bil." },
    avsnitt: [
    "du spør ikkje\nkorleis det går",
    "du set to koppar\npå lasteplanet\nog dyttar den eine\nmot meg",
    "dei andre ringjer\nsnakkar fort\nlovar mykje",
    "du blæs på kaffien\nog ventar",
    "stø som hjørnesteinen\ni ein tørrmur\ner du",
    "fell du ut\nrasar noko\ni meg"],
    ord: [["korleis", "hvordan"], ["set", "setter"], ["blæs", "blåser"], ["stø", "stødig"], ["tørrmur", "steinmur bygd uten mørtel"], ["rasar", "raser"]] },
  { type: "oppgave", tittel: "Oppgave 1", tekst: ["Til sammen bør svarene være på 150–300 ord.", "a) Forklar motivet i diktet.", "b) Hva kan være temaet i diktet? Begrunn med eksempler.", "c) Gjør rede for to språklige virkemidler i diktet, og reflekter over virkningen de har. Begrunn med eksempler."],
    vurdering: ["hvordan du begrunner svarene og bruker fagbegreper", "om du bruker eksempler fra diktet", "om du svarer klart og med fullstendige setninger"] },
  { type: "skriv", id: "a1", q: "1a) Motivet", rader: 4, ord: "omtrent 50–100 ord" },
  { type: "skriv", id: "a2", q: "1b) Temaet", rader: 5, ord: "omtrent 50–100 ord" },
  { type: "skriv", id: "a3", q: "1c) To virkemidler og virkningen av dem", rader: 6, ord: "omtrent 50–100 ord" }] },
{ tittel: "Oppgave 2", blokker: [
  { type: "husk", tittel: "Velg én", tekst: "Svar på enten 2a eller 2b. Skriv omtrent 600 ord." },
  { type: "vedlegg", id: "v2", sjanger: "Vedlegg til 2a: nyhetsartikkel", tittel: "– Jeg sier «jeg» på jobb og «æ» hjemme", bilde: { fil: "bilder/dialekt.svg", alt: "Tegning: en byggekran med to snakkebobler, en med ordet jeg og en med ordet æ." },
    avsnitt: [
    "Da Sondre flyttet sørover for å få læreplass, tok det bare noen uker før han begynte å snakke annerledes på byggeplassen.",
    "– Jeg ble lei av å gjenta meg selv. Når kranføreren ikke forstår deg på radioen, kan det bli farlig, sier lærlingen.",
    "Hjemme slår han over til dialekten igjen. Han mener at han ikke har mistet noe, men fått en ekstra måte å snakke på.",
    "Basen på laget, Randi Moen, er skeptisk.",
    "– Jeg har sett folk pakke bort dialekten fordi de er redde for å skille seg ut. Etter noen år finner de den ikke igjen, sier hun.",
    "Hun mener at arbeidskameratene bør øve seg på å forstå, i stedet for at den nye skal slipe bort alt sitt eget.",
    "– Vi lærer navnet på hver ny maskin. Da klarer vi noen nye ord fra nord også.",
    "– Det er lett å si for den som snakker som de fleste her, svarer Sondre.",
    "På ett punkt møtes de to: Valget må være ens eget.",
    "– Så lenge det er jeg som bestemmer, er det greit, sier Sondre."],
    kilde: "Øvingstekst generert av AI for Fellesfag. Personer og hendelser er oppdiktet." },
  { type: "oppgave", tittel: "Oppgave 2a", tekst: ["Gjør rede for uenigheten om språkendring i artikkelen. Reflekter over fordeler og ulemper ved å legge om dialekten. Bruk eksempler fra artikkelen og eventuelt andre kilder."],
    vurdering: ["hvordan du gjør rede for de ulike synene", "hvordan du reflekterer over både fordeler og ulemper", "relevante eksempler og fagbegreper", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "plakater", id: "v3", tittel: "Vedlegg til 2b: «Reparer først» – kampanje for Dalsøy Sykkelverksted", logo: "Dalsøy Sykkel", plakater: [
    { stor: "Redd den", hvem: "Amina, sykkelmekaniker", tekst: "Et nytt gir koster mindre enn en ny sykkel. Jeg viser deg regnestykket.", svg: NOKKELEN, alt: "En stor, mørk fastnøkkel ligger på skrå mot lys grønn bakgrunn." },
    { stor: "Hun arver", tekst: "Storebror lærte å sykle på den. Nå er det hennes tur.", svg: BARNET, alt: "Et barn med rød hjelm sitter på en sykkel." },
    { stor: "Reparer først", tekst: "Fast pris på service. Ni av ti sykler kan hentes dagen etter.", svg: SYKKELEN, alt: "En rød sykkel sett fra siden, uten mennesker." }],
    kilde: "Øvingstekst og tegninger generert av AI for Fellesfag. Bedriften og personene er oppdiktet." },
  { type: "oppgave", tittel: "Oppgave 2b", tekst: ["Hva tror du Dalsøy Sykkelverksted ønsker å oppnå med kampanjen? Gjør rede for bruken av de retoriske appellformene. Reflekter over hvordan de kan påvirke mottakerne. Begrunn med eksempler fra kampanjen."],
    vurdering: ["hvordan du gjør rede for formålet", "hvordan du gjør rede for appellformene", "hvordan du reflekterer over virkningen", "eksempler og fagbegreper", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "a4", q: "Svar på 2a eller 2b (skriv hvilken du velger øverst)", rader: 24, ord: "omtrent 600 ord", bilde: true }] },
{ tittel: "Oppgave 3", blokker: [
  { type: "husk", tittel: "Velg én", tekst: "Svar på enten 3a eller 3b. Skriv omtrent 400 ord. Ikke skriv navn på personer eller bedrifter." },
  { type: "oppgave", tittel: "Oppgave 3a", tekst: ["Hva gjør en læretid god? Skriv en tekst der du reflekterer over hva lærlingen og bedriften hver for seg kan bidra med. Bruk erfaringer fra praksis eller annen jobb."],
    vurdering: ["hvordan du gjør rede for bidraget fra både lærlingen og bedriften", "hvordan du knytter refleksjonene til erfaring", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "oppgave", tittel: "Oppgave 3b", tekst: ["En skole anbefaler at kantina slutter å selge energidrikk. Skriv en tekst der du reflekterer over fordeler og ulemper ved anbefalingen. Bruk egne erfaringer. (Anbefalingen er oppdiktet til øvingen.)"],
    vurdering: ["hvordan du reflekterer over fordeler og ulemper", "hvordan du knytter refleksjonene til egne erfaringer", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "a5", q: "Svar på 3a eller 3b (skriv hvilken du velger øverst)", rader: 18, ord: "omtrent 400 ord", bilde: true }] },
{ tittel: "Før du leverer", blokker: [
  { type: "sjekk", id: "c1", punkter: ["Jeg har svart på 1a, 1b og 1c", "Jeg har valgt bare én oppgave i del 2 og én i del 3", "Jeg har gjort alt verbene i oppgavene ber om", "Sitatene har « » rundt seg", "Jeg har avsnitt, innledning og avslutning", "Jeg har sammenlignet teksten med vurderingspunktene", "Jeg har lest gjennom rettskriving og tegnsetting"] },
  { type: "skriv", id: "a6", q: "Hva gikk best, og hva vil du øve på før eksamen?", rader: 3 }] },
] };
