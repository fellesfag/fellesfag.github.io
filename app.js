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
// Ressursene i et tema, medregnet undertemaene
const antallRessurser = t => t.ressurser.length + (t.undertema || []).reduce((sum, u) => sum + u.ressurser.length, 0);

// Tegningene til hvert fag. Et nytt fag uten egen tegning får boka.
const TEGN = {
  norsk: "M8 10h32v22H22l-10 8v-8H8z M16 18h16 M16 24h10",
  samfunnskunnskap: "M17 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M33 22a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M6 40c0-8 5-13 11-13s11 5 11 13 M29 29c7-2 13 3 13 11",
  norskopplaering: "M6 9h26v19H17l-8 7v-7H6z M12 23l4-9 4 9 M13.5 20h5 M23 18a3 3 0 1 1 6 0v5 M29 20h-3a3 3 0 0 0 0 6h3 M36 17h6v19h-4v6l-7-6h-9v-4",
  bok: "M24 12C18 7 10 8 6 10v28c4-2 12-3 18 2 6-5 14-4 18-2V10c-4-2-12-3-18 2z M24 12v28",
};
function tegn(id) {
  const lag = (navn, attr) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", navn);
    for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
    return e;
  };
  const svg = lag("svg", { class: "tegn", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor",
    "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
  svg.append(lag("path", { d: TEGN[id] || TEGN.bok }));
  return svg;
}

function kort(href, farge, tittel, tekst, info, ikon) {
  return el("li", {}, el("a", { class: "kort", href, style: `--farge:${farge}` },
    ...(ikon ? [tegn(ikon)] : []), el("h2", {}, tittel), el("p", {}, tekst), el("span", { class: "info" }, info)));
}
function banner(farge, tittel, tekst, sti = []) {
  const ramme = el("div", { class: "ramme" });
  if (sti.length) ramme.append(el("nav", { class: "sti", "aria-label": "Du er her" },
    ...sti.flatMap(([navn, href]) => [el("a", { href }, navn), " / "]), el("span", {}, tittel)));
  ramme.append(el("h1", {}, tittel), el("p", {}, tekst));
  return el("div", { class: "banner", style: `--farge:${farge}` }, ramme);
}

// Kompetansemål med elevforklaring, nederst på fagsiden
function kompetansemal(fag) {
  const sett = typeof KOMPETANSEMAL !== "undefined" && KOMPETANSEMAL[fag.id];
  if (!sett) return [];
  const del = el("section", { class: "mal", "aria-labelledby": "mal-tittel" },
    el("h2", { id: "mal-tittel" }, "Dette skal du lære"),
    el("p", {}, "Kompetansemålene fra læreplanen, forklart med enkle ord. Trykk for å se hvordan målet står i læreplanen."));
  for (const s of sett) {
    const lenke = el("a", { href: s.lenke, target: "_blank", rel: "noopener" }, s.plan + " ↗");
    del.append(el("h3", {}, s.trinn), el("p", { class: "plan" }, lenke),
      el("ul", { class: "maliste" }, ...s.mal.map(([offisiell, jeg, eks]) => el("li", {},
        el("p", { class: "jeg" }, jeg),
        el("p", { class: "eks" }, "Eksempel: " + eks),
        el("details", {}, el("summary", {}, "Slik står det i læreplanen"), el("p", {}, "Eleven skal kunne " + offisiell + "."))))));
  }
  return [del];
}

// Kort innledning med illustrasjon, øverst på temasiden
function innledning(fag, del) {
  const n = del.innledning;
  if (!n) return [];
  return [el("section", { class: "innledning", style: `--farge:${fag.farge}`, "aria-labelledby": "inn-tittel" },
    el("div", {}, el("h2", { id: "inn-tittel" }, n.tittel), ...n.avsnitt.map(a => el("p", {}, a))),
    el("img", { src: n.bilde, alt: n.bildetekst, width: 640, height: 400 }))];
}

// Sjangerkjennetegn med eksempler, øverst på siden til et tema eller undertema
function kjennetegn(fag, del) {
  const k = del.kjennetegn;
  if (!k) return [];
  return [el("section", { class: "mal mal-tema", style: `--farge:${fag.farge}`, "aria-labelledby": "kj-tittel" },
    el("h2", { id: "kj-tittel" }, k.tittel),
    el("p", { class: "plan" }, k.merk),
    el("ol", { class: "maliste kjennetegn" }, ...k.punkter.map(([navn, forklaring, verk, eksempel, sitat], i) => el("li", {},
      el("h3", {}, `${i + 1}. ${navn}`),
      el("p", {}, forklaring),
      el("div", { class: "eks" }, el("p", {}, el("strong", {}, "Eksempel: " + verk)),
        ...(sitat ? [el("blockquote", {}, ...sitat.split("\n").map(linje => el("span", {}, linje)))] : []), el("p", {}, eksempel))))))];
}

// Kompetansemål med praktiske eksempler, øverst på temasiden
function temamal(fag, tema) {
  const mal = typeof TEMAMAL !== "undefined" && TEMAMAL[`${fag.id}/${tema.id}`];
  if (!mal) return [];
  // Et tema kan ha egen læreplan. Da er TEMAMAL-oppføringen {plan, trinn, lenke, mal} i stedet for bare en liste med mål.
  const liste = Array.isArray(mal) ? mal : mal.mal;
  const sett = Array.isArray(mal) ? KOMPETANSEMAL[fag.id][0] : mal;
  const lenke = el("a", { href: sett.lenke, target: "_blank", rel: "noopener" }, sett.plan + " ↗");
  return [el("section", { class: "mal mal-tema", style: `--farge:${fag.farge}`, "aria-labelledby": "mal-tittel" },
    el("h2", { id: "mal-tittel" }, "Dette skal du lære"),
    el("p", { class: "plan" }, sett.trinn + " · ", lenke),
    el("ul", { class: "maliste" }, ...liste.map(m => el("li", {},
      el("p", { class: "jeg" }, m.jeg),
      el("ul", { class: "ekseliste" }, ...m.eks.map(([navn, tekst]) => el("li", {}, el("strong", {}, navn + ": "), tekst))),
      el("details", {}, el("summary", {}, "Slik står det i læreplanen"), el("p", {}, "Eleven skal kunne " + m.mal + ".")))))) ];
}

// Lista over ressurser. Har ressursene feltet "gruppe", får hver gruppe sin egen overskrift.
function ressursliste(fag, ressurser) {
  const grupper = [...new Set(ressurser.map(r => r.gruppe || ""))];
  return grupper.flatMap(g => {
    const liste = el("ul", { class: "liste" }, ...ressurser.filter(r => (r.gruppe || "") === g).map(r => {
      const a = el("a", { href: r.lenke }, r.tittel);
      if (/^https?:/.test(r.lenke)) { a.target = "_blank"; a.rel = "noopener"; a.append(" ↗"); }
      // "miniatyr" er et bilde som ligger ved siden av opplegget. Stien bygges ut fra lenka, så den virker også i FFsamarbeid.
      const rute = el("div", { class: "minirute" });
      if (r.miniatyr) rute.append(el("img", { class: "mini", src: r.lenke.replace(/[^/]*$/, "") + r.miniatyr, alt: "", loading: "lazy" }));
      rute.append(el("span", { class: "merke" }, r.type));
      return el("li", { style: `--farge:${fag.farge}` },
        // FFsamarbeid finner opplegg med «.liste h2 a», så taggen må være h2. aria-level gir riktig nivå under en gruppe.
        rute, el("div", {}, el("h2", g ? { "aria-level": "3" } : {}, a), el("p", {}, r.tekst)));
    }));
    return g ? [el("h2", { class: "gruppe", style: `--farge:${fag.farge}` }, g), liste] : [liste];
  });
}

function vis() {
  const [fagId, temaId, underId, ekstra] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const fag = FAG.find(f => f.id === fagId);
  // Gammel adresse til oppgavene for elever med kort botid
  if (fagId === "norsk" && temaId === "kort-botid") return location.replace("#/norskopplaering/kort-botid");
  const tema = fag?.tema.find(t => t.id === temaId);
  const under = tema?.undertema?.find(u => u.id === underId);
  const ukjent = (fagId && !fag) || (temaId && !tema) || (underId && !under) || ekstra;

  meny.replaceChildren(...FAG.map(f => {
    const a = el("a", { href: `#/${f.id}`, style: `--farge:${f.farge}` }, f.navn);
    if (f === fag) a.setAttribute("aria-current", "page");
    return a;
  }), el("a", { class: "studiolenke", href: "podkast.html", style: "--farge:#2f7d6b" },
    el("img", { src: "podkast-logo.svg", alt: "", width: 28, height: 28 }), "Podkast-studio"));

  const innhold = el("div", { class: "ramme" });
  let topp, tittel = "Fellesfag";

  if (ukjent) {
    topp = banner("#17262b", "Fant ikke siden", "Adressen finnes ikke.");
    innhold.append(el("p", {}, el("a", { href: "#/" }, "Gå til forsiden")));
  } else if (!fag) {
    topp = banner("#12363d", "Læringsressurser i fellesfag", "Velg et fag for å finne tema, oppgaver og ressurser.");
    topp.classList.add("forside");
    innhold.append(el("ul", { class: "rutenett fag" }, ...FAG.map(f =>
      kort(`#/${f.id}`, f.farge, f.navn, f.tekst, antall(f.tema.length, "tema", "tema"), f.id))));
  } else if (!tema) {
    tittel = `${fag.navn} – Fellesfag`;
    topp = banner(fag.farge, fag.navn, fag.tekst, [["Forside", "#/"]]);
    topp.querySelector(".ramme").append(tegn(fag.id));
    innhold.append(el("ul", { class: "rutenett temaer" }, ...fag.tema.map(t =>
      kort(`#/${fag.id}/${t.id}`, fag.farge, t.navn, t.tekst, antall(antallRessurser(t), "ressurs", "ressurser")))),
      ...kompetansemal(fag));
    innhold.style.setProperty("--farge", fag.farge);
  } else {
    // Temasiden, eller siden til ett av undertemaene
    const del = under || tema;
    const sti = [["Forside", "#/"], [fag.navn, `#/${fag.id}`]];
    if (under) sti.push([tema.navn, `#/${fag.id}/${tema.id}`]);
    tittel = `${del.navn} – ${fag.navn}`;
    topp = banner(fag.farge, del.navn, del.tekst, sti);
    innhold.append(...innledning(fag, del));
    if (!under) innhold.append(...temamal(fag, tema));
    innhold.append(...kjennetegn(fag, del));
    if (del.undertema) innhold.append(el("ul", { class: "rutenett temaer" }, ...del.undertema.map(u =>
      kort(`#/${fag.id}/${tema.id}/${u.id}`, fag.farge, u.navn, u.tekst, antall(u.ressurser.length, "ressurs", "ressurser")))));
    if (!del.ressurser.length) {
      if (!del.undertema) innhold.append(el("p", { class: "tom" }, "Det er ikke lagt ut ressurser i dette temaet ennå."));
    } else innhold.append(...ressursliste(fag, del.ressurser));
  }
  document.title = tittel;
  main.replaceChildren(topp, innhold);
}

addEventListener("hashchange", () => { vis(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
document.getElementById("hopp").onclick = () => main.focus();
vis();
