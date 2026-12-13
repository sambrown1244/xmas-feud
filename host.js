/* TV / host screen. The TV is the referee: it decides who buzzed first, checks typed answers,
   flips tiles and keeps score. Phones only send buzzes and answers. */
{
const KEY = 'xmas-feud-host-v2';
const $ = id => document.getElementById(id), esc = FEUD.esc;
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !Array.isArray(S.rounds)) S = { rounds: structuredClone(FEUD.SAMPLE), sample: true, nA: 'Team Naughty', nB: 'Team Nice', sA: 0, sB: 0, cur: 0 };
S.ansSec = S.ansSec || 15; S.fmSec = S.fmSec || 20; if (!S.fmV) { if (S.fmSec === 30) S.fmSec = 20; S.fmV = 2; } S.code = S.code || FEUD.code(); S.fm = (S.fm || [null, null]).map(r => r ? Object.assign({ revA: [], m: [], dup: [] }, r) : null);
if ((S.poolV || 0) < 1) { (FEUD.FM_POOL || []).forEach(r => { if (!S.rounds.some(x => x.q === r.q)) S.rounds.push(structuredClone(r)); }); S.poolV = 1; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const P = { shown: new Set(), x: 0, banked: false };                 // this round's board
const L = { phase: 'idle', qid: null, team: null, openAt: 0, who: null, deadline: 0, buzz: [], last: null, done: {} }; // live buzzer
let players = {};
const db = FEUD.connect();
const G = () => db.ref('games/' + S.code);

/* ---------- sound ---------- */
let ac;
const tone = (f, d, type = 'sine', v = .25, at = 0) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) {} };
const ding = () => { tone(880, .5, 'triangle', .3); tone(1320, .7, 'triangle', .25, .12); };
const wrong = () => { tone(110, .8, 'sawtooth', .35); tone(116, .8, 'square', .15); };
const cheer = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .35, 'triangle', .22, i * .09));
const buzzIn = () => { tone(740, .18, 'square', .25); tone(988, .3, 'square', .22, .16); };
const tick = () => tone(1200, .05, 'square', .08);
const dupBuzz = () => { tone(150, .28, 'square', .3); tone(150, .4, 'square', .3, .36); };
const secsFor = k => (+S.fmSec || 20) + (k && !S.fmH2H ? 5 : 0);   // like the show: player 2 gets 5 more seconds (not in head-to-head)
document.addEventListener('pointerdown', () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} }, { once: true });

/* ---------- rounds ---------- */
const mainIdx = () => S.rounds.map((r, i) => r.fm ? -1 : i).filter(i => i >= 0);
const round = () => S.rounds[mainIdx()[S.cur]] || { q: 'Add a round in Edit', a: [] };
const top8 = r => (r.a || []).filter(x => x.t && x.t.trim()).sort((a, b) => b.p - a.p).slice(0, 8);
/* Fast Money pool: every round with "Fast Money" checked. Each game draws 5 at random,
   avoiding the last game's questions when there are enough to choose from. */
const fmPool = () => S.rounds.filter(r => r.fm && String(r.q || '').trim());
function fmPick() {
  const pool = fmPool(), prev = new Set(S.fmSet || []);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = shuf(pool.filter(r => !prev.has(r.q))).concat(shuf(pool.filter(r => prev.has(r.q)))).slice(0, 5);
  S.fmSet = pick.map(r => r.q);
  save();
}
function fmQs() {
  const pool = fmPool(), want = Math.min(5, pool.length);
  let qs = (S.fmSet || []).map(q => pool.find(r => r.q === q)).filter(Boolean);
  if (qs.length !== want && !(S.fm[0] || S.fm[1])) { fmPick(); qs = S.fmSet.map(q => pool.find(r => r.q === q)).filter(Boolean); }
  return qs;
}
const mult = () => +$('mult').value || 1;
const pot = () => top8(round()).reduce((s, x, i) => s + (P.shown.has(i) ? +x.p || 0 : 0), 0) * mult();
const pname = pid => (players[pid] && players[pid].name) || 'Someone';
const tname = t => t === 'A' ? (S.nA || 'Team 1') : t === 'B' ? (S.nB || 'Team 2') : '';

