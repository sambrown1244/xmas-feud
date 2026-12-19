/* The Series: a head-to-head night of games between two teams, one point per game.
   This file runs the TV. Built-in games (Jeopardy, Immaculate Grid, Name That Tune) play here;
   Fast Money is head to head here (the host runs it from remote.html); link games (Krillion, Kabloom) open in a new tab.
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
  { t: 'Kabloom', type: 'link', url: 'https://kabloom.io' }, { t: 'Immaculate Grid', type: 'grid' }, { t: 'Name That Tune', type: 'tune' }, { t: 'Pin It', type: 'pin' }];
const TYPES = { pin: 'Pin It (map)', fm: 'Fast Money', jeop: 'Jeopardy', grid: 'Immaculate Grid', tune: 'Name That Tune', link: 'Link to a website', other: 'Played offline' };

/* ---------- state ---------- */
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !Array.isArray(S.games)) S = {};
S.nA = S.nA || ''; S.nB = S.nB || '';
S.games = S.games || G0.map(g => Object.assign({ id: uid(), pa: '', pb: '', w: -1 }, g));
S.games.forEach(g => { if (g.type === 'kril') { g.type = 'link'; g.url = 'https://krillion.io'; } if (g.type === 'kab') { g.type = 'link'; g.url = 'https://kabloom.io'; } });
if (!S.games.some(g => g.type === 'pin')) S.games.push({ id: uid(), t: 'Pin It', type: 'pin', pa: '', pb: '', w: -1 });
/* Jeopardy category pool (older saves kept their 5 edited categories in S.jeop) */
S.jpool = S.jpool || structuredClone(S.jeop || J0); delete S.jeop;
if ((S.jpoolV || 0) < 1) { J1.forEach(c => { if (!S.jpool.some(x => x.n === c.n)) S.jpool.push(structuredClone(c)); }); S.jpoolV = 1; }
S.grid = S.grid || structuredClone(GR0);
S.tune = S.tune || { songs: window.TUNE_SONGS || T0, to: 7 };
if ((S.tuneV || 0) < 2 && window.TUNE_SONGS) {
  const have = new Set(String(S.tune.songs || '').split(/\r?\n/).map(l => l.trim().toLowerCase()).filter(Boolean));
  const add = TUNE_SONGS.split('\n').filter(l => l.trim() && !have.has(l.trim().toLowerCase()));
  S.tune.songs = [String(S.tune.songs || '').trim(), ...add].filter(Boolean).join('\n');
  S.tune.to = 7; S.tuneV = 2;
}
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
  if (type === 'grid') return { type, cells: Array(9).fill(null), turn: 0, sel: -1, names: [], last: '', chk: null, sport: null, rows: null, cols: null };
  if (type === 'fm') return { type, qs: fmPickQs(), res: [null, null], cur: null };
  if (type === 'pin') return { type, order: pinOrder(), i: 0, p: [0, 0], round: null };
  if (type === 'kab') return { type, theme: pickKab(), res: [null, null], cur: null };
  if (type === 'kril') return { type, prompts: pickKril(), res: [null, null], cur: null };
  if (type === 'tune') return { type, i: 0, p: [0, 0], rev: false, order: tuneOrder(songs()) };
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
  if (!pickT) pickT = setTimeout(() => { pickT = null; if (!B.open) return; const w = B.got.find(x => !B.locked[x.side]); if (w) { B.who = w.side; B.open = false; clipStop(); bzIn(); paint(); pushLive(); } }, 250);
}
/* a wrong answer locks that player out and reopens for the other one */
function buzzWrong() { if (B.who < 0) return 'none'; B.locked[B.who] = true; B.who = -1; if (B.locked[0] && B.locked[1]) { B.open = false; return 'both'; } buzzOpen(); return 'reopen'; }

/* ---------- live state for phones ---------- */
function pushLive() {
  if (!db) return;
  const g = game();
  const pub = { view, code: S.code, nA: tA(), nB: tB(), roster: { pool: S.roster.pool.length, a: S.roster.a, b: S.roster.b }, sA: wins(0), sB: wins(1), need: need(), cur: S.cur,
    game: g ? { t: g.t, type: g.type, pa: pn(0), pb: pn(1) } : false,
    games: S.games.map(x => ({ t: x.t, type: x.type, w: x.w, pa: x.pa || '', pb: x.pb || '' })),
    bz: { qid: B.qid, open: B.open, who: B.who, locked: B.locked } };
  const host = { at: FEUD.now() };
  if (g && g.type === 'jeop') { const r = runOf('jeop'); pub.jeop = { p: r.p, used: Object.keys(r.used), clue: r.clue || false, show: !!r.show, cats: jcats().map(c => c.n) };
    if (r.clue) { const c = jcats()[r.clue.c].c[r.clue.r]; pub.jeop.q = c.q; host.a = c.a; if (r.show) pub.jeop.a = c.a; } }
  if (g && g.type === 'tune') { const r = runOf('tune'), sg = curSong(r); pub.tune = { i: r.i, n: songs().length, p: r.p, rev: !!r.rev, to: +S.tune.to || 5 }; if (sg) { host.t = sg.t; host.ar = sg.a; if (r.rev) Object.assign(pub.tune, { t: sg.t, ar: sg.a }); } }
  if (g && g.type === 'pin') { const r = runOf('pin'); if (!r.round) { pinNewRound(r); save(); } const rd = r.round, c = pinCity(r); pub.pin = { city: c ? c[0] : '', id: rd.id, phase: rd.phase, locked: [!!rd.pins[0], !!rd.pins[1]], p: r.p, to: PIN_TO, n: r.i + 1, d: rd.phase === 'reveal' ? rd.d.map(x => x == null ? -1 : x) : false, win: rd.win, t: rd.phase === 'reveal' && c ? PinGeo([c[2], c[1]]) : false, pins: rd.phase === 'reveal' ? rd.pins.map(p => p || false) : false }; }
  if (g && isSolo(g.type)) { const r = runOf(g.type), c = r.cur; pub.solo = { type: g.type, theme: g.type === 'kab' ? r.theme.n : '', res: r.res.map(x => x ? { name: x.name, score: x.score } : false), cur: c ? { k: c.k, i: c.i, phase: c.phase, hold: !!c.hold, fb: c.fb || false, q: c.phase === 'run' ? (g.type === 'kab' ? r.theme.qs[c.i].q : r.prompts[c.i].p) : '' } : false }; }
  if (g && g.type === 'fm') { const r = runOf('fm'); host.fm = { qs: r.qs.map(q => ({ q: q.q, a: q.a.map(x => [x.t, +x.p || 0]) })), cur: r.cur ? { k: r.cur.k, phase: r.cur.phase } : false,
    res: r.res.map(x => x ? { name: x.name, a: [0, 1, 2, 3, 4].map(i => x.answers[i] == null ? '' : x.answers[i]), has: [0, 1, 2, 3, 4].map(i => x.answers[i] != null), m: [0, 1, 2, 3, 4].map(i => x.m[i] || ''), pts: [0, 1, 2, 3, 4].map(i => +x.pts[i] || 0), revA: [0, 1, 2, 3, 4].map(i => !!x.revA[i]), rev: [0, 1, 2, 3, 4].map(i => !!x.rev[i]) } : false) }; }
  if (g && g.type === 'grid') { const r = runOf('grid'); if (!r.rows) pub.grid = { pick: true, sports: ['mlb', 'nba', 'nfl', 'cfb'].map(k => [k, GRID_TEAMS[k].emoji + ' ' + GRID_TEAMS[k].name]) }; else pub.grid = { sport: r.sport || '', rows: r.rows.map(x => x.n), cols: r.cols.map(x => x.n), cells: r.cells.map(c => c || false), turn: r.turn, sel: r.sel, names: r.names, last: r.last || '', chk: r.chk ? { n: r.chk.n, st: r.chk.st, title: r.chk.title || '', pts: r.chk.pts || 0, r: !!r.chk.r, c: !!r.chk.c } : false }; }
  R().child('live').set(pub).catch(e => console.error(e));
  db.ref('games/' + S.code).child('live').set(fmLive()).catch(() => {});
  R().child('host').set(host).catch(() => {});
}
const sync = () => { save(); paint(); pushLive(); };

/* ---------- views ---------- */
let view = 'series';
function show(v) {
  view = v;
  ['teams', 'series', 'game', 'edit'].forEach(x => $('v' + x[0].toUpperCase() + x.slice(1)).hidden = x !== v);
  [['tTeams', 'teams'], ['tSeries', 'series'], ['tEdit', 'edit']].forEach(([b, x]) => $(b).classList.toggle('on', x === v));
  if (v === 'edit') renderEdit();
  paint(); pushLive();
}
function paint() {
  if (view === 'teams') renderTeams();
  if (view === 'series') renderSeries();
  if (view === 'game') renderGame();
}

