import assert from 'node:assert/strict';
import test from 'node:test';
import { analyze, canonicalSource } from '../model.mjs';
const subject = { propertyId: 'home', source: 'https://market.example/home', ask: 500000, area: 100 };
const assumptions = { renovation: 20000, discount: 8, cap: 460000 };
const sale = (n, fields) => ({ propertyId: 'unit-' + n, source: 'https://market.example/' + n, price: 500000, area: 100, date: '2026-11-15', kind: 'closed', ...fields });
const run = (comps, over = {}) => analyze({ subject, assumptions, comps, asOf: '2026-12-01', ...over });

test('canonical links remove only tracking, retain identifiers and reject unsafe URLs', () => {
  assert.equal(canonicalSource('https://www.market.example/list/?id=41&utm_source=a&gclid=x#top'), 'market.example/list?id=41');
  assert.notEqual(canonicalSource('https://market.example/list?id=41'), canonicalSource('https://market.example/list?id=42'));
  for (const uri of ['javascript:alert(0)', 'https://name:pass@market.example/list', 'http://market.example/list', 'https://localhost/list']) assert.equal(canonicalSource(uri), null);
});
test('quoted opening uses three closed sales, median per usable m², adjustment, cap, and discount', () => {
  const r = run([sale(1, {price:450000}), sale(2, {price:490000}), sale(3,{price:560000}), sale(4,{kind:'asking',price:900000})]);
  assert.equal(r.closed.median, 4900);
  assert.equal(r.asking.median, 9000);
  assert.equal(r.askRate, 5000);
  assert.deepEqual(r.offer, { comparableValue:490000, adjusted:470000, ceiling:460000, opening:423200 });
});
test('fewer than three sales blocks offers even with asks and entered cap', () => {
  const r = run([sale(1), sale(2), sale(3,{kind:'asking'})]);
  assert.equal(r.offer, null);
  assert.match(r.block,/three distinct/);
});
test('subject source, ID, tracking aliases, and relisted properties cannot inflate coverage', () => {
  const r = run([sale(1), sale(2), sale(3,{propertyId:' HOME '}), sale(4,{source:'https://www.market.example/home?utm_content=x'}), sale(5,{source:'https://market.example/1/?gclid=1'})]);
  assert.deepEqual(r.rows.map(row => row.reason), [null, null, 'Subject property', 'Subject property', 'Duplicate evidence for the same property']);
  assert.equal(r.closed.count,2);
  assert.equal(r.offer,null);
});
test('subject can be excluded through a chain of alternate IDs and evidence URLs', () => {
  const r = run([sale(1, {propertyId:'home'}), sale(2, {source:'https://market.example/1'}), sale(3, {propertyId:'unit-2'}), sale(4)]);
  assert.equal(r.rows.filter(row => row.reason === 'Subject property').length, 3);
  assert.equal(r.closed.count, 1);
});
test('same property prefers latest eligible closed sale over a newer asking listing', () => {
  const r = run([sale(1,{kind:'asking',date:'2026-11-20'}), sale(2,{propertyId:'unit-1'}), sale(3,{propertyId:'unit-1',date:'2026-11-18',price:525000})]);
  assert.equal(r.asking, null);
  assert.equal(r.closed.count, 1);
  assert.equal(r.closed.median, 5250);
});
test('only dated traceable unique evidence qualifies', () => {
  const r = run([sale(1,{source:''}), sale(2,{date:'2026-02-30'}), sale(3,{date:'2025-11-25'}), sale(4,{date:'2026-12-02'}), sale(5,{area:0}), sale(6,{propertyId:''})]);
  assert.equal(r.closed, null);
  assert.equal(r.rows.filter(row => !row.eligible).length, 6);
});
test('bad assumptions and missing subject identity fail closed', () => {
  const r = [sale(1),sale(2),sale(3)];
  assert.match(run(r,{subject:{ask:500000,area:100}}).block,/excluded/);
  assert.match(run(r,{assumptions:{...assumptions,discount:90}}).block,/valid/);
  assert.match(run(r,{assumptions:{...assumptions,renovation:1e7}}).block,/no positive/);
});

test('conflicting same-day sale evidence cannot change an offer with row order', () => {
  const clean = [sale(1), sale(2)];
  const sameProperty = [sale(3), sale(4, {propertyId:'unit-3', price:300000})];
  for (const comps of [[...clean, ...sameProperty], [...sameProperty].reverse().concat(clean)]) {
    const r = run(comps);
    assert.equal(r.closed.count, 2);
    assert.equal(r.offer, null);
    assert.equal(r.rows.filter(row => /Conflicting price or area/.test(row.reason)).length, 2);
  }
});
test('a same-day area conflict is excluded, but a newer uncontested sale supersedes it', () => {
  const older = [sale(3), sale(4, {propertyId:'unit-3', area:110})];
  const newest = sale(5, {propertyId:'unit-3', date:'2026-11-16'});
  assert.equal(run([sale(1), sale(2), ...older]).offer, null);
  const r = run([sale(1), sale(2), older[0], newest, older[1]]);
  assert.ok(r.offer);
  assert.equal(r.closed.count, 3);
  assert.equal(r.rows.filter(row => /Duplicate evidence/.test(row.reason)).length, 2);
});
test('identical same-day evidence is included once', () => {
  const r = run([sale(1), sale(2), sale(3), sale(4, {propertyId:'unit-3'})]);
  assert.ok(r.offer);
  assert.equal(r.closed.count, 3);
});