/* ---------- push live state to phones ---------- */
function pushLive() {
  if (!db) return;
  const r = round();
  G().child('live').set({
    phase: L.phase, q: r.q, round: S.cur + 1, qid: L.qid || '', team: L.team || '', openAt: L.openAt || 0,
    who: L.who || '', whoName: L.who ? pname(L.who) : '', deadline: L.deadline || 0, last: L.last || null,
    nA: S.nA || 'Team 1', nB: S.nB || 'Team 2', sA: S.sA, sB: S.sB, fm: L.fm || null, ansSec: S.ansSec,
    fmRes: S.fm.map(fmPub)
  }).catch(e => console.error(e));
}

/* Fast Money results for the host's phone (Firebase can't store undefined, so fill every slot) */
function fmPub(run) {
  if (!run) return false;
  const f = (arr, d) => [0, 1, 2, 3, 4].map(i => arr && arr[i] != null ? arr[i] : d);
  return { name: run.name || '', has: [0, 1, 2, 3, 4].map(i => run.answers[i] != null), a: f(run.answers, ''), pts: f(run.pts, 0).map(x => +x || 0),
    m: f(run.m, ''), dup: f(run.dup, false), revA: f(run.revA, false), rev: f(run.rev, false) };
}

/* ---------- board ---------- */
function renderPlay() {
  const r = round(), a = top8(r), n = mainIdx().length;
  $('rndLbl').textContent = `Round ${S.cur + 1} of ${n}`;
  $('qText').textContent = r.q;
  $('board').innerHTML = [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
    const x = a[i];
    return x ? `<button class="tile${P.shown.has(i) ? ' shown' : ''}" data-i="${i}" aria-label="Answer ${i + 1}"><div class="flip"><div class="face front"><b>${i + 1}</b></div><div class="face back"><span>${esc(x.t)}</span><i>${+x.p || 0}</i></div></div></button>`
      : `<div class="tile empty"><div class="flip"><div class="face front"><b></b></div></div></div>`;
  }).join('');
  $('pot').textContent = pot();
  [...$('xs').children].forEach((s, i) => s.classList.toggle('on', i < P.x));
  $('sA').textContent = S.sA; $('sB').textContent = S.sB;
  if (document.activeElement !== $('nA')) $('nA').value = S.nA;
  if (document.activeElement !== $('nB')) $('nB').value = S.nB;
  $('awA').textContent = `Award to ${tname('A')}`; $('awB').textContent = `Award to ${tname('B')}`;
  $('openA').textContent = `${tname('A')} only`; $('openB').textContent = `${tname('B')} only`;
  $('awA').disabled = $('awB').disabled = P.banked || !pot();
  $('rsel').innerHTML = mainIdx().map((ri, k) => `<option value="${k}"${k === S.cur ? ' selected' : ''}>${k + 1}. ${esc(S.rounds[ri].q.slice(0, 48))}</option>`).join('');
  $('sub').textContent = S.sample ? 'Sample answers for now. Load the real survey in Edit.' : 'We surveyed the guys. Top answers are on the board.';
  renderLive();
}
function reveal(i, silent) { const a = top8(round()); if (!a[i] || P.shown.has(i)) return false; P.shown.add(i); if (!silent) ding(); renderPlay(); return true; }
function strike() {
  P.x = P.x >= 3 ? 1 : P.x + 1; wrong();
  const fx = $('strikeFx'); fx.firstElementChild.innerHTML = '<b>X</b>'.repeat(P.x); fx.hidden = false;
  clearTimeout(strike.t); strike.t = setTimeout(() => fx.hidden = true, 950); renderPlay(); pushLive();
}
function award(k) { const p = pot(); if (!p || P.banked) return; S[k] += p; P.banked = true; cheer(); save(); renderPlay(); pushLive(); }
function go(i) {
  const n = mainIdx().length; if (!n) return;
  S.cur = (i + n) % n; P.shown = new Set(); P.x = 0; P.banked = false; closeBuzzers(true); save(); renderPlay(); pushLive();
}

