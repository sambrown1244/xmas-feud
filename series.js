/* The Series: a head-to-head night of games between two teams, one point per game.
   This file runs the TV. Built-in games (Jeopardy, Immaculate Grid, Name That Tune) play here;
   Fast Money runs on the Feud board; link games (Krillion, Kabloom) open in a new tab.
   The host can drive everything from shost.html; players buzz from buzz.html or the keyboard. */
{
const KEY = 'xmas-series-v1';
const $ = id => document.getElementById(id), esc = FEUD.esc;
const uid = () => Math.random().toString(36).slice(2, 9);

/* ---------- starter content (all editable in Edit) ---------- */
const J0 = [
  ['Christmas Movies', [
    ['Will Ferrell plays a human raised by elves at the North Pole in this 2003 movie', 'Elf'],
    ['Kevin McCallister gets left behind in this 1990 movie', 'Home Alone'],
    ['In "A Christmas Story," Ralphie wants one of these for Christmas', 'A Red Ryder BB gun'],
    ['Chevy Chase leads the Griswold family in this 1989 comedy', "National Lampoon's Christmas Vacation"],
    ['This 1988 action movie takes place at Nakatomi Plaza on Christmas Eve', 'Die Hard']]],
  ['Arkansas', [
    ['The capital of Arkansas', 'Little Rock'],
    ["The University of Arkansas's mascot", 'The Razorbacks (Hogs)'],
    ['The retail giant headquartered in Bentonville', 'Walmart'],
    ['This 42nd U.S. president was born in Hope, Arkansas', 'Bill Clinton'],
    ['At this state park in Murfreesboro, visitors can dig for real diamonds and keep what they find', 'Crater of Diamonds State Park']]],
  ['Sports', [
    ['The NFL team nicknamed "America\'s Team"', 'The Dallas Cowboys'],
    ['The number of defensive players on the field in baseball', 'Nine'],
    ['Michael Jordan won all six of his NBA titles with this team', 'The Chicago Bulls'],
    ['The golf major played every April at Augusta National', 'The Masters'],
    ['The year the Chicago Cubs ended their 108-year World Series drought', '2016']]],
  ['Fast Food', [
    ['The chain known for the Golden Arches', "McDonald's"],
    ['The day of the week Chick-fil-A is closed', 'Sunday'],
    ['This chain\'s mascot is "The King"', 'Burger King'],
    ['Yum! Brands owns Taco Bell, KFC and this pizza chain', 'Pizza Hut'],
    ['Sonic Drive-In was founded in this state, Arkansas\'s neighbor to the west', 'Oklahoma']]],
  ['Music', [
    ['She sings "All I Want for Christmas Is You"', 'Mariah Carey'],
    ['This country star sang "Friends in Low Places"', 'Garth Brooks'],
    ["Noah Kahan's breakout song, named for the gray stretch between fall and winter in Vermont", 'Stick Season'],
    ['John, Paul, George and Ringo', 'The Beatles'],
    ['This rapper released "To Pimp a Butterfly" in 2015', 'Kendrick Lamar']]]
].map(([n, c]) => ({ n, c: c.map(([q, a]) => ({ q, a })) }));
/* More categories for the pool. Every Jeopardy game picks 5 at random, skipping the last game's. */
const J1 = [
  ['Christmas Songs', [
    ["Rudolph's nose is this color", 'Red'],
    ['On the first day of Christmas, my true love gave to me this', 'A partridge in a pear tree'],
    ['Bing Crosby is dreaming of this kind of Christmas', 'A White Christmas'],
    ['This duo released "Last Christmas" in 1984', 'Wham!'],
    ['"Silent Night" was first written in this language', 'German']]],
  ['College Football', [
    ['The conference the Razorbacks play in', 'The SEC'],
    ['The trophy given to the best player in college football each year', 'The Heisman Trophy'],
    ['This coach won six national titles at Alabama', 'Nick Saban'],
    ['A safety is worth this many points', 'Two'],
    ['Bowl game nicknamed "The Granddaddy of Them All"', 'The Rose Bowl']]],
  ['NFL', [
    ['Tom Brady won his first six Super Bowls with this team', 'The New England Patriots'],
    ['The Super Bowl trophy is named for this coach', 'Vince Lombardi'],
    ["The Chiefs' quarterback who wears number 15", 'Patrick Mahomes'],
    ['This team plays its home games at Lambeau Field', 'The Green Bay Packers'],
    ['In 1972 this team finished the only perfect season in NFL history, Super Bowl included', 'The Miami Dolphins']]],
  ['Video Games', [
    ["Mario's brother", 'Luigi'],
    ['The block-building game with Creepers', 'Minecraft'],
    ["EA's football series, named after a coach", 'Madden'],
    ['Master Chief is the hero of this series', 'Halo'],
    ['The number of Pokémon in the original Pokédex', '151']]],
  ['Food & Drink', [
    ['The main ingredient in guacamole', 'Avocado'],
    ['The country where pizza comes from', 'Italy'],
    ['The spicy green paste served with sushi', 'Wasabi'],
    ['The chewy pearls in bubble tea are made from this', 'Tapioca'],
    ['Made from crocus flowers, it is the most expensive spice by weight', 'Saffron']]],
  ['Geography', [
    ['The biggest U.S. state by area', 'Alaska'],
    ['The capital of Texas', 'Austin'],
    ["This river forms most of Arkansas's eastern border", 'The Mississippi River'],
    ['In 2023 it passed China as the country with the most people', 'India'],
    ['The only U.S. state that borders just one other state', 'Maine']]],
  ['Movies', [
    ['Arnold says "I\'ll be back" in this 1984 movie', 'The Terminator'],
    ["Steven Spielberg's 1975 shark movie", 'Jaws'],
    ['The number of Infinity Stones', 'Six'],
    ["Andy's cowboy toy in Toy Story", 'Woody'],
    ['"Life is like a box of chocolates" comes from this Tom Hanks movie', 'Forrest Gump']]],
  ['TV Shows', [
    ['Michael Scott runs a branch of this paper company', 'Dunder Mifflin'],
    ['Walter White is a chemistry teacher turned drug kingpin in this show', 'Breaking Bad'],
    ['The gang hangs out at Central Perk on this sitcom', 'Friends'],
    ['"Winter is coming" is the motto of House Stark on this show', 'Game of Thrones'],
    ['Rip Wheeler works the Dutton family ranch in Montana on this show', 'Yellowstone']]],
  ['Brands', [
    ['The company with the swoosh logo', 'Nike'],
    ['The coffee chain with a mermaid logo', 'Starbucks'],
    ['"Finger lickin\' good"', 'KFC'],
    ['The car brand with a three-pointed star logo', 'Mercedes-Benz'],
    ['Apple was founded in this decade', 'The 1970s (1976)']]],
  ['U.S. History', [
    ['The first U.S. president', 'George Washington'],
    ['The year the Declaration of Independence was signed', '1776'],
    ['The president on the $5 bill', 'Abraham Lincoln'],
    ['The first person to walk on the moon', 'Neil Armstrong'],
    ['Arkansas became part of the U.S. through this 1803 deal with France', 'The Louisiana Purchase']]],
  ['Science', [
    ['H2O is better known as this', 'Water'],
    ['The planet called the Red Planet', 'Mars'],
    ['The number of bones in an adult human body', '206'],
    ['The hardest natural material on Earth', 'Diamond'],
    ['Light travels about this many miles per second', '186,000']]],
  ['Animals', [
    ['The fastest land animal', 'The cheetah'],
    ['A baby kangaroo', 'A joey'],
    ['A male pig, like a wild razorback, is called this', 'A boar'],
    ['The only mammal that can truly fly', 'The bat'],
    ['A group of crows is called this', 'A murder']]],
  ['Northwest Arkansas', [
    ['The University of Arkansas is in this city', 'Fayetteville'],
    ["Fayetteville's street known for its bars and music", 'Dickson Street'],
    ['This chicken company is headquartered in Springdale', 'Tyson Foods'],
    ['This trucking company is headquartered in Lowell', 'J.B. Hunt'],
    ['Alice Walton founded this art museum in Bentonville', 'Crystal Bridges']]]
].map(([n, c]) => ({ n, c: c.map(([q, a]) => ({ q, a })) }));
const GR0 = { rows: ['Cubs', 'Cardinals', 'Yankees'], cols: ['Red Sox', 'Dodgers', 'Braves'] };
const T0 = ['All I Want for Christmas Is You - Mariah Carey', 'Last Christmas - Wham!', 'Jingle Bell Rock - Bobby Helms', 'Rockin\' Around the Christmas Tree - Brenda Lee',
  'Feliz Navidad - José Feliciano', 'Mr. Brightside - The Killers', 'Sweet Caroline - Neil Diamond', 'Friends in Low Places - Garth Brooks',
  'Wagon Wheel - Darius Rucker', 'Stick Season - Noah Kahan', 'Don\'t Stop Believin\' - Journey', 'Livin\' on a Prayer - Bon Jovi'].join('\n');
const G0 = [
  { t: 'Fast Money', type: 'fm' }, { t: 'Jeopardy', type: 'jeop' }, { t: 'Krillion', type: 'link', url: 'https://krillion.io' },
  { t: 'Kabloom', type: 'link', url: 'https://kabloom.io' }, { t: 'Immaculate Grid', type: 'grid' }, { t: 'Name That Tune', type: 'tune' }];
const TYPES = { fm: 'Fast Money (Feud board)', jeop: 'Jeopardy', grid: 'Immaculate Grid', tune: 'Name That Tune', link: 'Link to a website', other: 'Played offline' };

/* ---------- state ---------- */
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !Array.isArray(S.games)) S = {};
S.nA = S.nA || ''; S.nB = S.nB || '';
S.games = S.games || G0.map(g => Object.assign({ id: uid(), pa: '', pb: '', w: -1 }, g));
/* Jeopardy category pool (older saves kept their 5 edited categories in S.jeop) */
S.jpool = S.jpool || structuredClone(S.jeop || J0); delete S.jeop;
if ((S.jpoolV || 0) < 1) { J1.forEach(c => { if (!S.jpool.some(x => x.n === c.n)) S.jpool.push(structuredClone(c)); }); S.jpoolV = 1; }
S.grid = S.grid || structuredClone(GR0);
S.tune = S.tune || { songs: T0, to: 5 };
S.run = S.run || {};
if (S.cur == null) S.cur = -1;
if (!S.code) { try { S.code = JSON.parse(localStorage.getItem('xmas-feud-host-v2')).code; } catch (e) {} S.code = S.code || FEUD.code(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
save();

const db = FEUD.connect();
const R = () => db.ref('games/' + S.code + '/s');
const tA = () => S.nA.trim() || 'Team 1', tB = () => S.nB.trim() || 'Team 2';
const tn = s => s ? tB() : tA();
const game = () => S.games[S.cur] || null;
const pn = s => { const g = game(); const p = g && (s ? g.pb : g.pa); return (p && p.trim()) || tn(s); };
const need = () => Math.floor(S.games.length / 2) + 1;
const wins = s => S.games.filter(g => g.w === s).length;
const runOf = (type) => { const g = game(); if (!g) return {}; const k = g.id; if (!S.run[k] || S.run[k].type !== type) S.run[k] = fresh(type); return S.run[k]; };
function fresh(type) {
  if (type === 'jeop') return { type, cats: pickBoard(), used: {}, p: [0, 0], clue: null, show: false };
  if (type === 'grid') return { type, cells: Array(9).fill(null), turn: 0, sel: -1, names: [], last: '' };
  if (type === 'tune') return { type, i: 0, p: [0, 0], rev: false };
  return { type };
}
/* pick 5 categories for a new Jeopardy board, skipping last game's when the pool allows */
function pickBoard() {
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ok = S.jpool.filter(c => c && c.n && c.c && c.c.some(x => x.q)), last = new Set(S.jeopLast || []);
  const pick = shuf(ok.filter(c => !last.has(c.n))).concat(shuf(ok.filter(c => last.has(c.n)))).slice(0, 5);
  S.jeopLast = pick.map(c => c.n);
  return structuredClone(pick);
}
const jcats = () => { const r = runOf('jeop'); if (!r.cats) { r.cats = pickBoard(); save(); } return r.cats; };
const songs = () => String(S.tune.songs || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => { const m = l.split(/\s+[-–—]\s+/); return { t: m[0], a: m.slice(1).join(' - ') }; });

/* ---------- sound ---------- */
let ac;
const tone = (f, d, type = 'sine', v = .25, at = 0) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) {} };
const ding = () => { tone(880, .5, 'triangle', .3); tone(1320, .7, 'triangle', .25, .12); };
const buzzSnd = () => { tone(150, .35, 'square', .3); tone(150, .45, 'square', .3, .4); };
const bzIn = () => { tone(740, .18, 'square', .25); tone(988, .3, 'square', .22, .16); };
const fanfare = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .4, 'triangle', .22, i * .12));
document.addEventListener('pointerdown', () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} }, { once: true });

