// Founder's Five: the Player's Guide. One reader for two places:
//   openGuide({section, live})       an overlay over a running game (the caller holds the clock); resolves when it closes.
//   renderGuidePage(el, {section})   the #/guide page, for the title, seat and score screens.
// Content lives in guide-content.js; the glossary section is built from GLOSSARY, so a new term shows up here on its own.
import { SECTIONS, GROUPS } from './guide-content.js';
import { GLOSSARY, glossaryKeys, lookup } from './glossary.js';
import { mount } from './lesson.js';
import { esc, money, int, price } from './format.js';

const slug = (k) => 'gd-gl-' + String(k).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plain = (html) => String(html).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------ the live "Right now" section
const MOVES = [
  ['sell', 'Sell shares', 'tool-stock'],
  ['adoptPlan', 'Adopt a 10b5-1 plan', 'tool-plan'],
  ['collar', 'Set a collar', 'tool-collar'],
  ['buyPut', 'Buy a put', 'tool-put'],
  ['pledge', 'Pledge shares for the credit line', 'tool-credit'],
  ['draw', 'Draw on the credit line', 'tool-credit'],
  ['repay', 'Repay the loan', 'tool-credit'],
  ['deposit', 'Deposit cash in the index fund', 'tool-cash'],
  ['withdraw', 'Withdraw from the index fund', 'tool-cash'],
  ['exchange', 'Contribute to the exchange fund', 'tool-exchange'],
];
const SEAT_NAME = { engineer: 'Early engineer', founder: 'Founder-CEO' };

function rightNowHTML(info) {
  if (!info || !info.snap) return '<p class="gd-muted">Open this guide from inside a game to see your live position here.</p>';
  const { snap, label, seat, cardLabel, watch, houseOn, houseDone } = info;
  const sh = snap.shares, w = snap.window || {};
  const L = (d) => (d ? esc(label(d)) : '');
  const winLine = w.open
    ? `<b class="gd-ok">Open</b>${w.closesOn ? ` until ${L(w.closesOn)}${w.projected ? ' (projected)' : ''}` : ''}. Sales, new plans, hedges and exchange-fund contributions are allowed.`
    : `<b class="gd-no">Closed</b>${w.opensOn ? ` until ${L(w.opensOn)}${w.projected ? ' (projected)' : ''}` : ''}. Only a plan that is already live can sell. Loans, cash moves and unwinds still work.`;
  const nr = snap.nextRelease;
  const plan = snap.plan;
  const planLine = !plan ? 'None adopted.'
    : plan.status === 'cooling-off' ? `Cooling-off. First sale on or after ${L(plan.firstTradeOn)}. New collars and puts are blocked while it is adopted.`
    : `Live${plan.salesDone != null ? `, ${plan.salesDone} of ${plan.salesTotal} monthly sales done` : ''}. New collars and puts are blocked while it runs.`;
  const loan = snap.loan || {};
  const loanLine = loan.owed > 0.5
    ? `${money(loan.owed)} owed, loan-to-value ${(loan.ltv * 100).toFixed(1)}% (the call line is 35%).${loan.call ? ` <b class="gd-no">A maintenance call is open.</b>` : ''}`
    : (sh.pledged > 0 ? `${int(sh.pledged)} shares pledged, nothing borrowed. You can draw up to ${money(loan.maxDraw || 0)}.` : 'No shares pledged, no loan.');
  const rows = MOVES.map(([k, name, sec]) => {
    const g = snap.gates && snap.gates[k];
    if (!g) return '';
    if (k === 'repay' && !(loan.owed > 0.5)) return '';
    if (k === 'withdraw' && !(snap.index && snap.index.value > 0.5)) return '';
    return `<tr><th scope="row"><button type="button" class="gd-s" data-s="${sec}">${esc(name)}</button></th><td>${g.allowed ? '<b class="gd-ok">Yes</b>' : '<b class="gd-no">No</b>'}</td><td>${g.allowed ? '' : esc(g.reason || '')}</td></tr>`;
  }).join('');
  const shareRows = [['Locked', sh.locked], ['Free', sh.free], ['Collared', sh.collared], ['Pledged', sh.pledged], ['In the exchange fund', sh.exchanged], ['Sold so far', sh.sold]]
    .filter(([, n]) => n > 0).map(([a, n]) => `<dt>${a}</dt><dd class="num">${int(n)}</dd>`).join('');
  const coming = [];
  if (nr) coming.push(`Next release: ${L(nr.date)}, ${nr.pct}% of your stake (${int(nr.shares)} shares).`);
  else if (sh.locked <= 0) coming.push('Every lockup release has happened.');
  if (!w.open && w.opensOn) coming.push(`The window reopens ${L(w.opensOn)}.`);
  if (w.open && w.closesOn) coming.push(`The window closes ${L(w.closesOn)}.`);
  if (houseOn && !houseDone && houseOn > snap.d) coming.push(`The house: $10 million due on ${L(houseOn)}.`);
  coming.push('Family spending of $166,667 on the first trading day of each month; tax on gains at each quarter end.');
  return `
    ${watch ? '<p class="gd-box note">You are watching The Playbook. These are its numbers, and you cannot make moves.</p>' : ''}
    <p class="gd-now-head"><b>${esc(cardLabel)}</b>, ${esc(SEAT_NAME[seat] || seat)}. Today is <b>${esc(snap.dayLabel || label(snap.d))}</b>. Close ${price(snap.close)} (offer price ${price(snap.offerPrice)}).</p>
    <h3>The trading window</h3><p>${winLine}</p>
    <h3>Your shares</h3><dl class="gd-dl gd-num">${shareRows}</dl>
    <h3>Money</h3>
    <dl class="gd-dl gd-num">
      <dt>Net worth after tax</dt><dd>${money(snap.Wat ?? snap.W)}</dd>
      <dt>Cash</dt><dd>${money(snap.cash)}</dd>
      ${snap.index && snap.index.value > 0.5 ? `<dt>Index fund</dt><dd>${money(snap.index.value)}</dd>` : ''}
      ${snap.overdraft > 0.5 ? `<dt>Overdraft</dt><dd>${money(snap.overdraft)}</dd>` : ''}
      ${snap.taxOwed > 0.5 ? `<dt>Tax owed this quarter</dt><dd>${money(snap.taxOwed)}</dd>` : ''}
    </dl>
    <h3>10b5-1 plan</h3><p>${planLine}</p>
    <h3>Credit line</h3><p>${loanLine}</p>
    ${snap.collars && snap.collars.length ? `<h3>Collars</h3><p>${snap.collars.length} open, on ${int(snap.collars.reduce((a, c) => a + c.shares, 0))} shares. The next ends ${L(snap.collars.map((c) => c.expiry).sort()[0])}.</p>` : ''}
    ${snap.puts && snap.puts.length ? `<h3>Puts</h3><p>${snap.puts.length} open, on ${int(snap.puts.reduce((a, p) => a + p.shares, 0))} shares.</p>` : ''}
    <h3>What you can do today</h3>
    <p class="gd-muted">The game's own answer for each move, with its reason. Each name opens that tool's section.</p>
    <div class="gd-tw"><table class="gd-table gd-moves"><thead><tr><th scope="col">Move</th><th scope="col">Allowed?</th><th scope="col">Why not</th></tr></thead><tbody>${rows}</tbody></table></div>
    <h3>Coming up</h3><ul>${coming.map((c) => `<li>${c}</li>`).join('')}</ul>`;
}

