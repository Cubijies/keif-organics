/* ==========================================================================
   Keif Organics · pages/aditivos.js — BD de 55 aditivos
   ========================================================================== */

const PagesAditivos = {

  render(container, params) {
    const cat = params.cat || '';
    const q = params.q || '';

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Base de datos · 55 aditivos × 49 campos</div>
        <h1 class="page-title">Aditivos alimentarios lácteos</h1>
        <p class="page-desc">Catálogo completo de los 55 aditivos con datos ecuatorianos reales: dosis INEN específicas, precios nacionalizados, certificaciones Halal/Kosher/Non-GMO/Vegan, proveedores, aranceles NANDINA y regulación ARCSA.</p>
      </div>

      <!-- Filtros -->
      <div class="card" style="margin-bottom:1rem">
        <div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:flex-end">
          <div style="flex:1;min-width:240px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Buscar</label>
            <input type="search" id="ad-search" class="input" placeholder="Nombre, E-number, CAS, función…" value="${Utils.escapeHtml(q)}">
          </div>
          <div style="min-width:200px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Categoría funcional</label>
            <select id="ad-cat" class="input">
              <option value="">Todas las categorías</option>
            </select>
          </div>
          <div style="min-width:160px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Filtro ARCSA</label>
            <select id="ad-arcsa" class="input">
              <option value="">Todos</option>
              <option value="SI">Autorizados ARCSA</option>
              <option value="NO">No autorizados / restringidos</option>
            </select>
          </div>
          <button class="btn btn-ghost" onclick="PagesAditivos.clearFilters()">Limpiar</button>
        </div>
      </div>

      <!-- Resultado -->
      <div id="ad-results"></div>
    `;

    // Llenar categorías
    const cats = DB.getCategorias();
    const catSelect = document.getElementById('ad-cat');
    Object.keys(cats).sort().forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = `${c} (${cats[c].length})`;
      if (c === cat) opt.selected = true;
      catSelect.appendChild(opt);
    });

    // Event listeners
    document.getElementById('ad-search').addEventListener('input',
      Utils.debounce(() => this.applyFilters(), 250));
    document.getElementById('ad-cat').addEventListener('change', () => this.applyFilters());
    document.getElementById('ad-arcsa').addEventListener('change', () => this.applyFilters());

    this.applyFilters();
  },

  applyFilters() {
    const search = document.getElementById('ad-search').value.toLowerCase().trim();
    const cat = document.getElementById('ad-cat').value;
    const arcsa = document.getElementById('ad-arcsa').value;

    let filtered = DB.aditivos.slice();

    if (cat) {
      filtered = filtered.filter(a => a.funcion_principal === cat);
    }
    if (arcsa) {
      filtered = filtered.filter(a =>
        (a.arcsa_autorizado || '').toUpperCase().startsWith(arcsa)
      );
    }
    if (search) {
      filtered = filtered.filter(a => {
        const fields = [
          a.nombre, a.nombre_quimico, a.sinonimos, a.nombre_ingles,
          a.e_europa, a.sin_codex, a.cas,
          a.funcion_principal, a.funciones_secundarias,
          a.observaciones_ec
        ].filter(Boolean).join(' ').toLowerCase();
        return fields.includes(search);
      });
    }

    this.renderResults(filtered);
  },

  clearFilters() {
    document.getElementById('ad-search').value = '';
    document.getElementById('ad-cat').value = '';
    document.getElementById('ad-arcsa').value = '';
    this.applyFilters();
  },

  renderResults(list) {
    const target = document.getElementById('ad-results');
    if (!list.length) {
      target.innerHTML = Utils.emptyState('No se encontraron aditivos con los filtros aplicados', '∅');
      return;
    }

    const rows = list.map(a => {
      const precio = a.precio_nacionalizado_ec_usd_kg
        ? `$${Utils.formatNumber(a.precio_nacionalizado_ec_usd_kg)} /kg`
        : '—';
      const arcsaBadge = (a.arcsa_autorizado || '').toUpperCase().startsWith('SI')
        ? Utils.badge('ARCSA: Sí', 'ok')
        : Utils.badge('ARCSA: ' + (a.arcsa_autorizado || '?'), 'warn');
      const eBadge = a.e_europa ? Utils.codeTag(a.e_europa, 'e-num') : '';

      return `<tr style="cursor:pointer" onclick="App.navigate('aditivo',{id:${a.id}})">
        <td>${eBadge}</td>
        <td><strong>${Utils.escapeHtml(a.nombre || '—')}</strong><br><span class="text-xs text-muted">${Utils.escapeHtml(a.nombre_quimico || '')}</span></td>
        <td>${Utils.escapeHtml(a.funcion_principal || '—')}</td>
        <td class="mono text-xs">${Utils.escapeHtml(a.cas || '—')}</td>
        <td>${Utils.escapeHtml(a.ida_mg_kg_pc != null ? a.ida_mg_kg_pc + ' mg/kg' : '—')}</td>
        <td>${precio}</td>
        <td>${arcsaBadge}</td>
      </tr>`;
    }).join('');

    target.innerHTML = `
      <div class="card">
        <div class="card-title">
          ${list.length} aditivo${list.length !== 1 ? 's' : ''} encontrado${list.length !== 1 ? 's' : ''}
        </div>
        <div class="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Código E</th>
                <th>Nombre</th>
                <th>Función</th>
                <th>CAS</th>
                <th>IDA</th>
                <th>Precio EC</th>
                <th>ARCSA</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  },

  /* ── Detalle de un aditivo ───────────────────────────────────── */
  renderDetail(container, params) {
    const id = parseInt(params.id);
    const a = DB.getAditivoById(id);

    if (!a) {
      container.innerHTML = `<div class="card"><div class="card-title">Aditivo no encontrado</div><p>No existe un aditivo con ID ${id}.</p><p><button class="btn btn-primary" onclick="App.navigate('aditivos')">Volver</button></p></div>`;
      return;
    }

    const eBadge = a.e_europa ? `<span class="e-badge">${a.e_europa}</span>` : '';
    const arcsaOk = (a.arcsa_autorizado || '').toUpperCase().startsWith('SI');

    // Generar secciones
    const secciones = [
      { id: 0, label: 'Identificación', render: () => this._secIdentificacion(a) },
      { id: 1, label: 'Química y físico-química', render: () => this._secQuimica(a) },
      { id: 2, label: 'Toxicología', render: () => this._secToxicologia(a) },
      { id: 3, label: 'Regulación Ecuador', render: () => this._secRegulacionEC(a) },
      { id: 4, label: 'Regulación internacional', render: () => this._secRegulacionIntl(a) },
      { id: 5, label: 'Certificaciones', render: () => this._secCertificaciones(a) },
      { id: 6, label: 'Comercial Ecuador', render: () => this._secComercial(a) },
      { id: 7, label: 'Aduana y operaciones', render: () => this._secAduana(a) },
      { id: 8, label: 'Sinergias/Incompatibilidades', render: () => this._secInteracciones(a) },
      { id: 9, label: 'Métodos analíticos', render: () => this._secMetodos(a) }
    ];

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Ficha técnica · ${a.ft_n || 'FT-' + a.id} · ${a.ft_ec || 'FT-EC-' + a.id}</div>
        <h1 class="page-title">${eBadge} ${Utils.escapeHtml(a.nombre || '—')}</h1>
        <p class="page-desc">
          ${Utils.escapeHtml(a.nombre_quimico || '')}<br>
          <span class="text-muted text-sm">${Utils.escapeHtml(a.sinonimos || '')}</span>
        </p>
        <div class="page-actions">
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('aditivos')">← Volver</button>
          <button class="btn btn-ghost btn-sm" onclick="App.printCurrent()">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6V2h8v4"/><rect x="2" y="6" width="12" height="6" rx="1"/><path d="M4 12v2h8v-2"/></svg>
            Imprimir ficha
          </button>
        </div>
      </div>

      <!-- Badges de estado -->
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:1rem">
        ${arcsaOk ? Utils.badge('ARCSA: Autorizado', 'ok') : Utils.badge('ARCSA: ' + (a.arcsa_autorizado || '?'), 'warn')}
        ${a.funcion_principal ? Utils.badge(a.funcion_principal, 'info') : ''}
        ${a.halal && (a.halal + '').toUpperCase() === 'SI' ? Utils.badge('Halal', 'ok') : ''}
        ${a.kosher && (a.kosher + '').toUpperCase() === 'SI' ? Utils.badge('Kosher', 'ok') : ''}
        ${a.non_gmo && (a.non_gmo + '').toUpperCase() === 'SI' ? Utils.badge('Non-GMO', 'ok') : ''}
        ${a.vegan && (a.vegan + '').toUpperCase() === 'SI' ? Utils.badge('Vegan', 'ok') : ''}
        ${a.alergeno_big9 && a.alergeno_big9 !== 'No' ? Utils.badge('Alérgeno: ' + a.alergeno_big9, 'danger') : ''}
      </div>

      <!-- Tabs secciones -->
      <div class="secciones-nav" id="ad-tabs">
        ${secciones.map((s, i) => `<button class="sec-btn ${i === 0 ? 'active' : ''}" onclick="PagesAditivos.showSec(${i},this)">${s.label}</button>`).join('')}
      </div>

      <!-- Contenido secciones -->
      ${secciones.map((s, i) => `<div class="seccion-content ${i === 0 ? 'active' : ''}" id="ad-sec-${i}">${s.render()}</div>`).join('')}
    `;
  },

  showSec(idx, btn) {
    document.querySelectorAll('#ad-tabs .sec-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('[id^="ad-sec-"]').forEach(c => c.classList.remove('active'));
    document.getElementById('ad-sec-' + idx).classList.add('active');
  },

  /* ── Secciones de la ficha ───────────────────────────────────── */
  _secIdentificacion(a) {
    return `
      <div class="card">
        <div class="card-title">Identificación</div>
        <div class="tbl-wrap">
          <table>
            <tbody>
              ${this._row('Código FT', a.ft_n)}
              ${this._row('Código FT-EC', a.ft_ec)}
              ${this._row('Nombre comercial', a.nombre)}
              ${this._row('Nombre químico', a.nombre_quimico)}
              ${this._row('Sinónimos', a.sinonimos)}
              ${this._row('Nombre inglés', a.nombre_ingles)}
              ${this._row('Código E (Europa)', a.e_europa, 'mono')}
              ${this._row('SIN Codex', a.sin_codex, 'mono')}
              ${this._row('Número CAS', a.cas, 'mono')}
              ${this._row('Fórmula molecular', a.formula_molecular, 'mono')}
              ${this._row('Peso molecular', a.peso_molecular != null ? a.peso_molecular + ' g/mol' : null, 'mono')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secQuimica(a) {
    return `
      <div class="card">
        <div class="card-title">Propiedades físico-químicas</div>
        <div class="tbl-wrap">
          <table>
            <tbody>
              ${this._row('Función principal', a.funcion_principal)}
              ${this._row('Funciones secundarias', a.funciones_secundarias)}
              ${this._row('Apariencia', a.apariencia)}
              ${this._row('Pureza', a.pureza_pct != null ? a.pureza_pct + ' %' : null)}
              ${this._row('pH (solución 1%)', a.ph_1pct)}
              ${this._row('Solubilidad en agua', a.solub_agua_g100mL != null ? a.solub_agua_g100mL + ' g/100 mL' : null)}
              ${this._row('Solubilidad en etanol', a.solubilidad_etanol)}
              ${this._row('Solubilidad en aceite', a.solubilidad_aceite)}
              ${this._row('pH óptimo', a.ph_optimo)}
              ${this._row('Temperatura máxima', a.temperatura_maxima != null ? a.temperatura_maxima + ' °C' : null)}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secToxicologia(a) {
    const riesgoAgudo = a.ld50_mg_kg != null
      ? (a.ld50_mg_kg < 50 ? 'Alto' : a.ld50_mg_kg < 500 ? 'Medio' : 'Bajo')
      : 'N/D';
    const riesgoBadge = riesgoAgudo === 'Alto' ? 'danger' : riesgoAgudo === 'Medio' ? 'warn' : 'ok';

    return `
      <div class="card">
        <div class="card-title">Toxicología y seguridad</div>
        <div class="tbl-wrap">
          <table>
            <tbody>
              ${this._row('IDA (JECFA)', a.ida_mg_kg_pc != null ? a.ida_mg_kg_pc + ' mg/kg p.c./día' : 'No especificada')}
              ${this._row('LD50 oral rata', a.ld50_mg_kg != null ? a.ld50_mg_kg + ' mg/kg' : null, 'mono')}
              ${this._row('Riesgo agudo (ref.)', `<span class="badge badge-${riesgoBadge}">${riesgoAgudo}</span>`)}
              ${this._row('Alérgeno Big9', a.alergeno_big9)}
              ${this._row('EPP requerido', a.epp)}
            </tbody>
          </table>
        </div>
        ${a.ida_mg_kg_pc != null && a.ida_mg_kg_pc !== 'NE' ? `
          <div class="callout callout-warn">
            <span class="callout-title">Verificación IDA</span>
            La IDA de ${Utils.escapeHtml(a.nombre || 'este aditivo')} es ${a.ida_mg_kg_pc} mg/kg de peso corporal/día. Use la calculadora IDA para verificar el consumo acumulado en formulaciones multi-aditivo.
          </div>
        ` : ''}
      </div>
    `;
  },

  _secRegulacionEC(a) {
    return `
      <div class="card">
        <div class="card-title">Regulación Ecuador · ARCSA / INEN</div>
        <div class="tbl-wrap">
          <table>
            <thead>
              <tr><th>Norma INEN</th><th>Producto</th><th>Dosis máxima</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono">NTE INEN 2395:2011</td><td>Yogur / leches fermentadas</td><td class="mono">${Utils.escapeHtml(a.inen_2395_yogur || '—')} ${a.inen_2395_yogur ? 'mg/kg' : ''}</td></tr>
              <tr><td class="mono">NTE INEN 1528:2012</td><td>Queso fresco no madurado</td><td class="mono">${Utils.escapeHtml(a.inen_1528_queso || '—')} ${a.inen_1528_queso ? 'mg/kg' : ''}</td></tr>
              <tr><td class="mono">NTE INEN 2604:2012</td><td>Queso fundido / procesado</td><td class="mono">${Utils.escapeHtml(a.inen_2604_fundido || '—')} ${a.inen_2604_fundido ? 'mg/kg' : ''}</td></tr>
              <tr><td class="mono">NTE INEN 706:2013</td><td>Helados</td><td class="mono">${Utils.escapeHtml(a.inen_706_helado || '—')} ${a.inen_706_helado ? 'mg/kg' : ''}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="tbl-wrap" style="margin-top:1rem">
          <table>
            <tbody>
              ${this._row('ARCSA Ecuador autorizado', a.arcsa_autorizado)}
              ${this._row('Declaración etiqueta EC', a.etiqueta_ec_funcion_ins, 'mono')}
              ${this._row('Frase de advertencia EC', a.frase_advertencia_ec)}
              ${this._row('Observaciones EC', a.observaciones_ec)}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secRegulacionIntl(a) {
    return `
      <div class="card">
        <div class="card-title">Regulación internacional</div>
        <div class="tbl-wrap">
          <table>
            <thead>
              <tr><th>Norma</th><th>Producto</th><th>Dosis máxima</th></tr>
            </thead>
            <tbody>
              <tr><td>Codex GSFA</td><td>Yogur (Cat 01.2)</td><td class="mono">${Utils.escapeHtml(a.codex_yogur || '—')}</td></tr>
              <tr><td>Codex GSFA</td><td>Queso (Cat 01.6)</td><td class="mono">${Utils.escapeHtml(a.codex_queso || '—')}</td></tr>
              <tr><td>Codex GSFA</td><td>Queso fundido</td><td class="mono">${Utils.escapeHtml(a.codex_fundido || '—')}</td></tr>
              <tr><td>Codex GSFA</td><td>Helado (Cat 01.7)</td><td class="mono">${Utils.escapeHtml(a.codex_helado || '—')}</td></tr>
              <tr><td>UE 1333/2008</td><td>Lácteos</td><td class="mono">${Utils.escapeHtml(a.ue_mg_kg || '—')}</td></tr>
              <tr><td>FDA 21 CFR</td><td>Status</td><td class="mono">${Utils.escapeHtml(a.fda_status || '—')}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secCertificaciones(a) {
    const certRow = (label, val) => {
      const ok = val && (val + '').toUpperCase() === 'SI';
      return `<tr>
        <td>${Utils.escapeHtml(label)}</td>
        <td>${ok ? Utils.badge('Sí', 'ok') : Utils.badge(val || 'No', 'pending')}</td>
      </tr>`;
    };
    return `
      <div class="card">
        <div class="card-title">Certificaciones</div>
        <div class="tbl-wrap">
          <table>
            <tbody>
              ${certRow('Halal', a.halal)}
              ${certRow('Kosher', a.kosher)}
              ${certRow('Non-GMO', a.non_gmo)}
              ${certRow('Vegan', a.vegan)}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secComercial(a) {
    const proveedores = (a.proveedores_nombres || []).map(p => `<span class="code-tag">${Utils.escapeHtml(p)}</span>`).join(' ');
    return `
      <div class="card">
        <div class="card-title">Comercial · Ecuador</div>
        <div class="grid-3">
          ${Utils.statCard('FOB USD/kg', a.precio_fob_usd_kg != null ? '$' + Utils.formatNumber(a.precio_fob_usd_kg) : '—', 'Precio FOB exportación', 'amber')}
          ${Utils.statCard('CIF Guayaquil', a.precio_cif_gye_usd_kg != null ? '$' + Utils.formatNumber(a.precio_cif_gye_usd_kg) : '—', 'Costo + seguro + flete a GYE', 'proalim')}
          ${Utils.statCard('Nacionalizado EC', a.precio_nacionalizado_ec_usd_kg != null ? '$' + Utils.formatNumber(a.precio_nacionalizado_ec_usd_kg) : '—', 'Incluye aranceles + IVA', 'lacteo')}
        </div>
        <div class="tbl-wrap" style="margin-top:1rem">
          <table>
            <tbody>
              ${this._row('Proveedores', proveedores || '—')}
              ${this._row('Costo de uso en yogur', a.costo_uso_yogur_usd_t != null ? '$' + Utils.formatNumber(a.costo_uso_yogur_usd_t) + ' /t' : null)}
              ${this._row('Costo de uso en helado', a.costo_uso_helado_usd_t != null ? '$' + Utils.formatNumber(a.costo_uso_helado_usd_t) + ' /t' : null)}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secAduana(a) {
    return `
      <div class="card">
        <div class="card-title">Aduana y operaciones</div>
        <div class="tbl-wrap">
          <table>
            <tbody>
              ${this._row('Arancel NANDINA Ecuador', a.arancel_nandina_ec, 'mono')}
              ${this._row('IVA Ecuador', a.iva_ec_pct != null ? a.iva_ec_pct + ' %' : null)}
              ${this._row('EPP requerido', a.epp)}
              ${this._row('Vida útil (meses)', a.vida_util_meses)}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _secInteracciones(a) {
    const interacciones = DB.getInteraccionesByAditivo(a.id);
    if (!interacciones.length) {
      return Utils.emptyState('No hay interacciones documentadas para este aditivo', '∅');
    }

    const sinergias = interacciones.filter(i => (i.tipo || '').toLowerCase().includes('sinerg'));
    const antagonismos = interacciones.filter(i => (i.tipo || '').toLowerCase().includes('antag') || (i.tipo || '').toLowerCase().includes('incompat'));
    const neutras = interacciones.filter(i => !sinergias.includes(i) && !antagonismos.includes(i));

    return `
      <div class="card">
        <div class="card-title">Sinergias e incompatibilidades (${interacciones.length})</div>
        ${sinergias.length ? `<h4 style="margin-top:0.5rem;color:var(--lacteo-2)">Sinergias positivas (${sinergias.length})</h4>` : ''}
        ${sinergias.slice(0, 10).map(i => this._renderInteraccion(i, a.id, 'sinergia')).join('')}
        ${antagonismos.length ? `<h4 style="margin-top:1rem;color:var(--danger)">Antagonismos / incompatibilidades (${antagonismos.length})</h4>` : ''}
        ${antagonismos.slice(0, 10).map(i => this._renderInteraccion(i, a.id, 'incompat')).join('')}
        ${neutras.length ? `<h4 style="margin-top:1rem;color:var(--ink-3)">Neutrales / condicionadas (${neutras.length})</h4>` : ''}
        ${neutras.slice(0, 5).map(i => this._renderInteraccion(i, a.id, 'neutral')).join('')}
        ${interacciones.length > 15 ? `<p class="text-sm text-muted" style="margin-top:1rem">Mostrando las primeras 15 de ${interacciones.length} interacciones. Ver atlas completo en el Cap 34.</p>` : ''}
      </div>
    `;
  },

  _renderInteraccion(i, currentId, type) {
    const other = (i.aditivo_1_id || i.aditivo_1?.id) === currentId
      ? (i.aditivo_2 || {})
      : (i.aditivo_1 || {});
    const otherName = other.nombre || `Aditivo #${other.id || '?'}`;
    const eCode = other.codigo_e || '';
    const tipo = i.tipo || 'neutral';
    const efecto = i.efecto || '';
    const mecanismo = i.mecanismo || '';
    const intensidad = i.intensidad || '';

    if (type === 'sinergia') {
      return `<div class="sinergia-item">
        <div class="sinergia-combo">${Utils.escapeHtml(otherName)} ${eCode ? Utils.codeTag(eCode, 'e-num') : ''}</div>
        <div class="sinergia-mec">${Utils.escapeHtml(efecto)} ${mecanismo ? '· ' + Utils.escapeHtml(mecanismo) : ''}</div>
        ${intensidad ? `<div class="sinergia-efecto">Intensidad: ${Utils.escapeHtml(intensidad)}</div>` : ''}
      </div>`;
    } else if (type === 'incompat') {
      return `<div class="incompat-item">
        <div class="incompat-title">${Utils.escapeHtml(otherName)} ${eCode ? Utils.codeTag(eCode, 'e-num') : ''}</div>
        <div class="text-sm">${Utils.escapeHtml(efecto)} ${mecanismo ? '· ' + Utils.escapeHtml(mecanismo) : ''}</div>
        ${intensidad ? `<div class="text-xs text-muted" style="margin-top:4px">Intensidad: ${Utils.escapeHtml(intensidad)}</div>` : ''}
      </div>`;
    } else {
      return `<div class="callout callout-info" style="margin-bottom:0.5rem">
        <strong>${Utils.escapeHtml(otherName)}</strong> ${eCode ? Utils.codeTag(eCode, 'e-num') : ''}<br>
        <span class="text-sm">${Utils.escapeHtml(efecto)}</span>
      </div>`;
    }
  },

  _secMetodos(a) {
    const metodos = DB.getMetodoByAditivo(a.id);
    if (!metodos.length) {
      return Utils.emptyState('No hay métodos analíticos específicos para este aditivo. Consulte el Capítulo 13 del Manual Técnico para métodos generales.', '∅');
    }
    return `
      <div class="card">
        <div class="card-title">Métodos analíticos (${metodos.length})</div>
        <p class="text-sm text-muted" style="margin-bottom:1rem">Métodos oficiales para cuantificación de ${Utils.escapeHtml(a.nombre || 'este aditivo')} en matrices lácteas. Incluye principio, equipo, límites de detección/cuantificación y referencias AOAC/ISO/INEN.</p>
        ${metodos.map(m => `
          <div class="card" style="background:var(--surface-2);margin-bottom:0.75rem;padding:1rem 1.25rem">
            <h4 style="color:var(--proalim);margin-bottom:0.5rem;font-family:var(--font-display)">${Utils.escapeHtml(m.nombre || '—')}</h4>
            <div class="grid-2" style="gap:0.75rem">
              <div>
                <div class="text-xs text-muted">TIPO</div>
                <div class="text-bold">${Utils.escapeHtml(m.tipo || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">PRINCIPIO</div>
                <div class="text-sm">${Utils.escapeHtml(m.principio || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">MATRIZ</div>
                <div class="text-sm">${Utils.escapeHtml(m.matriz || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">EQUIPO NECESARIO</div>
                <div class="text-sm">${Utils.escapeHtml(m.equipo_necesario || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">LOD (Límite detección)</div>
                <div class="mono text-bold">${Utils.escapeHtml(m.lod || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">LOQ (Límite cuantificación)</div>
                <div class="mono text-bold">${Utils.escapeHtml(m.loq || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">TIEMPO ANÁLISIS</div>
                <div class="text-sm">${Utils.escapeHtml(m.tiempo_analisis || '—')}</div>
              </div>
              <div>
                <div class="text-xs text-muted">COSTO APROX.</div>
                <div class="text-sm">${m.costo_aproximado != null ? '$' + Utils.formatNumber(m.costo_aproximado) : '—'}</div>
              </div>
            </div>
            <div style="margin-top:0.75rem;padding-top:0.75rem;border-top:1px solid var(--border)">
              <div class="text-xs text-muted" style="margin-bottom:4px">REFERENCIAS OFICIALES</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${m.referencia_aoac ? Utils.badge('AOAC: ' + m.referencia_aoac, 'info') : ''}
                ${m.referencia_iso ? Utils.badge('ISO: ' + m.referencia_iso, 'info') : ''}
                ${m.referencia_inen ? Utils.badge('INEN: ' + m.referencia_inen, 'info') : ''}
                ${!m.referencia_aoac && !m.referencia_iso && !m.referencia_inen ? '<span class="text-xs text-muted">Sin referencias oficiales</span>' : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  /* ── Helper para filas de tabla ──────────────────────────────── */
  _row(label, val, valClass = '') {
    if (val === null || val === undefined || val === '') val = '—';
    return `<tr><td><strong>${Utils.escapeHtml(label)}</strong></td><td class="${valClass}">${typeof val === 'string' ? Utils.escapeHtml(val) : val}</td></tr>`;
  }
};
