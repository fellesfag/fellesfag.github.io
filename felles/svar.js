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
function samle() {
  const ut = [{ t: "tittel", x: TITTEL }];
  const deler = alle("main section").length ? alle("main section") : [document.querySelector("main") || document.body];
  for (const del of deler) {
    const felt = alle("textarea, select, input[type=text], input[type=checkbox], .sorter", del).filter(f => f.classList.contains("sorter") || !f.closest(".sorter"));
    if (!felt.length) continue;
    const h = del.querySelector("h2");
    if (h && deler.length > 1) ut.push({ t: "h", x: del.dataset.overskrift || h.textContent.trim() });
    let forrige;
    for (const f of felt) {
      // PEF-oppgaver (data-pef="spørsmålet") samles under ett spørsmål
      const pef = f.closest("[data-pef]");
      if (pef) {
        if (pef !== forrige) {
          forrige = pef;
          const v = d => pef.querySelector(`[data-pef-del=${d}]`).value.trim();
          const side = v("s").replace(/^(side|s\.?)\s*/i, "");
          const eks = [v("e"), side && `(s. ${side})`].filter(Boolean).join(" ");
          ut.push({ t: "q", x: pef.dataset.pef });
          for (const [navn, tekst] of [["Påstand", v("p")], ["Eksempel", eks], ["Forklaring", v("f")]])
            `${navn}: ${tekst || "ikke svart"}`.split("\n").forEach(x => ut.push({ t: "p", x }));
        }
        continue;
      }
      if (f.classList.contains("sorter")) {
        for (const sak of f.children) ut.push({ t: "p", x: `${sak.querySelector("p").textContent} – ${sak.querySelector("[aria-pressed=true]")?.dataset.v || "ikke svart"}` });
      } else if (f.type === "checkbox") {
        ut.push({ t: "p", x: (f.checked ? "[X]  " : "[  ]  ") + sporsmal(f) });
      } else if (f.tagName === "SELECT" || f.type === "text") {
        ut.push({ t: "q", x: sporsmal(f) }, { t: "p", x: f.value || "ikke svart" });
      } else {
        ut.push({ t: "q", x: sporsmal(f) });
        f.value.split("\n").forEach(x => ut.push({ t: "p", x }));
        (bilder[f.id] || []).forEach(b => ut.push({ t: "bilde", ...b }));
      }
    }
  }
  return ut;
}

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
  const media = [];
  const avsnitt = (x, rPr = "", pPr = "") => `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ""}<w:r>${rPr ? `<w:rPr>${rPr}</w:rPr>` : ""}<w:t xml:space="preserve">${esc(x)}</w:t></w:r></w:p>`;
  let body = "";
  for (const b of blokker) {
    if (b.t === "tittel") body += avsnitt(b.x, '<w:b/><w:sz w:val="40"/>', '<w:spacing w:after="240"/>');
    else if (b.t === "h") body += avsnitt(b.x, '<w:b/><w:sz w:val="30"/>', '<w:keepNext/><w:spacing w:before="360"/>');
    else if (b.t === "q") body += avsnitt(b.x, "<w:b/>", '<w:keepNext/><w:spacing w:before="200"/>');
    else if (b.t === "p") body += avsnitt(b.x);
    else if (b.t === "bilde") {
      const n = media.push(tilBytes(b.data));
      let cx = Math.min(5700000, b.w * 9525), cy = Math.round(cx * b.h / b.w);
      if (cy > 7600000) { cx = Math.round(cx * 7600000 / cy); cy = 7600000; }
      body += `<w:p><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="Bilde ${n}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${n}" name="bilde${n}.jpeg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdB${n}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
    }
  }
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const stiler = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Verdana" w:hAnsi="Verdana" w:eastAsia="Verdana" w:cs="Verdana"/><w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="nb-NO"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="360" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>`;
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
  const M = 20, B = 170, H = 297; let y = M;
  const skriv = (x, str, fet, luft = 0) => {
    doc.setFont(font, fet ? "bold" : "normal"); doc.setFontSize(str);
    const lh = str * 0.3528 * 1.5; y += luft;
    for (const linje of doc.splitTextToSize(rens(x) || " ", B)) {
      if (y + lh > H - M) { doc.addPage(); y = M; }
      doc.text(linje, M, y + str * 0.3528); y += lh;
    }
  };
  for (const b of blokker) {
    if (b.t === "tittel") skriv(b.x, 20, true);
    else if (b.t === "h") { if (y > H - M - 30) { doc.addPage(); y = M; } skriv(b.x, 15, true, 6); }
    else if (b.t === "q") { if (y > H - M - 20) { doc.addPage(); y = M; } skriv(b.x, 12, true, 3); }
    else if (b.t === "p") skriv(b.x, 12, false);
    else if (b.t === "bilde") {
      let w = Math.min(B, b.w * 0.2646), h = w * b.h / b.w;
      if (h > H - 2 * M) { w = w * (H - 2 * M) / h; h = H - 2 * M; }
      if (y + h > H - M) { doc.addPage(); y = M; }
      doc.addImage(b.data, "JPEG", M, y + 1, w, h); y += h + 4;
    }
  }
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
