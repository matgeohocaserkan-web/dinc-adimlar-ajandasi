/* Dinç Adımlar Ajandası – çevrimdışı önbellek. Yeni sürüm yayınlarken SURUM değerini artırın. */
const SURUM = 'ajanda-dbd47935fc';
const DOSYALAR = [
  './', 'index.html', 'manifest.webmanifest', 'marka.js',
  'lib/html2canvas.min.js', 'lib/jspdf.umd.min.js', 'lib/pdf.min.js', 'lib/pdf.worker.min.js',
  'fonts/schibsted-latin.woff2', 'fonts/schibsted-latin-ext.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-64.png',
  'marka/logo.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== SURUM).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(c => c || fetch(r)));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r).then(res => {
    if (res.ok) { const k = res.clone(); caches.open(SURUM).then(ca => ca.put(r, k)); }
    return res;
  })));
});