/* ---------- buzzers ---------- */
let buzzRef = null, ansRef = null, pickT = null;
function detach() { if (buzzRef) buzzRef.off(); if (ansRef) ansRef.off(); buzzRef = ansRef = null; clearTimeout(pickT); }
function openBuzzers(team) {
  if (!db) { flash('Phones aren\'t connected yet, so buzzers are off. You can still flip tiles by hand.'); return; }
  detach();
  L.qid = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  Object.assign(L, { phase: 'open', team: team || null, openAt: FEUD.now(), who: null, deadline: 0, buzz: [], last: null });
  buzzRef = G().child('buzz/' + L.qid);
  buzzRef.on('child_added', s => {
    const pid = s.key, p = players[pid];
    if (L.team && p && p.team !== L.team) return;
    L.buzz.push({ pid, t: +s.val() || FEUD.now() });
    L.buzz.sort((a, b) => a.t - b.t);
    if (L.phase === 'open' && !pickT) pickT = setTimeout(() => { pickT = null; if (L.phase === 'open' && L.buzz.length) startAnswer(L.buzz[0].pid); }, 300);
    renderLive();
  });
  renderLive(); pushLive();
}
function startAnswer(pid) {
  Object.assign(L, { phase: 'answer', who: pid, deadline: FEUD.now() + S.ansSec * 1000 });
  buzzIn();
  const qid = L.qid;
  ansRef = G().child('ans/' + qid + '/' + pid);
  ansRef.on('value', s => { const v = s.val(); if (v && v.text != null && L.qid === qid) evaluate(String(v.text)); });
  renderLive(); pushLive();
}
function evaluate(text) {
  if (L.done[L.qid]) return; L.done[L.qid] = true;
  if (ansRef) { ansRef.off(); ansRef = null; }
  const a = top8(round());
  L.phase = 'result';
  if (!text || !text.trim()) { L.last = { text: '', ok: false, note: 'Time ran out' }; strike(); return; }
  const m = FEUD.match(text, a);
  if (m.i >= 0 && !P.shown.has(m.i)) { L.last = { text, ok: true, note: `#${m.i + 1} ${a[m.i].t}` }; reveal(m.i); pushLive(); }
  else if (m.i >= 0) { L.last = { text, ok: false, note: 'Already on the board' }; strike(); }
  else { L.last = { text, ok: false, note: 'Not on the board' }; strike(); }
}
function closeBuzzers(quiet) { detach(); Object.assign(L, { phase: 'idle', qid: null, team: null, who: null, deadline: 0, buzz: [], last: quiet ? null : L.last }); renderLive(); if (!quiet) pushLive(); }

let flashMsg = '', flashT;
function flash(m) { flashMsg = m; clearTimeout(flashT); flashT = setTimeout(() => { flashMsg = ''; renderLive(); }, 5000); renderLive(); }
function renderLive() {
  const el = $('live'), sec = (t => Math.max(0, Math.ceil((L.deadline - FEUD.now()) / 1000)));
  el.classList.toggle('hot', L.phase === 'open' || L.phase === 'answer');
  const others = L.buzz.filter(b => b.pid !== L.who).slice(0, 4).map(b => `${esc(pname(b.pid))} ${((b.t - L.openAt) / 1000).toFixed(2)}s`).join(' · ');
  const first = L.buzz.find(b => b.pid === L.who);
  const rt = first ? ((first.t - L.openAt) / 1000).toFixed(2) + 's' : '';
  let h = '';
  if (flashMsg) h = `<div class="msg">${esc(flashMsg)}</div>`;
  else if (L.phase === 'open') h = `<div class="msg">🔔 Buzzers are open${L.team ? ' for ' + esc(tname(L.team)) : ''}! <em>Hit it on your phone.</em></div>`;
  else if (L.phase === 'answer') {
    const s = sec(), f = Math.max(0, (L.deadline - FEUD.now()) / (S.ansSec * 1000));
    h = `<div class="who">${esc(pname(L.who))}</div><div class="msg">buzzed in first <em>${rt}</em> · typing an answer…${others ? `<div class="order">Then: ${others}</div>` : ''}</div><div class="clock${s <= 5 ? ' low' : ''}" style="--f:${f.toFixed(3)}"><span>${s}</span></div>`;
  } else if (L.phase === 'result' && L.last) {
    h = `<div class="who">${esc(pname(L.who))}</div><div class="msg"><span class="typed">“${esc(L.last.text || '…')}”</span> <span class="${L.last.ok ? 'ok' : 'no'}">${L.last.ok ? '✓ ' : '✗ '}${esc(L.last.note)}</span>${others ? `<div class="order">Also buzzed: ${others}</div>` : ''}</div>`;
  } else h = `<div class="msg">${db ? 'Press <b>Open to all</b> or Space to open the buzzers.' : 'Phones aren\'t connected yet. The board still works: click tiles to flip them.'} <em>Code ${esc(S.code)}</em></div>`;
  el.innerHTML = h;
}
let lastSec = -1;
setInterval(() => {
  if (L.phase === 'answer') {
    const left = L.deadline - FEUD.now(), s = Math.ceil(left / 1000);
    if (s !== lastSec && s <= 5 && s > 0) tick(); lastSec = s;
    if (left <= -800) evaluate(''); else renderLive();   // small grace for the phone's last keystroke
  }
  if (L.fm && L.fm.phase === 'run') fmTick();
}, 200);

