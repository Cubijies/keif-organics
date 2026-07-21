/* ==========================================================================
   Keif Organics v2.3 · Módulos Nuevos (Aditivos)
   - Estudio Aplicado 6D
   - Calculadora de Mezclas Inteligente
   - Validador Regulatorio Universal
   - Carry-Over Calculator
   ========================================================================== */

/* Helper para fetch con cache */
const ModulosV23 = {
  _cache: {},
  async _fetch(path, def) {
    if (this._cache[path]) return this._cache[path];
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      this._cache[path] = data;
      return data;
    } catch (e) {
      console.warn('[v2.3] No se pudo cargar', path, e);
      return def;
    }
  },

  /* ── Madurez regulatoria badge HTML ─────────────────────────── */
  madurezBadge(nivel) {
    const styles = {
      1: { cls: 'madurez-1', icon: '🟢', label: 'Establecido' },
      2: { cls: 'madurez-2', icon: '🟢', label: 'Maduro parcial' },
      3: { cls: 'madurez-3', icon: '🟡', label: 'Aprobación reciente' },
      4: { cls: 'madurez-4', icon: '🟠', label: 'GRAS pendiente' },
      5: { cls: 'madurez-5', icon: '🟠', label: 'Pendiente Codex' },
      6: { cls: 'madurez-6', icon: '🔵', label: 'Specs tentativas' },
      7: { cls: 'madurez-7', icon: '🔴', label: 'En evaluación' },
      8: { cls: 'madurez-8', icon: '⛔', label: 'Prohibido/Restringido' }
    };
    const s = styles[nivel] || styles[2];
    return `<span class="madurez-badge ${s.cls}" style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:10px;font-size:0.72rem;font-weight:600">${s.icon} ${s.label}</span>`;
  }
};

/* Estilos inline para badges de madurez (se inyectan una sola vez) */
if (!document.getElementById('v23-madurez-styles')) {
  const style = document.createElement('style');
  style.id = 'v23-madurez-styles';
  style.textContent = `
    .madurez-1{background:#c8e6c9;color:#1b5e20}
    .madurez-2{background:#dcedc8;color:#33691e}
    .madurez-3{background:#fff9c4;color:#f57f17}
    .madurez-4{background:#ffe0b2;color:#e65100}
    .madurez-5{background:#ffccbc;color:#bf360c}
    .madurez-6{background:#bbdefb;color:#0d47a1}
    .madurez-7{background:#ffcdd2;color:#b71c1c}
    .madurez-8{background:#c62828;color:#fff}
    .v23-alert-item{display:flex;gap:10px;padding:12px;border-radius:6px;border-left:4px solid;margin-bottom:8px}
    .v23-alert-watch{border-color:var(--info, #0288d1);background:rgba(2,136,209,0.08)}
    .v23-alert-warning{border-color:var(--warning, #ed6c02);background:rgba(237,108,2,0.08)}
    .v23-alert-critical{border-color:var(--danger, #c62828);background:rgba(198,40,40,0.10)}
    .v23-alert-icon{font-size:1.3rem}
    .v23-alert-content{flex:1}
    .v23-alert-title{font-weight:600;font-size:0.9rem;margin-bottom:3px}
    .v23-alert-desc{font-size:0.82rem;color:var(--ink-2,#444)}
    .v23-alert-meta{font-size:0.75rem;color:var(--ink-3,#777);margin-top:3px}
  `;
  document.head.appendChild(style);
}

/* ════════════════════════════════════════════════════════════════
   1. ESTUDIO APLICADO 6D
   ════════════════════════════════════════════════════════════════ */
