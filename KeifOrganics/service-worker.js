/* ==========================================================================
   Keif Organics · service-worker.js — Cache offline PWA
   ========================================================================== */
const CACHE_NAME = 'keif-organics-v2.4';
const CACHE_DYN = 'proalim-dyn-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/tokens.css',
  './css/layout.css',
  './css/components.css',
  './css/academic-doc.css',
  './css/print.css',
  './css/responsive.css',
  './js/utils.js',
  './js/storage.js',
  './js/markdown.js',
  './js/data.js',
  './js/search.js',
  './js/ia.js',
  './js/doc-template.js',
  './js/app.js',
  './js/calcs/basics.js',
  './js/calcs/advanced.js',
  './js/calcs/operativas.js',
  './js/calcs/analisis.js',
  './js/pages/dashboard.js',
  './js/pages/aditivos.js',
  './js/pages/productos.js',
  './js/pages/sinergias.js',
  './js/pages/cap.js',
  './js/pages/busqueda.js',
  './js/pages/calc.js',
  './js/pages/casos.js',
  './js/pages/reportes.js',
  './js/pages/placeholders.js',
  './js/pages/ia.js',
  './js/pages/formulador.js',
  './js/pages/etiquetas.js',
  './js/pages/haccp.js',
  './js/pages/doe.js',
  './js/pages/integracion.js',
  './js/pages/predictivo.js',
  './js/pages/simulador.js',
  './js/consultor.js',
  './js/modulos_v23.js',
  './data/aditivos.json',
  './data/productos.json',
  './data/proveedores.json',
  './data/regulaciones.json',
  './data/interacciones.json',
  './data/metodos_analiticos.json',
  './data/procesos.json',
  './data/calculos_tipo.json',
  './data/precios_mercado.json',
  './data/casos_practicos.json',
  './data/dosificacion.json',
  './data/caps_meta.json',
  './data/dosis_inen_detalladas.json',
  './data/sinergias_explicadas.json',
  './data/troubleshooting.json',
  './data/optimizaciones.json',
  './data/procesos_lacteos.json',
  './data/productos_lacteos_matriz.json',
  './data/fcs_ue.json',
  './data/gmc_15_23_lacteos.json',
  './data/gras_fda_completo.json',
  './data/mercosur_lista_general.json',
  './assets/icons/icon.svg',
  './assets/icons/icon-32.png',
  './assets/icons/icon-180.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/logo-proalim.png',
  './assets/icons/logo-proalim-small.png',
  // ── Kéfir BioSystem (módulo de fermentos) ────────────────────────────────
  './fermentos/index.html',
  './fermentos/favicon.svg',
  './fermentos/icons.svg',
  './fermentos/assets/index-X0EAiH_8.js'
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(err => console.warn('[SW] Error en install:', err))
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys
        .filter(k => k !== CACHE_NAME && k !== CACHE_DYN)
        .map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Skip cross-origin (CDNs externos como KaTeX, Google Fonts)
  if (url.origin !== location.origin) return;
  // Datos JSON y caps: network-first con fallback a caché
  if (url.pathname.includes('/data/') || url.pathname.includes('/content/caps/')) {
    event.respondWith(
      fetch(request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_DYN).then(c => c.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }
  // App shell: cache-first
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(res => {
        if (res.ok && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_DYN).then(c => c.put(request, clone));
        }
        return res;
      });
    })
  );
});
