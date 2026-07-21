/* ==========================================================================
   Keif Organics · pages/casos.js — Casos prácticos navegables
   ========================================================================== */

const PagesCasosModule = {
  render(container, params) {
    const casos = DB.casosPracticos || [];

    if (params && params.id) {
      this.renderDetail(container, params.id, casos);
      return;
    }

    // Agrupar por tipo
    const byType = {};
    casos.forEach(c => {
      if (!byType[c.tipo]) byType[c.tipo] = [];
      byType[c.tipo].push(c);
    });

    const typeLabels = {
      'excel': 'Formulaciones reales',
      'calc': 'Cálculos resueltos',
      'planta': 'Casos de planta',
      'vue': 'Expedientes VUE ARCSA'
    };
    const typeIcons = {
      'excel': '🧪',
      'calc': '🧮',
      'planta': '🏭',
      'vue': '📋'
    };

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Casos prácticos · ${casos.length} casos navegables</div>
        <h1 class="page-title">Casos prácticos</h1>
        <p class="page-desc">Formulaciones reales, cálculos resueltos paso a paso y expedientes VUE ARCSA. Cada caso incluye enunciado, datos, cálculos y resultado. Vínculos directos a calculadoras relacionadas.</p>
      </div>

      <!-- Filtros -->
      <div class="card" style="margin-bottom:1rem">
        <div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:flex-end">
          <div style="flex:1;min-width:240px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Buscar caso</label>
            <input type="search" id="cs-search" class="input" placeholder="Título, aditivo, producto…" oninput="PagesCasosModule.filter()">
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Tipo</label>
            <select id="cs-tipo" class="input" onchange="PagesCasosModule.filter()">
              <option value="">Todos (${casos.length})</option>
              ${Object.keys(byType).map(t => `<option value="${t}">${typeLabels[t] || t} (${byType[t].length})</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Stats por tipo -->
      <div class="grid-4" style="margin-bottom:1.5rem">
        ${Object.keys(byType).map(t => `
          <div class="stat-card" style="cursor:pointer" onclick="document.getElementById('cs-tipo').value='${t}';PagesCasosModule.filter()">
            <div class="stat-label">${typeIcons[t] || '📄'} ${typeLabels[t] || t}</div>
            <div class="stat-val proalim">${byType[t].length}</div>
            <div class="stat-sub">casos</div>
          </div>
        `).join('')}
      </div>

      <div id="cs-results"></div>
    `;

    this._casos = casos;
    this.filter();
  },

  filter() {
    const search = (document.getElementById('cs-search')?.value || '').toLowerCase().trim();
    const tipo = document.getElementById('cs-tipo')?.value || '';
    let filtered = this._casos.slice();
    if (tipo) filtered = filtered.filter(c => c.tipo === tipo);
    if (search) {
      filtered = filtered.filter(c => {
        const fields = (c.titulo + ' ' + c.categoria + ' ' + (c.contenido || '').substring(0, 500)).toLowerCase();
        return fields.includes(search);
      });
    }
    this.renderList(filtered);
  },

  renderList(list) {
    const target = document.getElementById('cs-results');
    if (!list.length) {
      target.innerHTML = Utils.emptyState('No se encontraron casos con los filtros aplicados', '∅');
      return;
    }
    const typeBadges = {
      'excel': { label: 'Formulación', class: 'info' },
      'calc': { label: 'Cálculo', class: 'ok' },
      'planta': { label: 'Planta', class: 'warn' },
      'vue': { label: 'VUE ARCSA', class: 'amber' }
    };
    target.innerHTML = `
      <div class="card">
        <div class="card-title">${list.length} caso${list.length !== 1 ? 's' : ''} encontrado${list.length !== 1 ? 's' : ''}</div>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>ID</th><th>Título</th><th>Tipo</th><th>Fuente</th></tr></thead>
            <tbody>
              ${list.map(c => {
                const tb = typeBadges[c.tipo] || { label: c.tipo, class: 'pending' };
                return `<tr style="cursor:pointer" onclick="App.navigate('casos',{id:'${c.id}'})">
                  <td class="mono text-xs">${Utils.escapeHtml(c.id)}</td>
                  <td><strong>${Utils.escapeHtml(c.titulo.substring(0, 80))}</strong></td>
                  <td>${Utils.badge(tb.label, tb.class)}</td>
                  <td class="text-xs text-muted">${Utils.escapeHtml(c.fuente || '—')}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderDetail(container, id, casos) {
    const c = casos.find(x => x.id === id);
    if (!c) {
      container.innerHTML = `<div class="card"><div class="card-title">Caso no encontrado</div><p>ID: ${Utils.escapeHtml(id)}</p><button class="btn btn-primary" onclick="App.navigate('casos')">Volver</button></div>`;
      return;
    }
    const typeBadges = {
      'excel': { label: 'Formulación real', class: 'info' },
      'calc': { label: 'Cálculo resuelto', class: 'ok' },
      'planta': { label: 'Caso de planta', class: 'warn' },
      'vue': { label: 'Expediente VUE ARCSA', class: 'amber' }
    };
    const tb = typeBadges[c.tipo] || { label: c.tipo, class: 'pending' };

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">${Utils.escapeHtml(c.id)} · ${Utils.escapeHtml(c.fuente || '')}</div>
        <h1 class="page-title">${Utils.escapeHtml(c.titulo)}</h1>
        <p class="page-desc">${Utils.badge(tb.label, tb.class)} ${Utils.badge(c.categoria || '', 'pending')}</p>
        <div class="page-actions">
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('casos')">← Volver</button>
          <button class="btn btn-ghost btn-sm" onclick="App.printCurrent()">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6V2h8v4"/><rect x="2" y="6" width="12" height="6" rx="1"/><path d="M4 12v2h8v-2"/></svg>
            Imprimir caso
          </button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Contenido del caso</div>
        <div id="cs-content" class="md-content"></div>
      </div>

      <div class="card" style="margin-top:1rem;background:var(--proalim-pale);border-color:var(--proalim-pale-2)">
        <div class="card-title" style="color:var(--proalim)">Herramientas relacionadas</div>
        <p class="text-sm">Usa las calculadoras de Keif Organics para replicar los cálculos de este caso:</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:0.5rem">
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('calc')">Calculadoras</button>
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('formulador')">Formulador IA</button>
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('aditivos')">BD Aditivos</button>
        </div>
      </div>
    `;

    // Renderizar contenido como markdown
    const contentDiv = document.getElementById('cs-content');
    Markdown.renderInto(contentDiv, c.contenido || 'Sin contenido disponible.', {
      onXref: (ref) => Utils.toast('Referencia: ' + ref, 'info', 2500),
      onElink: (e) => {
        const ad = DB.getAditivoByENumber(e);
        if (ad) App.navigate('aditivo', { id: ad.id });
        else Utils.toast(e + ' no encontrado', 'warn', 2000);
      }
    });
  }
};
