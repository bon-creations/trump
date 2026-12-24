const CACHE = "bon-card-club-v19";
const ASSETS = ["./", "./index.html", "./manifest.json", "./mahjong.html", "./icon-192.png", "./icon-512.png", "./tiles/oko.webp", "./tiles/niko.webp", "./tiles/hyoe.webp", "./tiles/nemu.webp", "./tiles/mogu.webp", "./tiles/tere.webp", "./tiles/niji.webp", "./tiles/n_niji.webp", "./tiles/n_niko.webp", "./tiles/n_tere.webp", "./tiles/n_nemu.webp", "./tiles/n_hyoe.webp", "./tiles/red1.webp", "./tiles/red2.webp", "./tiles/red3.webp", "./tiles/red4.webp", "./tiles/yellow1.webp", "./tiles/yellow2.webp", "./tiles/yellow3.webp", "./tiles/yellow4.webp", "./tiles/blue1.webp", "./tiles/blue2.webp", "./tiles/blue3.webp", "./tiles/blue4.webp", "./tiles/green1.webp", "./tiles/green2.webp", "./tiles/green3.webp", "./tiles/green4.webp", "./tiles/pink1.webp", "./tiles/pink2.webp", "./tiles/pink3.webp", "./tiles/pink4.webp", "./tiles/purple1.webp", "./tiles/purple2.webp", "./tiles/purple3.webp", "./tiles/purple4.webp"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 先にキャッシュを返し、裏で最新を取りに行く（オフラインでも遊べる）
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
