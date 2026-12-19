// Founder's Five: the Player's Guide content. Plain ES module, no dependencies beyond the glossary.
//
//   SECTIONS  [{id, group, title, lede, html}]   html is trusted, written here; terms link to the glossary with t().
//   GROUPS    display order of the groups in the contents list.
//
// Copy rules: plain, second person, no advice. A strategy is described by what it protects, what it costs and when it is
// blocked, never by whether to use it. Every number here is an engine constant (engine/sim.js, engine/loan.js) or a stated
// game term; the guide-coverage test checks the tool, seal and glossary lists against the engine.
import { lookup } from './glossary.js';

const escA = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** A word that opens its glossary entry. Unknown keys render as plain text, so a typo cannot break the page. */
export function t(key, label) {
  const hit = lookup(key);
  const text = label == null ? key : label;
  if (!hit) return text;
  return `<button type="button" class="gd-t" data-g="${escA(hit.key)}" title="${escA(hit.short)}">${text}</button>`;
}
/** A link to another guide section. */
export const s = (id, label) => `<button type="button" class="gd-s" data-s="${escA(id)}">${label}</button>`;
const box = (kind, title, body) => `<aside class="gd-box ${kind}"><p class="gd-box-h">${title}</p>${body}</aside>`;
const dl = (rows) => `<dl class="gd-dl">${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
// Tables of four or more columns stack into one card per row on a phone (guide.css); each cell carries its column name.
const lbl = (h) => escA(String(h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'));
const table = (head, rows, cls = '') => `<div class="gd-tw"><table class="gd-table ${cls}${head.length >= 4 ? ' stack' : ''}"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-label="${lbl(head[i])}">${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

export const GROUPS = ['Start here', 'The screen', 'How a card runs', 'The seven tools', 'Popups and decisions', 'Strategy', 'Scoring', 'Reference'];

// A tool section always answers the same eight questions in the same order, so a reader can compare tools.
function tool({ id, title, lede, plain, good, cost, rules, screen, example, links }) {
  return {
    id, group: 'The seven tools', title, lede,
    html: `
      <h3>In plain words</h3>${plain}
      <h3>What it is good for</h3>${good}
      <h3>What it costs you, and the risks</h3>${cost}
      <h3>The rules, and when it is blocked</h3>${rules}
      <h3>How to use it on screen</h3>${screen}
      <h3>A worked example</h3>${example}
      <h3>How it works with the other tools</h3>${links}`,
  };
}

export const SECTIONS = [
  // ------------------------------------------------------------------ Start here
  {
    id: 'start', group: 'Start here', title: 'What this game is, and how you win',
    lede: 'You own $100 million of one company on the day it goes public. You cannot sell most of it yet. Your job is to carry your family through five years.',
    html: `
      <h3>The situation</h3>
      <p>A company has just had its ${t('IPO')}. You worked there early, so you hold about $100 million of its stock: the game divides $100 million by the ${t('Offer price')} to get your share count. Your family also has $3 million in cash and spends $2 million a year.</p>
      <p>Almost all of your family's wealth is one stock. That is a ${t('Concentrated position')}. If the company does well you get richer; if it falls by half, so does your family. Real IPO stocks often do fall: the SpaceX card fell 49% from its peak before the first shares were released.</p>
      <p>You cannot simply sell on day one. Your shares are under a ${t('Lockup')}: they unlock in slices, called ${t('Tranche', 'tranches')}, on dates written in the company's ${t('Prospectus (424B4)', 'prospectus')}. Even after they unlock, you may sell only while the company's ${t('Trading window')} is open.</p>
      <h3>What you do</h3>
      <p>Time runs on its own, one ${t('Trading day')} at a time, using the stock's real prices. You pause whenever you like. As shares unlock you get seven tools, the same ones a private bank offers a wealthy client:</p>
      <ul>
        <li>${s('tool-stock', 'Stock')}: sell shares.</li>
        <li>${s('tool-plan', '10b5-1 Plan')}: a schedule that sells for you every month, even when the window is shut.</li>
        <li>${s('tool-collar', 'Collar')}: a floor under your shares paid for by a cap above them.</li>
        <li>${s('tool-credit', 'Credit Line')}: borrow against your shares instead of selling them.</li>
        <li>${s('tool-cash', 'Cash &amp; Index')}: where money waits, and an index fund that spreads it across 500 companies.</li>
        <li>${s('tool-put', 'Put')}: insurance on your shares that you pay for up front.</li>
        <li>${s('tool-exchange', 'Exchange Fund')}: swap shares for a slice of a diversified pool without selling.</li>
      </ul>
      <h3>How you win</h3>
      <p>There is no single right answer, no letter grade and no combined score. When the card ends you see four numbers, for you and for three rival bots that played the same card with fixed rules:</p>
      ${dl([
        [t('After-tax family wealth'), 'What your family ended with after every tax, plus what it spent. The big number.'],
        [t('Sharpe ratio'), 'How much return you got for each unit of ups and downs. Higher is smoother.'],
        [t('Max drawdown'), 'Your worst fall from a high point. Smaller is safer.'],
        [t('IRR', 'After-tax IRR'), 'Your yearly rate of return, after tax, counting when money came and went.'],
      ])}
      <p>You "beat" a rival by winning at least three of the four. The interesting part is that the four pull against each other: the path with the most wealth is often the bumpiest. See ${s('scoring', 'How the score works')}.</p>
      ${box('note', 'This is a replay, not advice', '<p>Every card is a real stock\'s real history. Nothing in the game says what to do with any stock today. Some rules are simplified "game terms"; the guide says which.</p>')}`,
  },
  {
    id: 'basics', group: 'Start here', title: 'Ten ideas to know first',
    lede: 'Never invested? These ten ideas, in plain words, are enough to follow everything else in this guide.',
    html: `
      <ol class="gd-ideas">
        <li><b>A share is a small piece of a company.</b> Its price changes every trading day. You own a lot of shares of one company, so your wealth moves with that one price.</li>
        <li><b>An ${t('IPO')} is the day a company starts trading on the stock market.</b> The ${t('Offer price')} is what big investors paid the night before. The game starts on that first day.</li>
        <li><b>Your shares are locked at first.</b> You promised not to sell them for a while (the ${t('Lockup', 'lockup')}). They unlock in slices on set dates. In this game an unlocking is called a <i>release</i>.</li>
        <li><b>You may trade only in the open window.</b> Around each quarterly earnings report the company shuts its ${t('Trading window', 'trading window')} so insiders cannot trade on secrets. Roughly two months open, one month shut, every quarter.</li>
        <li><b>Profit on a sale is taxed.</b> Your ${t('Capital gain', 'gain')} is the sale price minus what the shares cost you (your ${t('Basis', 'basis')}). Your shares cost almost nothing, so nearly the whole price is gain, taxed at 23.8%. The tax comes due whether you sell during the game or not: at the end the score charges it on whatever you still hold. So selling does not create the tax; it only makes you pay it sooner.</li>
        <li><b>Spreading money out lowers risk.</b> One company can halve; 500 companies together rarely do. ${t('Diversification')} means moving money from your one stock into many, for example into the ${t('Index fund', 'index fund')}. Your ${t('Exposure', 'exposure')} is how much of your wealth rides on the one stock.</li>
        <li><b>A ${t('Hedge', 'hedge')} is protection without selling.</b> A ${t('Put', 'put')} is like insurance: if the price falls below a set level (the ${t('Strike', 'strike')}), it pays you the difference. You pay for it up front (the ${t('Premium', 'premium')}). A ${t('Call', 'call')} is the opposite: if you sell one, you must pay out whatever the price rises above its strike. A collar is one of each: the call you sell pays for the put you buy.</li>
        <li><b>You can borrow against your shares.</b> The shares are ${t('Collateral', 'collateral')}, like a house for a mortgage. Borrowing is not selling, so there is no tax. But if the price falls, the bank can demand money back (a ${t('Maintenance call', 'maintenance call')}, often called a margin call), and if you cannot pay, it sells your shares. Borrowing makes gains and losses bigger: that is ${t('Leverage', 'leverage')}.</li>
        <li><b>Cash you can reach matters.</b> Your family spends $2 million a year. Money that can pay bills today is ${t('Liquidity', 'liquid')}. Locked, collared, pledged and exchange-fund shares cannot pay bills.</li>
        <li><b>Wealth is not the only score.</b> The game also measures how bumpy the ride was (${t('Sharpe ratio')}) and your worst fall (${t('Max drawdown', 'max drawdown')}). The path that ends richest is often the scariest one along the way.</li>
      </ol>
      <p class="gd-muted">The glossary also has technical entries (Black-Scholes, volatility, skew, rule numbers and filing names). They are there for the curious and for checking the game; you do not need them to play.</p>
      ${box('note', 'Four words with two meanings', `<ul>
        <li><b>Release:</b> shares unlocking from the lockup. An <i>earnings release</i> is something else: the company's quarterly report, which closes the trading window.</li>
        <li><b>Seal:</b> a wax seal on your certificate stands for one lockup slice (filled is locked, broken is released). <i>Seals</i> in the drawer and on the scoreboard are the game's twelve achievements.</li>
        <li><b>Call:</b> a call option (part of a collar), or a <i>maintenance call</i> from the bank about your loan.</li>
        <li><b>Index:</b> the index fund (500 companies), or <i>indexed</i> prices on blind cards, where the offer price is shown as 100.</li>
      </ul>`)}`,
  },
  {
    id: 'first-minutes', group: 'Start here', title: 'Your first five minutes',
    lede: 'A step-by-step walk through a first run, so nothing on screen is a surprise.',
    html: `
      <ol class="gd-steps">
        <li><b>Pick a card.</b> On the title screen, <i>Play SpaceX (live)</i> plays a short, named card. <i>Deal a blind IPO</i> plays five years of a hidden company. <i>Watch a finished run</i> shows a bot playing SpaceX at 8x speed, which is a good way to see every popup once without deciding anything.</li>
        <li><b>Pick a seat.</b> Start as the <i>Early engineer</i>. The <i>Founder-CEO</i> seat opens after you finish one engineer run and adds extra rules. See ${s('seats', 'The two seats')}.</li>
        <li><b>Read the five intro cards.</b> They show the clock, the seals, the window, spending and the rivals. Press <i>Start the clock</i>.</li>
        <li><b>The clock is paused at first.</b> Press the play button in the rail (or Space). Pick 1x, 2x or 4x speed.</li>
        <li><b>Nothing can be done yet.</b> Every share is locked, so most tabs show a wax seal. You can still watch the price, your net worth and the rivals. The Stock tab's <i>Run to the ... release</i> button skips ahead at 4x.</li>
        <li><b>The first release.</b> A card pops up: a seal breaks and part of your shares become free. Five tools unlock at once and a short lesson for each appears. The clock waits for you.</li>
        <li><b>Make a first move, or none.</b> The five new tabs are the 10b5-1 Plan, Collar, Credit Line, Put and Exchange Fund (Stock and Cash were open from day one); selling on the Stock tab also becomes possible, which is why the release card lists six moves. The card also says which release this is, such as <i>Release 1 of 8</i>. If the window is open you can sell, adopt a plan, set a collar or a put, or contribute to the exchange fund. Pledging for a loan works in any window. Doing nothing is also a choice; The Holder is close to it (it sells only what bills and the house need).</li>
        <li><b>Keep going.</b> Popups stop the clock for each release, each window that opens after new shares were released, a plan going live, a collar expiring, a maintenance call and, on five-year cards, the house in month 18. After any popup the clock stays paused so you can look around.</li>
        <li><b>The end.</b> The scoreboard shows your four numbers against the rivals, a debrief of what each tool did, your seals, and on blind cards the company's name.</li>
      </ol>
      ${box('tip', 'Lost at any point?', `<p>Open this guide with the <b>Guide</b> button beside the tabs. In a game it opens on ${s('right-now', 'Right now')}, which lists what you can and cannot do today and why. The <b>?</b> button gives the short lesson for whichever tab is open.</p>`)}`,
  },
  {
    id: 'right-now', group: 'Start here', title: 'Right now in your game', live: true,
    lede: 'Only in a running game: today\'s date, the window, your shares, and which moves are open, each with the game\'s own reason.',
    html: `<p class="gd-muted">Open this guide from inside a game to see your live position here.</p>`,
  },

  // ------------------------------------------------------------------ The screen
  {
    id: 'screen-rail', group: 'The screen', title: 'The rail: your position at a glance',
    lede: 'The dark column on the left (at the top on a phone) shows the clock, your shares, your net worth and your rivals.',
    html: `
      ${dl([
        ['Clock', 'The date (or <i>Day N</i> on a blind card), the play/pause key and the speed keys. The line under it says why the clock is stopped: <i>Paused. Press play</i> (you paused it), <i>Paused while a card is open</i>, or <i>Paused. A maintenance call needs an answer</i>.'],
        ['Year bar', 'How far through the card you are. The marks on it are the lockup release dates.'],
        ['Window lamp', 'Green with <i>Window open</i> when you may trade, red with <i>Window closed</i> during a blackout, with the date it changes. See ' + t('Trading window') + '.'],
        ['Certificate of shares', 'Your stake drawn as a share certificate. The number is how many shares you hold. Below it, one wax seal per release: a filled seal is still locked, a broken ring is released. The line under the seals counts free and locked shares, and stamps appear for collars, pledges and the exchange fund.'],
        ['Net worth', 'The big number is your ' + t('Net worth after tax') + '. On day one it is already well below the market value of your stake, because it subtracts the tax built into the shares (on SpaceX the stock closed its first day at $160.95, well above the $135 offer price, so the stake was worth about $119 million at the market and about $94 million after tax). The <i>Wealth / Profit</i> switch flips it to ' + t('Profit after tax') + ', the change since day one. The line under it shows the other figure.'],
        ['Cash', 'Money in your cash account. It earns the ' + t('Treasury bill rate') + ' and pays your family\'s bills.'],
        ['Rivals', 'The Holder, The Seller and The Playbook, playing the same card and seat at the same time. During play they are ranked by one number, net worth after tax, with each one\'s gap to you. At the end, "beating" a rival is judged on four measures instead (see Scoring), so the live rank and the final verdict can differ. On a phone, tap <i>Rivals</i> to open the list.'],
        ['Seals drawer', 'The twelve ' + t('Seals', 'seals') + ' (achievements), which you have, and how to earn each.'],
        ['Holdings drawer', 'Every part of your net worth: shares, collars, puts, index fund, exchange fund, cash, loan, unpaid tax, and net worth before and after tax.'],
        ['Rules drawer', 'The seven rules the game enforces, one line each: the lockup, the trading window, the 10b5-1 plan, Rule 144 (founder), the credit line, the collar band, and tax. A link goes to the Method page (also in the footer), where each rule has its source.'],
      ])}
      ${box('note', 'Why net worth does not drop when you sell', `<p>The rail counts the tax built into your shares every day, sold or not. When you sell, that tax moves from "owed if you sold" to "owed this quarter", so the number barely moves (only the 0.25% ${t('Sale cost', 'sale cost')} comes off). What a sale changes is your <i>risk</i>: the money no longer rides on one company.</p><p>That is also why rivals drift apart. On the day The Seller sells, its net worth barely moves; but from then on its sold shares no longer follow the stock. If the price later rises, it falls behind a holder; if the price falls, it pulls ahead.</p>`)}`,
  },
  {
    id: 'screen-paper', group: 'The screen', title: 'The paper panel: tabs, popups and news',
    lede: 'The light panel on the right holds the seven tool tabs and everything that happens to you.',
    html: `
      ${dl([
        ['Tabs', 'Stock, 10b5-1, Collar, Credit, Cash, Put, Exchange. Stock and Cash open on day one. The other five show a wax seal and the date of your next release until your first shares are free, because locked shares cannot be planned, hedged, pledged or contributed.'],
        ['? button', 'The short lesson for the tab that is open, three cards, with a <i>Why it matters</i> deck behind it.'],
        ['Guide button', 'This guide. It pauses the clock while it is open.'],
        ['Stock chart', 'The closing price since the first trade, the offer price line, release marks, shaded closed windows, collar bands, tax payments and margin calls. The key under the chart names each mark.'],
        ['Moment cards', 'A release, a window opening or a plan going live appears as a card over the panel. Press <i>Continue</i> (or Space) to carry on.'],
        ['Decision popups', 'The house and a collar expiry open a centered popup with choices. You must pick one; Escape does not close it.'],
        ['Maintenance call banner', 'A red banner across the top of the panel with the amount to post, the deadline and three buttons. See ' + s('margin', 'Maintenance call') + '.'],
        ['Toasts', 'Small notes that slide in: a plan sale, a tax payment, a window closing, a dividend, a seal earned, or why a move was refused.'],
        ['News ticker', 'The bottom line. Headlines from the period, anonymized on blind cards. They say what the market heard; they are not hints.'],
      ])}
      ${box('tip', 'Every greyed-out button says why', '<p>When a move is not allowed, the button stays visible and the reason sits beside it, often with the date it becomes possible: <i>Window closed until Feb 4</i>, <i>Locked by the lockup until Aug 6</i>, <i>Cooling-off: plan trades from Nov 23</i>. ' + s('why-blocked', 'Why can\'t I...?') + ' explains every reason the game gives.</p>')}`,
  },
  {
    id: 'controls', group: 'The screen', title: 'The clock and the controls',
    lede: 'How time moves, how to stop it, and every keyboard shortcut.',
    html: `
      <h3>Time</h3>
      <p>One step of the clock is one trading day. Every move you make happens at that day's ${t('Close', 'closing price')}. You can act whenever the clock is paused, and also while it runs.</p>
      ${table(['Card', '1x', '2x', '4x'], [
        ['SpaceX (a few months, one more trading day each night)', '1.2 seconds a day', '0.6 s', '0.3 s'],
        ['Blind card (1,260 trading days)', '0.36 s a day, about 7.5 minutes', 'about 3.8 minutes', 'about 1.9 minutes'],
        ['Watch a finished run', 'runs at 8x', '', ''],
      ])}
      <h3>When the clock stops by itself</h3>
      <ul>
        <li>Each lockup release.</li>
        <li>A trading window opening, when shares were released since the last window card.</li>
        <li>A 10b5-1 plan going live.</li>
        <li>A forced sale by the bank.</li>
        <li>A tool's first lesson.</li>
        <li>A maintenance call, the house, or a collar expiry (these need an answer).</li>
      </ul>
      <p>After any popup closes the clock stays paused, so you can look at what changed. Press play to go on.</p>
      <h3>Keys</h3>
      ${table(['Key', 'What it does'], [
        ['Space', 'Pause or resume. When a moment card is showing, Space continues past it.'],
        ['1 to 7', 'Open a tab: 1 Stock, 2 10b5-1, 3 Collar, 4 Credit, 5 Cash, 6 Put, 7 Exchange.'],
        ['Left and right arrows', 'Move between tabs when a tab has focus, and between lesson cards.'],
        ['Escape', 'Close a lesson or this guide. Decisions cannot be escaped.'],
        ['Enter', 'Next lesson card.'],
      ])}`,
  },

  // ------------------------------------------------------------------ How a card runs
  {
    id: 'timeline', group: 'How a card runs', title: 'What happens, and when',
    lede: 'The calendar of a card: what the game does on its own every day, month and quarter.',
    html: `
      ${table(['When', 'What happens'], [
        ['Day one', 'You hold every share, all locked. Cash is $3 million.'],
        ['Every trading day', 'The price moves to that day\'s real close. Cash earns interest. Open collars, puts, the index fund and the exchange fund are revalued. A loan accrues interest.'],
        ['First trading day of each month', 'Your family spends $166,667. A running 10b5-1 plan sells. Loan interest is added to the loan.'],
        ['Release dates', 'A slice of locked shares becomes free. The first release also unlocks five tools.'],
        ['Before each earnings release', 'The trading window closes 30 calendar days before and reopens at the start of the second trading day after. Roughly two months open, one closed, each quarter.'],
        ['Last trading day of each quarter', 'Tax on the quarter\'s net gains is paid.'],
        ['Collar or put expiry', 'It settles in cash; the gain or loss is taxed. A collar asks whether to roll.'],
        ['Month 18 (five-year cards)', 'The house: $10 million is due.'],
        ['Whenever the loan passes 35% of the pledged value', 'A maintenance call.'],
        ['The last day', 'The card ends. Tax on every gain you never realized is charged in the score, and the scoreboard opens.'],
      ])}
      <h3>Releases</h3>
      <p>Each card has its own ladder from its prospectus. A tranche can unlock on a calendar date, a number of days after the IPO, a number of trading days after an earnings release, or only if the price stays high enough. Some details worth knowing:</p>
      <ul>
        <li>A price-based tranche that never meets its test does not release early. Those shares wait for the last release, and the year bar shows that seal as void.</li>
        <li>On some cards an early tranche comes with a short employee sale window. Shares not sold in it lock again until the next release; the popup says so. A sale in that window still needs the trading window to be open.</li>
        <li>The Stock tab and the sealed tabs always show the next release date and its size.</li>
      </ul>
      <h3>Money in and money out</h3>
      <p>Monthly spending and quarterly tax are paid in this order: <b>cash, then the index fund</b> (a withdrawal, which can realize a taxed gain), <b>then the credit line</b> if you have pledged shares with room to borrow, <b>then the ${t('Overdraft', 'overdraft')}</b> at SOFR plus 4%. Two exceptions: the house's cash choice skips the credit line (anything short goes on the overdraft), and a put premium uses only cash and the index fund. Money that comes in (a sale, a settlement, a dividend) pays off the overdraft first, then lands in cash. Nothing is moved into the index fund unless you do it.</p>`,
  },
  {
    id: 'seats', group: 'How a card runs', title: 'The two seats',
    lede: 'Who you are changes which securities laws apply to you.',
    html: `
      ${table(['', 'Early engineer', 'Founder-CEO'], [
        ['Who', 'An employee, not an officer. Held the shares more than a year.', 'An ' + t('Officer and director', 'officer and director') + ', so an ' + t('Affiliate', 'affiliate') + '.'],
        ['Lockup and window', 'Yes', 'Yes, the same'],
        ['10b5-1 cooling-off', '30 days', 'The later of 90 days or 2 business days after the 10-Q or 10-K for the quarter you adopt in, at most 120 days'],
        ['Earliest sale', 'Your first release, in an open window', 'Also no sale before IPO day 91 (Rule 144 needs the company to have been reporting to the SEC for 90 days)'],
        [t('Rule 144') + ' volume cap', 'Does not apply', 'In any rolling three months, no more than the greater of 1% of shares outstanding or the average weekly volume of the prior four weeks'],
        ['How to unlock', 'Open from the start', 'Finish one engineer run on any card. On SpaceX the founder\'s shares are locked until June 2027, so the founder plays a five-year card instead'],
      ])}
      <p>For the founder, the cap applies to plan sales too: a plan sells what the cap allows and no more. A refused sale says when room returns.</p>`,
  },
  {
    id: 'cards', group: 'How a card runs', title: 'Live card and blind cards',
    lede: 'Two kinds of card, built for different lessons.',
    html: `
      <h3>SpaceX, the ${t('Live card', 'live card')}</h3>
      <p>Named, from its June 2026 IPO to the latest close, one more trading day each night. It is short, so it is about the lockup ladder and the first months after an IPO. Its scores are not comparable with five-year cards. There is no house event. On its latest day, collars are priced from real listed options, and the Collar tab has a ${t('Street check', 'Street check')}.</p>
      <h3>${t('Blind card', 'Blind cards')}</h3>
      <p>Six real US IPOs from 2019 to mid-2021 that raised at least $1 billion, drawn by a seeded random draw. Each plays 1,260 trading days, about five years. To stop hindsight helping you:</p>
      <ul>
        <li>The name is hidden; the certificate says <i>sealed</i>.</li>
        <li>Prices are indexed so the offer price is 100. Returns are exactly the real ones.</li>
        <li>Dates read <i>Day 1</i> to <i>Day 1,260</i>. Headlines are anonymized.</li>
      </ul>
      <p>The ${t('Reveal', 'reveal')} at the end names the company. <i>Deal a blind IPO</i> goes to the next card in this browser's rotation.</p>`,
  },
  {
    id: 'money', group: 'How a card runs', title: 'Cash, spending and tax',
    lede: 'The three forces that work on your wealth whatever you do.',
    html: `
      <h3>Spending</h3>
      <p>${t('Family spending')} is $2 million a year, $166,667 on each month's first trading day. Your $3 million of cash covers about 18 months. After that, unless you have sold, borrowed or moved money, bills fall to the credit line or the overdraft. Every rival spends the same, and the score adds spending back, so spending is never "wasted" in the score; running out of cash only costs you through the interest and forced choices that follow.</p>
      <h3>Tax</h3>
      ${dl([
        ['Rate', '23.8% on every gain (the 20% top federal ' + t('Long-term capital gains', 'long-term rate') + ' plus 3.8% net investment income tax). No state tax.'],
        ['Your basis', 'Your shares cost you 1% of the offer price (an indexed $1 on blind cards). So nearly the whole price of every share is taxable gain. See ' + t('Basis') + '.'],
        ['What is taxed', 'Sales, plan sales, forced sales, collar and put settlements, index fund withdrawals and dividends. Losses offset gains realized anywhere in the card, but tax already paid is never refunded.'],
        ['When it is paid', 'On the last trading day of each quarter. Until then it shows as tax owed.'],
        ['What is never escaped', 'At the end, the score charges 23.8% on every gain you still hold: shares, the index fund and the exchange fund. So holding delays tax but does not avoid it.'],
      ])}
      ${box('example', 'One sale, in numbers', `<p>You sell 100,000 shares at $150 on a blind card. Proceeds $15,000,000. Sale cost 0.25%: $37,500. Basis $1 a share: $100,000. Gain: $14,862,500. Tax at 23.8%: $3,537,275, paid at quarter end. You keep about $11.4 million in cash.</p><p>Your net worth after tax hardly moves, because the rail already counted that tax. What changed is that $11.4 million no longer depends on one company.</p>`)}
      <h3>Interest</h3>
      ${table(['Money', 'Rate'], [
        ['Cash', 'The one-month Treasury yield, each real day (earns)'],
        ['Index fund', 'The S&amp;P 500 with dividends (rises and falls)'],
        ['Credit line', 'SOFR + 2.00% (costs)'],
        ['Overdraft', 'SOFR + 4.00% (costs)'],
        ['Exchange fund', 'The S&amp;P 500 with dividends, less 1% a year'],
      ])}`,
  },

  // ------------------------------------------------------------------ The seven tools
  tool({
    id: 'tool-stock', title: 'Stock: selling shares',
    lede: 'The simplest move: turn free shares into cash at today\'s close.',
    plain: `<p>You choose how many free shares to sell. They sell at today's closing price. The money, less a 0.25% cost, lands in your cash account. Tax on the gain is added to this quarter's bill.</p>`,
    good: `<ul><li>It is the only way to fully end your exposure to the company for those shares. If the stock later halves, the money you sold is safe.</li><li>It raises cash for spending and the house without debt.</li><li>Sold money can go into the ${t('Index fund', 'index fund')}, which is the most direct way to ${t('Diversification', 'diversify')}.</li></ul>`,
    cost: `<ul><li>You give up all future gains on the shares you sold.</li><li>The 0.25% ${t('Sale cost', 'sale cost')}.</li><li>Tax is due this quarter instead of later. The total tax is about the same as holding to the end, but paying it sooner leaves less money compounding.</li><li>Selling all at once bets everything on one day's price. Selling in pieces averages many prices.</li></ul>`,
    rules: `<ul><li>Only ${t('Free shares', 'free shares')}: not locked, collared, pledged or in the exchange fund. (One exception: during a maintenance call, <i>Sell shares now</i> sells free shares first, then pledged ones.)</li><li>Only while the ${t('Trading window')} is open.</li><li>Founder: not before IPO day 91, and within the Rule 144 volume cap.</li><li>Any whole number of shares; there is no minimum.</li><li>On some cards an early tranche comes with a short employee sale window: those shares stay free only for a few days and then lock again until the next release. That window does not override the trading window; a sale still needs both.</li></ul>`,
    screen: `<p>The Stock tab shows the chart, a bar of where your shares are (free, locked, collared, pledged, in the exchange fund, sold), the offer price and today's close. Type a number in <i>Shares to sell</i> or press <b>MAX</b>, then <b>Sell shares at today's close</b>. <i>Sale details</i> shows what you receive, the cost and the tax.</p>`,
    example: `<p>At a release you have 200,000 free shares and the close is $120. Selling 50,000 brings in $6,000,000 less $15,000 cost. The gain is $5,935,000; tax of about $1.41 million is paid at quarter end. About $4.57 million is left, a little over two years of family spending, and the other 150,000 free shares keep their upside.</p>`,
    links: `<ul><li>Proceeds sit in cash until you deposit them in the index fund (Cash tab).</li><li>Collared, pledged and contributed shares cannot be sold; unwind, unpledge or wait first.</li><li>A 10b5-1 plan sells for you on a schedule, including when the window is closed.</li><li>During a maintenance call, <i>Sell shares now</i> sells to pay down the loan.</li></ul>`,
  }),
  tool({
    id: 'tool-plan', title: '10b5-1 Plan: selling on autopilot',
    lede: 'A written schedule, set up in advance, that sells a fixed share of your free stock every month.',
    plain: `<p>You choose a percentage (2%, 5% or 10%) and a length (6, 12 or 18 months). After you adopt it there is a ${t('Cooling-off', 'cooling-off')} wait. The first sale happens on the first trading day after the cooling-off ends; after that the plan sells on the first trading day of each month. Each sale is that percentage of whatever shares are free that day.</p>`,
    good: `<ul><li>It is the only way you can choose to sell while the window is closed. (A bank's forced sale also ignores the window, but that is not your choice.) Windows close about a month every quarter, often right after big news.</li><li>It takes timing out of your hands, so a bad week cannot freeze you and a good week cannot tempt you to wait.</li><li>It spreads sales over many prices.</li><li>In real life it gives an insider a defense against insider-trading claims, which is why ${t('Insider', 'insiders')} use it.</li></ul>`,
    cost: `<ul><li>Flexibility: you cannot change the amount. Cancelling and adopting again starts a new cooling-off.</li><li><b>While a plan is adopted, you cannot open a new collar or put.</b> The plan's legal protection depends on the sales being fixed in advance; a new hedge on the same stock would change your real exposure after the fact, so the rule (Rule 10b5-1(c)(1)(i)(C)) says it voids the protection. Collars already open keep running.</li><li>It sells at whatever the price is that day, including after a crash.</li><li>Every sale is taxed and pays the 0.25% cost.</li></ul>`,
    rules: `<ul><li>Adopt only in an open window.</li><li>One plan at a time.</li><li>Cooling-off: 30 days for the engineer; for the founder the later of 90 days or 2 business days after the next quarterly or annual report, at most 120.</li><li>It sells only free shares. With nothing new released, each month's sale shrinks because it is a percentage of what is left. A month with no free shares still counts as one of the plan's sales.</li><li>The length counts sales, not calendar time from adoption: a 12-month plan makes 12 monthly sales, starting after the cooling-off.</li><li>Founder: sales stay within the Rule 144 cap.</li></ul>`,
    screen: `<p>The 10b5-1 tab: pick <i>Sell each month</i> (2, 5 or 10%) and the length, read the date the first sale can happen, and press <b>Adopt a plan</b>. The tab then shows <i>Cooling-off</i> or <i>Plan live</i>, every sale so far, and <b>Cancel plan</b>. A popup announces when it goes live; each sale shows as a toast.</p>`,
    example: `<p><b>Timing:</b> an engineer adopts a plan on October 10. The cooling-off ends 30 days later, on November 9, so the first sale is at the close of the first trading day on or after November 9. The second sale is on the first trading day of December, and so on.</p>
      <p><b>Choosing the settings:</b> the percentage sets the speed and the length sets how long it keeps going. 2% for 6 months is a toe in the water; 10% for 18 months sells most of what is free. Because each sale is a percentage of the shares free that day, new releases during the plan make the sales larger.</p>
      <p>With no new releases, a 5% plan for 18 months sells about 60% of the shares free at the start (0.95 to the 18th power is about 0.40 left). A 10% plan for 12 months sells about 72%. New releases make later sales bigger.</p>`,
    links: `<ul><li>Blocks new collars and puts while adopted; the credit line, index fund and exchange fund are unaffected.</li><li>It sells only free shares, so collared, pledged and contributed shares are safe from it.</li><li>The Seller runs a 10% plan; The Playbook runs a 5% plan once its first collar is set.</li></ul>`,
  }),
  tool({
    id: 'tool-collar', title: 'Collar: a floor paid for by a cap',
    lede: 'Protect shares from a crash without selling them and without paying anything up front.',
    plain: `<p><b>The short version:</b> pick some shares and a range, say $85 to $130 when the stock is $100. Until the collar ends, those shares are worth at least $85 and at most $130 each, whatever the stock does. It costs nothing up front.</p>
      <p><b>How it works:</b> a ${t('Zero-cost collar')} is two ${t('Option', 'options')} on the same shares. You buy a ${t('Put', 'put')} below today's price: that is your ${t('Floor', 'floor')}. You sell a ${t('Call', 'call')} above today's price: that is your ${t('Cap', 'cap')}. The game sets the cap so the call you sell pays exactly for the put, so it costs nothing today. At expiry: below the floor you are paid the difference; above the cap you pay the difference; in between nothing happens.</p>`,
    good: `<ul><li>Protection against a crash on shares you are not ready, or not allowed, to sell.</li><li>No sale, so no tax when you set it up, and you keep the shares.</li><li>Nothing to pay up front.</li><li>It narrows the range of outcomes, which tends to help Sharpe and drawdown.</li></ul>`,
    cost: `<ul><li>Every dollar above the cap, for the life of the collar.</li><li>Collared shares cannot be sold until it ends. Unwinding early settles the collar at its model value and charges a fee of 1% of the collared shares' value.</li><li>The settlement at expiry is taxed.</li><li>If the stock rises far above the cap, its ${t('Mark', 'mark')} goes negative: you would owe money if it settled then.</li><li>A volatile stock can push the cap only a little above today's price.</li></ul>`,
    rules: `<ul><li>Free shares only; ${t('Locked shares', 'locked shares')} cannot be hedged.</li><li>Open window only, no 10b5-1 plan adopted, and 20 trading days of price history.</li><li>Floor 80%, 85% or 90% of today's close. Length 6, 12 or 24 months.</li><li>The cap must be at least 110% of today's price (a game term standing in for the ${t('Constructive sale', 'constructive sale')} risk: a band so tight that almost no risk is left can be taxed as if you had sold). If at your chosen floor the cap would come out below 110%, the quote says so and the collar is refused; a lower floor makes the put cheaper, so the cap rises.</li><li>You can hold several collars at once, on different shares.</li><li>Cash-settled at expiry.</li></ul>`,
    screen: `<p>The Collar tab: pick <i>Shares to collar</i> (or a quick size), the <i>Floor, % of price</i> and the length. The <i>Live collar quote</i> shows the floor, the solved cap and the model value. The quote updates as you change each setting, so you can compare caps before committing: a lower floor buys a higher cap. Press <b>Set a collar</b>. <i>Your collars</i> lists each one with its band, end date, today's mark and an unwind button. On SpaceX, the Street check compares the model cap with the cap listed options imply.</p>`,
    example: `<p>Stock at $100, floor 85%, the cap comes out at $130. At expiry: at $60 the put pays $25 a share, so you still have $85. At $160 you pay $30, so you keep $130. Anywhere from $85 to $130, nothing changes hands.</p>`,
    links: `<ul><li>Cannot be opened while a 10b5-1 plan is adopted, and a collar expiring then cannot be rolled.</li><li>Collared shares are out of reach of plan sales and cannot be sold by hand.</li><li>The ${t('Black-Scholes')} model prices it from ${t('Volatility', 'volatility')} and rates; see ${t('Skew')}.</li><li>The Playbook collars a third of each release at 85% for 12 months and rolls it.</li></ul>`,
  }),
  tool({
    id: 'tool-credit', title: 'Credit Line: borrowing against your shares',
    lede: 'Raise cash without selling, using your shares as collateral.',
    plain: `<p>You ${t('Pledge', 'pledge')} free shares to the bank. You can then borrow up to 25% of their value (the ${t('Advance rate', 'advance rate')}), at ${t('SOFR')} plus 2% a year. You still own the shares and keep their gains. If the price falls far enough, the bank calls the loan.</p>`,
    good: `<ul><li>Cash for spending or the house with no sale, so no tax now and the shares stay invested.</li><li>If the shares grow faster than the interest, the loan paid for itself.</li><li>Real wealthy families borrow against stock partly because of the ${t('Stepped-up basis', 'stepped-up basis')} at death. The game ends after five years, so it still counts the tax.</li></ul>`,
    cost: `<ul><li>Interest, added to the loan each month.</li><li>Leverage: you owe the same loan against less collateral when the stock falls.</li><li>The ${t('Loan-to-value')} limit. Above 35% you get a ${t('Maintenance call')}. From a full 25% draw, that is a fall of about 28.6%.</li><li>If you cannot meet the call, the bank's ${t('Forced sale', 'forced sale')} sells at the bottom, ignores the window and is taxed. No seal is given for borrowing itself.</li></ul>`,
    rules: `<ul><li>Free shares only; locked shares cannot be pledged. Pledging works in any window: the game treats a pledge as a loan, not a trade. (Many real companies restrict pledging by insiders anyway, because a forced sale can hit the stock.)</li><li>Borrow up to 25% of the pledged shares' value at today's close.</li><li>Borrowed money cannot buy investments: index fund deposits are limited to cash above what you owe. Real securities-based lines of credit carry the same restriction.</li><li>Automatic draws for bills add to the loan like any draw, so they can push loan-to-value toward a call.</li><li>You can unpledge shares only while the loan stays under 25% of what remains pledged.</li><li>Repay from cash at any time (to repay from the index fund, withdraw to cash first).</li><li>If you have pledged shares with room left, bills draw on the line automatically once cash and the index fund run out.</li></ul>`,
    screen: `<p>The Credit tab: <b>Pledge shares</b> (type a number or MAX), then <b>Draw from the credit line</b> an amount. A gauge shows loan-to-value with the 25% advance and the 35% call line. It also shows the rate, interest so far, the loan owed and how much you can still draw. Switch to <i>Repay</i> or <i>Unpledge</i> with the same controls.</p>`,
    example: `<p>Stock at $100. You pledge 400,000 shares ($40 million) and draw the full $10 million for the house. The call line is a loan above 35% of the collateral: $10 million divided by 0.35 is about $28.6 million, so the price must stay above about $71.43. If it closes at $70, the bank calls.</p>`,
    links: `<ul><li>A sale, a collar settlement or a dividend adds cash you can repay with.</li><li>Pledged shares cannot be sold by hand or collared, and plans do not sell them.</li><li>The house can be paid from the line in one click (it needs enough pledged room).</li></ul>`,
  }),
  tool({
    id: 'tool-cash', title: 'Cash &amp; Index: where money waits',
    lede: 'Your cash account, and an index fund that spreads money across the whole market.',
    plain: `<p>Cash earns the one-month Treasury rate and never falls. The ${t('Index fund', 'index fund')} tracks the ${t('S&P 500')} with dividends reinvested. You move money between them with <b>Deposit</b> and <b>Withdraw</b>.</p>`,
    good: `<ul><li>Cash is safe and pays the bills.</li><li>The index fund keeps sold money growing without riding on one company: one company's bad news barely moves it.</li><li>Over long periods stocks have earned more than cash.</li></ul>`,
    cost: `<ul><li>Idle cash usually grows less than the index over five years; the debrief shows how much sat idle and what it would have earned.</li><li>The index can fall a third or more in a bad year (2008, early 2020).</li><li>A withdrawal is taxed at 23.8% on the gain over your average cost, and bills draw on the fund automatically when cash runs out.</li></ul>`,
    rules: `<ul><li>Deposits use cash only, up to the cash above what you owe (no borrowed money).</li><li>No window or lockup rules: you can move money any day.</li></ul>`,
    screen: `<p>The Cash tab shows cash, the index fund's value and cost, and one form with a <i>Deposit to index fund</i> / <i>Withdraw to cash</i> switch, an amount box and MAX. The note under it says whether a withdrawal would be taxed.</p>`,
    example: `<p>You sell $12 million of stock. After the cost and about $2.8 million of tax due at quarter end, about $9.1 million is yours. You keep $2.1 million in cash (a year of spending, plus a little) and deposit $7 million. If the S&amp;P 500 rises 8% that year, the fund is worth $7.56 million; withdrawing all of it would realize $560,000 of gain and about $133,000 of tax.</p><p>Leave the quarter's tax bill in cash: tax is paid from cash first, and if cash is short it comes out of the index fund.</p>`,
    links: `<ul><li>The Seller and The Playbook keep about a year of spending in cash and deposit the rest each month.</li><li>The exchange fund follows the same index less 1% a year, but locks the money up.</li></ul>`,
  }),
  tool({
    id: 'tool-put', title: 'Put: insurance you pay for up front',
    lede: 'Protection against a fall that keeps all of your upside, for a premium.',
    plain: `<p>A protective ${t('Put', 'put')} gives you the right to sell at its ${t('Strike', 'strike')} until it expires. If the stock ends below the strike, it pays you the difference. If not, it ends worthless and the ${t('Premium', 'premium')} is gone, like an insurance premium in a year with no claim.</p>`,
    good: `<ul><li>A floor under your shares without capping the gains, unlike a collar.</li><li>No sale, so no tax when you buy it, and you keep the shares.</li></ul>`,
    cost: `<ul><li>The premium, paid from cash and then the index fund on the day you buy. If they hold less than the premium, the purchase is refused. On a jumpy new stock, a 90% put for 12 months can cost a large slice of the shares' value.</li><li>It runs out. Protection for five years means buying it again and again.</li><li>The payout is taxed; a worthless put is a capital loss that offsets other gains.</li></ul>`,
    rules: `<ul><li>Free shares only, open window only, no 10b5-1 plan adopted, 20 trading days of history.</li><li>Strike 80%, 85% or 90% of today's close. Length 6 or 12 months.</li><li>A put cannot be sold or ended early in the game; it runs to expiry.</li><li>It covers a number of shares, not particular shares. If you later sell the shares, the put stays in force and still settles in cash at expiry.</li></ul>`,
    screen: `<p>The Put tab: <i>Shares to protect</i>, the strike and the length, with the premium per share and in total at the model price. Open puts are listed with their model value.</p>`,
    example: `<p>Stock at $100, an 85% put, premium $8 a share. If the stock ends at $60, the put pays $25: you are down $23 a share instead of $40. If it ends at $130, the put pays nothing: you are up $22 instead of $30.</p>`,
    links: `<ul><li>Put or collar: a collar costs upside later; a put costs cash now.</li><li>A put does not lock the shares; you can still sell them.</li><li>Blocked while a 10b5-1 plan is adopted.</li></ul>`,
  }),
  tool({
    id: 'tool-exchange', title: 'Exchange Fund: diversify without selling',
    lede: 'Swap concentrated shares for a slice of a broad pool, with no tax at the swap, in exchange for a long lock.',
    plain: `<p>You contribute free shares to a pool that holds many investors' stocks. In return you own a slice of the whole pool. Nothing is sold, so no tax is due now. Your ${t('Carried-over basis', 'basis carries over')}, so the tax is put off, not erased.</p>`,
    good: `<ul><li>Diversification without paying tax now (contributing to a partnership is not a sale, Section 721).</li><li>The value follows the S&amp;P 500 instead of one company.</li></ul>`,
    cost: `<ul><li>A seven-year lock. In the game it cannot be taken out, so that money cannot pay bills or meet a maintenance call.</li><li>A 1% yearly fee.</li><li>At the end, the score values it less 23.8% tax on the gain over your original basis.</li><li>Real funds are open only to very wealthy investors. The seven-year figure rests on secondary sources.</li></ul>`,
    rules: `<ul><li>Free shares only, in an open window.</li><li>At least $1 million of shares per contribution.</li><li>Leaving early (which returns your own shares) is not modeled.</li></ul>`,
    screen: `<p>The Exchange tab: <i>Shares to contribute</i> (or MAX), with the fund value and the free shares left after, then <b>Contribute shares</b>. The shares leave the certificate and show as <i>In exchange fund</i>.</p>`,
    example: `<p>You contribute 100,000 shares at $150: $15 million goes into the pool, no tax now. If the pool then grows 30% over the rest of the card after fees, it is worth $19.5 million, and the score subtracts 23.8% of the gain over your $100,000 basis.</p>`,
    links: `<ul><li>Not blocked by a 10b5-1 plan.</li><li>Unlike the index fund it cannot be drawn on, so it does nothing for cash needs.</li><li>No rival uses it, so it is a way to try something none of them tried.</li></ul>`,
  }),
  {
    id: 'tools-compare', group: 'The seven tools', title: 'All seven tools side by side',
    lede: 'One table to compare what each tool does to your tax, your upside, your risk and your cash.',
    html: `
      ${table(['Tool', 'Tax now?', 'Keeps upside?', 'Protects from a fall?', 'Raises cash?', 'Needs an open window?', 'Main catch'], [
        ['Sell', 'Yes', 'No', 'Yes, fully', 'Yes', 'Yes', 'Upside gone; tax paid sooner'],
        ['10b5-1 plan', 'Yes, each sale', 'On what is unsold', 'Gradually', 'Yes, monthly', 'To adopt; sells in any window', 'Blocks new collars and puts; cooling-off'],
        ['Collar', 'Only at settlement', 'Up to the cap', 'Below the floor', 'No', 'Yes', 'Shares stuck; upside capped'],
        ['Put', 'Only at settlement', 'Yes, all', 'Below the strike', 'No, costs cash', 'Yes', 'Premium, again each time'],
        ['Credit line', 'No', 'Yes', 'No, adds risk', 'Yes', 'No', 'Interest; maintenance call; forced sale'],
        ['Cash &amp; Index fund', 'On withdrawal', 'Of the market', 'From one company', 'It holds cash, not raises it', 'No', 'Market risk; withdrawal tax'],
        ['Exchange fund', 'No (at the end)', 'Of the market', 'From one company', 'No, locks money', 'Yes', 'Seven-year lock; 1% fee'],
      ], 'gd-compare')}
      <h3>Which tool answers which problem</h3>
      ${table(['The problem', 'Tools that address it', 'What each gives up'], [
        ['"Most of my wealth is one stock."', 'Sell then index fund; exchange fund; plan', 'Upside and earlier tax; seven-year lock; flexibility'],
        ['"I am afraid of a crash but do not want to sell."', 'Collar; put', 'Gains above the cap; the premium'],
        ['"I need cash for bills or the house."', 'Sell; credit line; cash', 'Upside on sold shares; leverage and interest; nothing, while it lasts'],
        ['"The window is closed and I want to sell."', 'A plan adopted earlier', 'It had to be set up in an open window, a cooling-off ago'],
        ['"I want to pay as little tax as possible."', 'Hold; borrow; exchange fund', 'Concentration risk; call risk; the lock. The end-of-card tax still applies'],
        ['"I want the smoothest ride."', 'Sell early, collar, index fund', 'Usually less wealth if the stock soars'],
      ])}`,
  },

  // ------------------------------------------------------------------ Popups and decisions
  {
    id: 'events', group: 'Popups and decisions', title: 'Every popup and note, explained',
    lede: 'What each card, banner and toast means and what, if anything, it asks of you.',
    html: `
      ${table(['You see', 'What it means', 'What to do'], [
        ['<b>A seal breaks</b> (release card)', 'Part of your locked shares are now free. It shows how many, what share of the stake, and which release this is.', 'Continue. Free shares can now be used by every tool.'],
        ['<b>Tools unlocked</b> (lesson)', 'The first release opens five tools. You get the first lesson card of each.', 'Read or close. Each tab\'s ? button has the full lesson.'],
        ['<b>Window open</b> card', 'The blackout is over and shares were released since the last window card.', 'This is your chance to sell, adopt a plan, hedge or contribute until the window closes.'],
        ['<b>Window closed</b> toast', 'A blackout began, ahead of earnings.', 'Only plan sales, loans, cash moves and unwinds work until it reopens.'],
        ['<b>Plan live</b> card', 'Your 10b5-1 plan finished its cooling-off and made its first sale today. From now on it sells on the first trading day of each month.', 'Continue.'],
        ['<b>Plan sale</b> toast', 'The plan sold its monthly percentage.', 'Nothing. Proceeds are in cash.'],
        ['<b>Tax paid</b> toast', 'Quarter-end tax on net gains was paid, and from which sources.', 'Watch whether it came from cash or forced an index withdrawal or a draw.'],
        ['<b>Dividend</b> toast', 'The stock paid a dividend into your cash.', 'Nothing. It is taxed at quarter end.'],
        ['<b>Price trigger not met</b>', 'A price-based tranche failed its test and will wait for the last release.', 'Nothing.'],
        ['<b>Employee window closed</b>', 'A short sale window ended and unsold shares from it locked again.', 'Nothing; they return at the next release.'],
        ['<b>Maintenance call</b> banner', 'Your loan passed 35% of the pledged value.', 'Answer it. See ' + s('margin', 'Maintenance call') + '.'],
        ['<b>The house</b> popup', '$10 million is due.', 'Choose how to pay. See ' + s('house', 'The house') + '.'],
        ['<b>Collar expired</b> popup', 'A collar settled in cash.', 'Roll it or let it end. See ' + s('collar-expiry', 'Collar expiry') + '.'],
        ['<b>Bank sale</b> card', 'You did not meet a call; the bank sold pledged shares.', 'Read what was sold and the tax. A lesson card, never a seal.'],
        ['<b>Seal earned</b> toast', 'You earned an achievement.', 'See the Seals drawer.'],
        ['<b>News</b> ticker', 'A headline from that day.', 'Context, not a hint.'],
        ['<b>A red toast</b>', 'A move was refused, with the reason.', 'Read the reason: it usually gives a date.'],
      ])}`,
  },
  {
    id: 'house', group: 'Popups and decisions', title: 'The house',
    lede: 'Month 18 of a five-year card: $10 million is due for the family\'s house. The clock waits for your choice.',
    html: `
      <p>The popup says the money is due in 30 days, but you choose now and the payment is made as soon as you choose. While it is open you cannot go to another tab, so you cannot pledge shares or sell first: what you can do is set by what you prepared before month 18.</p>
      <p>The popup shows the amount and three choices. Under each button is what it would use: how much cash and index fund you hold, how much room the credit line has, or how many shares a sale would take. A choice that is not possible that day is greyed out with the reason.</p>
      ${table(['Choice', 'What happens', 'Upside', 'Downside'], [
        ['<b>Pay from cash and the index fund</b>', 'Cash first, then index withdrawals. If they cannot cover it, the rest goes on the overdraft at SOFR + 4%.', 'No debt, no share sale.', 'Index withdrawals realize taxed gains; may leave no cash for spending.'],
        ['<b>Draw the credit line</b>', '$10 million is borrowed at SOFR + 2%.', 'No sale, no tax; shares keep their upside.', 'Leverage, interest, and a maintenance call if the stock falls. Needs enough pledged shares (each $1 borrowed needs $4 pledged).'],
        ['<b>Sell shares</b>', 'Enough shares are sold at today\'s close to pay $10 million after the 0.25% cost.', 'Ends the exposure on those shares; no debt.', 'Tax on the gain at quarter end. Only possible if a sale is allowed today (open window; founder rules).'],
      ])}
      ${box('tip', 'Plan for it', '<p>Month 18 is also roughly when the $3 million of starting cash runs out. A player who has neither sold nor pledged by then has fewer choices. Note when month 18 falls relative to the windows: if the window is closed that day, selling is not an option.</p>')}`,
  },
  {
    id: 'margin', group: 'Popups and decisions', title: 'Maintenance call',
    lede: 'Often called a margin call. When your loan passes 35% of the pledged shares\' value, the bank wants it brought back to 25%.',
    html: `
      <p>A red banner appears over the panel and the clock stops. It shows the amount to post (the cash that would bring the loan back to 25% loan-to-value), the loan-to-value now, and the last day to meet the call. The same three buttons are on the Credit tab.</p>
      ${table(['Button', 'What happens', 'When it works'], [
        ['<b>Post $...</b> (the amount to post)', 'Pays the loan down to 25% from cash, then the index fund. Earns the <i>Cured</i> seal.', 'Any day, if cash and the index fund cover it.'],
        ['<b>Sell shares now</b>', 'Sells free shares first, then pledged ones, and uses the money to pay down the loan. Taxed.', 'Only in an open window (and founder rules).'],
        ['<b>Wait</b>', 'You let the bank decide. You have three trading days. If the loan is still above 35% at the close of the next trading day after the deadline, the bank sells enough pledged shares to bring the loan to 25% of what remains.', 'Always. The sale ignores the window and is taxed.'],
      ])}
      <h3>Day by day</h3>
      ${table(['Day', 'What happens'], [
        ['Day 0 (a Monday, say)', 'The close pushes your loan above 35% of the pledged value. The call opens and the clock stops. The banner shows the cash needed and the deadline.'],
        ['Days 1 to 3 (Tuesday to Thursday)', 'You can post cash any day, or sell if the window is open. If the price recovers so the loan is back at or under 35%, the call clears by itself.'],
        ['Day 3 close (Thursday)', 'The deadline.'],
        ['Day 4 close (Friday)', 'If the loan is still above 35%, the bank sells enough pledged shares at this close to bring the loan to 25% of what is left.'],
      ])}
      <p>The call is checked at every close. If on any close up to and including the day the bank would sell the loan is back at or under 35%, the call clears on its own and nothing is sold. A forced sale usually happens after a fall, so it sells low, and the lost shares do not recover with the stock.</p>
      ${box('example', 'The numbers', '<p>Borrowing the full 25% leaves room for a fall of about 28.6% before a call, because 0.25 divided by 0.35 is about 0.71. Borrowing only 15% of the pledged value leaves room for a fall of about 57%.</p>')}`,
  },
  {
    id: 'collar-expiry', group: 'Popups and decisions', title: 'Collar expiry: roll or let it end',
    lede: 'When a collar reaches its end date it settles in cash, and you choose what happens next.',
    html: `
      <p>The popup says what the collar paid or cost: if the close is below the floor you received the difference; above the cap you paid it; in between nothing. That amount is taxed at quarter end.</p>
      ${table(['Choice', 'What happens', 'When it works'], [
        ['<b>Roll at today\'s prices</b>', 'A new collar on the same shares, the same floor percentage and length, priced from today\'s close. After a fall it protects a lower value; after a rise, a higher one.', 'Only in an open window and with no 10b5-1 plan adopted.'],
        ['<b>Let it end</b>', 'The shares come back as free shares.', 'Always.'],
      ])}`,
  },

  // ------------------------------------------------------------------ Strategy
  {
    id: 'strategy-think', group: 'Strategy', title: 'How to think about your choices',
    lede: 'Every decision in the game trades off the same few things. Naming them makes the choices clear.',
    html: `
      <p>This guide does not tell you what to do. It shows what each approach protects and what it costs, the way a private banker would lay it out for a client.</p>
      <h3>The five tensions</h3>
      ${dl([
        ['Upside against safety', 'Every share you sell, collar or contribute gives up some gain if the stock soars, and gains protection if it falls. You do not know which will happen. On blind cards, neither does anyone else.'],
        ['Tax now against tax later', 'Selling pays tax this quarter. Holding, borrowing and the exchange fund delay it. At the end of the card every gain is taxed anyway, so delay mostly buys time for the untaxed money to grow.'],
        ['Flexibility against discipline', 'Selling by hand lets you react; a plan sells no matter what. Reacting sounds better, but the window is often shut when you most want to act.'],
        ['Liquidity against lock-ups', 'Cash and the index fund can pay bills. Collared, pledged and contributed shares cannot, and locked shares cannot do anything.'],
        ['Leverage against risk', 'Borrowing keeps your shares, and your exposure, at full size while adding a debt. A fall then hurts twice.'],
      ])}
      <h3>Questions to ask at each release</h3>
      <ol>
        <li>How many months of spending, and the house, can I pay without selling at a bad moment?</li>
        <li>What share of my wealth do I want riding on this one company?</li>
        <li>If the stock fell 50% from here, what would I wish I had done today?</li>
        <li>If it doubled, what would I wish I had done?</li>
        <li>When does this window close, and will I be able to act again before the next release?</li>
        <li>Which of my tools block each other? (A plan blocks new hedges; collared shares cannot be sold.)</li>
      </ol>`,
  },
  {
    id: 'worked-release', group: 'Strategy', title: 'A first release, worked three ways',
    lede: 'The same decision played three ways, with numbers, so you can see what each choice trades. An illustration, not a recommendation.',
    html: `
      <p>A blind card. You hold 1,000,000 shares (offer price 100). The first release frees 25%: <b>250,000 shares</b>. The window is open and the close is <b>$120</b>. Your basis is $1 a share, tax is 23.8%, a sale costs 0.25%.</p>
      ${dl([
        ['A. Hold', 'Do nothing. All 250,000 free shares keep riding on the stock.'],
        ['B. Sell 100,000', 'Proceeds $12,000,000 less $30,000 cost. Gain $11,870,000, tax about $2,825,000. About $9.1 million is left after tax, safe from the stock. Hold the other 150,000.'],
        ['C. Collar 150,000', 'An 85% floor ($102). Say the solved cap is $135 (the game would work out the real one). Hold the other 100,000. Nothing is paid or taxed today.'],
      ])}
      <p>One year later, what is this slice of your wealth worth <b>after tax</b> (every path owes its tax in the end)? Interest, index growth and spending are left out to keep the comparison clean.</p>
      ${table(['Choice', 'Stock falls to $60', 'Stock stays at $120', 'Stock rises to $180'], [
        ['A. Hold', '$11.5M', '$22.9M', '$34.3M'],
        ['B. Sell 100,000', '$16.0M', '$22.9M', '$29.8M'],
        ['C. Collar 150,000', '$16.3M', '$22.9M', '$29.2M'],
      ])}
      <h3>What the table shows</h3>
      <ul>
        <li>If nothing happens, all three end the same. Selling did not "lose" the tax: the holder owes the same tax, just later.</li>
        <li>Holding wins big if the stock rises and loses big if it falls. Selling and collaring both cut the loss in a fall by giving up part of the gain in a rise.</li>
        <li>Selling and collaring look alike here, but they differ: the sale's $9.1M can go into the index fund and pay bills; the collared shares cannot be sold or spent until the collar ends, and the collar must be rolled or it stops protecting.</li>
        <li>On a real card you do not know which column you are in. That is the whole decision.</li>
      </ul>
      <p>To see your own numbers, the Stock tab's <i>Sale details</i> shows the cost and tax of any sale before you make it, and the Collar tab quotes the real cap.</p>
      <h3>Explaining a move: sentences you can borrow</h3>
      <p>A good explanation names the risk, the tool, and what you gave up. Some examples, each one of many reasonable answers:</p>
      <ul>
        <li><b>First release:</b> "I sold enough to cover two years of spending and the house, because I did not want to be forced to sell after a fall. I gave up the upside on those shares."</li>
        <li><b>Before the window closed:</b> "I wanted to keep selling through blackouts, so I adopted a 5% plan. A plan blocks new collars, so I set my collar first."</li>
        <li><b>Month 18:</b> "The window was shut, so I paid for the house from the credit line rather than sell. I borrowed well under 25% of the pledged value so a fall would not trigger a call."</li>
        <li><b>After a big drop with a loan:</b> "I posted cash rather than let the bank sell at the bottom; the shares it would have sold could still recover."</li>
      </ul>`,
  },
  {
    id: 'strategy-styles', group: 'Strategy', title: 'Eight styles of play',
    lede: 'Common approaches, each with what it protects, what it costs and what blocks it. Mix them freely.',
    html: `
      ${[
        ['Hold everything', 'The Holder', 'Keeps every dollar of upside and delays tax as long as possible.', 'Full exposure to one company: the deepest drawdown if it falls, and the end-of-card tax still comes. Spending and the house force sales or debt anyway.', 'Nothing blocks it.'],
        ['Sell as fast as allowed', 'The Seller', 'Turns released shares into diversified money early; the shallowest drawdown once sold.', 'Misses any later rise; pays tax sooner; sells everything in the first open window, whatever the price.', 'Windows; a plan covers blackouts.'],
        ['Split each release', 'The Playbook', 'At the first release: a third sold, a third collared, a third held. Some cash, some protection, some upside.', 'Does each thing only partly; collars cap a third. Once its collar is set it adopts a 5% plan, and from then on it cannot collar: later releases are a third sold and two thirds held, and its collar cannot be rolled while the plan runs.', 'Windows; plan-hedge conflict.'],
        ['Steady plan', '', 'A 10b5-1 plan sells every month through every blackout, averaging many prices.', 'No new collars or puts while adopted; cannot speed up or slow down without restarting the cooling-off.', 'Must be adopted in an open window.'],
        ['Hedge and hold', '', 'Collars or puts on free shares keep the shares (and your shareholder vote) and put a floor under them with no tax now.', 'Caps (collar) or premiums (put); collared shares cannot be sold; rolls need an open window and no plan.', 'Window; no plan; 20 days of history.'],
        ['Borrow to live', '', 'Pays spending and the house from the credit line; shares stay invested; no tax now.', 'Interest; a maintenance call after roughly a 29% fall from a full draw; forced, taxed sale at the bottom.', 'Only free shares can be pledged.'],
        ['Diversify without selling', '', 'The exchange fund swaps shares for the market with no tax at the swap.', 'Locked for the rest of the card; 1% a year; cannot pay bills; tax still charged at the end.', 'Window; $1 million minimum.'],
        ['Cash cushion first', '', 'Sell just enough at the first window to cover a set number of years of spending and the house, then decide about the rest.', 'Leaves the rest fully exposed until the next decision.', 'Windows.'],
      ].map(([name, bot, protects, costs, blocked]) => `
        <div class="gd-style"><h3>${name}${bot ? ` <span class="gd-tag">${t(bot)}</span>` : ''}</h3>
        ${dl([['Protects', protects], ['Costs', costs], ['Blocked by', blocked]])}</div>`).join('')}
      ${box('note', 'Combinations', '<p>The tools stack. A few combinations players use: sell some for cash and the index fund, collar some, keep some. Or adopt a small plan first and accept no new hedges. Or collar first, then adopt a plan later once collars are set (open collars keep running under a plan, but cannot be rolled while it runs). Try one on a card, then replay the same card a different way and compare: the share link and the scoreboard make this easy.</p>')}`,
  },
  {
    id: 'strategy-founder', group: 'Strategy', title: 'Playing the Founder-CEO seat',
    lede: 'Same tools, tighter rules. What changes in practice.',
    html: `
      <ul>
        <li><b>No sales before IPO day 91.</b> Even with free shares and an open window, sales are refused until then. Hedges and pledges are not affected by this rule.</li>
        <li><b>The Rule 144 cap.</b> Over any three months your sales, including plan sales, are capped. On a big company the cap rarely binds; on a thinly traded one it can, and a refused sale says when room returns.</li>
        <li><b>A long cooling-off.</b> A plan adopted today may not sell for three to four months. A plan is slower to start and still blocks new hedges from the day it is adopted.</li>
        <li><b>The same rivals</b> play the founder seat too, under the same rules, so comparisons stay fair.</li>
      </ul>`,
  },
  {
    id: 'mistakes', group: 'Strategy', title: 'Common surprises',
    lede: 'Things that catch new players out. None is a wrong move; each is a trade-off worth seeing coming.',
    html: `
      <ul>
        <li><b>Waiting for a better price, then the window closes.</b> Windows close about 30 days before each earnings release, and the stock often moves most right after earnings, when you cannot trade.</li>
        <li><b>Adopting a plan, then trying to collar.</b> New collars and puts are blocked while a plan is adopted, cooling-off included.</li>
        <li><b>Leaving sale money in cash.</b> Nothing moves into the index fund on its own. Idle cash earns the Treasury rate; the debrief counts what it gave up.</li>
        <li><b>Running out of cash around month 18.</b> Then spending and tax draw on the index fund, the credit line or the overdraft.</li>
        <li><b>Borrowing the full 25%.</b> That leaves room for only about a 29% fall, and new IPO stocks move that much often.</li>
        <li><b>Collaring everything.</b> Collared shares cannot be sold until the collar ends; unwinding costs 1%.</li>
        <li><b>Reading a sale as a loss.</b> The rail's net worth already counts the tax on unsold shares, so selling barely moves it.</li>
        <li><b>Expecting the exchange fund to pay bills.</b> It cannot be drawn on in the game.</li>
      </ul>`,
  },

  // ------------------------------------------------------------------ Scoring
  {
    id: 'scoring', group: 'Scoring', title: 'How the score works',
    lede: 'Four measures, the same for you and the rivals, and why they disagree.',
    html: `
      ${table(['Measure', 'In plain words', 'Better is', 'What moves it'], [
        [t('After-tax family wealth'), 'What your family ended with after every tax, including tax on gains you never sold, plus everything it spent.', 'Higher', 'The stock\'s path, how much you held through it, tax timing, interest, fees.'],
        [t('Sharpe ratio'), 'Average daily return above the Treasury rate, divided by how much it swung, scaled to a year.', 'Higher', 'Smoothness. Diversifying and hedging usually raise it.'],
        [t('Max drawdown'), 'The largest fall from a high point to a later low, ignoring money spent.', 'A smaller fall', 'How much of your wealth rode on the stock in its worst stretch.'],
        [t('IRR', 'After-tax IRR'), 'Your yearly return, counting the timing of every dollar, after tax at both ends.', 'Higher', 'Gains early in the card count for more than gains late.'],
      ])}
      <p>The rival comparison uses the numbers as shown (Sharpe to one decimal, percentages to one decimal), so a near tie is a tie, and a tie is not a win for either side. You beat a rival by winning at least three of the four.</p>
      <h3>How spending is counted</h3>
      <p>Wealth, Sharpe and drawdown all add the family's spending back, so paying a bill never looks like a loss. IRR treats each month's spending as money the family received that day, so <i>when</i> money is spent matters to IRR: spending early counts for more than spending late. Every player and rival spends the same.</p>
      ${box('example', 'Sharpe and drawdown, with two made-up paths', '<p>Two players each end the year up 10%. Player A rose a little almost every day. Player B fell 30% in the spring and climbed back. Same return, but A had a far smoother ride, so A has the higher Sharpe ratio, and B has a max drawdown of 30% against almost none for A.</p>')}
      <h3>Why the measures disagree</h3>
      <p>Holding a stock that soars gives the highest wealth and IRR but a deep drawdown and a jumpy Sharpe. Selling early gives a smooth ride and a shallow drawdown but less wealth if the stock rises. That is the whole lesson of concentrated stock: return and risk are traded, not both won.</p>
      <h3>One path is noisy</h3>
      <p>Each card is one real history. A result can come from the card more than from your choices. The scoreboard runs 500 random legal strategies on the same card and seat and shows your ${t('Percentile', 'percentile')}, so you can tell skill from luck. A "legal" strategy is one that only makes moves the rules allow on the day it makes them.</p>`,
  },
  {
    id: 'scoring-report', group: 'Scoring', title: 'The scoreboard, part by part',
    lede: 'What each part of the end screen shows.',
    html: `
      ${dl([
        ['Headline', 'Your after-tax family wealth and a one-line verdict, such as how many rivals you beat.'],
        ['Seals tray', 'The seals earned this run, which are new, and your total out of twelve.'],
        ['Four measures', 'A table of you against The Holder, The Seller and The Playbook. <i>How the big number is counted</i> explains the headline figure.'],
        ['Against 500 random strategies', 'Histograms of where you land on wealth and Sharpe.'],
        ['Debrief', 'Short paragraphs, built from your run, on what the stock did, what each of your tools did in dollars, and how you compare with the rivals.'],
        ['All twelve seals', 'Every seal, earned or not, with how to earn it.'],
        ['What this replay leaves out', 'Real planning tools and costs the game does not model, such as trusts, charitable giving, QSBS, state tax and dealer spreads.'],
        ['What the card was', 'On a blind card, the reveal: company, ticker and what happened.'],
        ['Share link', 'A ' + t('Share code', 'share code') + ' that replays your run exactly for anyone who opens it.'],
        ['Buttons', '<i>Play again</i> (same card and seat), <i>Deal another card</i>.'],
      ])}`,
  },
  {
    id: 'seals', group: 'Scoring', title: 'All twelve seals',
    lede: 'Achievements, each tied to a lesson. None is given for taking a loan or for a forced sale; Cured rewards meeting a call with cash. Watching a run earns none.',
    html: `
      ${table(['Seal', 'How to earn it', 'The lesson'], [
        ['Inside the Window', 'Make your first sale in an open window.', 'Insiders may trade only in open windows.'],
        ['Cooling Off', 'Have a 10b5-1 plan go live.', 'Plans wait out a cooling-off period.'],
        ['Through the Blackout', 'Have a plan sell while the window is closed.', 'The plan is the one way to sell during a blackout.'],
        ['Floor Plan', 'Put a collar on released shares.', 'Hedging protects value without a sale.'],
        ['Street Smart', 'Open the Street check on the SpaceX Collar tab.', 'Models and markets disagree.'],
        ['Cured', 'Meet a maintenance call by posting cash.', 'A call can be met without a forced sale.'],
        ['Seal Breaker', 'Play until every tranche that releases on the card has released (a price tranche that never meets its test does not count against you).', 'The whole lockup ladder.'],
        ['Diversified', 'Hold less than half of your wealth in the stock.', 'Concentration is a choice you can change.'],
        ['Tax Aware', 'Pay less tax than The Seller and end with more after-tax family wealth than The Seller.', 'Tax timing matters, but not at any price.'],
        ['Beat The Holder', 'Win at least 3 of the 4 measures against The Holder.', 'Your choices did better than sitting still.'],
        ['Beat The Seller', 'Win at least 3 of the 4 measures against The Seller.', 'Your choices did better than selling as fast as allowed.'],
        ['Beat The Playbook', 'Win at least 3 of the 4 measures against The Playbook.', 'Your mix beat a fixed one-third split.'],
      ])}`,
  },

  // ------------------------------------------------------------------ Reference
  {
    id: 'why-blocked', group: 'Reference', title: 'Why can\'t I...?',
    lede: 'Every reason the game gives for refusing a move, and what it means.',
    html: `
      ${table(['The message says', 'Why', 'When it changes'], [
        ['<i>Locked by the lockup</i> or <i>locked shares cannot be ...</i>', 'Those shares have not been released. Locked shares cannot be sold, hedged, pledged or contributed.', 'The next release date, shown on the Stock tab and the sealed tabs.'],
        ['<i>Window closed until ...</i>', 'A blackout around earnings. Discretionary sales, new plans, new hedges and contributions wait.', 'The date given. A plan already live keeps selling.'],
        ['<i>Affiliates cannot sell before IPO day 91</i>', 'Founder seat only: the Rule 144 reporting rule.', 'Day 91.'],
        ['<i>Rule 144 volume limit reached</i>', 'Founder seat only: too much sold in the last three months.', 'The date room returns, given in the message.'],
        ['<i>A 10b5-1 plan is active, so new collars and puts are not allowed</i>', 'A new hedge would void the plan\'s legal defense.', 'Cancel the plan, or wait for it to finish.'],
        ['<i>Cooling-off: plan trades from ...</i>', 'Your plan is adopted but still waiting out its cooling-off, so a second plan is refused.', 'Its first sale date, given in the message; or cancel it.'],
        ['<i>A plan is running ... One plan at a time</i>', 'You already have a live plan.', 'When it finishes, or cancel it.'],
        ['<i>At this floor the cap would sit below 110%</i>', 'The stock is so volatile that the call cannot pay for this floor with a wide enough band.', 'Pick a lower floor.'],
        ['<i>Options need 20 trading days of price history</i>', 'There is not enough history to estimate volatility.', 'Day 21.'],
        ['<i>The floor must be at most 90%</i>', 'The collar band rule (a game term for the constructive-sale risk).', 'Pick 80%, 85% or 90%.'],
        ['<i>No shares are pledged yet</i>', 'You must pledge shares before you can draw.', 'Pledge free shares in the Credit tab.'],
        ['<i>The credit line is full</i>', 'You have borrowed 25% of the pledged value.', 'Pledge more shares, or wait for the price to rise.'],
        ['<i>The bank releases shares only while the loan stays under 25%</i>', 'Unpledging would leave too little collateral.', 'Repay some of the loan first.'],
        ['<i>The exchange fund needs at least $1M</i>', 'The minimum contribution.', 'Contribute more shares.'],
        ['<i>The credit line cannot buy securities</i> / <i>You can move up to ...</i>', 'Deposits use only cash above what you owe; borrowed money cannot be invested.', 'Repay the loan or the overdraft, or raise cash.'],
        ['<i>You are watching a finished run</i>', 'Watch mode replays a bot.', 'Choose <i>Play it yourself</i>.'],
      ])}
      <h3>Other questions players ask</h3>
      ${dl([
        ['Can I cancel a plan while the window is closed?', 'Yes, any day. A new plan still needs an open window and a new cooling-off.'],
        ['If I reload the page, do I keep my game?', 'No. A run is not saved; reloading starts the card again. A finished run can be replayed exactly from its share link.'],
        ['Can I split the house payment between cash, the loan and a sale?', 'No. You pick one of the three. To prepare, raise cash or pledge shares beforehand.'],
        ['Can I hold several collars or puts?', 'Yes, each on its own number of shares. Only the 10b5-1 plan is limited to one at a time.'],
        ['Is there a minimum size?', 'Only the exchange fund ($1 million). Sales, collars, puts and pledges take any whole number of shares.'],
        ['Is the overdraft capped?', 'No. It grows with every bill you cannot cover and charges SOFR plus 4%. Money that comes in pays it off first.'],
        ['If I lose money on a hedge, do I get tax back?', 'A loss reduces tax on your other gains in the card, but tax already paid is never refunded.'],
        ['Does the founder\'s plan obey the day-91 rule?', 'In practice yes: a founder\'s cooling-off is at least 90 days, so a plan cannot sell earlier.'],
        ['What happens to a plan when no shares are free?', 'That month\'s sale sells nothing, and it still counts as one of the plan\'s sales.'],
      ])}`,
  },
  {
    id: 'glossary', group: 'Reference', title: 'Glossary: every word, A to Z', glossary: true,
    lede: 'Plain definitions of every term the game uses. Search or scroll. The same short definitions appear when you hover a dotted term in the game.',
    html: '',
  },
  {
    id: 'leaves-out', group: 'Reference', title: 'What the game simplifies',
    lede: 'Where the replay departs from real life, so you know which lessons transfer.',
    html: `
      <ul>
        <li><b>Game terms, not law:</b> the window rule (30 days before earnings to the second trading day after), the 25% advance and 35% call, the 110% minimum cap, the 0.25% sale cost, the $3 million of cash, $2 million of spending and the $10 million house.</li>
        <li><b>Tax:</b> one flat 23.8% on every gain, all treated as long-term; no state tax, no wash-sale or straddle rules, no step-up because the card ends after five years.</li>
        <li><b>Options:</b> a Black-Scholes model with a simple skew. A real dealer quoting a $100 million block would charge a spread, so real caps would be lower.</li>
        <li><b>The exchange fund:</b> seven years from secondary sources; leaving early is not modeled.</li>
        <li><b>Not modeled at all:</b> pre-IPO planning (GRATs, gifts to trusts), charitable remainder trusts, donor-advised funds, QSBS (Section 1202).</li>
        <li><b>Every price, date and lockup clause is real</b>, from the stock's history and its prospectus. The Method and Data pages list the sources.</li>
      </ul>`,
  },
];

/** The sections that are tools, with the tab id each one documents (coverage test and the ? button's "full guide" link). */
export const TOOL_SECTION = { stock: 'tool-stock', plan: 'tool-plan', collar: 'tool-collar', credit: 'tool-credit', cash: 'tool-cash', put: 'tool-put', exchange: 'tool-exchange' };