/* ---------- buzzers: keyboard A / L, or phones (buzz.html) ---------- */
let B = { qid: '', open: false, who: -1, locked: [false, false], got: [] };
let bzRef = null, pickT = null;
function buzzReset() { if (bzRef) bzRef.off(); bzRef = null; clearTimeout(pickT); pickT = null; B = { qid: '', open: false, who: -1, locked: [false, false], got: [] }; }
function buzzOpen() {
  if (B.locked[0] && B.locked[1]) return;
  if (bzRef) bzRef.off();
  clearTimeout(pickT); pickT = null;
  Object.assign(B, { qid: Date.now().toString(36), open: true, who: -1, got: [] });
  if (db) { bzRef = R().child('buzz/' + B.qid); bzRef.on('child_added', s => took(s.key === 'b' ? 1 : 0, +s.val() || FEUD.now())); }
  tone(660, .12, 'square', .12);
  paint(); pushLive();
}
function took(side, t) {
  if (!B.open || B.locked[side] || B.got.some(x => x.side === side)) return;
  B.got.push({ side, t }); B.got.sort((a, b) => a.t - b.t);
  if (!pickT) pickT = setTimeout(() => { pickT = null; if (!B.open) return; const w = B.got.find(x => !B.locked[x.side]); if (w) { B.who = w.side; B.open = false; bzIn(); paint(); pushLive(); } }, 250);
}
/* a wrong answer locks that player out and reopens for the other one */
function buzzWrong() { if (B.who < 0) return 'none'; B.locked[B.who] = true; B.who = -1; if (B.locked[0] && B.locked[1]) { B.open = false; return 'both'; } buzzOpen(); return 'reopen'; }

