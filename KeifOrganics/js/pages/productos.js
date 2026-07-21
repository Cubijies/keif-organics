/* ==========================================================================
   Keif Organics · pages/productos.js — Productos lácteos
   ========================================================================== */

const PagesProductos = {
  render(container, params) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Productos lácteos · ${DB.productos.length} catalogados</div>
        <h1 class="page-title">Productos lácteos</h1>
        <p class="page-desc">Catálogo de matrices lácteas con composición típica, procesos asociados, vida útil, regulaciones aplicables y aditivos permitidos por categoría INEN.</p>
      </div>
      <div id="prod-list"></div>
    `;
    this.renderList();
  },

  renderList() {
    const target = document.getElementById('prod-list');
    if (!DB.productos.length) {
      target.innerHTML = Utils.emptyState('No hay productos cargados', '∅');
      return;
    }

    target.innerHTML = `
      <div class="card">
        <div class="card-title">${DB.productos.length} productos lácteos</div>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>Producto</th><th>Tipo</th><th>Categoría</th><th>Vida útil</th><th>Temp. almac.</th></tr></thead>
            <tbody>
              ${DB.productos.map(p => `<tr style="cursor:pointer" onclick="App.navigate('producto',{id:${p.id}})">
                <td><strong>${Utils.escapeHtml(p.nombre || '—')}</strong></td>
                <td>${Utils.escapeHtml(p.tipo || '—')}</td>
                <td>${Utils.escapeHtml(p.categoria || '—')}</td>
                <td class="mono">${p.vida_util_dias != null ? p.vida_util_dias + ' días' : '—'}</td>
                <td>${Utils.escapeHtml(p.temperatura_almacenamiento || '—')}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderDetail(container, params) {
    const id = parseInt(params.id);
    const p = DB.getProductoById(id);
    if (!p) {
      container.innerHTML = `<div class="card"><div class="card-title">Producto no encontrado</div></div>`;
      return;
    }

    const comp = p.composicion_tipica || {};
    const aditivos = p.aditivos || [];
    const procesos = p.procesos || [];
    const regulaciones = p.regulaciones || [];

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Producto lácteo · ID ${p.id}</div>
        <h1 class="page-title">${Utils.escapeHtml(p.nombre)}</h1>
        <p class="page-desc">${Utils.escapeHtml(p.tipo || '')} · ${Utils.escapeHtml(p.categoria || '')}</p>
        <div class="page-actions">
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('productos')">← Volver</button>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">Composición típica</div>
          <div class="tbl-wrap">
            <table>
              <tbody>
                ${this._row('Grasa', comp.grasa != null ? comp.grasa + ' %' : '—')}
                ${this._row('Proteína', comp.proteina != null ? comp.proteina + ' %' : '—')}
                ${this._row('Lactosa', comp.lactosa != null ? comp.lactosa + ' %' : '—')}
                ${this._row('Sólidos totales', comp.solidos_totales != null ? comp.solidos_totales + ' %' : '—')}
                ${this._row('Agua', comp.agua != null ? comp.agua + ' %' : '—')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Propiedades</div>
          <div class="tbl-wrap">
            <table>
              <tbody>
                ${this._row('Vida útil', p.vida_util_dias != null ? p.vida_util_dias + ' días' : '—')}
                ${this._row('Temperatura almacenamiento', p.temperatura_almacenamiento)}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      ${aditivos.length ? `<div class="card">
        <div class="card-title">Aditivos aplicables (${aditivos.length})</div>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>E</th><th>Aditivo</th><th>Función</th><th>Dosis óptima</th></tr></thead>
            <tbody>
              ${aditivos.map(a => `<tr style="cursor:pointer" onclick="App.navigate('aditivo',{id:${a.id}})">
                <td>${a.codigo_e ? Utils.codeTag(a.codigo_e, 'e-num') : ''}</td>
                <td>${Utils.escapeHtml(a.nombre)}</td>
                <td>${Utils.escapeHtml(a.funcion_principal || '—')}</td>
                <td class="mono">${a.dosis_optima != null ? a.dosis_optima + ' ' + (a.unidad_dosis || '%') : '—'}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>` : ''}

      ${procesos.length ? `<div class="card">
        <div class="card-title">Procesos asociados (${procesos.length})</div>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>Proceso</th><th>Tipo</th><th>Parámetros</th><th>Tiempo</th><th>Temperatura</th></tr></thead>
            <tbody>
              ${procesos.map(pr => `<tr>
                <td><strong>${Utils.escapeHtml(pr.nombre || '—')}</strong></td>
                <td>${Utils.escapeHtml(pr.tipo || '—')}</td>
                <td class="text-xs">${Utils.escapeHtml(pr.parametros || '—')}</td>
                <td>${Utils.escapeHtml(pr.tiempo || '—')}</td>
                <td>${Utils.escapeHtml(pr.temperatura || '—')}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>` : ''}

      ${regulaciones.length ? `<div class="card">
        <div class="card-title">Regulaciones aplicables (${regulaciones.length})</div>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>País</th><th>Norma</th><th>Organismo</th></tr></thead>
            <tbody>
              ${regulaciones.map(r => `<tr style="cursor:pointer" onclick="App.navigate('regulacion',{id:${r.id}})">
                <td>${Utils.escapeHtml(r.pais || '—')}</td>
                <td class="mono">${Utils.escapeHtml(r.norma_codigo || '—')}</td>
                <td>${Utils.escapeHtml(r.organismo || '—')}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>` : ''}
    `;
  },

  _row(label, val) {
    if (val === null || val === undefined || val === '') val = '—';
    return `<tr><td><strong>${Utils.escapeHtml(label)}</strong></td><td>${typeof val === 'string' ? Utils.escapeHtml(val) : val}</td></tr>`;
  }
};