// ------------------------------------------------------------------ glossary section
function glossaryHTML() {
  const keys = glossaryKeys();
  const letters = [...new Set(keys.map((k) => k[0].toUpperCase().replace(/[^A-Z]/, '#')))];
  const jump = `<nav class="gd-letters" aria-label="Jump to a letter">${letters.map((l) => `<button type="button" class="gd-l" data-l="${l}">${l}</button>`).join('')}</nav>`;
  let cur = '';
  const items = keys.map((k) => {
    const L = k[0].toUpperCase().replace(/[^A-Z]/, '#');
    const head = L !== cur ? `<h3 class="gd-gl-letter" data-letter="${L}">${L}</h3>` : '';
    cur = L;
    const g = GLOSSARY[k];
    return `${head}<div class="gd-gl" id="${slug(k)}"><h4>${esc(k)}</h4><p class="gd-gl-short">${esc(g.short)}</p><p>${esc(g.long)}</p></div>`;
  }).join('');
  return `<p class="gd-muted">${keys.length} terms.</p>${jump}${items}`;
}

// ------------------------------------------------------------------ the reader
function build(root, { mode, live, section, onClose }) {
  const sections = SECTIONS.filter((x) => mode === 'overlay' || !x.live);
  const byId = new Map(sections.map((x) => [x.id, x]));
  let current = byId.has(section) ? section : (mode === 'overlay' && live ? 'right-now' : 'start');
  let backTo = null;
  const index = sections.map((x) => ({ x, text: plain(`${x.title} ${x.lede} ${x.html}`).toLowerCase() }));

  root.innerHTML = `
    <header class="gd-head">
      <div class="gd-titles"><p class="kicker">Player’s guide</p><h1 class="gd-h1" id="gd-h1">Founder’s Five, explained</h1></div>
      <label class="gd-search"><span class="vh">Search the guide and glossary</span>
        <input type="search" placeholder="Search: collar, window, tax…" autocomplete="off" spellcheck="false"></label>
      ${mode === 'overlay' ? '<button type="button" class="btn gd-close" data-a="close">Close<span class="vh"> the guide</span></button>' : ''}
    </header>
    <div class="gd-body">
      <nav class="gd-nav" aria-label="Guide contents">
        ${GROUPS.map((g) => {
          const list = sections.filter((x) => x.group === g);
          return list.length ? `<p class="gd-group">${esc(g)}</p><ul>${list.map((x) => `<li><button type="button" class="gd-navb" data-s="${x.id}">${x.title}</button></li>`).join('')}</ul>` : '';
        }).join('')}
      </nav>
      <label class="gd-pick"><span class="vh">Go to a section</span><select>
        ${GROUPS.map((g) => { const list = sections.filter((x) => x.group === g); return list.length ? `<optgroup label="${esc(g)}">${list.map((x) => `<option value="${x.id}">${esc(plain(x.title))}</option>`).join('')}</optgroup>` : ''; }).join('')}
      </select></label>
      <div class="gd-main" tabindex="-1">
        <article class="gd-article" aria-live="off"></article>
        <aside class="gd-peek" hidden aria-live="polite"></aside>
      </div>
    </div>`;
  const $ = (q) => root.querySelector(q);
  const main = $('.gd-main'), art = $('.gd-article'), peek = $('.gd-peek'), input = $('.gd-search input'), pick = $('.gd-pick select');

  function syncHash(id) {
    if (mode !== 'page') return;
    const h = '#/guide/' + id;
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function show(id, { focus = true, scrollTo = null } = {}) {
    const x = byId.get(id); if (!x) return;
    current = id; closePeek();
    const i = sections.indexOf(x), prev = sections[i - 1], next = sections[i + 1];
    const body = x.live ? rightNowHTML(live && live()) : x.glossary ? glossaryHTML() : x.html;
    art.innerHTML = `
      ${backTo && backTo !== id && byId.get(backTo) ? `<button type="button" class="gd-back" data-s="${backTo}">‹ Back to ${byId.get(backTo).title}</button>` : ''}
      <p class="gd-crumb">${esc(x.group)}</p>
      <h2 class="gd-title" tabindex="-1">${x.title}</h2>
      <p class="gd-lede">${x.lede}</p>
      <div class="gd-content">${body}</div>
      <nav class="gd-pn" aria-label="Previous and next section">
        ${prev ? `<button type="button" class="btn gd-prev" data-s="${prev.id}"><span class="gd-pn-k">Previous</span>${prev.title}</button>` : '<span></span>'}
        ${next ? `<button type="button" class="btn gd-next" data-s="${next.id}"><span class="gd-pn-k">Next</span>${next.title}</button>` : '<span></span>'}
      </nav>`;
    root.querySelectorAll('.gd-navb').forEach((b) => { const on = b.dataset.s === id; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    pick.value = id;
    syncHash(id);
    art.querySelectorAll('.gd-s').forEach((b) => { if (!byId.has(b.dataset.s)) b.replaceWith(document.createTextNode(b.textContent)); });
    if (scrollTo) {
      const t = art.querySelector('#' + scrollTo);
      if (t) { requestAnimationFrame(() => { t.scrollIntoView({ block: 'start' }); t.classList.add('flash'); t.setAttribute('tabindex', '-1'); if (focus) t.focus({ preventScroll: true }); }); return; }
    }
    main.scrollTop = 0;
    if (mode === 'page' && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    if (focus) art.querySelector('.gd-title').focus({ preventScroll: true });
  }
  function openTerm(key) {
    const hit = lookup(key); if (!hit) return;
    peek.hidden = false;
    peek.innerHTML = `<div class="gd-peek-in"><p class="gd-peek-k">Glossary</p><h3>${esc(hit.key)}</h3><p class="gd-gl-short">${esc(hit.short)}</p><p>${esc(hit.long)}</p>
      <div class="gd-peek-a"><button type="button" class="btn sm" data-a="full" data-k="${esc(hit.key)}">Open in the glossary</button><button type="button" class="btn sm" data-a="peek-close">Close</button></div></div>`;
    peek.querySelector('[data-a=peek-close]').focus({ preventScroll: true });
  }
  function closePeek() { if (!peek.hidden) { peek.hidden = true; peek.innerHTML = ''; } }
  function goGlossary(key) {
    backTo = current === 'glossary' ? backTo : current;
    if (current === 'glossary') { const t = art.querySelector('#' + slug(key)); if (t) { closePeek(); t.scrollIntoView({ block: 'start' }); t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash'); return; } }
    show('glossary', { scrollTo: slug(key) });
  }
  function search(q) {
    q = q.trim().toLowerCase();
    if (q.length < 2) { show(current, { focus: false }); return; }
    closePeek();
    const hitsS = index.filter((r) => r.text.includes(q)).map((r) => {
      const at = r.text.indexOf(q), from = Math.max(0, at - 70);
      const snip = (from ? '…' : '') + r.text.slice(from, at + q.length + 90) + '…';
      return { r, snip };
    });
    const alias = lookup(q);   // "margin call", "ltv", "sbloc"...: the glossary's own aliases go first
    const hitsG = [...new Set([...(alias ? [alias.key] : []), ...glossaryKeys().filter((k) => (k + ' ' + GLOSSARY[k].short + ' ' + GLOSSARY[k].long).toLowerCase().includes(q))])];
    const mark = (s) => esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`);
    art.innerHTML = `<p class="gd-crumb">Search</p><h2 class="gd-title" tabindex="-1">Results for “${esc(q)}”</h2>
      ${!hitsS.length && !hitsG.length ? '<p class="gd-lede">Nothing matches. Try a shorter word, such as “tax”, “window” or “loan”.</p>' : ''}
      ${hitsG.length ? `<h3>In the glossary (${hitsG.length})</h3><ul class="gd-results">${hitsG.map((k) => `<li><button type="button" class="gd-res" data-g-full="${esc(k)}"><b>${mark(k)}</b><span>${mark(GLOSSARY[k].short)}</span></button></li>`).join('')}</ul>` : ''}
      ${hitsS.length ? `<h3>In the guide (${hitsS.length})</h3><ul class="gd-results">${hitsS.map(({ r, snip }) => `<li><button type="button" class="gd-res" data-s="${r.x.id}"><b>${esc(plain(r.x.title))}</b><span>${mark(snip)}</span></button></li>`).join('')}</ul>` : ''}`;
    root.querySelectorAll('.gd-navb').forEach((b) => b.classList.remove('on'));
    main.scrollTop = 0;
  }

  root.addEventListener('click', (e) => {
    const el = e.target.closest('button'); if (!el || !root.contains(el)) return;
    if (el.dataset.a === 'close') { onClose && onClose(); return; }
    if (el.dataset.a === 'peek-close') { closePeek(); return; }
    if (el.dataset.a === 'full') { goGlossary(el.dataset.k); return; }
    if (el.dataset.gFull) { input.value = ''; goGlossary(el.dataset.gFull); return; }
    if (el.dataset.g) { openTerm(el.dataset.g); return; }
    if (el.dataset.l) { const h = art.querySelector(`.gd-gl-letter[data-letter="${el.dataset.l}"]`); if (h) h.scrollIntoView({ block: 'start' }); return; }
    if (el.dataset.s) {
      if (el.classList.contains('gd-back')) backTo = null;
      else if (!el.classList.contains('gd-navb') && !el.closest('.gd-pn')) backTo = current;
      else backTo = null;
      input.value = '';
      show(el.dataset.s);
    }
  });
  pick.addEventListener('change', () => { backTo = null; input.value = ''; show(pick.value); });
  let tmr = 0;
  input.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => search(input.value), 120); });
  const clearSearch = () => { if (!input.value) return false; input.value = ''; show(current, { focus: false }); input.focus(); return true; };
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && clearSearch()) { e.preventDefault(); e.stopPropagation(); } });
  show(current, { focus: false });
  return { clearSearch: () => (document.activeElement === input ? clearSearch() : false), closePeek: () => { if (peek.hidden) return false; closePeek(); return true; }, focusStart: () => art.querySelector('.gd-title')?.focus({ preventScroll: true }) };
}

/** Overlay over the game. live: () => {snap, label, seat, cardLabel, watch, houseOn, houseDone}. Resolves on close. */
export function openGuide({ section, live } = {}) {
  return new Promise((resolve) => {
    const node = document.createElement('div');
    node.className = 'guide';
    node.setAttribute('role', 'dialog'); node.setAttribute('aria-modal', 'true'); node.setAttribute('aria-labelledby', 'gd-h1');
    let close = null, api = null;
    const finish = () => { if (!close) return; const c = close; close = null; c(); resolve(); };
    api = build(node, { mode: 'overlay', live, section, onClose: finish });
    close = mount(node, { onEscape: () => { if (api.clearSearch() || api.closePeek()) return; finish(); } });
    node.parentElement.classList.add('guide-overlay');
    api.focusStart();
  });
}

/** The #/guide page. */
export function renderGuidePage(el, { section } = {}) {
  el.innerHTML = '<div class="guide page"></div>';
  build(el.firstElementChild, { mode: 'page', section });
}