/* ---------- live state for phones ---------- */
function pushLive() {
  if (!db) return;
  const g = game();
  const pub = { view, code: S.code, nA: tA(), nB: tB(), sA: wins(0), sB: wins(1), need: need(), cur: S.cur,
    game: g ? { t: g.t, type: g.type, pa: pn(0), pb: pn(1) } : false,
    games: S.games.map(x => ({ t: x.t, type: x.type, w: x.w, pa: x.pa || '', pb: x.pb || '' })),
    bz: { qid: B.qid, open: B.open, who: B.who, locked: B.locked } };
  const host = { at: FEUD.now() };
  if (g && g.type === 'jeop') { const r = runOf('jeop'); pub.jeop = { p: r.p, used: Object.keys(r.used), clue: r.clue || false, show: !!r.show, cats: jcats().map(c => c.n) };
    if (r.clue) { const c = jcats()[r.clue.c].c[r.clue.r]; pub.jeop.q = c.q; host.a = c.a; if (r.show) pub.jeop.a = c.a; } }
  if (g && g.type === 'tune') { const r = runOf('tune'), sg = songs()[r.i]; pub.tune = { i: r.i, n: songs().length, p: r.p, rev: !!r.rev, to: +S.tune.to || 5 }; if (sg) { host.t = sg.t; host.ar = sg.a; if (r.rev) Object.assign(pub.tune, { t: sg.t, ar: sg.a }); } }
  if (g && g.type === 'grid') { const r = runOf('grid'); pub.grid = { rows: S.grid.rows, cols: S.grid.cols, cells: r.cells.map(c => c || false), turn: r.turn, sel: r.sel, names: r.names, last: r.last || '' }; }
  R().child('live').set(pub).catch(e => console.error(e));
  R().child('host').set(host).catch(() => {});
}
const sync = () => { save(); paint(); pushLive(); };

