// Offline-Speicher: App-Dateien zwischenspeichern. Version bei jeder Änderung erhöhen!
const CACHE = "arda-wiki-2.8";
const DATEIEN = ["./", "index.html", "data.js", "data-mehr.js", "data-figuren.js", "data-welt.js", "data-orte.js", "data-ausfuehrlich.js", "data-ausfuehrlich-2.js", "data-ausfuehrlich-3.js", "data-ausfuehrlich-4.js", "data-waffen.js", "data-korrektur.js", "data-film.js", "data-tiere.js", "stammbaeume.js", "wappen.js", "stammbaeume-menschen.js", "familie.js", "sprachen.js", "qrcode.js", "galerie.js", "fonts/AlcarinTengwar-Regular.woff2", "fonts/NotoSansRunic.woff2", "fonts/Cirth-Constructium.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))));
  self.clients.claim();
});
// Zuerst aus dem Netz holen (immer aktuell), offline aus dem Speicher
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request)));
});
