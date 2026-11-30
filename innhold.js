// HER LEGGER DU INN FAG, TEMA OG RESSURSER. Du trenger ikke endre andre filer.
//
// Ny ressurs: lim inn en slik linje mellom [ ] etter "ressurser" i riktig tema:
//   { type: "Oppdrag", tittel: "Navn", tekst: "Kort forklaring", lenke: "oppdrag/filnavn.html" },
// type kan være f.eks. "Les", "Se", "Lytt", "Oppdrag" eller "Lenke".
// lenke kan være en fil i dette nettstedet eller en adresse som begynner med https://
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
        { id: "lyrikk", navn: "Lyrikk", tekst: "Dikt og sangtekster.", ressurser: [] },
        { id: "drama", navn: "Drama", tekst: "Skuespill og scenetekster.", ressurser: [] },
        { id: "romaner", navn: "Romaner", tekst: "Lange fortellinger.", ressurser: [] },
        { id: "film", navn: "Film", tekst: "Spillefilm og kortfilm.", ressurser: [] },
      ] },
      { id: "kulturmoter", navn: "Kulturmøter", tekst: "Tilhørighet, språk og møter mellom kulturer.", ressurser: [
        { type: "Læringssti", tittel: "Innenfor eller utenfor?", tekst: "Åtte stasjoner om romanen «Da vi var yngre» av Oliver Lovrenski. Norsk Vg2.", lenke: "oppdrag/innenfor-eller-utenfor.html" },
      ] },
      { id: "spraak", navn: "Språk og språkmangfold", tekst: "Dialekter, nynorsk, bokmål og samiske språk.", ressurser: [
        { type: "Oppdrag", tittel: "Typisk norsk – læringssti", tekst: "Fem stasjoner om hva som gjør norsk til norsk. Norsk Vg2.", lenke: "oppdrag/typisk-norsk.html" },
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
  { id: "norskopplaering", navn: "Norskopplæring", farge: "#8c1d4a",
    tekst: "Norsk som andrespråk, med ord og situasjoner fra yrket.",
    tema: [
      { id: "bygg-og-anlegg", navn: "Bygg og anlegg", tekst: "Fagord, sikkerhet og kommunikasjon på byggeplassen.", ressurser: [] },
      { id: "elektro", navn: "Elektro", tekst: "Fagord, sikkerhet og kommunikasjon i elektrofaget.", ressurser: [] },
    ] },
];