/* ---------- views ---------- */
let view = 'series';
function show(v) {
  view = v;
  ['series', 'game', 'join', 'edit'].forEach(x => $('v' + x[0].toUpperCase() + x.slice(1)).hidden = x !== v);
  [['tSeries', 'series'], ['tJoin', 'join'], ['tEdit', 'edit']].forEach(([b, x]) => $(b).classList.toggle('on', x === v));
  if (v === 'edit') renderEdit();
  if (v === 'join') renderJoin();
  paint(); pushLive();
}
function paint() {
  if (view === 'series') renderSeries();
  if (view === 'game') renderGame();
}

/* ---------- series ---------- */
function renderSeries() {
  if (document.activeElement !== $('nA')) $('nA').value = S.nA;
  if (document.activeElement !== $('nB')) $('nB').value = S.nB;
  const a = wins(0), b = wins(1), n = need(), left = S.games.filter(g => g.w < 0).length;
  $('sA').textContent = a; $('sB').textContent = b;
  $('toWin').textContent = `First to ${n} of ${S.games.length}`;
  const ch = $('champ');
  ch.hidden = !(a >= n || b >= n || (!left && a === b));
  ch.textContent = a >= n ? `🏆 ${tA()} wins the series!` : b >= n ? `🏆 ${tB()} wins the series!` : `Tied ${a}-${b}. Tiebreaker time!`;
  if (inSeriesInput()) return;   // don't rebuild while someone is typing a name
  $('games').innerHTML = S.games.map((g, i) => {
    const w = g.w === 0 ? `<span class="w" style="background:var(--ta)">${esc(tA())} ✓</span>` : g.w === 1 ? `<span class="w" style="background:var(--tb)">${esc(tB())} ✓</span>` : '';
    const play = g.type === 'link' ? `Open ${esc(hostOf(g.url))} ↗` : g.type === 'fm' ? 'Open Fast Money' : g.type === 'other' ? 'Set as current' : 'Play';
    return `<div class="g${i === S.cur ? ' cur' : ''}${g.w === 0 ? ' wa' : g.w === 1 ? ' wb' : ''}">
      <h3><i>${i + 1}</i>${esc(g.t)}${w}</h3>
      <div class="mu"><input class="in a" data-pg="${i}" data-s="a" maxlength="20" placeholder="${esc(tA())} player" value="${esc(g.pa || '')}"><span>vs</span><input class="in b" data-pg="${i}" data-s="b" maxlength="20" placeholder="${esc(tB())} player" value="${esc(g.pb || '')}"></div>
      <div class="row"><button class="btn${i === S.cur || g.w < 0 ? ' on' : ''}" data-play="${i}">${play}</button></div>
      <div class="row"><button class="btn${g.w === 0 ? ' ta' : ''}" data-win="${i}" data-s="0">${esc(tA())} won</button><button class="btn${g.w === 1 ? ' tb' : ''}" data-win="${i}" data-s="1">${esc(tB())} won</button></div>
    </div>`;
  }).join('');
}
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'link'; } }
function setWin(i, s) {
  const g = S.games[i]; if (!g) return;
  const before = [wins(0), wins(1)];
  g.w = g.w === s ? -1 : s;       // tapping the same winner again undoes it
  if (g.w >= 0) { ding(); if (before[s] < need() && wins(s) >= need()) setTimeout(fanfare, 500); }
  sync();
}
function play(i) {
  const g = S.games[i]; if (!g) return;
  S.cur = i; buzzReset(); save();
  if (g.type === 'link') { window.open(g.url, '_blank', 'noopener'); sync(); return; }
  if (g.type === 'fm') { location.href = 'index.html?h2h=1#fm'; return; }
  if (g.type === 'other') { sync(); return; }
  show('game');
}
$('nA').addEventListener('input', e => { S.nA = e.target.value; save(); clearTimeout(pushLive.t); pushLive.t = setTimeout(pushLive, 400); });
$('nB').addEventListener('input', e => { S.nB = e.target.value; save(); clearTimeout(pushLive.t); pushLive.t = setTimeout(pushLive, 400); });
['nA', 'nB'].forEach(k => $(k).addEventListener('blur', () => setTimeout(() => { if (!inSeriesInput()) renderSeries(); }, 0)));
function inSeriesInput() { const a = document.activeElement; return !!(a && a.tagName === 'INPUT' && $('vSeries').contains(a)); }
$('games').addEventListener('input', e => { const t = e.target; if (t.dataset.pg == null) return; S.games[+t.dataset.pg][t.dataset.s === 'a' ? 'pa' : 'pb'] = t.value; save(); clearTimeout(pushLive.t); pushLive.t = setTimeout(pushLive, 400); });
$('games').addEventListener('focusout', () => setTimeout(() => { if (!inSeriesInput()) renderSeries(); }, 0));
$('games').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.win != null) setWin(+b.dataset.win, +b.dataset.s);
  if (b.dataset.play != null) play(+b.dataset.play);
});

