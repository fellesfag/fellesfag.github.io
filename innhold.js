// HER LEGGER DU INN FAG, TEMA OG RESSURSER. Du trenger ikke endre andre filer.
//
// Ny ressurs: lim inn en slik linje mellom [ ] etter "ressurser" i riktig tema:
//   { type: "Oppdrag", tittel: "Navn", tekst: "Kort forklaring", lenke: "oppdrag/filnavn.html" },
// type kan være f.eks. "Les", "Se", "Lytt", "Oppdrag" eller "Lenke".
// lenke kan være en fil i dette nettstedet eller en adresse som begynner med https://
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
      { id: "litteratur", navn: "Skjønnlitteratur", tekst: "Noveller, dikt, drama og film.", ressurser: [] },
      { id: "spraak", navn: "Språk og språkmangfold", tekst: "Dialekter, nynorsk, bokmål og samiske språk.", ressurser: [
        { type: "Oppdrag", tittel: "Typisk norsk – læringssti", tekst: "Fem stasjoner om hva som gjør norsk til norsk. Norsk Vg2.", lenke: "https://claude.ai/artifact/TgjUbonVDKHXMqYfpJ2w5k" },
      ] },
    ] },
  { id: "samfunnskunnskap", navn: "Samfunnskunnskap", farge: "#1f4e8c",
    tekst: "Mennesker, samfunn, demokrati og økonomi.",
    tema: [
      { id: "identitet", navn: "Identitet og fellesskap", tekst: "Hvem er du, og hvor hører du til?", ressurser: [] },
      { id: "demokrati", navn: "Demokrati og medborgerskap", tekst: "Politikk, rettigheter og deltakelse.", ressurser: [] },
      { id: "arbeidsliv", navn: "Arbeidsliv og økonomi", tekst: "Rettigheter på jobb, privatøkonomi og skatt.", ressurser: [
        { type: "Læringssti", tittel: "Sosial likhet og ulikhet", tekst: "Ni stasjoner om fattigdom, likestilling, sosial arv og befolkning.", lenke: "oppdrag/sosial-ulikhet.html" },
      ] },
      { id: "globalt", navn: "Verden og bærekraft", tekst: "Globale utfordringer og samarbeid.", ressurser: [] },
    ] },
  { id: "engelsk", navn: "Engelsk", farge: "#6b2a6e",
    tekst: "English for work, study and everyday life.",
    tema: [
      { id: "working-life", navn: "Working life", tekst: "Vocabulary and communication at work.", ressurser: [] },
      { id: "speaking", navn: "Speaking and listening", tekst: "Conversations and presentations.", ressurser: [] },
      { id: "writing", navn: "Reading and writing", tekst: "Understanding and writing texts.", ressurser: [] },
      { id: "culture", navn: "Culture and society", tekst: "The English-speaking world.", ressurser: [] },
    ] },
  { id: "geografi", navn: "Geografi", farge: "#2f6130",
    tekst: "Natur, mennesker og ressurser.",
    tema: [
      { id: "landskap", navn: "Landskap og naturprosesser", tekst: "Hvordan landskapet blir formet.", ressurser: [
        { type: "Oppdrag", tittel: "Tema 3: Indre og ytre krefter", tekst: "Videooppgave: Velg et landskap.", lenke: "https://tema3-geo.netlify.app/" },
      ] },
      { id: "klima", navn: "Vær og klima", tekst: "Klimasystemet og klimaendringer.", ressurser: [] },
      { id: "befolkning", navn: "Befolkning og flytting", tekst: "Hvor folk bor, og hvorfor de flytter.", ressurser: [] },
      { id: "ressurser", navn: "Ressurser og bærekraft", tekst: "Arealbruk, næringer og naturressurser.", ressurser: [] },
    ] },
  { id: "kroppsoving", navn: "Kroppsøving", farge: "#0f5c63",
    tekst: "Bevegelse, trening, friluftsliv og helse.",
    tema: [
      { id: "aktivitet", navn: "Bevegelsesaktiviteter", tekst: "Lek, idrett, dans og samarbeid.", ressurser: [] },
      { id: "trening", navn: "Trening og helse", tekst: "Planlegging av egen trening.", ressurser: [] },
      { id: "friluftsliv", navn: "Friluftsliv", tekst: "Ferdsel og opphold i naturen.", ressurser: [] },
      { id: "ergonomi", navn: "Arbeidsstillinger og belastning", tekst: "Ta vare på kroppen i yrket.", ressurser: [] },
    ] },
  { id: "norskopplaering", navn: "Norskopplæring", farge: "#8c1d4a",
    tekst: "Norsk som andrespråk, med ord og situasjoner fra yrket.",
    tema: [
      { id: "bygg-og-anlegg", navn: "Bygg og anlegg", tekst: "Fagord, sikkerhet og kommunikasjon på byggeplassen.", ressurser: [] },
      { id: "elektro", navn: "Elektro", tekst: "Fagord, sikkerhet og kommunikasjon i elektrofaget.", ressurser: [] },
    ] },
];
