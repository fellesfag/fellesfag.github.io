window.EKSAMEN = { id: "kildekritikk",
tittel: "Oppgavetype 2: Hvor troverdig er kilden?",
intro: "Tre tekster om innleggssåler, med tre ulike avsendere. Hvem kan du stole på, og hvorfor?",
bilde: { fil: "bilder/kildesjekk.svg", alt: "Tegning: en mobilskjerm med et innlegg, og en lupe med spørsmålstegn." },
mal: ["Å kunne vurdere hvor troverdig en kilde er", "Å kunne sammenligne kilder og bruke eksempler fra dem", "Å kunne diskutere og begrunne vurderingene mine"],
deler: [
{ tittel: "TONE", blokker: [
  { type: "kort", tittel: "Fire spørsmål til hver kilde", kort: [
    { ikon: "bilder/ikon/hvem.svg", tittel: "Troverdighet", tekst: "Hvem står bak, og hva kan avsenderen om saken?" },
    { ikon: "bilder/ikon/vekt.svg", tittel: "Objektivitet", tekst: "Er avsenderen nøytral, eller vil noen tjene på at du tror det?" },
    { ikon: "bilder/ikon/lupe.svg", tittel: "Nøyaktighet", tekst: "Kan opplysningene kontrolleres? Står det hvor de kommer fra?" },
    { ikon: "bilder/ikon/blink.svg", tittel: "Egnethet", tekst: "Svarer teksten på det du lurer på, og er den oppdatert?" }] },
  { type: "sorter", id: "s1", q: "Hvilket kriterium handler spørsmålet om?", kategorier: ["Troverdighet", "Objektivitet", "Nøyaktighet", "Egnethet"], saker: [
    ["Hvem har skrevet teksten, og hva kan personen om saken?", 0],
    ["Tjener avsenderen penger på at du tror på innholdet?", 1],
    ["Kan påstandene kontrolleres, og er det oppgitt kilder?", 2],
    ["Svarer teksten på det du lurer på?", 3]] }] },
{ tittel: "Tre kilder", blokker: [
  { type: "vedlegg", id: "v1", sjanger: "Vedlegg 1: innlegg i sosiale medier", tittel: "@verkstedvilde", bilde: { fil: "bilder/innlegg.svg", alt: "Tegning: en mobilskjerm med et produktinnlegg, et hjerte og et prosenttegn." },
    avsnitt: [
    "reklame | Ti timer på betonggulv, og beina mine kjennes helt nye!",
    "Gelsprett-sålen er den beste jeg har prøvd. Jeg går aldri på jobb uten. Alle bør ha den.",
    "30 % rabatt med koden VILDE30. Lenke i profilen."],
    kilde: "Øvingstekst generert av AI for Fellesfag. Konto, person og produkt er oppdiktet." },
  { type: "vedlegg", id: "v2", sjanger: "Vedlegg 2: fagartikkel på nett", tittel: "Såler i vernesko: Dette bør du vite", bilde: { fil: "bilder/saale.svg", alt: "Tegning: en innleggssåle ved siden av en vernesko." },
    avsnitt: [
    "Av Hanne Vik, fysioterapeut. Kunnskapsbanken for arbeidshelse. Oppdatert i mars 2026.",
    "En innleggssåle kan gjøre skoen mer behagelig, men virkningen varierer fra person til person.",
    "Bruker du vernesko, bør du velge en såle som produsenten har godkjent sammen med skoen. En annen såle kan påvirke beskyttelsen. Spør derfor produsenten eller forhandleren.",
    "Har du smerter som ikke går over, bør du snakke med lege eller fysioterapeut.",
    "Artikkelen bygger på to oversiktsartikler som er oppført nederst på siden."],
    kilde: "Øvingstekst generert av AI for Fellesfag. Organisasjonen og personen er oppdiktet." },
  { type: "vedlegg", id: "v3", sjanger: "Vedlegg 3: testside på nett", tittel: "De 3 beste sålene for deg som står hele dagen", bilde: { fil: "bilder/toppliste.svg", alt: "Tegning: en seierspall med plassene 1, 2 og 3, og en stjerne over." },
    avsnitt: [
    "Vi i SåleTesten har prøvd massevis av såler. Her er vinnerne!",
    "1. Gelsprett Pro fjerner all trøtthet i beina. Studier viser at 9 av 10 får det bedre.",
    "2. SkyStep Komfort er et godt kjøp for de fleste.",
    "3. Basic Foam er billig og grei.",
    "Kjøp her. Vi kan få provisjon når du handler gjennom lenkene våre."],
    kilde: "Øvingstekst generert av AI for Fellesfag. Nettsiden, produktene og tallene er oppdiktet." }] },
{ tittel: "Vurder kildene", blokker: [
  { type: "sorter", id: "s2", q: "I hvilken kilde finner du dette?", kategorier: ["Innlegget", "Fagartikkelen", "Testsiden"], saker: [
    ["Merket som reklame og gir rabattkode", 0],
    ["Navngitt fagperson og dato for oppdatering", 1],
    ["Et tall uten at du får vite hvor det kommer fra", 2],
    ["Avsenderen kan få penger når du handler gjennom lenkene", 2],
    ["Råder deg til å spørre produsenten av skoen", 1]] },
  { type: "kryss", id: "k1", q: "Hvilket svar diskuterer troverdigheten?", valg: [
    "Fagartikkelen er bra, og testsiden er dårlig.",
    "Fagartikkelen oppgir navn, dato og kildegrunnlag, og det styrker troverdigheten. Samtidig bør jeg sjekke at kildene finnes og sier det artikkelen sier.",
    "Innlegget har en rabattkode."], riktig: [1], hvorfor: "Svaret har en vurdering, en begrunnelse og et forbehold." },
  { type: "pef", id: "p1", q: "Hvor troverdig er innlegget fra @verkstedvilde?", eksempel: "Noe konkret fra vedlegget." },
  { type: "skriv", id: "t1", q: "Hva er likt og ulikt mellom innlegget og testsiden?", rader: 4, startere: ["Begge kildene", "Forskjellen er at"] }] },
{ tittel: "Skriv svaret", blokker: [
  { type: "oppgave", tittel: "Oppgave", tekst: ["De tre vedleggene handler om innleggssåler. Skriv en tekst der du diskuterer hvor troverdige de tre kildene er, og begrunn vurderingene dine.", "Skriv omtrent 600 ord."],
    vurdering: ["om du viser at du kan vurdere troverdigheten til kilder", "relevante eksempler fra vedleggene", "fagbegreper og fagspråk", "avsnitt og klar struktur", "variert språk og sammenheng", "rettskriving og tegnsetting"] },
  { type: "skriv", id: "t2", q: "Disposisjon: innledning, ett avsnitt om hver kilde, sammenligning og avslutning", rader: 7 },
  { type: "skriv", id: "t3", q: "Skriv teksten din", rader: 24, ord: "omtrent 600 ord", bilde: true, startere: ["De tre kildene handler om", "Avsenderen er", "Dette styrker troverdigheten fordi", "Det som svekker troverdigheten, er", "Sammenlignet med", "Alt i alt vurderer jeg"] },
  { type: "sjekk", id: "c1", punkter: ["Jeg har vurdert alle tre kildene", "Jeg har brukt fagbegreper som avsender, formål og objektivitet", "Hver vurdering er begrunnet med noe fra vedlegget", "Jeg har sammenlignet kildene", "Teksten har innledning, avsnitt og avslutning", "Jeg har lest gjennom rettskriving og tegnsetting"] }] },
] };
