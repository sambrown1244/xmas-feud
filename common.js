/* Shared by the TV (index.html) and the phones (play.html). */

/* ---------- Firebase ---------- */
window.FEUD = window.FEUD || {};
FEUD.db = null;
FEUD.serverOffset = 0;
FEUD.connect = function () {
  try {
    if (!window.FIREBASE_CONFIG || !FIREBASE_CONFIG.databaseURL || !window.firebase) return null;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    FEUD.db = firebase.database();
    FEUD.db.ref('.info/serverTimeOffset').on('value', s => { FEUD.serverOffset = s.val() || 0; });
    return FEUD.db;
  } catch (e) { console.error(e); return null; }
};
FEUD.now = () => Date.now() + FEUD.serverOffset;
FEUD.TS = () => firebase.database.ServerValue.TIMESTAMP;
FEUD.code = () => { const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 4; i++) s += L[Math.floor(Math.random() * L.length)]; return s; };
FEUD.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Answer matching ----------
   "Close enough" rules, in order:
   1. Same words after cleanup (case, punctuation, "a/an/the", plurals).
   2. One answer contains the other ("lifted truck" vs "truck").
   3. Typos: words within a couple of letters of each other ("Polar Expres").
   4. Anything listed in the answer's "also counts" list gets the same treatment. */
const STOP = new Set(['a', 'an', 'the', 'his', 'her', 'their', 'my', 'some', 'of', 'to', 'for', 'and', 'or', 'he', 'would', 'probably', 'like', 'just', 'get', 'gets', 'buy', 'new', 'big', 'lol', 'idk']);
function singular(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && /(ches|shes|xes|sses)$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}
function words(s) {
  return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9 ]+/g, ' ')
    .split(/\s+/).filter(Boolean).map(singular);
}
function core(s) { const w = words(s), c = w.filter(x => !STOP.has(x)); return c.length ? c : w; }
function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function wordSim(a, b) {
  if (a === b) return 1;
  const L = Math.max(a.length, b.length);
  if (L <= 3) return 0;
  return 1 - lev(a, b) / L;
}
/* 0..1: how well typed text matches one board answer string */
function sim(input, target) {
  const A = core(input), B = core(target);
  if (!A.length || !B.length) return 0;
  const a = A.join(' '), b = B.join(' ');
  if (a === b) return 1;
  // contains, on word boundaries
  const sa = ' ' + a + ' ', sb = ' ' + b + ' ';
  if ((b.length >= 3 && sa.includes(sb)) || (a.length >= 3 && sb.includes(sa))) return 0.92;
  // each target word found (allowing typos) in the input
  const hit = ws => ws.reduce((s, w) => s + Math.max(...(ws === B ? A : B).map(x => wordSim(w, x))), 0) / ws.length;
  const cover = Math.min(hit(B), 1), back = Math.min(hit(A), 1);
  const whole = wordSim(a.replace(/ /g, ''), b.replace(/ /g, ''));
  return Math.max(whole, (cover * 0.7 + back * 0.3), cover >= 0.99 ? 0.85 : 0);
}
FEUD.MATCH_AT = 0.78;
/* answers: [{t, p, alts}] -> {i, score} best match or {i:-1} */
FEUD.match = function (input, answers) {
  let best = { i: -1, score: 0 };
  (answers || []).forEach((ans, i) => {
    const cands = [ans.t].concat(String(ans.alts || '').split(',').map(s => s.trim()).filter(Boolean));
    cands.forEach(c => { const s = sim(input, c); if (s > best.score) best = { i, score: s }; });
  });
  return best.score >= FEUD.MATCH_AT ? best : { i: -1, score: best.score };
};
/* Group raw survey answers (one per line) into board answers.
   Returns top 8 as [{t, p (percent), n (count), alts}] */
