// 先向網站拿最新頁面；沒有網路時，才用手機裡存下的舊頁。
const CACHE = "algo-mc-v10";
const FILES = ["./", "./index.html", "./apple-touch-icon.png", "./manifest.webmanifest",
  "./figures/rr-table.jpg", "./figures/support-resistance.jpg", "./figures/hh-ll.jpg",
  "./figures/morning-star.jpg", "./figures/morning-star-rule.jpg", "./figures/ma-ema.jpg",
  "./figures/ema-cross.jpg", "./figures/bollinger.jpg", "./figures/squeeze.jpg",
  "./figures/macd.jpg", "./figures/bull-divergence.jpg", "./figures/rsi-chart.jpg",
  "./figures/mt5-layout.jpg", "./figures/ea-structure.jpg", "./figures/kd-alert.jpg",
  "./figures/covered-call.jpg", "./figures/protective-put.jpg", "./figures/bull-call.jpg",
  "./figures/bear-call.jpg", "./figures/bear-put.jpg", "./figures/bull-put.jpg",
  "./figures/straddle.jpg", "./figures/strangle.jpg", "./figures/iron-condor.jpg",
  "./figures/limit-orders.jpg", "./figures/stop-orders.jpg", "./figures/crude-retest.jpg",
  "./figures/payoff-charts.jpg", "./figures/mt5-panels.jpg", "./figures/fib-618.jpg",
  "./figures/crude-retest-text.jpg",
  "./figures/quiz-rr-table.jpg", "./figures/quiz-hh-ll.jpg", "./figures/quiz-ma-ema.jpg",
  "./figures/quiz-bollinger.jpg", "./figures/quiz-squeeze.jpg", "./figures/quiz-macd.jpg",
  "./figures/quiz-ea-structure.jpg", "./figures/quiz-kd-alert.jpg",
  "./figures/quiz-covered-call.jpg", "./figures/quiz-protective-put.jpg", "./figures/quiz-bull-call.jpg",
  "./figures/quiz-bear-call.jpg", "./figures/quiz-bear-put.jpg", "./figures/quiz-bull-put.jpg",
  "./figures/quiz-straddle.jpg", "./figures/quiz-strangle.jpg", "./figures/quiz-iron-condor.jpg",
  "./figures/quiz-limit-orders.jpg", "./figures/quiz-stop-orders.jpg", "./figures/quiz-crude-retest.jpg",
  "./figures/quiz-mt5-panels.jpg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request))
  );
});
