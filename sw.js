// Offline-Speicher für die WR-Gymplan-App.
// Mit Internet lädt die App immer die neueste Version, ohne Internet die gespeicherte.
const VERSION = "gymplan-v6";
const APP_FILES = ["./", "./index.html", "./bibliothek.js", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then((r) => { clearTimeout(t); resolve(r); }, (e) => { clearTimeout(t); reject(e); });
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;

  // Eigene App-Dateien: zuerst aus dem Netz (neueste Version), sonst aus dem Speicher.
  if (sameOrigin) {
    const key = req.mode === "navigate" ? "./index.html" : req;
    event.respondWith(
      caches.open(VERSION).then(async (cache) => {
        try {
          const res = await withTimeout(fetch(req, { cache: "no-cache" }), 4000);
          if (res && res.ok) cache.put(key, res.clone());
          return res;
        } catch (e) {
          const cached = await cache.match(key, { ignoreSearch: true });
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Schriften: aus dem Speicher, im Hintergrund aktualisieren.
  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(req);
      const network = fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => cached);
      return cached || network;
    })
  );
});
