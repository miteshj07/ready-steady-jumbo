/* Keeps a copy of Ready Steady Jumbo on the device, so it opens at once and with no internet.
   The two pages (the app, and the games in play/) and everything they use are saved as one set for each release: an old page never meets new scripts, and a set with a file missing or out of date is never used.
   publish.sh fills in V, the sum of all those files. The pictures of the games are saved one by one, when the playground is first opened, and never change. */
const V = '3bd03211', MINE = 'rsjumbo-', SET = MINE + V, PICS = MINE + 'pics';
self.addEventListener('install', e => e.waitUntil(caches.open(SET).then(async c => {
  const get = async f => { const r = await fetch(f, { cache: 'reload' }); if (!r.ok) throw new Error(f); await c.put(f, r.clone()); return r.blob(); };
  const page = async dir => { const p = await get(dir || './'), list = [...(await p.text()).matchAll(/(?:src|href)="([\w-]+\.\w+)"/g)].map(m => dir + m[1]); return [p, ...await Promise.all(list.map(get))]; };
  const all = new Blob([...await page(''), ...await page('play/'), ...await Promise.all(['privacy.html', 'font/Fredoka.ttf'].map(get))]);
  const sum = [...new Uint8Array(await crypto.subtle.digest('SHA-1', await all.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 8);
  if (V !== 'dev' && sum !== V) throw new Error('files of two releases');   // the host can hand out an old copy for some minutes: the release before stays, and the browser tries again at the next opening
  await self.skipWaiting();
})));
/* Other apps can live at the same address: only this app's own old copies are removed. */
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(MINE) && k !== SET && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.pathname.replace(/index\.html$/, ''), pics = /\/play\/(img|font)\//.test(key);   // looked up by path alone: a link with ?something is the same page
  e.respondWith(caches.open(pics ? PICS : SET).then(c => c.match(key).then(hit => hit || fetch(e.request).then(r => { if (pics && r.ok) c.put(key, r.clone()); return r; }))));
});