/* ---------- players / join screen ---------- */
function joinUrl() { return new URL('play.html?g=' + S.code, location.href).href; }
function renderJoin() {
  $('noFb').hidden = !!db;
  $('codeBig').textContent = S.code;
  const u = joinUrl(); $('joinLink').textContent = u.replace(/^https?:\/\//, ''); $('joinLink').href = u;
  $('qr').innerHTML = '';
  try { new QRCode($('qr'), { text: u, width: 300, height: 300, correctLevel: QRCode.CorrectLevel.M }); } catch (e) { $('qr').textContent = 'QR unavailable'; }
  renderRoster();
}
function renderRoster() {
  $('rnA').textContent = tname('A'); $('rnB').textContent = tname('B');
  const li = t => Object.entries(players).filter(([, p]) => p.team === t).sort((a, b) => (a[1].t || 0) - (b[1].t || 0))
    .map(([id, p]) => `<li>${esc(p.name)}<button data-kick="${esc(id)}" aria-label="Remove ${esc(p.name)}">✕</button></li>`).join('') || '<li style="background:none;color:var(--dim);font-weight:400">Nobody yet</li>';
  $('rA').innerHTML = li('A'); $('rB').innerHTML = li('B');
  $('fmWho').innerHTML = Object.entries(players).map(([id, p]) => `<option value="${esc(id)}">${esc(p.name)} (${esc(tname(p.team))})</option>`).join('') || '<option value="">No players joined</option>';
}
let playersRef = null;
function attachGame() {
  if (!db) return;
  if (playersRef) playersRef.off();
  playersRef = G().child('players');
  playersRef.on('value', s => { players = s.val() || {}; renderRoster(); renderLive(); });
  attachCmds();
  pushLive();
}
$('rA').parentElement.parentElement.addEventListener('click', e => { const b = e.target.closest('[data-kick]'); if (b && db) G().child('players/' + b.dataset.kick).remove(); });
$('newCode').onclick = () => { S.code = FEUD.code(); save(); players = {}; attachGame(); renderJoin(); renderLive(); };

/* ---------- Fast Money ----------
   Two ways to run it:
   - Host mode (like the show): the host's phone (remote.html) starts each player, listens to the
     answers with its mic, and reveals each answer, then its points, on the TV.
   - Typing mode (backup): the player answers on their own phone. */
let fmRef = null;
const fmTot = run => run ? run.pts.reduce((s, p, i) => s + (run.rev[i] ? +p || 0 : 0), 0) : 0;
function fmRender() {
  const qs = fmQs();
  [0, 1].forEach(k => {
    const run = S.fm[k], col = $('fmc' + k);
    const hide = k === 0 && L.fm && L.fm.k === 1 && L.fm.phase !== 'done';   // cover player 1's answers while player 2 plays
    const head = `<h3><span>${run ? esc(run.name) : 'Player ' + (k + 1)}</span><span>${run && !hide ? fmTot(run) : ''}</span></h3>`;
    col.innerHTML = head + [0, 1, 2, 3, 4].map(i => {
      const t = run && run.answers[i], r = run && run.rev[i] && !hide, ra = run && (run.revA[i] || run.rev[i]) && !hide;
      return `<div class="fmrow"><button class="${ra ? '' : 'hid'}" data-k="${k}" data-i="${i}" title="${esc(qs[i] ? qs[i].q : '')}">${esc(t || '—')}</button>${r ? `<b><input type="number" data-pk="${k}" data-pi="${i}" value="${+run.pts[i] || 0}" style="width:100%;background:none;border:0;text-align:center;font:inherit;color:inherit" aria-label="Points"></b>` : '<b></b>'}</div>`;
    }).join('');
  });
  const hide0 = L.fm && L.fm.k === 1 && L.fm.phase !== 'done';
  $('fmTotal').textContent = (hide0 ? 0 : fmTot(S.fm[0])) + fmTot(S.fm[1]);
  $('fmTotal').classList.toggle('win', fmTot(S.fm[0]) + fmTot(S.fm[1]) >= 200 && !hide0);
  const live = L.fm && L.fm.phase === 'run', left = live ? Math.max(0, Math.ceil((L.fm.deadline - FEUD.now()) / 1000)) : null;
  const n = L.fm && S.fm[L.fm.k] ? S.fm[L.fm.k].answers.filter(x => x != null).length : 0;
  $('fmMsg').innerHTML = !qs.length ? 'Check "Fast Money" on some rounds in Edit to fill the question pool.'
    : L.fm && L.fm.phase === 'ready' ? `<b>${esc(L.fm.name)}</b> is up for Fast Money. <em>${L.fm.secs} seconds on the clock.</em>`
    : live ? `<b>${esc(L.fm.name)}</b> is on the clock${L.fm.host ? '' : ' (answering on their phone)'}… <em>${n}/${qs.length} in</em>`
    : 'Run it from your phone: scan the host code. Or pick a player for typing mode. Click an answer to show it, click again for points.';
  $('fmLive').querySelector('.clock')?.remove();
  if (live) { const f = (L.fm.deadline - FEUD.now()) / (L.fm.secs * 1000); $('fmLive').insertAdjacentHTML('beforeend', `<div class="clock${left <= 5 ? ' low' : ''}" style="--f:${Math.max(0, Math.min(1, f)).toFixed(3)}"><span>${left}</span></div>`); }
  else if (L.fm && L.fm.phase === 'ready') $('fmLive').insertAdjacentHTML('beforeend', `<div class="clock"><span>${L.fm.secs}</span></div>`);
  renderHostCode();
}
let hostQrFor = '';
function renderHostCode() {
  const box = $('fmHost'); if (!box) return;
  box.hidden = !db || !!(L.fm && L.fm.phase !== 'done') || !!S.fmHostHide;
  $('fmHostBtn').classList.toggle('on', !box.hidden);
  if (box.hidden) return;
  const u = new URL('remote.html?g=' + S.code, location.href).href;
  $('fmHostLink').textContent = u.replace(/^https?:\/\//, ''); $('fmHostLink').href = u;
  if (hostQrFor !== u) { hostQrFor = u; $('fmQr').innerHTML = ''; try { new QRCode($('fmQr'), { text: u, width: 150, height: 150, correctLevel: QRCode.CorrectLevel.M }); } catch (e) { $('fmQr').textContent = 'QR unavailable'; } }
}
function fmStart(k, o = {}) {
  if (!db) { alertFm('Phones aren\'t connected yet.'); return; }
  const qs = fmQs();
  if (qs.length < 1) { alertFm('Check "Fast Money" on some rounds in Edit first.'); return; }
  let pid = null, name;
  if (o.host) name = String(o.name || '').trim().slice(0, 24) || 'Player ' + (k + 1);
  else { pid = $('fmWho').value; if (!pid) { alertFm('Nobody has joined yet.'); return; } name = pname(pid); }
  closeBuzzers(true);
  if (fmRef) fmRef.off();
  S.fm[k] = { pid, name, answers: [], rev: [], revA: [], pts: [], m: [], dup: [] };
  const runId = Date.now().toString(36), secs = secsFor(k);
  L.fm = { k, pid, name, run: runId, qs: qs.map(r => r.q), secs, host: !!o.host, h2h: !!S.fmH2H, deadline: o.host ? 0 : FEUD.now() + secs * 1000, phase: o.host ? 'ready' : 'run' };
  L.phase = 'fm';
  fmRef = G().child('fma/' + runId);
  fmRef.on('value', s => {
    const v = s.val() || {}, run = S.fm[k];
    qs.forEach((r, i) => {
      const t = v[i]; if (t == null) return;
      run.answers[i] = String(t);
      const m = String(t).trim() ? FEUD.match(String(t), top8(r)) : { i: -1 };
      const other = S.fm[1 - k] && S.fm[1 - k].answers[i];
      const dup = k === 1 && !S.fmH2H && !!other && !!String(t).trim() && FEUD.match(String(t), [{ t: other }]).i === 0;
      run.m[i] = m.i >= 0 ? top8(r)[m.i].t : '';
      run.dup[i] = dup;
      run.pts[i] = dup ? 0 : m.i >= 0 ? +top8(r)[m.i].p || 0 : 0;
    });
    save(); fmRender(); pushLive();
    if (L.fm && L.fm.run === runId && L.fm.phase === 'run' && qs.every((_, i) => v[i] != null)) fmEnd();
  });
  if (o.host) view('fm');
  save(); pushLive(); fmRender();
}
function fmGo() {
  if (!L.fm || L.fm.phase !== 'ready') return;
  L.fm.phase = 'run'; L.fm.deadline = FEUD.now() + L.fm.secs * 1000; L.phase = 'fm';
  tone(660, .15, 'square', .2); tone(990, .3, 'square', .2, .15);
  pushLive(); fmRender();
}
function fmTick() { const left = L.fm.deadline - FEUD.now(); if (left <= -800) fmEnd(); else { const s = Math.ceil(left / 1000); if (s !== lastSec && s <= 5 && s > 0) tick(); lastSec = s; fmRender(); } }
function fmEnd() { if (!L.fm || L.fm.phase === 'done') return; L.fm.phase = 'done'; tone(523, .6, 'triangle', .3); L.phase = 'idle'; pushLive(); fmRender(); }
function alertFm(m) { $('fmMsg').textContent = m; }
/* what: 'a' shows the answer, 'p' shows its points (and the answer if it wasn't up yet) */
function fmReveal(k, i, what) {
  const run = S.fm[k]; if (!run || run.answers[i] == null) return;
  const before = fmTot(S.fm[0]) + fmTot(S.fm[1]);
  if (what === 'a') { if (run.revA[i] || run.rev[i]) return; run.revA[i] = true; tone(420, .12, 'triangle', .2); }
  else { if (run.rev[i]) return; run.revA[i] = true; run.rev[i] = true; (+run.pts[i] > 0 ? ding : wrong)(); }
  const after = fmTot(S.fm[0]) + fmTot(S.fm[1]);
  if (before < 200 && after >= 200) setTimeout(cheer, 700);
  save(); fmRender(); pushLive();
}
$('fm').addEventListener('click', e => {
  const b = e.target.closest('button[data-k]'); if (!b) return;
  const run = S.fm[+b.dataset.k], i = +b.dataset.i; if (!run || run.answers[i] == null || run.rev[i]) return;
  fmReveal(+b.dataset.k, i, run.revA[i] ? 'p' : 'a');
});
$('fm').addEventListener('change', e => { const t = e.target; if (t.dataset.pk == null) return; S.fm[+t.dataset.pk].pts[+t.dataset.pi] = +t.value || 0; save(); fmRender(); pushLive(); });
$('fmGo').onclick = () => fmStart(0); $('fmGo2').onclick = () => fmStart(1);
$('fmStop').onclick = () => { if (L.fm) { if (L.fm.phase === 'ready') L.fm.phase = 'run'; L.fm.deadline = FEUD.now(); fmEnd(); } };
function fmClear() { if (fmRef) fmRef.off(); S.fm = [null, null]; L.fm = null; L.phase = 'idle'; fmPick(); save(); pushLive(); fmRender(); }   // clearing also deals 5 new questions
$('fmReset').onclick = fmClear;
$('fmHostBtn').onclick = () => { S.fmHostHide = !S.fmHostHide; save(); renderHostCode(); };

/* ---------- commands from the host's phone ---------- */
let cmdRef = null;
function attachCmds() {
  if (cmdRef) cmdRef.off();
  cmdRef = G().child('cmd');
  cmdRef.on('child_added', s => {
    const c = s.val() || {}; s.ref.remove();
    if (!c.at || FEUD.now() - c.at > 30000) return;   // ignore leftovers from earlier
    if (c.type === 'fmStart') fmStart(c.k === 1 ? 1 : 0, { host: true, name: c.name });
    else if (c.type === 'fmGo') fmGo();
    else if (c.type === 'fmStop') { if (L.fm && L.fm.phase === 'run') { L.fm.deadline = FEUD.now(); fmEnd(); } }
    else if (c.type === 'dup') dupBuzz();
    else if (c.type === 'show') fmReveal(c.k, c.i, 'a');
    else if (c.type === 'score') fmReveal(c.k, c.i, 'p');
    else if (c.type === 'clear') fmClear();
    else if (c.type === 'view') view('fm');
  });
}

/* ---------- editor ---------- */
function renderEdit() {
  $('ansSec').value = S.ansSec; $('fmSec').value = S.fmSec;
  $('rounds').innerHTML = S.rounds.map((r, ri) => {
    const rows = [...Array(8)].map((_, i) => { const x = r.a[i] || { t: '', p: '', alts: '' }; return `<div class="ans"><b>${i + 1}</b><input type="text" data-r="${ri}" data-i="${i}" data-f="t" value="${esc(x.t)}" placeholder="Answer" aria-label="Round ${ri + 1} answer ${i + 1}"><input type="number" min="0" data-r="${ri}" data-i="${i}" data-f="p" value="${esc(x.p)}" placeholder="Pts" aria-label="Points"><input type="text" class="alt" data-r="${ri}" data-i="${i}" data-f="alts" value="${esc(x.alts || '')}" placeholder="Also counts: other ways to say it" aria-label="Also counts"></div>`; }).join('');
    return `<div class="rcard"><h3>${ri + 1}.<input type="text" data-r="${ri}" data-f="q" value="${esc(r.q)}" aria-label="Question"><label><input type="checkbox" data-fm="${ri}"${r.fm ? ' checked' : ''}> Fast Money</label><button class="btn" data-del="${ri}">Delete</button></h3>
    <div><div class="ahead"><span></span><span>Answer</span><span>Points %</span><span>Also counts</span></div>${rows}</div>
    <div class="paste"><textarea data-raw="${ri}" placeholder="Paste this question's survey answers here, one per line">${esc(r.raw || '')}</textarea><div class="erow"><button class="btn on" data-tally="${ri}">Tally answers</button></div><small>Tally groups close answers together (typos, plurals, "the movie Elf" = "Elf") and fills in Also counts. Fix anything it got wrong by hand.</small></div></div>`;
  }).join('');
}
$('rounds').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.raw !== undefined) { S.rounds[+t.dataset.raw].raw = t.value; save(); return; }
  if (t.dataset.fm !== undefined) return;
  const r = S.rounds[+t.dataset.r]; if (!r) return;
  if (t.dataset.f === 'q') r.q = t.value;
  else { const i = +t.dataset.i; while (r.a.length <= i) r.a.push({ t: '', p: 0, alts: '' }); r.a[i][t.dataset.f] = t.dataset.f === 'p' ? (+t.value || 0) : t.value; }
  S.sample = false; save();
});
$('rounds').addEventListener('change', e => { const t = e.target; if (t.dataset.fm === undefined) return; S.rounds[+t.dataset.fm].fm = t.checked; S.cur = 0; save(); });
$('rounds').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tally !== undefined) { const r = S.rounds[+b.dataset.tally]; r.a = FEUD.tally(r.raw).map(({ t, p, alts }) => ({ t, p, alts })); S.sample = false; save(); renderEdit(); }
  if (b.dataset.del !== undefined) {
    if (b.dataset.armed) { S.rounds.splice(+b.dataset.del, 1); S.cur = 0; save(); renderEdit(); }
    else { b.dataset.armed = 1; b.textContent = 'Tap again'; setTimeout(() => { b.textContent = 'Delete'; delete b.dataset.armed; }, 3000); }
  }
});
$('ansSec').oninput = e => { S.ansSec = Math.min(60, Math.max(5, +e.target.value || 15)); save(); };
$('fmSec').oninput = e => { S.fmSec = Math.min(120, Math.max(10, +e.target.value || 20)); save(); };
$('addR').onclick = () => { S.rounds.push({ q: 'New question', a: [], raw: '', fm: false }); save(); renderEdit(); };
$('loadSample').onclick = e => { const b = e.currentTarget; if (b.dataset.armed) { S.rounds = structuredClone(FEUD.SAMPLE); S.sample = true; S.cur = 0; save(); renderEdit(); b.textContent = 'Restore sample rounds'; delete b.dataset.armed; } else { b.dataset.armed = 1; b.textContent = 'Tap again: replaces your rounds'; setTimeout(() => { b.textContent = 'Restore sample rounds'; delete b.dataset.armed; }, 3000); } };

