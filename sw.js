// Membuat jurnal bisa dibuka tanpa internet.
const V = 'jurnal-v15', DATA = 'jurnal-data-v3', MUSHAF = 'jurnal-mushaf-v1';
const INTI = ['./', 'index.html', 'gaya.css', 'huruf-ayat.woff2', 'konfigurasi.js', 'supabase.js', 'awan.js', 'isi.js', 'gambar.js', 'dzikir.js', 'asma.js', 'app.js', 'ikon-192.png', 'manifest.webmanifest'];
const AYAT = Array.from({ length: 15 }, (_, i) => `data/q${i}.json`).concat('data/mushaf.json');
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(INTI.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V && k !== DATA && k !== MUSHAF) await caches.delete(k); await self.clients.claim(); })());
  // Semua ayat dan tafsir ringkas diunduh di latar; tafsir lengkap tersimpan setelah pernah dibuka.
  (async () => { const c = await caches.open(DATA); for (const u of AYAT) if (!await c.match(u)) await c.add(u).catch(() => {}); })();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const sini = u.origin === location.origin, font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  const mushaf = u.hostname === 'verses.quran.com' && u.pathname.startsWith('/fonts/'); // halaman mushaf yang pernah dibuka tersimpan
  if (!sini && !font && !mushaf) return;
  const awet = font || mushaf || u.pathname.includes('/data/');
  e.respondWith((async () => {
    const c = await caches.open(mushaf ? MUSHAF : awet ? DATA : V), ada = await c.match(e.request, { ignoreSearch: sini });
    if (awet && ada) return ada;
    try { const r = await (awet ? fetch(e.request) : fetch(e.request, { cache: 'no-cache' })); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; }
    catch (x) { if (ada) return ada; if (e.request.mode === 'navigate') return c.match('index.html'); throw x; }
  })());
});
