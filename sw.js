/* Yangi versiya chiqarganda: QOBIQ raqamini, index.html dagi ?v= ni va js/lugat.js dagi VER ni birga oshiring.
   Oflayn ishlash: dastur fayllari — avval tarmoq (3 s), bo'lmasa kesh; ovozlar — avval kesh. */
const QOBIQ = 'ravon-qobiq-6', OVOZ = 'ravon-ovoz';
const FAYL = ['./', 'index.html', 'css/app.css', 'js/tekshir.js', 'js/qoshimcha.js', 'js/asos.js', 'js/video.js', 'js/mashq.js', 'js/app.js', 'js/lugat.js', 'js/reja.js', 'js/oqish.js', 'js/ielts.js', 'js/ielts_sinov.js', 'js/ielts_ball.js', 'js/ball.js', 'js/turkum.js', 'js/erkin.js', 'data/kurs.json', 'manifest.webmanifest', 'img/tilmoch-192.png', 'img/tilmoch-512.png', 'img/tilmoch.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(QOBIQ).then(c => c.addAll(FAYL.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ravon-') && ![QOBIQ, OVOZ].includes(x)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/audio\/|\/data\/(lugat|ielts|ball)/.test(u.pathname)) return e.respondWith(ovoz(e.request, u, e));
  e.respondWith(qobiq(e.request));
});
async function ovoz(r, u) {
  const c = await caches.open(OVOZ), bor = await c.match(u.href); if (bor) return bor;
  const j = await fetch(u.href);
  if (j.status === 200) { try { for (const k of await c.keys()) { const q = new URL(k.url); if (q.pathname === u.pathname && q.search !== u.search) await c.delete(k); } await c.put(u.href, j.clone()); } catch { /* xotira to'lgan bo'lsa ham ovoz chalinadi */ } }
  return j;
}
async function qobiq(r) {
  const c = await caches.open(QOBIQ), kesh = () => c.match(r, { ignoreSearch: true }).then(x => x || (r.mode === 'navigate' ? c.match('index.html') : undefined));
  const tarmoq = fetch(r, { cache: 'no-cache' }).then(j => { if (j.ok) c.put(r, j.clone()); return j; });
  tarmoq.catch(() => { });
  try { return await Promise.race([tarmoq, new Promise((_, x) => setTimeout(() => x(Error('sekin')), 3000))]); }
  catch { return await kesh() || tarmoq; }
}
