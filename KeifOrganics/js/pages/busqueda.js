/* ==========================================================================
   Keif Organics · pages/busqueda.js — Búsqueda global
   ========================================================================== */

const PagesBusqueda = {
  render(container, params) {
    const q = params.q || '';
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Búsqueda cruzada</div>
        <h1 class="page-title">Buscar en Keif Organics</h1>
        <p class="page-desc">Busca cualquier término en todos los módulos: 55 aditivos, 15 productos lácteos, 30 regulaciones, 20 métodos analíticos, 168 interacciones, 37 capítulos del manual.</p>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap">
          <div style="flex:1;min-width:280px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Término de búsqueda</label>
            <input type="search" id="bs-input" class="input" placeholder="Ej: sorbato, E202, INEN 2395, yogur, queso fundido…" value="${Utils.escapeHtml(q)}" autofocus>
          </div>
          <button class="btn btn-primary" onclick="PagesBusqueda.run()">Buscar</button>
        </div>
        <div id="bs-suggestions" style="margin-top:0.5rem;font-size:0.78rem;color:var(--ink-3)"></div>
      </div>

      <div id="bs-results"></div>
    `;

    const input = document.getElementById('bs-input');
    input.addEventListener('input', Utils.debounce(() => this.run(), 300));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.run();
    });

    if (q) this.run();
    else {
      document.getElementById('bs-results').innerHTML = `
        <div class="card">
          <div class="card-title">Búsquedas sugeridas</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${['sorbato', 'carragenina', 'E202', 'INEN 2395', 'yogur', 'queso fundido', 'conservante', 'estabilizante', 'natamicina', 'IDA'].map(t =>
              `<button class="btn btn-ghost btn-sm" onclick="PagesBusqueda.setQuery('${t}')">${t}</button>`
            ).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-title">Búsquedas recientes</div>
          <div id="bs-history"></div>
        </div>
      `;
      this.renderHistory();
    }
  },

  setQuery(q) {
    const input = document.getElementById('bs-input');
    if (input) {
      input.value = q;
      this.run();
    }
  },

  run() {
    const input = document.getElementById('bs-input');
    if (!input) return;
    const q = input.value.trim();
    if (q.length < 1) return;

    Storage.pushSearchTerm(q);
    const results = SearchEngine.search(q, { limit: 100 });
    this.renderResults(results, q);
    this.renderHistory();
  },

  renderResults(results, q) {
    const target = document.getElementById('bs-results');
    if (!results.length) {
      target.innerHTML = Utils.emptyState(`No se encontraron resultados para "${Utils.escapeHtml(q)}"`, '∅');
      return;
    }

    // Agrupar por tipo
    const grouped = {};
    results.forEach(r => {
      if (!grouped[r.type]) grouped[r.type] = [];
      grouped[r.type].push(r);
    });

    const typeLabels = {
      aditivo: 'Aditivos',
      producto: 'Productos lácteos',
      proveedor: 'Proveedores',
      regulacion: 'Regulaciones',
      metodo: 'Métodos analíticos',
      cap: 'Capítulos del manual'
    };

    let html = `<div class="card" style="margin-bottom:1rem"><div class="card-title">${results.length} resultado${results.length !== 1 ? 's' : ''} para "${Utils.escapeHtml(q)}"</div></div>`;

    Object.keys(grouped).forEach(type => {
      const items = grouped[type];
      html += `
        <div class="card">
          <div class="card-title">${typeLabels[type] || type} (${items.length})</div>
          <div class="search-results">
            ${items.map(r => `
              <div class="search-result-item" onclick="App.navigate('${r.route}', ${JSON.stringify(r.params).replace(/"/g, '&quot;')})">
                <div class="sri-source">${Utils.escapeHtml(r.source)}</div>
                <div class="sri-title">${Utils.highlight(r.title, q)}</div>
                <div class="sri-snippet">${Utils.highlight(r.snippet, q)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    });

    target.innerHTML = html;
  },

  renderHistory() {
    const hist = Storage.getSearchHistory();
    const target = document.getElementById('bs-history');
    if (!target) return;
    if (!hist.length) {
      target.innerHTML = '<p class="text-muted text-sm">Sin búsquedas recientes</p>';
      return;
    }
    target.innerHTML = `<div style="display:flex;gap:6px;flex-wrap:wrap">${hist.slice(0, 10).map(t =>
      `<button class="btn btn-ghost btn-xs" onclick="PagesBusqueda.setQuery('${Utils.escapeHtml(t).replace(/'/g, "\\'")}')">${Utils.escapeHtml(t)}</button>`
    ).join('')}</div>`;
  }
};
