const CACHE_NAME = "kids-eng-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./audio/t1_1.mp3", "./audio/t1_2.mp3", "./audio/t1_3.mp3", "./audio/t1_4.mp3",
  "./audio/t2_1.mp3", "./audio/t2_2.mp3", "./audio/t2_3.mp3", "./audio/t2_4.mp3",
  "./audio/t3_1.mp3", "./audio/t3_2.mp3", "./audio/t3_3.mp3", "./audio/t3_4.mp3",
  "./audio/t4_1.mp3", "./audio/t4_2.mp3", "./audio/t4_3.mp3", "./audio/t4_4.mp3",
  "./audio/t5_1.mp3", "./audio/t5_2.mp3", "./audio/t5_3.mp3", "./audio/t5_4.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});
