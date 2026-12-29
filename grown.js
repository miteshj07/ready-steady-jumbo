'use strict';
/* Everything for grown-ups: the question at the door, setting up, the two-week record, and the results they can choose to send. */

/* ---------- the door: the answer to a times table has to be typed, so a seven-year-old does not get in by tapping ---------- */
function gate(then) {
  let right = 0, typed = '';
  const ask = () => { const a = 6 + rand(4), b = 6 + rand(4); right = a * b; typed = ''; $('#gateQ').textContent = `What is ${a} × ${b}?`; $('#gateA').textContent = ''; };
  const shut = () => { $('#gate').hidden = true; removeEventListener('keydown', onKey); };
  const press = n => {
    typed += n; $('#gateA').textContent = typed; if (typed.length < 2) return;
    if (+typed === right) { shut(); return then(); }
    const d = $('.dialog'); d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); setTimeout(ask, 350);
  };
  const onKey = e => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Escape') shut(); };
  $('#pad').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button>${n}</button>`).join('');
  $$('#pad button').forEach(b => b.addEventListener('click', () => press(b.textContent)));
  $('#gateNo').onclick = shut; addEventListener('keydown', onKey); ask(); $('#gate').hidden = false; $('#pad button').focus({ preventScroll: true });
}
$('#grownBtn').addEventListener('click', () => gate(() => grown()));

/* ---------- the two weeks ---------- */
const shortDay = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' });
const plus = (d, n) => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-CA'); };
const middle = a => a.length ? a.slice().sort((x, y) => x - y)[a.length >> 1] : null;
function results() {
  const first = mornings()[0] || day(), days = Array.from({ length: 14 }, (_, k) => plus(first, k));
  const of = (k, w) => days.slice(w * 7, w * 7 + 7).map(d => (S.log[d] || {})[k]).filter(l => l && l.e), all = of('m', 0).concat(of('m', 1)), timed = all.filter(l => l.b != null);
  const each = ls => ls.length ? Math.round(ls.reduce((n, l) => n + l.g, 0) / ls.length * 10) / 10 : null;
  return { first, days, on: Math.max(1, Math.round((new Date(day() + 'T12:00') - new Date(first + 'T12:00')) / 86400000) + 1), m: [of('m', 0).length, of('m', 1).length], b: [of('b', 0).length, of('b', 1).length],
    mins: middle(all.map(l => Math.round((l.e - l.s) / MIN))), asks: [each(of('m', 0)), each(of('m', 1))], early: timed.filter(l => l.b >= 0).length, timed: timed.length };
}
const many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
/* What a parent sends if they choose to: counts and their own answers. Never the child's name. */
function report() {
  const r = results(), q = S.ask, out = ['Ready Steady Jumbo: our results'], visits = r.days.map(d => (S.log[d] || {}).p).filter(Boolean);
  if (q.age) out.push(`Child's age: ${q.age}`);
  out.push(`Started on ${new Date(r.first + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}, now on day ${r.on}`);
  [0, 1].forEach(w => { if (r.on > w * 7) out.push(`Week ${w + 1}: ${many(r.m[w], 'morning')} and ${many(r.b[w], 'bedtime')} finished`); });
  if (r.mins != null) out.push(`A usual morning: ${many(r.mins, 'minute')}`);
  if (r.timed) out.push(`Ready before leaving time: ${r.early} of ${many(r.timed, 'morning')}`);
  r.asks.forEach((n, w) => { if (n != null) out.push(`Reminders in a morning, week ${w + 1}: ${n}`); });
  if (visits.length) out.push(`Playground: opened on ${many(visits.length, 'day')} (${visits.filter(p => p.a).length} before noon), about ${many(Math.max(1, Math.round(visits.reduce((n, p) => n + p.s, 0) / visits.length / 60)), 'minute')} a day`);
  if (q.still) out.push(`Does your child still ask for Jumbo? ${q.still}`);
  if (q.pay) out.push(`Would you pay £29.99 a year? ${q.pay}`);
  if (q.note.trim()) out.push(`What to change: ${q.note.trim()}`);
  return out.join('\n');
}
function weeks() {
  const r = results(), cell = (d, k) => { const l = (S.log[d] || {})[k], c = l ? l.e ? 'full' : 'part' : ''; return `<i class="${c} ${k}${d === day() ? ' today' : d > day() ? ' later' : ''}" title="${l ? l.e ? 'Finished' : 'Started' : ''}">${l && l.e ? k === 'm' ? SUN.replace(/#E58A00/g, '#fff') : MOON.replace('#5568C4', '#FFE9A8') : ''}</i>`; };
  return `<div class="weeks">${[0, 1].map(w => { const d = r.days.slice(w * 7, w * 7 + 7); return `<b></b>${d.map(x => `<span>${shortDay(x)}</span>`).join('')}<b>Morning</b>${d.map(x => cell(x, 'm')).join('')}<b>Bedtime</b>${d.map(x => cell(x, 'b')).join('')}`; }).join('')}</div>`;
}

