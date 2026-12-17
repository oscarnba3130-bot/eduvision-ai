// Darsdosh AI — service worker: sahifa va savollar bazasi avval internetdan, bo'lmasa keshdan
const CACHE = "darsdosh-v4";
const SHELL = ["/", "/bank.js", "/fonts/fonts.css", "/icon-192.png", "/icon-512.png", "/manifest.webmanifest"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  const fresh = req.mode === "navigate" || url.pathname === "/bank.js" || url.pathname === "/path.js" || url.pathname === "/manifest.webmanifest";
  const key = req.mode === "navigate" ? "/" : req;
  if (fresh) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; }).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
