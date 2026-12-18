/* Madrid price check, public engine (Livia + Jen, Dec 2026).
   Public scope agreed 28 Nov: buyer-entered comparables only, never averaged with any model,
   no verdict or offer band below two comparables, no sale-price prediction, cost calculator.
   Comparables method = Jen's Price Lab: comp €/m2 x subject m2; effective sample < 5 -> min / median / max,
   else weighted 20th / 50th / 80th percentiles. */
(function (root) {
  "use strict";
  // Context only, never a valuation: idealista public price report, asking €/m2, October 2026.
  const BARRIO_ASK = {
    "Recoletos": 14599, "Castellana": 11867, "Goya": 11071, "Lista": 10744, "Fuente del Berro": 7769, "Guindalera": 7261,
    "Almagro": 11053, "Trafalgar": 9332, "Ríos Rosas": 8700,
    "El Viso": 9406, "Hispanoamérica": 8560, "Prosperidad": 7250,
    "Justicia": 10000, "Cortes": 8864,
    "Niño Jesús": 8077, "Ibiza": 9759,
    "Cuatro Caminos": 7125,
    "Ventas": 4800, "Concepción": 5414
  };
  const DISTRICT = {
    "Recoletos": "Salamanca", "Castellana": "Salamanca", "Goya": "Salamanca", "Lista": "Salamanca", "Fuente del Berro": "Salamanca", "Guindalera": "Salamanca",
    "Almagro": "Chamberí", "Trafalgar": "Chamberí", "Ríos Rosas": "Chamberí",
    "El Viso": "Chamartín", "Hispanoamérica": "Chamartín", "Prosperidad": "Chamartín",
    "Justicia": "Centro", "Cortes": "Centro", "Niño Jesús": "Retiro", "Ibiza": "Retiro",
    "Cuatro Caminos": "Tetuán", "Ventas": "Ciudad Lineal", "Concepción": "Ciudad Lineal"
  };
  const r5 = v => Math.round(v / 5000) * 5000;

  function compsLens(subjectM2, comps) {
    const rows = (comps || []).filter(c => Number(c.ask) > 0 && Number(c.m2) > 0)
      .map(c => ({ perM2: Number(c.ask) / Number(c.m2), w: Math.min(5, Math.max(1, Number(c.weight) || 1)) }));
    if (rows.length < 2) return { ok: false, n: rows.length };
    const sw = rows.reduce((a, r) => a + r.w, 0), sw2 = rows.reduce((a, r) => a + r.w * r.w, 0);
    const nEff = sw * sw / sw2;
    const s = rows.slice().sort((a, b) => a.perM2 - b.perM2);
    let lo, mid, hi, method;
    if (nEff < 5) {
      lo = s[0].perM2; hi = s[s.length - 1].perM2;
      const equal = s.every(r => r.w === s[0].w);
      if (equal) { const n = s.length; mid = n % 2 ? s[(n - 1) / 2].perM2 : (s[n / 2 - 1].perM2 + s[n / 2].perM2) / 2; }
      else { let acc = 0; mid = s[s.length - 1].perM2; for (const r of s) { acc += r.w; if (acc / sw >= 0.5) { mid = r.perM2; break; } } }
      method = "minmax";
    } else {
      const q = p => { let acc = 0; for (const r of s) { acc += r.w; if (acc / sw >= p) return r.perM2; } return s[s.length - 1].perM2; };
      lo = q(0.2); mid = q(0.5); hi = q(0.8); method = "pct";
    }
    const m2 = Number(subjectM2);
    return { ok: true, n: rows.length, nEff, method, lowPerM2: lo, midPerM2: mid, highPerM2: hi, low: lo * m2, mid: mid * m2, high: hi * m2 };
  }

  function verdictOf(ratio) {
    if (ratio < 0.85) return "flag";
    if (ratio < 0.95) return "good";
    if (ratio <= 1.05) return "ok";
    if (ratio <= 1.15) return "warn";
    return "bad";
  }

  // p: {ask, m2, barrio?, refValue?}; comps: [{ask, m2, weight}]; o: {feePct, renov, fees, itp, open?, walk?}
  function check(p, comps, o) {
    o = Object.assign({ feePct: 0, renov: 0, fees: 1800, itp: 0.06 }, o || {});
    const ask = Number(p.ask), m2 = Number(p.m2);
    const L = compsLens(m2, comps);
    const out = { ask, m2, askPerM2: ask / m2, lens: L, barrioAsk: BARRIO_ASK[p.barrio] || null, district: DISTRICT[p.barrio] || null };
    if (L.ok) {
      out.ratio = ask / L.mid; out.tone = verdictOf(out.ratio);
      const base = Math.min(ask, L.mid);
      out.suggestOpen = r5(base * 0.92); out.suggestWalk = r5(base);
    }
    const cost = price => {
      const taxBase = Math.max(price, Number(p.refValue) || 0);
      const itp = taxBase * o.itp, fee = price * (o.feePct / 100), renov = (Number(o.renov) || 0);
      return { price, itp, taxBase, fees: o.fees, fee, renov, total: price + itp + o.fees + fee + renov };
    };
    out.costAsk = cost(ask);
    out.open = Number(o.open) > 0 ? Number(o.open) : (out.suggestOpen || null);
    out.walk = Number(o.walk) > 0 ? Number(o.walk) : (out.suggestWalk || null);
    out.costWalk = out.walk ? cost(out.walk) : null;
    return out;
  }

  const api = { check, compsLens, verdictOf, BARRIO_ASK, DISTRICT };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.PriceCheck = api;
})(typeof window !== "undefined" ? window : this);
