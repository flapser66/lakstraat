// Eenvoudige service worker: app-bestanden offline beschikbaar, altijd eerst de nieuwste versie proberen.
const CACHE = "lakstraat-v192";
const FILES = ["./", "index.html", "config.js", "manifest.json", "icon-192.png", "icon-512.png", "logo-ideaal.png", "logo-embleem.png", "opgeslagen.webp", "monteur-loop.webp", "update-deur.webp", "deur-leeg.webp", "groet-morgen.webp", "groet-middag.webp", "groet-avond.webp", "groet-terug.webp", "laden.webp", "krastest-formulier.pdf", "etiket/11-124-900-1.jpg", "etiket/11-124-905.jpg", "etiket/13-124-9010-1.jpg", "etiket/13-124-9005-1.jpg", "etiket/kwast-2110.jpg", "etiket/verfbak.jpg", "etiket/scotch-rol.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