/* ---------- wiring ---------- */
$('board').addEventListener('click', e => { const t = e.target.closest('.tile[data-i]'); if (t) { reveal(+t.dataset.i); pushLive(); } });
$('openAll').onclick = () => openBuzzers(null); $('openA').onclick = () => openBuzzers('A'); $('openB').onclick = () => openBuzzers('B');
$('closeBz').onclick = () => closeBuzzers();
$('xBtn').onclick = strike; $('unX').onclick = () => { P.x = Math.max(0, P.x - 1); renderPlay(); pushLive(); };
$('awA').onclick = () => award('sA'); $('awB').onclick = () => award('sB');
$('prev').onclick = () => go(S.cur - 1); $('next').onclick = () => go(S.cur + 1);
$('rsel').onchange = e => go(+e.target.value);
$('mult').onchange = renderPlay;
$('revealAll').onclick = () => { top8(round()).forEach((_, i) => P.shown.add(i)); P.banked = true; renderPlay(); };
$('resetRound').onclick = () => go(S.cur);
$('resetScores').onclick = e => { const b = e.currentTarget; if (b.dataset.armed) { S.sA = S.sB = 0; save(); renderPlay(); pushLive(); b.textContent = 'Reset scores'; delete b.dataset.armed; } else { b.dataset.armed = 1; b.textContent = 'Tap again to reset'; setTimeout(() => { b.textContent = 'Reset scores'; delete b.dataset.armed; }, 3000); } };
['nA', 'nB'].forEach(k => $(k).addEventListener('input', e => { S[k] = e.target.value; save(); renderPlay(); renderRoster(); clearTimeout(pushLive.t); pushLive.t = setTimeout(pushLive, 400); }));
document.addEventListener('keydown', e => {
  if ($('play').hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (k >= '1' && k <= '8') { reveal(+k - 1); pushLive(); }
  else if (k === ' ') { e.preventDefault(); if (L.phase !== 'answer') openBuzzers(null); }
  else if (k === 'x') strike();
  else if (k === 'a') award('sA');
  else if (k === 'b') award('sB');
  else if (k === 'r') $('revealAll').click();
  else if (e.key === 'ArrowRight') go(S.cur + 1);
  else if (e.key === 'ArrowLeft') go(S.cur - 1);
});
$('fsBtn').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} };
function view(v) {
  ['join', 'play', 'fm', 'edit'].forEach(x => $(x).hidden = x !== v);
  [['tabJoin', 'join'], ['tabPlay', 'play'], ['tabFM', 'fm'], ['tabEdit', 'edit']].forEach(([b, x]) => $(b).classList.toggle('on', x === v));
  if (v === 'edit') renderEdit();
  if (v === 'join') renderJoin();
  if (v === 'fm') fmRender();
  if (v === 'play') { if (S.cur >= mainIdx().length) S.cur = 0; renderPlay(); }
}
$('tabJoin').onclick = () => view('join'); $('tabPlay').onclick = () => view('play'); $('tabFM').onclick = () => view('fm'); $('tabEdit').onclick = () => view('edit');
/* head-to-head Fast Money for the Series: series.html opens this page with ?h2h=1#fm */
const qp = new URLSearchParams(location.search);
if (qp.has('h2h')) { S.fmH2H = qp.get('h2h') === '1'; save(); }
$('fmH2H').checked = !!S.fmH2H;
$('fmH2H').onchange = e => { S.fmH2H = e.target.checked; save(); fmRender(); };
attachGame();
view(location.hash === '#fm' ? 'fm' : db ? 'join' : 'play');
}