/* ---------- a game on the TV ---------- */
function renderGame() {
  const g = game(); if (!g) { show('series'); return; }
  $('gTitle').textContent = g.t;
  if (g.type === 'jeop') renderJeop();
  else if (g.type === 'grid') renderGrid();
  else if (g.type === 'tune') renderTune();
}
function pods(pts, opts = {}) {
  $('pods').innerHTML = [0, 1].map(s => `<div class="pod ${s ? 'b' : 'a'}${B.who === s || opts.turn === s ? ' hot' : ''}${B.locked[s] ? ' out' : ''}">
    <div class="nm">${esc(pn(s))}<small>${esc(tn(s))}${opts.keys === false ? '' : ` · buzz <kbd>${s ? 'L' : 'A'}</kbd>`}</small></div>${pts ? `<div class="pt">${pts[s]}</div>` : ''}</div>`).join('');
}
function endBar(msg, lead) {
  const g = game();
  $('gEnd').innerHTML = `<div class="endbar"><b>${esc(msg)}</b><button class="btn${lead === 0 ? ' ta' : ''}" data-gw="0">Give the point to ${esc(tA())}</button><button class="btn${lead === 1 ? ' tb' : ''}" data-gw="1">Give the point to ${esc(tB())}</button>${g && g.w >= 0 ? `<span class="dim">Point: ${esc(tn(g.w))} ✓</span>` : ''}</div>`;
}
$('gEnd').addEventListener('click', e => { const b = e.target.closest('[data-gw]'); if (b) { setWin(S.cur, +b.dataset.gw); renderGame(); } });
$('gKeys').addEventListener('click', e => {
  const b = e.target.closest('#jNew'); if (!b) return;
  const g = game(), r = runOf('jeop');
  if (Object.keys(r.used).length && !b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Tap again: new board, scores reset'; setTimeout(() => { if (b.isConnected) { b.textContent = 'New board'; delete b.dataset.armed; } }, 3000); return; }
  S.run[g.id] = fresh('jeop'); buzzReset(); sync();
});
$('backS').onclick = () => { buzzReset(); show('series'); };

/* Jeopardy */
function renderJeop() {
  const r = runOf('jeop'), cats = jcats();
  $('gKeys').innerHTML = r.clue ? '<kbd>Space</kbd> buzzers · <kbd>C</kbd> correct · <kbd>W</kbd> wrong · <kbd>Enter</kbd> show answer · <kbd>Esc</kbd> board' : 'Click a clue to open it <button class="btn" id="jNew" style="margin-left:10px">New board</button>';
  if (!r.clue) {
    $('gBody').innerHTML = `<div class="jb" style="--c:${cats.length}">${cats.map(c => `<div class="cat">${esc(c.n)}</div>`).join('')}${[0, 1, 2, 3, 4].map(row => cats.map((c, ci) => { const k = ci + ':' + row, u = r.used[k]; return `<button class="${u ? 'used' : ''}" data-jc="${ci}" data-jr="${row}"${u ? ' tabindex="-1"' : ''}>${u ? '' : (row + 1) * 100}</button>`; }).join('')).join('')}</div>`;
  } else {
    const c = cats[r.clue.c], q = c.c[r.clue.r], v = (r.clue.r + 1) * 100;
    const st = r.show ? '' : B.who >= 0 ? `<b style="color:var(--gold)">${esc(pn(B.who))}</b>&nbsp;buzzed in!` : B.open ? 'Buzzers open…' : B.locked[0] && B.locked[1] ? 'Nobody got it.' : 'Read the clue, then open the buzzers.';
    $('gBody').innerHTML = `<div class="clue"><div class="cv">${esc(c.n)} · ${v}</div><div class="cq">${esc(q.q)}</div>${r.show ? `<div class="ca">${esc(q.a)}</div>` : ''}</div>
      <div class="status" style="margin-top:12px"><span class="sp">${st}</span>${r.show ? '<button class="btn on" id="jBack">Back to the board</button>' : `<button class="btn" id="jOpen"${B.open || B.who >= 0 ? ' disabled' : ''}>Open buzzers</button><button class="btn green" id="jOk"${B.who < 0 ? ' disabled' : ''}>Correct</button><button class="btn red" id="jNo"${B.who < 0 ? ' disabled' : ''}>Wrong</button><button class="btn" id="jShow">Show answer</button>`}</div>`;
  }
  pods(r.p);
  const all = cats.length * 5, done = Object.keys(r.used).length;
  if (done >= all && !r.clue) { const lead = r.p[0] === r.p[1] ? -1 : r.p[0] > r.p[1] ? 0 : 1; endBar(lead < 0 ? 'Tied!' : `${pn(lead)} wins Jeopardy`, lead); } else $('gEnd').innerHTML = '';
}
function jOpenClue(c, row) { const r = runOf('jeop'); if (r.used[c + ':' + row] || !jcats()[c]) return; r.clue = { c, r: row }; r.show = false; buzzReset(); sync(); }
function jVal() { const r = runOf('jeop'); return r.clue ? (r.clue.r + 1) * 100 : 0; }
function jShow() { const r = runOf('jeop'); if (!r.clue) return; r.show = true; r.used[r.clue.c + ':' + r.clue.r] = 1; B.open = false; sync(); }
function jOk() { const r = runOf('jeop'); if (!r.clue || r.show || B.who < 0) return; r.p[B.who] += jVal(); ding(); jShow(); }
function jNo() { const r = runOf('jeop'); if (!r.clue || r.show || B.who < 0) return; r.p[B.who] -= jVal(); buzzSnd(); if (buzzWrong() === 'both') jShow(); else sync(); }
function jBack() { const r = runOf('jeop'); if (r.clue && !r.show) jShow(); r.clue = null; r.show = false; buzzReset(); sync(); }

/* Immaculate Grid, tic-tac-toe style */
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function gridWin(cells) { for (const l of LINES) { const s = cells[l[0]] && cells[l[0]].s; if (s != null && l.every(i => cells[i] && cells[i].s === s)) return { s, l }; } return null; }
function renderGrid() {
  const r = runOf('grid'), w = gridWin(r.cells), full = r.cells.every(Boolean);
  $('gKeys').innerHTML = 'Click a square, type the name they said, then judge it';
  const rows = S.grid.rows, cols = S.grid.cols;
  $('gBody').innerHTML = `<div class="ig"><div class="h corner"></div>${cols.map(c => `<div class="h">${esc(c)}</div>`).join('')}${[0, 1, 2].map(ri => `<div class="h">${esc(rows[ri] || '')}</div>${[0, 1, 2].map(ci => { const i = ri * 3 + ci, c = r.cells[i]; return `<button data-gi="${i}" class="${c ? (c.s ? 'b' : 'a') : ''}${r.sel === i ? ' sel' : ''}${w && w.l.includes(i) ? ' win' : ''}">${c ? `${esc(c.n)}<small>${esc(pn(c.s))}</small>` : r.sel === i ? '?' : ''}</button>`; }).join('')}`).join('')}</div>
    ${w || full ? '' : `<div class="gform">${r.sel >= 0 ? `<b>${esc(rows[Math.floor(r.sel / 3)] || '')} + ${esc(cols[r.sel % 3] || '')}:</b><input class="in" id="gName" placeholder="Who did ${esc(pn(r.turn))} name?" autocomplete="off"><button class="btn green" id="gOk">Correct</button><button class="btn red" id="gNo">Wrong</button>` : `<span class="dim" style="flex:1"><b style="color:var(--ink)">${esc(pn(r.turn))}</b>'s turn: pick a square.</span>`}<button class="btn" id="gTurn">Switch turn</button></div>`}
    <p class="used">${r.last ? esc(r.last) + ' · ' : ''}${r.names.length ? 'Already used: ' + r.names.map(esc).join(', ') : 'No names used yet. Each name can only be used once.'}</p>`;
  pods([r.cells.filter(c => c && c.s === 0).length, r.cells.filter(c => c && c.s === 1).length], { turn: w || full ? -1 : r.turn, keys: false });
  if (w) endBar(`${pn(w.s)} got three in a row!`, w.s);
  else if (full) { const a = r.cells.filter(c => c.s === 0).length, b = 9 - a; endBar(`Board full: ${a}-${b}`, a === b ? -1 : a > b ? 0 : 1); }
  else $('gEnd').innerHTML = '';
  const gi = $('gName'); if (gi) setTimeout(() => gi.focus(), 30);
}
const nrm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function gSel(i) { const r = runOf('grid'); if (r.cells[i] || gridWin(r.cells)) return; r.sel = r.sel === i ? -1 : i; sync(); }
function gJudge(ok, name) {
  const r = runOf('grid'); if (r.sel < 0) return;
  name = String(name || '').trim().slice(0, 30);
  if (ok && name && r.names.some(n => nrm(n) === nrm(name))) { r.last = `${name} was already used. That's a miss.`; ok = false; }
  if (ok) { r.cells[r.sel] = { s: r.turn, n: name || '✓' }; if (name) r.names.push(name); r.last = `${pn(r.turn)} took the square with ${name || 'a correct answer'}.`; ding(); if (gridWin(r.cells)) setTimeout(fanfare, 400); }
  else { if (name && !r.names.some(n => nrm(n) === nrm(name))) r.names.push(name); r.last = r.last && r.last.includes('already used') ? r.last : `${pn(r.turn)} missed${name ? ' with ' + name : ''}.`; buzzSnd(); }
  r.sel = -1; r.turn = 1 - r.turn; sync();
}
function gTurn() { const r = runOf('grid'); r.turn = 1 - r.turn; r.sel = -1; sync(); }

/* Name That Tune */
function renderTune() {
  const r = runOf('tune'), list = songs(), sg = list[r.i], to = +S.tune.to || 5;
  $('gKeys').innerHTML = '<kbd>Space</kbd> buzzers · <kbd>C</kbd> correct · <kbd>W</kbd> wrong · <kbd>Enter</kbd> reveal · <kbd>N</kbd> next song';
  const won = r.p[0] >= to ? 0 : r.p[1] >= to ? 1 : -1;
  const st = !sg ? 'Out of songs! Add more in Edit.' : r.rev ? '' : B.who >= 0 ? `<b style="color:var(--gold)">${esc(pn(B.who))}</b>&nbsp;buzzed in!` : B.open ? 'Buzzers open. Name that tune!' : B.locked[0] && B.locked[1] ? 'Nobody got it.' : 'Start the song on Spotify, then open the buzzers.';
  $('gBody').innerHTML = `<div class="tune"><div class="no">SONG ${Math.min(r.i + 1, list.length)} OF ${list.length} · FIRST TO ${to}</div>${r.rev && sg ? `<div class="tt">${esc(sg.t)}</div><div class="ar">${esc(sg.a)}</div>` : '<div class="note">🎵</div>'}</div>
    <div class="status" style="margin-top:12px"><span class="sp">${st}</span>${won >= 0 ? '' : r.rev || !sg ? `<button class="btn on" id="tNext"${sg ? '' : ' disabled'}>Next song</button>` : `<button class="btn" id="tOpen"${B.open || B.who >= 0 ? ' disabled' : ''}>Open buzzers</button><button class="btn green" id="tOk"${B.who < 0 ? ' disabled' : ''}>Correct</button><button class="btn red" id="tNo"${B.who < 0 ? ' disabled' : ''}>Wrong</button><button class="btn" id="tRev">Reveal</button>`}</div>`;
  pods(r.p);
  if (won >= 0) endBar(`${pn(won)} wins Name That Tune!`, won); else $('gEnd').innerHTML = '';
}
function tRev() { const r = runOf('tune'); r.rev = true; B.open = false; sync(); }
function tOk() { const r = runOf('tune'); if (r.rev || B.who < 0) return; r.p[B.who]++; ding(); if (r.p[B.who] >= (+S.tune.to || 5)) setTimeout(fanfare, 400); tRev(); }
function tNo() { const r = runOf('tune'); if (r.rev || B.who < 0) return; buzzSnd(); if (buzzWrong() === 'both') tRev(); else sync(); }
function tNext() { const r = runOf('tune'); if (r.i < songs().length) r.i++; r.rev = false; buzzReset(); sync(); }

/* clicks and keys inside a game */
$('gBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.jc != null) return jOpenClue(+b.dataset.jc, +b.dataset.jr);
  if (b.dataset.gi != null) return gSel(+b.dataset.gi);
  ({ jOpen: buzzOpen, jOk, jNo, jShow, jBack, gOk: () => gJudge(true, $('gName').value), gNo: () => gJudge(false, $('gName').value), gTurn, tOpen: buzzOpen, tOk, tNo, tRev, tNext }[b.id] || (() => {}))();
});
$('gBody').addEventListener('keydown', e => { if (e.target.id === 'gName' && e.key === 'Enter') { e.preventDefault(); gJudge(true, e.target.value); } });
document.addEventListener('keydown', e => {
  if (view !== 'game' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey) return;
  const g = game(); if (!g) return;
  const k = e.key.toLowerCase();
  if (k === 'a' || k === 'l') { if (B.open) took(k === 'l' ? 1 : 0, FEUD.now()); return; }
  if (g.type === 'jeop') { const r = runOf('jeop'); if (!r.clue) return; if (k === ' ') { e.preventDefault(); if (!r.show && !B.open && B.who < 0) buzzOpen(); } else if (k === 'c') jOk(); else if (k === 'w' || k === 'x') jNo(); else if (k === 'enter') jShow(); else if (k === 'escape' || k === 'b') jBack(); }
  if (g.type === 'tune') { const r = runOf('tune'); if (k === ' ') { e.preventDefault(); if (!r.rev && !B.open && B.who < 0) buzzOpen(); } else if (k === 'c') tOk(); else if (k === 'w' || k === 'x') tNo(); else if (k === 'enter') tRev(); else if (k === 'n') tNext(); }
});

