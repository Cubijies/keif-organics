/* ==========================================================================
   Keif Organics · app.js — Orquestador principal
   ========================================================================== */

const App = {
  currentPage: null,
  currentPageParams: null,
  history: [],

  /* ── Init ────────────────────────────────────────────────────── */
  async init() {
    console.log('[App] Inicializando Keif Organics...');

    // Bind UI
    this.bindUI();

    // Cargar datos
    try {
      await DB.init();
      SearchEngine.buildIndex();
    } catch (e) {
      console.error('[App] Error cargando datos:', e);
    }

    // Routing inicial
    this.route();

    // Service worker
    this.registerSW();

    console.log('[App] Keif Organics listo ✓');
  },

  /* ── Bind UI ─────────────────────────────────────────────────── */
  bindUI() {
    // Hamburger
    const hamburger = document.getElementById('tb-hamburger');
    if (hamburger) {
      hamburger.addEventListener('click', () => this.toggleSidebar());
    }
    // Backdrop
    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => this.toggleSidebar(false));
    }
    // Logo click → dashboard
    const logo = document.getElementById('tb-logo');
    if (logo) {
      logo.addEventListener('click', () => this.navigate('dashboard'));
    }
    // Búsqueda global
    const search = document.getElementById('tb-search');
    if (search) {
      search.addEventListener('input', Utils.debounce((e) => {
        const v = e.target.value.trim();
        if (v.length >= 2) {
          this.navigate('busqueda', { q: v });
        }
      }, 400));
      search.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const v = e.target.value.trim();
          if (v) this.navigate('busqueda', { q: v });
        }
      });
    }
    // Print
    const printBtn = document.getElementById('tb-print');
    if (printBtn) {
      printBtn.addEventListener('click', () => this.printCurrent());
    }
    // Save
    const saveBtn = document.getElementById('tb-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => this.saveCurrent());
    }
    // IA
    const iaBtn = document.getElementById('tb-ia');
    if (iaBtn) {
      iaBtn.addEventListener('click', () => this.navigate('ia'));
    }

    // Hashchange routing
    window.addEventListener('hashchange', () => this.route());

    // Online/offline status
    window.addEventListener('online', () => Utils.toast('Conexión restablecida', 'ok'));
    window.addEventListener('offline', () => Utils.toast('Modo offline — cache activo', 'warn'));
  },

  /* ── Toggle sidebar (móvil) ──────────────────────────────────── */
  toggleSidebar(force) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (!sidebar) return;
    const shouldOpen = force !== undefined ? force : !sidebar.classList.contains('open');
    if (shouldOpen) {
      sidebar.classList.add('open');
      backdrop.classList.add('show');
    } else {
      sidebar.classList.remove('open');
      backdrop.classList.remove('show');
    }
  },

  /* ── Navegación ──────────────────────────────────────────────── */
  navigate(page, params) {
    // Aceptar params como número para caps (navigate('cap', 5) → {num: 5})
    if (typeof params === 'number') params = { num: params };
    if (!params) params = {};

    const hash = '#/' + page + (Object.keys(params).length ?
      '?' + Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&') : '');
    location.hash = hash;
    // Forzar route() síncrono (no esperar al evento hashchange)
    this.route();
  },

  route() {
    const hash = location.hash.replace(/^#\//, '');
    const [path, queryStr] = hash.split('?');
    const params = {};
    if (queryStr) {
      queryStr.split('&').forEach(p => {
        const [k, v] = p.split('=');
        params[k] = decodeURIComponent(v || '');
      });
    }

    // Capitalizar primera letra para matcher de página
    const pageKey = path || 'dashboard';

    // Renderizar página
    this.renderPage(pageKey, params);
    this.currentPage = pageKey;
    this.currentPageParams = params;

    // Actualizar sidebar activo
    this.setActiveNav(pageKey, params);

    // Push historial
    Storage.pushNavHistory(hash);

    // Cerrar sidebar en móvil
    if (window.innerWidth <= 768) this.toggleSidebar(false);

    // Scroll al top
    window.scrollTo(0, 0);
  },

  /* ── Renderizar página ───────────────────────────────────────── */
  renderPage(page, params) {
    const content = document.getElementById('content');
    if (!content) return;

    const pages = {
      'dashboard': () => PagesDashboard.render(content),
      'busqueda': () => PagesBusqueda.render(content, params),
      'aditivos': () => PagesAditivos.render(content, params),
      'aditivo': () => PagesAditivos.renderDetail(content, params),
      'productos': () => PagesProductos.render(content, params),
      'producto': () => PagesProductos.renderDetail(content, params),
      'sinergias': () => PagesSinergias.render(content, params),
      'cap': () => PagesCap.render(content, params),
      'calc': () => PagesCalc.render(content, params),
      'analisis': () => PagesAnalisis.render(content, params),
      'reportes': () => PagesReportes.render(content, params),
      'casos': () => PagesCasos.render(content, params),
      'regulacion': () => PagesRegulacion.render(content, params),
      'glosario': () => PagesGlosario.render(content, params),
      'ia': () => PagesIA.render(content, params),
      'formulador': () => PagesFormulador.render(content, params),
      'etiquetas': () => PagesEtiquetas.render(content),
      'haccp': () => PagesHACCP.render(content),
      'doe': () => PagesDOE.render(content),
      'integracion': () => PagesIntegracion.render(content),
      'predictivo': () => PagesPredictivo.render(content),
      'simulador': () => PagesSimulador.render(content),
      'consultor': () => PagesConsultor.render(content),
      'estudio': () => PagesEstudio.render(content, params),
      'mezclas': () => PagesMezclas.render(content),
      'validador': () => PagesValidador.render(content),
      'carryover': () => PagesCarryOver.render(content)
    };

    const fn = pages[page];
    if (fn) {
      try {
        fn();
      } catch (e) {
        console.error('[App] Error renderizando página ' + page + ':', e);
        content.innerHTML = `<div class="card"><div class="card-title" style="color:var(--danger)">Error</div><p>${Utils.escapeHtml(e.message)}</p></div>`;
      }
    } else {
      content.innerHTML = `<div class="card"><div class="card-title">Página no encontrada</div><p>La página "${Utils.escapeHtml(page)}" no existe.</p><p><button class="btn btn-primary" onclick="App.navigate('dashboard')">Volver al dashboard</button></p></div>`;
    }
  },

  /* ── Activar item en sidebar ─────────────────────────────────── */
  setActiveNav(page, params) {
    // Limpiar todos
    document.querySelectorAll('.sb-item, .sb-cap-item').forEach(i => i.classList.remove('active'));

    // Activar item correspondiente
    if (page === 'cap' && params.num) {
      const capItems = document.querySelectorAll('.sb-cap-item');
      capItems.forEach((item, idx) => {
        if (idx + 1 === parseInt(params.num)) item.classList.add('active');
      });
      // Expandir el volumen correspondiente
      const capNum = parseInt(params.num);
      let vol = 'vol1';
      if (capNum >= 7 && capNum <= 10) vol = 'vol2';
      else if (capNum >= 11 && capNum <= 19) vol = 'vol3';
      else if (capNum >= 20 && capNum <= 29) vol = 'vol4';
      else if (capNum >= 30 && capNum <= 31) vol = 'vol5';
      else if (capNum >= 32 && capNum <= 37) vol = 'vol6';
      const volChildren = document.getElementById(vol + '-children');
      if (volChildren && volChildren.classList.contains('collapsed')) {
        volChildren.classList.remove('collapsed');
        const toggle = volChildren.previousElementSibling;
        if (toggle) toggle.classList.remove('collapsed');
      }
    } else if (page === 'aditivo') {
      const item = document.getElementById('sb-aditivos');
      if (item) item.classList.add('active');
    } else if (page === 'producto') {
      const item = document.getElementById('sb-productos');
      if (item) item.classList.add('active');
    } else {
      const item = document.getElementById('sb-' + page);
      if (item) item.classList.add('active');
    }
  },

  /* ── Service Worker ──────────────────────────────────────────── */
  registerSW() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
          .then(reg => {
            console.log('[SW] Registrado:', reg.scope);
            // Forzar actualización automática cuando hay nueva versión
            reg.addEventListener('updatefound', () => {
              const newWorker = reg.installing;
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  Utils.toast('Nueva versión disponible. Recargando…', 'info', 2000);
                  setTimeout(() => window.location.reload(), 1500);
                }
              });
            });
          })
          .catch(err => console.warn('[SW] Error:', err));
      });
    }
  },

  /* ── Imprimir documento actual (ISO 9001 normalizado) ───────── */
  async printCurrent() {
    return await DocTemplate.printCurrent();
  },

  /* ── Guardar documento actual en disco ───────────────────────── */
  async saveCurrent() {
    return await DocTemplate.saveCurrent();
  }
};

/* ── Helpers globales expuestos para onclick en HTML ───────────── */
function navigate(page, params) { App.navigate(page, params); }
function navigateCap(num) { App.navigate('cap', { num }); }
function toggleVol(volId, btn) {
  const children = document.getElementById(volId + '-children');
  if (children) {
    children.classList.toggle('collapsed');
    btn.classList.toggle('collapsed');
  }
}
function toggleSidebar(force) { App.toggleSidebar(force); }

/* ── Bootstrap ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => App.init());
