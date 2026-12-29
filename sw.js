// Nom de la réserve de fichiers
const CACHE = "compteur-v1";

// À l'installation : on garde les fichiers sur l'iPhone
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "index.html", "icon.png"])));
});

// À chaque demande : d'abord la copie locale, sinon internet
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
