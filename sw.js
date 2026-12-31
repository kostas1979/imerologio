/* Κρατάει την εφαρμογή στο κινητό, για να ανοίγει και χωρίς σήμα. Δεν αγγίζει τις ώρες που έχουν γραφτεί. */
const V = "ores-4b8909425428", FILES = ["./","files-_eo-7rwp.js","icon-180.png","icon-192.png","icon-512.png","index-CDwM7yuO.js","inter-greek-wght-normal-BtSaepdR.woff2","inter-latin-wght-normal-CPo4TwZS.woff2","manifest.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("ores-") && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("message", (e) => { if (e.data === "go") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const page = e.request.mode === "navigate";
  e.respondWith(caches.open(V).then((c) => c.match(page ? "./" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
