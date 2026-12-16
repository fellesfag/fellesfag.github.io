// HER LEGGER DU INN FAG, TEMA OG RESSURSER. Du trenger ikke endre andre filer.
//
// Ny ressurs: lim inn en slik linje mellom [ ] etter "ressurser" i riktig tema:
//   { type: "Oppdrag", tittel: "Navn", tekst: "Kort forklaring", lenke: "oppdrag/filnavn.html" },
// type kan være f.eks. "Les", "Se", "Lytt", "Oppdrag" eller "Lenke".
// lenke kan være en fil i dette nettstedet eller en adresse som begynner med https://
// Vil du samle ressursene under overskrifter, gir du hver linje et felt gruppe: "Navn på gruppen".
// Har temaet "undertema", legger du ressursen i "ressurser" under riktig undertema.
// Husk komma etter hver } og anførselstegn rundt teksten.
// "id" brukes i nettadressen: bare små bokstaver a–z og bindestrek.

const FAG = [
  { id: "norsk", navn: "Norsk", farge: "#8a3b12",
    tekst: "Muntlig og skriftlig kommunikasjon, tekster og språk.",
    tema: [
      { id: "muntlig", navn: "Muntlig kommunikasjon", tekst: "Samtale, presentasjon og kundemøte.", ressurser: [] },
      { id: "skriving", navn: "Skriving i yrket", tekst: "Fagtekster, rapporter og dokumentasjon.", ressurser: [
        { type: "Oppdrag", tittel: "Testoppdrag", tekst: "Skriv om et oppdrag, og ta opp lyd eller film.", lenke: "oppdrag/testoppdrag.html" },
      ] },
      { id: "retorikk", navn: "Sakprosa og retorikk", tekst: "Argumentasjon, reklame og påvirkning.", ressurser: [] },
      { id: "litteratur", navn: "Skjønnlitteratur", tekst: "Noveller, lyrikk, drama, romaner og film.", ressurser: [], undertema: [
        { id: "noveller", navn: "Noveller", tekst: "Korte fortellinger.", ressurser: [], kjennetegn: {
        tittel: "Fem kjennetegn på en novelle",
        merk: "En novelle trenger ikke å ha alle kjennetegnene.",
        punkter: [
          // [kjennetegn, forklaring, novelle, eksempel]
          ["Få personer, kort tid og få steder", "Vi møter bare noen få personer, og handlingen er samlet om ett sted eller ett tidsrom.",
            "«Karens jul» av Amalie Skram (1885)", "Vi møter mest Karen, spedbarnet hennes og en politikonstabel. Handlingen er knyttet til et lite skur på en kai i Kristiania rundt juletider."],
          ["Går rett på handlingen", "Novellen hopper inn i en situasjon uten lang innledning. Det kalles «in medias res».",
            "«Hundene i Tessaloniki» av Kjell Askildsen (1996)", "Fortellingen begynner en vanlig morgen i hagen til et ektepar. Vi får ikke en presentasjon av dem, men må selv oppdage spenningen mellom dem."],
          ["Vendepunkt", "Noe skjer som forandrer situasjonen eller en person.",
            "«Faderen» av Bjørnstjerne Bjørnson (1859)", "Like før bryllupet til sønnen er far og sønn ute i båt. Sønnen faller i vannet og drukner. Etterpå forandrer faren seg, og han gir bort penger til de fattige."],
          ["Frampek og symboler", "Frampek er hint om hva som skal skje. Et symbol er noe konkret som står for noe mer.",
            "«Karen» av Alexander Kielland (1882)", "En rev ligger på lur etter en hare ved en dyp torvgrav. Det som ser ut som en vei, ender ved kanten. Dette varsler at det går galt for Karen."],
          ["Åpen slutt", "Leseren får ikke alle svarene og må tolke selv.",
            "«Hundene i Tessaloniki» av Kjell Askildsen", "Dagen etter en vond episode spør kona om de har blitt uvenner. Mannen forklarer seg, men vi får ikke vite hva hun egentlig mener, eller hvordan det går med dem."],
        ] } },
        { id: "lyrikk", navn: "Lyrikk", tekst: "Dikt og sangtekster.", ressurser: [], kjennetegn: {
        tittel: "Fem kjennetegn på lyrikk",
        merk: "Et dikt trenger ikke å ha alle kjennetegnene. Mange dikt har for eksempel ikke rim.",
        punkter: [
          // [kjennetegn, forklaring, verk, eksempel, sitat (kan utelates)]
          ["Verselinjer og strofer", "Et dikt er delt inn i linjer. Flere linjer som hører sammen, kalles en strofe.",
            "«Nordmannen» av Ivar Aasen (1863)", "Dette er fire verselinjer fra begynnelsen av diktet. Diktet er skrevet på nynorsk (landsmål).",
            "Millom bakkar og berg ut med havet\nheve nordmannen fenget sin heim,\nder han sjølv heve tufterna gravet\nog sett sjølv sine hus uppå deim."],
          ["Rim og rytme", "Ord som klinger likt, og en fast takt, gir diktet en melodi.",
            "«Terje Vigen» av Henrik Ibsen (1862)", "«En» rimer på «mén», og «ø» rimer på «sjø». Les høyt og hør rytmen.",
            "Der bodde en underlig gråsprængt en\npå den yderste nøgne ø; –\nhan gjorde visst intet menneske mén\nhverken på land eller sjø;"],
          ["Gjentakelse", "Ord eller setninger gjentas for å understreke noe. Når flere linjer begynner likt, kalles det anafor.",
            "«Jeg ser» av Sigbjørn Obstfelder (1893)", "Tre linjer begynner med «jeg ser». Vi opplever verden gjennom øynene til den som snakker i diktet.",
            "Jeg ser på den hvide himmel,\njeg ser på de gråblå skyer,\njeg ser på den blodige sol."],
          ["Språklige bilder", "Dikt bruker bilder som metaforer, sammenligninger og besjeling. Besjeling er å gi ting, dyr eller planter menneskelige egenskaper.",
            "«Til min Gyldenlak» av Henrik Wergeland (1845)", "«Togange» betyr to ganger. Den dødssyke dikteren snakker til en blomst og gir den en munn. Det er besjeling.",
            "Togange jeg kysser din søde Mund."],
          ["Få ord, mye mening", "Språket er konsentrert. Leseren må tolke og lese mellom linjene.",
            "«Det er den draumen» av Olav H. Hauge (1966)", "Et kort dikt med enkle ord om håpet om at noe vidunderlig skal skje, og at det stengte skal åpne seg. Hva vi drømmer om, må hver leser tenke ut selv."],
        ] } },
        { id: "drama", navn: "Drama", tekst: "Skuespill og scenetekster.", ressurser: [] },
        { id: "romaner", navn: "Romaner", tekst: "Lange fortellinger.", ressurser: [
          { type: "Megaoppdrag", tittel: "Tollak til Ingeborg", tekst: "Seks stasjoner om romanen av Tore Renberg: karakteristikk, språk, forteller og tema. Elevene lager et eget produkt til slutt.", lenke: "oppdrag/tollak-til-ingeborg/index.html" },
        ], kjennetegn: {
        tittel: "Fem kjennetegn på en roman",
        merk: "En roman trenger ikke å ha alle kjennetegnene.",
        punkter: [
          // [kjennetegn, forklaring, verk, eksempel]
          ["Lang fortelling", "En roman er vanligvis mye lengre enn en novelle. Forfatteren har god plass til å utvikle historien.",
            "«Kristin Lavransdatter» av Sigrid Undset (1920–1922)", "Historien er så lang at den er delt i tre bøker: «Kransen», «Husfrue» og «Korset». Vi følger Kristin fra hun er barn til hun dør."],
          ["Personer som utvikler seg", "Vi blir godt kjent med hovedpersonene, og de forandrer seg ofte underveis.",
            "«Tante Ulrikkes vei» av Zeshan Shakar (2017)", "Mo og Jamal vokser opp på Stovner i Oslo på 2000-tallet. Vi følger dem over flere år og ser at livene deres går i ulike retninger."],
          ["Flere personer og handlingstråder", "Romanen har ofte mange personer og sidehandlinger ved siden av hovedhandlingen.",
            "«Garman & Worse» av Alexander Kielland (1880)", "Vi møter både den rike kjøpmannsfamilien og vanlige arbeidsfolk i en kystby. Historiene deres veves sammen."],
          ["Grundige miljøskildringer", "Tid og sted blir ofte grundig beskrevet, og miljøet påvirker personene.",
            "«De usynlige» av Roy Jacobsen (2013)", "Ingrid vokser opp på en liten øy på Helgelandskysten på begynnelsen av 1900-tallet. Været, havet og arbeidet preger livet til familien."],
          ["Fortelleren styrer hva vi får vite", "En roman har en forteller. Synsvinkelen bestemmer hvem sine tanker og opplevelser vi får del i.",
            "«Sult» av Knut Hamsun (1890)", "En jeg-forteller sulter og prøver å leve av å skrive i Kristiania. Vi opplever alt gjennom ham og kommer tett på tankene hans."],
        ] } },
        { id: "film", navn: "Film", tekst: "Spillefilm og kortfilm.", ressurser: [] },
      ] },
      { id: "kulturmoter", navn: "Kulturmøter", tekst: "Tilhørighet, språk og møter mellom kulturer.", innledning: {
        tittel: "Hvorfor leser vi om kulturmøter?",
        bilde: "bilder/kulturmoter.svg",
        bildetekst: "To personer møtes på en bro over en åpen bok. Den ene sier «Hei!», og den andre sier «Salam!».",
        avsnitt: [
          "Et kulturmøte skjer når mennesker med ulik bakgrunn møtes. De kan ha ulike språk, vaner, verdier eller måter å leve på.",
          "Når vi leser om slike møter, får vi se verden gjennom øynene til en annen. Vi kan bli kjent med hva en person tenker og føler, og hvorfor han eller hun handler slik. Det gjør det lettere å sette seg inn i andres situasjon.",
          "Tekstene viser også at misforståelser lett kan oppstå. Noe som er helt vanlig for deg, kan virke fremmed for andre. Samtidig oppdager vi ofte at vi har mye til felles, som ønsket om å høre til, bli respektert og ha det bra.",
          "Å lese om kulturmøter kan også få oss til å tenke over vår egen kultur og våre egne fordommer. Vi trenger ikke å være enige om alt, men det er lettere å vise respekt når vi forstår mer.",
          "Dette er nyttig i klasserommet, på byggeplassen og ellers i livet, der du møter mange forskjellige mennesker.",
        ] }, ressurser: [
        { type: "Læringssti", tittel: "Hvem er «vi»?", tekst: "Seks stasjoner om identitet, innenforskap, utenforskap og fornorskingspolitikken. Norsk Vg2.", lenke: "oppdrag/hvem-er-vi.html" },
        { type: "Læringssti", tittel: "Innenfor eller utenfor?", tekst: "Åtte stasjoner om romanen «Da vi var yngre» av Oliver Lovrenski. Norsk Vg2.", lenke: "oppdrag/innenfor-eller-utenfor.html" },
      ] },
      { id: "spraak", navn: "Språk og språkmangfold", tekst: "Dialekter, nynorsk, bokmål og samiske språk.", ressurser: [
        { type: "Oppdrag", tittel: "Typisk norsk – læringssti", tekst: "Fem stasjoner om hva som gjør norsk til norsk. Norsk Vg2.", lenke: "oppdrag/typisk-norsk.html" },
        { type: "Megaoppdrag", tittel: "Språkmuseet 2127 – språk i endring", tekst: "Elevene er kuratorer på et språkmuseum i år 2127. Seks rom om språk i endring, språkmøter og mangfold, og et eget utstillingsrom til slutt. Ca. 6 uker.", lenke: "oppdrag/sprakmuseet-2127/index.html" },
      ] },
      { id: "robust-til-eksamen", navn: "Robust til eksamen", tekst: "Treningen er laget ut fra tidligere gitte eksamensoppgaver til skriftlig eksamen. De nye tekstene du øver på, er generert av kunstig intelligens (AI).", ressurser: [
        { gruppe: "Start her", type: "Øving", tittel: "Knekk oppgaveteksten", tekst: "De tre oppgavetypene, instruksjonsverbene og fargekoding.", lenke: "oppdrag/eksamen/knekk-oppgaven.html", miniatyr: "bilder/oppgaveark.svg" },
        { gruppe: "Oppgavetype 1: kort tekst, 150–300 ord", type: "Øving", tittel: "Les og svar", tekst: "Dikt, reklame og romanutdrag. Vær sensor og bygg PEF-svar.", lenke: "oppdrag/eksamen/les-og-svar.html", miniatyr: "bilder/lupe-tekst.svg" },
        { gruppe: "Oppgavetype 1: kort tekst, 150–300 ord", type: "Øving", tittel: "Motiv, tema og virkemidler", tekst: "Et dikt på nynorsk. Skill motiv fra tema og forklar virkningen av virkemidler.", lenke: "oppdrag/eksamen/motiv-og-tema.html", miniatyr: "bilder/oye-tanke.svg" },
        { gruppe: "Oppgavetype 1: kort tekst, 150–300 ord", type: "Øving", tittel: "Sangtekst og stemning", tekst: "Jeg-person, virkemidler og stemning. Knytt et tema til en verselinje.", lenke: "oppdrag/eksamen/sangtekst.html", miniatyr: "bilder/hodetelefoner.svg" },
        { gruppe: "Oppgavetype 2: tekst med vedlegg, ca. 600 ord", type: "Oppgave", tittel: "Hovedsyn og appellformer", tekst: "Avslør etos, patos og logos i et leserinnlegg på nynorsk.", lenke: "oppdrag/eksamen/paavirkning.html", miniatyr: "bilder/megafon.svg" },
        { gruppe: "Oppgavetype 2: tekst med vedlegg, ca. 600 ord", type: "Oppgave", tittel: "Tolk et kulturmøte", tekst: "En fortelling om språk og skole, koblet til fornorskingspolitikken.", lenke: "oppdrag/eksamen/kulturmote.html", miniatyr: "bilder/to-bobler.svg" },
        { gruppe: "Oppgavetype 2: tekst med vedlegg, ca. 600 ord", type: "Oppgave", tittel: "Reklamekampanje", tekst: "Bilde, farger og ord. Finn formålet og appellformene.", lenke: "oppdrag/eksamen/reklamekampanje.html", miniatyr: "bilder/reklametavle.svg" },
        { gruppe: "Oppgavetype 2: tekst med vedlegg, ca. 600 ord", type: "Oppgave", tittel: "Engelsk i norsk", tekst: "En språkdebatt på arbeidsplassen. Gjør rede for synene og vei fordeler mot ulemper.", lenke: "oppdrag/eksamen/spraakendringer.html", miniatyr: "bilder/frist-deadline.svg" },
        { gruppe: "Oppgavetype 2: tekst med vedlegg, ca. 600 ord", type: "Oppgave", tittel: "Hvor troverdig er kilden?", tekst: "Reklameinnlegg, fagartikkel og testside. Vurder og begrunn.", lenke: "oppdrag/eksamen/kildekritikk.html", miniatyr: "bilder/kildesjekk.svg" },
        { gruppe: "Oppgavetype 2: tekst med vedlegg, ca. 600 ord", type: "Oppgave", tittel: "Personer, miljø og generasjoner", tekst: "En novelle på nynorsk om et møte ved et gjerde.", lenke: "oppdrag/eksamen/novelle.html", miniatyr: "bilder/aapen-bok.svg" },
        { gruppe: "Oppgavetype 3: uten vedlegg, ca. 400 ord", type: "Oppgave", tittel: "Mene og forklare", tekst: "Overbevis rektor, og skriv om fagtekstene i yrket ditt.", lenke: "oppdrag/eksamen/skriv-selv.html", miniatyr: "bilder/epost.svg" },
        { gruppe: "Oppgavetype 3: uten vedlegg, ca. 400 ord", type: "Oppgave", tittel: "Reflekter ut fra erfaringer", tekst: "God fagarbeider, og fordeler og ulemper ved en anbefaling.", lenke: "oppdrag/eksamen/reflekter.html", miniatyr: "bilder/tenke.svg" },
        { gruppe: "Oppgavetype 3: uten vedlegg, ca. 400 ord", type: "Oppgave", tittel: "Fagbegreper i yrket", tekst: "Fagord for tømrer og anlegg, muntlig og skriftlig.", lenke: "oppdrag/eksamen/fagbegreper.html", miniatyr: "bilder/verktoy.svg" },
        { gruppe: "Oppgavetype 3: uten vedlegg, ca. 400 ord", type: "Oppgave", tittel: "Møtereferat", tekst: "Sjangerkrav, saksliste og saklig språk.", lenke: "oppdrag/eksamen/referat.html", miniatyr: "bilder/mote.svg" },
        { gruppe: "Språk og sjekk", type: "Øving", tittel: "Språkverkstedet", tekst: "Sitater, kilder, bindeord, og/å, da/når, komma og orddeling.", lenke: "oppdrag/eksamen/spraakverkstedet.html", miniatyr: "bilder/blyant-nokkel.svg" },
        { gruppe: "Språk og sjekk", type: "Øving", tittel: "Sjekk teksten før du leverer", tekst: "Avsnitt, variert språk, rettskriving og sjekklister til hver oppgavetype.", lenke: "oppdrag/eksamen/sjekk-teksten.html", miniatyr: "bilder/sjekkliste.svg" },
        { gruppe: "Øvingssett: hele prøven", type: "Prøve", tittel: "Øvingssett 1: hele prøven", tekst: "Nye tekster og oppgaver, bygd opp som skriftlig eksamen.", lenke: "oppdrag/eksamen/ovingssett.html", miniatyr: "bilder/kalender.svg" },
        { gruppe: "Øvingssett: hele prøven", type: "Prøve", tittel: "Øvingssett 2: hele prøven", tekst: "Dikt, artikkel om dialekt, reklamekampanje og to oppgaver uten vedlegg.", lenke: "oppdrag/eksamen/ovingssett-2.html", miniatyr: "bilder/kalender.svg" },
        { gruppe: "Øvingssett: hele prøven", type: "Prøve", tittel: "Øvingssett 3: hele prøven", tekst: "Sangtekst, kildekritikk eller novelle, fagbegreper eller referat.", lenke: "oppdrag/eksamen/ovingssett-3.html", miniatyr: "bilder/kalender.svg" },
      ] },
    ] },
  { id: "samfunnskunnskap", navn: "Samfunnskunnskap", farge: "#1f4e8c",
    tekst: "Mennesker, samfunn, demokrati og økonomi.",
    tema: [
      { id: "identitet", navn: "Identitet og fellesskap", tekst: "Hvem er du, og hvor hører du til?", ressurser: [
        { type: "Læringssti", tittel: "Ny på byggeplassen", tekst: "Fire stasjoner om normer, roller og fellesskap.", lenke: "oppdrag/samfunnskunnskap/ny-pa-byggeplassen.html", miniatyr: "bilder/s1-ny-laerling.svg" },
      ] },
      { id: "demokrati", navn: "Demokrati og medborgerskap", tekst: "Politikk, rettigheter og deltakelse.", ressurser: [
        { type: "Læringssti", tittel: "En sak i kommunen vår", tekst: "Fire stasjoner om styringsnivåer, partier og påvirkning.", lenke: "oppdrag/samfunnskunnskap/sak-i-kommunen.html", miniatyr: "bilder/s2-utbygging.svg" },
        { type: "Læringssti", tittel: "Demokrati og diktatur", tekst: "Åtte stasjoner om makt, tyranner, menneskerettigheter og folkestyre, med podkast til slutt.", lenke: "oppdrag/demokrati/laeringssti.html" },
        { type: "Øving", tittel: "Puggekort: demokrati og diktatur", tekst: "Øv på begrepene med puggekort og quiz.", lenke: "oppdrag/demokrati/puggekort.html" },
      ] },
      { id: "arbeidsliv", navn: "Arbeidsliv og økonomi", tekst: "Rettigheter på jobb, privatøkonomi og skatt.", ressurser: [
        { type: "Læringssti", tittel: "Lønnsslippen og det seriøse arbeidslivet", tekst: "Fire stasjoner om lønn, budsjett, tariffavtale og svart arbeid.", lenke: "oppdrag/samfunnskunnskap/lonnsslippen.html", miniatyr: "bilder/s3-lonnsslipp.svg" },
        { type: "Læringssti", tittel: "Sosial likhet og ulikhet", tekst: "Ni stasjoner om fattigdom, likestilling, sosial arv og befolkning.", lenke: "oppdrag/sosial-ulikhet.html" },
      ] },
      { id: "globalt", navn: "Verden og bærekraft", tekst: "Globale utfordringer og samarbeid.", ressurser: [
        { type: "Læringssti", tittel: "Rettigheter på byggeplasser i verden", tekst: "Fire stasjoner om menneskerettigheter og arbeiderne i Qatar.", lenke: "oppdrag/samfunnskunnskap/rettigheter-pa-byggeplassen.html", miniatyr: "bilder/s4-stadion.svg" },
      ] },
    ] },
  { id: "norskopplaering", navn: "Norskopplæring", farge: "#8c1d4a",
    tekst: "Norsk som andrespråk, med ord og situasjoner fra yrket.",
    tema: [
      { id: "kort-botid", navn: "Robust til eksamen: kort botid", tekst: "For elever som følger læreplanen i norsk for språklige minoriteter med kort botid i Norge. Treningen er laget ut fra tidligere gitte eksamensoppgaver til skriftlig eksamen. De nye tekstene du øver på, og tegningene, er laget med kunstig intelligens (AI).", ressurser: [
        { gruppe: "Start her", type: "Øving", tittel: "Slik er prøven", tekst: "De tre oppgavene, oppgaveordene og en plan for hvordan du skriver.", lenke: "oppdrag/kort-botid/slik-er-proven.html", miniatyr: "bilder/oppgaveark.svg" },
        { gruppe: "Start her", type: "Øving", tittel: "Ord og uttrykk du trenger", tekst: "Faste uttrykk fra arbeidslivet, oppgaveordene og bindeord.", lenke: "oppdrag/kort-botid/ord-og-uttrykk.html", miniatyr: "bilder/blyant-nokkel.svg" },
        { gruppe: "Oppgave 1: tre spørsmål til et tekstutdrag", type: "Øving", tittel: "Les og svar", tekst: "Et utdrag om å være tolk i familien. Svar med hele setninger.", lenke: "oppdrag/kort-botid/les-og-svar.html", miniatyr: "bilder/lupe-tekst.svg" },
        { gruppe: "Oppgave 2: 150–200 ord med vedlegg", type: "Øving", tittel: "Artikkel og mening", tekst: "Les en artikkel om å være lærling, velg punkter og begrunn valget.", lenke: "oppdrag/kort-botid/artikkel-og-mening.html", miniatyr: "bilder/avis.svg" },
        { gruppe: "Oppgave 2: 150–200 ord med vedlegg", type: "Øving", tittel: "Når du ikke forstår", tekst: "En sammensatt tekst med snakkebobler, og uttrykk du kan bruke når du ikke forstår.", lenke: "oppdrag/kort-botid/nar-du-ikke-forstar.html", miniatyr: "bilder/samtale.svg" },
        { gruppe: "Oppgave 3: 200–250 ord uten vedlegg", type: "Øving", tittel: "Skriv til noen", tekst: "E-post til rektor med argumenter, tilpasset mottaker.", lenke: "oppdrag/kort-botid/skriv-til-noen.html", miniatyr: "bilder/epost.svg" },
        { gruppe: "Oppgave 3: 200–250 ord uten vedlegg", type: "Øving", tittel: "Skriv om jobben", tekst: "Reflekter over hvordan du kan være en god kollega.", lenke: "oppdrag/kort-botid/skriv-om-jobben.html", miniatyr: "bilder/mote.svg" },
        { gruppe: "Øvingssett: hele prøven", type: "Prøve", tittel: "Øvingssett: hele prøven", tekst: "Oppgave 1, 2a eller 2b, og 3a eller 3b, med egne vedlegg.", lenke: "oppdrag/kort-botid/ovingssett.html", miniatyr: "bilder/kalender.svg" },
      ] },
      { id: "bygg-og-anlegg", navn: "Bygg og anlegg", tekst: "Fagord, sikkerhet og kommunikasjon på byggeplassen.", ressurser: [] },
      { id: "elektro", navn: "Elektro", tekst: "Fagord, sikkerhet og kommunikasjon i elektrofaget.", ressurser: [] },
      { id: "grammatikkoving", navn: "Grammatikkøving", tekst: "Øv på ordklasser, bøying og setninger.", ressurser: [
        { type: "Øving", tittel: "Verb", tekst: "Presens, preteritum, modalverb og imperativ. Nivå 1–3, med oversettelse.", lenke: "oppdrag/grammatikk/verb.html" },
        { type: "Øving", tittel: "Substantiver", tekst: "En, ei og et, bøying og sammensatte ord. Nivå 1–3, med oversettelse.", lenke: "oppdrag/grammatikk/substantiver.html" },
        { type: "Øving", tittel: "Lag setninger", tekst: "Ordstilling, spørsmål og bindeord. Nivå 1–3, med oversettelse.", lenke: "oppdrag/grammatikk/lag-setninger.html" },
        { type: "Øving", tittel: "Delta i en samtale", tekst: "Spørre om hjelp, si din mening og bli enige. Nivå 1–3, med oversettelse.", lenke: "oppdrag/grammatikk/delta-i-en-samtale.html" },
        { type: "Øving", tittel: "På jobb", tekst: "Språk på byggeplassen, med egen del om HMS. Nivå 1–3, med oversettelse.", lenke: "oppdrag/grammatikk/pa-jobb.html" },
      ] },
    ] },
];