/* ---------- commands from the host phone ---------- */
function attachCmds() {
  if (!db) return;
  R().child('cmd').on('child_added', s => {
    const c = s.val() || {}; s.ref.remove();
    if (!c.at || FEUD.now() - c.at > 30000) return;
    const g = game();
    switch (c.type) {
      case 'win': setWin(c.g, c.s); if (view === 'game') renderGame(); break;
      case 'play': play(c.g); break;
      case 'series': buzzReset(); show('series'); break;
      case 'pl': if (S.games[c.g]) { S.games[c.g][c.s ? 'pb' : 'pa'] = String(c.v || '').slice(0, 20); sync(); } break;
      case 'open': if (g && (g.type === 'jeop' || g.type === 'tune')) buzzOpen(); break;
      case 'jclue': jOpenClue(c.c, c.r); break;
      case 'ok': if (g && g.type === 'jeop') jOk(); else if (g && g.type === 'tune') tOk(); break;
      case 'no': if (g && g.type === 'jeop') jNo(); else if (g && g.type === 'tune') tNo(); break;
      case 'reveal': if (g && g.type === 'jeop') jShow(); else if (g && g.type === 'tune') tRev(); break;
      case 'back': jBack(); break;
      case 'next': tNext(); break;
      case 'gsel': gSel(c.i); break;
      case 'gjudge': gJudge(!!c.ok, c.n); break;
      case 'gturn': gTurn(); break;
    }
  });
}

