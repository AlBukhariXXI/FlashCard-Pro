/* FlashCard Pro PWA cache: generated during build:web. */
const CACHE = "flashcard-pro-pages-v1";
const PRECACHE = [
  "./",
  "./.gitkeep",
  "./PWA.md",
  "./__manus__/debug-collector.js",
  "./__manus__/version.json",
  "./assets/index-Bw-CuEdr.js",
  "./assets/index-CP3pq35J.css",
  "./assets/web-D3ZdhuH3.js",
  "./assets/web-Oyj_oO_X.js",
  "./cards/10_of_clubs.png",
  "./cards/10_of_diamonds.png",
  "./cards/10_of_hearts.png",
  "./cards/10_of_spades.png",
  "./cards/2_of_clubs.png",
  "./cards/2_of_diamonds.png",
  "./cards/2_of_hearts.png",
  "./cards/2_of_spades.png",
  "./cards/3_of_clubs.png",
  "./cards/3_of_diamonds.png",
  "./cards/3_of_hearts.png",
  "./cards/3_of_spades.png",
  "./cards/4_of_clubs.png",
  "./cards/4_of_diamonds.png",
  "./cards/4_of_hearts.png",
  "./cards/4_of_spades.png",
  "./cards/5_of_clubs.png",
  "./cards/5_of_diamonds.png",
  "./cards/5_of_hearts.png",
  "./cards/5_of_spades.png",
  "./cards/6_of_clubs.png",
  "./cards/6_of_diamonds.png",
  "./cards/6_of_hearts.png",
  "./cards/6_of_spades.png",
  "./cards/7_of_clubs.png",
  "./cards/7_of_diamonds.png",
  "./cards/7_of_hearts.png",
  "./cards/7_of_spades.png",
  "./cards/8_of_clubs.png",
  "./cards/8_of_diamonds.png",
  "./cards/8_of_hearts.png",
  "./cards/8_of_spades.png",
  "./cards/9_of_clubs.png",
  "./cards/9_of_diamonds.png",
  "./cards/9_of_hearts.png",
  "./cards/9_of_spades.png",
  "./cards/ace_of_clubs.png",
  "./cards/ace_of_diamonds.png",
  "./cards/ace_of_hearts.png",
  "./cards/ace_of_spades.png",
  "./cards/jack_of_clubs2.png",
  "./cards/jack_of_diamonds2.png",
  "./cards/jack_of_hearts2.png",
  "./cards/jack_of_spades2.png",
  "./cards/king_of_clubs2.png",
  "./cards/king_of_diamonds2.png",
  "./cards/king_of_hearts2.png",
  "./cards/king_of_spades2.png",
  "./cards/queen_of_clubs2.png",
  "./cards/queen_of_diamonds2.png",
  "./cards/queen_of_hearts2.png",
  "./cards/queen_of_spades2.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./visuals/flashcard-pro-bookmark.png",
  "./visuals/flashcard-pro-completion-spark.png",
  "./visuals/flashcard-pro-practice-glow.png",
  "./visuals/flashcard-pro-study-orb.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("flashcard-pro-pages-") && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === "navigate") {
    event.respondWith(caches.match("./index.html").then((cached) => cached || fetch(event.request)));
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    if (response.ok) caches.open(CACHE).then((cache) => cache.put(event.request, response.clone()));
    return response;
  }))));
});