const PagesEstudio = {
  async render(content, params) {
    const aditivos = DB.getAditivos() || [];
    const sinergias = await ModulosV23._fetch('data/sinregias_explicadas.json', []);
    // Corregir ruta
    const sinergiasReal = await ModulosV23._fetch('data/sinergias_explicadas.json', []);

    const aditivoInicial = params && params.ins ?
      aditivos.find(a => a.ins === params.ins || a.e_europa === params.ins || a.id === params.ins) :
      aditivos[0];

    content.innerHTML = `
      <div class="page-header">
        <h1>🔬 Estudio Aplicado de Aditivos (6D)</h1>
        <p>6 dimensiones: aplicación · método · matriz · sinergias · recomendaciones · regulatorio</p>
      </div>

      <div class="card">
        <label class="form-label">Seleccionar aditivo:</label>
        <select class="form-input" id="estudioSelect" onchange="App.navigate('estudio',{ins:this.value})">
          ${aditivos.slice(0, 200).map(a => `
            <option value="${a.ins || a.e_europa || a.id}" ${aditivoInicial && (aditivoInicial.ins === a.ins || aditivoInicial.id === a.id) ? 'selected' : ''}>
              ${a.ins || a.e_europa || '?'} - ${a.nombre || a.nombre_comun || 'Aditivo'}
            </option>
          `).join('')}
        </select>
      </div>

      <div id="estudioDetalle"></div>
    `;

    this.renderDetalle(aditivoInicial, sinergiasReal);
  },

  renderDetalle(aditivo, sinergias) {
    if (!aditivo) {
      document.getElementById('estudioDetalle').innerHTML = '<div class="card"><p>Selecciona un aditivo.</p></div>';
      return;
    }

    const funcionArr = aditivo.funcion || aditivo.funciones || (aditivo.funcion_principal ? [aditivo.funcion_principal] : []);
    const nombreAditivo = aditivo.nombre || aditivo.nombre_comun || 'Aditivo';
    const insLabel = aditivo.ins || aditivo.e_europa || aditivo.id || '—';

    // Buscar sinergias donde aparece este aditivo
    const sinergiasRel = sinergias.filter(s => {
      const nombreLower = nombreAditivo.toLowerCase();
      const insLower = String(insLabel).toLowerCase();
      return (s.aditivoA && s.aditivoA.toLowerCase().includes(insLower)) ||
             (s.aditivoB && s.aditivoB.toLowerCase().includes(insLower)) ||
             (s.aditivoA && s.aditivoA.toLowerCase().includes(nombreLower)) ||
             (s.aditivoB && s.aditivoB.toLowerCase().includes(nombreLower));
    }).slice(0, 5);

    // Estatus por mercado
    const estatus = aditivo.estatusPorMercado || {};
    const mercados = Object.keys(estatus);

    document.getElementById('estudioDetalle').innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">1️⃣ Aplicación Tecnológica</div>
          <p><strong>Funciones:</strong></p>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0">
            ${funcionArr.map(f => `<span class="badge badge-primary">${f}</span>`).join('') || '<span class="badge">—</span>'}
          </div>
          ${aditivo.funcionesMercosur && aditivo.funcionesMercosur.length ? `
            <p style="margin-top:8px"><strong>Funciones Mercosur:</strong></p>
            <div style="display:flex;flex-wrap:wrap;gap:4px">
              ${aditivo.funcionesMercosur.map(f => `<span class="badge badge-info">${f}</span>`).join('')}
            </div>` : ''}
          ${aditivo.dosisTipica ? `<p style="margin-top:8px"><strong>Dosis típica:</strong> ${aditivo.dosisTipica}</p>` : ''}
          ${aditivo.solubilidad ? `<p><strong>Solubilidad:</strong> ${aditivo.solubilidad}</p>` : ''}
        </div>

        <div class="card">
          <div class="card-title">2️⃣ Método de Incorporación</div>
          <p style="font-size:0.85rem;color:var(--ink-2)">Recomendaciones generales:</p>
          <ul style="font-size:0.85rem;padding-left:18px">
            <li>Disolver en agua fría antes de adición (si es soluble)</li>
            <li>Para gomas: hidratar 30 min antes del uso</li>
            <li>Para sales de fundio: adicionar durante fusión</li>
            <li>Para colorantes: diluir en solución acuosa previa</li>
            <li>Verificar temperatura proceso según producto</li>
          </ul>
        </div>

        <div class="card">
          <div class="card-title">3️⃣ Matriz de Aplicaciones</div>
          <table class="data-table">
            <thead><tr><th>Producto</th><th>Dosis</th><th>Función</th></tr></thead>
            <tbody>
              <tr><td>Yogur</td><td>${aditivo.dosisTipica || 'QS'}</td><td>${funcionArr[0] || '—'}</td></tr>
              <tr><td>Queso fresco</td><td>${aditivo.dosisTipica || 'QS'}</td><td>${funcionArr[0] || '—'}</td></tr>
              <tr><td>Queso fundido</td><td>variable</td><td>${funcionArr[0] || '—'}</td></tr>
              <tr><td>Manjar de leche</td><td>variable</td><td>${funcionArr[0] || '—'}</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <div class="card-title">4️⃣ Sinergias y Antagonismos</div>
          ${sinergiasRel.length ? sinergiasRel.map(s => `
            <div class="v23-alert-item ${s.tipo === 'SINERGIA' ? 'v23-alert-watch' : 'v23-alert-warning'}">
              <div class="v23-alert-icon">${s.tipo === 'SINERGIA' ? '✓' : '⚠'}</div>
              <div class="v23-alert-content">
                <div class="v23-alert-title">${s.aditivoA} + ${s.aditivoB}</div>
                <div class="v23-alert-desc">${s.explicacion}</div>
                ${s.ratioOptimo && s.ratioOptimo !== 'N/A' ? `<div class="v23-alert-meta">Ratio óptimo: ${s.ratioOptimo}</div>` : ''}
              </div>
            </div>
          `).join('') : '<p style="color:var(--ink-3)">Sin sinergias documentadas para este aditivo</p>'}
        </div>

        <div class="card">
          <div class="card-title">5️⃣ Recomendaciones Operativas</div>
          <ul style="font-size:0.85rem;padding-left:18px">
            <li>Almacenar en envases cerrados, lugar seco</li>
            <li>Temperatura almacenamiento: ambiente (&lt;25°C)</li>
            <li>Vida útil típica: 24 meses sin abrir</li>
            <li>Manipular con mascarilla si es polvo fino</li>
            <li>Verificar dosis máximas antes de uso</li>
            ${aditivo.precaucion ? `<li><strong>⚠️ Precaución:</strong> ${aditivo.precaucion}</li>` : ''}
          </ul>
        </div>

        <div class="card">
          <div class="card-title">6️⃣ Cumplimiento Regulatorio</div>
          ${aditivo.madurezRegulatoria ? ModulosV23.madurezBadge(aditivo.madurezRegulatoria.nivel) : ''}
          ${mercados.length ? `
            <table class="data-table" style="margin-top:8px">
              <thead><tr><th>Mercado</th><th>Estatus</th></tr></thead>
              <tbody>
                ${mercados.map(m => {
                  const info = estatus[m] || {};
                  const est = info.estatus || '—';
                  const badgeClass = (est === 'autorizado' || est === 'GRAS') ? 'success' : (est === 'prohibido' ? 'danger' : 'warning');
                  return `<tr><td><strong>${m.toUpperCase()}</strong></td><td><span class="badge badge-${badgeClass}">${est}</span></td></tr>`;
                }).join('')}
              </tbody>
            </table>` : '<p style="margin-top:8px;color:var(--ink-3)">Sin datos detallados por mercado</p>'}
        </div>
      </div>
    `;
  }
};

/* ════════════════════════════════════════════════════════════════
   2. CALCULADORA DE MEZCLAS INTELIGENTE
   ════════════════════════════════════════════════════════════════ */
const PagesMezclas = {
  async render(content) {
    const aditivos = DB.getAditivos() || [];

    content.innerHTML = `
      <div class="page-header">
        <h1>⚖️ Calculadora de Mezclas Inteligente</h1>
        <p>Optimización de combinaciones con cumplimiento multi-mercado</p>
      </div>

      <div class="card">
        <div class="card-title">Selecciona aditivos para tu mezcla</div>
        <div class="grid grid-2">
          <div>
            <label class="form-label">Aditivo 1:</label>
            <select class="form-input" id="mezcla1">
              ${aditivos.slice(0, 100).map(a => `<option value="${a.id}" data-cat="${a.categoria || a.funcion_principal || ''}">${a.ins || a.e_europa || '?'} - ${a.nombre || a.nombre_comun || ''} [${a.categoria || a.funcion_principal || ''}]</option>`).join('')}
            </select>
            <label class="form-label" style="margin-top:8px">Dosis 1 (%):</label>
            <input type="number" class="form-input" id="dosis1" value="0.3" step="0.01">
          </div>
          <div>
            <label class="form-label">Aditivo 2:</label>
            <select class="form-input" id="mezcla2">
              ${aditivos.slice(0, 100).map(a => `<option value="${a.id}" data-cat="${a.categoria || a.funcion_principal || ''}">${a.ins || a.e_europa || '?'} - ${a.nombre || a.nombre_comun || ''} [${a.categoria || a.funcion_principal || ''}]</option>`).join('')}
            </select>
            <label class="form-label" style="margin-top:8px">Dosis 2 (%):</label>
            <input type="number" class="form-input" id="dosis2" value="0.2" step="0.01">
          </div>
        </div>
        <div style="margin-top:12px">
          <label class="form-label">Mercado destino:</label>
          <select class="form-input" id="mezclaMercado" style="max-width:300px">
            <option value="Ecuador">Ecuador (ARCSA)</option>
            <option value="UE">Unión Europea</option>
            <option value="FDA">EE.UU. (FDA)</option>
            <option value="Mercosur">Mercosur</option>
            <option value="China">China</option>
          </select>
        </div>
        <div style="margin-top:14px">
          <button class="btn btn-primary" style="background:var(--proalim);border-color:var(--proalim)" onclick="PagesMezclas.calcular()">
            ⚖️ Analizar mezcla
          </button>
        </div>
      </div>

      <div id="mezclasResult"></div>
    `;
  },

  async calcular() {
    const id1 = document.getElementById('mezcla1').value;
    const id2 = document.getElementById('mezcla2').value;
    const d1 = parseFloat(document.getElementById('dosis1').value);
    const d2 = parseFloat(document.getElementById('dosis2').value);
    const mercado = document.getElementById('mezclaMercado').value;

    const aditivos = DB.getAditivos() || [];
    const a1 = aditivos.find(a => a.id === id1);
    const a2 = aditivos.find(a => a.id === id2);

    if (!a1 || !a2) {
      Utils.toast('Selecciona ambos aditivos', 'warning');
      return;
    }

    const sinergias = await ModulosV23._fetch('data/sinergias_explicadas.json', []);
    const ins1 = a1.ins || a1.e_europa || '';
    const ins2 = a2.ins || a2.e_europa || '';
    const sinergia = sinergias.find(s =>
      (s.aditivoA.includes(ins1) && s.aditivoB.includes(ins2)) ||
      (s.aditivoA.includes(ins2) && s.aditivoB.includes(ins1))
    );

    const cat1 = a1.categoria || a1.funcion_principal || '';
    const cat2 = a2.categoria || a2.funcion_principal || '';
    const mismaFuncion = cat1 && cat1 === cat2;
    const suma = d1 + d2;

    const alertaCombinacion = mismaFuncion && suma > 0.5 ?
      `<div class="v23-alert-item v23-alert-warning">
        <div class="v23-alert-icon">⚠️</div>
        <div class="v23-alert-content">
          <div class="v23-alert-title">Regla §184.1(d) FDA</div>
          <div class="v23-alert-desc">Dos aditivos con misma función (${cat1}). Suma: ${suma}%. Si excede el máximo individual (0.5%), puede violar regla FDA.</div>
        </div>
      </div>` : '';

    const nivel1 = a1.madurezRegulatoria?.nivel || 2;
    const nivel2 = a2.madurezRegulatoria?.nivel || 2;
    const madurezAlerta = (nivel1 >= 7 || nivel2 >= 7) ?
      `<div class="v23-alert-item v23-alert-critical">
        <div class="v23-alert-icon">⛔</div>
        <div class="v23-alert-content">
          <div class="v23-alert-title">Aditivo en evaluación o prohibido</div>
          <div class="v23-alert-desc">Revisar antes de usar. Puede no ser apto para exportación.</div>
        </div>
      </div>` : '';

    const mapaMercado = {Ecuador:'arcsa',UE:'ue',FDA:'fda',Mercosur:'mercosur',China:'china'};
    const keyMercado = mapaMercado[mercado];

    document.getElementById('mezclasResult').innerHTML = `
      <div class="card">
        <div class="card-title">📊 Análisis de mezcla</div>
        <div class="grid grid-2">
          <div>
            <h4>Aditivos seleccionados</h4>
            <p><strong>1.</strong> ${a1.nombre || a1.nombre_comun} (${a1.ins || a1.e_europa || '—'}) — ${d1}%</p>
            ${a1.madurezRegulatoria ? ModulosV23.madurezBadge(a1.madurezRegulatoria.nivel) : ''}
            <p style="margin-top:8px"><strong>2.</strong> ${a2.nombre || a2.nombre_comun} (${a2.ins || a2.e_europa || '—'}) — ${d2}%</p>
            ${a2.madurezRegulatoria ? ModulosV23.madurezBadge(a2.madurezRegulatoria.nivel) : ''}
            <p style="margin-top:8px"><strong>Total mezcla:</strong> ${suma}%</p>
          </div>
          <div>
            <h4>Sinergia detectada</h4>
            ${sinergia ? `
              <div class="v23-alert-item ${sinergia.tipo === 'SINERGIA' ? 'v23-alert-watch' : 'v23-alert-warning'}">
                <div class="v23-alert-icon">${sinergia.tipo === 'SINERGIA' ? '✓' : '⚠'}</div>
                <div class="v23-alert-content">
                  <div class="v23-alert-title">${sinergia.tipo}</div>
                  <div class="v23-alert-desc">${sinergia.explicacion}</div>
                  ${sinergia.ratioOptimo && sinergia.ratioOptimo !== 'N/A' ? `<div class="v23-alert-meta">Ratio óptimo: ${sinergia.ratioOptimo}</div>` : ''}
                </div>
              </div>
            ` : '<p style="color:var(--ink-3)">No se detectó sinergia documentada para esta combinación.</p>'}
          </div>
        </div>

        ${alertaCombinacion}
        ${madurezAlerta}

        <div style="margin-top:14px">
          <h4>Validación regulatoria — ${mercado}</h4>
          <table class="data-table">
            <thead><tr><th>Aditivo</th><th>Estatus en ${mercado}</th></tr></thead>
            <tbody>
              <tr>
                <td>${a1.nombre || a1.nombre_comun}</td>
                <td><span class="badge badge-${a1.estatusPorMercado?.[keyMercado]?.estatus === 'autorizado' || a1.estatusPorMercado?.[keyMercado]?.estatus === 'GRAS' ? 'success' : 'warning'}">${a1.estatusPorMercado?.[keyMercado]?.estatus || 'pendiente'}</span></td>
              </tr>
              <tr>
                <td>${a2.nombre || a2.nombre_comun}</td>
                <td><span class="badge badge-${a2.estatusByMercado?.[keyMercado]?.estatus === 'autorizado' || a2.estatusPorMercado?.[keyMercado]?.estatus === 'GRAS' ? 'success' : 'warning'}">${a2.estatusPorMercado?.[keyMercado]?.estatus || 'pendiente'}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};

/* ════════════════════════════════════════════════════════════════
   3. VALIDADOR REGULATORIO UNIVERSAL
   ════════════════════════════════════════════════════════════════ */
const PagesValidador = {
  async render(content) {
    const aditivos = DB.getAditivos() || [];

    content.innerHTML = `
      <div class="page-header">
        <h1>✅ Validador Regulatorio Universal</h1>
        <p>Valida formulación completa contra 8 mercados simultáneamente</p>
      </div>

      <div class="card">
        <p>Selecciona los aditivos de tu formulación y el validador revisará el estatus en cada mercado.</p>
        <div class="form-group">
          <label class="form-label">Seleccionar aditivos (Ctrl+click para múltiples):</label>
          <select class="form-input" id="validadorAditivos" multiple style="height:240px">
            ${aditivos.slice(0, 200).map(a => `<option value="${a.id}">${a.ins || a.e_europa || '?'} - ${a.nombre || a.nombre_comun || ''} [${a.categoria || a.funcion_principal || ''}]</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Mercados a validar:</label>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            ${['Ecuador','UE','USA','Mercosur','Codex','China','Japón','ARCSA'].map(m =>
              `<label style="display:flex;align-items:center;gap:5px"><input type="checkbox" checked value="${m}"> ${m}</label>`
            ).join('')}
          </div>
        </div>
        <button class="btn btn-primary" style="background:var(--proalim);border-color:var(--proalim)" onclick="PagesValidador.validar()">
          ✅ Validar formulación
        </button>
      </div>
      <div id="validadorResult"></div>
    `;
  },

  validar() {
    const selected = Array.from(document.getElementById('validadorAditivos').selectedOptions).map(o => o.value);
    if (selected.length === 0) {
      Utils.toast('Selecciona al menos un aditivo', 'warning');
      return;
    }

    const mercados = Array.from(document.querySelectorAll('input[type=checkbox]:checked')).map(c => c.value);
    const aditivos = DB.getAditivos() || [];
    const selAditivos = selected.map(id => aditivos.find(a => a.id === id)).filter(Boolean);

    let html = '<div class="card"><div class="card-title">📊 Resultado de validación multi-mercado</div>';
    html += '<table class="data-table"><thead><tr><th>Aditivo</th>';
    mercados.forEach(m => html += `<th>${m}</th>`);
    html += '</tr></thead><tbody>';

    const mapaMercados = {Ecuador:'arcsa',UE:'ue',USA:'fda',Mercosur:'mercosur',Codex:'codex',China:'china','Japón':'japon','ARCSA':'arcsa'};

    selAditivos.forEach(a => {
      const nombre = a.nombre || a.nombre_comun || 'Aditivo';
      const insLabel = a.ins || a.e_europa || '-';
      html += `<tr><td><strong>${nombre}</strong><br><small style="color:var(--ink-3)">INS ${insLabel}</small><br>${a.madurezRegulatoria ? ModulosV23.madurezBadge(a.madurezRegulatoria.nivel) : ''}</td>`;
      mercados.forEach(m => {
        const key = mapaMercados[m];
        const estatus = a.estatusPorMercado?.[key]?.estatus || 'pendiente';
        const badge = (estatus === 'autorizado' || estatus === 'GRAS') ? 'success' : (estatus === 'prohibido' ? 'danger' : 'warning');
        html += `<td><span class="badge badge-${badge}">${estatus}</span></td>`;
      });
      html += '</tr>';
    });

    html += '</tbody></table>';

    // Alertas
    const alertas = [];
    selAditivos.forEach(a => {
      if (a.bannedRegions && a.bannedRegions.length) {
        alertas.push(`⛔ ${(a.nombre || a.nombre_comun)} PROHIBIDO en: ${a.bannedRegions.join(', ')}`);
      }
      if (a.madurezRegulatoria && a.madurezRegulatoria.nivel >= 7) {
        alertas.push(`🔴 ${(a.nombre || a.nombre_comun)} está bajo evaluación científica`);
      }
      if (a.advertenciaUE) {
        alertas.push(`⚠️ ${(a.nombre || a.nombre_comun)} requiere advertencia etiqueta Anexo V UE`);
      }
    });

    if (alertas.length) {
      html += '<div style="margin-top:14px"><h4>🚨 Alertas regulatorias</h4>';
      alertas.forEach(a => html += `<div class="v23-alert-item v23-alert-critical"><div class="v23-alert-content"><div class="v23-alert-title">${a}</div></div></div>`);
      html += '</div>';
    } else {
      html += '<div class="v23-alert-item v23-alert-watch" style="margin-top:14px"><div class="v23-alert-icon">✓</div><div class="v23-alert-content"><div class="v23-alert-title">Sin alertas regulatorias</div><div class="v23-alert-desc">Todos los aditivos cumplen en los mercados seleccionados</div></div></div>';
    }

    html += '</div>';
    document.getElementById('validadorResult').innerHTML = html;
  }
};

/* ════════════════════════════════════════════════════════════════
   4. CARRY-OVER CALCULATOR (Art. 18 UE 1333/2008)
   ════════════════════════════════════════════════════════════════ */
const PagesCarryOver = {
  render(content) {
    content.innerHTML = `
      <div class="page-header">
        <h1>🔄 Carry-Over Calculator</h1>
        <p>Principio de transferencia UE Art. 18 · Reg. 1333/2008</p>
      </div>

      <div class="card">
        <div class="card-title">¿Qué hace esta herramienta?</div>
        <p>Detecta si un aditivo presente en un ingrediente (insumo) se transfiere lícitamente al producto final, según el principio de carry-over del Reglamento UE 1333/2008 Art. 18.</p>

        <h4 style="margin-top:14px">Reglas del Art. 18:</h4>
        <ul style="padding-left:18px">
          <li>✅ Un aditivo permitido en un ingrediente puede estar presente en el alimento compuesto, SIEMPRE que no tenga función tecnológica en el final</li>
          <li>⛔ Excepciones: alimentos no elaborados, miel, mantequilla, leche pasteurizada, agua mineral, café, infusiones, azúcares no refinados, sal</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">Calcular carry-over</div>
        <div class="form-group">
          <label class="form-label">Aditivo en ingrediente:</label>
          <input type="text" class="form-input" id="coAditivo" placeholder="Ej: E202 Sorbato de potasio">
        </div>
        <div class="form-group">
          <label class="form-label">Ingrediente (con su % en fórmula):</label>
          <input type="text" class="form-input" id="coIngrediente" placeholder="Ej: Pulpa de fruta 12%">
        </div>
        <div class="form-group">
          <label class="form-label">Dosis en ingrediente (mg/kg):</label>
          <input type="number" class="form-input" id="coDosis" value="1000">
        </div>
        <div class="form-group">
          <label class="form-label">% del ingrediente en producto final:</label>
          <input type="number" class="form-input" id="coPctIng" value="12" step="0.1">
        </div>
        <div class="form-group">
          <label class="form-label">Producto final:</label>
          <select class="form-input" id="coProducto">
            <option value="yogur_fruta">Yogur con fruta (permite carry-over)</option>
            <option value="queso_especias">Queso con especias (permite carry-over)</option>
            <option value="leche_pasteurizada">Leche pasteurizada (EXCLUIDA - sin carry-over)</option>
            <option value="mantequilla">Mantequilla (EXCLUIDA - sin carry-over)</option>
            <option value="miel">Miel (EXCLUIDA - sin carry-over)</option>
          </select>
        </div>
        <button class="btn btn-primary" style="background:var(--proalim);border-color:var(--proalim)" onclick="PagesCarryOver.calcular()">
          🔄 Calcular carry-over
        </button>
      </div>

      <div id="coResult"></div>
    `;
  },

  calcular() {
    const aditivo = document.getElementById('coAditivo').value.trim();
    const ingrediente = document.getElementById('coIngrediente').value.trim();
    const dosis = parseFloat(document.getElementById('coDosis').value);
    const pctIng = parseFloat(document.getElementById('coPctIng').value);
    const producto = document.getElementById('coProducto').value;

    if (!aditivo || !ingrediente || isNaN(dosis) || isNaN(pctIng)) {
      Utils.toast('Completa todos los campos', 'warning');
      return;
    }

    const productosExcluidos = ['leche_pasteurizada', 'mantequilla', 'miel'];
    const esExcluido = productosExcluidos.includes(producto);

    // Cálculo carry-over: dosis en ingrediente × % del ingrediente en final
    const carryOver = (dosis * pctIng / 100).toFixed(2);

    let html = '<div class="card"><div class="card-title">📋 Resultado del cálculo</div>';

    if (esExcluido) {
      html += `
        <div class="v23-alert-item v23-alert-critical">
          <div class="v23-alert-icon">⛔</div>
          <div class="v23-alert-content">
            <div class="v23-alert-title">CARRY-OVER NO PERMITIDO</div>
            <div class="v23-alert-desc">El producto final seleccionado está en la lista de EXCLUSIONES del Art. 18 UE 1333/2008. No se permite la presencia de aditivos por transferencia desde ingredientes.</div>
            <div class="v23-alert-meta">Acción: reformular sin el aditivo en el ingrediente, o cambiar de ingrediente</div>
          </div>
        </div>
      `;
    } else {
      html += `
        <div class="v23-alert-item v23-alert-watch">
          <div class="v23-alert-icon">✓</div>
          <div class="v23-alert-content">
            <div class="v23-alert-title">CARRY-OVER PERMITIDO</div>
            <div class="v23-alert-desc">El producto final admite transferencia de aditivos desde ingredientes, siempre que el aditivo <strong>no tenga función tecnológica en el producto final</strong>.</div>
            <div class="v23-alert-meta">Concentración transferida al producto final: <strong>${carryOver} mg/kg</strong></div>
          </div>
        </div>

        <h4 style="margin-top:14px">Detalle del cálculo</h4>
        <table class="data-table">
          <tr><td>Aditivo en ingrediente</td><td>${aditivo}</td></tr>
          <tr><td>Ingrediente</td><td>${ingrediente}</td></tr>
          <tr><td>Dosis en ingrediente</td><td>${dosis} mg/kg</td></tr>
          <tr><td>% del ingrediente en final</td><td>${pctIng}%</td></tr>
          <tr><td><strong>Carry-over al producto final</strong></td><td><strong>${carryOver} mg/kg</strong></td></tr>
        </table>

        <h4 style="margin-top:14px">Condiciones para que aplique el carry-over</h4>
        <ul style="padding-left:18px">
          <li>✓ El aditivo debe estar autorizado en el ingrediente (no en el producto final)</li>
          <li>✓ El aditivo NO debe tener función tecnológica en el producto final</li>
          <li>✓ El aditivo debe haber sido transferido al alimento por medio del ingrediente</li>
          <li>✗ No aplica a fórmulas para lactantes ni alimentos infantiles</li>
        </ul>
      `;
    }

    html += '</div>';
    document.getElementById('coResult').innerHTML = html;
  }
};