/* ---------- series ---------- */
function renderSeries() {
  $('dlA').innerHTML = S.roster.a.map(n => `<option value="${esc(n)}">`).join(''); $('dlB').innerHTML = S.roster.b.map(n => `<option value="${esc(n)}">`).join('');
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
    const play = g.type === 'link' ? `Open ${esc(hostOf(g.url))} ↗` :  g.type === 'other' ? 'Set as current' : 'Play';
    return `<div class="g${i === S.cur ? ' cur' : ''}${g.w === 0 ? ' wa' : g.w === 1 ? ' wb' : ''}">
      <h3><i>${i + 1}</i>${esc(g.t)}${w}</h3>
      <div class="mu"><input class="in a" data-pg="${i}" data-s="a" list="dlA" autocomplete="off" maxlength="20" placeholder="${esc(tA())} player" value="${esc(g.pa || '')}"><span>vs</span><input class="in b" data-pg="${i}" data-s="b" list="dlB" autocomplete="off" maxlength="20" placeholder="${esc(tB())} player" value="${esc(g.pb || '')}"></div>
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
  else if (g.type === 'fm') renderFM();
  else if (g.type === 'pin') renderPin();
  else if (isSolo(g.type)) renderSolo();
}
/* a QR code as an image, drawn once per link and reused */
const qrCache = {};
function qrImg(url, size) {
  if (!(url in qrCache)) {
    const d = document.createElement('div');
    try { new QRCode(d, { text: url, width: 256, height: 256, correctLevel: QRCode.CorrectLevel.M }); const c = d.querySelector('canvas'); qrCache[url] = c ? c.toDataURL() : ((d.querySelector('img') || {}).src || ''); } catch (e) { qrCache[url] = ''; }
  }
  return qrCache[url] ? `<img src="${qrCache[url]}" width="${size}" height="${size}" alt="QR code" style="background:#fff;padding:6px;border-radius:10px">` : '';
}
const buzzUrl = s => new URL('buzz.html?g=' + S.code + '&s=' + s, location.href).href;
function pods(pts, opts = {}) {
  const qrFor = opts.qrUrl || (opts.keys !== false && db ? buzzUrl : null), qr = !!qrFor, ql = opts.qrLabel || 'Scan to buzz';   // a scan code on each podium
  $('pods').innerHTML = [0, 1].map(s => `<div class="pod ${s ? 'b' : 'a'}${B.who === s || opts.turn === s ? ' hot' : ''}${B.locked[s] ? ' out' : ''}">
    ${qr && !s ? `<div class="pq">${qrImg(qrFor(s), 90)}<small>${ql}</small></div>` : ''}
    <div class="nm"${s ? ' style="text-align:right;margin-left:auto"' : ''}>${esc(pn(s))}<small>${esc(tn(s))}${opts.keys === false ? '' : ` · or press <kbd>${s ? 'L' : 'A'}</kbd>`}</small></div>${pts ? `<div class="pt">${pts[s]}</div>` : ''}
    ${qr && s ? `<div class="pq"><small style="text-align:right">${ql}</small>${qrImg(qrFor(s), 90)}</div>` : ''}</div>`).join('');
}
function endBar(msg, lead) {
  const g = game();
  $('gEnd').innerHTML = `<div class="endbar"><b>${esc(msg)}</b><button class="btn${lead === 0 ? ' ta' : ''}" data-gw="0">Give the point to ${esc(tA())}</button><button class="btn${lead === 1 ? ' tb' : ''}" data-gw="1">Give the point to ${esc(tB())}</button>${g && g.w >= 0 ? `<span class="dim">Point: ${esc(tn(g.w))} ✓</span>` : ''}</div>`;
}
$('gEnd').addEventListener('click', e => { if (e.target.closest('#tRound')) { const g = game(); clipStop(); buzzReset(); S.run[g.id] = fresh('tune'); sync(); loadClip(); return; } const b = e.target.closest('[data-gw]'); if (b) { setWin(S.cur, +b.dataset.gw); renderGame(); } });
$('gKeys').addEventListener('click', e => {
  if (e.target.closest('#gNew')) return gNew();
  const b = e.target.closest('#jNew'); if (!b) return;
  const g = game(), r = runOf('jeop');
  if (Object.keys(r.used).length && !b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Tap again: new board, scores reset'; setTimeout(() => { if (b.isConnected) { b.textContent = 'New board'; delete b.dataset.armed; } }, 3000); return; }
  S.run[g.id] = fresh('jeop'); buzzReset(); sync();
});
$('backS').onclick = () => { buzzReset(); clipStop(); if (pinRef) { pinRef.off(); pinRef = null; } show('series'); };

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

/* Immaculate Grid, tic-tac-toe style.
   Each game deals a random baseball, basketball or football grid (a different sport than last time),
   or the host's own rows and columns. Answers are checked against Wikipedia's "<team> players"
   categories, and scored for rarity by how few people read the player's Wikipedia page. */
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function gridWin(cells) { for (const l of LINES) { const s = cells[l[0]] && cells[l[0]].s; if (s != null && l.every(i => cells[i] && cells[i].s === s)) return { s, l }; } return null; }
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* a grid for one sport: 3 teams down the side, 3 accomplishments across the top (2 common, 1 rare) */
function pickGrid(sp) {
  if (sp === 'custom' || !window.GRID_TEAMS || !GRID_TEAMS[sp]) return { sport: 'custom', rows: S.grid.rows.map(n => ({ n })), cols: S.grid.cols.map(n => ({ n })) };
  const T = GRID_TEAMS[sp], A = (window.GRID_AWARDS || {})[sp] || [];
  const rows = shuf(T.teams).slice(0, 3).map(t => ({ n: t[0], cats: T.college ? t.slice(1) : t.slice(1).map(c => c + ' players') }));
  const rowCats = new Set(rows.flatMap(x => x.cats));
  const ok = A.filter(a => !a.slice(2).some(c => rowCats.has(c)));            // don't pair "Played at Alabama" with Alabama
  const easy = shuf(ok.filter(a => !a[1])), hard = shuf(ok.filter(a => a[1]));
  const cols = shuf(easy.slice(0, 2).concat(hard.slice(0, 1)).concat(easy.slice(2)).slice(0, 3)).map(a => ({ n: a[0], cats: a.slice(2), award: true }));
  return { sport: sp, rows, cols };
}
function gridBoard(r) { return r; }
const rareLbl = p => p >= 80 ? 'Ultra rare' : p >= 60 ? 'Rare' : p >= 40 ? 'Solid' : 'Common';
const rareOf = views => Math.max(5, Math.min(100, Math.round(100 - 20 * Math.log10(Math.max(views, 1000) / 1000))));
const tsum = (cells, s) => cells.reduce((t, c) => t + (c && c.s === s ? +c.pts || 0 : 0), 0);
async function wikiCheck(name, rowT, colT, sport) {
  const word = (GRID_TEAMS[sport] || {}).word || '';
  const all = [...rowT.cats, ...colT.cats].map(c => 'Category:' + c);
  const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&generator=search&gsrlimit=6&prop=categories&cllimit=max'
    + '&gsrsearch=' + encodeURIComponent(name + ' ' + word) + '&clcategories=' + encodeURIComponent(all.join('|'));
  const j = await fetch(url).then(x => x.json());
  const pages = Object.values((j.query && j.query.pages) || {}).sort((a, b) => a.index - b.index).map(p => {
    const c = (p.categories || []).map(x => x.title.replace(/^Category:/, ''));
    return { title: p.title, r: rowT.cats.some(k => c.includes(k)), c: colT.cats.some(k => c.includes(k)) };
  });
  const best = pages.find(p => p.r && p.c) || pages.find(p => p.r || p.c) || pages[0];
  if (!best) return { st: 'none' };
  if (!(best.r && best.c)) return { st: best.r || best.c ? 'part' : 'none', title: best.title, r: best.r, c: best.c };
  const now = new Date(), end = new Date(now.getFullYear(), now.getMonth(), 1), start = new Date(end.getFullYear() - 1, end.getMonth(), 1);
  const ym = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + '0100';
  let views = 0;
  try { const pv = await fetch(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(best.title.replace(/ /g, '_'))}/monthly/${ym(start)}/${ym(end)}`).then(x => x.json()); views = (pv.items || []).reduce((t, x) => t + x.views, 0); } catch (e) {}
  return { st: 'yes', title: best.title, views, pts: rareOf(views) };
}
async function gCheck(name) {
  const r = gridBoard(runOf('grid')); name = String(name || '').trim().slice(0, 40);
  if (r.sel < 0 || !name) return;
  const sel = r.sel, rowT = r.rows[Math.floor(sel / 3)], colT = r.cols[sel % 3];
  if (!r.sport || !rowT.cats) { r.chk = { n: name, st: 'manual' }; sync(); return; }
  r.chk = { n: name, st: 'busy' }; sync();
  let res;
  try { res = await wikiCheck(name, rowT, colT, r.sport); } catch (e) { res = { st: 'err' }; }
  const r2 = runOf('grid'); if (r2 !== r || r.sel !== sel || !r.chk || r.chk.n !== name) return;   // the host moved on
  r.chk = Object.assign({ n: name }, res); sync();
}
function chkLine(c, rowT, colT) {
  if (!c) return '';
  const pf = t => (GRID_TEAMS[runOf('grid').sport] || {}).college ? `played at ${t}` : `played for the ${t}`;
  const is = a => colT.award ? `is listed as ${/^(Played|NFL Pro|NFL Hall|All-|Olympic)/.test(a) ? '' : 'a '}${a}` : pf(a);
  if (c.st === 'busy') return 'Checking Wikipedia…';
  if (c.st === 'manual') return 'Custom grid: you be the judge.';
  if (c.st === 'err') return 'Couldn\'t reach Wikipedia. You be the judge.';
  if (c.st === 'none') return `✗ Couldn't find "${esc(c.n)}" as a ${esc(rowT.n)} player.`;
  if (c.st === 'part') return c.r ? `✗ ${esc(c.title)} ${esc(pf(rowT.n))}, but Wikipedia doesn't list him as ${esc(colT.n)}.` : `✗ ${esc(c.title)} ${esc(is(colT.n))}, but never ${esc(pf(rowT.n))}.`;
  return `✓ ${esc(c.title)}: ${esc(rowT.n)} + ${esc(colT.n)} · ${rareLbl(c.pts)}: <b>${c.pts}</b> pts <span class="dim">(${Math.round(c.views / 1000).toLocaleString()}k page views last year)</span>`;
}
function renderGrid() {
  const r0 = runOf('grid');
  if (!r0.rows) {   // pick the sport
    $('gKeys').innerHTML = 'Pick a sport for this grid';
    $('gBody').innerHTML = `<div class="tune" style="gap:18px"><div class="tt" style="font-size:clamp(30px,4vw,56px)">Which grid?</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;width:min(1000px,95%)">
      ${['mlb', 'nba', 'nfl', 'cfb'].filter(k => GRID_TEAMS[k]).map(k => `<button class="btn on" data-gsp="${k}" style="min-height:110px;font-size:28px;font-family:'Barlow Condensed';font-weight:800">${GRID_TEAMS[k].emoji} ${GRID_TEAMS[k].name}</button>`).join('')}</div>
      <p class="dim" style="margin:0">Teams go down the side, accomplishments across the top. Name a player who fits both.</p><button class="btn" data-gsp="custom">Use my custom grid from Edit</button></div>`;
    pods([0, 0], { keys: false }); $('gEnd').innerHTML = ''; return;
  }
  const r = gridBoard(r0), w = gridWin(r.cells), full = r.cells.every(Boolean), sp = GRID_TEAMS[r.sport];
  $('gKeys').innerHTML = (sp ? `${sp.emoji} ${sp.name} · ` : '') + 'Click a square, type the name they said, press Enter to check it' + (r.cells.some(Boolean) ? '' : ' <button class="btn" id="gNew" style="margin-left:10px">New grid</button>');
  const rows = r.rows, cols = r.cols, rowT = r.sel >= 0 ? rows[Math.floor(r.sel / 3)] : null, colT = r.sel >= 0 ? cols[r.sel % 3] : null;
  const c = r.chk, ok = c && c.st === 'yes', bad = c && (c.st === 'none' || c.st === 'part');
  $('gBody').innerHTML = `<div class="ig"><div class="h corner" style="font-size:44px">${sp ? sp.emoji : ''}</div>${cols.map(x => `<div class="h">${esc(x.n)}</div>`).join('')}${[0, 1, 2].map(ri => `<div class="h">${esc((rows[ri] || {}).n || '')}</div>${[0, 1, 2].map(ci => { const i = ri * 3 + ci, x = r.cells[i]; return `<button data-gi="${i}" class="${x ? (x.s ? 'b' : 'a') : ''}${r.sel === i ? ' sel' : ''}${w && w.l.includes(i) ? ' win' : ''}">${x ? `${esc(x.n)}<small>${esc(pn(x.s))}${x.pts ? ` · ${x.pts} pts` : ''}</small>` : r.sel === i ? '?' : ''}</button>`; }).join('')}`).join('')}</div>
    ${w || full ? '' : `<div class="gform">${r.sel >= 0 ? `<b>${esc(rowT.n)} + ${esc(colT.n)}:</b><input class="in" id="gName" placeholder="Who did ${esc(pn(r.turn))} name?" autocomplete="off" value="${esc(c ? c.n : '')}"><button class="btn" id="gChk">Check</button><button class="btn green${ok ? ' on' : ''}" id="gOk">Correct</button><button class="btn red${bad ? ' on' : ''}" id="gNo">Wrong</button>` : `<span class="dim" style="flex:1"><b style="color:var(--ink)">${esc(pn(r.turn))}</b>'s turn: pick a square.</span>`}<button class="btn" id="gTurn">Switch turn</button></div>
    ${r.sel >= 0 && c ? `<div class="gform" style="font-size:20px;font-weight:700">${chkLine(c, rowT, colT)}</div>` : ''}`}
    <p class="used">${r.last ? esc(r.last) + ' · ' : ''}${r.names.length ? 'Already used: ' + r.names.map(esc).join(', ') : 'Each name can only be used once. Rarer players score more points.'}</p>`;
  const sq = s => r.cells.filter(x => x && x.s === s).length;
  pods([sq(0), sq(1)], { turn: w || full ? -1 : r.turn, keys: false });
  [0, 1].forEach(s => { const el = document.querySelectorAll('#pods .pod .nm small')[s]; if (el) el.insertAdjacentHTML('beforeend', ` · rarity ${tsum(r.cells, s)}`); });
  const rs = `Rarity ${tsum(r.cells, 0)}-${tsum(r.cells, 1)}`;
  if (w) endBar(`${pn(w.s)} got three in a row! (${rs})`, w.s);
  else if (full) { const a = sq(0), b = sq(1), ra = tsum(r.cells, 0), rb = tsum(r.cells, 1); endBar(`Board full: ${a}-${b} squares, ${rs}`, a !== b ? (a > b ? 0 : 1) : ra === rb ? -1 : ra > rb ? 0 : 1); }
  else $('gEnd').innerHTML = '';
  const gi = $('gName'); if (gi && !c) setTimeout(() => gi.focus(), 30);
}
const nrm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function gSel(i) { const r = gridBoard(runOf('grid')); if (r.cells[i] || gridWin(r.cells)) return; r.sel = r.sel === i ? -1 : i; r.chk = null; sync(); }
function gJudge(ok, name) {
  const r = gridBoard(runOf('grid')); if (r.sel < 0) return;
  name = String(name || '').trim().slice(0, 40);
  const c = r.chk && nrm(r.chk.n) === nrm(name) ? r.chk : null;
  const shown = c && c.st === 'yes' ? c.title : name;
  if (ok && shown && r.names.some(n => nrm(n) === nrm(shown))) { r.last = `${shown} was already used. That's a miss.`; ok = false; }
  if (ok) { r.cells[r.sel] = { s: r.turn, n: shown || '✓', pts: c && c.st === 'yes' ? c.pts : 0 }; if (shown) r.names.push(shown); r.last = `${pn(r.turn)} took the square with ${shown || 'a correct answer'}${c && c.st === 'yes' ? ` (+${c.pts})` : ''}.`; ding(); if (gridWin(r.cells)) setTimeout(fanfare, 400); }
  else { if (shown && !r.names.some(n => nrm(n) === nrm(shown))) r.names.push(shown); r.last = r.last && r.last.includes('already used') ? r.last : `${pn(r.turn)} missed${shown ? ' with ' + shown : ''}.`; buzzSnd(); }
  r.sel = -1; r.chk = null; r.turn = 1 - r.turn; sync();
}
function gTurn() { const r = runOf('grid'); r.turn = 1 - r.turn; r.sel = -1; r.chk = null; sync(); }
function gNew() { const g = game(); if (!g) return; S.run[g.id] = fresh('grid'); sync(); }   // back to the sport picker
function gSport(sp) { const r = runOf('grid'); if (r.rows && r.cells.some(Boolean)) return; Object.assign(r, pickGrid(sp)); r.sel = -1; r.chk = null; sync(); }

