/* ==========================================================================
   Keif Organics · pages/formulador.js — Formulador IA v2.0 con R&D
   Features: Sinergias reactivas + Versionado + Ficha Dosificación
   ========================================================================== */

const PagesFormulador = {
  currentFormulation: null,
  _modo: 'nueva',

  render(container, params) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Generador IA · R&D · Documentos ISO 9001</div>
        <h1 class="page-title">Formulador IA</h1>
        <p class="page-desc">Desarrolla formulaciones con IA, verifica sinergias en tiempo real, versiona recetas y genera fichas de dosificación para auditoría ARCSA.</p>
      </div>

      <div id="form-config-status"></div>

      <!-- ═══ MODO + PARÁMETROS ═══ -->
      <div class="card" style="margin-bottom:1rem">
        <div class="card-title">Parámetros de formulación</div>
        <div style="margin:1rem 0">
          <button class="btn btn-primary btn-sm" id="form-modo-nueva" onclick="PagesFormulador.setModo('nueva')">Nueva formulación</button>
          <button class="btn btn-ghost btn-sm" id="form-modo-opt" onclick="PagesFormulador.setModo('optimizacion')">Optimizar receta</button>
        </div>
        <div id="form-fields"></div>
        <div style="margin-top:1rem;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="btn btn-primary" id="form-generate" onclick="PagesFormulador.generate()">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2a5 5 0 0 1 0 10H4l-2 2V7a5 5 0 0 1 6-5z"/></svg>
            Generar formulación
          </button>
          <button class="btn btn-ghost" onclick="PagesFormulador.loadExample()">Ver ejemplo</button>
        </div>
        <div id="form-status" style="margin-top:0.75rem;font-size:0.78rem;display:none"></div>
      </div>

      <!-- ═══ PANEL SINERGIAS REACTIVAS (Feature A) ═══ -->
      <div class="card" id="form-sinergias-panel" style="display:none;margin-bottom:1rem">
        <div class="card-title" style="color:var(--proalim)">
          <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="5" cy="8" r="3"/><circle cx="11" cy="8" r="3"/></svg>
          Análisis reactivo de sinergias e interacciones
        </div>
        <p class="text-sm text-muted">Cruce automático con las 168 interacciones documentadas. Añade aditivos abajo para ver alertas en tiempo real.</p>

        <!-- Selector de aditivos -->
        <div style="display:flex;gap:8px;align-items:flex-end;margin-top:0.75rem;flex-wrap:wrap">
          <div style="flex:1;min-width:200px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Añadir aditivo al análisis</label>
            <select id="form-sin-add" class="input" onchange="PagesFormulador.addSinergiaAditivo()">
              <option value="">— Seleccionar aditivo —</option>
              ${DB.aditivos.slice(0, 30).map(a => `<option value="${a.id}">${Utils.escapeHtml(a.nombre)} (${a.e_europa || '-'})</option>`).join('')}
            </select>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="PagesFormulador.clearSinergias()">Limpiar</button>
        </div>

        <!-- Aditivos seleccionados -->
        <div id="form-sin-selected" style="margin-top:0.75rem;display:flex;gap:6px;flex-wrap:wrap"></div>

        <!-- Resultado del análisis -->
        <div id="form-sin-result" style="margin-top:1rem"></div>
      </div>

      <!-- ═══ OUTPUT FORMULACIÓN ═══ -->
      <div id="form-output" style="display:none">
        <div class="card" style="background:var(--surface-2);position:sticky;top:calc(var(--header-h) + 8px);z-index:50">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <button class="btn btn-primary btn-sm" onclick="App.printCurrent()">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6V2h8v4"/><rect x="2" y="6" width="12" height="6" rx="1"/><path d="M4 12v2h8v-2"/></svg>
              Imprimir / PDF
            </button>
            <button class="btn btn-ghost btn-sm" onclick="PagesFormulador.openSaveDialog()">Guardar versión</button>
            <button class="btn btn-ghost btn-sm" onclick="PagesFormulador.regenerate()">Regenerar</button>
            <button class="btn btn-amber btn-sm" onclick="PagesFormulador.generateFichaDosis()">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 1h7l3 3v11H3z"/><path d="M10 1v3h3"/></svg>
              Ficha Dosificación Lote
            </button>
            <span id="form-meta" class="text-xs text-muted" style="margin-left:auto"></span>
          </div>
        </div>
        <div id="form-document" class="formulacion-doc" style="margin-top:1rem"></div>
      </div>

      <!-- ═══ HISTORIAL VERSIONADO (Feature C) ═══ -->
      <div class="card" style="margin-top:1rem">
        <div class="card-title">
          <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5l5-3 5 3v6l-5 3-5-3z"/><path d="M3 5l5 3 5-3M8 8v6"/></svg>
          Historial de formulaciones versionadas
        </div>
        <div id="form-history"></div>
      </div>
    `;

    this.renderConfigStatus();
    this.setModo('nueva');
    this.renderHistory();
  },

  renderConfigStatus() {
    const target = document.getElementById('form-config-status');
    if (!target) return;
    const configured = IA.isConfigured();
    if (configured) {
      const cfg = IA.getConfig();
      const prov = IA.PROVIDERS[cfg.provider || 'zai'];
      target.innerHTML = `<div class="callout callout-ok"><span class="callout-title">IA configurada</span>${Utils.escapeHtml(prov.nombre)} — listo para generar formulaciones.</div>`;
    } else {
      target.innerHTML = `<div class="callout callout-warn"><span class="callout-title">IA no configurada</span>Necesitas configurar tu API key en el Asistente IA. <button class="btn btn-ghost btn-xs" onclick="App.navigate('ia')">Ir a configuración</button></div>`;
    }
  },

  setModo(modo) {
    const btnNueva = document.getElementById('form-modo-nueva');
    const btnOpt = document.getElementById('form-modo-opt');
    if (modo === 'nueva') {
      btnNueva.className = 'btn btn-primary btn-sm';
      btnOpt.className = 'btn btn-ghost btn-sm';
    } else {
      btnNueva.className = 'btn btn-ghost btn-sm';
      btnOpt.className = 'btn btn-primary btn-sm';
    }
    this._modo = modo;

    const fieldsDiv = document.getElementById('form-fields');
    if (modo === 'nueva') {
      fieldsDiv.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px">
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Producto lácteo *</label>
            <select id="form-producto" class="input">
              <option value="Yogur natural">Yogur natural</option>
              <option value="Yogur bebible fresa light">Yogur bebible fresa light</option>
              <option value="Yogur griego">Yogur griego</option>
              <option value="Queso fresco">Queso fresco</option>
              <option value="Queso mozzarella">Queso mozzarella</option>
              <option value="Queso fundido untable">Queso fundido untable</option>
              <option value="Queso andino madurado">Queso andino madurado</option>
              <option value="Helado cremoso">Helado cremoso</option>
              <option value="Helado premium">Helado premium</option>
              <option value="Leche UHT entera">Leche UHT entera</option>
              <option value="Leche chocolatada">Leche chocolatada</option>
              <option value="Bebida láctea fermentada">Bebida láctea fermentada</option>
              <option value="Dulce de leche / manjar">Dulce de leche / manjar</option>
              <option value="Mantequilla con sal">Mantequilla con sal</option>
              <option value="Crema de leche">Crema de leche</option>
              <option value="Kéfir de leche">Kéfir de leche</option>
              <option value="Leche condensada">Leche condensada</option>
              <option value="Flan / pudding">Flan / pudding</option>
            </select>
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Características deseadas *</label>
            <input type="text" id="form-objetivo" class="input" placeholder="Ej: vida útil 45 días, textura cremosa, sin sinéresis, semidescremado">
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Condiciones / restricciones</label>
            <input type="text" id="form-condiciones" class="input" placeholder="Ej: sin lactosa, vegano, halal, presupuesto <$0.05/kg">
          </div>
        </div>
      `;
    } else {
      fieldsDiv.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr;gap:14px">
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Producto</label>
            <input type="text" id="form-producto" class="input" placeholder="Ej: Yogur natural" value="Yogur natural">
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Receta actual *</label>
            <textarea id="form-receta-actual" class="input" rows="6" placeholder="Pega aquí tu receta actual, una línea por ingrediente.&#10;Leche entera 80%&#10;Sorbato de potasio 0.02%&#10;Carragenina 0.15%&#10;..."></textarea>
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Objetivo de optimización *</label>
            <input type="text" id="form-objetivo" class="input" placeholder="Ej: reducir costo 20%, mejorar textura, limpiar etiqueta">
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Condiciones adicionales</label>
            <input type="text" id="form-condiciones" class="input" placeholder="Ej: mantener claim 'alto en proteína'">
          </div>
        </div>
      `;
    }
    // Mostrar panel de sinergias reactivas
    document.getElementById('form-sinergias-panel').style.display = 'block';
    this._sinergiaAditivos = [];
    this.renderSinergiasSelected();
    this.renderSinergiaResult();
  },

  /* ═══ FEATURE A: SINERGIAS REACTIVAS ═════════════════════════ */
  _sinergiaAditivos: [],

  addSinergiaAditivo() {
    const sel = document.getElementById('form-sin-add');
    const id = parseInt(sel.value);
    if (!id) return;
    if (this._sinergiaAditivos.includes(id)) {
      Utils.toast('Ese aditivo ya está en el análisis', 'warn', 2000);
      sel.value = '';
      return;
    }
    this._sinergiaAditivos.push(id);
    sel.value = '';
    this.renderSinergiasSelected();
    this.renderSinergiaResult();
  },

  removeSinergiaAditivo(id) {
    this._sinergiaAditivos = this._sinergiaAditivos.filter(x => x !== id);
    this.renderSinergiasSelected();
    this.renderSinergiaResult();
  },

  clearSinergias() {
    this._sinergiaAditivos = [];
    this.renderSinergiasSelected();
    this.renderSinergiaResult();
  },

  renderSinergiasSelected() {
    const target = document.getElementById('form-sin-selected');
    if (!target) return;
    if (!this._sinergiaAditivos.length) {
      target.innerHTML = '<span class="text-xs text-muted">Sin aditivos seleccionados. Añade 2 o más para analizar interacciones.</span>';
      return;
    }
    target.innerHTML = this._sinergiaAditivos.map(id => {
      const a = DB.getAditivoById(id);
      if (!a) return '';
      return `<span class="badge badge-info" style="cursor:pointer;padding:4px 10px;font-size:0.78rem" onclick="PagesFormulador.removeSinergiaAditivo(${id})" title="Click para eliminar">
        ${a.e_europa ? a.e_europa + ' ' : ''}${Utils.escapeHtml(a.nombre)} ✕
      </span>`;
    }).join('');
  },

  renderSinergiaResult() {
    const target = document.getElementById('form-sin-result');
    if (!target) return;
    const ids = this._sinergiaAditivos;

    if (ids.length < 2) {
      target.innerHTML = `<div class="callout callout-info"><span class="callout-title">Análisis pendiente</span>Añade al menos 2 aditivos para cruzar interacciones.</div>`;
      return;
    }

    // Cruzar todos los pares
    const pares = [];
    let sinergias = 0, antagonismos = 0, neutrales = 0;

    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a1 = DB.getAditivoById(ids[i]);
        const a2 = DB.getAditivoById(ids[j]);
        const inter = DB.getInteraccion(ids[i], ids[j]);
        let tipo = 'neutral', efecto = 'Sin interacciones documentadas', mecanismo = '';
        if (inter) {
          const t = (inter.tipo || '').toLowerCase();
          if (t.includes('sinerg')) { tipo = 'sinergia'; sinergias++; }
          else if (t.includes('antag') || t.includes('incompat')) { tipo = 'antagonismo'; antagonismos++; }
          else { neutrales++; }
          efecto = inter.efecto || efecto;
          mecanismo = inter.mecanismo || '';
        } else {
          neutrales++;
        }
        pares.push({ a1, a2, tipo, efecto, mecanismo });
      }
    }

    // Estado general
    let estado = 'COMPATIBLE', estadoClass = 'ok', estadoBadge = 'ok';
    if (antagonismos > 0) { estado = '⚠ INCOMPATIBLE — ' + antagonismos + ' antagonismo(s) detectado(s)'; estadoClass = 'alert'; estadoBadge = 'danger'; }
    else if (sinergias > 0) { estado = '✓ ÓPTIMO — ' + sinergias + ' sinergia(s) positiva(s)'; estadoClass = 'ok'; estadoBadge = 'ok'; }

    let html = `
      <div class="callout callout-${estadoClass}" style="margin-bottom:0.75rem">
        <span class="callout-title">Estado: ${estado}</span>
        ${sinergias} sinergias · ${neutrales} neutrales · ${antagonismos} antagonismos · ${pares.length} pares evaluados
      </div>
    `;

    // Detalle por par
    pares.forEach(p => {
      if (p.tipo === 'sinergia') {
        html += `<div class="sinergia-item">
          <div class="sinergia-combo">${Utils.escapeHtml(p.a1.nombre)} + ${Utils.escapeHtml(p.a2.nombre)}</div>
          <div class="sinergia-mec">${Utils.escapeHtml(p.efecto)}</div>
          ${p.mecanismo ? `<div class="sinergia-mec" style="font-size:0.78rem;color:var(--ink-3)">${Utils.escapeHtml(p.mecanismo)}</div>` : ''}
        </div>`;
      } else if (p.tipo === 'antagonismo') {
        html += `<div class="incompat-item">
          <div class="incompat-title">${Utils.escapeHtml(p.a1.nombre)} × ${Utils.escapeHtml(p.a2.nombre)}</div>
          <div class="text-sm">${Utils.escapeHtml(p.efecto)}</div>
          ${p.mecanismo ? `<div class="text-xs text-muted" style="margin-top:4px">${Utils.escapeHtml(p.mecanismo)}</div>` : ''}
        </div>`;
      } else {
        html += `<div class="callout callout-info" style="margin-bottom:0.5rem">
          <strong>${Utils.escapeHtml(p.a1.nombre)} + ${Utils.escapeHtml(p.a2.nombre)}</strong><br>
          <span class="text-sm">${Utils.escapeHtml(p.efecto)}</span>
        </div>`;
      }
    });

    target.innerHTML = html;
  },

  /* ═══ GENERAR FORMULACIÓN IA ═════════════════════════════════ */
  async generate() {
    if (!IA.isConfigured()) {
      Utils.toast('Configura IA primero', 'warn', 3000);
      App.navigate('ia');
      return;
    }

    const producto = document.getElementById('form-producto').value.trim();
    const objetivo = document.getElementById('form-objetivo').value.trim();
    const condiciones = document.getElementById('form-condiciones').value.trim();
    const recetaActual = this._modo === 'optimizacion' ?
      (document.getElementById('form-receta-actual')?.value.trim() || '') : '';

    if (!producto || !objetivo) {
      Utils.toast('Completa los campos obligatorios (*)', 'warn', 3000);
      return;
    }
    if (this._modo === 'optimizacion' && !recetaActual) {
      Utils.toast('Pega la receta actual para optimizar', 'warn', 3000);
      return;
    }

    // Incluir sinergias detectadas en el prompt
    let sinergiasContext = '';
    if (this._sinergiaAditivos.length >= 2) {
      const sinergiasTxt = [];
      for (let i = 0; i < this._sinergiaAditivos.length; i++) {
        for (let j = i + 1; j < this._sinergiaAditivos.length; j++) {
          const inter = DB.getInteraccion(this._sinergiaAditivos[i], this._sinergiaAditivos[j]);
          if (inter) {
            const a1 = DB.getAditivoById(this._sinergiaAditivos[i]);
            const a2 = DB.getAditivoById(this._sinergiaAditivos[j]);
            sinergiasTxt.push(`${a1.nombre} + ${a2.nombre}: ${inter.tipo} — ${inter.efecto}`);
          }
        }
      }
      if (sinergiasTxt.length) {
        sinergiasContext = `\n\nINTERACCIONES DETECTADAS EN TIEMPO REAL (considerar en la formulación):\n${sinergiasTxt.join('\n')}`;
      }
    }

    const btn = document.getElementById('form-generate');
    const status = document.getElementById('form-status');
    const output = document.getElementById('form-output');

    btn.disabled = true;
    btn.textContent = 'Generando…';
    status.style.display = 'block';
    status.style.color = 'var(--proalim)';
    status.textContent = 'Construyendo prompt con conocimiento Keif Organics...';
    output.style.display = 'none';

    try {
      status.textContent = 'Llamando a la IA… puede tardar 30-120 segundos.';
      const result = await IA.generateFormulation({
        modo: this._modo,
        producto, objetivo,
        condiciones: condiciones + sinergiasContext,
        recetaActual
      });

      if (result.ok) {
        this.currentFormulation = {
          modo: this._modo, producto, objetivo, condiciones, recetaActual,
          markdown: result.content,
          provider: result.provider,
          model: result.model,
          fecha: new Date().toISOString(),
          sinergiasAnalizadas: this._sinergiaAditivos.length
        };
        const doc = document.getElementById('form-document');
        Markdown.renderInto(doc, result.content);
        output.style.display = 'block';
        status.style.color = 'var(--lacteo-2)';
        status.textContent = `✓ Formulación generada (${result.content.length} caracteres)`;
        document.getElementById('form-meta').textContent = `Generada: ${new Date().toLocaleString('es-EC')}`;
        Utils.toast('✓ Formulación generada', 'ok', 3000);
      } else {
        status.style.color = 'var(--danger)';
        status.textContent = '❌ Error: ' + result.error;
      }
    } catch (e) {
      status.style.color = 'var(--danger)';
      status.textContent = '❌ Error: ' + e.message;
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2a5 5 0 0 1 0 10H4l-2 2V7a5 5 0 0 1 6-5z"/></svg> Generar formulación';
    }
  },

  regenerate() {
    if (!this.currentFormulation) return;
    this.generate();
  },

  loadExample() {
    this.setModo('nueva');
    setTimeout(() => {
      document.getElementById('form-producto').value = 'Yogur bebible fresa light';
      document.getElementById('form-objetivo').value = 'vida útil 35 días, semidescremado, endulzado con edulcorantes, color natural, textura bebible';
      document.getElementById('form-condiciones').value = 'sin lactosa opcional, apto diabéticos, presupuesto <$0.04/kg aditivos';
    }, 100);
  },

  /* ═══ FEATURE C: VERSIONADO DE FORMULACIONES ══════════════════ */
  openSaveDialog() {
    if (!this.currentFormulation) {
      Utils.toast('Genera una formulación primero', 'warn', 2500);
      return;
    }

    // Crear modal de guardado con versión + bitácora
    const existing = document.getElementById('form-save-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'form-save-modal';
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1rem';
    modal.innerHTML = `
      <div class="card" style="max-width:500px;width:100%;background:#fff">
        <div class="card-title">Guardar versión de formulación</div>
        <div class="field">
          <label>Versión</label>
          <input type="text" id="form-ver-num" class="input" value="v1.0" placeholder="Ej: v1.0, v1.1, v2.0">
        </div>
        <div class="field">
          <label>Nombre descriptivo</label>
          <input type="text" id="form-ver-nombre" class="input" placeholder="Ej: Yogur light fresa - reducción sorbato" value="${Utils.escapeHtml(this.currentFormulation.producto)}">
        </div>
        <div class="field">
          <label>Bitácora de cambios</label>
          <textarea id="form-ver-bitacora" class="input" rows="4" placeholder="Documenta qué cambió en esta versión.&#10;Ej: Se redujo estabilizante del 0.3% al 0.25% para evitar sinéresis.&#10;Ej: Se cambió sorbato K por natamicina superficial para queso."></textarea>
        </div>
        <div style="display:flex;gap:8px;margin-top:1rem">
          <button class="btn btn-primary btn-sm" onclick="PagesFormulador.saveVersion()">Guardar</button>
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('form-save-modal').remove()">Cancelar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
  },

  saveVersion() {
    if (!this.currentFormulation) return;
    const version = document.getElementById('form-ver-num').value.trim() || 'v1.0';
    const nombre = document.getElementById('form-ver-nombre').value.trim() || this.currentFormulation.producto;
    const bitacora = document.getElementById('form-ver-bitacora').value.trim();

    const form = {
      ...this.currentFormulation,
      version,
      nombre,
      bitacora,
      ts: Date.now(),
      id: Utils.uid('f')
    };

    Storage.saveFormulation(form);
    Utils.toast(`✓ Versión ${version} guardada`, 'ok', 3000);
    document.getElementById('form-save-modal').remove();
    this.renderHistory();
  },

  renderHistory() {
    const target = document.getElementById('form-history');
    if (!target) return;
    const list = Storage.getFormulations();
    if (!list.length) {
      target.innerHTML = '<p class="text-muted text-sm">Sin formulaciones guardadas. Genera una formulación y guárdala con versión y bitácora.</p>';
      return;
    }
    target.innerHTML = list.slice(0, 15).map(f => `
      <div style="padding:0.75rem 0;border-bottom:1px solid var(--border)">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${f.version ? Utils.badge(f.version, 'info') : Utils.badge('s/v', 'pending')}
          <strong>${Utils.escapeHtml(f.nombre || f.producto || 'Sin nombre')}</strong>
          ${f.modo === 'optimizacion' ? Utils.badge('Optimizada', 'amber') : Utils.badge('Nueva', 'ok')}
          <span class="text-xs text-muted">${Utils.formatDate(f.fecha || f.ts)}</span>
          ${f.sinergiasAnalizadas ? `<span class="text-xs text-muted">· ${f.sinergiasAnalizadas} aditivos analizados</span>` : ''}
          <span style="margin-left:auto;display:flex;gap:4px">
            <button class="btn btn-ghost btn-xs" onclick="PagesFormulador.loadHistory('${f.id}')">Cargar</button>
            <button class="btn btn-ghost btn-xs" onclick="PagesFormulador.viewBitacora('${f.id}')">Bitácora</button>
            <button class="btn btn-danger btn-xs" onclick="PagesFormulador.deleteHistory('${f.id}')">×</button>
          </span>
        </div>
        ${f.bitacora ? `<div class="text-sm text-muted" style="margin-top:4px;padding-left:8px;border-left:2px solid var(--proalim-pale-2)">📝 ${Utils.escapeHtml(f.bitacora)}</div>` : ''}
      </div>
    `).join('');
  },

  loadHistory(id) {
    const list = Storage.getFormulations();
    const f = list.find(x => x.id === id);
    if (!f) return;
    this.currentFormulation = f;
    const doc = document.getElementById('form-document');
    Markdown.renderInto(doc, f.markdown);
    document.getElementById('form-output').style.display = 'block';
    document.getElementById('form-meta').textContent = `Cargada: ${Utils.formatDate(f.fecha || f.ts)} · ${f.version || 's/v'}`;
    Utils.toast(`Versión ${f.version || 's/v'} cargada`, 'info', 2500);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  viewBitacora(id) {
    const list = Storage.getFormulations();
    const f = list.find(x => x.id === id);
    if (!f) return;
    const text = f.bitacora || 'Sin bitácora registrada para esta versión.';
    const existing = document.getElementById('form-bitacora-modal');
    if (existing) existing.remove();
    const modal = document.createElement('div');
    modal.id = 'form-bitacora-modal';
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1rem';
    modal.innerHTML = `
      <div class="card" style="max-width:450px;width:100%;background:#fff">
        <div class="card-title">Bitácora — ${Utils.escapeHtml(f.version || 's/v')} · ${Utils.escapeHtml(f.nombre || f.producto || '')}</div>
        <div class="callout callout-info" style="margin:0.5rem 0">${Utils.escapeHtml(text).replace(/\n/g, '<br>')}</div>
        <div class="text-xs text-muted" style="margin-bottom:0.5rem">Fecha: ${Utils.formatDate(f.fecha || f.ts)} · Producto: ${Utils.escapeHtml(f.producto || '—')}</div>
        <button class="btn btn-ghost btn-sm" onclick="document.getElementById('form-bitacora-modal').remove()">Cerrar</button>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
  },

  deleteHistory(id) {
    Storage.deleteFormulation(id);
    this.renderHistory();
    Utils.toast('Formulación eliminada', 'warn', 2000);
  },

  /* ═══ FEATURE B: FICHA DE DOSIFICACIÓN PDF ════════════════════ */
  async generateFichaDosis() {
    if (!this.currentFormulation) {
      Utils.toast('Genera o carga una formulación primero', 'warn', 2500);
      return;
    }

    // Abrir modal para datos del lote
    const existing = document.getElementById('form-ficha-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'form-ficha-modal';
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1rem';
    modal.innerHTML = `
      <div class="card" style="max-width:520px;width:100%;background:#fff;max-height:90vh;overflow-y:auto">
        <div class="card-title">Ficha de Dosificación de Lote — ISO 9001 / HACCP</div>
        <p class="text-sm text-muted">Genera un documento oficial para auditoría ARCSA con cálculos, límites regulatorios y firmas.</p>

        <div class="grid-2" style="gap:10px;margin-top:0.75rem">
          <div class="field">
            <label>Producto</label>
            <input type="text" id="ficha-producto" class="input" value="${Utils.escapeHtml(this.currentFormulation.producto || '')}">
          </div>
          <div class="field">
            <label>N° Lote</label>
            <input type="text" id="ficha-lote" class="input" placeholder="L-2026-0001">
          </div>
          <div class="field">
            <label>Volumen lote (L)</label>
            <input type="number" id="ficha-volumen" class="input" value="1000" step="0.1">
          </div>
          <div class="field">
            <label>Densidad (kg/L)</label>
            <input type="number" id="ficha-densidad" class="input" value="1.03" step="0.01">
          </div>
          <div class="field">
            <label>Rendimiento (%)</label>
            <input type="number" id="ficha-rendimiento" class="input" value="98" step="0.1">
          </div>
          <div class="field">
            <label>Fecha producción</label>
            <input type="date" id="ficha-fecha" class="input" value="${new Date().toISOString().slice(0,10)}">
          </div>
        </div>

        <h4 style="margin-top:0.75rem">Aditivos del lote</h4>
        <div id="ficha-aditivos-list"></div>
        <button class="btn btn-ghost btn-xs" style="margin-top:6px" onclick="PagesFormulador.addFichaAditivo()">+ Añadir aditivo</button>

        <div class="grid-2" style="margin-top:0.75rem;gap:10px">
          <div class="field">
            <label>Elaborado por</label>
            <input type="text" id="ficha-elaboro" class="input" placeholder="Nombre + cargo" value="Ing. Alimentos Senior">
          </div>
          <div class="field">
            <label>Aprobado por</label>
            <input type="text" id="ficha-aprobo" class="input" placeholder="Nombre + cargo" value="Jefe de Calidad">
          </div>
        </div>

        <div style="display:flex;gap:8px;margin-top:1rem">
          <button class="btn btn-primary btn-sm" onclick="PagesFormulador.renderFichaDosis()">Generar Ficha PDF</button>
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('form-ficha-modal').remove()">Cancelar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });

    this._fichaAditivos = [];
    this.addFichaAditivo();
  },

  _fichaAditivos: [],

  addFichaAditivo() {
    const i = this._fichaAditivos.length;
    this._fichaAditivos.push({ id: i, aditivoId: 0, dosis: 1000 });
    this.renderFichaAditivos();
  },

  removeFichaAditivo(idx) {
    this._fichaAditivos = this._fichaAditivos.filter(a => a.id !== idx);
    this.renderFichaAditivos();
  },

  renderFichaAditivos() {
    const target = document.getElementById('ficha-aditivos-list');
    if (!target) return;
    if (!this._fichaAditivos.length) {
      target.innerHTML = '<p class="text-xs text-muted">Sin aditivos. Añade al menos uno.</p>';
      return;
    }
    const aditivosOpts = DB.aditivos.slice(0, 30).map(a =>
      `<option value="${a.id}" data-dosis="${a.dosis_optima || 1000}" data-inen="${a.inen_2395_yogur || ''}" data-codex="${a.codex_yogur || ''}" data-ida="${a.ida_mg_kg_pc || ''}" data-precio="${a.precio_nacionalizado_ec_usd_kg || 0}">${Utils.escapeHtml(a.nombre)} (${a.e_europa || '-'})</option>`
    ).join('');

    target.innerHTML = this._fichaAditivos.map(a => `
      <div class="grid-4" style="gap:6px;margin-bottom:6px;align-items:end">
        <div style="grid-column:span 2">
          <label class="text-xs">Aditivo</label>
          <select id="ficha-ad-${a.id}" class="input" style="font-size:0.78rem;padding:5px 8px" onchange="PagesFormulador.updateFichaAditivo(${a.id})">
            <option value="">— Seleccionar —</option>
            ${aditivosOpts}
          </select>
        </div>
        <div>
          <label class="text-xs">Dosis (mg/kg)</label>
          <input type="number" id="ficha-dosis-${a.id}" class="input" value="1000" step="1" style="font-size:0.78rem;padding:5px 8px" oninput="PagesFormulador.updateFichaAditivo(${a.id})">
        </div>
        <div style="display:flex;align-items:end">
          <button class="btn btn-danger btn-xs" onclick="PagesFormulador.removeFichaAditivo(${a.id})">×</button>
        </div>
      </div>
    `).join('');
  },

  updateFichaAditivo(idx) {
    const sel = document.getElementById('ficha-ad-' + idx);
    const dosis = document.getElementById('ficha-dosis-' + idx);
    const a = this._fichaAditivos.find(x => x.id === idx);
    if (!a) return;
    a.aditivoId = parseInt(sel.value) || 0;
    a.dosis = parseFloat(dosis.value) || 0;
    // Auto-llenar dosis si se selecciona aditivo
    if (a.aditivoId && sel.selectedIndex > 0) {
      const opt = sel.options[sel.selectedIndex];
      if (!dosis.dataset.touched) {
        dosis.value = opt.dataset.dosis || 1000;
        a.dosis = parseFloat(dosis.value) || 1000;
      }
    }
  },

  async renderFichaDosis() {
    const producto = document.getElementById('ficha-producto').value.trim();
    const lote = document.getElementById('ficha-lote').value.trim() || '—';
    const volumen = parseFloat(document.getElementById('ficha-volumen').value) || 1000;
    const densidad = parseFloat(document.getElementById('ficha-densidad').value) || 1.03;
    const rendimiento = parseFloat(document.getElementById('ficha-rendimiento').value) || 98;
    const fecha = document.getElementById('ficha-fecha').value;
    const elaboro = document.getElementById('ficha-elaboro').value.trim() || '—';
    const aprobo = document.getElementById('ficha-aprobo').value.trim() || '—';

    const masaTotal = volumen * densidad;
    const masaReal = masaTotal * (rendimiento / 100);

    // Construir tabla de aditivos
    const aditivosData = this._fichaAditivos.filter(a => a.aditivoId > 0).map(a => {
      const ad = DB.getAditivoById(a.aditivoId);
      if (!ad) return null;
      const cantidadG = (masaReal * a.dosis) / 1000;
      const cantidadKg = cantidadG / 1000;
      const precio = ad.precio_nacionalizado_ec_usd_kg || 0;
      const costo = cantidadKg * precio;
      return {
        nombre: ad.nombre,
        e: ad.e_europa || '—',
        cas: ad.cas || '—',
        funcion: ad.funcion_principal || '—',
        dosis: a.dosis,
        inen: ad.inen_2395_yogur || ad.codex_yogur || 'BPF',
        ida: ad.ida_mg_kg_pc || 'NE',
        cantidadG: cantidadG.toFixed(2),
        cantidadKg: cantidadKg.toFixed(4),
        precio: precio.toFixed(2),
        costo: costo.toFixed(2)
      };
    }).filter(Boolean);

    if (!aditivosData.length) {
      Utils.toast('Añade al menos un aditivo', 'warn', 2500);
      return;
    }

    // Construir HTML de la ficha
    let fichaHtml = `
      <h2>Datos del Lote</h2>
      <table>
        <tr><td><strong>Producto</strong></td><td>${Utils.escapeHtml(producto)}</td>
            <td><strong>N° Lote</strong></td><td>${Utils.escapeHtml(lote)}</td></tr>
        <tr><td><strong>Fecha</strong></td><td>${Utils.escapeHtml(fecha)}</td>
            <td><strong>Volumen</strong></td><td>${volumen} L</td></tr>
        <tr><td><strong>Densidad</strong></td><td>${densidad} kg/L</td>
            <td><strong>Masa total</strong></td><td>${masaTotal.toFixed(2)} kg</td></tr>
        <tr><td><strong>Rendimiento</strong></td><td>${rendimiento}%</td>
            <td><strong>Masa real</strong></td><td>${masaReal.toFixed(2)} kg</td></tr>
      </table>

      <h2>Aditivos y Dosificación</h2>
      <table>
        <thead><tr>
          <th>Aditivo</th><th>Código E</th><th>CAS</th><th>Función</th>
          <th>Dosis (mg/kg)</th><th>Límite INEN</th><th>IDA</th>
          <th>Cantidad (g)</th><th>Cantidad (kg)</th>
          <th>Precio ($/kg)</th><th>Costo ($)</th>
        </tr></thead>
        <tbody>
          ${aditivosData.map(a => `<tr>
            <td><strong>${Utils.escapeHtml(a.nombre)}</strong></td>
            <td>${a.e}</td><td>${a.cas}</td><td>${Utils.escapeHtml(a.funcion)}</td>
            <td>${a.dosis}</td><td>${a.inen}</td><td>${a.ida}</td>
            <td>${a.cantidadG}</td><td>${a.cantidadKg}</td>
            <td>${a.precio}</td><td>${a.costo}</td>
          </tr>`).join('')}
        </tbody>
      </table>

      <h2>Fórmula de Cálculo</h2>
      <p><strong>Cantidad (g) = (Masa real × Dosis) / 1000</strong></p>
      <p><strong>Masa real = Volumen × Densidad × Rendimiento</strong></p>
      <p>Ejemplo: (${masaReal.toFixed(2)} kg × ${aditivosData[0].dosis} mg/kg) / 1000 = ${aditivosData[0].cantidadG} g de ${Utils.escapeHtml(aditivosData[0].nombre)}</p>

      <h2>Cumplimiento Regulatorio</h2>
      <table>
        <thead><tr><th>Aditivo</th><th>Dosis aplicada</th><th>Límite INEN/Codex</th><th>Estado</th></tr></thead>
        <tbody>
          ${aditivosData.map(a => {
            const limite = parseFloat(String(a.inen).replace(/[^0-9.]/g, '')) || 0;
            const aplicada = a.dosis;
            let estado = '✓ Cumple', estadoColor = '#1A4A1A';
            if (limite > 0 && aplicada > limite) { estado = '✗ EXCEDE'; estadoColor = '#8C2020'; }
            return `<tr>
              <td>${Utils.escapeHtml(a.nombre)}</td>
              <td>${aplicada} mg/kg</td>
              <td>${a.inen} ${limite > 0 ? 'mg/kg' : ''}</td>
              <td style="color:${estadoColor};font-weight:600">${estado}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>

      <h2>Firmas de Responsabilidad</h2>
      <table style="border:none">
        <tr style="border:none">
          <td style="border:none;text-align:center;width:33%">
            <div style="border-bottom:1px solid #000;margin:40px 20px 5px;height:1px"></div>
            <strong>Elaborado por</strong><br>${Utils.escapeHtml(elaboro)}
          </td>
          <td style="border:none;text-align:center;width:33%">
            <div style="border-bottom:1px solid #000;margin:40px 20px 5px;height:1px"></div>
            <strong>Revisado por</strong><br>Jefe de Producción
          </td>
          <td style="border:none;text-align:center;width:33%">
            <div style="border-bottom:1px solid #000;margin:40px 20px 5px;height:1px"></div>
            <strong>Aprobado por</strong><br>${Utils.escapeHtml(aprobo)}
          </td>
        </tr>
      </table>
    `;

    // Cerrar modal
    document.getElementById('form-ficha-modal').remove();

    // Generar documento ISO 9001
    return await DocTemplate.print({
      tipo: 'formulacion',
      titulo: 'Ficha de Dosificación de Lote',
      subtitulo: `${Utils.escapeHtml(producto)} — Lote ${Utils.escapeHtml(lote)} — ${fecha}`,
      contenido: fichaHtml,
      metadata: {
        reviso: 'Jefe de Producción',
        aprobo: aprobo
      }
    });
  }
};
