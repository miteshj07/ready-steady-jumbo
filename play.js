'use strict';
/* The playground: the learning games of Play Time, on a page of their own (play/).
   This file decides when it is open, counts the minutes and shuts it. The games ask what they need to know through PLAYGROUND (they call it HOST). */

const SWING = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 57 18 10M56 57 46 10M14 11h36" fill="none" stroke="#D92B33" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 13v28M38 13v28" stroke="#2B2350" stroke-width="3.500"/><rect x="19" y="39" width="26" height="8" rx="3.500" fill="#2A73CC"/></svg>';
const P = $('#play');
let games = null;                                       // the open games: tell() says something there, stop() ends them

/* When the playground would shut if it opened now, or 0 while it is shut. Getting ready comes first, the bus ends it, and it is never open before bed. */
function playUntil() {
  const t = Date.now(), at = h => new Date().setHours(h, 0, 0, 0), left = S.playMin * MIN - (played().s || 0) * 1000, leave = leaveAt(), noon = at(12);
  if (!S.play || left < MIN || t < at(4) || t >= at(EVENING)) return 0;
  if (t < noon && (S.play === 'noon' || !finished('m'))) return 0;
  if (leave && t > leave - 4 * MIN && t < Math.max(noon, leave + 60 * MIN)) return 0;   // the bus is close, or everyone is out
  return Math.min(t + left, at(EVENING), leave > t ? leave : Infinity);
}
const played = () => (S.log[day()] || {}).p || {};      // today in the playground: n visits, s seconds, a: one of them before noon, t: when a child was last in it
const going = () => !!R && R.bus === R.leave;           // the bus ends this visit, not the minutes
function keepPlay() {
  if (R.test) return;
  R.kept = Date.now(); (S.log[day()] || (S.log[day()] = {})).p = { ...R.log, s: Math.round(R.log.s) }; save();
}

/* The games load behind what is on the screen now. Resolves with true when they are ready, with false when they could not be fetched. */
function load(page, test) {
  const f = el('iframe'), side = k => getComputedStyle(document.documentElement).getPropertyValue(k).trim() || '0px';
  f.title = 'Games'; f.src = 'play/index.html'; P.className = 'wait'; P.hidden = false;
  return live(new Promise(res => {
    const t = setTimeout(() => res(false), 25000); f.onload = () => res(false);   // ready() comes first when all is well
    window.PLAYGROUND = {
      page, test: !!test, name: S.name, age: clamp(parseInt(S.ask.age) || 3, 2, 5), sound: S.sound, voice: (bestVoice() || {}).name || '',
      over: () => !!R && Date.now() > R.bus - (going() ? MIN : 0),   // finish the round now: the bus is a minute away, or the minutes are used up
      going, close: () => setTimeout(leavePlay),                    // not at once: the tap that asks for it comes from the page that is about to go
      edges: () => [side('--st'), side('--sr'), road.parentNode === P ? '0px' : side('--sb'), side('--sl')],
      ready: g => { clearTimeout(t); games = g; res(true); },
    };
    P.prepend(f);
  }));
}
function shutPlay() {                                   // part of drop(), so nothing else can be opened with the games still running
  if (R && R.k === 'p' && phase === 'play') keepPlay();
  if (games) try { games.stop(); } catch (e) { /* their page is gone already */ }
  games = null; $$('iframe', P).forEach(f => f.remove()); if (road.parentNode === P) I.append(road);
}

/* Only a grown-up opens it. A page that was closed by accident can be opened again for five minutes. */
function askIn() {
  if (Date.now() - (played().t || 0) < 5 * MIN) return enter();
  say('Ask a grown-up to open the playground.'); gate(() => enter());
}
async function enter(test) {
  const t = Date.now(), end = test ? t + 3 * MIN : playUntil(); if (!end) return home();
  drop(); const leave = test ? 0 : leaveAt(), log = played(), ahead = leave > t ? leave : 0;
  R = { k: 'p', test: !!test, t0: t, at: t, kept: t, left: test ? 3 * MIN : S.playMin * MIN - (log.s || 0) * 1000, stop: test ? Infinity : Math.min(new Date().setHours(EVENING, 0, 0, 0), ahead || Infinity),
    leave: ahead, bus: end, all: (end - t) / MIN, told: [], log: { n: (log.n || 0) + 1, s: log.s || 0, a: log.a || (new Date().getHours() < 12 ? 1 : 0), t } };
  phase = 'walk'; stayOn(true); street('day park', '', ''); P.append(road); road.hidden = false; bus();
  const ready = load('home', test); await say(`The playground is open for ${many(Math.round(R.all), 'minute')}. Have fun!`);
  if (!await ready) { await say('The playground did not open. Check the internet, then try again.'); return home(); }
  R.at = Date.now(); phase = 'play'; keepPlay(); P.className = ''; show('play'); playBeat();
}
async function lookIn() {                               // for grown-ups: progress and the choice of games. No minutes, no bus, and nothing is counted
  if ($('iframe', P)) return;
  const note = $('#opening'); note.textContent = 'Opening the games.';
  if (await load('grown')) { P.className = ''; show('play'); } else { shutPlay(); P.hidden = true; note.textContent = 'The games did not open. Check the internet, then try again.'; }
}
function playBeat() {
  if (phase !== 'play' || document.hidden) return;
  const t = Date.now(), dt = t - R.at; R.at = t;
  if (dt > 5 * MIN) return home();                      // it was put away for a while: a grown-up opens it again
  R.left -= Math.min(dt, 5000); R.log.s += Math.min(dt, 5000) / 1000; R.log.t = t;   // only the time the games are on the screen counts
  R.bus = Math.min(t + R.left, R.stop); bus();
  if (t - R.kept > 10000) keepPlay();
  if (t > R.bus + (going() ? 0 : 3 * MIN)) leavePlay();   // the bus does not wait. When the minutes are up there is time to finish, and then the gate shuts
}
async function leavePlay() {
  if (!R) return grown();                               // a grown-up who came from the page for grown-ups
  if (R.k !== 'p' || phase !== 'play') return;
  if (!PLAYGROUND.over()) return home();
  const go = going(); drop(); R = null; phase = ''; stayOn(false); street('day park', '', ''); $('#swinger').innerHTML = ''; outside('');
  await say(go ? "The bus is here. It's time to go!" : 'Time to stop. The playground is closing.'); await byBus(); home();
}
