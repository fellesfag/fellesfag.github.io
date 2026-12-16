// KOMPETANSEMÅL FOR HVERT FAG
// Den første teksten i hver linje er ordrett fra læreplanen (bokmål, data.udir.no, november 2026).
// Den andre er en forklaring for elevene ("Jeg kan …"), og den tredje er et eksempel.
// Lim inn nye linjer på samme måte: [ "læreplanen", "Jeg kan …", "Eksempel" ],

const KOMPETANSEMAL = {
  norsk: [{
    plan: "Læreplan i norsk (NOR01-08)", trinn: "Etter Vg2 yrkesfag",
    lenke: "https://www.udir.no/lk20/nor01-08/kompetansemaal-og-vurdering/kv1111",
    mal: [
      ["lese, analysere og tolke nyere skjønnlitteratur på bokmål og nynorsk og i oversettelse fra samiske og andre språk", "Jeg kan lese noveller, dikt og romaner fra vår tid og forklare hva de handler om og hva de betyr.", "Lese en novelle på nynorsk og forklare hva hovedpersonen strever med."],
      ["reflektere over hvordan tekster framstiller møter mellom ulike kulturer", "Jeg kan snakke om hvordan bøker, filmer og andre tekster viser møter mellom mennesker fra ulike kulturer.", "Diskutere om en film gir et rettferdig bilde av en familie som har flyttet til Norge."],
      ["gjøre rede for og reflektere over bruken av retoriske appellformer og språklige virkemidler i sakprosatekster", "Jeg kan forklare hvordan en tekst prøver å overbevise meg, med fakta, følelser eller troverdighet.", "Forklare hvordan en reklame for arbeidsklær bruker både følelser og fakta."],
      ["lytte til andre, bygge opp saklig argumentasjon og bruke retoriske appellformer i diskusjoner", "Jeg kan lytte til andre og bruke gode argumenter når vi diskuterer.", "Delta i en debatt om mobilbruk på arbeidsplassen og svare på det de andre sier."],
      ["bruke ulike kilder på en kritisk, selvstendig og etterrettelig måte", "Jeg kan vurdere om en kilde er til å stole på, og vise hvor jeg har hentet informasjonen.", "Sjekke hvem som står bak en nettside, og lage en kildeliste."],
      ["kommunisere klart og forståelig muntlig og skriftlig i yrkesrelevante sjangre", "Jeg kan skrive og snakke tydelig i de tekstene jeg trenger i yrket.", "Skrive en e-post til en kunde, en avviksmelding eller en jobbsøknad."],
      ["bruke relevant fagspråk til å presentere, gjøre rede for og dokumentere faglige emner og arbeidsprosesser fra eget utdanningsprogram", "Jeg kan bruke fagord når jeg forklarer og dokumenterer arbeidet mitt.", "Lage en arbeidsbeskrivelse med bilder som viser hvordan du gjorde en jobb i verkstedet."],
      ["orientere seg i faglitteratur fra eget yrkesfaglig område for å finne, kombinere og vurdere relevant informasjon", "Jeg kan finne og bruke riktig informasjon i fagbøker, anvisninger og regelverk fra yrket mitt.", "Finne svaret på et spørsmål i en monteringsanvisning eller et datablad."],
      ["kombinere virkemidler og uttrykksformer kreativt i egen tekstskaping", "Jeg kan lage egne tekster der jeg bruker skrift, bilde, lyd eller film sammen.", "Lage en kort film eller podkast om yrket ditt."],
      ["vurdere og bearbeide egne tekster ut fra tilbakemeldinger og faglige kriterier", "Jeg kan gjøre tekstene mine bedre etter tilbakemelding.", "Skrive om innledningen etter at læreren har gitt deg råd."],
      ["skrive tekster med god struktur og tekstbinding og mestre tegnsetting og rettskriving på hovedmål", "Jeg kan skrive tekster med god rekkefølge, gode overganger og riktig rettskriving.", "Bruke avsnitt og ord som «derfor» og «i tillegg», og sjekke komma og stavemåte."],
      ["sammenligne særtrekk ved norsk med andre språk og vise hvordan språklige møter kan skape språkendringer", "Jeg kan sammenligne norsk med andre språk og forklare hvordan språk endrer seg når folk møtes.", "Finne engelske ord som brukes i yrket ditt, og forklare hvorfor de har kommet inn i norsk."],
      ["gjøre rede for utbredelsen av de samiske språkene i Norge, fornorskingspolitikken og de språklige rettighetene samer har som urfolk", "Jeg kan fortelle hvor samiske språk brukes, hva fornorskingen var, og hvilke språkrettigheter samene har.", "Forklare hvorfor mange samer ikke lærte samisk av foreldrene sine."],
    ],
  }],

  samfunnskunnskap: [{
    plan: "Læreplan i samfunnskunnskap (SAK01-01)", trinn: "Vg1 og Vg2",
    lenke: "https://www.udir.no/lk20/sak01-01/kompetansemaal-og-vurdering/kv48",
    mal: [
      ["utforske og presentere dagsaktuelle temaer eller debatter ved å bruke samfunnsfaglige metoder, kilder og digitale ressurser, og argumentere for egne og andres meninger og verdier", "Jeg kan undersøke en aktuell sak, presentere den og argumentere for ulike meninger.", "Lage en presentasjon om strømprisene, med argumenter fra flere sider."],
      ["utforske hvordan interesser og ideologisk ståsted påvirker våre argumenter og valg av kilder, og reflektere over hvordan det gir seg utslag i forskjellige meninger", "Jeg kan forklare hvordan interesser og politiske meninger påvirker hvilke argumenter og kilder folk bruker.", "Sammenligne hva en fagforening og en arbeidsgiverorganisasjon sier om samme sak."],
      ["gjøre rede for sosialisering og drøfte hvordan identiteten og selvfølelsen til ungdom blir påvirket gjennom sosialisering", "Jeg kan forklare hvordan familie, venner, skole og sosiale medier former hvem vi er.", "Diskutere hvordan sosiale medier påvirker selvfølelsen til unge."],
      ["drøfte hvordan personlig økonomi, kommersiell påvirkning og forbruk påvirker enkeltpersoner, grupper og samfunnet", "Jeg kan forklare hvordan økonomi, reklame og forbruk påvirker oss.", "Lage et budsjett for den første lønna, og se hvordan reklame frister deg."],
      ["reflektere over utfordringer i sammenheng med grensesetting og drøfte ulike verdier, normer og lover som gjelder kjønn, seksualitet og kropp", "Jeg kan snakke om grenser, samtykke og lover som gjelder kjønn, seksualitet og kropp.", "Diskutere hvilke kommentarer som er greie og ikke greie på en arbeidsplass."],
      ["reflektere over egne digitale spor, utforske hvem som har tilgang til sporene, og drøfte hvordan data og personopplysninger kan brukes eller misbrukes", "Jeg kan forklare hvilke digitale spor jeg etterlater, og hvem som kan bruke dem.", "Sjekke hvilke opplysninger en app samler inn om deg."],
      ["innhente informasjon om forskjellige former for sosial ulikhet i Norge og drøfte sammenhengen mellom ulikhet og utenforskap", "Jeg kan finne fakta om sosial ulikhet i Norge og forklare hvorfor noen havner utenfor.", "Bruke tall fra SSB om lavinntekt i en diskusjon."],
      ["reflektere over likheter og ulikheter i kulturuttrykk, identitet og levesett innenfor og mellom majoritet og minoritet i Norge og Sápmi/Sábme/Sáepmie", "Jeg kan sammenligne kultur, identitet og levesett hos flertallet og hos minoriteter i Norge, også samene.", "Sammenligne hvordan ulike grupper i Norge feirer høytider."],
      ["utforske og beskrive hvordan organiseringen av samfunnet og arbeidslivet i Norge har endret seg, og drøfte hvordan den nordiske samfunnsmodellen møter utfordringer enkeltpersoner og samfunnet står overfor", "Jeg kan forklare hvordan samfunnet og arbeidslivet i Norge har endret seg, og hvilke utfordringer den nordiske modellen møter.", "Forklare hvorfor flere eldre og færre i arbeid er en utfordring for velferden."],
      ["utforske og drøfte hvordan næringsgrunnlag, innovasjon og teknologi former og påvirker arbeidsliv og lokalsamfunn i Norge", "Jeg kan forklare hvordan næringer, nye ideer og teknologi endrer jobber og lokalsamfunn.", "Undersøke hvordan nye maskiner eller digitale verktøy endrer jobben i yrket ditt."],
      ["reflektere over hva det innebærer å være medborger, og sammenligne hvordan politiske systemer er organisert i forskjellige land og områder", "Jeg kan forklare hva det betyr å være medborger, og sammenligne politiske systemer i ulike land.", "Sammenligne valg i Norge med valg i et land uten frie valg."],
      ["vurdere hvordan utøvelse av makt påvirker enkeltpersoner og samfunn", "Jeg kan vurdere hvordan makt påvirker enkeltmennesker og samfunnet.", "Diskutere hvem som har makt på en arbeidsplass, og hvordan den brukes."],
      ["gjøre rede for grunnlaget for menneskerettighetene og utforske og gi eksempler på brudd på menneskerettighetene nasjonalt eller globalt", "Jeg kan forklare hva menneskerettighetene bygger på, og gi eksempler på brudd.", "Undersøke arbeidsforholdene for bygningsarbeidere i et land der det er meldt om brudd."],
      ["vurdere årsaker til og tiltak som kan forebygge rasisme, diskriminering og hatefulle ytringer, og drøfte grensene for ytringsfriheten", "Jeg kan forklare hva som fører til rasisme og diskriminering, hva som kan hindre det, og hvor grensen for ytringsfrihet går.", "Diskutere hva du kan gjøre hvis en kollega får rasistiske kommentarer."],
      ["utforske en utfordring eller en konflikt på lokalt, nasjonalt eller globalt nivå og drøfte hvordan utfordringen eller konflikten påvirker forskjellige grupper", "Jeg kan undersøke en konflikt eller utfordring og forklare hvordan den rammer ulike grupper.", "Undersøke en lokal strid om en ny vei eller et vindkraftverk."],
      ["drøfte sammenhengen mellom økonomisk vekst, levestandard og livskvalitet i et globalt og bærekraftig perspektiv", "Jeg kan drøfte sammenhengen mellom økonomisk vekst, levestandard og livskvalitet, også for kloden.", "Diskutere om mer penger alltid gir et bedre liv."],
    ],
  }],

  norskopplaering: [{
    plan: "Læreplan i norsk for språklige minoriteter med kort botid i Norge (NOR09-05)", trinn: "Etter Vg2 yrkesfag",
    lenke: "https://www.udir.no/lk20/nor09-05/kompetansemaal-og-vurdering/kv912",
    mal: [
      ["lese nyere egnet norsk og oversatt skjønnlitteratur, samtale om innhold, tema og språklige virkemidler og vurdere tekstene ut fra egne erfaringer og referanserammer", "Jeg kan lese nyere skjønnlitteratur, snakke om innholdet og knytte det til mitt eget liv.", "Lese en kort novelle og fortelle om noe i den som minner om ditt eget liv."],
      ["reflektere over hvordan tekster framstiller møter mellom ulike kulturer", "Jeg kan snakke om hvordan tekster viser møter mellom ulike kulturer.", "Snakke om en film der noen flytter til et nytt land."],
      ["gjenkjenne retoriske appellformer i egnede tekster, og reflektere over hvordan språk kan uttrykke ulike holdninger", "Jeg kan kjenne igjen hvordan en tekst prøver å overbevise meg, og hvordan ord kan vise holdninger.", "Finne ordene i en reklame som skal gi deg gode følelser."],
      ["lytte til og vise åpenhet for andres argumentasjon, begrunne egne meninger og delta i diskusjoner", "Jeg kan lytte til andre, si hvorfor jeg mener noe, og være med i diskusjoner.", "Si «Jeg er enig, fordi …» eller «Jeg mener noe annet, fordi …»."],
      ["uttrykke seg med forståelig uttale, forstå vanlige idiomer og ha et stort nok ordforråd til å forstå hovedinnholdet i undervisningen", "Jeg kan snakke slik at andre forstår meg, og jeg forstår nok ord til å følge med i timene.", "Forklare en arbeidsoppgave muntlig, og forstå uttrykk som «å ta en pause» og «å stå på»."],
      ["sammenstille informasjon fra ulike tekster, markere sitater og vise til kilder i egne tekster", "Jeg kan bruke informasjon fra flere tekster, markere sitater og vise hvor jeg fant det.", "Skrive «Ifølge Arbeidstilsynet …» og sette sitater i anførselstegn."],
      ["kommunisere muntlig og skriftlig i yrkesrelevante sjangre", "Jeg kan snakke og skrive i de tekstene jeg trenger i yrket.", "Skrive en kort rapport, sende en melding til en kollega eller ringe en kunde."],
      ["bruke relevant fagspråk til å presentere, gjøre rede for og dokumentere faglige emner og arbeidsprosesser fra eget yrkesfaglig område", "Jeg kan bruke fagord når jeg forklarer og dokumenterer arbeidet mitt.", "Forklare med fagord hvordan du setter opp forskaling eller monterer en stikkontakt."],
      ["orientere seg i faglitteratur fra eget yrkesfaglig område for å finne, kombinere og vurdere relevant informasjon", "Jeg kan finne og bruke riktig informasjon i fagtekster fra yrket mitt.", "Finne svaret i en monteringsanvisning eller et sikkerhetsdatablad."],
      ["skrive enkle tekster i ulike sjangre tilpasset mottaker, formål og medium for hånd og på tastatur, og bearbeide egne tekster ut fra tilbakemeldinger og faglige kriterier", "Jeg kan skrive enkle tekster for hånd og på PC, og gjøre dem bedre etter tilbakemelding.", "Skrive en melding, en e-post og en kort søknad, og rette etter råd fra læreren."],
      ["kjenne til og bruke sentrale regler om rettskriving, formverk, setningsbygning og tekstbinding og variere ordvalg og setningsbygning i egen skriving", "Jeg kan bruke de viktigste reglene for rettskriving, bøying og setninger, og variere ordene mine.", "Bøye ord riktig (en vegg, veggen, vegger, veggene) og skrive «I dag jobber jeg», ikke «I dag jeg jobber»."],
      ["sammenligne noen særtrekk ved norsk språk med eget morsmål eller andre språk eleven kjenner", "Jeg kan sammenligne norsk med morsmålet mitt eller andre språk jeg kan.", "Forklare hvordan ordstillingen er annerledes på morsmålet ditt."],
      ["gjøre rede for språklig mangfold i Norge og samtale om hvordan språklige møter kan skape språkendringer", "Jeg kan fortelle om de mange språkene i Norge, og om hvordan språk endrer seg når folk møtes.", "Gi eksempler på ord fra andre språk som brukes i norsk."],
      ["gjøre rede for utbredelsen av de samiske språkene i Norge, fornorskingspolitikken og de språklige rettighetene samer har som urfolk", "Jeg kan fortelle hvor samiske språk brukes, hva fornorskingen var, og hvilke språkrettigheter samene har.", "Forklare hvorfor mange samer ikke lærte samisk av foreldrene sine."],
      ["bruke norskspråklige og flerspråklige digitale læringsressurser knyttet til ulike fag for å utvikle uttale, ordforråd og begrepsapparat", "Jeg kan bruke digitale ressurser på norsk og andre språk til å lære uttale, ord og fagbegreper.", "Bruke en ordbok med lyd, eller flerspråklige fagordlister."],
    ],
  }],
};

