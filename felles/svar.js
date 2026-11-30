// FELLES FOR ALLE OPPGAVESIDER
// Gir eleven mulighet til å lime inn bilder i svarfeltene,
// og til å laste ned alle svarene som Word og PDF.
//
// Tips: øk ?v=… når filene endres, så nettleserne henter ny versjon.
// Bruk: legg disse to linjene i oppgavesiden (skriptet helt nederst i <body>):
//   <link rel="stylesheet" href="../felles/svar.css">
//   <script src="../felles/svar.js" data-tittel="Navn på oppgaven" data-fil="filnavn"></script>
// Alle <textarea> med id får bildeknapp. Med data-bilder="valgte" på <script> gjelder
// det bare felt med data-bilde. Knappene for nedlasting havner i
// <div id="last-ned"></div> hvis den finnes, ellers nederst på siden.
// Spørsmålsteksten hentes fra data-sporsmal eller fra <label for="...">.
(() => {
const skript = document.currentScript;
const MAPPE = skript.src.replace(/[^/]*$/, "");
const TITTEL = skript.dataset.tittel || document.querySelector("h1")?.textContent.trim() || document.title;
const FIL = skript.dataset.fil || "svar";
const SIDE = location.pathname;
const alle = (s, r = document) => [...r.querySelectorAll(s)];
const lag = (tag, attr = {}, tekst) => { const e = document.createElement(tag); Object.assign(e, attr); if (tekst) e.textContent = tekst; return e; };

// ---------- Bildene lagres i nettleseren (IndexedDB) ----------
let bilder = {};
function lager(modus, gjor) {
  return new Promise((ok, feil) => {
    const r = indexedDB.open("fellesfag-bilder", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("bilder");
    r.onerror = () => feil(r.error);
    r.onsuccess = () => {
      const t = r.result.transaction("bilder", modus), q = gjor(t.objectStore("bilder"));
      t.oncomplete = () => ok(q.result); t.onerror = () => feil(t.error);
    };
  });
}
const lagreBilder = () => lager("readwrite", s => s.put(bilder, SIDE)).catch(() => {});

async function tilJpeg(fil) {
  const bm = await createImageBitmap(fil);
  const skala = Math.min(1, 1600 / Math.max(bm.width, bm.height));
  const c = lag("canvas", { width: Math.round(bm.width * skala), height: Math.round(bm.height * skala) });
  const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(bm, 0, 0, c.width, c.height);
  return { data: c.toDataURL("image/jpeg", 0.85), w: c.width, h: c.height };
}

const tegnere = {};
function bildefelt(t) {
  const id = t.id;
  const boks = lag("div", { className: "bilder" }), rad = lag("div", { className: "rad" });
  const knapp = lag("button", { type: "button", className: "lys" }, "Legg til bilde");
  const velg = lag("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
  const hint = lag("span", { className: "hint" }, "Du kan også lime inn et bilde med Ctrl + V i svarfeltet.");
  const liste = lag("div", { className: "bildeliste" }), status = lag("p", { className: "svar-status" });
  status.setAttribute("role", "status");
  rad.append(knapp, hint); boks.append(velg, rad, liste, status); t.after(boks);

  const tegn = () => liste.replaceChildren(...(bilder[id] || []).map((b, i) => {
    const fig = lag("figure"), fjern = lag("button", { type: "button", className: "lys" }, "Fjern bildet");
    fjern.setAttribute("aria-label", `Fjern bilde ${i + 1}`);
    fjern.onclick = () => { bilder[id].splice(i, 1); lagreBilder(); tegn(); status.textContent = "Bildet er fjernet."; };
    fig.append(lag("img", { src: b.data, alt: `Bilde ${i + 1} i svaret ditt` }), fjern);
    return fig;
  }));
  tegnere[id] = tegn;

  async function leggTil(filer) {
    filer = [...filer].filter(f => f.type.startsWith("image/"));
    if (!filer.length) return false;
    status.textContent = "Legger til bilde …";
    for (const f of filer) {
      try { (bilder[id] ||= []).push(await tilJpeg(f)); }
      catch (e) { status.textContent = "Fikk ikke lest bildet. Bruk et skjermbilde eller en JPG- eller PNG-fil."; return true; }
    }
    lagreBilder(); tegn();
    status.textContent = filer.length > 1 ? "Bildene er lagt til." : "Bildet er lagt til.";
    return true;
  }
  knapp.onclick = () => velg.click();
  velg.onchange = () => { leggTil(velg.files); velg.value = ""; };
  t.addEventListener("paste", e => { const f = [...(e.clipboardData?.files || [])]; if (f.some(x => x.type.startsWith("image/"))) { e.preventDefault(); leggTil(f); } });
  for (const el of [t, boks]) {
    el.addEventListener("dragover", e => { if ([...e.dataTransfer.types].includes("Files")) { e.preventDefault(); t.classList.add("slipp"); } });
    el.addEventListener("dragleave", () => t.classList.remove("slipp"));
    el.addEventListener("drop", e => { t.classList.remove("slipp"); if (e.dataTransfer.files.length) { e.preventDefault(); leggTil(e.dataTransfer.files); } });
  }
}

// ---------- Samler svarene i rekkefølge ----------
const sporsmal = f => (f.dataset.sporsmal || document.querySelector(`label[for="${f.id}"]`)?.textContent || f.closest("label")?.textContent || "Svar").trim();
// Ledetekst foran et kort svar: ett skilletegn til slutt, aldri ".:"
  const ledetekst = x => { const s = x.trim().replace(/[.:]+$/, ""); return /[?!]$/.test(s) ? s : s + ":"; };
  const kolonne = f => { // overskriften til et felt i en tabell
  const k = f.closest("label")?.cloneNode(true);
  if (!k) return sporsmal(f);
  alle(".sjekk, input, select, textarea", k).forEach(e => e.remove());
  return k.textContent.replace(/\s+/g, " ").replace(/: «sitat».*$/, "").trim();
};
// Ubesvarte spørsmål utelates og telles opp nederst i hver del.
function samle() {
  const elev = [], ut = [];
  const deler = alle("main section").length ? alle("main section") : [document.querySelector("main") || document.body];
  for (const del of deler) {
    let felt = alle("textarea, select, input[type=text], input[type=checkbox], .sorter", del).filter(f => f.classList.contains("sorter") || !f.closest(".sorter"));
    felt = felt.filter(f => {
      if (f.id !== "navn" && f.id !== "gruppe") return true;
      elev.push(`${f.id === "navn" ? "Navn" : "Klasse og gruppe"}: ${f.value.trim() || "ikke fylt ut"}`); return false;
    });
    if (!felt.length) continue;
    const ferdig = felt.find(f => f.dataset.done !== undefined);
    felt = felt.filter(f => f !== ferdig);
    const blokker = [], sett = new Set();
    let mangler = 0;
    for (const f of felt) {
      const forrige = blokker[blokker.length - 1];
      const pef = f.closest("[data-pef]"), rute = f.closest("fieldset");
      if (f.classList.contains("sorter")) {
        for (const sak of f.children) {
          const a = sak.querySelector("[aria-pressed=true]")?.dataset.v;
          if (a) blokker.push({ t: "kort", q: ledetekst(sak.querySelector("p").textContent), a }); else mangler++;
        }
      } else if (pef) {
        if (sett.has(pef)) continue;
        sett.add(pef);
        const v = d => pef.querySelector(`[data-pef-del=${d}]`).value.trim();
        const side = v("s").replace(/^(side|s\.?)\s*/i, "");
        const p = v("p"), e = [v("e"), side && `(s. ${side})`].filter(Boolean).join(" "), fk = v("f");
        if (p || e || fk) blokker.push({ t: "pef", q: pef.dataset.pef, p, e, f: fk }); else mangler++;
      } else if (rute && alle("textarea, select, input", rute).every(x => x.type === "text")) {
        // like feltgrupper etter hverandre blir én tabell
        if (sett.has(rute)) continue;
        sett.add(rute);
        const inn = alle("input", rute), hode = inn.map(kolonne);
        const rad = [rute.querySelector("legend")?.textContent.trim() || "", ...inn.map(x => x.value.trim())];
        if (forrige?.t === "tabell" && forrige.hode.join("|") === hode.join("|")) forrige.rader.push(rad);
        else blokker.push({ t: "tabell", hode, rader: [rad] });
      } else if (f.type === "checkbox") {
        const liste = forrige?.t === "liste" ? forrige : blokker[blokker.push({ t: "liste", x: [], av: 0 }) - 1];
        liste.av++; if (f.checked) liste.x.push(sporsmal(f).replace(/\s+/g, " "));
      } else if (f.tagName === "SELECT" || f.type === "text") {
        if (f.value.trim()) blokker.push({ t: "kort", q: ledetekst(sporsmal(f)), a: f.value.trim() }); else mangler++;
      } else {
        const a = f.value.split("\n").filter(x => x.trim()), b = bilder[f.id] || [];
        if (a.length || b.length) blokker.push({ t: "qa", q: sporsmal(f), a, bilder: b }); else mangler++;
      }
    }
    const fylte = blokker.filter(b => {
      if (b.t !== "tabell") return true;
      b.rader = b.rader.filter(r => r.slice(1).some(Boolean));
      if (!b.rader.length) mangler++;
      return b.rader.length;
    });
    const h = del.querySelector("h2")?.textContent.trim(), nr = del.querySelector(".badge")?.textContent.trim();
    const prikk = del.id && document.querySelector(`#path li[data-s="${del.id}"]`);
    const farge = (prikk && getComputedStyle(prikk).getPropertyValue("--dot").trim()) || "";
    if (h && deler.length > 1 && (fylte.length || mangler || ferdig?.checked)) ut.push({ t: "h", x: del.dataset.overskrift || (nr ? `${nr} – ${h}` : h),
      farge: /^#[0-9a-f]{6}$/i.test(farge) ? farge : "#2346a0", ferdig: !!ferdig?.checked });
    ut.push(...fylte);
    if (mangler) ut.push({ t: "mangler", x: `Ikke besvart: ${mangler} spørsmål` });
  }
  const topp = [...elev, `Lastet ned: ${new Date().toLocaleDateString("nb-NO")}`].join("   ·   ");
  const navn = document.getElementById("navn")?.value.trim() || "";
  return [{ t: "tittel", x: TITTEL, navn }, { t: "elev", x: topp }, ...ut];
}
const PEF = [["P", "p", "#2346a0"], ["E", "e", "#8a5a00"], ["F", "f", "#2e7d32"]];

// ---------- Word (.docx) ----------
const enc = new TextEncoder();
const crc = d => { let c = ~0; for (const b of d) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); } return ~c >>> 0; };
const le = (n, s) => Array.from({ length: s }, (_, i) => (n >>> (8 * i)) & 255);
function zip(filer, type) {
  const ut = [], dir = []; let off = 0;
  for (const [navn, innhold] of filer) {
    const n = enc.encode(navn), d = typeof innhold === "string" ? enc.encode(innhold) : innhold;
    const meta = [...le(20, 2), ...le(0x800, 2), ...le(0, 2), ...le(0, 2), ...le(33, 2), ...le(crc(d), 4), ...le(d.length, 4), ...le(d.length, 4), ...le(n.length, 2), ...le(0, 2)];
    ut.push(new Uint8Array([...le(0x04034b50, 4), ...meta]), n, d);
    dir.push(new Uint8Array([...le(0x02014b50, 4), ...le(20, 2), ...meta, ...le(0, 2), ...le(0, 2), ...le(0, 2), ...le(0, 4), ...le(off, 4)]), n);
    off += 30 + n.length + d.length;
  }
  const str = dir.reduce((s, x) => s + x.length, 0);
  const slutt = new Uint8Array([...le(0x06054b50, 4), ...le(0, 4), ...le(filer.length, 2), ...le(filer.length, 2), ...le(str, 4), ...le(off, 4), ...le(0, 2)]);
  return new Blob([...ut, ...dir, slutt], { type });
}
const esc = s => s.replace(/[^\t\n\r\x20-퟿-�\u{10000}-\u{10FFFF}]/gu, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tilBytes = data => Uint8Array.from(atob(data.split(",")[1]), c => c.charCodeAt(0));

function word(blokker) {
  const media = [], BREDDE = 9864, GRA = "4A5568";
  const run = (x, { fet, farge, str, fyll } = {}) => {
    const r = (fet ? "<w:b/>" : "") + (farge ? `<w:color w:val="${farge}"/>` : "") + (str ? `<w:sz w:val="${str}"/><w:szCs w:val="${str}"/>` : "") + (fyll ? `<w:shd w:val="clear" w:color="auto" w:fill="${fyll}"/>` : "");
    return `<w:r>${r ? `<w:rPr>${r}</w:rPr>` : ""}<w:t xml:space="preserve">${esc(x)}</w:t></w:r>`;
  };
  const p = (innhold, pPr = "") => `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ""}${innhold}</w:p>`;
  const luft = (for_, etter = 40) => `<w:spacing w:before="${for_}" w:after="${etter}"/>`;
  const bilde = b => {
    const n = media.push(tilBytes(b.data));
    let cx = Math.min(4320000, b.w * 9525), cy = Math.round(cx * b.h / b.w);
    if (cy > 3600000) { cx = Math.round(cx * 3600000 / cy); cy = 3600000; }
    return `<w:p><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="Bilde ${n}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${n}" name="bilde${n}.jpeg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdB${n}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
  };
  const tabell = b => {
    const forste = 1900, b2 = Math.floor((BREDDE - forste) / b.hode.length), br = [forste, ...b.hode.map(() => b2)];
    const celle = (x, i, hode) => `<w:tc><w:tcPr><w:tcW w:w="${br[i]}" w:type="dxa"/>${hode ? '<w:shd w:val="clear" w:color="auto" w:fill="E8ECF4"/>' : ""}</w:tcPr>${p(run(x, { fet: hode || i === 0, str: hode || i === 0 ? 17 : 19 }), luft(20, 20))}</w:tc>`;
    const rad = (r, hode) => `<w:tr><w:trPr><w:cantSplit/>${hode ? "<w:tblHeader/>" : ""}</w:trPr>${r.map((x, i) => celle(x, i, hode)).join("")}</w:tr>`;
    const kant = ["top", "left", "bottom", "right", "insideH", "insideV"].map(k => `<w:${k} w:val="single" w:sz="4" w:space="0" w:color="BFC5D2"/>`).join("");
    return `<w:tbl><w:tblPr><w:tblW w:w="${BREDDE}" w:type="dxa"/><w:tblBorders>${kant}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${br.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${rad(["", ...b.hode], true)}${b.rader.map(r => rad(r)).join("")}</w:tbl>` + p("", luft(0, 0));
  };
  let body = "";
  for (const b of blokker) {
    if (b.t === "tittel") body += p(run(b.x, { fet: true, str: 32 }), luft(0, 40));
    else if (b.t === "elev") body += p(run(b.x, { farge: GRA, str: 19 }), '<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="BFC5D2"/></w:pBdr>' + luft(0, 80));
    else if (b.t === "h") body += p(run(" " + b.x + (b.ferdig ? "   (ferdig)" : ""), { fet: true, farge: "FFFFFF", str: 23 }), `<w:keepNext/><w:shd w:val="clear" w:color="auto" w:fill="${b.farge.slice(1)}"/>` + luft(200, 80));
    else if (b.t === "qa") {
      body += p(run(b.q, { fet: true, farge: GRA, str: 18 }), "<w:keepNext/>" + luft(100, 20));
      body += b.a.map(x => p(run(x), luft(0, 20) + '<w:ind w:left="170"/>')).join("") + b.bilder.map(bilde).join("");
    } else if (b.t === "kort") body += p(run(b.q + "  ", { fet: true, farge: GRA, str: 18 }) + run(b.a), luft(40, 20));
    else if (b.t === "pef") {
      body += p(run(b.q, { fet: true, str: 20 }), "<w:keepNext/>" + luft(140, 40));
      body += PEF.map(([bokstav, k, farge]) => p(run(` ${bokstav} `, { fet: true, farge: "FFFFFF", str: 18, fyll: farge.slice(1) }) + "<w:r><w:tab/></w:r>" + (b[k] ? run(b[k]) : run("(mangler)", { farge: "8A93A6" })),
        (k !== "f" ? "<w:keepNext/>" : "") + luft(0, 30) + '<w:ind w:left="454" w:hanging="454"/>')).join("");
    } else if (b.t === "tabell") body += p("", "<w:keepNext/>" + luft(40, 0)) + tabell(b);
    else if (b.t === "liste") body += p(run(`Krysset av (${b.x.length} av ${b.av}):  `, { fet: true, farge: GRA, str: 18 }) + run(b.x.join(" · ") || "ingen"), luft(80, 20));
    else if (b.t === "mangler") body += p(run(b.x, { farge: "8A93A6", str: 17 }), luft(60, 20));
  }
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1021" w:right="1021" w:bottom="1021" w:left="1021" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const stiler = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Verdana" w:hAnsi="Verdana" w:eastAsia="Verdana" w:cs="Verdana"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="nb-NO"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="40" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${media.map((_, i) => `<Relationship Id="rIdB${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/bilde${i + 1}.jpeg"/>`).join("")}</Relationships>`;
  return zip([
    ["[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
    ["_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ["word/document.xml", doc], ["word/styles.xml", stiler], ["word/_rels/document.xml.rels", rels],
    ...media.map((m, i) => [`word/media/bilde${i + 1}.jpeg`, m]),
  ], "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
}

// ---------- PDF ----------
function hentSkript(src) {
  return new Promise((ok, feil) => { const s = lag("script", { src }); s.onload = ok; s.onerror = feil; document.head.append(s); });
}
async function pdf(blokker) {
  if (!window.jspdf) await hentSkript(MAPPE + "jspdf.umd.min.js");
  const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4" });
  let font = "helvetica";
  try {
    for (const [fil, stil] of [["tekst.ttf", "normal"], ["tekst-fet.ttf", "bold"]]) {
      const b = new Uint8Array(await (await fetch(MAPPE + fil)).arrayBuffer());
      let s = ""; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
      doc.addFileToVFS(fil, btoa(s)); doc.addFont(fil, "Tekst", stil);
    }
    font = "Tekst";
  } catch (e) {}
  const rens = x => font === "Tekst" ? x : x.replace(/[–—]/g, "-").replace(/[^\x00-\xff]/g, "?");
  const M = 16, B = 178, BUNN = 281, GRA = "#4a5568", SVAK = "#8a93a6", SVART = "#111111";
  let y = M;
  const hoyde = str => str * 0.3528 * 1.35;
  const stil = (str, fet, farge = SVART) => { doc.setFont(font, fet ? "bold" : "normal"); doc.setFontSize(str); doc.setTextColor(farge); };
  const del = (x, bredde, str, fet) => { stil(str, fet); return doc.splitTextToSize(rens(x) || " ", bredde); };
  const plass = h => { if (y + h > BUNN && y > M) { doc.addPage(); y = M; return true; } return false; };
  const linjer = (l, x, str, fet, farge) => {
    for (const linje of l) { plass(hoyde(str)); stil(str, fet, farge); doc.text(linje, x, y + str * 0.3528); y += hoyde(str); }
  };
  const bilde = b => {
    let w = Math.min(120, b.w * 0.2646), h = w * b.h / b.w;
    if (h > 95) { w = w * 95 / h; h = 95; }
    plass(h + 2); doc.addImage(b.data, "JPEG", M + 3, y + 1, w, h); y += h + 3;
  };
  const tabell = b => {
    const forste = 34, kol = (B - forste) / b.hode.length, br = [forste, ...b.hode.map(() => kol)];
    const rad = (r, hode) => {
      const str = i => hode || i === 0 ? 8.5 : 9.5;
      const celler = r.map((x, i) => x ? del(x, br[i] - 3, str(i), hode || i === 0) : []);
      const h = Math.max(...celler.map((c, i) => c.length * hoyde(str(i))), hoyde(9.5)) + 1.6;
      if (!hode && plass(h)) rad(["", ...b.hode], true);
      if (hode) { doc.setFillColor("#e8ecf4"); doc.rect(M, y, B, h, "F"); }
      let x = M;
      celler.forEach((c, i) => { stil(str(i), hode || i === 0); c.forEach((l, n) => doc.text(l, x + 1.5, y + 0.8 + str(i) * 0.3528 + n * hoyde(str(i)))); x += br[i]; });
      y += h; doc.setDrawColor("#bfc5d2"); doc.setLineWidth(0.2); doc.line(M, y, M + B, y);
    };
    y += 1.5; plass(18); rad(["", ...b.hode], true); b.rader.forEach(r => rad(r)); y += 2.5;
  };
  for (const b of blokker) {
    if (b.t === "tittel") linjer(del(b.x, B, 16, true), M, 16, true);
    else if (b.t === "elev") {
      linjer(del(b.x, B, 9.5), M, 9.5, false, GRA);
      y += 1; doc.setDrawColor("#bfc5d2"); doc.setLineWidth(0.4); doc.line(M, y, M + B, y); y += 1;
    } else if (b.t === "h") {
      y += 3.5; plass(30);
      doc.setFillColor(b.farge); doc.roundedRect(M, y, B, 7.2, 1.2, 1.2, "F");
      stil(11, true, "#ffffff"); doc.text(rens(b.x), M + 2.5, y + 5);
      if (b.ferdig) { stil(9, false, "#ffffff"); doc.text("Ferdig", M + B - 2.5, y + 4.9, { align: "right" }); }
      y += 9.5;
    } else if (b.t === "qa") {
      const q = del(b.q, B, 9, true);
      plass(q.length * hoyde(9) + hoyde(10.5) * 2);
      linjer(q, M, 9, true, GRA);
      b.a.forEach(x => linjer(del(x, B - 3, 10.5), M + 3, 10.5, false));
      b.bilder.forEach(bilde); y += 2.2;
    } else if (b.t === "kort") {
      stil(9, true); const qb = doc.getTextWidth(rens(b.q + "  "));
      stil(10.5); const ab = doc.getTextWidth(rens(b.a));
      if (qb + ab <= B) {
        plass(hoyde(10.5)); stil(9, true, GRA); doc.text(rens(b.q), M, y + 3.7); stil(10.5); doc.text(rens(b.a), M + qb, y + 3.7); y += hoyde(10.5) + 1;
      } else {
        const q = del(b.q, B, 9, true); plass(q.length * hoyde(9) + hoyde(10.5));
        linjer(q, M, 9, true, GRA); linjer(del(b.a, B - 3, 10.5), M + 3, 10.5, false); y += 1;
      }
    } else if (b.t === "pef") {
      // hele PEF-svaret holdes på samme side
      const q = del(b.q, B, 10, true), svar = PEF.map(([bokstav, k, farge]) => ({ bokstav, farge, tom: !b[k], l: del(b[k] || "(mangler)", B - 8, 10.5) }));
      plass(q.length * hoyde(10) + svar.reduce((s, x) => s + x.l.length * hoyde(10.5) + 0.8, 0) + 1.6);
      y += 0.8; linjer(q, M, 10, true); y += 0.8;
      for (const { bokstav, farge, tom, l } of svar) {
        plass(hoyde(10.5));
        doc.setFillColor(farge); doc.roundedRect(M, y + 0.2, 5, 4.6, 0.8, 0.8, "F");
        stil(8.5, true, "#ffffff"); doc.text(bokstav, M + 2.5, y + 3.5, { align: "center" });
        linjer(l, M + 8, 10.5, false, tom ? SVAK : SVART); y += 0.8;
      }
      y += 2;
    } else if (b.t === "tabell") tabell(b);
    else if (b.t === "liste") {
      linjer([`Krysset av (${b.x.length} av ${b.av}):`], M, 9, true, GRA);
      linjer(del(b.x.join("  ·  ") || "ingen", B - 3, 10), M + 3, 10, false); y += 1.5;
    } else if (b.t === "mangler") { linjer([b.x], M, 8.5, false, SVAK); y += 1; }
  }
  const sider = doc.getNumberOfPages(), navn = blokker[0].navn || blokker[0].x;
  for (let i = 1; i <= sider; i++) { doc.setPage(i); stil(8, false, SVAK); doc.text(rens(`${navn}  ·  side ${i} av ${sider}`), 105, 290, { align: "center" }); }
  return doc.output("blob");
}

// ---------- Knapper ----------
function lagre(blob, navn) {
  const a = lag("a", { href: URL.createObjectURL(blob), download: navn });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function knapper() {
  let mal = document.getElementById("last-ned");
  if (!mal) {
    mal = lag("section", { className: "last-ned" });
    mal.append(lag("h2", {}, "Lever svarene"));
    (document.querySelector("main") || document.body).append(mal);
  }
  const tekst = lag("p", {}, "Last ned svarene dine med bildene. Last opp fila i Teams.");
  const w = lag("button", { type: "button" }, "Last ned som Word");
  const p = lag("button", { type: "button" }, "Last ned som PDF");
  const status = lag("p", { className: "svar-status" }); status.setAttribute("role", "status");
  w.onclick = () => { lagre(word(samle()), FIL + ".docx"); status.textContent = "Word-fila er lastet ned."; };
  p.onclick = async () => {
    p.disabled = true; status.textContent = "Lager PDF …";
    try { lagre(await pdf(samle()), FIL + ".pdf"); status.textContent = "PDF-en er lastet ned."; }
    catch (e) { status.textContent = "Fikk ikke laget PDF. Last ned som Word i stedet."; }
    p.disabled = false;
  };
  mal.append(tekst, w, p, status);
}

window.Svar = {
  async tom() { bilder = {}; Object.values(tegnere).forEach(t => t()); try { await lager("readwrite", s => s.delete(SIDE)); } catch (e) {} },
  samle, word, pdf,
};

alle(skript.dataset.bilder === "valgte" ? "textarea[data-bilde]" : "textarea[id]").forEach(bildefelt);
knapper();
lager("readonly", s => s.get(SIDE)).then(v => { for (const k in v || {}) if (!(k in bilder)) bilder[k] = v[k]; Object.values(tegnere).forEach(t => t()); }).catch(() => {});
})();