/* Name That Tune, with 30-second Apple Music previews (free, no sign-in).
   Songs play in a new random order each game, saving last game's songs for the end. */
const aud = new Audio(); aud.preload = 'auto';
let needClick = false;
const songKey = sg => (sg.t + ' - ' + sg.a).toLowerCase();
S.pv = S.pv || {};
function curSong(r) { const list = songs(); if (!r.order || r.order.length !== list.length) r.order = tuneOrder(list); return list[r.order[r.i]]; }
function tuneOrder(list) {
  let hist = S.tuneHist || []; if (list.length && list.every(sg => hist.includes(songKey(sg)))) hist = S.tuneHist = [];   // everything played: start over
  const last = new Set(hist), idx = list.map((_, i) => i);
  return shuf(idx.filter(i => !last.has(songKey(list[i])))).concat(shuf(idx.filter(i => last.has(songKey(list[i])))));
}
async function preview(sg) {
  const k = songKey(sg); if (S.pv[k]) return S.pv[k];
  try {
    const j = await fetch('https://itunes.apple.com/search?entity=song&limit=8&country=US&term=' + encodeURIComponent(sg.t + ' ' + sg.a)).then(x => x.json());
    const res = (j.results || []).filter(x => x.previewUrl);
    const want = nrm(sg.a), wantT = nrm(sg.t);
    const art = x => want && nrm(x.artistName).includes(want.slice(0, 6)), alt = x => /remix|live|karaoke|instrumental|acoustic|sped up|slowed|cover/i.test(x.trackName + ' ' + (x.collectionName || ''));
    const hit = res.find(x => art(x) && nrm(x.trackName) === wantT && !alt(x)) || res.find(x => art(x) && nrm(x.trackName).startsWith(wantT.slice(0, 6)) && !alt(x))
      || res.find(x => art(x) && nrm(x.trackName).startsWith(wantT.slice(0, 6))) || res.find(art) || res[0];
    S.pv[k] = hit ? { url: hit.previewUrl, art: (hit.artworkUrl100 || '').replace('100x100', '600x600'), t: hit.trackName, a: hit.artistName } : { none: true };
  } catch (e) { return { err: true }; }
  save(); return S.pv[k];
}
function loadClip() {
  const r = runOf('tune'), sg = curSong(r); if (!sg) return;
  const nx = songs()[r.order[r.i + 1]];
  preview(sg).then(p => { if (p && p.url && aud.dataset.k !== songKey(sg) && runOf('tune') === r && curSong(r) === sg) { aud.src = p.url; aud.dataset.k = songKey(sg); } if (view === 'game' && game() && game().type === 'tune') paint(); });
  if (nx) preview(nx);
}
function clipPlay(fromStart) {
  const r = runOf('tune'), sg = curSong(r), p = sg && S.pv[songKey(sg)];
  if (!p || !p.url) return;
  if (aud.dataset.k !== songKey(sg)) { aud.src = p.url; aud.dataset.k = songKey(sg); }
  if (fromStart) aud.currentTime = 0;
  aud.play().then(() => { if (needClick) { needClick = false; paint(); } }).catch(() => { needClick = true; paint(); });
}
const clipStop = () => { try { aud.pause(); } catch (e) {} };
aud.addEventListener('ended', () => { if (view === 'game') paint(); });
function renderTune() {
  const r = runOf('tune'), list = songs(), sg = curSong(r), to = +S.tune.to || 5, p = sg && S.pv[songKey(sg)];
  if (sg && !p) loadClip();
  $('gKeys').innerHTML = '<kbd>Space</kbd> play + buzzers · <kbd>C</kbd> correct · <kbd>W</kbd> wrong · <kbd>R</kbd> replay · <kbd>Enter</kbd> reveal · <kbd>N</kbd> next';
  const won = r.p[0] >= to ? 0 : r.p[1] >= to ? 1 : -1;
  const clip = !sg ? '' : !p ? 'Finding the clip…' : p.url ? (needClick ? '🔇 Click anywhere on this screen once to let it play sound.' : '') : 'No clip found for this one. Play it from Spotify.';
  const st = !sg ? 'Out of songs! Add more in Edit.' : r.rev ? '' : B.who >= 0 ? `<b style="color:var(--gold)">${esc(pn(B.who))}</b>&nbsp;buzzed in!` : B.open ? 'Name that tune!' : B.locked[0] && B.locked[1] ? 'Nobody got it.' : (clip || 'Press Play to start the clip and open the buzzers.');
  $('gBody').innerHTML = `<div class="tune"><div class="no">SONG ${Math.min(r.i + 1, list.length)} OF ${list.length} · FIRST TO ${to}</div>${r.rev && sg ? `${p && p.art ? `<img src="${esc(p.art)}" alt="" style="width:clamp(140px,18vw,240px);aspect-ratio:1;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.5)">` : ''}<div class="tt">${esc(sg.t)}</div><div class="ar">${esc(sg.a)}</div>` : `<div class="note"${aud.paused ? ' style="animation:none;opacity:.6"' : ''}>🎵</div>`}</div>
    <div class="status" style="margin-top:12px"><span class="sp">${st}${clip && st !== clip && !r.rev ? ` <span class="dim" style="font-size:16px">${clip}</span>` : ''}</span>${won >= 0 ? '' : r.rev || !sg ? `<button class="btn" id="tReplay"${p && p.url ? '' : ' disabled'}>Replay</button><button class="btn on" id="tNext"${sg ? '' : ' disabled'}>Next song</button>` : `<button class="btn on" id="tOpen"${B.open || B.who >= 0 ? ' disabled' : ''}>${p && p.url ? '▶ Play' : 'Open buzzers'}</button><button class="btn" id="tReplay"${p && p.url ? '' : ' disabled'}>Replay</button><button class="btn green" id="tOk"${B.who < 0 ? ' disabled' : ''}>Correct</button><button class="btn red" id="tNo"${B.who < 0 ? ' disabled' : ''}>Wrong</button><button class="btn" id="tRev">Reveal</button>`}</div>`;
  pods(r.p);
  if (won >= 0) { endBar(`${pn(won)} wins Name That Tune!`, won); $('gEnd').querySelector('.endbar').insertAdjacentHTML('beforeend', '<button class="btn on" id="tRound">Play another round</button>'); } else $('gEnd').innerHTML = '';
}
function played() { const r = runOf('tune'), sg = curSong(r); if (!sg) return; S.tuneHist = S.tuneHist || []; if (!S.tuneHist.includes(songKey(sg))) { S.tuneHist.push(songKey(sg)); save(); } }
function tOpen() { const r = runOf('tune'); if (r.rev || B.open || B.who >= 0) return; buzzOpen(); clipPlay(false); played(); }
function tReplay() { clipPlay(true); }
function tRev() { const r = runOf('tune'); r.rev = true; B.open = false; played(); clipPlay(false); sync(); }
function tOk() { const r = runOf('tune'); if (r.rev || B.who < 0) return; r.p[B.who]++; ding(); if (r.p[B.who] >= (+S.tune.to || 5)) setTimeout(fanfare, 400); tRev(); }
function tNo() { const r = runOf('tune'); if (r.rev || B.who < 0) return; buzzSnd(); if (buzzWrong() === 'both') tRev(); else { setTimeout(() => clipPlay(false), 700); sync(); } }
function tNext() { const r = runOf('tune'); clipStop(); if (r.i < songs().length) r.i++; r.rev = false; buzzReset(); sync(); loadClip(); }

