'use strict';
/* Ready Steady Jumbo: an elephant who gets ready alongside the child, morning and bedtime.
   This file: saving, the voice, the routine and the street. play.js: the playground. grown.js: everything for parents. words.js: what Jumbo says and does. */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const rand = n => Math.floor(Math.random() * n), pick = a => a[rand(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const MIN = 60000, EVENING = 17, STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- saved on this device only ---------- */
const KEY = 'rsjumbo';
const FRESH = () => ({ name: '', setup: false, leave: '08:30', days: [1, 2, 3, 4, 5],
  m: ['wee', 'hands', 'eat', 'teeth', 'dress', 'hair', 'bag', 'shoes', 'coat'], b: ['tidy', 'bath', 'pj', 'teeth', 'wee', 'book'], own: { m: '', b: '' },
  sound: true, silly: true, lastSilly: '', voice: '', log: {}, flowers: [], planted: '', stars: 0, starred: '', run: null, sleepy: false, play: 'ready', playMin: 20, ask: { age: '', still: '', pay: '', note: '' } });
let S = FRESH();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode: works without saving */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } };
const day = (off = 0) => { const d = new Date(Date.now() - 240 * MIN); d.setDate(d.getDate() + off); return d.toLocaleDateString('en-CA'); };   // a day runs from 4 in the morning, so a late bedtime counts for its own day
const finished = k => !!((S.log[day()] || {})[k] || {}).e;
const mornings = () => Object.keys(S.log).filter(d => S.log[d].m || S.log[d].b).sort();   // the days with a morning or a bedtime: a day with only games is not part of the two weeks
const hi = () => S.name ? ', ' + S.name : '';
const winter = () => [9, 10, 11, 0, 1, 2].includes(new Date().getMonth());

/* ---------- leaving a screen cancels everything it was waiting for ---------- */
let turn = 0;
const live = p => { const t = turn; return new Promise(res => p.then(v => { if (t === turn) res(v); })); };
const wait = ms => live(new Promise(r => setTimeout(r, ms)));

/* ---------- the voice: British if the device has one, one sentence at a time ---------- */
const synth = window.speechSynthesis;
const ODD = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
const NICE = ['serena', 'stephanie', 'kate', 'sonia', 'libby', 'maisie', 'martha', 'google uk english female', 'hazel', 'arthur', 'daniel', 'fiona', 'moira', 'karen', 'samantha'];
const voiceList = () => {   // voices made on the device come first: with those, nothing that is spoken leaves it
  const all = (synth ? synth.getVoices() : []).filter(v => /^en[-_]/i.test(v.lang) && !ODD.test(v.name)), local = all.filter(v => v.localService);
  return local.length ? local : all;
};
function bestVoice() {
  const score = v => { const n = v.name.toLowerCase(), i = NICE.findIndex(k => n.includes(k)); return (/GB/.test(v.lang) ? 50 : 0) + (/enhanced|premium|natural/.test(n) ? 30 : 0) + (i < 0 ? 0 : 20 - i); };
  const list = voiceList(); return list.find(v => v.name === S.voice) || list.slice().sort((a, b) => score(b) - score(a))[0] || null;
}
if (synth) synth.getVoices();   // some browsers only load the list after the first ask
let speaking = null, bubbleOff = 0, spoke = false;
const mouth = on => $$('#jb, #outJumbo, #swinger').forEach(n => n.classList.toggle('talk', on));
function say(text) {            // resolves when the words are finished
  if (!text) return wait(0);
  clearTimeout(bubbleOff);
  if ($('#street').hidden) { $('#bubble').textContent = text; $('#bubble').classList.add('on'); } else { $('#hello').textContent = text; $('#sub').textContent = ''; }
  return live(new Promise(res => {
    const quiet = 900 + text.length * 50, bed = R && R.k === 'b';   // with no voice: time to read the words instead
    const u = synth && S.sound && !document.hidden ? new SpeechSynthesisUtterance(text) : {}, v = bestVoice();
    let over = false, began = 0;
    const end = () => { if (over) return; over = true; clearTimeout(t); if (speaking === u) { speaking = null; mouth(false); bubbleOff = setTimeout(() => $('#bubble').classList.remove('on'), 1300); } res(); };
    let t = setTimeout(end, u.text ? 2500 + text.length * 130 : quiet);   // some browsers never say when they have finished
    const busy = synth && (synth.speaking || synth.pending); if (busy) synth.cancel();
    speaking = u; mouth(true);
    if (!u.text) return;
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
    u.rate = bed ? .8 : .88; u.pitch = 1.1; u.volume = bed ? .75 : 1; u.onstart = () => { spoke = true; };
    u.onend = u.onerror = () => { if (speaking === u && Date.now() - began < 120) { clearTimeout(t); t = setTimeout(end, quiet); } else end(); };   // a voice that finishes at once did not speak
    const go = () => { if (speaking !== u) return end(); began = Date.now(); synth.speak(u); };
    if (busy) setTimeout(go, 70); else go();   // Safari drops a sentence spoken straight after a cancel
  }));
}

