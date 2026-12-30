// Bộ nhớ chạy offline cho bản web cài ra màn hình chính. Danh sách file và mã phiên bản do tools/build-web.sh điền.
const VERSION = 'fb0e699a3d';
const FILES = ["./", "./assets/animals.webp", "./assets/fonts/baloo2-latin-ext.woff2", "./assets/fonts/baloo2-latin.woff2", "./assets/fonts/baloo2-vietnamese.woff2", "./assets/fonts/fonts.css", "./assets/fonts/nunito-latin-ext.woff2", "./assets/fonts/nunito-latin.woff2", "./assets/fonts/nunito-vietnamese.woff2", "./assets/icons/icon-180.png", "./assets/icons/icon-192.png", "./assets/icons/icon-512.png", "./assets/icons/maskable-512.png", "./assets/ui/bc-bong-tuyet.webp", "./assets/ui/bc-buom.webp", "./assets/ui/bc-chiec-la.webp", "./assets/ui/bc-khinh-khi-cau.webp", "./assets/ui/bc-loc-xoay.webp", "./assets/ui/bc-lua-trai.webp", "./assets/ui/bc-pha-le.webp", "./assets/ui/bc-sao-bien.webp", "./assets/ui/bg-bang.webp", "./assets/ui/bg-bien.webp", "./assets/ui/bg-da.webp", "./assets/ui/bg-sa-mac.webp", "./assets/ui/bg-zoo.webp", "./assets/ui/bg.webp", "./assets/ui/cage.webp", "./assets/ui/cau-tre.webp", "./assets/ui/clock.webp", "./assets/ui/cloud.webp", "./assets/ui/cong-hoa.webp", "./assets/ui/dai-phun-nuoc.webp", "./assets/ui/den-long.webp", "./assets/ui/dh-chia-khoa.webp", "./assets/ui/dh-gai.webp", "./assets/ui/dh-gio-thua.webp", "./assets/ui/dh-gio.webp", "./assets/ui/dh-hat.webp", "./assets/ui/dh-hoa.webp", "./assets/ui/dong-xu.webp", "./assets/ui/drop.webp", "./assets/ui/ghe-da.webp", "./assets/ui/ice.webp", "./assets/ui/khu-bang.webp", "./assets/ui/khu-bien.webp", "./assets/ui/khu-da.webp", "./assets/ui/khu-dong-co.webp", "./assets/ui/khu-sa-mac.webp", "./assets/ui/kn-canh-cut.webp", "./assets/ui/kn-cau-vong.webp", "./assets/ui/kn-chuoi.webp", "./assets/ui/kn-gau.webp", "./assets/ui/kn-meo.webp", "./assets/ui/kn-voi.webp", "./assets/ui/lich-ngay.webp", "./assets/ui/logo.webp", "./assets/ui/rock.webp", "./assets/ui/ruong-dong.webp", "./assets/ui/ruong-mo.webp", "./assets/ui/the-up.webp", "./assets/ui/tim.webp", "./assets/ui/trum-golem-thua.webp", "./assets/ui/trum-golem.webp", "./assets/ui/trum-may-thua.webp", "./assets/ui/trum-may.webp", "./assets/ui/trum-qua-thua.webp", "./assets/ui/trum-qua.webp", "./assets/ui/xich-du.webp", "./index.html", "./js/THREE-LICENSE.txt", "./js/audio.js", "./js/config.js", "./js/i18n.js", "./js/levels.js", "./js/main.js", "./js/model.js", "./js/scene.js", "./js/store.js", "./js/three.module.min.js", "./manifest.webmanifest"];
const CACHE = 'noithu3d-' + VERSION;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('noithu3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') { const idx = await c.match('./index.html'); if (idx) return idx; }
      throw err;
    }
  }));
});
