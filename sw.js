// Keeps a full copy of the app on the phone so it opens without internet. It never sees your friends or notes.
const NAME = 'garden-09625bb7ea74', FILES = ["./","app.css","app.js","icon.png","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(async c => { for (let i = 0; i < FILES.length; i += 12) await c.addAll(FILES.slice(i, i + 12).map(f => new Request(f, { cache: 'reload' }))); await self.skipWaiting(); /* a new version is used from the next opening */ })));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('garden-') && k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(NAME), hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }); return hit || fetch(e.request); })());
});