/* ---------- sounds, made on the spot ---------- */
let AC = null;
try { navigator.audioSession.type = 'playback'; } catch (e) { /* only Safari has this: lets Jumbo be heard with the mute switch on */ }
function note(f, t = 0, d = .25, vol = .2, type = 'triangle') {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!S.sound || !Ctx) return;
  AC = AC || new Ctx(); if (AC.state !== 'running') AC.resume();
  const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + t; vol *= R && R.k === 'b' ? .4 : 1;
  o.type = type; o.frequency.setValueAtTime(f, s);
  g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(vol, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d);
  o.connect(g); g.connect(AC.destination); o.start(s); o.stop(s + d + .05);
}
const sfx = {
  tap: () => note(660, 0, .08, .1), no: () => note(262, 0, .2, .14, 'sine'),
  good: () => [523, 659, 784].forEach((f, k) => note(f, k * .09, .32)),
  ready: () => [784, 1047].forEach((f, k) => note(f, k * .2, .9, .24)),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, k) => note(f, k * .12, .45)),
  pop: () => { note(392, 0, .12); note(587, .08, .2); }, bell: () => [0, .22].forEach(t => note(1568, t, .5, .2, 'sine')),
};
/* iPhone and iPad only let sound and speech start from a finished tap, so wake both on the first taps. */
let wakes = 0;
function wake() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!S.sound) return;
  if (Ctx) { AC = AC || new Ctx(); if (AC.state !== 'running') AC.resume(); }
  if (synth && navigator.maxTouchPoints && wakes++ < 3 && !synth.speaking && !synth.pending) synth.speak(new SpeechSynthesisUtterance(''));
}
for (const k of ['pointerup', 'touchend', 'click']) document.addEventListener(k, wake, true);

/* ---------- the screen stays on during a routine ---------- */
let lock = null;
async function stayOn(on) {
  try {
    if (on && !lock) { S.sleepy = true; lock = await navigator.wakeLock.request('screen'); S.sleepy = false; lock.onrelease = () => { lock = null; }; }   // sleepy: this device cannot do it, and the page for grown-ups says what to do
    else if (!on && lock) await lock.release();
  } catch (e) { /* not there, or not allowed: the device's own settings decide */ }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && R) stayOn(true); });