/* ---------- Kabloom and Krillion, played on the TV ----------
   The real sites only allow one play a day, so these are house versions with our own questions.
   Head to head like Fast Money: one player at a time types on the TV (the other waits out of sight).
   Kabloom: one theme, 7 questions, 25-second fuse each, no answer used twice; time running out = KABOOM.
            Most questions cleared wins (seconds left breaks a tie).
   Krillion: 7 word-association prompts, one answer each, 20 seconds; obvious 10, good 30, deep cut 60;
            the host can accept an unlisted answer for 50. Most points wins. */
const KAB_SECS = 25, KRIL_SECS = 20, KRIL_PTS = [10, 30, 60], KRIL_OK = 50;
function pickKab() { const all = window.KAB_THEMES || []; const c = shuf(all.filter(t => t.n !== S.kabLast)).concat(all.filter(t => t.n === S.kabLast))[0]; S.kabLast = c && c.n; return structuredClone(c); }
function pickKril() { const all = window.KRIL_PROMPTS || [], last = new Set(S.krilLast || []); const p = shuf(all.filter(x => !last.has(x.p))).concat(shuf(all.filter(x => last.has(x.p)))).slice(0, 7); S.krilLast = p.map(x => x.p); return structuredClone(p); }
const isSolo = t => t === 'kab' || t === 'kril';
const soloN = r => r.type === 'kab' ? r.theme.qs.length : r.prompts.length;
const soloSecs = r => r.type === 'kab' ? KAB_SECS : KRIL_SECS;
const soloRun = () => { const g = game(); return g && isSolo(g.type) ? runOf(g.type) : null; };
const boom = () => { tone(90, .9, 'sawtooth', .35); tone(60, 1.2, 'square', .3, .05); };
function soloStart(k) {
  const r = soloRun(); if (!r || (r.cur && r.cur.phase === 'run') || r.res[k]) return;
  r.res[k] = { name: pn(k), ans: [], score: 0, left: 0, kaboom: -1 };
  r.cur = { k, i: 0, deadline: FEUD.now() + soloSecs(r) * 1000, phase: 'run', used: [], fb: null, hold: false };
  tone(660, .15, 'square', .2); tone(990, .3, 'square', .2, .15);
  sync();
}
function soloNext() {
  const r = soloRun(), c = r.cur; c.i++; c.hold = false;
  if (c.i >= soloN(r)) soloFinish(); else { c.deadline = FEUD.now() + soloSecs(r) * 1000; sync(); }
}
function soloFinish() { const r = soloRun(); r.cur.phase = 'done'; tone(523, .6, 'triangle', .3); sync(); }
function kabRight(t) {
  const r = soloRun(), c = r.cur, res = r.res[c.k], left = Math.max(0, Math.ceil((c.deadline - FEUD.now()) / 1000));
  res.ans[c.i] = { t, ok: true, left }; res.score++; res.left += left; c.used.push(t); c.fb = { kind: 'ok', t }; ding(); soloNext();
}
function krilScore(t, pts, tier) {
  const r = soloRun(), c = r.cur, res = r.res[c.k];
  res.ans[c.i] = { t, pts, tier }; res.score += pts; c.fb = { kind: 'pts', t, pts, tier };
  if (pts >= 60) { ding(); setTimeout(ding, 180); } else if (pts > 0) ding(); else buzzSnd();
  soloNext();
}
function soloSubmit(text) {
  const r = soloRun(), c = r && r.cur; text = String(text || '').trim().slice(0, 60);
  if (!c || c.phase !== 'run' || c.hold || !text) return;
  if (r.type === 'kab') {
    const q = r.theme.qs[c.i], m = FEUD.match(text, q.a.map(t => ({ t }))), canon = m.i >= 0 ? q.a[m.i] : null;
    const used = c.used.some(u => nrm(u) === nrm(canon || text) || (canon == null && FEUD.match(text, [{ t: u }]).i === 0));
    if (canon && !used) return kabRight(canon);
    c.fb = { kind: used ? 'used' : 'no', t: text }; buzzSnd(); sync();
  } else {
    const p = r.prompts[c.i]; let tier = -1, word = '';
    p.tiers.forEach((ws, ti) => { if (tier >= 0) return; const m = FEUD.match(text, ws.map(t => ({ t }))); if (m.i >= 0) { tier = ti; word = ws[m.i]; } });
    if (tier >= 0) return krilScore(word, KRIL_PTS[tier], tier);
    c.hold = true; c.holdMs = Math.max(0, c.deadline - FEUD.now()); c.fb = { kind: 'ask', t: text }; tone(500, .15, 'triangle', .2); sync();
  }
}
/* host calls: accept an answer that isn't on our list, or reject it */
function soloAccept() {
  const r = soloRun(), c = r && r.cur; if (!c || c.phase !== 'run' || !c.fb) return;
  if (r.type === 'kab' && c.fb.kind === 'no') kabRight(c.fb.t);
  if (r.type === 'kril' && c.hold) krilScore(c.fb.t, KRIL_OK, 3);
}
function soloReject() { const r = soloRun(), c = r && r.cur; if (r && r.type === 'kril' && c && c.hold) krilScore(c.fb.t, 0, -1); }
function soloStop() { const r = soloRun(); if (r && r.cur && r.cur.phase === 'run') soloFinish(); }
setInterval(() => {
  if (view !== 'game') return;
  const r = soloRun(), c = r && r.cur; if (!c || c.phase !== 'run' || c.hold) return;
  const left = c.deadline - FEUD.now(), secs = soloSecs(r);
  const fuse = $('fuse'), num = $('fuseN');
  if (fuse) fuse.style.width = Math.max(0, Math.min(100, left / (secs * 10))) + '%';
  if (num) { const s = Math.max(0, Math.ceil(left / 1000)); if (num.textContent !== String(s)) { num.textContent = s; if (s <= 5 && s > 0) tone(1200, .05, 'square', .08); } }
  if (left > 0) return;
  if (r.type === 'kab') { r.res[c.k].kaboom = c.i; c.fb = { kind: 'boom' }; boom(); soloFinish(); }
  else { r.res[c.k].ans[c.i] = { t: '', pts: 0, tier: -1 }; c.fb = { kind: 'time' }; buzzSnd(); soloNext(); }
}, 100);
function renderSolo() {
  const g = game(), r = runOf(g.type), c = r.cur, kab = r.type === 'kab', n = soloN(r);
  const running = c && c.phase === 'run', hideA = (k) => running && c.k !== k;   // nobody sees the other's run while it's going
  const bothDone = r.res[0] && r.res[1] && !running;
  $('gKeys').innerHTML = kab ? `Theme: <b style="color:var(--gold)">${esc(r.theme.n)}</b> · type the answer, press Enter · no answer twice` : 'One answer per word · obvious 10 · good 30 · deep cut 60';
  const inEl = $('sIn'), keep = inEl ? inEl.value : '', hadFocus = inEl && document.activeElement === inEl;
  let body = '';
  if (running) {
    const q = kab ? r.theme.qs[c.i].q : r.prompts[c.i].p, left = Math.max(0, Math.ceil((c.hold ? c.holdMs : c.deadline - FEUD.now()) / 1000));
    const f = c.fb, fb = !f ? '' : f.kind === 'ok' ? `✓ ${esc(f.t)}` : f.kind === 'pts' ? (f.pts ? `${f.tier === 2 ? '🔥 Deep cut! ' : f.tier === 3 ? 'Accepted: ' : ''}${esc(f.t)} +${f.pts}` : `${esc(f.t)}: no points`) : f.kind === 'used' ? `✗ ${esc(f.t)}: already used!` : f.kind === 'no' ? `✗ ${esc(f.t)}: not on the list` : f.kind === 'ask' ? `"${esc(f.t)}" isn't on our list. Host: does it count?` : f.kind === 'time' ? 'Time! No points.' : '';
    body = `<div class="tune" style="gap:14px"><div class="no">${esc(r.res[c.k].name)} · ${kab ? 'QUESTION' : 'WORD'} ${c.i + 1} OF ${n}</div>
      <div class="tt" style="font-size:clamp(34px,5vw,76px);text-wrap:balance">${esc(q)}</div>
      <div style="width:min(900px,90%);height:18px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;position:relative"><div id="fuse" style="height:100%;width:${Math.min(100, left / soloSecs(r) * 100)}%;background:linear-gradient(90deg,#f6c445,#ff6b2c);transition:width .1s linear"></div></div>
      <div style="font-family:Anton;font-size:44px" id="fuseN">${left}</div>
      <input class="in" id="sIn" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Type the answer, press Enter" style="max-width:700px;font-size:32px;text-align:center"${c.hold ? ' disabled' : ''}>
      <div style="font-size:clamp(20px,2.2vw,30px);font-weight:700;min-height:1.4em;color:${f && (f.kind === 'ok' || (f.kind === 'pts' && f.pts)) ? '#6ee7a0' : f && f.kind === 'ask' ? 'var(--gold)' : '#ff8a98'}">${fb}</div></div>
      <div class="status" style="margin-top:12px"><span class="sp">${kab && c.used.length ? 'Used: ' + c.used.map(esc).join(', ') : kab ? 'No answer can be used twice. If the fuse runs out: KABOOM.' : 'Rarer answers score more.'}</span>
      ${kab && f && f.kind === 'no' ? '<button class="btn green" id="sAcc">It counts</button>' : ''}${!kab && c.hold ? `<button class="btn green" id="sAcc">Counts (+${KRIL_OK})</button><button class="btn red" id="sRej">Doesn't count</button>` : ''}<button class="btn" id="sStop">End run</button></div>`;
  } else {
    const card = k => { const res = r.res[k]; return `<div class="ecard" style="flex:1;min-width:280px"><h3 style="color:${k ? '#6ee7a0' : '#ff8a98'}">${esc(res ? res.name : pn(k))}</h3>${!res ? `<button class="btn on big" data-ss="${k}" style="min-height:70px;font-size:24px">Start ${esc(pn(k))}</button><p class="dim" style="margin:0">${k === 1 && !r.res[0] ? 'Player 1 goes first.' : 'The other player should step away.'}</p>`
      : !bothDone ? `<p style="margin:0;font-size:22px">Done ✓ <span class="dim">(score hidden until both play)</span></p>`
      : `${(kab ? r.theme.qs : r.prompts).map((x, i) => { const a = res.ans[i]; return `<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--line);padding:4px 0"><span class="dim">${esc(kab ? x.q : x.p)}</span><b>${a ? (a.t ? esc(a.t) : '—') + (kab ? (a.ok ? ' ✓' : '') : ` · ${a.pts}`) : kab && res.kaboom === i ? '💥 KABOOM' : '—'}</b></div>`; }).join('')}<div style="font-family:Anton;font-size:36px;color:var(--gold);text-align:right">${res.score}${kab ? ` / ${n}` : ''}</div>`}</div>`; };
    const boomNow = c && c.fb && c.fb.kind === 'boom';
    body = `${boomNow ? '<div style="text-align:center;font-family:Anton;font-size:clamp(60px,10vw,140px);color:#ff6b2c;text-shadow:0 0 40px rgba(255,107,44,.8)">💥 KABOOM</div>' : ''}<div style="display:flex;gap:16px;flex-wrap:wrap">${card(0)}${card(1)}</div>`;
  }
  $('gBody').innerHTML = body;
  const sc = k => !r.res[k] ? 0 : bothDone || (running && c.k === k) ? r.res[k].score : '?';   // scores stay hidden until both have played
  pods([sc(0), sc(1)], { keys: false, turn: running ? c.k : -1 });
  if (bothDone) {
    const A = r.res[0], B2 = r.res[1], lead = A.score !== B2.score ? (A.score > B2.score ? 0 : 1) : kab && A.left !== B2.left ? (A.left > B2.left ? 0 : 1) : -1;
    endBar(lead < 0 ? `Tied ${A.score}-${B2.score}!` : `${(lead ? B2 : A).name} wins ${g.t}, ${Math.max(A.score, B2.score)}-${Math.min(A.score, B2.score)}${A.score === B2.score ? ' (more time left)' : ''}`, lead);
  } else $('gEnd').innerHTML = '';
  const ni = $('sIn'); if (ni) { if (keep && !(c && c.fb && (c.fb.kind === 'ok' || c.fb.kind === 'pts'))) ni.value = keep; if (!ni.disabled) setTimeout(() => ni.focus(), 20); else if (hadFocus) ni.blur(); }
}
$('gBody').addEventListener('keydown', e => { if (e.target.id === 'sIn' && e.key === 'Enter') { e.preventDefault(); const v = e.target.value; e.target.value = ''; soloSubmit(v); } });
$('gBody').addEventListener('click', e => { const b = e.target.closest('[data-ss]'); if (b) soloStart(+b.dataset.ss); });

