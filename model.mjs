const day = 86400000;
const validNumber = (value, min, max) => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
const price = n => validNumber(n, 1, 1e9);
const area = n => validNumber(n, 1, 20000);
const id = value => typeof value === 'string' ? value.trim().toLowerCase().replace(/\s+/g, ' ') : '';
function date(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return null;
  const ms = Date.parse(value + 'T00:00:00.000Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? ms : null;
}
export function canonicalSource(value) {
  if (typeof value !== 'string' || value.length > 800) return null;
  try {
    const u = new URL(value.trim());
    if (u.protocol !== 'https:' || u.username || u.password || !u.hostname.includes('.')) return null;
    for (const k of [...u.searchParams.keys()]) {
      if (/^(utm_.*|fbclid|gclid|msclkid|dclid)$/i.test(k)) u.searchParams.delete(k);
    }
    u.searchParams.sort();
    return u.hostname.replace(/^www\./i, '') + (u.port ? ':' + u.port : '') + (u.pathname.replace(/\/+$/, '') || '/') + u.search;
  } catch { return null; }
}
function summarize(rows, subjectArea) {
  if (!rows.length) return null;
  const rates = rows.map(row => row.price / row.area).sort((a, b) => a - b);
  const i = Math.floor(rates.length / 2);
  const median = rates.length % 2 ? rates[i] : (rates[i - 1] + rates[i]) / 2;
  return { count: rates.length, low: rates[0], median, high: rates.at(-1),
    atSubjectSize: area(subjectArea) ? [rates[0], median, rates.at(-1)].map(rate => rate * subjectArea) : null };
}
export function analyze({ subject = {}, comps = [], assumptions = {}, asOf = new Date().toISOString().slice(0, 10) } = {}) {
  const asOfMs = date(asOf);
  const targetId = id(subject.propertyId);
  const targetSource = canonicalSource(subject.source);
  // Missing subject identity makes reliable subject exclusion impossible.
  const hasSubjectIdentity = !!(targetId || targetSource);
  const records = comps.map(row => ({
    row, key: id(row.propertyId), src: canonicalSource(row.source), timestamp: date(row.date), reason: null
  }));
  for (const rec of records) {
    const row = rec.row;
    if ((targetId && rec.key === targetId) || (targetSource && rec.src === targetSource)) rec.reason = 'Subject property';
    else if (!['asking', 'closed'].includes(row.kind)) rec.reason = 'Choose asking or closed sale';
    else if (!price(row.price) || !area(row.area)) rec.reason = 'Needs valid price and usable area';
    else if (!rec.key) rec.reason = 'Needs a unique property/unit ID';
    else if (!rec.src) rec.reason = 'Needs a valid HTTPS evidence URL';
    else if (rec.timestamp === null || asOfMs === null) rec.reason = 'Needs a valid evidence date';
    else if (rec.timestamp > asOfMs) rec.reason = 'Evidence date is in the future';
    else if (asOfMs - rec.timestamp > 365 * day) rec.reason = 'Evidence older than 365 days';
  }
  // A shared identifier OR normalized source connects records, including alias chains.
  const parents = records.map((_, i) => i);
  function representative(i) { while (parents[i] !== i) { parents[i] = parents[parents[i]]; i = parents[i]; } return i; }
  const aliases = new Map();
  records.forEach((rec, i) => {
    for (const alias of [rec.key && 'unit:' + rec.key, rec.src && 'url:' + rec.src].filter(Boolean)) {
      if (aliases.has(alias)) parents[representative(i)] = representative(aliases.get(alias));
      else aliases.set(alias, i);
    }
  });
  const subjectClusters = new Set(records.flatMap((rec, i) => rec.reason === 'Subject property' ? [representative(i)] : []));
  const winners = new Map();
  const conflicts = new Set();
  records.forEach((rec, i) => {
    const group = representative(i);
    if (subjectClusters.has(group)) rec.reason = 'Subject property';
    if (rec.reason) return;
    const existing = winners.get(group);
    if (!existing || (rec.row.kind === 'closed' && existing.row.kind !== 'closed') ||
        (rec.row.kind === existing.row.kind && rec.timestamp > existing.timestamp)) {
      winners.set(group, rec);
      conflicts.delete(group);
    } else if (rec.row.kind === existing.row.kind && rec.timestamp === existing.timestamp &&
        (rec.row.price !== existing.row.price || rec.row.area !== existing.row.area)) {
      conflicts.add(group);
    }
  });
  records.forEach((rec, i) => {
    if (rec.reason) return;
    const group = representative(i);
    if (conflicts.has(group)) rec.reason = 'Conflicting price or area for the same property and date';
    else if (winners.get(group) !== rec) rec.reason = 'Duplicate evidence for the same property';
  });
  const rows = records.map(rec => ({ ...rec.row, eligible: !rec.reason, reason: rec.reason }));
  const asking = summarize(rows.filter(r => r.eligible && r.kind === 'asking'), subject.area);
  const closed = summarize(rows.filter(r => r.eligible && r.kind === 'closed'), subject.area);
  const askRate = price(subject.ask) && area(subject.area) ? subject.ask / subject.area : null;
  let block = null, offer = null;
  const { renovation, discount, cap } = assumptions;
  if (!area(subject.area) || !price(subject.ask)) block = 'Enter a valid asking price and usable area.';
  else if (!hasSubjectIdentity) block = 'Enter the subject property ID or source URL so it can be excluded.';
  else if (!closed || closed.count < 3) block = 'Add at least three distinct, eligible closed sales. Asking prices never count toward an offer.';
  else if (!validNumber(renovation, 0, 1e9) || !validNumber(discount, 0, 50) ||
    (cap !== null && cap !== undefined && !price(cap))) block = 'Enter valid renovation, opening discount (0–50%), and optional purchase-only cap.';
  else {
    const comparableValue = closed.atSubjectSize[1];
    const adjusted = Math.max(0, comparableValue - renovation);
    const ceiling = Math.min(adjusted, subject.ask, cap ?? Infinity);
    const opening = Math.floor(ceiling * (1 - discount / 100) / 100) * 100;
    if (opening < 100) block = 'These assumptions leave no positive modeled opening offer.';
    else offer = { comparableValue, adjusted, ceiling, opening };
  }
  return { rows, asking, closed, askRate, offer, block };
}
