/* قيد فريد – مكتبك: بيخلي لوحتك تتثبّت كتطبيق، وبيستقبل إشعارات حركة الشركات. إبداع – المحاسب محمود متولي · 0539336110 */
const V = 'qf-me-v1', SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/qf/me/') || u.pathname.endsWith('.apk')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { }
  const o = { body: d.b || 'فيه حركة جديدة في شركاتك. افتح لوحتك تشوفها.', icon: 'icon-192.png', dir: 'rtl', lang: 'ar', tag: d.tag || 'qf', renotify: true, vibrate: [120, 60, 120], data: { u: './?n=1' } };
  const jobs = [self.registration.showNotification(d.t || 'قيد فريد – مكتبك', o)];
  if (typeof d.n === 'number' && self.navigator && self.navigator.setAppBadge) jobs.push(self.navigator.setAppBadge(d.n).catch(() => { }));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => {
    for (const c of L) if (new URL(c.url).pathname.startsWith('/qf/me/')) { c.postMessage({ qf: 'openNotes' }); return c.focus(); }
    return self.clients.openWindow('./?n=1');
  }));
});
