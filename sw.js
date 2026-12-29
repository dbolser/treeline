// Plays offline. Online, the newest version always wins; the saved copy steps in when the network is away or slow.
const CACHE = 'treeline-1', SHELL = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('treeline-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.startsWith(new URL('./trailer/', location).pathname)) return;   // the video is not part of the game: never saved
  const page = e.request.mode === 'navigate', home = new URL('./', location).pathname;
  if (page && u.pathname !== home && u.pathname !== home + 'index.html') return;
  const key = page ? './' : e.request;
  const fresh = fetch(page ? new Request(u.href, { cache: 'no-cache' }) : e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return r;
  });
  const saved = () => caches.match(key);
  e.respondWith(page
    ? Promise.race([fresh.then(r => r.ok ? r : Promise.reject(r)), new Promise((_, no) => setTimeout(no, 2500))]).catch(() => saved().then(r => r || fresh))
    : saved().then(r => r || fresh));
  e.waitUntil(fresh.catch(() => {}));
});
