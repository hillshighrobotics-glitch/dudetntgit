self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open("robot-v1").then((c) => c.addAll(["./", "manifest.webmanifest", "icon-192.png"]))); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open("robot-v1").then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
