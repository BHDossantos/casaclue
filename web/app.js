(function () {
"use strict";
const T = {
 en: {
  skip:"Skip to the check", eyebrow:"For buyers in Madrid", h1:"Is the asking price fair?",
  sub:"Spanish portals don't tell you. Enter the flat and a few truly similar ones, and get a clear read, an offer band and what you'd really pay, tax included.",
  s1:"The flat you like", s2:"Two or more similar flats", s3:"Your read, offer band and all-in cost",
  flatH:"The flat you like", ask:"Asking price (€)", m2:"Built m²", barrio:"Barrio <em>(optional, for context)</em>", barrioNone:"Not listed / skip",
  costsH:"Costs and taxes", ref:"Catastro reference value (€)", fee:"Buyer agency fee (% incl. VAT)", renov:"Renovation budget (€)", feesL:"Notary, registry, gestoría (€)",
  itpHint:"ITP is 6% in the Community of Madrid, charged on the higher of the price and the Catastro reference value.",
  compsH:"Similar flats", compsLead:"Pick flats that are really alike: same barrio, similar floor, lift and condition, built m² measured the same way. Weight the closest matches higher.",
  kind:"These prices are", kindAsk:"Asking prices (listings)", kindSold:"Sale prices (deeds, your own deals)",
  add:"Add a similar flat", exG:"Try an example", clear:"Start over",
  cPrice:"Price (€)", cM2:"Built m²", cW:"How alike (1–5)", del:"Remove this flat", perM2:"€{v}/m²",
  noComps:"No similar flats yet. Add at least two to get a read.",
  readH:"Your read", savedH:"Your saved flats", save:"Save this flat", savedLead:"Kept only in this browser. Nothing is sent anywhere.",
  savedEmpty:"Flats you save appear here, so you can compare them side by side.", load:"Open", remove:"Remove",
  howH:"How it works, and how far to trust it",
  foot:"Madrid Price Check is a free pilot by B&B Global Services. Not an official appraisal (tasación) and not financial advice. Everything you type stays in your browser.",
  startH:"Enter a price and size to begin", startSub:"Then add two or more similar flats. The read appears here as you type.",
  needH:"Add one more similar flat", needSub:"A read needs at least two comparables, so one odd listing can't decide it.",
  v_flag:"Far below similar flats: find out why first", v_good:"Below similar flats", v_ok:"In line with similar flats", v_warn:"Above similar flats", v_bad:"Well above similar flats",
  vsubAsk:"Asking {ask} is {pct}% of the middle of what similar flats ask ({mid}).", vsubSold:"Asking {ask} is {pct}% of the middle of what similar flats sold for ({mid}).",
  rangeL:"Similar flats, for this size", low:"Low", mid:"Middle", high:"High", ask_:"ask",
  basisMin:"Lowest, median and highest of {n} flats.", basisPct:"20th, 50th and 80th percentiles of {n} flats, weighted.",
  offerH:"Your offer band", open:"Open at (€)", walk:"Walk away above (€)", offerHint:"Suggested: open about 8% under the lower of the ask and the middle; walk away above that lower figure. Change them to your own.",
  costH:"What you'd really pay", atWalk:"at your walk-away price", atAsk:"at the asking price",
  cPriceRow:"Price", cItp:"ITP 6% on {b}", cFees:"Notary, registry, gestoría", cFee:"Agency fee", cRenov:"Renovation", cTotal:"Total",
  ctx:"Context only: idealista's October 2026 report puts {b} asking at about €{idx}/m². This flat asks €{own}/m² ({diff}). Barrio averages mix very different flats, so this is not a valuation.",
  wFew:"Only {n} similar flats: treat the read as a first look and add more if you can.",
  wSpread:"Your similar flats differ a lot (top is {x}× the bottom per m²). Check they really match.",
  wFlag:"When a price is this far under similar flats, something usually explains it: stale ad, occupied flat, bare ownership (nuda propiedad), legal or building issues.",
  noteAsk:"Comparing asking with asking prices. Flats in Madrid usually sell for less than they ask, but by how much varies, so this tool doesn't guess a sale price.",
  noteSold:"Comparing an asking price with sale prices: a gap is normal, since flats usually sell under their asking price.",
  savedName:"{m2} m² · {ask}", savedRead:"{pct}% of similar",
  how:[
   "<b>Your evidence, your read.</b> Each similar flat's price per m² is applied to your flat's size. With a small sample the range runs from the lowest to the highest and the middle is the median; with more flats it uses the weighted 20th, 50th and 80th percentiles.",
   "<b>At least two flats.</b> Below two there's no read and no offer band, so a single odd listing can't decide it.",
   "<b>Asking is not selling.</b> Listings show what sellers hope for. Madrid notary and registry prices run well under portal asking prices, partly from how m² are measured; we don't turn that into a predicted sale price.",
   "<b>All-in cost.</b> Price, plus 6% ITP on the higher of price and Catastro reference value, about €1,800 notary, registry and gestoría, any agency fee, and your renovation budget.",
   "<b>Barrio context.</b> Optional, from idealista's public price reports (October 2026). It's shown as a fact to compare, never mixed into the read.",
   "<b>Private by design.</b> No sign-in, no tracking of what you type; saved flats live only in your browser.",
   "<b>Not a tasación.</b> A bank still needs an official appraisal, and you should check the listing, the Nota Simple and the building before you offer."
  ]
 },
 es: {
  skip:"Ir a la comprobación", eyebrow:"Para compradores en Madrid", h1:"¿Es justo el precio que piden?",
  sub:"Los portales no te lo dicen. Introduce el piso y unos cuantos realmente parecidos, y obtén una lectura clara, una horquilla de oferta y lo que pagarías de verdad, impuestos incluidos.",
  s1:"El piso que te gusta", s2:"Dos o más pisos parecidos", s3:"Tu lectura, horquilla de oferta y coste total",
  flatH:"El piso que te gusta", ask:"Precio pedido (€)", m2:"m² construidos", barrio:"Barrio <em>(opcional, como contexto)</em>", barrioNone:"No aparece / omitir",
  costsH:"Costes e impuestos", ref:"Valor de referencia del Catastro (€)", fee:"Honorarios de agencia del comprador (% con IVA)", renov:"Presupuesto de reforma (€)", feesL:"Notaría, registro, gestoría (€)",
  itpHint:"El ITP es del 6% en la Comunidad de Madrid, sobre el mayor entre el precio y el valor de referencia del Catastro.",
  compsH:"Pisos parecidos", compsLead:"Elige pisos realmente comparables: mismo barrio, planta, ascensor y estado similares, m² construidos medidos igual. Da más peso a los más parecidos.",
  kind:"Estos precios son", kindAsk:"Precios pedidos (anuncios)", kindSold:"Precios de venta (escrituras, operaciones propias)",
  add:"Añadir un piso parecido", exG:"Probar un ejemplo", clear:"Empezar de nuevo",
  cPrice:"Precio (€)", cM2:"m² construidos", cW:"Parecido (1–5)", del:"Quitar este piso", perM2:"{v} €/m²",
  noComps:"Aún no hay pisos parecidos. Añade al menos dos para obtener una lectura.",
  readH:"Tu lectura", savedH:"Tus pisos guardados", save:"Guardar este piso", savedLead:"Se guardan solo en este navegador. No se envía nada.",
  savedEmpty:"Los pisos que guardes aparecerán aquí para compararlos.", load:"Abrir", remove:"Quitar",
  howH:"Cómo funciona y hasta dónde fiarse",
  foot:"Madrid Price Check es un piloto gratuito de B&B Global Services. No es una tasación oficial ni asesoramiento financiero. Todo lo que escribes se queda en tu navegador.",
  startH:"Introduce un precio y unos m² para empezar", startSub:"Después añade dos o más pisos parecidos. La lectura aparece aquí mientras escribes.",
  needH:"Añade un piso parecido más", needSub:"La lectura necesita al menos dos comparables, para que un anuncio raro no decida por sí solo.",
  v_flag:"Muy por debajo de pisos parecidos: averigua el motivo primero", v_good:"Por debajo de pisos parecidos", v_ok:"En línea con pisos parecidos", v_warn:"Por encima de pisos parecidos", v_bad:"Muy por encima de pisos parecidos",
  vsubAsk:"Piden {ask}, el {pct}% del punto medio de lo que piden pisos parecidos ({mid}).", vsubSold:"Piden {ask}, el {pct}% del punto medio de lo que se vendieron pisos parecidos ({mid}).",
  rangeL:"Pisos parecidos, para este tamaño", low:"Bajo", mid:"Medio", high:"Alto", ask_:"piden",
  basisMin:"Mínimo, mediana y máximo de {n} pisos.", basisPct:"Percentiles 20, 50 y 80 ponderados de {n} pisos.",
  offerH:"Tu horquilla de oferta", open:"Abrir en (€)", walk:"Retirarse por encima de (€)", offerHint:"Sugerido: abrir un 8% por debajo del menor entre lo pedido y el punto medio; retirarse por encima de esa cifra. Cámbialos por los tuyos.",
  costH:"Lo que pagarías de verdad", atWalk:"a tu precio máximo", atAsk:"al precio pedido",
  cPriceRow:"Precio", cItp:"ITP 6% sobre {b}", cFees:"Notaría, registro, gestoría", cFee:"Honorarios de agencia", cRenov:"Reforma", cTotal:"Total",
  ctx:"Solo contexto: el informe de idealista de octubre de 2026 sitúa lo que se pide en {b} en unos {idx} €/m². Este piso pide {own} €/m² ({diff}). La media del barrio mezcla pisos muy distintos, así que no es una valoración.",
  wFew:"Solo {n} pisos parecidos: tómalo como una primera lectura y añade más si puedes.",
  wSpread:"Tus pisos parecidos difieren mucho (el más alto es {x}× el más bajo por m²). Comprueba que de verdad se parecen.",
  wFlag:"Cuando un precio está tan por debajo, suele haber un motivo: anuncio caducado, piso ocupado, nuda propiedad, problemas legales o del edificio.",
  noteAsk:"Se comparan precios pedidos con precios pedidos. En Madrid los pisos suelen venderse por menos de lo que piden, pero cuánto varía, así que la herramienta no adivina un precio de venta.",
  noteSold:"Se compara un precio pedido con precios de venta: es normal que haya diferencia, porque los pisos suelen venderse por debajo de lo pedido.",
  savedName:"{m2} m² · {ask}", savedRead:"{pct}% de parecidos",
  how:[
   "<b>Tus datos, tu lectura.</b> El precio por m² de cada piso parecido se aplica al tamaño de tu piso. Con pocos pisos, el rango va del más bajo al más alto y el punto medio es la mediana; con más, se usan los percentiles 20, 50 y 80 ponderados.",
   "<b>Al menos dos pisos.</b> Con menos de dos no hay lectura ni horquilla, para que un anuncio raro no decida.",
   "<b>Pedir no es vender.</b> Los anuncios muestran lo que espera el vendedor. Los precios de notarios y registradores en Madrid quedan bastante por debajo de lo que piden los portales, en parte por cómo se miden los m²; no lo convertimos en un precio de venta previsto.",
   "<b>Coste total.</b> Precio, más 6% de ITP sobre el mayor entre precio y valor de referencia del Catastro, unos 1.800 € de notaría, registro y gestoría, honorarios de agencia y tu presupuesto de reforma.",
   "<b>Contexto del barrio.</b> Opcional, de los informes públicos de precios de idealista (octubre de 2026). Se muestra como dato de referencia, nunca se mezcla en la lectura.",
   "<b>Privado por diseño.</b> Sin registro ni seguimiento de lo que escribes; los pisos guardados viven solo en tu navegador.",
   "<b>No es una tasación.</b> El banco seguirá pidiendo una tasación oficial; revisa el anuncio, la Nota Simple y el edificio antes de ofertar."
  ]
 }
};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let LANG = "en";
try { LANG = localStorage.getItem("mpc-lang") || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en"); } catch (e) {}
const t = (key, vars) => { let s = (T[LANG][key] ?? T.en[key] ?? key); if (vars) for (const [k, v] of Object.entries(vars)) s = s.split("{" + k + "}").join(v); return s; };
const loc = () => LANG === "es" ? "es-ES" : "en-GB";
const eur = v => v == null || !isFinite(v) ? "–" : (LANG === "es" ? Math.round(v).toLocaleString("es-ES", {useGrouping:"always"}) + " €" : "€" + Math.round(v).toLocaleString("en-GB"));
const k = v => !isFinite(v) ? "–" : (LANG === "es" ? Math.round(v / 1000).toLocaleString("es-ES") + " k€" : "€" + Math.round(v / 1000).toLocaleString("en-GB") + "k");
const num = v => Math.round(v).toLocaleString(loc(), {useGrouping:"always"});

const EX = { ask:695000, m2:115, barrio:"Guindalera", kind:"ask", comps:[{ask:670000,m2:100,weight:1},{ask:650000,m2:102,weight:1},{ask:700000,m2:122,weight:1},{ask:675000,m2:114,weight:1}] };
let COMPS = [], OPEN = "", WALK = "", SAVED = [];

function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i]").forEach(el => { el.innerHTML = t(el.dataset.i); });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  $("howList").innerHTML = T[LANG].how.map(h => `<li>${h}</li>`).join("");
  const cur = $("barrio").value;
  const byD = {};
  for (const b of Object.keys(PriceCheck.BARRIO_ASK)) (byD[PriceCheck.DISTRICT[b]] ||= []).push(b);
  $("barrio").innerHTML = `<option value="">${esc(t("barrioNone"))}</option>` + Object.keys(byD).sort((a,b)=>a.localeCompare(b,"es")).map(d => `<optgroup label="${esc(d)}">${byD[d].sort((a,b)=>a.localeCompare(b,"es")).map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join("")}</optgroup>`).join("");
  $("barrio").value = cur;
  document.title = LANG === "es" ? "Madrid Price Check · ¿Es justo el precio?" : "Madrid Price Check · Is the asking price fair?";
  drawComps(); render(); drawSaved();
}

function compRow(c, i) {
  const pm = (+c.ask > 0 && +c.m2 > 0) ? t("perM2", {v: num(c.ask / c.m2)}) : "";
  return `<div class="comp" data-i="${i}">
   <span class="ix" aria-hidden="true">${i + 1}</span>
   <label><span>${esc(t("cPrice"))}</span><input type="number" inputmode="numeric" min="0" step="1000" data-f="ask" value="${esc(c.ask ?? "")}"></label>
   <label><span>${esc(t("cM2"))}</span><input type="number" inputmode="decimal" min="0" data-f="m2" value="${esc(c.m2 ?? "")}"></label>
   <label class="w"><span>${esc(t("cW"))}</span><select data-f="weight">${[1,2,3,4,5].map(w => `<option${+c.weight === w ? " selected" : ""}>${w}</option>`).join("")}</select></label>
   <button type="button" class="del" data-del="${i}" aria-label="${esc(t("del"))} ${i + 1}" title="${esc(t("del"))}">×</button>
   <div class="pm2">${esc(pm)}</div></div>`;
}
function drawComps() { $("comps").innerHTML = COMPS.length ? COMPS.map(compRow).join("") : `<p class="empty">${esc(t("noComps"))}</p>`; }

function readP() { return { ask:+$("ask").value, m2:+$("m2").value, barrio:$("barrio").value, refValue:+$("ref").value || 0 }; }
function opts() { return { feePct:+$("fee").value || 0, renov:+$("renov").value || 0, fees: $("fees").value === "" ? 1800 : +$("fees").value, open:OPEN, walk:WALK }; }

function render() {
  const p = readP(), out = $("read"), box = $("result");
  persist();
  if (!(p.ask > 0 && p.m2 > 0)) {
    box.style.borderTopColor = "var(--tile)";
    out.innerHTML = `<p class="verdict t-none">${esc(t("startH"))}</p><p class="vsub">${esc(t("startSub"))}</p><div class="placeholder"><div class="ph" style="width:90%"></div><div class="ph" style="width:70%"></div><div class="ph" style="width:80%"></div></div>`;
    return;
  }
  const sold = $("kind").value === "sold";
  const c = PriceCheck.check(p, COMPS, opts());
  const L = c.lens;
  let html = "";
  if (!L.ok) {
    box.style.borderTopColor = "var(--warn)";
    html += `<p class="verdict t-warn">${esc(t("needH"))}</p><p class="vsub">${esc(t("needSub"))}</p>`;
  } else {
    const tone = c.tone;
    box.style.borderTopColor = tone === "good" ? "var(--good)" : tone === "ok" ? "var(--tile)" : tone === "warn" ? "var(--warn)" : "var(--red)";
    html += `<p class="verdict t-${tone}">${esc(t("v_" + tone))}</p>
     <p class="vsub">${esc(t(sold ? "vsubSold" : "vsubAsk", {ask: k(c.ask), pct: Math.round(c.ratio * 100), mid: k(L.mid)}))}</p>`;
    const vals = [L.low, L.high, c.ask], lo = Math.min(...vals) * 0.96, hi = Math.max(...vals) * 1.04, pos = v => ((v - lo) / (hi - lo) * 100).toFixed(1) + "%";
    html += `<div class="ruler" role="img" aria-label="${esc(t("rangeL"))}: ${k(L.low)} – ${k(L.high)}; ${esc(t("ask_"))} ${k(c.ask)}">
      <div class="bar2"></div><div class="rng" style="left:${pos(L.low)};width:calc(${pos(L.high)} - ${pos(L.low)})"></div>
      <div class="mid" style="left:${pos(L.mid)}"></div><div class="lab" style="left:${pos(L.mid)}">${esc(t("mid"))} ${k(L.mid)}</div>
      <div class="pin" style="left:${pos(c.ask)}"></div><div class="labt" style="left:${pos(c.ask)}">${esc(t("ask_"))} ${k(c.ask)}</div></div>
     <div class="stats">
      <div class="stat"><span>${esc(t("low"))}</span><b>${k(L.low)}</b><small>${esc(t("perM2", {v: num(L.lowPerM2)}))}</small></div>
      <div class="stat"><span>${esc(t("mid"))}</span><b>${k(L.mid)}</b><small>${esc(t("perM2", {v: num(L.midPerM2)}))}</small></div>
      <div class="stat"><span>${esc(t("high"))}</span><b>${k(L.high)}</b><small>${esc(t("perM2", {v: num(L.highPerM2)}))}</small></div>
     </div>
     <p class="note" style="margin-top:-8px;margin-bottom:14px">${esc(t(L.method === "pct" ? "basisPct" : "basisMin", {n: L.n}))}</p>
     <div class="offer"><h3>${esc(t("offerH"))}</h3><div class="fields">
      <label><span>${esc(t("open"))}</span><input id="open" type="number" inputmode="numeric" step="1000" value="${esc(OPEN || c.suggestOpen)}"></label>
      <label><span>${esc(t("walk"))}</span><input id="walk" type="number" inputmode="numeric" step="1000" value="${esc(WALK || c.suggestWalk)}"></label>
     </div><p class="hint">${esc(t("offerHint"))}</p></div>`;
  }
  const C = (L.ok && c.costWalk) ? c.costWalk : c.costAsk;
  html += `<table class="cost"><caption>${esc(t("costH"))} <span style="font:500 13px Inter,sans-serif;color:var(--mute)">${esc(t(L.ok && c.costWalk ? "atWalk" : "atAsk"))}</span></caption><tbody>
    <tr><td>${esc(t("cPriceRow"))}</td><td>${eur(C.price)}</td></tr>
    <tr><td>${esc(t("cItp", {b: eur(C.taxBase)}))}</td><td>${eur(C.itp)}</td></tr>
    <tr><td>${esc(t("cFees"))}</td><td>${eur(C.fees)}</td></tr>
    ${C.fee ? `<tr><td>${esc(t("cFee"))}</td><td>${eur(C.fee)}</td></tr>` : ""}
    ${C.renov ? `<tr><td>${esc(t("cRenov"))}</td><td>${eur(C.renov)}</td></tr>` : ""}
    <tr class="tot"><td>${esc(t("cTotal"))}</td><td>${eur(C.total)}</td></tr></tbody></table>`;
  const warns = [];
  if (L.ok) {
    if (c.tone === "flag") warns.push(t("wFlag"));
    if (L.n < 3) warns.push(t("wFew", {n: L.n}));
    if (L.highPerM2 / L.lowPerM2 > 1.35) warns.push(t("wSpread", {x: (L.highPerM2 / L.lowPerM2).toFixed(1)}));
  }
  if (warns.length) html += `<ul class="warns">${warns.map(w => `<li>${esc(w)}</li>`).join("")}</ul>`;
  if (c.barrioAsk) {
    const d = (c.askPerM2 / c.barrioAsk - 1) * 100, ds = (d >= 0 ? "+" : "−") + Math.abs(Math.round(d)) + "%";
    html += `<p class="ctx">${esc(t("ctx", {b: p.barrio, idx: num(c.barrioAsk), own: num(c.askPerM2), diff: ds}))}</p>`;
  }
  html += `<p class="note">${esc(t(sold ? "noteSold" : "noteAsk"))}</p>`;
  const active = document.activeElement && document.activeElement.id;
  out.innerHTML = html;
  if (active === "open" || active === "walk") { const el = $(active); el.focus(); const v = el.value; el.value = ""; el.value = v; }
}

function persist() {
  try { localStorage.setItem("mpc-form", JSON.stringify({ ask:$("ask").value, m2:$("m2").value, barrio:$("barrio").value, ref:$("ref").value, fee:$("fee").value, renov:$("renov").value, fees:$("fees").value, kind:$("kind").value, comps:COMPS, open:OPEN, walk:WALK })); } catch (e) {}
}
function setState(s) {
  $("ask").value = s.ask ?? ""; $("m2").value = s.m2 ?? ""; $("barrio").value = s.barrio || ""; $("ref").value = s.ref ?? "";
  $("fee").value = s.fee ?? 0; $("renov").value = s.renov ?? 0; $("fees").value = s.fees ?? 1800; $("kind").value = s.kind || "ask";
  COMPS = Array.isArray(s.comps) ? s.comps.map(c => ({ask:c.ask, m2:c.m2, weight:+c.weight || 1})) : [];
  OPEN = s.open || ""; WALK = s.walk || "";
}
function loadSaved() { try { SAVED = JSON.parse(localStorage.getItem("mpc-saved") || "[]"); if (!Array.isArray(SAVED)) SAVED = []; } catch (e) { SAVED = []; } }
function storeSaved() { try { localStorage.setItem("mpc-saved", JSON.stringify(SAVED)); } catch (e) {} }
function drawSaved() {
  if (!SAVED.length) { $("savedList").innerHTML = `<p class="empty" style="grid-column:1/-1">${esc(t("savedEmpty"))}</p>`; return; }
  $("savedList").innerHTML = SAVED.map((s, i) => {
    const c = PriceCheck.check({ask:+s.ask, m2:+s.m2, barrio:s.barrio, refValue:+s.ref || 0}, s.comps || [], {});
    const tone = c.lens.ok ? c.tone : null;
    const col = tone === "good" ? "var(--good)" : tone === "ok" ? "var(--tile)" : tone ? (tone === "warn" ? "var(--warn)" : "var(--red)") : "var(--mute)";
    return `<div class="sv"><div class="nm">${esc(s.barrio || "Madrid")}</div>
      <div class="meta">${esc(t("savedName", {m2: s.m2, ask: k(+s.ask)}))}</div>
      <div><span class="pill" style="color:${col}">${tone ? esc(t("savedRead", {pct: Math.round(c.ratio * 100)})) : "–"}</span></div>
      <div class="acts"><button type="button" class="btn small" data-load="${i}">${esc(t("load"))}</button><button type="button" class="btn small ghost" data-rm="${i}">${esc(t("remove"))}</button></div></div>`;
  }).join("");
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { LANG = b.dataset.lang; try { localStorage.setItem("mpc-lang", LANG); } catch (e) {} applyLang(); }));
["ask","m2","barrio","ref","fee","renov","fees","kind"].forEach(id => $(id).addEventListener("input", () => { if (id === "ask" || id === "m2") { OPEN = ""; WALK = ""; } render(); }));
$("comps").addEventListener("input", e => {
  const row = e.target.closest(".comp"); if (!row || !e.target.dataset.f) return;
  const i = +row.dataset.i; COMPS[i][e.target.dataset.f] = e.target.value; OPEN = ""; WALK = "";
  const c = COMPS[i]; row.querySelector(".pm2").textContent = (+c.ask > 0 && +c.m2 > 0) ? t("perM2", {v: num(c.ask / c.m2)}) : "";
  render();
});
$("comps").addEventListener("click", e => { const d = e.target.closest("[data-del]"); if (d) { COMPS.splice(+d.dataset.del, 1); OPEN = ""; WALK = ""; drawComps(); render(); } });
$("read").addEventListener("input", e => { if (e.target.id === "open") { OPEN = e.target.value; render(); } if (e.target.id === "walk") { WALK = e.target.value; render(); } });
$("addc").addEventListener("click", () => { COMPS.push({ask:"", m2:"", weight:1}); drawComps(); const ins = $("comps").querySelectorAll("input[data-f=ask]"); if (ins.length) ins[ins.length - 1].focus(); });
$("exG").addEventListener("click", () => { setState({...EX, comps: EX.comps.map(c => ({...c}))}); drawComps(); render(); });
$("clear").addEventListener("click", () => { setState({}); drawComps(); render(); $("ask").focus(); });
$("save").addEventListener("click", () => {
  const p = readP(); if (!(p.ask > 0 && p.m2 > 0)) { $("ask").focus(); return; }
  SAVED.unshift({ ask:$("ask").value, m2:$("m2").value, barrio:$("barrio").value, ref:$("ref").value, fee:$("fee").value, renov:$("renov").value, fees:$("fees").value, kind:$("kind").value, comps:COMPS.map(c => ({...c})), open:OPEN, walk:WALK });
  SAVED = SAVED.slice(0, 30); storeSaved(); drawSaved();
});
$("savedList").addEventListener("click", e => {
  const l = e.target.closest("[data-load]"), r = e.target.closest("[data-rm]");
  if (l) { setState(SAVED[+l.dataset.load]); drawComps(); render(); $("main").scrollIntoView({behavior:"smooth"}); }
  if (r) { SAVED.splice(+r.dataset.rm, 1); storeSaved(); drawSaved(); }
});

loadSaved();
let st = null; try { st = JSON.parse(localStorage.getItem("mpc-form") || "null"); } catch (e) {}
applyLang();
if (st) { setState(st); if (!PriceCheck.BARRIO_ASK[st.barrio]) $("barrio").value = ""; }
drawComps(); render();
})();