/* ---------- the page ---------- */
const ARROW = up => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${up ? 'M12 20V5M5 12l7-7 7 7' : 'M12 4v15M5 12l7 7 7-7'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
/* The steps of one routine: arrows change the order, the cross takes a step out. ponytail: no dragging, add it if parents ask. */
function stepList(box, k) {
  const list = S[k], put = (focus) => { save(); stepList(box, k); const b = focus && $(focus, box); if (b) b.focus(); };
  box.innerHTML = '<ol class="steps"></ol><p class="small">Add a step</p><div class="chips add"></div>';
  list.forEach((id, n) => {
    const li = el('li', '', `${PICS[id]}${id === 'own' ? '<input type="text" maxlength="40" placeholder="Feed the cat" aria-label="Your own step">' : `<span>${STEPS[id].name}</span>`}<button data-b="up${id}" aria-label="Earlier: ${STEPS[id].name}">${ARROW(true)}</button><button data-b="dn${id}" aria-label="Later: ${STEPS[id].name}">${ARROW()}</button><button aria-label="Take out: ${STEPS[id].name}">${CROSS}</button>`);
    const [up, down, off] = $$('button', li), swap = (to, f) => { list.splice(n, 1); list.splice(to, 0, id); put(`[data-b=${f}${id}]`); };
    up.disabled = !n; down.disabled = n === list.length - 1; off.disabled = list.length < 2;
    up.addEventListener('click', () => swap(n - 1, 'up')); down.addEventListener('click', () => swap(n + 1, 'dn')); off.addEventListener('click', () => { list.splice(n, 1); put(); });
    const own = $('input', li); if (own) { own.value = S.own[k]; own.addEventListener('input', () => { S.own[k] = own.value.trim(); save(); }); }
    $('ol', box).append(li);
  });
  for (const id of OFFER[k].filter(x => !list.includes(x))) {
    const b = el('button', '', `${PICS[id]}<span>${id === 'own' ? 'Your own step' : STEPS[id].name}</span>`);
    b.addEventListener('click', () => {                  // it goes in at its usual place in the day
      const usual = OFFER[k], after = list.reduce((p, x, n) => usual.indexOf(x) < usual.indexOf(id) ? n + 1 : p, 0);
      list.splice(after, 0, id); put(id === 'own' ? 'input' : `[data-b=up${id}]`);
    });
    $('.add', box).append(b);
  }
  $('.small', box).hidden = !$('.add', box).children.length;
}
function chips(box, opts, get, set) {                   // opts: [[words, value], ...]
  box.innerHTML = '';
  for (const [t, v] of opts) { const b = el('button'); b.textContent = t; b.setAttribute('aria-pressed', get(v)); b.addEventListener('click', () => { set(v); save(); $$('button', box).forEach((x, n) => x.setAttribute('aria-pressed', get(opts[n][1]))); }); box.append(b); }
}
function grown(first) {
  drop(); R = null; S.setup = !first;
  const app = navigator.standalone || matchMedia('(display-mode: standalone)').matches, G = $('#grown');
  const homeScreen = app ? '' : `<section><h2>Put Jumbo on the Home Screen</h2>
    <p>${first ? 'Do this before you fill in the rest, because the Home Screen app keeps its own settings.' : 'It opens like any other app and works with no internet.'}</p>
    <p><b>iPhone or iPad:</b> open this page in Safari and tap Share (on newer iPhones it is behind the three dots). Choose Add to Home Screen. If you can't see it, tap View More first.</p>
    <p><b>Android:</b> open the Chrome menu, then Add to Home screen.</p></section>`;
  G.innerHTML = `<header>${first ? "<h1>Meet Jumbo</h1><p>He's an elephant who gets ready at the same time as your child, so you don't have to say everything five times. Setting up takes about two minutes.</p>"
    : '<h1>For grown-ups</h1><div class="row2"><button class="plain" data-do="home">Back to Jumbo</button></div>'}<div id="wave" class="up arms-up">${JUMBO}</div></header>
  ${first ? homeScreen : `<section><h2>Your two weeks</h2><p id="sum"></p>${weeks()}
    <div class="q"><b>Does your child still ask for Jumbo?</b><div class="chips" id="qStill"></div></div>
    <div class="q"><b>If this were a finished app, would you pay £29.99 a year?</b><div class="chips" id="qPay"></div></div>
    <label class="q"><b>What should we change?</b><textarea id="qNote" maxlength="600"></textarea></label>
    <div class="row2"><button class="btn" data-do="send">Send our results</button></div>
    <p class="small" id="sent">You see the whole message before it goes, and you choose who gets it. Your child's name is not in it.</p><textarea id="copy" readonly hidden></textarea></section>`}
  <section><h2>Your child</h2><label>First name, if you like<input type="text" id="setName" maxlength="20" autocomplete="off" autocapitalize="words"></label><p class="small">Jumbo says it out loud. If he says it wrong, spell it the way it sounds. It stays on this device.</p>
    <div class="q"><b>How old is your child?</b><div class="chips" id="qAge"></div></div><p class="small">The games in the playground start at the right level for the age.</p></section>
  <section><h2>When do you leave the house?</h2><p>On these days a red bus drives along the bottom of the screen. It reaches the stop when it's time to go.</p>
    <input type="time" id="setLeave" aria-label="Time you leave"><div class="chips" id="setDays"></div></section>
  <section><h2>How it works</h2><ul class="how"><li>Put the phone or tablet where your child can hear it, such as the landing. It isn't meant to be carried around.</li><li>Jumbo says what to do, does it himself, then stands still. There is nothing to watch.</li><li>The big tick lights up when Jumbo has finished. Your child taps it when they have finished too.</li><li>Already done? Hold the tick down for two seconds to move on.</li><li>If nobody taps, Jumbo asks again, four times at most.</li>${S.sleepy ? '<li><b>On this device the screen may switch itself off during a routine.</b> In Settings, Display &amp; Brightness, set Auto-Lock to 5 minutes or more.</li>' : ''}</ul></section>
  <section><h2>The morning</h2><p>Jumbo does these with your child, in this order.</p><div id="listM"></div></section>
  <section><h2>Bedtime</h2><p>Jumbo goes to bed first. Then the story is yours, with no screen.</p><div id="listB"></div>
    <p class="small">UK advice for under-fives is to try to avoid screens in the hour before bed. That is why the screen goes dark after each step at bedtime and Jumbo is mostly a voice. If you would rather keep bedtime screen-free, just use the morning. <a href="https://beststartinlife.gov.uk/screen-time-under-5s" target="_blank" rel="noopener">Read the advice</a></p></section>
  <section><h2>The playground</h2><p>More than 70 learning games for ages 2 to 5: first words, letters, counting, puzzles, drawing and feelings. Getting ready comes first, and only a grown-up can open the gate.</p>
    <div class="q"><b>When is it open?</b><div class="chips" id="setPlay"></div></div>
    <div class="q"><b>How long each day?</b><div class="chips" id="setMins"></div></div>
    <ul class="how"><li>The red bus ends the visit when it's time to leave. From 5 o'clock the playground is shut, so there are no games before bed.</li><li>Some families find mornings easier with no screens at all. If yours does, choose Afternoons only.</li><li>UK advice for ages 2 to 5 is to keep screens to an hour a day or less, and to use them together. <a href="https://beststartinlife.gov.uk/screen-time-under-5s" target="_blank" rel="noopener">Read the advice</a></li><li>The first visit saves about 9 MB of pictures on this device. After that the games work with no internet.</li></ul>
    ${first ? '' : '<div class="row2"><button class="plain" data-do="games">Progress and choice of games</button></div><p class="small" id="opening"></p>'}</section>
  <section><h2>Sound</h2><div class="chips" id="setSound"></div><div class="row2"><select id="setVoice" aria-label="Voice"></select><button class="plain" data-do="hear">Hear Jumbo</button></div><p class="small" id="heard"></p></section>
  <section><h2>Silly moments</h2><p>Once a morning Jumbo gets something wrong, such as pants on his head, and your child helps him.</p><div class="chips" id="setSilly"></div></section>
  ${first ? '' : homeScreen}
  <section><h2>Try it now</h2><p>In a practice run Jumbo takes only a few seconds for each step, and the playground shuts after three minutes. Nothing is recorded.</p>
    <div class="row2"><button class="plain" data-do="m">Try the morning</button><button class="plain" data-do="b">Try bedtime</button><button class="plain" data-do="p">Try the playground</button></div>
    ${first ? '' : '<div class="row2"><button class="plain danger" data-do="wipe">Erase everything</button></div>'}
    <p class="small" style="margin-top:20px">Free test version. No adverts, no account, no tracking. <a href="privacy.html">Privacy</a></p></section>${first ? '<footer><button class="btn" data-do="home">Go to Jumbo\'s house</button></footer>' : ''}`;
  wear($('#wave'), 'trousers jumper neat');
  stepList($('#listM'), 'm'); stepList($('#listB'), 'b');
  $('#setName').value = S.name; $('#setName').addEventListener('input', e => { S.name = e.target.value.trim(); save(); });
  $('#setLeave').value = S.leave; $('#setLeave').addEventListener('input', e => { S.leave = e.target.value; save(); });
  chips($('#setDays'), [['Mon', 1], ['Tue', 2], ['Wed', 3], ['Thu', 4], ['Fri', 5], ['Sat', 6], ['Sun', 0]], v => S.days.includes(v), v => { S.days = S.days.includes(v) ? S.days.filter(d => d !== v) : [...S.days, v]; });
  chips($('#setSound'), [['On', true], ['Off', false]], v => S.sound === v, v => { S.sound = v; });
  chips($('#setSilly'), [['On', true], ['Off', false]], v => S.silly === v, v => { S.silly = v; });
  chips($('#setPlay'), [['After getting ready', 'ready'], ['Afternoons only', 'noon'], ['Never', '']], v => S.play === v, v => { S.play = v; });
  chips($('#setMins'), [['10 minutes', 10], ['20 minutes', 20], ['30 minutes', 30]], v => S.playMin === v, v => { S.playMin = v; });
  const sel = $('#setVoice'), fill = () => { const b = bestVoice(); sel.innerHTML = ''; sel.append(new Option('Best voice here' + (b ? ': ' + b.name : ''), '')); voiceList().forEach(v => sel.append(new Option(`${v.name} (${v.lang})`, v.name))); sel.value = S.voice; };
  fill(); if (synth) synth.onvoiceschanged = () => { if (!G.hidden) fill(); }; sel.addEventListener('change', () => { S.voice = sel.value; save(); });
  const q = S.ask, one = (box, list, key) => chips($(box), list.map(x => [x, x]), v => q[key] === v, v => { q[key] = v; });
  one('#qAge', ['2', '3', '4', '5', '6', '7 or older'], 'age');
  if (!first) {
    const r = results();
    $('#sum').textContent = !mornings().length ? 'Your first morning or bedtime will show up here.' : `Day ${Math.min(r.on, 14)} of 14.` + (r.mins == null ? '' : ` A usual morning takes ${many(r.mins, 'minute')}.`) + (r.timed ? ` Ready in time on ${r.early} of ${many(r.timed, 'morning')}.` : '');
    one('#qStill', ['Yes, most days', 'Sometimes', 'Not any more'], 'still'); one('#qPay', ['Yes', 'Only if it cost less', 'No'], 'pay');
    $('#qNote').value = q.note; $('#qNote').addEventListener('input', e => { q.note = e.target.value; save(); });
  }
  const act = {
    home: () => { S.setup = true; save(); home(); }, m: () => { S.setup = true; save(); begin('m', true); }, b: () => { S.setup = true; save(); begin('b', true); }, p: () => { S.setup = true; save(); enter(true); }, games: lookIn,
    hear: () => { spoke = false; sfx.good(); say(`Hello${hi()}! I'm Jumbo. Shall we get ready together?`); setTimeout(() => { $('#heard').textContent = !S.sound ? 'The sound is off.' : spoke ? 'Heard nothing? Turn the volume up, and turn silent mode off.' : 'The voice did not start. Try another voice from the list, or another browser.'; }, 1800); },
    wipe: () => { if (confirm("Erase your settings, the garden, the two-week record and the progress in the games from this device?")) { S = FRESH(); save(); try { localStorage.removeItem('rsjumbo.play'); } catch (e) { /* private mode: nothing was kept */ } location.reload(); } },
    send: async () => {
      const text = report();
      if (navigator.share) { try { await navigator.share({ text }); $('#sent').textContent = 'Thank you!'; return; } catch (e) { if (e.name === 'AbortError') return; } }
      const box = $('#copy'); box.hidden = false; box.value = text; box.select();
      try { await navigator.clipboard.writeText(text); $('#sent').textContent = 'Copied. Paste it into a message to the person who sent you Jumbo.'; } catch (e) { $('#sent').textContent = 'Copy these words into a message to the person who sent you Jumbo.'; }
    },
  };
  $$('[data-do]', G).forEach(b => b.addEventListener('click', () => act[b.dataset.do]()));
  show('grown'); G.scrollTop = 0;
}

S.setup ? home() : grown(true);