/* ---------- Pin It ----------
   A city comes up; each player drops a pin on a blank U.S. map (on their phone via pin.html, or by
   clicking the TV). Closest pin wins the point; first to 5. Distances are real miles: the map uses the
   Albers USA projection (pingeo.js), so a pin converts back to latitude and longitude. */
const PIN_TO = 5;
const miles = (a, b) => { const R = 3958.8, t = x => x * Math.PI / 180, dl = t(b[0] - a[0]), dp = t(b[1] - a[1]); const h = Math.sin(dp / 2) ** 2 + Math.cos(t(a[1])) * Math.cos(t(b[1])) * Math.sin(dl / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
function pinOrder() {
  const all = window.PIN_CITIES || []; let hist = S.pinHist || [];
  if (all.length && all.every(c => hist.includes(c[0]))) hist = S.pinHist = [];
  const seen = new Set(hist), idx = all.map((_, i) => i);
  return shuf(idx.filter(i => !seen.has(all[i][0]))).concat(shuf(idx.filter(i => seen.has(all[i][0]))));
}
const pinCity = r => (window.PIN_CITIES || [])[r.order[r.i]];
function pinNewRound(r) { r.round = { id: Date.now().toString(36), phase: 'open', pins: [null, null], d: [null, null], win: -1 }; pinAttach(r); }
let pinRef = null;
function pinAttach(r) {
  if (pinRef) pinRef.off(); pinRef = null; if (!db || !r.round) return;
  const id = r.round.id;
  pinRef = R().child('pin/' + id);
  pinRef.on('value', s => {
    const v = s.val() || {}, rr = runOf('pin'); if (rr !== r || !r.round || r.round.id !== id || r.round.phase !== 'open') return;
    let ch = false;
    ['a', 'b'].forEach((k, side) => { const p = v[k]; if (p && !r.round.pins[side] && isFinite(p.x) && isFinite(p.y)) { r.round.pins[side] = [+p.x, +p.y]; ch = true; tone(880, .08, 'square', .12); } });
    if (ch) { if (r.round.pins[0] && r.round.pins[1]) setTimeout(() => pinReveal(), 700); sync(); }
  });
}
function pinReveal() {
  const r = runOf('pin'), rd = r.round; if (!rd || rd.phase !== 'open' || !(rd.pins[0] || rd.pins[1])) return;
  const c = pinCity(r), target = [c[2], c[1]];
  rd.d = rd.pins.map(p => { if (!p) return null; const ll = window.PinGeo && PinGeo.invert(p); return ll ? Math.round(miles(ll, target)) : 9999; });
  const [a, b] = rd.d;
  rd.win = a == null ? 1 : b == null ? 0 : a === b ? -1 : a < b ? 0 : 1;
  if (rd.win >= 0) r.p[rd.win]++;
  rd.phase = 'reveal'; ding(); if (rd.win >= 0 && r.p[rd.win] >= PIN_TO) setTimeout(fanfare, 600);
  S.pinHist = S.pinHist || []; if (!S.pinHist.includes(c[0])) S.pinHist.push(c[0]);
  sync();
}
function pinNext() { const r = runOf('pin'); if (r.p[0] >= PIN_TO || r.p[1] >= PIN_TO) return; if (r.round && r.round.phase === 'open' && !(r.round.pins[0] || r.round.pins[1])) { const c = pinCity(r); if (c) { S.pinHist = S.pinHist || []; S.pinHist.push(c[0]); } } r.i = (r.i + 1) % r.order.length; pinNewRound(r); sync(); }
const pinUrl = s => new URL('pin.html?g=' + S.code + '&s=' + s, location.href).href;
function renderPin() {
  const r = runOf('pin'); if (!r.round) { pinNewRound(r); save(); } else if (!pinRef && r.round.phase === 'open') pinAttach(r);
  const rd = r.round, c = pinCity(r), M = window.US_MAP, won = r.p[0] >= PIN_TO ? 0 : r.p[1] >= PIN_TO ? 1 : -1;
  $('gKeys').innerHTML = `First to ${PIN_TO} · pin on your phone (scan your code) or click the map`;
  const turn = !rd.pins[0] ? 0 : !rd.pins[1] ? 1 : -1;
  const col = s => s ? '#1f9d55' : '#d7263d';
  let marks = '';
  if (rd.phase === 'reveal' && c) {
    const t = PinGeo([c[2], c[1]]);
    rd.pins.forEach((p, s) => { if (p) marks += `<line x1="${p[0]}" y1="${p[1]}" x2="${t[0]}" y2="${t[1]}" stroke="${col(s)}" stroke-width="3" stroke-dasharray="8 6"/>`; });
    rd.pins.forEach((p, s) => { if (p) marks += `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${col(s)}" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1] - 18}" text-anchor="middle" class="pl">${esc(pn(s))}: ${rd.d[s] >= 9999 ? 'off the map' : rd.d[s].toLocaleString() + ' mi'}</text>`; });
    marks += `<g class="tgt"><circle cx="${t[0]}" cy="${t[1]}" r="16" fill="none" stroke="#f6c445" stroke-width="4"/><circle cx="${t[0]}" cy="${t[1]}" r="6" fill="#f6c445"/></g><text x="${t[0]}" y="${t[1] + 36}" text-anchor="middle" class="pl" style="fill:#f6c445">${esc(c[0])}</text>`;
  }
  const st = won >= 0 ? `${esc(pn(won))} wins Pin It!` : rd.phase === 'reveal'
    ? (rd.win >= 0 ? `<b style="color:var(--gold)">${esc(pn(rd.win))}</b>&nbsp;was closer: ${rd.d[rd.win].toLocaleString()} miles vs ${rd.d[1 - rd.win] == null ? 'no pin' : rd.d[1 - rd.win] >= 9999 ? 'off the map' : rd.d[1 - rd.win].toLocaleString()}. Point!` : 'Dead even! No point.')
    : `${[0, 1].map(s => `${esc(pn(s))} ${rd.pins[s] ? '✓' : '…'}`).join(' &nbsp;·&nbsp; ')}${turn >= 0 ? `<span class="dim" style="margin-left:14px;font-size:16px">or ${esc(pn(turn))} clicks the map</span>` : ''}`;
  $('gBody').innerHTML = `<div class="pinq">${c ? `Where is <b>${esc(c[0])}</b>?` : 'Out of cities!'}<span class="dim" style="font-size:.5em;margin-left:12px">city ${r.i + 1}</span></div>
    <svg viewBox="0 0 ${M.w} ${M.h}" class="pinmap" id="pinmap" role="img" aria-label="Map of the United States"><path d="${M.nation}" class="nat"/><path d="${M.states}" class="sts"/>${marks}</svg>
    <div class="status" style="margin-top:10px"><span class="sp">${st}</span>${won >= 0 ? '' : rd.phase === 'reveal' ? '<button class="btn on" id="pNext">Next city</button>' : `<button class="btn" id="pRev"${rd.pins[0] || rd.pins[1] ? '' : ' disabled'}>Reveal now</button><button class="btn" id="pSkip">Skip city</button>`}</div>`;
  pods(r.p, { keys: false, qrUrl: db ? pinUrl : null, qrLabel: 'Scan to pin' });
  if (won >= 0) endBar(`${pn(won)} wins Pin It, ${r.p[won]}-${r.p[1 - won]}!`, won); else $('gEnd').innerHTML = '';
}
$('gBody').addEventListener('click', e => {
  const svg = e.target.closest('#pinmap'); if (!svg) return;
  const r = runOf('pin'), rd = r.round; if (!rd || rd.phase !== 'open') return;
  const side = !rd.pins[0] ? 0 : !rd.pins[1] ? 1 : -1; if (side < 0) return;
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (db) R().child('pin/' + rd.id + '/' + (side ? 'b' : 'a')).set({ x: +p.x.toFixed(1), y: +p.y.toFixed(1) });
  else { rd.pins[side] = [p.x, p.y]; tone(880, .08, 'square', .12); if (rd.pins[0] && rd.pins[1]) setTimeout(pinReveal, 700); sync(); }
});

/* clicks and keys inside a game */
$('gBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.jc != null) return jOpenClue(+b.dataset.jc, +b.dataset.jr);
  if (b.dataset.gi != null) return gSel(+b.dataset.gi);
  if (b.dataset.gsp != null) return gSport(b.dataset.gsp);
  ({ jOpen: buzzOpen, jOk, jNo, jShow, jBack, gOk: () => gJudge(true, $('gName').value), gNo: () => gJudge(false, $('gName').value), gChk: () => gCheck($('gName').value), gTurn, tOpen, tReplay, tOk, tNo, tRev, tNext, pNext: pinNext, pRev: pinReveal, pSkip: pinNext, sAcc: soloAccept, sRej: soloReject, sStop: soloStop }[b.id] || (() => {}))();
});
$('gBody').addEventListener('keydown', e => { if (e.target.id === 'gName' && e.key === 'Enter') { e.preventDefault(); const r = runOf('grid'); if (r.chk && r.chk.n === e.target.value.trim() && r.chk.st !== 'busy') gJudge(r.chk.st === 'yes' || r.chk.st === 'manual' || r.chk.st === 'err', e.target.value); else gCheck(e.target.value); } });
document.addEventListener('keydown', e => {
  if (view !== 'game' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey) return;
  const g = game(); if (!g) return;
  const k = e.key.toLowerCase();
  if (k === 'a' || k === 'l') { if (B.open) took(k === 'l' ? 1 : 0, FEUD.now()); return; }
  if (g.type === 'jeop') { const r = runOf('jeop'); if (!r.clue) return; if (k === ' ') { e.preventDefault(); if (!r.show && !B.open && B.who < 0) buzzOpen(); } else if (k === 'c') jOk(); else if (k === 'w' || k === 'x') jNo(); else if (k === 'enter') jShow(); else if (k === 'escape' || k === 'b') jBack(); }
  if (g.type === 'tune') { if (k === ' ') { e.preventDefault(); tOpen(); } else if (k === 'c') tOk(); else if (k === 'w' || k === 'x') tNo(); else if (k === 'r') tReplay(); else if (k === 'enter') tRev(); else if (k === 'n') tNext(); }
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
      case 'open': if (g && g.type === 'jeop') buzzOpen(); else if (g && g.type === 'tune') tOpen(); break;
      case 'replay': tReplay(); break;
      case 'gcheck': gCheck(c.n); break;
      case 'gnew': gNew(); break;
      case 'gsport': gSport(c.sp); break;
      case 'resetAll': resetAll(); break;
      case 'spin': spin(); break;
      case 'fshow': fmReveal(c.k, c.i, 'a'); break;
      case 'fscore': fmReveal(c.k, c.i, 'p'); break;
      case 'pnext': pinNext(); break;
      case 'preveal': pinReveal(); break;
      case 'sstart': soloStart(c.k === 1 ? 1 : 0); break;
      case 'sacc': soloAccept(); break;
      case 'srej': soloReject(); break;
      case 'sstop': soloStop(); break;
      case 'gameReset': gameReset(); break;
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

/* ---------- edit ---------- */
function renderEdit() {
  $('eGames').innerHTML = S.games.map((g, i) => `<div class="erow"><b style="font-family:Anton;color:var(--dim);text-align:center">${i + 1}</b>
    <input class="in" data-eg="${i}" data-f="t" value="${esc(g.t)}" aria-label="Game name">
    <select class="in" data-eg="${i}" data-f="type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}"${g.type === k ? ' selected' : ''}>${v}</option>`).join('')}</select>
    <input class="in" data-eg="${i}" data-f="url" value="${esc(g.url || '')}" placeholder="https://… (link games only)"${g.type === 'link' ? '' : ' disabled'}>
    <span style="display:flex;gap:4px"><button class="btn" data-up="${i}" aria-label="Move up">↑</button><button class="btn" data-del="${i}">Remove</button></span></div>`).join('');
  $('eJ').innerHTML = S.jpool.map((c, ci) => `<div><div style="display:flex;gap:6px"><input class="in" data-jn="${ci}" value="${esc(c.n)}" aria-label="Category" style="font-weight:700"><button class="btn" data-jdel="${ci}" aria-label="Remove category">✕</button></div>${c.c.map((x, r) => `<label>${(r + 1) * 100}</label><input class="in" data-jq="${ci}:${r}" value="${esc(x.q)}" placeholder="Clue"><input class="in" data-ja="${ci}:${r}" value="${esc(x.a)}" placeholder="Answer" style="font-size:14px;color:#c9d4f2">`).join('')}</div>`).join('') + `<div style="display:grid;place-items:center"><button class="btn on" id="jAdd">+ Add category</button></div>`;
  $('eGr').value = S.grid.rows.join('\n'); $('eGc').value = S.grid.cols.join('\n');
  ['mlb', 'nba', 'nfl'].forEach(k => { $('gs_' + k).checked = (S.gridSports || {})[k] !== false; }); $('gCustom').checked = !!S.gridCustom;
  $('eT').value = S.tune.songs; $('eTt').value = S.tune.to;
}
$('vEdit').addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.eg != null) { const g = S.games[+d.eg]; g[d.f] = t.value; if (d.f === 'type') { renderEdit(); } }
  else if (d.jn != null) S.jpool[+d.jn].n = t.value;
  else if (d.jq != null) { const [c, r] = d.jq.split(':'); S.jpool[+c].c[+r].q = t.value; }
  else if (d.ja != null) { const [c, r] = d.ja.split(':'); S.jpool[+c].c[+r].a = t.value; }
  else if (t.id === 'eGr' || t.id === 'eGc') { const v = t.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 3); S.grid[t.id === 'eGr' ? 'rows' : 'cols'] = v; }
  else if (/^gs_/.test(t.id)) { S.gridSports = S.gridSports || {}; S.gridSports[t.id.slice(3)] = t.checked; }
  else if (t.id === 'gCustom') S.gridCustom = t.checked;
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

/* ---------- Fast Money, head to head ----------
   Each player answers the same 5 questions (20 seconds each, no duplicate rule); higher total wins the point.
   The host runs it from remote.html, which talks to this page over games/<code>/live, /cmd and /fma
   (the same protocol the old Feud board used). Questions come from the Fast Money pool. */
const FKEY = 'xmas-feud-host-v2', FM_SECS = 40;   // seconds per player
const top8 = r => (r.a || []).filter(x => x.t && String(x.t).trim()).sort((a, b) => b.p - a.p).slice(0, 8);
function fmPoolAll() { return (window.FM_REAL || []).filter(r => String(r.q || '').trim() && top8(r).length); }   // classic survey questions only
function fmPickQs() {
  const pool = fmPoolAll(), last = new Set(S.fmLast || []);
  const pick = shuf(pool.filter(r => !last.has(r.q))).concat(shuf(pool.filter(r => last.has(r.q)))).slice(0, 5);
  S.fmLast = pick.map(r => r.q);
  return structuredClone(pick.map(r => ({ q: r.q, a: top8(r) })));
}
const fmGame = () => S.games.find(g => g.type === 'fm') || null;
const fmRun = () => { const g = fmGame(); if (!g) return null; if (!S.run[g.id] || S.run[g.id].type !== 'fm') S.run[g.id] = fresh('fm'); return S.run[g.id]; };
const fmTot = res => res ? res.pts.reduce((t, p, i) => t + (res.rev[i] ? +p || 0 : 0), 0) : 0;
const fmFull = res => res ? res.pts.reduce((t, p) => t + (+p || 0), 0) : 0;
let fmaRef = null, fmLastSec = null;
function fmDetach() { if (fmaRef) fmaRef.off(); fmaRef = null; }
function fmAttach(r) {
  fmDetach(); if (!db || !r.cur) return;
  const k = r.cur.k, run = r.cur.run;
  fmaRef = db.ref('games/' + S.code).child('fma/' + run);
  fmaRef.on('value', s => {
    const v = s.val() || {}, res = r.res[k]; if (!res || fmRun() !== r) return;
    r.qs.forEach((q, i) => {
      const t = v[i]; if (t == null) return;
      res.answers[i] = String(t);
      const m = String(t).trim() ? FEUD.match(String(t), q.a) : { i: -1 };
      res.m[i] = m.i >= 0 ? q.a[m.i].t : ''; res.pts[i] = m.i >= 0 ? +q.a[m.i].p || 0 : 0;
    });
    if (r.cur && r.cur.run === run && r.cur.phase === 'run' && r.qs.every((_, i) => v[i] != null)) fmEnd();
    else sync();
  });
}
function fmResume() { const r = fmGame() && S.run[fmGame().id]; if (r && r.type === 'fm' && r.cur) fmAttach(r); pushLive(); }
function fmStart(k, name) {
  const g = fmGame(); if (!g) return;
  if (game() !== g) { S.cur = S.games.indexOf(g); show('game'); }
  const r = fmRun();
  const nm = String(name || '').trim() || pn(k);
  r.res[k] = { name: nm.slice(0, 24), answers: [], pts: [], m: [], revA: [], rev: [], dup: [] };
  r.cur = { k, run: Date.now().toString(36), phase: 'ready', secs: FM_SECS, deadline: 0, queue: r.qs.map((_, i) => i) };
  sync();
}
function fmGo() { const r = fmRun(); if (!r || !r.cur || r.cur.phase !== 'ready') return; r.cur.secs = FM_SECS; r.cur.phase = 'run'; r.cur.deadline = FEUD.now() + r.cur.secs * 1000; tone(660, .15, 'square', .2); tone(990, .3, 'square', .2, .15); sync(); }
function fmEnd() { const r = fmRun(); if (!r || !r.cur || r.cur.phase === 'done') return; r.cur.phase = 'done'; tone(523, .6, 'triangle', .3); sync(); }
function fmReveal(k, i, what) {
  const r = fmRun(), res = r && r.res[k]; if (!res || res.answers[i] == null) return;
  if (what === 'a') { if (res.revA[i] || res.rev[i]) return; res.revA[i] = true; tone(420, .12, 'triangle', .2); }
  else { if (res.rev[i]) return; res.revA[i] = true; res.rev[i] = true; (+res.pts[i] > 0 ? ding : buzzSnd)(); }
  sync();
}
setInterval(() => {
  const r = fmGame() && S.run[fmGame().id];
  if (!r || r.type !== 'fm' || !r.cur || r.cur.phase !== 'run') return;
  const left = r.cur.deadline - FEUD.now();
  if (left <= -800) return fmEnd();
  const s = Math.max(0, Math.ceil(left / 1000));
  if (s !== fmLastSec) { fmLastSec = s; if (s <= 5 && s > 0) tone(1200, .05, 'square', .08); const el = $('fclock'); if (el) { el.textContent = s; el.classList.toggle('low', s <= 5); } }
}, 200);
function fmPub(res) {
  if (!res) return false;
  const f = (a, d) => [0, 1, 2, 3, 4].map(i => a && a[i] != null ? a[i] : d);
  return { name: res.name || '', has: [0, 1, 2, 3, 4].map(i => res.answers[i] != null), a: f(res.answers, ''), pts: f(res.pts, 0).map(x => +x || 0), m: f(res.m, ''), dup: [false, false, false, false, false], revA: f(res.revA, false), rev: f(res.rev, false) };
}
/* what remote.html reads */
function fmLive() {
  const r = fmGame() && S.run[fmGame().id];
  const ok = r && r.type === 'fm';
  return { code: S.code, fmNames: [pnOf(fmGame(), 0), pnOf(fmGame(), 1)],
    fm: ok && r.cur ? { k: r.cur.k, name: r.res[r.cur.k] ? r.res[r.cur.k].name : '', run: r.cur.run, qs: r.qs.map(q => q.q), secs: r.cur.phase === 'ready' ? FM_SECS : r.cur.secs, host: true, h2h: true, deadline: r.cur.deadline, phase: r.cur.phase } : null,
    fmRes: ok ? r.res.map(fmPub) : [false, false] };
}
function pnOf(g, s) { const p = g && (s ? g.pb : g.pa); return (p && p.trim()) || tn(s); }
/* Fast Money on the MacBook: the host types each answer and presses Enter (blank Enter = pass, it comes back).
   The 40-second clock starts when the host clicks Start clock (or presses Enter on the ready screen). */
function fmType(text) {
  const r = fmRun(), c = r && r.cur; if (!c || c.phase !== 'run' || !c.queue || !c.queue.length) return;
  text = String(text || '').trim().slice(0, 60);
  if (!text) return fmPass();
  const i = c.queue[0], res = r.res[c.k], q = r.qs[i], m = FEUD.match(text, q.a);
  res.answers[i] = text; res.m[i] = m.i >= 0 ? q.a[m.i].t : ''; res.pts[i] = m.i >= 0 ? +q.a[m.i].p || 0 : 0;
  c.queue.shift(); tone(700, .06, 'square', .1);
  if (!c.queue.length) fmEnd(); else sync();
}
function fmPass() { const c = fmRun() && fmRun().cur; if (!c || c.phase !== 'run' || !c.queue) return; if (c.queue.length > 1) c.queue.push(c.queue.shift()); tone(300, .08, 'square', .1); sync(); }
function renderFM() {
  const r = runOf('fm'), cur = r.cur, hide0 = cur && cur.k === 1 && cur.phase !== 'done';
  if (cur && !cur.queue) cur.queue = r.qs.map((_, i) => i).filter(i => !(r.res[cur.k] && r.res[cur.k].answers[i] != null));
  $('gKeys').innerHTML = cur && cur.phase === 'run' ? 'Type what they say, press <kbd>Enter</kbd> · blank <kbd>Enter</kbd> = pass' : 'Click an answer to show it, again for its points';
  const inEl = $('fmIn'), keep = inEl ? inEl.value : '';
  const col = k => {
    const res = r.res[k], h = k === 0 && hide0;
    return `<div class="fmc ${k ? 'b' : 'a'}"><h3><span>${esc(res ? res.name : pn(k))}</span><span>${res && !h ? fmTot(res) : ''}</span></h3>${[0, 1, 2, 3, 4].map(i => {
      const t = res && res.answers[i], sa = res && (res.revA[i] || res.rev[i]) && !h, sp = res && res.rev[i] && !h;
      return `<div class="fr"><button class="${sa ? '' : 'hid'}" data-fk="${k}" data-fi="${i}">${esc(t || '—')}</button><b>${sp ? (+res.pts[i] || 0) : ''}</b></div>`;
    }).join('')}</div>`;
  };
  const left = cur && cur.phase === 'run' ? Math.max(0, Math.ceil((cur.deadline - FEUD.now()) / 1000)) : cur && cur.phase === 'ready' ? FM_SECS : null;
  const who = cur && r.res[cur.k] ? r.res[cur.k].name : '';
  let top = '';
  if (cur && (cur.phase === 'ready' || cur.phase === 'run')) {
    const i = cur.phase === 'ready' ? 0 : cur.queue[0], done = r.qs.length - cur.queue.length;
    top = `<div class="tune" style="min-height:0;padding:18px;gap:10px;margin-bottom:14px"><div class="no">${esc(who)} · QUESTION ${i + 1} OF ${r.qs.length}${done && cur.phase === 'run' ? ` · ${done} IN` : ''}</div>
      <div class="tt" style="font-size:clamp(28px,3.6vw,52px);text-wrap:balance">${esc(r.qs[i].q)}</div>
      ${cur.phase === 'ready' ? `<button class="btn on big" id="fmGoBtn" style="min-height:70px;font-size:26px">▶ Start the ${FM_SECS}-second clock</button>`
        : `<div style="display:flex;gap:10px;width:min(900px,95%)"><input class="in" id="fmIn" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Type what they say, press Enter" style="flex:1;font-size:28px;text-align:center"><button class="btn" id="fmPassBtn">Pass</button></div>`}
      <span class="fclock${left <= 5 ? ' low' : ''}" id="fclock">${left}</span></div>`;
  }
  const start = k => `<button class="btn on big" data-fs="${k}" style="min-height:64px;font-size:22px">Start ${esc(pn(k))}</button>`;
  const st = !cur ? `${start(0)}<span class="dim" style="margin-left:12px">Player 1 goes first. The other player steps out.</span>`
    : cur.phase === 'ready' ? `<b style="color:var(--gold)">${esc(who)}</b>&nbsp;is up. Read question 1, then start the clock.`
    : cur.phase === 'run' ? `<b style="color:var(--gold)">${esc(who)}</b>&nbsp;is on the clock.`
    : r.res[0] && r.res[1] ? 'Both players are done. Click each answer to show it, then again for its points.' : `${start(1)}<span class="dim" style="margin-left:12px">${esc(pn(0))} is done. Bring in ${esc(pn(1))}.</span>`;
  $('gBody').innerHTML = `${top}<div class="fmb">${col(0)}${col(1)}</div><div class="status" style="margin-top:12px"><span class="sp">${st}</span></div>`;
  $('pods').innerHTML = '';
  const ni = $('fmIn'); if (ni) { if (keep) ni.value = keep; ni.focus(); }   // focus right away so no keystrokes are lost
  const gb = $('fmGoBtn'); if (gb) gb.focus();
  const a = fmTot(r.res[0]), b = fmTot(r.res[1]);
  const allUp = [0, 1].every(k => r.res[k] && r.qs.every((_, i) => r.res[k].rev[i] || r.res[k].answers[i] == null));
  if (r.res[0] && r.res[1] && cur && cur.phase === 'done' && allUp) endBar(a === b ? `Tied ${a}-${b}!` : `${(a > b ? r.res[0] : r.res[1]).name} wins Fast Money, ${Math.max(a, b)}-${Math.min(a, b)}`, a === b ? -1 : a > b ? 0 : 1);
  else $('gEnd').innerHTML = '';
}
$('gBody').addEventListener('keydown', e => { if (e.target.id === 'fmIn' && e.key === 'Enter') { e.preventDefault(); const v = e.target.value; e.target.value = ''; fmType(v); } });
$('gBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.fs != null) { const k = +b.dataset.fs; const r = fmRun(); if (k === 1 && !(r.res[0] && r.cur && r.cur.phase === 'done')) return; fmStart(k); }
  else if (b.id === 'fmGoBtn') fmGo();
  else if (b.id === 'fmPassBtn') { fmPass(); }
});
$('gBody').addEventListener('click', e => { const b = e.target.closest('[data-fk]'); if (!b) return; const r = runOf('fm'), res = r.res[+b.dataset.fk], i = +b.dataset.fi; if (!res || res.answers[i] == null || (r.cur && r.cur.k === 1 && r.cur.phase !== 'done' && +b.dataset.fk === 0)) return; fmReveal(+b.dataset.fk, i, res.revA[i] ? 'p' : 'a'); });
/* the host phone's Fast Money commands */
function attachFmCmds() {
  if (!db) return;
  db.ref('games/' + S.code).child('cmd').on('child_added', s => {
    const c = s.val() || {}; s.ref.remove();
    if (!c.at || FEUD.now() - c.at > 30000) return;
    if (c.type === 'fmStart') fmStart(c.k === 1 ? 1 : 0, c.name);
    else if (c.type === 'fmGo') fmGo();
    else if (c.type === 'fmStop') fmEnd();
    else if (c.type === 'show') fmReveal(c.k, c.i, 'a');
    else if (c.type === 'score') fmReveal(c.k, c.i, 'p');
    else if (c.type === 'clear') { const g = fmGame(); if (g) { fmDetach(); S.run[g.id] = fresh('fm'); sync(); } }
    else if (c.type === 'view') { const g = fmGame(); if (g) { S.cur = S.games.indexOf(g); show('game'); } }
  });
}

/* ---------- resets ---------- */
/* two taps to confirm, so a stray tap can't wipe anything */
function armed(b, label, warn) {
  if (b.dataset.armed) { delete b.dataset.armed; b.textContent = label; return true; }
  b.dataset.armed = 1; b.textContent = warn;
  setTimeout(() => { if (b.isConnected && b.dataset.armed) { delete b.dataset.armed; b.textContent = label; } }, 3000);
  return false;
}
/* every game back to the start: results, matchups, boards in progress and Fast Money. Team names stay. */
function resetAll() {
  buzzReset(); clipStop();
  S.games.forEach(g => { g.w = -1; g.pa = ''; g.pb = ''; });
  fmDetach(); S.run = {}; S.cur = -1;
  try { const F = JSON.parse(localStorage.getItem('xmas-feud-host-v2')); if (F) { F.fm = [null, null]; F.fmSet = null; localStorage.setItem('xmas-feud-host-v2', JSON.stringify(F)); } } catch (e) {}
  save(); show('series'); tone(440, .3, 'triangle', .2);
}
/* just the game on screen: fresh board, scores to zero, its point taken back */
function gameReset() {
  const g = game(); if (!g || !['jeop', 'grid', 'tune', 'fm', 'kab', 'kril', 'pin'].includes(g.type)) return;
  buzzReset(); clipStop(); if (g.type === 'fm') fmDetach();
  S.run[g.id] = fresh(g.type); g.w = -1;
  sync(); if (g.type === 'tune') loadClip();
}
$('resetAll').onclick = e => { if (armed(e.currentTarget, 'Reset all games', 'Tap again: wipes every result')) resetAll(); };
$('gReset').onclick = e => { if (armed(e.currentTarget, 'Restart game', 'Tap again to restart')) gameReset(); };

/* ---------- team wheel ----------
   Everyone's name goes on the wheel. Each spin lands on one guy, who goes to the team with fewer
   players (Team 1 first), so the teams alternate. Click a name on a team to put him back. */
/* the usual crew; add or remove names on the Teams screen */
const CREW = ['Sam', 'Dylan', 'Conner', 'Lil Chill', 'Pat', 'Peyton', 'Carson', 'Brady'];
S.roster = S.roster || { pool: CREW.slice(), a: [], b: [] };
if ((S.rosterV || 0) < 1) { if (!S.roster.a.length && !S.roster.b.length) S.roster.pool = CREW.slice(); S.rosterV = 1; }
let wRot = 0, spinning = false, lastPick = '';
const WCOL = ['#d7263d', '#1f9d55', '#f6c445', '#2b59c3', '#e8590c', '#7b3fbf', '#0f9ba8', '#c2185b'];
function drawWheel() {
  const cv = $('wheel'); if (!cv) return;
  const x = cv.getContext('2d'), W = cv.width, c = W / 2, R = c - 8, names = S.roster.pool, n = names.length;
  x.clearRect(0, 0, W, W);
  x.beginPath(); x.arc(c, c, R + 4, 0, Math.PI * 2); x.fillStyle = '#f6c445'; x.fill();
  if (!n) {
    x.beginPath(); x.arc(c, c, R, 0, Math.PI * 2); x.fillStyle = '#0b1f52'; x.fill();
    x.fillStyle = '#9fb2e0'; x.font = '600 26px Barlow, sans-serif'; x.textAlign = 'center';
    x.fillText(S.roster.a.length + S.roster.b.length ? 'Teams are set!' : 'Add names below', c, c + R * .62);
    return;
  }
  const seg = Math.PI * 2 / n;
  for (let i = 0; i < n; i++) {
    const a0 = wRot + i * seg - Math.PI / 2;
    x.beginPath(); x.moveTo(c, c); x.arc(c, c, R, a0, a0 + seg); x.closePath();
    x.fillStyle = n === 1 ? WCOL[0] : WCOL[(i % WCOL.length === 0 && i === n - 1 && n > 1) ? 3 : i % WCOL.length]; x.fill();
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; x.stroke();
    x.save(); x.translate(c, c); x.rotate(a0 + seg / 2);
    x.fillStyle = '#fff'; x.textAlign = 'right'; x.textBaseline = 'middle';
    const fs = Math.max(16, Math.min(40, 340 / Math.max(6, names[i].length) , seg * R * .55));
    x.font = `800 ${fs}px "Barlow Condensed", sans-serif`; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 4;
    x.fillText(names[i].toUpperCase().slice(0, 16), R - 18, 0); x.restore();
  }
}
function renderTeams() {
  const R0 = S.roster;
  if (document.activeElement !== $('tnA')) $('tnA').value = S.nA;
  if (document.activeElement !== $('tnB')) $('tnB').value = S.nB;
  const li = (arr, side) => arr.map(nm => `<li data-back="${side}" data-n="${esc(nm)}" class="${nm === lastPick ? 'new' : ''}" title="Put back on the wheel">${esc(nm)}</li>`).join('');
  $('rosA').innerHTML = li(R0.a, 'a'); $('rosB').innerHTML = li(R0.b, 'b');
  $('wPool').innerHTML = R0.pool.map(nm => `<span class="chip">${esc(nm)}<button data-rm="${esc(nm)}" aria-label="Remove ${esc(nm)}">✕</button></span>`).join('');
  $('spin').disabled = spinning || !R0.pool.length;
  if (!spinning) drawWheel();
  $('dlA').innerHTML = R0.a.map(n => `<option value="${esc(n)}">`).join('');
  $('dlB').innerHTML = R0.b.map(n => `<option value="${esc(n)}">`).join('');
}
function addNames(txt) {
  const have = new Set([...S.roster.pool, ...S.roster.a, ...S.roster.b].map(n => n.toLowerCase()));
  String(txt || '').split(/[,\n]/).map(n => n.trim().slice(0, 20)).filter(Boolean).forEach(n => { if (!have.has(n.toLowerCase())) { S.roster.pool.push(n); have.add(n.toLowerCase()); } });
  sync();
}
function spin() {
  const pool = S.roster.pool, n = pool.length; if (spinning || !n) return;
  if (view !== 'teams') show('teams');
  spinning = true; $('spin').disabled = true; $('wLast').textContent = '';
  const pick = Math.floor(Math.random() * n), seg = Math.PI * 2 / n, TAU = Math.PI * 2;
  const want = -(pick + 0.5 + (Math.random() - .5) * .7) * seg;          // that slice's middle under the pointer
  const delta = (((want - wRot) % TAU) + TAU) % TAU;
  const from = wRot, to = wRot + TAU * (5 + Math.floor(Math.random() * 2)) + delta, dur = 5200, t0 = performance.now();
  let lastSeg = Math.floor(from / seg);
  const ease = t => 1 - Math.pow(1 - t, 3);
  const step = now => {
    const t = Math.min(1, (now - t0) / dur); wRot = from + (to - from) * ease(t); drawWheel();
    const sg = Math.floor(wRot / seg); if (sg !== lastSeg) { lastSeg = sg; tone(1400, .03, 'square', .06); }
    if (t < 1) return requestAnimationFrame(step);
    wRot = to % TAU;
    const nm = pool[pick], side = S.roster.a.length <= S.roster.b.length ? 'a' : 'b';
    pool.splice(pick, 1); S.roster[side].push(nm); lastPick = nm; spinning = false;
    $('wLast').innerHTML = `${esc(nm)} → <span style="color:${side === 'a' ? '#ff8a98' : '#6ee7a0'}">${esc(side === 'a' ? tA() : tB())}</span>`;
    ding(); if (!pool.length) setTimeout(fanfare, 500);
    sync();
  };
  requestAnimationFrame(step);
}
$('spin').onclick = spin;
$('addBtn').onclick = () => { addNames($('addName').value); $('addName').value = ''; $('addName').focus(); };
$('addName').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('addBtn').click(); } });
$('vTeams').addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.rm != null) { S.roster.pool = S.roster.pool.filter(n => n !== t.dataset.rm); sync(); }
  if (t.dataset.back != null && !spinning) { S.roster[t.dataset.back] = S.roster[t.dataset.back].filter(n => n !== t.dataset.n); S.roster.pool.push(t.dataset.n); lastPick = ''; sync(); }
});
$('wReset').onclick = e => { if (armed(e.currentTarget, 'Put everyone back', 'Tap again: undo the teams')) { S.roster.pool.push(...S.roster.a, ...S.roster.b); S.roster.a = []; S.roster.b = []; lastPick = ''; $('wLast').textContent = ''; sync(); } };
$('wClear').onclick = e => { if (armed(e.currentTarget, 'Back to the usual 8', 'Tap again: reset the names')) { S.roster = { pool: CREW.slice(), a: [], b: [] }; lastPick = ''; $('wLast').textContent = ''; sync(); } };
['tnA', 'tnB'].forEach(id => $(id).addEventListener('input', e => { S[id === 'tnA' ? 'nA' : 'nB'] = e.target.value; save(); clearTimeout(pushLive.t); pushLive.t = setTimeout(pushLive, 400); }));
$('tTeams').onclick = () => show('teams');

/* ---------- wiring ---------- */
$('tSeries').onclick = () => { buzzReset(); clipStop(); show('series'); };
$('tHost').onclick = () => { const p = $('hostPop'); p.hidden = !p.hidden; if (!p.hidden) p.querySelector('#hostQr').innerHTML = db ? qrImg(new URL('shost.html?g=' + S.code, location.href).href, 160) : '<p class="dim">Needs the live connection.</p>'; };
document.addEventListener('pointerdown', e => { const p = $('hostPop'); if (!p.hidden && !p.contains(e.target) && e.target.id !== 'tHost') p.hidden = true; });
$('tEdit').onclick = () => show('edit');
$('fsBtn').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} };
if ((S.gridV || 0) < 2) { S.games.filter(g => g.type === 'grid').forEach(g => { S.run[g.id] = fresh('grid'); }); S.gridV = 2; save(); }   // grids are now teams × accomplishments
if ((S.fmQV || 0) < 1) { S.fmLast = []; const g = fmGame(); if (g) S.run[g.id] = fresh('fm'); S.fmQV = 1; save(); }
attachCmds(); attachFmCmds();
const g0 = game();
show(g0 && ['jeop', 'grid', 'tune', 'fm', 'kab', 'kril', 'pin'].includes(g0.type) && location.hash === '#game' ? 'game' : (!S.roster.a.length || S.roster.pool.length) ? 'teams' : 'series');
fmResume();
}
