import { analyze } from './model.mjs';
const $ = id => document.getElementById(id);
const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const fmt = amount => euro.format(amount);
const val = element => element.validity.badInput ? NaN : element.value === '' ? null : Number(element.value);
const container = $('comparables');
const rows = () => [...container.querySelectorAll('fieldset')];
let serial = 0;
function add(data = {}, focus = false) {
  if (rows().length >= 30) return;
  const node = $('comp-template').content.cloneNode(true);
  const panel = node.querySelector('fieldset');
  panel.querySelector('legend').textContent = 'Comparable ' + ++serial;
  for (const [key, value] of Object.entries(data)) {
    const field = panel.querySelector('[name="' + key + '"]');
    if (field) field.value = value;
  }
  panel.querySelector('.remove').addEventListener('click', () => { panel.remove(); render(); $('add').focus(); });
  container.append(node);
  if (focus) panel.querySelector('[name="propertyId"]').focus();
  render();
}
function render() {
  const comps = rows().map(panel => {
    const field = name => panel.querySelector('[name="' + name + '"]');
    return { propertyId: field('propertyId').value, kind: field('kind').value, price: val(field('price')),
      area: val(field('area')), source: field('source').value, date: field('date').value };
  });
  const state = analyze({
    subject: { ask: val($('ask')), area: val($('area')), propertyId: $('propertyId').value, source: $('source').value },
    assumptions: { renovation: val($('renovation')), discount: val($('discount')), cap: val($('cap')) }, comps
  });
  $('add').disabled = comps.length >= 30;
  $('ask-result').textContent = 'Subject asking price: ' + (state.askRate === null ? '—' : fmt(state.askRate)) + ' / m²';
  for (const kind of ['asking', 'closed']) {
    const s = state[kind];
    $('' + kind + '-result').textContent = s ? fmt(s.median) + ' / m²' : '—';
    $('' + kind + '-detail').textContent = s
      ? s.count + ' eligible · ' + fmt(s.low) + '–' + fmt(s.high) + ' / m²' + (s.atSubjectSize ? ' · Mid at subject size: ' + fmt(s.atSubjectSize[1]) : '')
      : kind === 'asking' ? 'No eligible listings yet' : 'No eligible sales yet';
  }
  rows().forEach((panel, index) => {
    const r = state.rows[index];
    const output = panel.querySelector('.evidence');
    output.textContent = r.eligible ? 'Included · ' + fmt(r.price / r.area) + ' / m² · ' + (r.kind === 'closed' ? 'closed sale' : 'asking price') : 'Excluded · ' + r.reason;
    output.dataset.eligible = String(r.eligible);
  });
  $('offer-result').textContent = state.offer ? fmt(state.offer.opening) : '—';
  $('offer-note').textContent = state.offer
    ? 'Adjusted benchmark ' + fmt(state.offer.adjusted) + ' · Scenario ceiling ' + fmt(state.offer.ceiling) + ' · Not submitted'
    : state.block;
}
function reset() {
  $('workbench').reset();
  container.replaceChildren();
  serial = 0;
  $('sample-note').hidden = true;
}
$('workbench').addEventListener('input', render);
$('workbench').addEventListener('submit', event => event.preventDefault());
$('add').addEventListener('click', () => add({}, true));
$('clear').addEventListener('click', () => { reset(); add(); $('ask').focus(); });
$('sample').addEventListener('click', () => {
  reset();
  $('sample-note').hidden = false;
  for (const [key, value] of Object.entries({ ask: 520000, area: 92, propertyId: 'demo-01', source: 'https://example.com/casaclue/subject', discount: 8, renovation: 25000, cap: 475000 })) $(key).value = value;
  const dated = days => new Date(Date.now() - days * 86400000).toISOString().slice(0,10);
  const sample = [
    ['demo-02', 'closed', 465000, 90, 122],
    ['demo-03', 'closed', 490000, 94, 86],
    ['demo-04', 'closed', 500000, 95, 55],
    ['demo-05', 'asking', 535000, 96, 20]
  ];
  for (const [propertyId, kind, price, area, days] of sample) add({ propertyId, kind, price, area, date: dated(days), source: 'https://example.com/casaclue/' + propertyId });
});
add();
