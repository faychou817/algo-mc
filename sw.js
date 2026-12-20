// 把操卷頁存進手機瀏覽器，之後再開可以少靠網路。
const CACHE = "algo-mc-v1";
const FILES = ["./", "./index.html", "./apple-touch-icon.png", "./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