/* ---------- phones screen ---------- */
let qrFor = '';
function renderJoin() {
  const u = new URL('buzz.html?g=' + S.code, location.href).href, h = new URL('shost.html?g=' + S.code, location.href).href;
  $('jLink').textContent = u.replace(/^https?:\/\//, ''); $('jLink').href = u;
  $('hLink').textContent = h.replace(/^https?:\/\//, ''); $('hLink').href = h;
  $('jCode').textContent = S.code; $('noFb').hidden = !!db;
  if (qrFor !== u) { qrFor = u; $('sqr').innerHTML = ''; try { new QRCode($('sqr'), { text: u, width: 200, height: 200, correctLevel: QRCode.CorrectLevel.M }); } catch (e) { $('sqr').textContent = 'QR unavailable'; } }
}

/* ---------- edit ---------- */
function renderEdit() {
  $('eGames').innerHTML = S.games.map((g, i) => `<div class="erow"><b style="font-family:Anton;color:var(--dim);text-align:center">${i + 1}</b>
    <input class="in" data-eg="${i}" data-f="t" value="${esc(g.t)}" aria-label="Game name">
    <select class="in" data-eg="${i}" data-f="type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}"${g.type === k ? ' selected' : ''}>${v}</option>`).join('')}</select>
    <input class="in" data-eg="${i}" data-f="url" value="${esc(g.url || '')}" placeholder="https://… (link games only)"${g.type === 'link' ? '' : ' disabled'}>
    <span style="display:flex;gap:4px"><button class="btn" data-up="${i}" aria-label="Move up">↑</button><button class="btn" data-del="${i}">Remove</button></span></div>`).join('');
  $('eJ').innerHTML = S.jpool.map((c, ci) => `<div><div style="display:flex;gap:6px"><input class="in" data-jn="${ci}" value="${esc(c.n)}" aria-label="Category" style="font-weight:700"><button class="btn" data-jdel="${ci}" aria-label="Remove category">✕</button></div>${c.c.map((x, r) => `<label>${(r + 1) * 100}</label><input class="in" data-jq="${ci}:${r}" value="${esc(x.q)}" placeholder="Clue"><input class="in" data-ja="${ci}:${r}" value="${esc(x.a)}" placeholder="Answer" style="font-size:14px;color:#c9d4f2">`).join('')}</div>`).join('') + `<div style="display:grid;place-items:center"><button class="btn on" id="jAdd">+ Add category</button></div>`;
  $('eGr').value = S.grid.rows.join('\n'); $('eGc').value = S.grid.cols.join('\n');
  $('eT').value = S.tune.songs; $('eTt').value = S.tune.to;
}
$('vEdit').addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.eg != null) { const g = S.games[+d.eg]; g[d.f] = t.value; if (d.f === 'type') { renderEdit(); } }
  else if (d.jn != null) S.jpool[+d.jn].n = t.value;
  else if (d.jq != null) { const [c, r] = d.jq.split(':'); S.jpool[+c].c[+r].q = t.value; }
  else if (d.ja != null) { const [c, r] = d.ja.split(':'); S.jpool[+c].c[+r].a = t.value; }
  else if (t.id === 'eGr' || t.id === 'eGc') { const v = t.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 3); S.grid[t.id === 'eGr' ? 'rows' : 'cols'] = v; }
  else if (t.id === 'eT') S.tune.songs = t.value;
  else if (t.id === 'eTt') S.tune.to = Math.max(1, Math.min(20, +t.value || 5));
  save(); clearTimeout(pushLive.t); pushLive.t = setTimeout(pushLive, 600);
});
$('vEdit').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.up != null) { const i = +b.dataset.up; if (i > 0) { [S.games[i - 1], S.games[i]] = [S.games[i], S.games[i - 1]]; if (S.cur === i) S.cur--; else if (S.cur === i - 1) S.cur++; } save(); renderEdit(); }
  if (b.dataset.del != null) { if (b.dataset.armed) { const i = +b.dataset.del; S.games.splice(i, 1); if (S.cur === i) S.cur = -1; else if (S.cur > i) S.cur--; save(); renderEdit(); } else { b.dataset.armed = 1; b.textContent = 'Tap again'; setTimeout(() => { b.textContent = 'Remove'; delete b.dataset.armed; }, 3000); } }
  if (b.dataset.jdel != null) { if (b.dataset.armed) { S.jpool.splice(+b.dataset.jdel, 1); save(); renderEdit(); } else { b.dataset.armed = 1; b.textContent = 'Sure?'; setTimeout(() => { if (b.isConnected) { b.textContent = '✕'; delete b.dataset.armed; } }, 3000); } }
  if (b.id === 'jAdd') { S.jpool.push({ n: 'New category', c: [0, 1, 2, 3, 4].map(() => ({ q: '', a: '' })) }); save(); renderEdit(); }
  if (b.id === 'addG') { S.games.push({ id: uid(), t: 'Game ' + (S.games.length + 1), type: 'other', pa: '', pb: '', w: -1 }); save(); renderEdit(); }
  if (b.id === 'resetSeries') { if (b.dataset.armed) { S.games.forEach(g => { g.w = -1; g.pa = ''; g.pb = ''; }); S.run = {}; S.cur = -1; save(); b.textContent = 'Results cleared'; delete b.dataset.armed; } else { b.dataset.armed = 1; b.textContent = 'Tap again: clears every result and matchup'; setTimeout(() => { b.textContent = 'Reset results'; delete b.dataset.armed; }, 3000); } }
});

/* ---------- wiring ---------- */
$('tSeries').onclick = () => { buzzReset(); show('series'); };
$('tJoin').onclick = () => show('join');
$('tEdit').onclick = () => show('edit');
$('fsBtn').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} };
attachCmds();
const g0 = game();
show(g0 && ['jeop', 'grid', 'tune'].includes(g0.type) && location.hash === '#game' ? 'game' : 'series');
}
