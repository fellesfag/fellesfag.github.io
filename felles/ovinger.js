// ØVINGER MED TRE NIVÅER OG OVERSETTELSE
// Innholdet ligger i en egen fil per øving (window.OVING). Alle tekster med oversettelse
// skrives som [norsk, russisk, ukrainsk, kinyarwanda, arabisk].
// Til et nytt fagområde (f.eks. tømrer): kopier en .html- og .js-fil i oppdrag/grammatikk/ og bytt innholdet.
(() => {
const O = window.OVING;
const SPRAK = [["", "Bare norsk"], ["ru", "Русский (russisk)"], ["uk", "Українська (ukrainsk)"], ["rw", "Ikinyarwanda (kinyarwanda)"], ["ar", "العربية (arabisk)"]];
const KOL = { ru: 1, uk: 2, rw: 3, ar: 4 };
const U = {
  velg: ["Oversettelse", "Перевод", "Переклад", "Ubusobanuro", "الترجمة"],
  varsel: ["Oversettelsene er laget med kunstig intelligens og kan ha feil. Spør læreren hvis noe er uklart.", "Переводы сделаны искусственным интеллектом и могут содержать ошибки. Если что-то непонятно, спроси учителя.", "Переклади зроблені штучним інтелектом і можуть містити помилки. Якщо щось незрозуміло, запитай учителя.", "Ubusobanuro bwakozwe n'ubwenge buhangano kandi bushobora kubamo amakosa. Niba hari ikidasobanutse, baza mwarimu.", "الترجمات من إعداد الذكاء الاصطناعي وقد تحتوي على أخطاء. اسأل المعلم إذا كان هناك شيء غير واضح."],
  niva: ["Nivå", "Уровень", "Рівень", "Urwego", "المستوى"],
  husk: ["Husk", "Запомни", "Запам'ятай", "Ibuka", "تذكّر"],
  kryss: ["Kryss av", "Отметь", "Познач", "Shyiraho akamenyetso", "ضع علامة"],
  en: ["Velg ett svar.", "Выбери один ответ.", "Вибери одну відповідь.", "Hitamo igisubizo kimwe.", "اختر إجابة واحدة."],
  flere: ["Velg alle riktige svar.", "Выбери все правильные ответы.", "Вибери всі правильні відповіді.", "Hitamo ibisubizo byose by'ukuri.", "اختر كل الإجابات الصحيحة."],
  fyll: ["Fyll inn riktig svar", "Впиши правильный ответ", "Впиши правильну відповідь", "Uzuzamo igisubizo cy'ukuri", "اكتب الإجابة الصحيحة"],
  refl: ["Tenk og skriv", "Подумай и напиши", "Подумай і напиши", "Tekereza wandike", "فكّر واكتب"],
  paNorsk: ["Skriv på norsk.", "Пиши по-норвежски.", "Пиши норвезькою.", "Andika mu kinyanoruveje.", "اكتب بالنرويجية."],
};
// Tilbakemelding på avkrysningsspørsmål
const SVARTEKST = {
  riktig: ["✔ Riktig!", "✔ Правильно!", "✔ Правильно!", "✔ Ni byo!", "✔ صحيح!"],
  feil: ["✘ Feil. Prøv igjen.", "✘ Неправильно. Попробуй ещё раз.", "✘ Неправильно. Спробуй ще раз.", "✘ Si byo. Ongera ugerageze.", "✘ خطأ. حاول مرة أخرى."],
  delvis: ["Riktig så langt, men det er flere riktige svar.", "Пока правильно, но есть ещё правильные ответы.", "Поки правильно, але є ще правильні відповіді.", "Kugeza ubu ni byo, ariko hari ibindi bisubizo by'ukuri.", "صحيح حتى الآن، لكن توجد إجابات صحيحة أخرى."],
};
const lag = (tag, attr = {}, ...barn) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
  e.append(...barn); return e;
};
const NOKKEL = "fellesfag-ov-" + O.id, SPRAKNOKKEL = "fellesfag-sprak";
const hent = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const sett = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const oversettelser = [];
function ov(t) { // plass til oversettelsen under den norske teksten
  const s = lag("span", { class: "ov", hidden: "" });
  oversettelser.push([s, t]); return s;
}
const tekst = (tag, t, attr = {}) => lag(tag, attr, lag("span", {}, t[0]), ov(t));
let svar = {};
try { svar = JSON.parse(hent(NOKKEL)) || {}; } catch (e) {}
const oppgaver = []; // { niva, del, type, id, ... }

const main = document.getElementById("side");
const velger = lag("select", { id: "sprak" }, ...SPRAK.map(([v, n]) => lag("option", { value: v }, n)));
const velgerTekst = lag("span", {}, "Oversettelse");
const topp = lag("div", { class: "topp" }, lag("div", { class: "ramme" },
  lag("a", { href: "../../index.html#/norskopplaering/grammatikkoving" }, "← Grammatikkøving"),
  tekst("h1", O.tittel), tekst("p", O.intro)));
const verktoy = lag("div", { class: "verktoy" }, lag("label", { for: "sprak" }, velgerTekst), velger);
const varsel = tekst("p", U.varsel, { class: "varsel", hidden: "" });
const faner = lag("div", { class: "faner", role: "group", "aria-label": "Velg nivå" });
const ramme = lag("div", { class: "ramme" }, verktoy, varsel, faner);
main.append(topp, ramme);

const norm = s => s.toLowerCase().replace(/[.!?,;:«»"]/g, " ").replace(/\s+/g, " ").trim();

O.niva.forEach((n, ni) => {
  const side = lag("div", { class: "niva", id: "niva" + (ni + 1) });
  const knapp = lag("button", { type: "button", "data-niva": ni }, `Nivå ${ni + 1}`);
  knapp.onclick = () => visNiva(ni);
  faner.append(knapp);
  n.deler.forEach((d, di) => {
    const sek = lag("div", { class: "del" });
    if (d.tittel) sek.append(tekst("h2", d.tittel));
    if (d.husk) sek.append(lag("div", { class: "husk" }, tekst("strong", U.husk), tekst("p", d.husk)));
    let nr = 0;
    const bolk = (t, hjelp) => { sek.append(tekst("h3", t)); if (hjelp) sek.append(tekst("p", hjelp, { class: "hjelp" })); };
    const ramOppgave = (type, data) => {
      const id = `n${ni + 1}d${di + 1}${type[0]}${++nr}`;
      const o = { niva: ni, del: d.tittel ? d.tittel[0] : "", type, id, nr, ...data };
      oppgaver.push(o); return o;
    };
    if (d.kryss) {
      bolk(U.kryss);
      for (const k of d.kryss) {
        const o = ramOppgave("kryss", k), flere = k.riktig.length > 1;
        const boks = lag("fieldset", { class: "oppg" }, tekst("legend", k.q), tekst("p", flere ? U.flere : U.en, { class: "hjelp" }));
        o.felt = k.valg.map((v, i) => {
          const inn = lag("input", { type: flere ? "checkbox" : "radio", name: o.id, value: i });
          inn.checked = (svar[o.id] || []).includes(i);
          const innhold = lag("span", {}, lag("span", {}, v));
          if (k.valgT) innhold.append(ov(k.valgT[i]));
          boks.append(lag("label", { class: "valg" }, inn, innhold));
          inn.onchange = () => { svar[o.id] = o.felt.flatMap((f, j) => f.checked ? [j] : []); lagre(o); tilbakemelding(o); };
          return inn;
        });
        o.status = lag("p", { class: "status", role: "status" }); boks.append(o.status); sek.append(boks);
        tilbakemelding(o); // viser tilbakemeldingen på lagrede svar
      }
    }
    if (d.fyll) {
      bolk(U.fyll);
      for (const f of d.fyll) {
        const o = ramOppgave("fyll", f);
        o.felt = lag("input", { type: "text", id: o.id, lang: "nb", autocomplete: "off", autocapitalize: "off", spellcheck: "false", class: f.lang ? "lang" : "" });
        o.felt.value = svar[o.id] || "";
        o.felt.oninput = () => { svar[o.id] = o.felt.value; lagre(o); };
        o.status = lag("p", { class: "status", role: "status" });
        sek.append(lag("div", { class: "oppg" }, tekst("label", f.q, { for: o.id }), o.felt, o.status));
      }
    }
    if (d.refl) {
      bolk(U.refl, U.paNorsk);
      for (const r of d.refl) {
        const o = ramOppgave("refl", { q: r });
        o.felt = lag("textarea", { id: o.id, rows: 4, lang: "nb", "data-bilde": "", "data-sporsmal": r[0] });
        o.felt.value = svar[o.id] || "";
        o.felt.oninput = () => { svar[o.id] = o.felt.value; lagre(o); };
        sek.append(lag("div", { class: "oppg" }, tekst("label", r, { for: o.id }), o.felt));
      }
    }
    side.append(sek);
  });
  const sjekk = lag("button", { type: "button" }, "Sjekk svarene");
  const fasit = lag("button", { type: "button", class: "lys", hidden: "" }, "Vis fasit");
  const sum = lag("p", { class: "sum", role: "status" });
  sjekk.onclick = () => {
    let r = 0, alt = 0;
    for (const o of oppgaver.filter(o => o.niva === ni && o.type !== "refl")) {
      alt++;
      const res = vurder(o);
      if (res) r++;
      if (o.type === "kryss" && res !== null) { tilbakemelding(o); continue; }
      o.status.textContent = res === null ? "Ikke besvart." : res ? "✔ Riktig!" : "✘ Prøv igjen.";
      o.status.className = "status " + (res ? "ja" : "nei"); o.fb = null;
    }
    sum.textContent = `Du har ${r} av ${alt} riktige.`; fasit.hidden = false;
  };
  fasit.onclick = () => {
    for (const o of oppgaver.filter(o => o.niva === ni && o.type !== "refl")) {
      if (vurder(o)) continue;
      o.status.textContent = "Fasit: " + (o.type === "fyll" ? o.svar[0] : o.riktig.map(i => o.valg[i]).join(" · "));
      o.status.className = "status"; o.fb = null;
    }
  };
  side.append(lag("div", { class: "knapper" }, sjekk, fasit, sum));
  ramme.append(side);
});

// Sier fra med en gang om avkrysningen er riktig eller feil
function tilbakemelding(o) {
  const v = o.felt.flatMap((f, i) => f.checked ? [i] : []);
  o.fb = !v.length ? null : v.some(i => !o.riktig.includes(i)) ? "feil" : v.length < o.riktig.length ? "delvis" : "riktig";
  tegnTilbakemelding(o);
}
function tegnTilbakemelding(o) {
  o.status.className = "status" + ({ riktig: " ja", feil: " nei", delvis: " delvis" }[o.fb] || "");
  if (!o.fb) { o.status.replaceChildren(); return; }
  const t = SVARTEKST[o.fb], s = velger.value, deler = [lag("span", {}, t[0])];
  if (KOL[s]) deler.push(lag("span", { class: "ov", lang: s, dir: s === "ar" ? "rtl" : "ltr" }, t[KOL[s]]));
  o.status.replaceChildren(...deler);
}

// null = ikke besvart, true = riktig, false = feil
function vurder(o) {
  if (o.type === "fyll") {
    const s = norm(o.felt.value);
    return s ? o.svar.some(x => norm(x) === s) : null;
  }
  const v = o.felt.flatMap((f, i) => f.checked ? [i] : []);
  return v.length ? v.join() === [...o.riktig].sort().join() : null;
}
function lagre(o) { sett(NOKKEL, JSON.stringify(svar)); if (o.status) o.status.textContent = ""; }

function visNiva(ni) {
  [...ramme.querySelectorAll(".niva")].forEach((s, i) => s.hidden = i !== ni);
  [...faner.children].forEach((k, i) => k.setAttribute("aria-pressed", i === ni));
  sett(NOKKEL + "-niva", ni);
}
function byttSprak(s) {
  velger.value = s;
  const i = KOL[s];
  for (const [el, t] of oversettelser) {
    el.hidden = !i;
    el.textContent = i ? t[i] : "";
    if (i) { el.lang = s; el.dir = s === "ar" ? "rtl" : "ltr"; }
  }
  velgerTekst.textContent = i ? `Oversettelse · ${U.velg[i]}` : "Oversettelse";
  varsel.hidden = !i;
  oppgaver.filter(o => o.fb).forEach(tegnTilbakemelding);
  sett(SPRAKNOKKEL, s);
}
velger.onchange = () => byttSprak(velger.value);

const lever = lag("section", { class: "last-ned", id: "lever" }, lag("h2", {}, "Lever svarene"),
  lag("p", {}, "Har du skrevet med russiske, ukrainske eller arabiske bokstaver, må du laste ned som Word."));
const tom = lag("button", { type: "button", class: "lys" }, "Slett alle svarene mine");
let sikker = false;
tom.onclick = async () => {
  if (!sikker) { sikker = true; tom.textContent = "Trykk en gang til for å slette"; return; }
  svar = {}; sett(NOKKEL, "{}");
  if (window.Svar) await window.Svar.tom();
  location.reload();
};
ramme.append(lever, lag("div", { id: "last-ned", class: "last-ned" }), tom);
lever.querySelector("h2").after(document.getElementById("last-ned"));

// Brukes av svar.js når eleven laster ned Word eller PDF
window.egenSamle = bilder => {
  const ut = [{ t: "tittel", x: `Grammatikkøving: ${O.tittel[0]}` }, { t: "dato", x: `Lastet ned: ${new Date().toLocaleDateString("nb-NO")}` }];
  O.niva.forEach((n, ni) => {
    const blokker = []; let mangler = 0, del = "";
    for (const o of oppgaver.filter(o => o.niva === ni)) {
      let b = null;
      if (o.type === "refl") {
        const a = o.felt.value.split("\n").filter(x => x.trim()), bb = bilder[o.id] || [];
        if (a.length || bb.length) b = { t: "qa", q: o.q[0], a, bilder: bb };
      } else {
        const res = vurder(o);
        if (res !== null) {
          const a = o.type === "fyll" ? o.felt.value.trim() : o.felt.flatMap((f, i) => f.checked ? [o.valg[i]] : []).join(" · ");
          b = { t: "qa", q: o.q[0], a: [`${a}   (${res ? "riktig" : "ikke riktig"})`], bilder: [] };
        }
      }
      if (!b) { mangler++; continue; }
      if (o.del !== del) { del = o.del; blokker.push({ t: "kort", q: "Del:", a: del }); }
      blokker.push(b);
    }
    if (!blokker.length) return;
    ut.push({ t: "h", x: `Nivå ${ni + 1}`, farge: "#8c1d4a" }, ...blokker);
    if (mangler) ut.push({ t: "mangler", x: `Ikke besvart: ${mangler} spørsmål` });
  });
  return ut;
};

visNiva(Math.min(Math.max(+hent(NOKKEL + "-niva") || 0, 0), O.niva.length - 1));
const forvalg = hent(SPRAKNOKKEL) || "";
byttSprak(forvalg in KOL ? forvalg : "");
})();
