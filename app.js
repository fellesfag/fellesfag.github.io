const main = document.getElementById("innhold");
const meny = document.getElementById("meny");

// Lager et HTML-element
function el(tag, attr = {}, ...barn) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
  e.append(...barn);
  return e;
}
const antall = (n, en, flere) => `${n} ${n === 1 ? en : flere}`;

function kort(href, farge, tittel, tekst, info) {
  return el("li", {}, el("a", { class: "kort", href, style: `--farge:${farge}` },
    el("h2", {}, tittel), el("p", {}, tekst), el("span", { class: "info" }, info)));
}
function banner(farge, tittel, tekst, sti = []) {
  const ramme = el("div", { class: "ramme" });
  if (sti.length) ramme.append(el("nav", { class: "sti", "aria-label": "Du er her" },
    ...sti.flatMap(([navn, href]) => [el("a", { href }, navn), " / "]), el("span", {}, tittel)));
  ramme.append(el("h1", {}, tittel), el("p", {}, tekst));
  return el("div", { class: "banner", style: `--farge:${farge}` }, ramme);
}

function vis() {
  const [fagId, temaId, ekstra] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const fag = FAG.find(f => f.id === fagId);
  const tema = fag?.tema.find(t => t.id === temaId);
  const ukjent = (fagId && !fag) || (temaId && !tema) || ekstra;

  meny.replaceChildren(...FAG.map(f => {
    const a = el("a", { href: `#/${f.id}`, style: `--farge:${f.farge}` }, f.navn);
    if (f === fag) a.setAttribute("aria-current", "page");
    return a;
  }));

  const innhold = el("div", { class: "ramme" });
  let topp, tittel = "Fellesfag";

  if (ukjent) {
    topp = banner("#17262b", "Fant ikke siden", "Adressen finnes ikke.");
    innhold.append(el("p", {}, el("a", { href: "#/" }, "Gå til forsiden")));
  } else if (!fag) {
    topp = banner("#12363d", "Læringsressurser i fellesfag", "Velg et fag for å finne tema, oppgaver og ressurser.");
    innhold.append(el("ul", { class: "rutenett" }, ...FAG.map(f =>
      kort(`#/${f.id}`, f.farge, f.navn, f.tekst, antall(f.tema.length, "tema", "tema")))));
  } else if (!tema) {
    tittel = `${fag.navn} – Fellesfag`;
    topp = banner(fag.farge, fag.navn, fag.tekst, [["Forside", "#/"]]);
    innhold.append(el("ul", { class: "rutenett" }, ...fag.tema.map(t =>
      kort(`#/${fag.id}/${t.id}`, fag.farge, t.navn, t.tekst, antall(t.ressurser.length, "ressurs", "ressurser")))));
  } else {
    tittel = `${tema.navn} – ${fag.navn}`;
    topp = banner(fag.farge, tema.navn, tema.tekst, [["Forside", "#/"], [fag.navn, `#/${fag.id}`]]);
    if (!tema.ressurser.length) innhold.append(el("p", { class: "tom" }, "Det er ikke lagt ut ressurser i dette temaet ennå."));
    else innhold.append(el("ul", { class: "liste" }, ...tema.ressurser.map(r => {
      const a = el("a", { href: r.lenke }, r.tittel);
      if (/^https?:/.test(r.lenke)) { a.target = "_blank"; a.rel = "noopener"; a.append(" ↗"); }
      return el("li", { style: `--farge:${fag.farge}` },
        el("span", { class: "merke" }, r.type), el("div", {}, el("h2", {}, a), el("p", {}, r.tekst)));
    })));
  }
  document.title = tittel;
  main.replaceChildren(topp, innhold);
}

addEventListener("hashchange", () => { vis(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
document.getElementById("hopp").onclick = () => main.focus();
vis();
