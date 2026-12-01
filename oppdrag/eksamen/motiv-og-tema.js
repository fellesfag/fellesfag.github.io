window.EKSAMEN = { id: "motivtema",
tittel: "Oppgavetype 1: Motiv, tema og virkemidler",
intro: "Hva skjer i diktet, hva handler det egentlig om, og hvordan virker språket? Øv på et nytt dikt på nynorsk.",
bilde: { fil: "bilder/oye-tanke.svg", alt: "Tegning: et øye med pil til en lyspære, merket motiv og tema." },
mal: ["Å kunne skille mellom motiv og tema i en tekst", "Å kunne forklare hvilken virkning et virkemiddel har", "Å kunne begrunne en tolkning med eksempler fra diktet"],
deler: [
{ tittel: "Motiv eller tema?", blokker: [
  { type: "kort", tittel: "Forskjellen", kort: [
    { ikon: "bilder/ikon/oye.svg", tittel: "Motiv", tekst: "Det konkrete du leser om: hvem, hva og hvor." },
    { ikon: "bilder/ikon/paere.svg", tittel: "Tema", tekst: "Det teksten egentlig handler om, sagt med få ord: savn, vennskap, å bli voksen." }],
    tekst: "Motivet finner du rett i teksten. Temaet må du tolke og begrunne." },
  { type: "sorter", id: "s1", q: "Er dette et motiv eller et tema?", kategorier: ["Motiv", "Tema"], saker: [
    ["To venner sitter på en brygge og fisker", 0, "Dette kan du se for deg."],
    ["Vennskap", 1],
    ["En jente rydder rommet til broren som har flyttet", 0],
    ["Savn", 1],
    ["En gutt står alene i et busskur en tidlig morgen", 0],
    ["Å våge å være seg selv", 1]] }] },
{ tittel: "Les diktet", blokker: [
  { type: "vedlegg", id: "v1", dikt: true, nynorsk: true, sjanger: "Dikt", tittel: "Tommestokken", bilde: { fil: "bilder/tommestokk.svg", alt: "Tegning: en gul tommestokk brettet ut i sikksakk." },
    avsnitt: [
    "tommestokken til morfar\nligg i lomma mi",
    "gul som gammalt smør\nstiv i det tredje leddet",
    "han målte to gonger\nsaga ein gong\nsa lite",
    "eg målte ein gong\nsaga feil\nsa mykje",
    "no brettar eg han ut\nledd for ledd",
    "han knirkar\nsom trappa heime\nnår nokon kjem",
    "mål to gonger\nseier han",
    "eg måler to gonger"],
    ord: [["tommestokk", "målestav som kan brettes sammen"], ["ledd", "en av delene i tommestokken"], ["gonger", "ganger"], ["no", "nå"], ["nokon", "noen"]] },
  { type: "kryss", id: "k1", q: "Hva er motivet i diktet?", valg: ["Et jeg bruker tommestokken til morfar og husker hvordan han arbeidet", "Kunnskap går i arv fra en generasjon til den neste", "Godt verktøy er viktig for en håndverker"], riktig: [0], hvorfor: "Dette er det konkrete du leser om. At kunnskap går i arv, er et forslag til tema." },
  { type: "kryss", id: "k2", q: "Hvilke av disse kan være tema i diktet?", valg: ["Kunnskap som går i arv", "Savn etter et menneske", "Prisen på trevirke", "En ferie ved sjøen"], riktig: [0, 1], hvorfor: "Et dikt kan tolkes på flere måter, så lenge du viser hvor i teksten du ser det." }] },
{ tittel: "Virkemidler og virkning", blokker: [
  { type: "sorter", id: "s2", q: "Hvilket virkemiddel er dette?", kategorier: ["Sammenligning", "Kontrast", "Gjentakelse", "Besjeling"], saker: [
    ["«gul som gammalt smør»", 0, "Ordet «som» viser sammenligningen."],
    ["«han knirkar / som trappa heime»", 0, "Lyden sammenlignes med noe kjent og trygt."],
    ["«sa lite» og «sa mykje»", 1, "To motsetninger settes opp mot hverandre."],
    ["«to gonger» kommer tre ganger", 2, "Det som gjentas, blir viktig."],
    ["«mål to gonger / seier han»", 3, "Leser du «han» som tommestokken, får en ting en menneskelig stemme. Du kan også høre morfar."]] },
  { type: "kryss", id: "k3", q: "Hvilken virkning har kontrasten mellom «sa lite» og «sa mykje»?", valg: ["Den viser avstanden mellom den erfarne og den nye, og hva jeget har å lære", "Den gjør at diktet rimer", "Den viser at morfar var sint"], riktig: [0], hvorfor: "Virkning handler om hva virkemidlet får leseren til å forstå eller føle." },
  { type: "pef", id: "p1", q: "Velg ett virkemiddel. Hvilken virkning har det?", eksempel: "Sitat fra diktet med « » rundt." }] },
{ tittel: "Vær sensor", blokker: [
  { type: "husk", tittel: "Spørsmålet er: Hva kan være temaet i diktet?", tekst: "Et godt svar har et forslag til tema, et eksempel fra diktet og en forklaring." },
  { type: "kryss", id: "k4", q: "Velg det beste svaret.", valg: [
    "Temaet er arv.",
    "Et mulig tema er at kunnskap går i arv. Jeget husker rådet «mål to gonger», og til slutt gjør jeget det selv: «eg måler to gonger». Morfars måte å arbeide på lever videre gjennom jeget.",
    "Diktet handler om en tommestokk som er gul og stiv. Den ligger i lomma og knirker. Jeg likte diktet fordi jeg også har en morfar."], riktig: [1], hvorfor: "Svaret foreslår et tema, siterer diktet og forklarer sammenhengen." }] },
{ tittel: "Din tur", blokker: [
  { type: "oppgave", tittel: "Svar på a, b og c", tekst: ["Til sammen bør svarene være på 150–300 ord.", "a) Forklar motivet i «Tommestokken».", "b) Hva kan være temaet? Begrunn med eksempler.", "c) Gjør rede for to språklige virkemidler, og reflekter over virkningen de har. Begrunn med eksempler."],
    vurdering: ["hvordan du begrunner svarene og bruker fagbegreper", "om du bruker eksempler fra diktet", "om du svarer klart og med fullstendige setninger"] },
  { type: "skriv", id: "t1", q: "a) Motivet", rader: 4, ord: "omtrent 50–100 ord", startere: ["Motivet i diktet er", "Vi møter et jeg som"] },
  { type: "skriv", id: "t2", q: "b) Temaet", rader: 5, ord: "omtrent 50–100 ord", startere: ["Et mulig tema er", "Det ser vi når det står «", "Dette viser at"] },
  { type: "skriv", id: "t3", q: "c) To virkemidler og virkningen av dem", rader: 6, ord: "omtrent 50–100 ord", startere: ["Et virkemiddel i diktet er", "Virkningen er at", "Et annet virkemiddel er"] },
  { type: "sjekk", id: "c1", q: "Sjekk svarene", punkter: ["Motivet mitt beskriver det konkrete i diktet", "Temaet er begrunnet med eksempler", "Jeg har to virkemidler og forklart virkningen av begge", "Sitatene har « » rundt seg", "Jeg har skrevet hele setninger", "Til sammen er svarene på 150–300 ord"] }] },
] };