/* ---------- little celebrations ---------- */
const PAPER = ['#D92B33', '#FFC42E', '#2FA59B', '#6C7FD8', '#FF8FB1'];
function party() {
  if (STILL) return;
  for (let k = 0; k < 30; k++) { const c = el('i'); c.style.cssText = `left:${rand(100)}%;background:${pick(PAPER)};animation-delay:${rand(600)}ms`; $('#fx').append(c); setTimeout(() => c.remove(), 3000); }
}
function burst(node) {
  if (STILL) return;
  const r = node.getBoundingClientRect(), far = r.width;
  for (let k = 0; k < 10; k++) { const c = el('b'), a = Math.PI * k / 5; c.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${PAPER[k % 5]};--dx:${Math.cos(a) * far}px;--dy:${Math.sin(a) * far}px`; $('#fx').append(c); setTimeout(() => c.remove(), 700); }
}

/* ---------- Jumbo's house ---------- */
const I = $('#inside'), cam = $('#cam'), tick = $('#tick'), road = $('#road');
const picture = body => `<svg viewBox="0 0 720 500" aria-hidden="true">${body}</svg>`;
$('#defs').innerHTML = DEFS + HOUSE_DEFS + STREET_DEFS;
cam.innerHTML = ROOMS.map(r => `<div class="rm back" style="--x:${r.x};--wall:${r.wall};--ground:${r.ground}">${picture(r.back)}</div>`).join('') + `<div id="jb"><div class="bob">${JUMBO}</div></div>` + ROOMS.map(r => `<div class="rm front" style="--x:${r.x}">${picture(r.front)}</div>`).join('');
road.innerHTML = BUS + STOP + '<b></b>';
const J = $('#jb');
let camX = 0, at = { x: 0, y: 0 };
/* The picture is as large as the free part of the screen allows: Jumbo, his feet on the floor, and what he is using. */
function aim() {
  const v = $('#view').getBoundingClientRect(); if (!v.height) return;
  const u = Math.min(v.height / 430, v.width / 400);
  cam.style.setProperty('--u', u + 'px');
  cam.style.transform = `translate(${clamp(v.left + v.width / 2 - camX * u, Math.min(0, v.right - 2880 * u), 0)}px, ${v.bottom - 484 * u}px)`;
}
addEventListener('resize', () => { I.style.setProperty('--walk', '0ms'); aim(); starlight(); });
function goTo(room, x, y, look, jump) {                  // Jumbo walks there and the picture follows; returns how long it takes
  const X = ROOMS[room].x + x, far = Math.hypot(X - at.x, y - at.y), ms = jump || STILL || far < 8 ? 0 : clamp(far / .5, 700, 2600);
  at = { x: X, y }; camX = ROOMS[room].x + look;
  I.style.setProperty('--walk', ms + 'ms'); J.style.setProperty('--jx', X - 150); J.style.setProperty('--jy', 138 + y); J.classList.toggle('walk', ms > 0); aim();
  return ms;
}
let poses = [];
function pose(p) { J.classList.remove(...poses); poses = p.split(' ').filter(Boolean); J.classList.add(...poses); }
/* What is on show is a set of words. change() reads one line of words.js: 'x' puts on, '-x' takes away, '=a b' changes his clothes into a and b. */
function change(on, what) {
  if (what[0] === '=') { for (const c of ['pjtop', 'pjlegs', 'pants', 'trousers', 'jumper']) on.delete(c); what = what.slice(1); }
  for (const w of what.split(' ')) if (w) w[0] === '-' ? on.delete(w.slice(1)) : on.add(w);
  return on;
}
function world() {                                      // how the house and Jumbo look after the steps done so far
  const has = id => R.list.includes(id), m = R.k === 'm', on = new Set(['duvet', 'toybox', 'milk', 'cereal', 'hookcoat', 'hookbag', 'shoesoff']);
  change(on, m && has('dress') ? '=pjtop pjlegs' : '=trousers jumper'); on.add(m && has('hair') ? 'messy' : 'neat');
  change(on, !m && has('tidy') ? 'toy1 toy2 toy3' : 'toysin');
  for (const id of R.list.slice(0, R.i)) { const s = STEPS[id]; change(on, 'after' in s ? s.after : s.looks[s.looks.length - 1][0]); }
  return on;
}
function look(l) {                                      // l: [what changes, his pose]
  const on = change(world(), l[0]); if (!winter()) on.delete('hat');
  wear(cam, [...on].join(' ')); pose(l[1]);
}

/* ---------- the routine ----------
   R is the one being done, saved after every change, so a closed or reloaded app carries on where it was.
   phase: walk (Jumbo moves or talks, the tick waits), do (he does the step, the ring fills), ready (he has finished; the tick is green), end. */
let R = null, phase = '', part = -1, dozing = 0, fix = null;
const now = () => STEPS[R.list[R.i]];
const nameOf = (id, k) => id === 'own' && S.own[k] || STEPS[id].name;
const secsOf = s => R.test ? (s.says ? 16 : 6) : s.secs;
const rest = on => I.classList.toggle('rest', on);
function doze(ms) { clearTimeout(dozing); if (R && R.k === 'b' && phase !== 'end') dozing = setTimeout(() => rest(true), ms); }   // at bedtime the screen goes dark while nobody needs it

function leaveAt() {                                    // when the bus comes today, or 0 on a day without one
  const d = new Date(), t = /^(\d\d):(\d\d)$/.exec(S.leave);
  if (!t || !S.days.includes(d.getDay())) return 0;
  d.setHours(+t[1], +t[2], 0, 0); return d.getTime();
}
function record(end) {                                  // one line a day for each routine. This is the result of the test, and it stays on the device
  if (R.test) return;
  const d = S.log[day()] || (S.log[day()] = {});
  d[R.k] = { s: R.t0, n: R.i, of: R.list.length, k: R.skip, g: R.g };
  if (end) { d[R.k].e = Date.now(); if (R.bus) d[R.k].b = Math.round((R.bus - Date.now()) / MIN); }
}
function open() {
  I.className = R.k; I.classList.toggle('withbus', !!R.bus); road.hidden = !R.bus; delete I.dataset.part;
  show('inside'); stayOn(true); draw(); light(); bus();
}
async function begin(k, test) {
  drop(); const list = S[k].filter(id => STEPS[id]), t0 = Date.now(), leave = test ? t0 + 4 * MIN : leaveAt();
  const funny = k === 'm' && S.silly ? list.filter(id => STEPS[id].silly && id !== S.lastSilly && (id !== 'coat' || winter())) : [];
  R = { k, test: !!test, list, i: 0, t0, at: 0, next: 0, n: 0, g: 0, skip: 0, told: [], silly: funny.length ? pick(funny) : '', bus: k === 'm' && leave > t0 + 2 * MIN && leave < t0 + 180 * MIN ? leave : 0 };
  if (!test) S.run = R;                                 // a practice run is not kept
  if (R.silly) S.lastSilly = R.silly;
  record(); save(); phase = 'walk'; open();
  if (k === 'm') { goTo(0, 150, 10, 200, true); look(['', 'asleep']); await wait(1300); pose('up arms-up'); sfx.good(); await say(`Good morning${hi()}! Let's get ready together.`); }
  else { goTo(0, 470, 0, 440, true); look(['', '']); await wait(500); await say(`Hello${hi()}. Let's get ready for bed.`); }
  step();
}
function carryOn() {
  drop(); R = S.run; phase = 'walk'; open(); const s = now(); goTo(s.room, s.x, s.y, s.cam, true);
  if (!R.at) return step();
  phase = 'do'; part = -1; beat(); if (phase === 'do' && !s.says) say(s.go || nameOf('own', R.k)); doze(5000);
}
function draw() {
  $('#line').innerHTML = R.list.map((id, k) => `<i class="${k < R.i ? 'done' : k === R.i ? 'now' : ''}">${PICS[id]}</i>`).join('');
  $('#line').setAttribute('aria-label', `Step ${R.i + 1} of ${R.list.length}`);
  $('#name').textContent = nameOf(R.list[R.i], R.k);
  $('#next').innerHTML = `Next<i>${R.i + 1 < R.list.length ? PICS[R.list[R.i + 1]] : R.k === 'm' ? flowerPic('sunflower') : MOON}</i>`;
  tick.className = ''; tick.style.setProperty('--p', 0); tick.setAttribute('aria-label', 'Done. Wait for Jumbo');
}
function light() {                                      // the morning gets lighter with every step, the evening darker
  const p = R.i / Math.max(1, R.list.length - 1), m = R.k === 'm';
  I.dataset.sky = m ? ['dawn', 'early', 'day'][Math.min(2, Math.floor(p * 3))] : p < .5 ? 'dusk' : 'night';
  I.style.setProperty('--dark', (m ? .28 * (1 - p) : .3 + .35 * p).toFixed(2));
}
async function step() {
  const s = now(), id = R.list[R.i]; phase = 'walk'; part = 0; clearTimeout(dozing); rest(false); draw(); light();
  look(['', '']); await wait(goTo(s.room, s.x, s.y, s.cam)); J.classList.remove('walk');
  if (R.silly === id) await wrong(s);
  look(s.looks[0]); if (s.says) I.dataset.part = 0;
  await say(s.go || nameOf(id, R.k) + '.');
  R.at = Date.now(); R.next = R.at + s.mins * MIN; R.n = 0; save(); phase = 'do';
  if (s.says) say(s.says[0]);
  doze(2500);
}
async function wrong(s) {                                // Jumbo gets it wrong, and the child puts it right with a tap (or he does it himself after a while)
  look(s.silly); sfx.no(); await say(s.silly[2]);
  say('Can you help me? Tap me!');
  await live(new Promise(r => { fix = r; setTimeout(r, 9000); })); fix = null;
  sfx.pop(); look(s.looks[0]); R.silly = ''; await say("That's better! Thank you.");
}
function beat() {
  if (!R || phase === 'end') return;
  if (R.k === 'p') return playBeat();
  bus();
  if (phase === 'do') {
    const s = now(), p = (Date.now() - R.at) / 1000 / secsOf(s), n = s.looks.length - 1, k = Math.floor(p * n);
    tick.style.setProperty('--p', clamp(p * 100, 0, 100));
    if (p >= 1) return speaking ? undefined : ready();   // he finishes his sentence first
    if (k !== part) { part = k; look(s.looks[k]); if (s.says) { I.dataset.part = k; say(s.says[k]); } }
  }
  if (phase !== 'walk' && Date.now() > R.next && R.n < 4 && !speaking) {   // nobody has tapped for a while: ask kindly, four times at most
    say(now().ask[R.n % 2]); R.n++; R.g++; R.next = Date.now() + 2.5 * MIN; record(); save();
  }
}
setInterval(beat, 400);
async function ready() {
  const s = now(), end = s.looks[s.looks.length - 1]; phase = 'ready'; delete I.dataset.part; look(end); rest(false); doze(8000);
  tick.style.setProperty('--p', 100); tick.className = 'ready'; tick.setAttribute('aria-label', 'Done'); R.next = Math.max(R.next, Date.now() + MIN); save();
  sfx.ready(); await say(s.ta); if (phase === 'ready') pose(end[1].replace(/\b(arms-)?up\b/g, ''));
}
async function done(skipped) {
  phase = 'walk'; tick.className = ''; clearTimeout(dozing); rest(false); if (skipped) R.skip++;
  R.i++; R.at = 0; const last = R.i >= R.list.length; if (last) { phase = 'end'; if (!R.test) S.run = null; } record(last); save();
  $('#line').children[R.i - 1].className = 'done'; sfx.good(); if (R.k === 'm') burst(tick);
  await say(skipped ? 'All right.' : pick(R.k === 'm' ? PRAISE : HUSH));
  last ? R.k === 'm' ? offOut() : goodNight() : step();
}
const GOING = [[10, 'Ten minutes until we go.'], [5, 'Five minutes until we go. Nearly time!'], [0, "The bus is here. It's time to go!"]], CLOSING = [[5, 'Five more minutes to play.'], [1, 'One more minute. Nearly time to stop!']];
function bus() {
  if (!R || !R.bus) return;
  const play = R.k === 'p', left = (R.bus - Date.now()) / MIN, all = R.all || (R.bus - R.t0) / MIN, p = clamp(1 - left / all, 0, 1);
  road.style.setProperty('--p', p.toFixed(4)); road.classList.toggle('past', p > .5); $('b', road).textContent = left > 0 ? Math.ceil(left) + ' min' : play && !going() ? 'Time to stop' : 'Time to go';
  for (const [m, w] of play ? CLOSING : GOING)
    if (left <= m && left > m - 2 && all > m + 1 && !R.told.includes(m) && !speaking && phase !== 'walk' && (play ? games.tell(w) : say(w))) { R.told.push(m); save(); }   // in the playground the games say it, between two sentences of their own
}
async function goodNight() {                            // Jumbo goes to bed first. The story belongs to the grown-up, with no screen
  I.classList.add('ended'); $('#name').textContent = 'Story time';
  const ms = goTo(0, 150, 10, 200); look(['', '']); await wait(ms); J.classList.remove('walk');
  if (!R.test && S.starred !== day()) { S.starred = day(); S.stars++; save(); }
  await say(`Good night${hi()}. Now it's story time with your grown-up.`);
  pose('asleep'); I.classList.add('lampoff'); await wait(1600); I.classList.add('black'); await wait(5500); stayOn(false);
}
I.addEventListener('pointerdown', () => { if (R && R.k === 'b' && phase !== 'end') { rest(false); doze(7000); } });
I.addEventListener('click', () => { if (I.classList.contains('black')) home(); });
$('#view').addEventListener('click', () => { if (fix) return fix(); if (phase === 'end') return; J.classList.remove('boop'); void J.offsetWidth; J.classList.add('boop'); sfx.tap(); });
$('#again').addEventListener('click', () => { if (phase === 'do' || phase === 'ready') { const s = now(); say(phase === 'ready' ? s.ta : s.says ? s.says[Math.max(0, part)] : s.go || nameOf('own', R.k)); } });
$('#out').addEventListener('click', () => { sfx.tap(); home(); });
/* The tick works when Jumbo has finished. A grown-up can hold it down to move on sooner. */
let held = 0;
const letGo = () => { clearTimeout(held); tick.classList.remove('hold'); };
tick.addEventListener('pointerdown', () => { if (phase !== 'do') return; tick.classList.add('hold'); held = setTimeout(() => { letGo(); if (phase === 'do') done(true); }, 1500); });
for (const k of ['pointerup', 'pointerleave', 'pointercancel']) tick.addEventListener(k, letGo);
tick.addEventListener('click', () => { if (phase === 'ready') done(); else if (phase === 'do') { sfx.no(); if (!speaking) say(pick(EARLY)); } });
addEventListener('contextmenu', e => { if ($('#grown').hidden) e.preventDefault(); });

/* ---------- the street ---------- */
const MOON = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M36 6a27 27 0 1 0 22 38A24 24 0 0 1 36 6z" fill="#5568C4"/><path d="m47 12 3 7 7 .600-5 5 1.500 7-6.500-3.600-6.500 3.600 1.500-7-5-5 7-.600z" fill="#F0A63C"/></svg>';
const SUN = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#E58A00" stroke-width="6" stroke-linecap="round"><path d="M32 5v6M32 53v6M5 32h6M53 32h6M13 13l4 4M47 47l4 4M13 51l4-4M47 17l4-4"/></g><circle cx="32" cy="32" r="15" fill="#E58A00"/></svg>';
$('#scenebox').innerHTML = STREET;
const inStreet = (x, y, w) => JUMBO.replace('<svg class="jb"', `<svg class="jb" x="${x}" y="${y}" width="${w}" height="${w * 326 / 300}"`);
$('#stars').innerHTML = STARS.map(([x, y, r]) => `<path transform="translate(${x} ${y}) scale(${r / 12})" d="M0-12 3.500-4 12-3 5.500 3 7.500 12 0 7.500-7.500 12-5.500 3-12-3-3.500-4z" fill="#FFE9A8"/>`).join('');
$('#outBus').innerHTML = BUS.replace('<svg class="bus"', '<svg class="bus" x="86" y="446" width="246" height="171"');
const show = id => { for (const m of $$('main')) m.hidden = m.id !== id; };
function drop() {                                       // stop whatever was going on
  shutPlay(); turn++; speaking = null; fix = null; clearTimeout(dozing); clearTimeout(bubbleOff); if (synth) synth.cancel(); mouth(false); letGo(); $('#bubble').classList.remove('on'); $('#seeds').hidden = true; J.classList.remove('walk');
}
function garden(fresh) {
  const all = S.flowers.concat(fresh || []).slice(-PLOTS.length);
  $('#garden').innerHTML = all.map((f, k) => [PLOTS[k], f, k]).sort((a, b) => a[0][1] - b[0][1]).map(([[x, y], f, k]) => `<g transform="translate(${x} ${y})"><g${fresh && k === all.length - 1 ? ' class="sprout"' : ''}>${FLOWERS[f]}</g></g>`).join('');
}
function street(sky, hello, sub, button, pic, fn) {
  show('street'); $('#street').className = sky; $('#hello').textContent = hello; $('#sub').textContent = sub;
  const up = $('#upJumbo'), asleep = sky === 'dawn'; up.innerHTML = asleep || sky === 'dusk' ? inStreet(122, asleep ? 196 : 184, 156) : '';
  if (up.innerHTML) { wear(up, asleep ? 'pjtop pjlegs messy' : 'trousers jumper neat'); up.setAttribute('class', asleep ? 'asleep' : 'arms-up'); }
  const swing = $('#swinger'); swing.innerHTML = sky.includes('park') ? inStreet(76, 300, 146) : ''; if (swing.innerHTML) { wear(swing, 'trousers jumper neat'); swing.setAttribute('class', 'sit arms-up'); }
  garden(); $('#outJumbo').innerHTML = ''; $('#outBus').style.display = 'none';
  $('#go').hidden = !button; $('#goText').textContent = button || ''; $('#goPic').innerHTML = pic || ''; $('#go').onclick = fn || null; starlight();
}
/* One star for each bedtime, wherever the sky is free: not on the words, the button or the moon, and never off the screen. */
function starlight() {
  const all = $$('#stars path'), n = /dusk|night/.test($('#street').className) ? S.stars : 0; for (const p of all) p.style.display = n ? '' : 'none';
  if (!n) return;
  const box = x => x.getBoundingClientRect(), words = x => { const r = document.createRange(); r.selectNodeContents(x); return r; };
  const taken = [words($('#hello')), words($('#sub')), $('#grownBtn'), $('#street .moon')].map(box);
  const free = all.filter(p => { const b = box(p); return b.top > 3 && b.left > 3 && b.right < innerWidth - 3 && !taken.some(t => b.right > t.left - 6 && b.left < t.right + 6 && b.bottom > t.top - 6 && b.top < t.bottom + 6); });
  for (const p of all) p.style.display = 'none'; for (const p of free.slice(0, n)) p.style.display = '';
}
document.fonts.ready.then(starlight);
function home() {
  drop(); R = null; phase = ''; stayOn(false);
  const h = new Date().getHours();
  if (S.run && (Date.now() - S.run.t0 > 180 * MIN || S.run.i >= S.run.list.length)) { S.run = null; save(); }
  if (S.run) return street(S.run.k === 'm' ? 'dawn' : 'dusk', 'Shall we carry on?', 'Jumbo is waiting for you.', 'Carry on', PICS[S.run.list[S.run.i]], carryOn);
  if (h >= 4 && h < 12 && !finished('m')) return street('dawn', `Good morning${hi()}!`, 'Jumbo is still asleep.', 'Wake Jumbo up', SUN, () => begin('m'));
  if (h >= EVENING && !finished('b')) return street('dusk', `Good evening${hi()}!`, "It's nearly time for bed.", 'Get ready for bed', MOON, () => begin('b'));
  if (h >= EVENING || h < 4) return street('night', `Good night${hi()}.`, 'Jumbo is fast asleep.');
  if (finished('m') && S.planted !== day()) { street('day', '', ''); return void seeds().then(home); }   // the app was closed before the flower was planted
  if (playUntil()) return street('day park', 'Jumbo is at the playground.', 'Ask a grown-up to open it.', 'Playground', SWING, askIn);
  street('day', 'Jumbo has gone out.', mornings().length ? 'See you later!' : 'Come back at bedtime. Grown-ups can try it now: tap the button above.');
}
/* One flower for each morning. Nothing is ever taken away for a morning that was missed. */
async function seeds(test) {
  if (!test && S.planted === day()) return;
  const three = Object.keys(FLOWERS).filter(f => f !== S.flowers[S.flowers.length - 1]).sort(() => Math.random() - .5).slice(0, 3);
  $('#seeds').innerHTML = three.map(f => `<button data-f="${f}" aria-label="${f}">${flowerPic(f)}</button>`).join(''); $('#seeds').hidden = false;
  say('Choose a flower for the garden.');
  const f = await live(new Promise(r => $$('#seeds button').forEach(b => b.addEventListener('click', () => r(b.dataset.f)))));
  $('#seeds').hidden = true; sfx.pop(); garden([f]);
  if (!test) { S.flowers.push(f); S.planted = day(); save(); }
  await say(`A ${f}! Lovely.`);
}
function outside(cls) {                                 // Jumbo on the pavement, dressed to go
  const out = $('#outJumbo'); out.innerHTML = inStreet(110, 330, 190); out.setAttribute('class', cls);
  wear(out, 'trousers jumper neat shoes ' + (S.m.includes('bag') ? 'bag ' : '') + (S.m.includes('coat') ? 'coat ' + (winter() ? 'hat' : '') : '')); return out;
}
async function byBus() {                                // his bus comes, and he rides away on it
  const b = $('#outBus');
  b.setAttribute('class', ''); b.style.cssText = 'transition:none;transform:translateX(-900px)'; b.getBoundingClientRect(); b.style.cssText = 'transform:none'; await wait(STILL ? 300 : 2600);
  sfx.bell(); $('#outJumbo').innerHTML = ''; b.setAttribute('class', 'aboard'); await wait(1100); b.setAttribute('class', 'aboard away'); b.style.transform = 'translateX(1300px)'; await wait(2500);
}
async function offOut() {                               // ready: a flower for the garden, then the playground if there is time for it, or his bus
  const { test, bus } = R, left = bus ? Math.floor((bus - Date.now()) / MIN) : 0;
  R = null; stayOn(false); street('day', '', ''); const out = outside('up arms-up');
  sfx.win(); party(); await say(`Hooray! You're ready${hi()}!` + (left > 1 && !test ? ` And there are ${left} minutes left.` : ''));
  out.setAttribute('class', ''); await seeds(test);
  if (!test && playUntil()) { await say("Thank you! I'm off to the playground."); return home(); }
  await say('Thank you! See you later.'); await byBus(); home();
}

function clock() { const d = new Date(), m = d.getMinutes(); $('.hh').style.transform = `rotate(${d.getHours() * 30 + m / 2}deg)`; $('.mm').style.transform = `rotate(${m * 6}deg)`; }
clock(); setInterval(() => { clock(); if (!R && !$('#street').hidden && !speaking && $('#seeds').hidden && !$('#outJumbo').firstChild) home(); }, 30000);   // the street follows the time of day
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});   // ask the browser not to clear what is saved
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const had = navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !R && !$('#street').hidden && !speaking) location.reload(); });   // a new release has arrived: show it now, but never in the middle of something
}
