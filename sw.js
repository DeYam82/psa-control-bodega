const CACHE_NAME = "psa-control-vuelo-v1";
const urlsToCache = [
  "./",
  "./index.html",
  "./style.css",
  "./psa-shield.png",
  "./jspdf.umd.min.js",
  "./xlsx.full.min.js",
  "./FileSaver.min.js",
  "./jsformulario.js",
  "./autocomplete_local.js"
];

// Instalar y cachear
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// Responder desde caché o ir a la red
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
