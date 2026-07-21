/* ==========================================================================
   Keif Organics · pages/sinergias.js — Sinergias e interacciones
   ========================================================================== */

const PagesSinergias = {
  render(container, params) {
    const filter = params.tipo || '';
    const total = DB.interacciones.length;
    const sinergias = DB.interacciones.filter(i => (i.tipo || '').toLowerCase().includes('sinerg'));
    const antagonismos = DB.interacciones.filter(i => (i.tipo || '').toLowerCase().includes('antag') || (i.tipo || '').toLowerCase().includes('incompat'));
    const neutras = DB.interacciones.filter(i => !sinergias.includes(i) && !antagonismos.includes(i));

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Atlas de compatibilidad · ${total} interacciones documentadas</div>
        <h1 class="page-title">Sinergias e incompatibilidades</h1>
        <p class="page-desc">Base de datos de interacciones entre aditivos lácteos: combinaciones sinérgicas que potencian efectos, antagonismos que anulan propiedades, y relaciones condicionadas al pH, temperatura o matriz.</p>
      </div>

      <div class="grid-3" style="margin-bottom:1.5rem">
        ${Utils.statCard('Sinergias', sinergias.length, 'combinaciones potenciadoras', 'lacteo')}
        ${Utils.statCard('Antagonismos', antagonismos.length, 'incompatibilidades / neutralizaciones', 'amber')}
        ${Utils.statCard('Neutrales', neutras.length, 'relaciones condicionadas', 'proalim')}
      </div>

      <!-- Visualización tipo red (top 12 aditivos con más interacciones) -->
      <div class="card" style="margin-bottom:1.5rem">
        <div class="card-title">
          <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="4" cy="4" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="8" cy="12" r="2"/><path d="M5 5l2 5M11 5l-2 5M5 4h6"/></svg>
          Top aditivos con más interacciones
        </div>
        <p class="text-sm text-muted">Visualización de los 10 aditivos con mayor número de interacciones documentadas.</p>
        <div style="position:relative;height:380px;margin-top:1rem">
          <canvas id="sin-chart"></canvas>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span class="text-sm text-muted">Filtrar:</span>
          <button class="btn btn-ghost btn-sm ${!filter ? 'btn-primary' : ''}" onclick="App.navigate('sinergias')">Todas (${total})</button>
          <button class="btn btn-ghost btn-sm ${filter === 'sinergia' ? 'btn-lacteo' : ''}" onclick="App.navigate('sinergias',{tipo:'sinergia'})">Sinergias (${sinergias.length})</button>
          <button class="btn btn-ghost btn-sm ${filter === 'antagonismo' ? 'btn-danger' : ''}" onclick="App.navigate('sinergias',{tipo:'antagonismo'})">Antagonismos (${antagonismos.length})</button>
        </div>
      </div>

      <div id="sin-results"></div>
    `;

    let list = DB.interacciones;
    if (filter === 'sinergia') list = sinergias;
    else if (filter === 'antagonismo') list = antagonismos;

    this.renderList(list, filter);
    this.renderTopChart();
  },

  _chartRendered: false,
  renderTopChart() {
    if (this._chartRendered) return;
    const canvas = document.getElementById('sin-chart');
    if (!canvas) return;

    // Contar interacciones por aditivo
    const counts = {};
    DB.interacciones.forEach(i => {
      const id1 = i.aditivo_1_id || (i.aditivo_1 && i.aditivo_1.id);
      const id2 = i.aditivo_2_id || (i.aditivo_2 && i.aditivo_2.id);
      const n1 = i.aditivo_1 && i.aditivo_1.nombre ? i.aditivo_1.nombre : `Aditivo ${id1}`;
      const n2 = i.aditivo_2 && i.aditivo_2.nombre ? i.aditivo_2.nombre : `Aditivo ${id2}`;
      counts[n1] = (counts[n1] || 0) + 1;
      counts[n2] = (counts[n2] || 0) + 1;
    });

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10);

    if (typeof Chart === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
      script.onload = () => this._drawTopChart(canvas, sorted);
      document.head.appendChild(script);
    } else {
      this._drawTopChart(canvas, sorted);
    }
    this._chartRendered = true;
  },

  _drawTopChart(canvas, data) {
    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: data.map(d => d[0]),
        datasets: [{
          label: 'Interacciones',
          data: data.map(d => d[1]),
          backgroundColor: data.map((_, i) => i < 3 ? '#467375' : i < 6 ? '#5B9C7A' : '#B07820')
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { beginAtZero: true, title: { display: true, text: 'N° de interacciones' } }
        }
      }
    });
  },

  renderList(list, filter) {
    const target = document.getElementById('sin-results');
    if (!list.length) {
      target.innerHTML = Utils.emptyState('No hay interacciones en esta categoría', '∅');
      return;
    }

    // Limitar a 50 para performance
    const shown = list.slice(0, 50);

    let html = `<div class="card"><div class="card-title">${list.length} interacciones${filter ? ' · ' + filter : ''}${list.length > 50 ? ' (mostrando 50)' : ''}</div>`;

    if (!filter || filter === 'sinergia') {
      const sin = shown.filter(i => (i.tipo || '').toLowerCase().includes('sinerg'));
      if (sin.length) {
        html += `<h4 style="color:var(--lacteo-2);margin-top:0.5rem">Sinergias positivas</h4>`;
        html += sin.map(i => this._renderItem(i, 'sinergia')).join('');
      }
    }

    if (!filter || filter === 'antagonismo') {
      const ant = shown.filter(i => (i.tipo || '').toLowerCase().includes('antag') || (i.tipo || '').toLowerCase().includes('incompat'));
      if (ant.length) {
        html += `<h4 style="color:var(--danger);margin-top:1rem">Antagonismos / incompatibilidades</h4>`;
        html += ant.map(i => this._renderItem(i, 'incompat')).join('');
      }
    }

    if (!filter) {
      const neu = shown.filter(i => !(i.tipo || '').toLowerCase().includes('sinerg') && !(i.tipo || '').toLowerCase().includes('antag') && !(i.tipo || '').toLowerCase().includes('incompat'));
      if (neu.length) {
        html += `<h4 style="color:var(--ink-3);margin-top:1rem">Neutrales / condicionadas</h4>`;
        html += neu.map(i => this._renderItem(i, 'neutral')).join('');
      }
    }

    html += '</div>';
    target.innerHTML = html;
  },

  _renderItem(i, type) {
    const a1 = i.aditivo_1 || {};
    const a2 = i.aditivo_2 || {};
    const nombre1 = a1.nombre || `Aditivo #${i.aditivo_1_id || '?'}`;
    const nombre2 = a2.nombre || `Aditivo #${i.aditivo_2_id || '?'}`;
    const e1 = a1.codigo_e || a1.e_europa || '';
    const e2 = a2.codigo_e || a2.e_europa || '';
    const efecto = i.efecto || '';
    const mecanismo = i.mecanismo || '';
    const intensidad = i.intensidad || '';

    if (type === 'sinergia') {
      return `<div class="sinergia-item">
        <div class="sinergia-combo">${Utils.escapeHtml(nombre1)} ${e1 ? Utils.codeTag(e1, 'e-num') : ''} + ${Utils.escapeHtml(nombre2)} ${e2 ? Utils.codeTag(e2, 'e-num') : ''}</div>
        <div class="sinergia-mec">${Utils.escapeHtml(efecto)}</div>
        ${mecanismo ? `<div class="sinergia-mec" style="font-size:0.78rem;color:var(--ink-3)">${Utils.escapeHtml(mecanismo)}</div>` : ''}
        ${intensidad ? `<div class="sinergia-efecto">Intensidad: ${Utils.escapeHtml(intensidad)}</div>` : ''}
      </div>`;
    } else if (type === 'incompat') {
      return `<div class="incompat-item">
        <div class="incompat-title">${Utils.escapeHtml(nombre1)} ${e1 ? Utils.codeTag(e1, 'e-num') : ''} × ${Utils.escapeHtml(nombre2)} ${e2 ? Utils.codeTag(e2, 'e-num') : ''}</div>
        <div class="text-sm">${Utils.escapeHtml(efecto)}</div>
        ${mecanismo ? `<div class="text-xs text-muted" style="margin-top:4px">${Utils.escapeHtml(mecanismo)}</div>` : ''}
        ${intensidad ? `<div class="text-xs" style="margin-top:4px;color:var(--danger)">Intensidad: ${Utils.escapeHtml(intensidad)}</div>` : ''}
      </div>`;
    } else {
      return `<div class="callout callout-info" style="margin-bottom:0.5rem">
        <strong>${Utils.escapeHtml(nombre1)}</strong> ${e1 ? Utils.codeTag(e1, 'e-num') : ''} + <strong>${Utils.escapeHtml(nombre2)}</strong> ${e2 ? Utils.codeTag(e2, 'e-num') : ''}<br>
        <span class="text-sm">${Utils.escapeHtml(efecto)}</span>
      </div>`;
    }
  }
};
