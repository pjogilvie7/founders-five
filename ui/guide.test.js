// The Player's Guide must cover what the game shows: every tool tab, every seal, every popup choice, and every term it links.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SECTIONS, GROUPS, TOOL_SECTION } from './guide-content.js';
import { GLOSSARY, lookup } from './glossary.js';
import { ACHIEVEMENTS } from '../engine/debrief.js';
import { HOUSE_CHOICES } from '../engine/sim.js';

const all = SECTIONS.map((s) => `${s.title} ${s.lede} ${s.html}`).join('\n');
const text = all.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&');

test('every tool tab has its own guide section', () => {
  for (const id of ['stock', 'plan', 'collar', 'credit', 'cash', 'put', 'exchange']) {
    const sec = SECTIONS.find((s) => s.id === TOOL_SECTION[id]);
    assert.ok(sec, `no section for ${id}`);
    for (const h of ['In plain words', 'What it is good for', 'What it costs you', 'The rules', 'How to use it on screen', 'A worked example', 'How it works with the other tools']) {
      assert.ok(sec.html.includes(h), `${id} lacks "${h}"`);
    }
  }
});

test('every seal is listed by its title', () => {
  for (const a of Object.values(ACHIEVEMENTS)) assert.ok(text.includes(a.title), `seal "${a.title}" missing`);
});

test('every house and collar-expiry choice is explained by its on-screen label', () => {
  for (const c of HOUSE_CHOICES) assert.ok(text.includes(c.label), `house choice "${c.label}" missing`);
  for (const l of ['Roll at today', 'Let it end', 'Post $', 'Sell shares now', 'Wait']) assert.ok(text.includes(l), `choice "${l}" missing`);
});

test('every t() key in the source names a real glossary term (t() would silently print plain text otherwise)', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('./guide-content.js', import.meta.url), 'utf8');
  const keys = [...src.matchAll(/\bt\('((?:[^'\\]|\\.)+)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
  assert.ok(keys.length > 50, `found ${keys.length} t() calls`);
  for (const k of keys) assert.ok(lookup(k), `t('${k}') has no glossary entry`);
});

test('every linked term resolves in the glossary, and section links point at real sections', () => {
  const ids = new Set(SECTIONS.map((s) => s.id));
  for (const m of all.matchAll(/data-g="([^"]+)"/g)) assert.ok(lookup(m[1].replace(/&amp;/g, '&')), `term ${m[1]}`);
  for (const m of all.matchAll(/data-s="([^"]+)"/g)) assert.ok(ids.has(m[1]), `section link ${m[1]}`);
  assert.equal(ids.size, SECTIONS.length, 'duplicate section ids');
  for (const s of SECTIONS) assert.ok(GROUPS.includes(s.group), `group ${s.group}`);
});

test('the glossary defines the words a newcomer meets first', () => {
  for (const k of ['IPO', 'Lockup', 'Tranche', 'Trading window', '10b5-1 plan', 'Zero-cost collar', 'Put', 'Call', 'Strike', 'Premium', 'Basis',
    'Index fund', 'Loan-to-value', 'Maintenance call', 'Exchange fund', 'Sharpe ratio', 'Max drawdown', 'IRR', 'Net worth after tax', 'Free shares',
    'The Holder', 'The Seller', 'The Playbook', 'The house', 'Family spending', 'Blind card', 'Live card']) assert.ok(GLOSSARY[k], `glossary lacks ${k}`);
  for (const [k, v] of Object.entries(GLOSSARY)) { assert.ok(v.short && v.long, `${k} incomplete`); }
});

test('house style: no em or en dashes in the guide or the glossary', () => {
  const g = Object.entries(GLOSSARY).map(([k, v]) => `${k} ${v.short} ${v.long}`).join(' ');
  assert.ok(!/[–—]/.test(all), 'dash in the guide');
  assert.ok(!/[–—]/.test(g), 'dash in the glossary');
});