FEUD.tally = function (raw) {
  const lines = String(raw || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const groups = [];
  lines.forEach(l => {
    let g = null, bestS = 0;
    groups.forEach(x => { const s = Math.max(sim(l, x.t), ...x.v.map(v => sim(l, v))); if (s > bestS) { bestS = s; g = x; } });
    if (g && bestS >= FEUD.MATCH_AT) { g.n++; g.v.push(l); }
    else groups.push({ t: l, n: 1, v: [l] });
  });
  const total = lines.length || 1;
  groups.forEach(g => {
    // label = the most common way it was written
    const counts = {}; g.v.forEach(v => { const k = v.toLowerCase(); counts[k] = (counts[k] || 0) + 1; });
    const label = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    g.t = g.v.find(v => v.toLowerCase() === label);
    g.alts = [...new Set(g.v.map(v => v.trim()).filter(v => v.toLowerCase() !== label))].join(', ');
  });
  return groups.sort((a, b) => b.n - a.n).slice(0, 8)
    .map(g => ({ t: g.t, p: Math.round(g.n / total * 100), n: g.n, alts: g.alts }));
};

/* ---------- Sample rounds (made-up answers until the survey comes back) ---------- */
FEUD.SAMPLE = [
  ['Name the first thing Patrick would buy if he won the lottery.', [['A lifted truck', 40, 'truck, pickup, f150, f-150, ram, silverado'], ['A boat', 20, 'bass boat, pontoon'], ['Season tickets', 20, 'tickets, razorback tickets'], ['Pays off loans', 10, 'student loans, debt'], ['Gaming setup', 10, 'pc, gaming pc, ps5, xbox']]],
  ['Name a job Colson would get fired from on day one.', [['Waiter', 30, 'server, waitress, waiting tables'], ['Air traffic control', 20, 'air traffic controller'], ['Babysitter', 20, 'nanny, daycare'], ['Lifeguard', 10, ''], ['Accountant', 10, 'banker, cpa']]],
  ['Name something Carson would blow $100 at Walmart on.', [['Snacks', 40, 'food, candy, chips, junk food'], ['Fishing gear', 20, 'fishing, lures, bait, tackle'], ['Energy drinks', 20, 'monster, red bull, celsius'], ['A video game', 10, 'game, games'], ['Air fresheners', 10, 'car freshener']]],
  ['Name a reality show Brady gets kicked off first.', [['Survivor', 40, ''], ['The Bachelor', 30, 'bachelor, bachelor in paradise'], ['Naked and Afraid', 20, ''], ['Big Brother', 10, '']]],
  ['Name a way Ethan gets banned from Waffle House.', [['Fighting the cook', 30, 'fight, fighting, punching someone, brawl'], ['Not tipping', 20, 'no tip, dine and dash, not paying'], ['Ordering 12 waffles', 20, 'eating too much, too many waffles'], ['Sleeping in the booth', 20, 'passing out, falling asleep'], ['Hogging the jukebox', 10, 'jukebox, music']]],
  ['Name something Dylan would bring to a desert island.', [['Fishing pole', 30, 'fishing rod, rod'], ['Knife', 30, 'pocket knife, machete'], ['Speaker', 20, 'jbl, music, bluetooth speaker'], ['Cooler', 10, 'beer, yeti'], ['Phone', 10, 'iphone']]],
  ['Name the worst Christmas gift you could give Conner.', [['Socks', 40, ''], ['Gym membership', 20, 'gym'], ['A book', 20, 'books, reading'], ['Coal', 10, 'lump of coal'], ['Fruitcake', 10, '']]],
  ['Name something Cole brings to a potluck.', [['Chips', 40, 'chips and dip, doritos, lays'], ['Store-bought cookies', 20, 'cookies, dessert'], ['Nothing', 20, 'shows up empty handed, empty handed'], ['Chili', 10, ''], ['A bag of ice', 10, 'ice']]],
  ['Name something Peyton yells at the TV on gameday.', [['Holding!', 30, 'holding, flag, thats holding'], ['Curse words', 30, 'cussing, swearing, cuss words'], ['Throw the ball!', 20, 'throw it, pass'], ['Run the ball!', 10, 'run it'], ["Ref you're blind", 10, 'bad call, refs, come on ref']]],
  ['Name a Christmas movie that makes Carson cry.', [['Elf', 30, ''], ['The Polar Express', 20, 'polar express'], ['Home Alone', 20, ''], ["It's a Wonderful Life", 10, 'wonderful life'], ['The Grinch', 10, 'grinch, how the grinch stole christmas'], ['Christmas Vacation', 10, 'national lampoons']]],
  ['Name something this group argues about every time.', [['Sports', 40, 'football, nfl, college football'], ['Where to eat', 30, 'food, restaurants'], ["Who's driving", 20, 'driving, who drives'], ['Video games', 10, 'games, call of duty, madden']]],
  ["Who's most likely to fall asleep first at the party?", [['Cole', 30, ''], ['Patrick', 20, ''], ['Ethan', 20, ''], ['Peyton', 10, ''], ['Sam', 10, ''], ['Dylan', 10, '']]]
].map(([q, a], i) => ({ q, a: a.map(([t, p, alts]) => ({ t, p, alts })), raw: '', fm: i >= 7 }));

/* ---------- Extra Fast Money questions: the pool every Fast Money game draws 5 from ---------- */
FEUD.FM_POOL = [
  ["Name something you'd hate to hear your barber say.", [['Oops', 35, 'uh oh, whoops, my bad'], ["I've never done this before", 25, 'first time, never done this'], ['Hold still', 15, "don't move"], ['Is this short enough?', 15, 'too short, how short'], ['Sorry', 10, 'sorry about your ear, ear']]],
  ["Name something people do when the boss isn't looking.", [['Get on their phone', 35, 'phone, texting, scrolling, tiktok'], ['Sleep', 20, 'nap, take a nap'], ['Leave early', 15, 'go home, leave'], ['Eat', 15, 'snack, snacks'], ['Gossip', 15, 'talk, chat']]],
  ['Name a reason you would get kicked out of a Walmart.', [['Fighting', 30, 'fight, brawl'], ['Stealing', 30, 'shoplifting, theft'], ['Riding the carts', 15, 'cart, scooter, motorized cart, riding carts'], ['No shirt', 15, 'shirtless, no shoes, naked'], ['Eating before paying', 10, 'eating, opening food']]],
  ['Name something your mom always says.', [['Be careful', 30, 'careful'], ['I love you', 25, 'love you'], ['Clean your room', 20, 'clean up, clean'], ['Because I said so', 15, 'said so'], ['Call me', 10, 'text me, call your mother']]],
  ['Name a food that is hard to eat on a first date.', [['Spaghetti', 35, 'pasta, noodles'], ['Ribs', 20, 'bbq'], ['Wings', 20, 'chicken wings'], ['Corn on the cob', 15, 'corn'], ['Burger', 10, 'hamburger, cheeseburger']]],
  ["Name something you'd find in your dad's truck.", [['Tools', 30, 'toolbox, wrench'], ['Fast food wrappers', 20, 'trash, wrappers, mcdonalds bags'], ['Sunglasses', 20, 'shades'], ['Dip', 15, 'tobacco, chew, snuff'], ['Country music', 15, 'cds, cd, music']]],
  ['Name an excuse for being late.', [['Traffic', 40, ''], ['Overslept', 25, 'slept in, alarm, alarm didnt go off'], ['Car trouble', 15, 'flat tire, car broke down, car'], ['Lost my keys', 10, 'keys'], ['Got lost', 10, 'lost, gps']]],
  ['Name something you see at every Razorback game.', [['Calling the Hogs', 35, 'woo pig, woo pig sooie, hog call, sooie'], ['Tailgating', 25, 'tailgate, tailgates'], ['Hog hats', 20, 'hats, hog hat, red'], ['Big Red', 10, 'mascot, tusk, the hog'], ['A loss', 10, 'losing, lose, loss']]],
  ['Name something people lie about on dating apps.', [['Height', 40, 'tall, how tall'], ['Age', 25, 'how old'], ['Weight', 15, ''], ['Job', 10, 'career, money, income'], ['Their pictures', 10, 'photos, pictures, filter, filters']]],
  ['Name something that gets stolen from a college fridge.', [['Leftovers', 30, 'food'], ['Milk', 20, ''], ['Drinks', 20, 'beer, seltzer, soda, monster'], ['Pizza', 15, ''], ['Condiments', 15, 'ketchup, ranch, sauce']]],
  ['Name a word that comes after "Christmas."', [['Tree', 40, 'christmas tree'], ['Eve', 25, 'christmas eve'], ['Lights', 15, 'christmas lights'], ['Party', 10, ''], ['Carol', 10, 'carols, cookies']]],
  ['Name something Santa does the day after Christmas.', [['Sleeps', 40, 'sleep, nap, rest'], ['Goes on vacation', 25, 'vacation, beach'], ['Goes on a diet', 15, 'diet, works out, gym'], ['Eats', 10, 'eats leftover cookies, cookies'], ['Fires an elf', 10, 'fires elves, layoffs']]],
  ["Name something you shouldn't do at a job interview.", [['Curse', 25, 'cuss, swear, cussing'], ['Show up late', 25, 'late, be late'], ['Check your phone', 20, 'phone, texting'], ['Chew gum', 15, 'gum'], ['Fall asleep', 15, 'sleep']]],
  ['Name the worst thing to hear on an airplane.', [['Uh oh', 30, 'oops, oh no'], ['Brace for impact', 25, 'brace, crash, were going down'], ["We're out of fuel", 15, 'fuel, out of gas'], ['A crying baby', 15, 'baby, crying'], ['Is there a doctor on board?', 15, 'doctor']]],
  ["Name something you'd do if you found $1,000 tonight.", [['Buy food', 30, 'food, dinner, steak, eat'], ['Pay bills', 25, 'rent, bills, pay rent'], ['Go shopping', 20, 'shopping, clothes, shoes'], ['Save it', 15, 'save, invest, bank'], ['Gamble it', 10, 'casino, bet, gamble']]]
].map(([q, a]) => ({ q, a: a.map(([t, p, alts]) => ({ t, p, alts })), raw: '', fm: true, pool: true }));