// KOMPETANSEMÅL ØVERST PÅ EN TEMASIDE. Nøkkelen er "fag-id/tema-id" fra innhold.js.
// "mal" er ordrett fra læreplanen, "jeg" er elevforklaringen, "eks" er praktiske eksempler.
const TEMAMAL = {
  "samfunnskunnskap/identitet": [
    { mal: "gjøre rede for sosialisering og drøfte hvordan identiteten og selvfølelsen til ungdom blir påvirket gjennom sosialisering",
      jeg: "Å kunne forklare hvordan normer og roller påvirker hvem vi er",
      eks: [["Ny på byggeplassen", "Forklare hvilke normer en ny lærling må lære."]] },
  ],
  "samfunnskunnskap/arbeidsliv": [
    { mal: "drøfte hvordan personlig økonomi, kommersiell påvirkning og forbruk påvirker enkeltpersoner, grupper og samfunnet",
      jeg: "Å kunne forklare hvordan økonomien min påvirker valgene mine",
      eks: [["Lønnsslippen", "Sette opp et budsjett for en lærling."]] },
    { mal: "innhente informasjon om forskjellige former for sosial ulikhet i Norge og drøfte sammenhengen mellom ulikhet og utenforskap",
      jeg: "Å kunne finne fakta om sosial ulikhet og forklare hvorfor noen havner utenfor",
      eks: [["Sosial likhet og ulikhet", "Bruke tall om lavinntekt i en diskusjon."]] },
  ],
  "samfunnskunnskap/globalt": [
    { mal: "gjøre rede for grunnlaget for menneskerettighetene og utforske og gi eksempler på brudd på menneskerettighetene nasjonalt eller globalt",
      jeg: "Å kunne forklare hva menneskerettighetene bygger på, og gi eksempler på brudd",
      eks: [["Rettigheter på byggeplasser", "Undersøke arbeidsforholdene før fotball-VM i Qatar."]] },
  ],
  "samfunnskunnskap/demokrati": [
    { mal: "vurdere hvordan utøvelse av makt påvirker enkeltpersoner og samfunn",
      jeg: "Å kunne vurdere hvordan bruk av makt påvirker enkeltmennesker og samfunnet",
      eks: [["Tyrannen", "Forklare hvordan frykt og propaganda holdt en leder ved makta."]] },
    { mal: "gjøre rede for grunnlaget for menneskerettighetene og utforske og gi eksempler på brudd på menneskerettighetene nasjonalt eller globalt",
      jeg: "Å kunne forklare hva menneskerettighetene bygger på, og gi eksempler på brudd",
      eks: [["Folket", "Vise hvem som ble rammet, og hvilken rettighet som ble brutt."]] },
    { mal: "reflektere over hva det innebærer å være medborger, og sammenligne hvordan politiske systemer er organisert i forskjellige land og områder",
      jeg: "Å kunne sammenligne demokrati og diktatur, og forklare hva det betyr å være medborger",
      eks: [["Podkast", "Sammenligne tyranner og diskutere hva som beskytter demokratiet i Norge."]] },
  ],
  "norsk/robust-til-eksamen": [
    { mal: "bruke ulike kilder på en kritisk, selvstendig og etterrettelig måte",
      jeg: "Å kunne vurdere om en kilde er til å stole på, og vise hvor jeg har hentet informasjonen",
      eks: [
        ["Oppgavetype 2", "Sammenligne et reklameinnlegg og en fagartikkel og begrunne hvem som er mest troverdig."],
      ] },
    { mal: "bruke relevant fagspråk til å presentere, gjøre rede for og dokumentere faglige emner og arbeidsprosesser fra eget utdanningsprogram",
      jeg: "Å kunne bruke fagord når jeg forklarer og dokumenterer arbeid i yrket mitt",
      eks: [
        ["Oppgavetype 3", "Forklare hvorfor fagbegreper er viktige, eller skrive et møtereferat."],
      ] },
    { mal: "sammenligne særtrekk ved norsk med andre språk og vise hvordan språklige møter kan skape språkendringer",
      jeg: "Å kunne forklare hvordan norsk endrer seg når det møter andre språk",
      eks: [
        ["Oppgavetype 2", "Gjøre rede for en debatt om engelske ord i norsk."],
      ] },
    { mal: "lese, analysere og tolke nyere skjønnlitteratur på bokmål og nynorsk og i oversettelse fra samiske og andre språk",
      jeg: "Å kunne lese en ukjent tekst og forklare hva den handler om og hva den betyr",
      eks: [
        ["Oppgavetype 1", "Forklare hvordan hovedpersonen blir skildret, og vise det med et sitat."],
      ] },
    { mal: "gjøre rede for og reflektere over bruken av retoriske appellformer og språklige virkemidler i sakprosatekster",
      jeg: "Å kunne forklare hvordan en tekst prøver å påvirke leseren",
      eks: [
        ["Oppgavetype 2", "Finne etos, patos og logos i et leserinnlegg og forklare virkningen."],
      ] },
    { mal: "reflektere over hvordan tekster framstiller møter mellom ulike kulturer",
      jeg: "Å kunne tolke et møte mellom kulturer i en tekst og tenke videre om det",
      eks: [
        ["Oppgavetype 2", "Koble en fortelling om en skoledag til fornorskingspolitikken."],
      ] },
    { mal: "skrive tekster med god struktur og tekstbinding og mestre tegnsetting og rettskriving på hovedmål",
      jeg: "Å kunne skrive en ryddig tekst med avsnitt, sammenheng og riktig tegnsetting",
      eks: [
        ["Oppgavetype 3", "Skrive en e-post til rektor med innledning, argumenter og avslutning."],
      ] },
  ],
  "norsk/muntlig": [
    { mal: "lytte til andre, bygge opp saklig argumentasjon og bruke retoriske appellformer i diskusjoner",
      jeg: "Jeg kan lytte til andre, argumentere saklig og bruke etos, logos og patos når vi diskuterer.",
      eks: [
        ["Lytte", "Dere er uenige om hvem som skal rydde på arbeidsplassen. Gjenta først det den andre sa («Du mener altså at …?»), og svar så på det."],
        ["Argumentere", "Diskuter om mobilen bør ligge i brakka i arbeidstida. Si hva du mener, gi en grunn og vis med et eksempel."],
        ["Overbevise", "Få arbeidslederen til å kjøpe bedre hørselvern. Bruk fakta om støy (logos), egen erfaring (etos) og hva et hørselstap betyr i hverdagen (patos)."],
      ] },
    { mal: "kommunisere klart og forståelig muntlig og skriftlig i yrkesrelevante sjangre",
      jeg: "Jeg kan snakke tydelig og tilpasse språket til den jeg snakker med på jobb.",
      eks: [
        ["Kundemøte", "Kunden spør hvorfor jobben er forsinket. Forklar hva som har skjedd, hva du gjør nå, og når dere blir ferdige."],
        ["Telefon", "Du har fått feil varer. Ring leverandøren og si hvem du er, hva som er feil, og hva du trenger."],
        ["Sikkerhet", "Du ser en usikret grøft eller et stillas med feil. Si fra til arbeidslederen: hva er galt, hvor er det, og hva må gjøres?"],
      ] },
    { mal: "bruke relevant fagspråk til å presentere, gjøre rede for og dokumentere faglige emner og arbeidsprosesser fra eget utdanningsprogram",
      jeg: "Jeg kan bruke fagord når jeg presenterer og forklarer arbeidet mitt.",
      eks: [
        ["Presentasjon", "Vis bilder av en jobb du har gjort, og fortell om den i tre minutter. Bruk minst fem fagord, og forklar dem."],
        ["Opplæring", "Lær en medelev en arbeidsoperasjon, trinn for trinn: «Først …», «deretter …», «til slutt …»."],
        ["Dokumentasjon", "Film eller ta opp at du forklarer hva du gjorde, hvilket verktøy og materiale du brukte, og hvorfor."],
      ] },
  ],
  "norskopplaering/kort-botid": {
    plan: "Læreplan i norsk for språklige minoriteter med kort botid i Norge (NOR09-05)",
    trinn: "Etter Vg2 yrkesfag",
    lenke: "https://www.udir.no/lk20/nor09-05/kompetansemaal-og-vurdering/kv912",
    mal: [
      { mal: "lese nyere egnet norsk og oversatt skjønnlitteratur, samtale om innhold, tema og språklige virkemidler og vurdere tekstene ut fra egne erfaringer og referanserammer",
        jeg: "Å kunne lese et tekstutdrag, forklare hva det handler om og se det i lys av egne erfaringer",
        eks: [
          ["Oppgave 1", "Lese et utdrag om å være tolk i familien og svare på tre spørsmål med hele setninger."],
        ] },
      { mal: "reflektere over hvordan tekster framstiller møter mellom ulike kulturer",
        jeg: "Å kunne tenke videre om hvordan tekster viser møter mellom mennesker fra ulike kulturer",
        eks: [
          ["Oppgave 1", "Forklare hva et utdrag forteller om det å dele noe fra sin egen kultur."],
        ] },
      { mal: "uttrykke seg med forståelig uttale, forstå vanlige idiomer og ha et stort nok ordforråd til å forstå hovedinnholdet i undervisningen",
        jeg: "Å kunne forstå vanlige uttrykk på norsk og be om hjelp når jeg ikke forstår",
        eks: [
          ["Ord og uttrykk", "Forklare hva «å gi en hånd» og «på sparket» betyr."],
          ["Oppgave 2b", "Bruke setninger som «Kan du si det en gang til?» når noe er uklart."],
        ] },
      { mal: "sammenstille informasjon fra ulike tekster, markere sitater og vise til kilder i egne tekster",
        jeg: "Å kunne bruke det jeg har lest i min egen tekst, og vise hvor det kommer fra",
        eks: [
          ["Oppgave 2a", "Velge punkter fra en artikkel og vise til teksten når jeg begrunner valget."],
        ] },
      { mal: "skrive enkle tekster i ulike sjangre tilpasset mottaker, formål og medium for hånd og på tastatur, og bearbeide egne tekster ut fra tilbakemeldinger og faglige kriterier",
        jeg: "Å kunne skrive en tekst som passer til den som skal lese den, og gjøre teksten bedre etterpå",
        eks: [
          ["Oppgave 3a", "Skrive en e-post til rektor med argumenter og høflig språk."],
        ] },
      { mal: "kjenne til og bruke sentrale regler om rettskriving, formverk, setningsbygning og tekstbinding og variere ordvalg og setningsbygning i egen skriving",
        jeg: "Å kunne binde sammen setningene mine og sjekke rettskriving og tegnsetting",
        eks: [
          ["Ord og uttrykk", "Bytte ut «og så» med «deretter», «fordi» eller «men»."],
        ] },
      { mal: "bruke relevant fagspråk til å presentere, gjøre rede for og dokumentere faglige emner og arbeidsprosesser fra eget yrkesfaglig område",
        jeg: "Å kunne bruke fagord fra yrket mitt når jeg skriver",
        eks: [
          ["Oppgave 3b", "Skrive om arbeidsmiljø og samarbeid med ord som «kollega», «pålitelig» og «samarbeid»."],
        ] },
    ],
  },
};
