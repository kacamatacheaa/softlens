// Panduan Softlens: simpan file supaya aplikasi tetap terbuka saat sinyal jelek.
// index.html selalu dicoba ambil versi terbaru dulu, jadi data baru langsung terpakai.
const C = "panduan-softlens-v1";
const FILE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("panduan-softlens-v") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate" || r.url.endsWith("index.html")) {
    e.respondWith(fetch(r).then(res => { const k = res.clone(); caches.open(C).then(c => c.put(r, k)); return res; }).catch(() => caches.match(r).then(x => x || caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(r).then(x => x || fetch(r)));
  }
});
