// PUGGEKORT OG QUIZ. Nytt kort: legg til en linje [gruppe, begrep, forklaring].
const KORT = [
  ["Makt", "Makt", "Å kunne bestemme over eller påvirke andre, også når de ikke vil."],
  ["Makt", "Demokrati", "Folkestyre. Folket velger hvem som skal bestemme, og kan bytte dem ut."],
  ["Makt", "Diktatur", "Én person eller en liten gruppe har nesten all makt, og folket kan ikke bytte dem ut fredelig."],
  ["Makt", "Tyrann", "En hersker som bruker makta brutalt og uten å spørre folket."],
  ["Makt", "Kupp", "Noen tar makta plutselig og ulovlig, ofte med hjelp fra militæret."],
  ["Makt", "Militærmakt", "Makt som bygger på soldater og våpen."],
  ["Makt", "Propaganda", "Ensidig informasjon som skal styre hva folk mener og føler."],
  ["Makt", "Sensur", "Myndighetene stopper eller endrer det folk får lese, se eller si."],
  ["Makt", "Persondyrking", "Lederen blir framstilt som en helt som aldri tar feil, med bilder, statuer og hyllest."],
  ["Folk og rettigheter", "Menneskerettigheter", "Rettigheter alle mennesker har, bare fordi de er mennesker."],
  ["Folk og rettigheter", "Ytringsfrihet", "Retten til å si, skrive og dele det du mener, innenfor loven."],
  ["Folk og rettigheter", "Opposisjon", "De som er uenige med dem som styrer, og vil ha en annen politikk."],
  ["Folk og rettigheter", "Korrupsjon", "Å misbruke makt eller stilling for å skaffe seg selv eller andre fordeler, for eksempel med bestikkelser."],
  ["Folk og rettigheter", "Medborger", "En person som hører til i samfunnet, med rettigheter, plikter og mulighet til å delta."],
  ["Folk og rettigheter", "Frie valg", "Valg der flere kan stille, alle stemmeberettigede kan stemme hemmelig, og stemmene telles ærlig."],
  ["Folk og rettigheter", "Rettsstat", "Et land der alle må følge loven, også de som styrer."],
  ["Folk og rettigheter", "Maktfordeling", "Makta er delt mellom dem som lager lover, dem som styrer og dem som dømmer."],
  ["Økonomi og samfunn", "Naturressurs", "Noe fra naturen som vi kan bruke, for eksempel olje, skog, fisk og mineraler."],
  ["Økonomi og samfunn", "Eksport", "Varer og tjenester som selges til andre land."],
  ["Økonomi og samfunn", "Infrastruktur", "Det som må være på plass for at samfunnet skal virke, som veier, strøm, vann og nett."],
];
(() => {
const $ = id => document.getElementById(id);
const lag = (tag, attr = {}, ...barn) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v); e.append(...barn); return e; };
const NOKKEL = "fellesfag-puggekort-demokrati";
let kan = new Set();
try { kan = new Set(JSON.parse(localStorage.getItem(NOKKEL)) || []); } catch (e) {}
const lagre = () => { try { localStorage.setItem(NOKKEL, JSON.stringify([...kan])); } catch (e) {} };
const bland = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const utvalg = () => KORT.filter(k => !$("gruppe").value || k[0] === $("gruppe").value);
[...new Set(KORT.map(k => k[0]))].forEach(g => $("gruppe").append(lag("option", {}, g)));

// Puggekort
let bunke = [], snudd = false;
function nyBunke() { bunke = bland(utvalg().filter(k => !kan.has(k[1]))); snudd = false; tegn(); }
function tegn() {
  const alle = utvalg(), igjen = bunke.length;
  $("teller").textContent = `Du kan ${alle.filter(k => kan.has(k[1])).length} av ${alle.length} kort.`;
  $("kort").hidden = $("kan").hidden = $("ov").hidden = !igjen;
  $("ferdig").hidden = !!igjen;
  if (!igjen) return;
  const [, ord, forklaring] = bunke[0], omvendt = $("retning").value === "forklaring";
  const [for_, bak] = omvendt ? [forklaring, ord] : [ord, forklaring];
  $("kort").replaceChildren(lag("small", {}, snudd ? "Svar" : "Trykk for å snu"), lag("span", {}, snudd ? bak : for_));
  $("kort").classList.toggle("bak", snudd);
}
$("kort").onclick = () => { snudd = !snudd; tegn(); };
$("kan").onclick = () => { kan.add(bunke.shift()[1]); lagre(); snudd = false; tegn(); };
$("ov").onclick = () => { bunke.push(bunke.shift()); snudd = false; tegn(); };
$("pa-nytt").onclick = () => { utvalg().forEach(k => kan.delete(k[1])); lagre(); nyBunke(); };
$("retning").onchange = () => { snudd = false; tegn(); };

// Quiz: forklaringen vises, velg riktig begrep
let sp = [], nr = 0, poeng = 0;
function nyQuiz() { sp = bland(utvalg()); nr = 0; poeng = 0; sporsmal(); }
function sporsmal() {
  const q = $("quiz");
  if (nr >= sp.length) {
    const igjen = lag("button", { type: "button" }, "Ta quizen på nytt"); igjen.onclick = nyQuiz;
    q.replaceChildren(lag("p", { role: "status" }, `Ferdig! Du fikk ${poeng} av ${sp.length} riktige.`), igjen); return;
  }
  const riktig = sp[nr], valg = bland([riktig, ...bland(KORT.filter(k => k !== riktig)).slice(0, 3)]);
  const status = lag("p", { role: "status" }), neste = lag("button", { type: "button", hidden: "" }, "Neste");
  neste.onclick = () => { nr++; sporsmal(); };
  const knapper = valg.map(v => {
    const b = lag("button", { type: "button", class: "lys svar" }, v[1]);
    b.onclick = () => {
      knapper.forEach((k, i) => { k.disabled = true; if (valg[i] === riktig) k.classList.add("ja"); });
      if (v === riktig) { poeng++; status.textContent = "✓ Riktig!"; } else { b.classList.add("nei"); status.textContent = `✗ Riktig svar er «${riktig[1]}».`; }
      neste.hidden = false; neste.focus();
    };
    return b;
  });
  q.replaceChildren(lag("p", {}, `Spørsmål ${nr + 1} av ${sp.length}`), lag("p", { class: "tekst" }, riktig[2]), ...knapper, status, neste);
}

// Kort til utskrift
$("utskrift").append(...KORT.map(([, ord, forklaring]) => lag("div", {}, lag("strong", {}, ord), lag("p", {}, forklaring))));
$("skriv").onclick = () => print();
$("gruppe").onchange = () => { nyBunke(); nyQuiz(); };
document.querySelectorAll("[data-fane]").forEach(b => b.onclick = () => {
  document.querySelectorAll("[data-fane]").forEach(x => x.setAttribute("aria-pressed", x === b));
  $("fane-kort").hidden = b.dataset.fane !== "kort";
  $("fane-quiz").hidden = b.dataset.fane !== "quiz";
});
nyBunke(); nyQuiz();
})();
