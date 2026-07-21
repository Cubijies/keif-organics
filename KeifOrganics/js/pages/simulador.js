/* ==========================================================================
   Keif Organics · pages/simulador.js — Simulador de Formulación Transversal
   Análisis transversal de TODOS los capítulos + informe 25+ páginas
   ========================================================================== */

const PagesSimulador = {
  _step: 1,
  _producto: {},
  _aditivos: [],
  _analisis: null,

  render(c) {
    this._step = 1;
    this._producto = {};
    this._aditivos = [];
    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Simulador Transversal · Análisis integral · Informe ejecutivo 25+ páginas</div>
        <h1 class="page-title">Simulador de Formulación Transversal</h1>
        <p class="page-desc">Sube las condiciones operativas, construye la formulación con aditivos, y obtén un análisis transversal de bioquímica, HACCP, POES, regulación, sinergias, costos, etiquetado y estadística. Genera un informe ejecutivo completo ISO 9001.</p>
      </div>

      <!-- Indicador de pasos -->
      <div class="sim-steps-bar">
        <div class="sim-step-indicator ${this._step===1?'active':''}" id="sim-ind-1" onclick="PagesSimulador.goStep(1)">
          <span class="sim-step-num">1</span> Producto
        </div>
        <div class="sim-step-line"></div>
        <div class="sim-step-indicator ${this._step===2?'active':''}" id="sim-ind-2" onclick="PagesSimulador.goStep(2)">
          <span class="sim-step-num">2</span> Aditivos
        </div>
        <div class="sim-step-line"></div>
        <div class="sim-step-indicator ${this._step===3?'active':''}" id="sim-ind-3" onclick="PagesSimulador.goStep(3)">
          <span class="sim-step-num">3</span> Análisis
        </div>
        <div class="sim-step-line"></div>
        <div class="sim-step-indicator ${this._step===4?'active':''}" id="sim-ind-4" onclick="PagesSimulador.goStep(4)">
          <span class="sim-step-num">4</span> Informe
        </div>
      </div>

      <div id="sim-content"></div>
    `;
    this.renderStep();
  },

  goStep(n) {
    if (n > 1 && !this._producto.producto) { Utils.toast('Completa el paso 1 primero', 'warn', 2000); return; }
    if (n > 2 && this._aditivos.filter(a=>a.id>0).length < 1) { Utils.toast('Añade al menos 1 aditivo', 'warn', 2000); return; }
    if (n > 3 && !this._analisis) { Utils.toast('Ejecuta el análisis primero', 'warn', 2000); return; }
    this._step = n;
    for (let i=1;i<=4;i++) {
      const el = document.getElementById('sim-ind-'+i);
      if (el) el.classList.toggle('active', i===n);
    }
    this.renderStep();
  },

  renderStep() {
    const c = document.getElementById('sim-content');
    if (!c) return;
    if (this._step === 1) this.renderStep1(c);
    else if (this._step === 2) this.renderStep2(c);
    else if (this._step === 3) this.renderStep3(c);
    else if (this._step === 4) this.renderStep4(c);
  },

  /* ═══ STEP 1: CONFIGURACIÓN DEL PRODUCTO ═══ */
  renderStep1(c) {
    c.innerHTML = `
      <div class="card">
        <div class="card-title">Paso 1 — Configuración del producto</div>
        <p class="text-sm text-muted">Define las condiciones operativas del producto a formular. Puedes cargar un JSON o completar manualmente.</p>

        <div style="margin:0.75rem 0;display:flex;gap:8px;align-items:center">
          <input type="file" id="sim-upload" accept=".json,.csv" style="font-size:0.78rem">
          <button class="btn btn-ghost btn-sm" onclick="PagesSimulador.cargarJSON()">Cargar condiciones</button>
        </div>

        <div class="grid-2" style="gap:14px;margin-top:1rem">
          <div class="field"><label>Producto lácteo *</label>
            <select id="sim-producto" class="input">
              <option value="">— Seleccionar —</option>
              <option>Yogur natural</option><option>Yogur bebible</option><option>Yogur griego</option>
              <option>Queso fresco</option><option>Queso mozzarella</option><option>Queso fundido</option>
              <option>Queso madurado</option><option>Helado cremoso</option><option>Helado premium</option>
              <option>Leche UHT</option><option>Leche pasteurizada</option><option>Leche chocolatada</option>
              <option>Bebida láctea</option><option>Dulce de leche</option><option>Mantequilla</option>
              <option>Crema de leche</option><option>Kéfir</option><option>Leche condensada</option>
              <option>Flan / pudding</option>
            </select>
          </div>
          <div class="field"><label>Volumen del lote (L) *</label><input type="number" id="sim-volumen" class="input" value="1000" step="1"></div>
          <div class="field"><label>pH objetivo *</label><input type="number" id="sim-ph" class="input" value="4.2" step="0.1"></div>
          <div class="field"><label>Temperatura de proceso (°C) *</label><input type="number" id="sim-temp-proceso" class="input" value="72" step="1"></div>
          <div class="field"><label>Temperatura de almacenamiento (°C) *</label><input type="number" id="sim-temp-almacen" class="input" value="4" step="0.5"></div>
          <div class="field"><label>Vida útil objetivo (días) *</label><input type="number" id="sim-vida-util" class="input" value="21" step="1"></div>
          <div class="field"><label>Densidad estimada (kg/L)</label><input type="number" id="sim-densidad" class="input" value="1.03" step="0.01"></div>
          <div class="field"><label>Rendimiento de proceso (%)</label><input type="number" id="sim-rendimiento" class="input" value="98" step="0.1"></div>
        </div>

        <h4 style="margin-top:0.75rem">Composición objetivo (% w/w)</h4>
        <div class="grid-4" style="gap:10px">
          <div class="field"><label>Grasa %</label><input type="number" id="sim-grasa" class="input" value="1.8" step="0.1"></div>
          <div class="field"><label>Proteína %</label><input type="number" id="sim-proteina" class="input" value="2.7" step="0.1"></div>
          <div class="field"><label>Azúcar %</label><input type="number" id="sim-azucar" class="input" value="5.0" step="0.1"></div>
          <div class="field"><label>Sólidos totales %</label><input type="number" id="sim-solidos" class="input" value="12.5" step="0.1"></div>
        </div>

        <h4 style="margin-top:0.75rem">Restricciones</h4>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${['Clean label','Sin lactosa','Vegano','Halal','Kosher','Non-GMO','Bajo sodio','Sin azúcar'].map(r =>
            `<label style="display:flex;align-items:center;gap:4px;font-size:0.8rem;font-weight:normal"><input type="checkbox" id="sim-rest-${r.replace(/\s/g,'')}" value="${r}"> ${r}</label>`
          ).join('')}
        </div>

        <h4 style="margin-top:0.75rem">Presupuesto máximo aditivos (USD/kg producto)</h4>
        <div class="field"><input type="number" id="sim-presupuesto" class="input" value="0.05" step="0.001"></div>

        <div style="margin-top:1rem;display:flex;justify-content:flex-end">
          <button class="btn btn-primary" onclick="PagesSimulador.guardarProducto()">Continuar →</button>
        </div>
      </div>
    `;
  },

  cargarJSON() {
    const f = document.getElementById('sim-upload').files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (e) => {
      try {
        const d = JSON.parse(e.target.result);
        ['producto','volumen','ph','temp-proceso','temp-almacen','vida-util','densidad','rendimiento','grasa','proteina','azucar','solidos','presupuesto'].forEach(k => {
          const el = document.getElementById('sim-'+k);
          if (el && d[k]) el.value = d[k];
        });
        Utils.toast('✓ Condiciones cargadas', 'ok', 2000);
      } catch(err) { Utils.toast('Error: '+err.message, 'danger', 3000); }
    };
    r.readAsText(f);
  },

  guardarProducto() {
    const producto = document.getElementById('sim-producto').value;
    if (!producto) { Utils.toast('Selecciona un producto', 'warn', 2000); return; }
    this._producto = {
      producto,
      volumen: parseFloat(document.getElementById('sim-volumen').value) || 1000,
      ph: parseFloat(document.getElementById('sim-ph').value) || 4.2,
      tempProceso: parseFloat(document.getElementById('sim-temp-proceso').value) || 72,
      tempAlmacen: parseFloat(document.getElementById('sim-temp-almacen').value) || 4,
      vidaUtil: parseInt(document.getElementById('sim-vida-util').value) || 21,
      densidad: parseFloat(document.getElementById('sim-densidad').value) || 1.03,
      rendimiento: parseFloat(document.getElementById('sim-rendimiento').value) || 98,
      grasa: parseFloat(document.getElementById('sim-grasa').value) || 0,
      proteina: parseFloat(document.getElementById('sim-proteina').value) || 0,
      azucar: parseFloat(document.getElementById('sim-azucar').value) || 0,
      solidos: parseFloat(document.getElementById('sim-solidos').value) || 0,
      presupuesto: parseFloat(document.getElementById('sim-presupuesto').value) || 0.05,
      restricciones: []
    };
    document.querySelectorAll('[id^="sim-rest-"]').forEach(el => {
      if (el.checked) this._producto.restricciones.push(el.value);
    });
    this._producto.masaTotal = this._producto.volumen * this._producto.densidad;
    this._producto.masaReal = this._producto.masaTotal * (this._producto.rendimiento / 100);
    this.goStep(2);
  },

  /* ═══ STEP 2: CONSTRUCTOR DE ADITIVOS ═══ */
  renderStep2(c) {
    c.innerHTML = `
      <div class="card">
        <div class="card-title">Paso 2 — Constructor de aditivos (interactivo)</div>
        <p class="text-sm text-muted">Añade aditivos. El sistema analiza en tiempo real: sinergias, antagonismos, límites INEN, IDA acumulada, costos y proporciones.</p>

        <!-- Resumen del producto -->
        <div class="callout callout-info" style="margin-top:0.75rem">
          <span class="callout-title">Producto configurado</span>
          ${Utils.escapeHtml(this._producto.producto)} · ${this._producto.volumen} L · ${this._producto.masaReal.toFixed(0)} kg · pH ${this._producto.ph} · ${this._producto.tempAlmacen}°C · VU objetivo: ${this._producto.vidaUtil} días
        </div>

        <!-- Selector -->
        <div style="display:flex;gap:8px;align-items:flex-end;margin-top:0.75rem;flex-wrap:wrap">
          <div style="flex:1;min-width:200px">
            <label style="font-size:0.75rem;font-weight:600;color:var(--ink-2);display:block;margin-bottom:4px">Añadir ingrediente/aditivo</label>
            <select id="sim-add-select" class="input" onchange="PagesSimulador.addAditivo()">
              <option value="">— Seleccionar (${DB.aditivos.length} disponibles) —</option>
              ${DB.aditivos.map(a => `<option value="${a.id}">${Utils.escapeHtml(a.nombre)} ${a.e_europa?'('+a.e_europa+')':''} — ${Utils.escapeHtml(a.funcion_principal||'')}</option>`).join('')}
            </select>
          </div>
          <button class="btn btn-amber btn-sm" onclick="PagesSimulador.openCustomIngredient()">+ Ingrediente personalizado</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesSimulador.cargarRecomendados()">Cargar recomendados</button>
          <button class="btn btn-danger btn-sm" onclick="PagesSimulador.limpiarAditivos()">Limpiar</button>
        </div>

        <!-- Tabla de aditivos -->
        <div id="sim-adit-table" style="margin-top:1rem"></div>

        <!-- Panel de análisis en tiempo real -->
        <div id="sim-realtime" style="margin-top:1rem"></div>

        <div style="margin-top:1rem;display:flex;justify-content:space-between">
          <button class="btn btn-ghost" onclick="PagesSimulador.goStep(1)">← Volver</button>
          <button class="btn btn-primary" onclick="PagesSimulador.ejecutarAnalisis()">Analizar formulación →</button>
        </div>
      </div>
    `;
    this.renderAditivos();
  },

  addAditivo() {
    const sel = document.getElementById('sim-add-select');
    const id = parseInt(sel.value);
    if (!id) return;
    const ad = DB.getAditivoById(id);
    if (!ad) return;
    this._aditivos.push({
      id, nombre: ad.nombre, e: ad.e_europa, funcion: ad.funcion_principal,
      dosis: ad.dosis_optima || 1000, pureza: ad.pureza_pct || 100,
      precio: ad.precio_nacionalizado_ec_usd_kg || 0,
      ida: ad.ida_mg_kg_pc, inen: ad.inen_2395_yogur || ad.codex_yogur || 'BPF',
      cas: ad.cas, formula: ad.formula_molecular
    });
    sel.value = '';
    this.renderAditivos();
  },

  cargarRecomendados() {
    // Cargar aditivos típicos según producto
    const prod = this._producto.producto.toLowerCase();
    this._aditivos = [];
    const cats = { conservante: [], estabilizante: [], emulsionante: [], acidulante: [], antioxidante: [] };
    DB.aditivos.forEach(a => {
      const f = (a.funcion_principal || '').toLowerCase();
      if (f.includes('conservante') && cats.conservante.length < 2) cats.conservante.push(a);
      if (f.includes('estabilizante') && cats.estabilizante.length < 2) cats.estabilizante.push(a);
      if (f.includes('emulsionante') && cats.emulsionante.length < 1) cats.emulsionante.push(a);
      if (f.includes('acidulante') && cats.acidulante.length < 1) cats.acidulante.push(a);
      if (f.includes('antioxidante') && cats.antioxidante.length < 1) cats.antioxidante.push(a);
    });
    Object.values(cats).flat().forEach(ad => {
      this._aditivos.push({
        id: ad.id, nombre: ad.nombre, e: ad.e_europa, funcion: ad.funcion_principal,
        dosis: ad.dosis_optima || 1000, pureza: ad.pureza_pct || 100,
        precio: ad.precio_nacionalizado_ec_usd_kg || 0,
        ida: ad.ida_mg_kg_pc, inen: ad.inen_2395_yogur || ad.codex_yogur || 'BPF',
        cas: ad.cas, formula: ad.formula_molecular
      });
    });
    this.renderAditivos();
    Utils.toast('✓ Aditivos recomendados cargados', 'ok', 2000);
  },

  limpiarAditivos() { this._aditivos = []; this.renderAditivos(); },

  /* ═══ INGREDIENTE PERSONALIZADO ═══ */
  openCustomIngredient() {
    const existing = document.getElementById('sim-custom-modal');
    if (existing) existing.remove();
    const modal = document.createElement('div');
    modal.id = 'sim-custom-modal';
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1rem';
    modal.innerHTML = `
      <div class="card" style="max-width:550px;width:100%;background:#fff;max-height:90vh;overflow-y:auto">
        <div class="card-title">Ingrediente personalizado</div>
        <p class="text-sm text-muted">Define un ingrediente propio con todos los parámetros disponibles. Se añadirá a la formulación del simulador.</p>
        <div class="grid-2" style="gap:10px;margin-top:0.75rem">
          <div class="field"><label>Nombre *</label><input type="text" id="ci-nombre" class="input" placeholder="Ej: Cuajo microbial importado"></div>
          <div class="field"><label>Código E / INS</label><input type="text" id="ci-e" class="input" placeholder="Ej: E1106 o dejar vacío"></div>
          <div class="field"><label>CAS</label><input type="text" id="ci-cas" class="input" placeholder="Ej: 9073-79-2"></div>
          <div class="field"><label>Función principal *</label>
            <select id="ci-funcion" class="input">
              <option>Conservante</option><option>Estabilizante</option><option>Emulsionante</option>
              <option>Acidulante</option><option>Antioxidante</option><option>Colorante</option>
              <option>Edulcorante</option><option>Saborizante</option><option>Aromatizante</option>
              <option>Coagulante</option><option>Enzima</option><option>Cultivo iniciador</option>
              <option>Cultivo probiótico</option><option>Proteína funcional</option><option>Fibra funcional</option>
              <option>Sal fundente</option><option>Suplemento vitamínico</option>
              <option>Espesante</option><option>Gelificante</option><option>Ingrediente base</option>
              <option>Otro</option>
            </select>
          </div>
          <div class="field"><label>Dosis recomendada (mg/kg)</label><input type="number" id="ci-dosis" class="input" value="1000" step="1"></div>
          <div class="field"><label>Unidad de dosis</label><input type="text" id="ci-unidad" class="input" value="mg/kg" placeholder="mg/kg, %, mL/L..."></div>
          <div class="field"><label>Pureza (%)</label><input type="number" id="ci-pureza" class="input" value="100" step="0.1"></div>
          <div class="field"><label>Temperatura máxima (°C)</label><input type="number" id="ci-tempmax" class="input" value="100" step="1"></div>
          <div class="field"><label>pH óptimo</label><input type="text" id="ci-ph" class="input" placeholder="Ej: 5.0-6.5"></div>
          <div class="field"><label>Solubilidad en agua (g/100mL)</label><input type="text" id="ci-solub" class="input" placeholder="Ej: 58.2"></div>
          <div class="field"><label>Precio EC (USD/kg)</label><input type="number" id="ci-precio" class="input" value="0" step="0.1"></div>
          <div class="field"><label>IDA (mg/kg pc/día)</label><input type="text" id="ci-ida" class="input" placeholder="Ej: 25 o NE"></div>
          <div class="field"><label>Límite INEN (mg/kg)</label><input type="text" id="ci-inen" class="input" placeholder="Ej: 300 o BPF"></div>
          <div class="field"><label>Alérgeno Big9</label><input type="text" id="ci-alergeno" class="input" value="No" placeholder="Leche, Soya, No..."></div>
          <div class="field"><label>Etiqueta EC (declaración)</label><input type="text" id="ci-etiqueta" class="input" placeholder="Ej: conservante (INS 202)"></div>
        </div>
        <div class="field"><label>Observaciones</label><textarea id="ci-obs" class="input" rows="2" placeholder="Notas técnicas, temperatura óptima, advertencias..."></textarea></div>
        <div style="display:flex;gap:8px;margin-top:1rem">
          <button class="btn btn-primary btn-sm" onclick="PagesSimulador.saveCustomIngredient()">+ Añadir a formulación</button>
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('sim-custom-modal').remove()">Cancelar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
  },

  saveCustomIngredient() {
    const nombre = document.getElementById('ci-nombre').value.trim();
    if (!nombre) { Utils.toast('Ingresa el nombre', 'warn', 2000); return; }
    this._aditivos.push({
      id: 'custom_' + Date.now(),
      nombre: nombre,
      e: document.getElementById('ci-e').value.trim() || null,
      cas: document.getElementById('ci-cas').value.trim() || null,
      funcion: document.getElementById('ci-funcion').value,
      dosis: parseFloat(document.getElementById('ci-dosis').value) || 1000,
      unidad: document.getElementById('ci-unidad').value || 'mg/kg',
      pureza: parseFloat(document.getElementById('ci-pureza').value) || 100,
      tempMax: parseFloat(document.getElementById('ci-tempmax').value) || null,
      ph: document.getElementById('ci-ph').value.trim() || null,
      solub: document.getElementById('ci-solub').value.trim() || null,
      precio: parseFloat(document.getElementById('ci-precio').value) || 0,
      ida: document.getElementById('ci-ida').value.trim() || null,
      inen: document.getElementById('ci-inen').value.trim() || 'BPF',
      alergeno: document.getElementById('ci-alergeno').value.trim() || 'No',
      etiqueta: document.getElementById('ci-etiqueta').value.trim() || nombre,
      obs: document.getElementById('ci-obs').value.trim(),
      custom: true
    });
    document.getElementById('sim-custom-modal').remove();
    this.renderAditivos();
    Utils.toast('✓ Ingrediente personalizado añadido', 'ok', 2000);
  },

  removeAditivo(i) { this._aditivos.splice(i,1); this.renderAditivos(); },

  updateDosis(i, val) { this._aditivos[i].dosis = parseFloat(val) || 0; this.renderRealtime(); },

  renderAditivos() {
    const t = document.getElementById('sim-adit-table');
    if (!t) return;
    if (!this._aditivos.length) {
      t.innerHTML = '<p class="text-muted text-sm">Sin aditivos. Selecciona del dropdown o click "Cargar recomendados".</p>';
      this.renderRealtime();
      return;
    }
    t.innerHTML = `
      <div class="tbl-wrap"><table style="font-size:0.8rem">
        <thead><tr><th>Aditivo</th><th>E</th><th>Función</th><th>Dosis (mg/kg)</th><th>Límite INEN</th><th>Cantidad (g)</th><th>Costo (USD)</th><th>% costo</th><th></th></tr></thead>
        <tbody>
          ${this._aditivos.map((a, i) => {
            const cantG = (this._producto.masaReal * a.dosis) / 1000;
            const costo = (cantG / 1000) * a.precio;
            return `<tr>
              <td><strong>${Utils.escapeHtml(a.nombre)}</strong></td>
              <td>${a.e ? Utils.codeTag(a.e,'e-num') : '—'}</td>
              <td class="text-xs">${Utils.escapeHtml(a.funcion||'—')}</td>
              <td><input type="number" value="${a.dosis}" step="50" style="font-size:0.75rem;padding:3px 6px;width:80px;border:1px solid var(--border);border-radius:4px" onchange="PagesSimulador.updateDosis(${i}, this.value)"></td>
              <td class="mono">${Utils.escapeHtml(String(a.inen))}</td>
              <td class="mono">${cantG.toFixed(1)}</td>
              <td class="mono">$${costo.toFixed(2)}</td>
              <td class="mono">${((costo / this._producto.masaReal) * 1000).toFixed(3)}%</td>
              <td><button class="btn btn-danger btn-xs" onclick="PagesSimulador.removeAditivo(${i})">×</button></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table></div>
    `;
    this.renderRealtime();
  },

  renderRealtime() {
    const t = document.getElementById('sim-realtime');
    if (!t) return;
    if (this._aditivos.length < 1) { t.innerHTML = ''; return; }

    // 1. Sinergias
    let sinergias = 0, antagonismos = 0, neutrales = 0;
    const pares = [];
    for (let i=0;i<this._aditivos.length;i++) {
      for (let j=i+1;j<this._aditivos.length;j++) {
        const inter = DB.getInteraccion(this._aditivos[i].id, this._aditivos[j].id);
        if (inter) {
          const tp = (inter.tipo||'').toLowerCase();
          if (tp.includes('sinerg')) sinergias++;
          else if (tp.includes('antag')||tp.includes('incompat')) antagonismos++;
          else neutrales++;
          pares.push({a1:this._aditivos[i].nombre, a2:this._aditivos[j].nombre, tipo:inter.tipo, efecto:inter.efecto});
        } else neutrales++;
      }
    }

    // 2. IDA acumulada
    let idaTotal = 0;
    this._aditivos.forEach(a => {
      if (a.ida && a.ida !== 'NE' && !isNaN(parseFloat(a.ida))) {
        const contrib = (this._producto.masaReal * a.dosis) / 70000; // 70kg persona
        idaTotal += contrib / (parseFloat(a.ida) * 70); // fracción de IDA
      }
    });

    // 3. Costo total
    let costoTotal = 0;
    this._aditivos.forEach(a => {
      const cantG = (this._producto.masaReal * a.dosis) / 1000;
      costoTotal += (cantG/1000) * a.precio;
    });
    const costoPerKg = costoTotal / this._producto.masaReal;
    const presupuestoOk = costoPerKg <= this._producto.presupuesto;

    // 4. Límites INEN
    const excedeLimite = this._aditivos.filter(a => {
      const lim = parseFloat(String(a.inen).replace(/[^0-9.]/g,''));
      return lim > 0 && a.dosis > lim;
    });

    t.innerHTML = `
      <div class="grid-4">
        ${Utils.statCard('Sinergias', sinergias, 'positivas', 'lacteo')}
        ${Utils.statCard('Antagonismos', antagonismos, 'incompatibles', antagonismos>0?'amber':'lacteo')}
        ${Utils.statCard('Costo total', '$'+costoTotal.toFixed(2), '$'+costoPerKg.toFixed(4)+'/kg producto', presupuestoOk?'lacteo':'amber')}
        ${Utils.statCard('IDA acumulada', (idaTotal*100).toFixed(2)+'%', idaTotal>1?'EXCEDE':'seguro', idaTotal>1?'amber':'lacteo')}
      </div>
      ${antagonismos>0 ? `<div class="callout callout-alert" style="margin-top:0.5rem"><span class="callout-title">⚠ Antagonismos detectados</span>${pares.filter(p=>(p.tipo||'').toLowerCase().includes('antag')||(p.tipo||'').toLowerCase().includes('incompat')).map(p=>`${p.a1} × ${p.a2}: ${p.efecto}`).join('<br>')}</div>` : ''}
      ${excedeLimite.length ? `<div class="callout callout-warn" style="margin-top:0.5rem"><span class="callout-title">⚠ Excede límite INEN</span>${excedeLimite.map(a=>`${a.nombre}: ${a.dosis} mg/kg vs límite ${a.inen}`).join('<br>')}</div>` : ''}
      ${!presupuestoOk ? `<div class="callout callout-warn"><span class="callout-title">⚠ Excede presupuesto</span>Costo $${costoPerKg.toFixed(4)}/kg vs presupuesto $${this._producto.presupuesto}/kg</div>` : ''}
      ${sinergias>0 ? `<div class="callout callout-ok" style="margin-top:0.5rem"><span class="callout-title">✓ Sinergias positivas</span>${pares.filter(p=>(p.tipo||'').toLowerCase().includes('sinerg')).map(p=>`${p.a1} + ${p.a2}: ${p.efecto}`).join('<br>')}</div>` : ''}
    `;
  },

  /* ═══ STEP 3: ANÁLISIS TRANSVERSAL ═══ */
  ejecutarAnalisis() {
    Utils.toast('Ejecutando análisis transversal...', 'info', 2000);
    setTimeout(() => {
      this._analisis = this._runAnalisisTransversal();
      this.goStep(3);
    }, 500);
  },

  _runAnalisisTransversal() {
    const p = this._producto;
    const ads = this._aditivos;
    const masa = p.masaReal;

    // === 1. BIOQUÍMICA ===
    const bioquimica = {
      ph_optimo: ads.map(a => {
        const ad = DB.getAditivoById(a.id);
        return { nombre: a.nombre, ph: ad?.ph_optimo || 'N/D', compatible: !ad?.ph_optimo || p.ph >= parseFloat(ad.ph_optimo.split('-')[0]) && p.ph <= parseFloat(ad.ph_optimo.split('-')[1] || 99) };
      }),
      solubilidad: ads.map(a => {
        const ad = DB.getAditivoById(a.id);
        return { nombre: a.nombre, agua: ad?.solub_agua_g100mL || 'N/D' };
      }),
      temp_max: ads.map(a => {
        const ad = DB.getAditivoById(a.id);
        return { nombre: a.nombre, tempMax: ad?.temperatura_maxima || 'N/D', estable: !ad?.temperatura_maxima || p.tempProceso <= ad.temperatura_maxima };
      })
    };

    // === 2. SINERGIAS ===
    const sinergias = { positivas: [], antagonismos: [], neutrales: 0, total: 0 };
    for (let i=0;i<ads.length;i++) {
      for (let j=i+1;j<ads.length;j++) {
        sinergias.total++;
        const inter = DB.getInteraccion(ads[i].id, ads[j].id);
        if (inter) {
          const tp = (inter.tipo||'').toLowerCase();
          const item = { a1: ads[i].nombre, a2: ads[j].nombre, tipo: inter.tipo, efecto: inter.efecto, mecanismo: inter.mecanismo || '', intensidad: inter.intensidad || '' };
          if (tp.includes('sinerg')) sinergias.positivas.push(item);
          else if (tp.includes('antag')||tp.includes('incompat')) sinergias.antagonismos.push(item);
          else sinergias.neutrales++;
        } else sinergias.neutrales++;
      }
    }

    // === 3. HACCP (PCC identificados) ===
    const haccp = {
      pccs: [],
      peligros: [],
      limites: []
    };
    // PCC1: Pasteurización (siempre presente en lácteos)
    haccp.pccs.push({ pcc: 'PCC1 Pasteurización', peligro: 'Patógenos (Listeria, Salmonella, E. coli)', limite: `≥ ${p.tempProceso}°C × 15s`, monitoreo: 'Termómetro cada 30 min', accion: 'Reprocesar lote' });
    // PCC2: pH (si hay conservantes ácido-dependientes)
    const conservaAcido = ads.find(a => { const ad=DB.getAditivoById(a.id); return a.funcion && a.funcion.toLowerCase().includes('conservante'); });
    if (conservaAcido) {
      haccp.pccs.push({ pcc: 'PCC2 pH', peligro: 'Crecimiento microbiano', limite: `pH ≤ ${p.ph + 0.3}`, monitoreo: 'pH-metro cada lote', accion: 'Ajustar con acidulante' });
    }
    // PCC3: Almacenamiento refrigerado
    if (p.tempAlmacen <= 8) {
      haccp.pccs.push({ pcc: 'PCC3 Refrigeración', peligro: 'Proliferación microbiana', limite: `≤ ${p.tempAlmacen + 2}°C`, monitoreo: 'Data logger continuo', accion: 'Descartar si >4h fuera de rango' });
    }
    // PCC4: Dosis de conservante
    if (conservaAcido) {
      const lim = conservaAcido.inen;
      haccp.pccs.push({ pcc: 'PCC4 Dosis conservante', peligro: 'Incumplimiento legal / ineficacia', limite: `${conservaAcido.dosis} mg/kg (máx ${lim})`, monitoreo: 'HPLC lote a lote', accion: 'Ajustar dosis' });
    }

    // === 4. POES ===
    const poes = [
      { codigo: 'POES-01', desc: 'Limpieza y desinfección de equipos post-proceso', freq: 'Después de cada lote' },
      { codigo: 'POES-02', desc: 'Sanitización de superficies de contacto', freq: 'Cada 4 horas' },
      { codigo: 'POES-03', desc: 'Higiene de personal (lavado de manos)', freq: 'Cada 30 min / entrada' },
      { codigo: 'POES-04', desc: 'Control de plagas en área de proceso', freq: 'Semanal' },
      { codigo: 'POES-05', desc: 'Limpieza de cámaras de almacenamiento', freq: 'Semanal' },
    ];
    if (ads.find(a => a.funcion && a.funcion.toLowerCase().includes('colorante'))) {
      poes.push({ codigo: 'POES-06', desc: 'Limpieza profunda por colorantes (manchas)', freq: 'Después de cada lote' });
    }

    // === 5. REGULATORIO ===
    const regulatorio = ads.map(a => {
      const ad = DB.getAditivoById(a.id);
      const limINEN = parseFloat(String(a.inen).replace(/[^0-9.]/g,'')) || 0;
      return {
        nombre: a.nombre, e: a.e, dosis: a.dosis,
        inen: a.inen, cumple: !limINEN || a.dosis <= limINEN,
        arcsa: ad?.arcsa_autorizado || '?',
        codex: ad?.codex_yogur || 'BPF',
        fda: ad?.fda_status || '?',
        etiqueta: ad?.etiqueta_ec_funcion_ins || '—'
      };
    });
    const cumpleTodo = regulatorio.every(r => r.cumple);

    // === 6. DOSIFICACIÓN ===
    const dosificacion = ads.map(a => {
      const cantG = (masa * a.dosis) / 1000;
      const cantKg = cantG / 1000;
      const costo = cantKg * a.precio;
      return { ...a, cantG: cantG.toFixed(1), cantKg: cantKg.toFixed(4), costo: costo.toFixed(2), costoPerKg: (costo/masa*1000).toFixed(4) };
    });
    const costoTotal = dosificacion.reduce((s,d) => s + parseFloat(d.costo), 0);

    // === 7. VIDA ÚTIL (Arrhenius) ===
    const Ea = 75; // kJ/mol típico
    const R = 8.314;
    const tRefK = 273.15; // 0°C
    const tAlmK = p.tempAlmacen + 273.15;
    const vuRef = p.vidaUtil * 3; // Vida a 0°C (aprox 3x la objetivo)
    const fa = Math.exp((Ea*1000/R)*(1/tRefK - 1/tAlmK));
    const vuPredicha = Math.round(vuRef / fa);

    // === 8. ECONÓMICO ===
    const costoIngredientes = masa * 0.55; // aprox $0.55/kg
    const economico = {
      costoAditivos: costoTotal,
      costoIngredientes,
      costoTotal: costoTotal + costoIngredientes,
      costoPerKg: (costoTotal + costoIngredientes) / masa,
      costoPerL: (costoTotal + costoIngredientes) / p.volumen,
      desglose: dosificacion.map(d => ({ nombre: d.nombre, costo: parseFloat(d.costo), pct: (parseFloat(d.costo)/costoTotal*100).toFixed(1) }))
    };

    // === 9. ETIQUETADO ===
    const etiquetado = {
      declaraciones: ads.map(a => {
        const ad = DB.getAditivoById(a.id);
        return ad?.etiqueta_ec_funcion_ins || `${a.funcion?.toLowerCase()||'aditivo'} (${a.nombre} INS ${a.e?.replace('E','')||'—'})`;
      }),
      alergenos: ['Leche'],
      frases: [],
      semaforo: {
        grasas: p.grasa <= 3 ? 'BAJO' : p.grasa <= 17.5 ? 'MEDIO' : 'ALTO',
        azucares: p.azucar <= 5 ? 'BAJO' : p.azucar <= 22.5 ? 'MEDIO' : 'ALTO'
      }
    };
    if (ads.find(a => a.funcion && a.funcion.toLowerCase().includes('edulcorante'))) {
      etiquetado.frases.push('Contiene edulcorante(s) — No recomendable en niños');
    }

    // === 10. RIESGOS ===
    const riesgos = [];
    if (sinergias.antagonismos.length) riesgos.push({ riesgo: 'Incompatibilidad entre aditivos', prob: 4, imp: 4, nivel: 16, clase: 'Alto', accion: 'Reformular: sustituir aditivo antagónico' });
    if (!cumpleTodo) riesgos.push({ riesgo: 'Incumplimiento regulatorio INEN', prob: 5, imp: 5, nivel: 25, clase: 'Alto', accion: 'Reducir dosis a límite legal' });
    if (vuPredicha < p.vidaUtil) riesgos.push({ riesgo: 'Vida útil predicha menor al objetivo', prob: 3, imp: 4, nivel: 12, clase: 'Medio', accion: 'Aumentar conservante o reducir temp almacenamiento' });
    if (!presupuestoOk(p)) riesgos.push({ riesgo: 'Costo de aditivos excede presupuesto', prob: 3, imp: 3, nivel: 9, clase: 'Medio', accion: 'Optimizar dosis o buscar alternativas económicas' });
    riesgos.push({ riesgo: 'Contaminación cruzada en proceso', prob: 2, imp: 5, nivel: 10, clase: 'Medio', accion: 'Reforzar POES y separación de líneas' });
    riesgos.push({ riesgo: 'Falla de cadena de frío', prob: 2, imp: 4, nivel: 8, clase: 'Medio', accion: 'Data logger + alarma temperatura' });

    // === 11. RECOMENDACIONES ===
    const recomendaciones = [];
    if (sinergias.positivas.length) recomendaciones.push(`✓ Aprovechar sinergias: ${sinergias.positivas.map(s=>s.a1+'+'+s.a2).join(', ')}. Considerar reducir dosis individuales 10-15%.`);
    if (sinergias.antagonismos.length) recomendaciones.push(`⚠ Resolver antagonismos: ${sinergias.antagonismos.map(s=>s.a1+'×'+s.a2).join(', ')}. Sustituir o separar en el tiempo.`);
    if (vuPredicha < p.vidaUtil) recomendaciones.push(`⚠ Vida útil predicha (${vuPredicha} días) < objetivo (${p.vidaUtil}). Aumentar conservante o mejorar cadena de frío.`);
    if (vuPredicha >= p.vidaUtil) recomendaciones.push(`✓ Vida útil predicha (${vuPredicha} días) ≥ objetivo (${p.vidaUtil}). Formulación viable.`);
    if (cumpleTodo) recomendaciones.push(`✓ Todos los aditivos cumplen límites INEN. Formulación legalmente viable.`);
    recomendaciones.push(`📋 Declarar en etiqueta: ${etiquetado.declaraciones.join('; ')}.`);
    recomendaciones.push(`🧪 Monitorear PCC: ${haccp.pccs.map(p=>p.pcc).join(', ')}.`);
    recomendaciones.push(`💰 Costo total aditivos: $${costoTotal.toFixed(2)} ($${economico.costoPerKg.toFixed(4)}/kg producto).`);
    if (etiquetado.frases.length) recomendaciones.push(`🏷️ Frases obligatorias: ${etiquetado.frases.join('; ')}.`);

    function presupuestoOk(p) { return economico.costoPerKg <= p.presupuesto; }

    return {
      bioquimica, sinergias, haccp, poes, regulatorio, dosificacion,
      vidaUtil: { predicha: vuPredicha, objetivo: p.vidaUtil, fa: fa.toFixed(3), Ea },
      economico, etiquetado, riesgos, recomendaciones, cumpleTodo,
      masa, producto: p
    };
  },

  renderStep3(c) {
    const a = this._analisis;
    if (!a) { c.innerHTML = '<p class="text-muted">Sin análisis</p>'; return; }

    c.innerHTML = `
      <div class="card">
        <div class="card-title">Paso 3 — Resultados del análisis transversal</div>
        <p class="text-sm text-muted">Análisis ejecutado sobre ${this._aditivos.length} aditivos × 11 dimensiones. Revisa cada módulo y genera el informe.</p>

        <!-- KPIs -->
        <div class="grid-4" style="margin-top:0.75rem">
          ${Utils.statCard('Sinergias', a.sinergias.positivas.length, 'positivas', 'lacteo')}
          ${Utils.statCard('Antagonismos', a.sinergias.antagonismos.length, 'incompatibles', a.sinergias.antagonismos.length?'amber':'lacteo')}
          ${Utils.statCard('Vida útil', a.vidaUtil.predicha+' días', 'vs obj '+a.vidaUtil.objetivo, a.vidaUtil.predicha>=a.vidaUtil.objetivo?'lacteo':'amber')}
          ${Utils.statCard('Cumplimiento', a.cumpleTodo?'100%':'PARCIAL', 'INEN/ARCSA', a.cumpleTodo?'lacteo':'amber')}
        </div>

        <!-- Tabs de resultados -->
        <div class="secciones-nav" style="margin-top:1rem">
          <button class="sec-btn active" onclick="PagesSimulador.showAnalisis(0,this)">Bioquímica</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(1,this)">Sinergias</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(2,this)">HACCP</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(3,this)">POES</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(4,this)">Regulatorio</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(5,this)">Vida útil</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(6,this)">Económico</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(7,this)">Etiquetado</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(8,this)">Riesgos</button>
          <button class="sec-btn" onclick="PagesSimulador.showAnalisis(9,this)">Recomendaciones</button>
        </div>

        <div id="sim-analisis-content" style="margin-top:1rem"></div>

        <div style="margin-top:1.5rem;display:flex;justify-content:space-between">
          <button class="btn btn-ghost" onclick="PagesSimulador.goStep(2)">← Volver</button>
          <button class="btn btn-primary" onclick="PagesSimulador.generarInforme()">Generar informe ejecutivo (25+ páginas) →</button>
        </div>
      </div>
    `;
    this.showAnalisis(0, document.querySelector('.sec-btn'));
  },

  showAnalisis(idx, btn) {
    document.querySelectorAll('.sec-btn').forEach(b=>b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const t = document.getElementById('sim-analisis-content');
    const a = this._analisis;
    if (!t || !a) return;

    const tabs = [
      // 0 Bioquímica
      () => `<h3>Análisis bioquímico</h3>
        <h4>pH compatibilidad</h4><div class="tbl-wrap"><table><thead><tr><th>Aditivo</th><th>pH óptimo</th><th>Compatible</th></tr></thead><tbody>
        ${a.bioquimica.ph_optimo.map(p=>`<tr><td>${Utils.escapeHtml(p.nombre)}</td><td class="mono">${Utils.escapeHtml(String(p.ph))}</td><td>${p.compatible?Utils.badge('Sí','ok'):Utils.badge('No','danger')}</td></tr>`).join('')}</tbody></table></div>
        <h4>Solubilidad</h4><div class="tbl-wrap"><table><thead><tr><th>Aditivo</th><th>Sol. agua (g/100mL)</th></tr></thead><tbody>
        ${a.bioquimica.solubilidad.map(s=>`<tr><td>${Utils.escapeHtml(s.nombre)}</td><td class="mono">${Utils.escapeHtml(String(s.agua))}</td></tr>`).join('')}</tbody></table></div>
        <h4>Estabilidad térmica</h4><div class="tbl-wrap"><table><thead><tr><th>Aditivo</th><th>Temp máx (°C)</th><th>Estable al proceso</th></tr></thead><tbody>
        ${a.bioquimica.temp_max.map(t=>`<tr><td>${Utils.escapeHtml(t.nombre)}</td><td class="mono">${Utils.escapeHtml(String(t.tempMax))}</td><td>${t.estable?Utils.badge('Sí','ok'):Utils.badge('No','danger')}</td></tr>`).join('')}</tbody></table></div>`,

      // 1 Sinergias
      () => {
        let html = '<h3>Análisis de compatibilidad</h3>';
        html += '<div class="grid-3">' + Utils.statCard('Sinergias',a.sinergias.positivas.length,'positivas','lacteo') + Utils.statCard('Antagonismos',a.sinergias.antagonismos.length,'incompatibles','amber') + Utils.statCard('Neutrales',a.sinergias.neutrales,'sin interacción','proalim') + '</div>';
        if (a.sinergias.positivas.length) {
          html += '<h4>Sinergias positivas</h4>';
          html += a.sinergias.positivas.map(function(s) { return '<div class="sinergia-item"><div class="sinergia-combo">' + Utils.escapeHtml(s.a1) + ' + ' + Utils.escapeHtml(s.a2) + '</div><div class="sinergia-mec">' + Utils.escapeHtml(s.efecto) + '</div></div>'; }).join('');
        }
        if (a.sinergias.antagonismos.length) {
          html += '<h4>Antagonismos</h4>';
          html += a.sinergias.antagonismos.map(function(s) { return '<div class="incompat-item"><div class="incompat-title">' + Utils.escapeHtml(s.a1) + ' × ' + Utils.escapeHtml(s.a2) + '</div><div class="text-sm">' + Utils.escapeHtml(s.efecto) + '</div></div>'; }).join('');
        }
        return html;
      },

      // 2 HACCP
      () => `<h3>Plan HACCP identificado</h3><div class="tbl-wrap"><table><thead><tr><th>PCC</th><th>Peligro</th><th>Límite crítico</th><th>Monitoreo</th><th>Acción correctiva</th></tr></thead><tbody>
        ${a.haccp.pccs.map(p=>`<tr><td><strong>${Utils.escapeHtml(p.pcc)}</strong></td><td>${Utils.escapeHtml(p.peligro)}</td><td class="mono">${Utils.escapeHtml(p.limite)}</td><td>${Utils.escapeHtml(p.monitoreo)}</td><td>${Utils.escapeHtml(p.accion)}</td></tr>`).join('')}</tbody></table></div>`,

      // 3 POES
      () => `<h3>Requisitos POES</h3><div class="tbl-wrap"><table><thead><tr><th>Código</th><th>Descripción</th><th>Frecuencia</th></tr></thead><tbody>
        ${a.poes.map(p=>`<tr><td class="mono">${p.codigo}</td><td>${Utils.escapeHtml(p.desc)}</td><td>${Utils.escapeHtml(p.freq)}</td></tr>`).join('')}</tbody></table></div>`,

      // 4 Regulatorio
      () => `<h3>Cumplimiento regulatorio</h3><div class="tbl-wrap"><table><thead><tr><th>Aditivo</th><th>E</th><th>Dosis</th><th>Límite INEN</th><th>Cumple</th><th>ARCSA</th><th>FDA</th><th>Etiqueta EC</th></tr></thead><tbody>
        ${a.regulatorio.map(r=>`<tr><td>${Utils.escapeHtml(r.nombre)}</td><td>${r.e||'—'}</td><td class="mono">${r.dosis}</td><td class="mono">${Utils.escapeHtml(String(r.inen))}</td><td>${r.cumple?Utils.badge('Sí','ok'):Utils.badge('No','danger')}</td><td>${Utils.escapeHtml(String(r.arcsa))}</td><td>${Utils.escapeHtml(String(r.fda))}</td><td class="text-xs">${Utils.escapeHtml(r.etiqueta)}</td></tr>`).join('')}</tbody></table></div>`,

      // 5 Vida útil
      () => `<h3>Predicción de vida útil</h3>
        <div class="grid-3">${Utils.statCard('Vida útil predicha',a.vidaUtil.predicha+' días',`a ${a.producto.tempAlmacen}°C`,'proalim')}${Utils.statCard('Objetivo',a.vidaUtil.objetivo+' días','requerido',a.vidaUtil.predicha>=a.vidaUtil.objetivo?'lacteo':'amber')}${Utils.statCard('Factor aceleración',a.vidaUtil.fa,'Arrhenius (Ea='+a.vidaUtil.Ea+')','amber')}</div>
        <div class="callout callout-${a.vidaUtil.predicha>=a.vidaUtil.objetivo?'ok':'alert'}"><span class="callout-title">${a.vidaUtil.predicha>=a.vidaUtil.objetivo?'✓ Vida viable':'⚠ Vida insuficiente'}</span>${a.vidaUtil.predicha>=a.vidaUtil.objetivo?'La formulación alcanza la vida útil objetivo.':'La formulación NO alcanza la vida útil objetivo. Considerar: aumentar conservante, mejorar cadena de frío, o ajustar pH.'}</div>`,

      // 6 Económico
      () => `<h3>Análisis económico</h3><div class="grid-4">${Utils.statCard('Costo aditivos','$'+a.economico.costoAditivos.toFixed(2),'total','amber')}${Utils.statCard('Costo ingredientes','$'+a.economico.costoIngredientes.toFixed(2),'base','proalim')}${Utils.statCard('Costo total','$'+a.economico.costoTotal.toFixed(2),'aditivos+base','lacteo')}${Utils.statCard('Costo/kg','$'+a.economico.costoPerKg.toFixed(4),'producto final','proalim')}</div>
        <h4>Desglose por aditivo</h4><div class="tbl-wrap"><table><thead><tr><th>Aditivo</th><th>Costo (USD)</th><th>% del total</th></tr></thead><tbody>${a.economico.desglose.map(d=>`<tr><td>${Utils.escapeHtml(d.nombre)}</td><td class="mono">$${d.costo.toFixed(2)}</td><td class="mono">${d.pct}%</td></tr>`).join('')}</tbody></table></div>`,

      // 7 Etiquetado
      () => {
        let html = '<h3>Requisitos de etiquetado</h3><h4>Declaraciones de aditivos (NTE INEN 1334)</h4>';
        html += '<ul>' + a.etiquetado.declaraciones.map(function(d) { return '<li>' + Utils.escapeHtml(d) + '</li>'; }).join('') + '</ul>';
        html += '<h4>Alérgenos</h4><p>' + a.etiquetado.alergenos.map(function(al) { return Utils.badge(al, 'danger'); }).join(' ') + '</p>';
        html += '<h4>Frases obligatorias</h4>';
        if (a.etiquetado.frases.length) {
          html += a.etiquetado.frases.map(function(f) { return '<div class="callout callout-warn">' + Utils.escapeHtml(f) + '</div>'; }).join('');
        } else {
          html += '<p class="text-sm text-muted">Sin frases obligatorias adicionales.</p>';
        }
        html += '<h4>Semáforo RTE INEN 022</h4><table><tr><th>Nutriente</th><th>Nivel</th></tr>';
        html += '<tr><td>Grasas</td><td>' + a.etiquetado.semaforo.grasas + '</td></tr>';
        html += '<tr><td>Azúcares</td><td>' + a.etiquetado.semaforo.azucares + '</td></tr></table>';
        return html;
      },

      // 8 Riesgos
      () => `<h3>Evaluación de riesgos</h3><div class="tbl-wrap"><table><thead><tr><th>Riesgo</th><th>P</th><th>I</th><th>Nivel</th><th>Clase</th><th>Acción</th></tr></thead><tbody>${a.riesgos.sort((x,y)=>y.nivel-x.nivel).map(r=>`<tr><td>${Utils.escapeHtml(r.riesgo)}</td><td class="mono">${r.prob}</td><td class="mono">${r.imp}</td><td class="mono"><strong>${r.nivel}</strong></td><td>${Utils.badge(r.clase,r.clase==='Alto'?'danger':r.clase==='Medio'?'warn':'ok')}</td><td class="text-xs">${Utils.escapeHtml(r.accion)}</td></tr>`).join('')}</tbody></table></div>`,

      // 9 Recomendaciones
      () => `<h3>Recomendaciones</h3>${a.recomendaciones.map(r=>`<div class="callout callout-info">${Utils.escapeHtml(r)}</div>`).join('')}`
    ];

    const fn = tabs[idx];
    t.innerHTML = fn ? fn() : '<p>Sin datos</p>';
  },

  /* ═══ STEP 4: INFORME EJECUTIVO 25+ PÁGINAS ═══ */
  generarInforme() {
    const a = this._analisis;
    const p = this._producto;
    // Generate HTML FIRST
    this._informeHTML = this._buildInformeHTML(a, p);
    // Then go to step 4
    this._step = 4;
    for (let i=1;i<=4;i++) {
      const el = document.getElementById('sim-ind-'+i);
      if (el) el.classList.toggle('active', i===4);
    }
    this.renderStep();
  },

  renderStep4(c) {
    if (!this._informeHTML) {
      this._informeHTML = this._buildInformeHTML(this._analisis, this._producto);
    }
    const len = this._informeHTML.length;
    const paginas = Math.ceil(len / 2000);
    c.innerHTML = `
      <div class="card">
        <div class="card-title">Paso 4 — Informe ejecutivo transversal</div>
        <p class="text-sm text-muted">Informe ISO 9001 con análisis de 11 dimensiones. ${len.toLocaleString('es-EC')} caracteres · ~${paginas} páginas.</p>
        <div style="margin-top:1rem;display:flex;gap:8px">
          <button class="btn btn-primary" onclick="PagesSimulador.imprimirInforme()">Imprimir / PDF (${paginas}+ páginas)</button>
          <button class="btn btn-ghost" onclick="PagesSimulador.guardarInforme()">Guardar HTML</button>
          <button class="btn btn-ghost" onclick="PagesSimulador.goStep(3)">← Volver al análisis</button>
        </div>
        <div class="callout callout-ok" style="margin-top:1rem"><span class="callout-title">✓ Informe generado</span>${len.toLocaleString('es-EC')} caracteres · ~${paginas} páginas · 15 secciones de análisis transversal</div>
        <div class="card" style="max-height:300px;overflow-y:auto;margin-top:0.5rem">
          <div class="md-content">${this._informeHTML.substring(0, 2000)}...<p class="text-muted text-sm">[Vista previa truncada — click "Imprimir" para ver completo]</p></div>
        </div>
      </div>`;
  },

  _buildInformeHTML(a, p) {
    let h = '';

    // 1. RESUMEN EJECUTIVO
    h += `<h1>1. Resumen Ejecutivo</h1>`;
    h += `<p>Este informe presenta el análisis transversal de la formulación de <strong>${Utils.escapeHtml(p.producto)}</strong> para un lote de <strong>${p.volumen} L</strong> (${a.masa.toFixed(0)} kg aprovechable), con <strong>${this._aditivos.length} aditivos</strong> seleccionados. El análisis cubre 11 dimensiones: bioquímica, compatibilidad, HACCP, POES, regulación, dosificación, vida útil, economía, etiquetado, riesgos y recomendaciones.</p>`;
    h += `<p>El resultado general es <strong>${a.cumpleTodo && a.sinergias.antagonismos.length === 0 ? 'FAVORABLE' : 'REQUIERE AJUSTES'}</strong>. ${a.cumpleTodo ? 'Todos los aditivos cumplen los límites INEN.' : 'Algunos aditivos exceden límites regulatorios.'} ${a.sinergias.antagonismos.length ? `Se detectaron ${a.sinergias.antagonismos.length} antagonismos que requieren atención.` : 'No se detectaron antagonismos.'} La vida útil predicha es de <strong>${a.vidaUtil.predicha} días</strong> vs objetivo de ${a.vidaUtil.objetivo} días.</p>`;
    h += `<p>El costo total de aditivos es <strong>$${a.economico.costoAditivos.toFixed(2)}</strong> ($${a.economico.costoPerKg.toFixed(4)}/kg producto), representando un ${((a.economico.costoAditivos/a.economico.costoTotal)*100).toFixed(1)}% del costo total del lote.</p>`;

    // 2. ESPECIFICACIONES
    h += `<h1>2. Especificaciones del Producto</h1>`;
    h += `<table><tr><td><strong>Producto</strong></td><td>${Utils.escapeHtml(p.producto)}</td><td><strong>Volumen</strong></td><td>${p.volumen} L</td></tr>`;
    h += `<tr><td><strong>Masa total</strong></td><td>${(p.volumen*p.densidad).toFixed(0)} kg</td><td><strong>Masa real</strong></td><td>${a.masa.toFixed(0)} kg (${p.rendimiento}%)</td></tr>`;
    h += `<tr><td><strong>pH objetivo</strong></td><td>${p.ph}</td><td><strong>Temp proceso</strong></td><td>${p.tempProceso}°C</td></tr>`;
    h += `<tr><td><strong>Temp almacenamiento</strong></td><td>${p.tempAlmacen}°C</td><td><strong>Vida útil objetivo</strong></td><td>${p.vidaUtil} días</td></tr>`;
    h += `<tr><td><strong>Grasa</strong></td><td>${p.grasa}%</td><td><strong>Proteína</strong></td><td>${p.proteina}%</td></tr>`;
    h += `<tr><td><strong>Azúcar</strong></td><td>${p.azucar}%</td><td><strong>Sólidos</strong></td><td>${p.solidos}%</td></tr>`;
    h += `<tr><td><strong>Restricciones</strong></td><td colspan="3">${p.restricciones.join(', ') || 'Ninguna'}</td></tr></table>`;

    // 3. FORMULACIÓN
    h += `<h1>3. Formulación Cuali-Cuantitativa</h1>`;
    h += `<table><thead><tr><th>Aditivo</th><th>Código E</th><th>CAS</th><th>Función</th><th>Dosis (mg/kg)</th><th>Cantidad (g)</th><th>Cantidad (kg)</th><th>Precio ($/kg)</th><th>Costo ($)</th></tr></thead><tbody>`;
    a.dosificacion.forEach(d => {
      h += `<tr><td><strong>${Utils.escapeHtml(d.nombre)}</strong></td><td>${d.e||'—'}</td><td>${d.cas||'—'}</td><td>${Utils.escapeHtml(d.funcion||'—')}</td><td>${d.dosis}</td><td>${d.cantG}</td><td>${d.cantKg}</td><td>${d.precio.toFixed(2)}</td><td>${d.costo}</td></tr>`;
    });
    h += `<tr style="font-weight:bold"><td colspan="8">TOTAL ADITIVOS</td><td>$${a.economico.costoAditivos.toFixed(2)}</td></tr></tbody></table>`;
    h += `<p><strong>Fórmula de cálculo:</strong> Cantidad (g) = (Masa real × Dosis) / 1000 = (${a.masa.toFixed(0)} × [dosis]) / 1000</p>`;

    // 4. BIOQUÍMICA
    h += `<h1>4. Análisis Bioquímico</h1>`;
    h += `<h2>4.1 pH y compatibilidad</h2><p>El pH objetivo del producto es <strong>${p.ph}</strong>. Cada aditivo tiene un rango de pH óptimo donde ejerce su función máxima. Los conservantes ácido-dependientes (sorbato, benzoato) requieren pH &lt; 6.5 para estar en su forma no disociada (activa).</p>`;
    h += `<table><thead><tr><th>Aditivo</th><th>pH óptimo</th><th>Compatible con pH ${p.ph}</th></tr></thead><tbody>`;
    a.bioquimica.ph_optimo.forEach(b => { h += `<tr><td>${Utils.escapeHtml(b.nombre)}</td><td>${Utils.escapeHtml(String(b.ph))}</td><td>${b.compatible?'✓ Sí':'✗ No'}</td></tr>`; });
    h += `</tbody></table>`;
    h += `<h2>4.2 Solubilidad</h2><table><thead><tr><th>Aditivo</th><th>Solubilidad en agua (g/100mL)</th></tr></thead><tbody>`;
    a.bioquimica.solubilidad.forEach(s => { h += `<tr><td>${Utils.escapeHtml(s.nombre)}</td><td>${Utils.escapeHtml(String(s.agua))}</td></tr>`; });
    h += `</tbody></table>`;
    h += `<h2>4.3 Estabilidad térmica</h2><p>Temperatura de proceso: <strong>${p.tempProceso}°C</strong>. Es critical que los aditivos sobrevivan al tratamiento térmico.</p><table><thead><tr><th>Aditivo</th><th>Temp máxima (°C)</th><th>Estable</th></tr></thead><tbody>`;
    a.bioquimica.temp_max.forEach(t => { h += `<tr><td>${Utils.escapeHtml(t.nombre)}</td><td>${Utils.escapeHtml(String(t.tempMax))}</td><td>${t.estable?'✓ Sí':'✗ No'}</td></tr>`; });
    h += `</tbody></table>`;

    // 5. COMPATIBILIDAD
    h += `<h1>5. Análisis de Compatibilidad (Sinergias e Interacciones)</h1>`;
    h += `<p>Se evaluaron <strong>${a.sinergias.total}</strong> pares de aditivos contra la base de datos de 168 interacciones documentadas.</p>`;
    h += `<table><tr><td>Sinergias positivas</td><td><strong>${a.sinergias.positivas.length}</strong></td><td>Antagonismos</td><td><strong>${a.sinergias.antagonismos.length}</strong></td></tr><tr><td>Neutrales</td><td><strong>${a.sinergias.neutrales}</strong></td><td>Total pares</td><td><strong>${a.sinergias.total}</strong></td></tr></table>`;
    if (a.sinergias.positivas.length) {
      h += `<h2>5.1 Sinergias positivas detectadas</h2><table><thead><tr><th>Combinación</th><th>Efecto</th><th>Mecanismo</th><th>Intensidad</th></tr></thead><tbody>`;
      a.sinergias.positivas.forEach(s => { h += `<tr><td>${Utils.escapeHtml(s.a1)} + ${Utils.escapeHtml(s.a2)}</td><td>${Utils.escapeHtml(s.efecto)}</td><td>${Utils.escapeHtml(s.mecanismo)}</td><td>${Utils.escapeHtml(s.intensidad)}</td></tr>`; });
      h += `</tbody></table>`;
    }
    if (a.sinergias.antagonismos.length) {
      h += `<h2>5.2 Antagonismos detectados</h2><table><thead><tr><th>Combinación</th><th>Efecto</th><th>Mecanismo</th><th>Intensidad</th></tr></thead><tbody>`;
      a.sinergias.antagonismos.forEach(s => { h += `<tr style="background:#fbe7e9"><td>${Utils.escapeHtml(s.a1)} × ${Utils.escapeHtml(s.a2)}</td><td>${Utils.escapeHtml(s.efecto)}</td><td>${Utils.escapeHtml(s.mecanismo)}</td><td>${Utils.escapeHtml(s.intensidad)}</td></tr>`; });
      h += `</tbody></table>`;
    }

    // 6. HACCP
    h += `<h1>6. Plan HACCP Identificado</h1>`;
    h += `<p>Basado en el producto (${Utils.escapeHtml(p.producto)}), los aditivos utilizados y las condiciones operativas, se identifican los siguientes Puntos Críticos de Control (PCC):</p>`;
    h += `<table><thead><tr><th>PCC</th><th>Peligro</th><th>Límite crítico</th><th>Monitoreo</th><th>Acción correctiva</th></tr></thead><tbody>`;
    a.haccp.pccs.forEach(pcc => { h += `<tr><td><strong>${Utils.escapeHtml(pcc.pcc)}</strong></td><td>${Utils.escapeHtml(pcc.peligro)}</td><td>${Utils.escapeHtml(pcc.limite)}</td><td>${Utils.escapeHtml(pcc.monitoreo)}</td><td>${Utils.escapeHtml(pcc.accion)}</td></tr>`; });
    h += `</tbody></table>`;

    // 7. POES
    h += `<h1>7. Requisitos POES (Procedimientos Operativos Estandarizados de Saneamiento)</h1>`;
    h += `<table><thead><tr><th>Código</th><th>Procedimiento</th><th>Frecuencia</th></tr></thead><tbody>`;
    a.poes.forEach(poes => { h += `<tr><td><strong>${poes.codigo}</strong></td><td>${Utils.escapeHtml(poes.desc)}</td><td>${Utils.escapeHtml(poes.freq)}</td></tr>`; });
    h += `</tbody></table>`;

    // 8. REGULATORIO
    h += `<h1>8. Cumplimiento Regulatorio (INEN / ARCSA / Codex / FDA)</h1>`;
    h += `<table><thead><tr><th>Aditivo</th><th>E</th><th>Dosis (mg/kg)</th><th>Límite INEN</th><th>Cumple</th><th>ARCSA</th><th>Codex</th><th>FDA</th><th>Etiqueta EC</th></tr></thead><tbody>`;
    a.regulatorio.forEach(r => { h += `<tr><td><strong>${Utils.escapeHtml(r.nombre)}</strong></td><td>${r.e||'—'}</td><td>${r.dosis}</td><td>${Utils.escapeHtml(String(r.inen))}</td><td>${r.cumple?'✓ Cumple':'✗ EXCEDE'}</td><td>${Utils.escapeHtml(String(r.arcsa))}</td><td>${Utils.escapeHtml(String(r.codex))}</td><td>${Utils.escapeHtml(String(r.fda))}</td><td>${Utils.escapeHtml(r.etiqueta)}</td></tr>`; });
    h += `</tbody></table>`;
    h += `<p><strong>Estado general: ${a.cumpleTodo ? '✓ CUMPLE todos los límites' : '⚠ EXCEDE al menos un límite — reformular'}</strong></p>`;

    // 9. VIDA ÚTIL
    h += `<h1>9. Predicción de Vida Útil (Modelo Arrhenius)</h1>`;
    h += `<p>Modelo: <strong>Vida útil = Vida referencia / Factor aceleración</strong></p>`;
    h += `<p>FA = exp[(Ea/R) × (1/Tref - 1/Talm)] = exp[(${a.vidaUtil.Ea}×1000/8.314) × (1/273.15 - 1/${p.tempAlmacen+273.15})] = <strong>${a.vidaUtil.fa}</strong></p>`;
    h += `<table><tr><td><strong>Vida útil predicha</strong></td><td>${a.vidaUtil.predicha} días</td><td><strong>Objetivo</strong></td><td>${a.vidaUtil.objetivo} días</td></tr>`;
    h += `<tr><td><strong>Temperatura almacenamiento</strong></td><td>${p.tempAlmacen}°C</td><td><strong>Energía activación</strong></td><td>${a.vidaUtil.Ea} kJ/mol</td></tr></table>`;
    h += `<p><strong>Conclusión: ${a.vidaUtil.predicha >= a.vidaUtil.objetivo ? '✓ La formulación ALCANZA la vida útil objetivo.' : '⚠ La formulación NO ALCANZA la vida útil objetivo. Acciones: aumentar conservante, reducir temp almacenamiento, o ajustar pH.'}</strong></p>`;

    // 10. ECONÓMICO
    h += `<h1>10. Análisis Económico</h1>`;
    h += `<table><tr><td><strong>Costo aditivos</strong></td><td>$${a.economico.costoAditivos.toFixed(2)}</td><td><strong>Costo ingredientes base</strong></td><td>$${a.economico.costoIngredientes.toFixed(2)}</td></tr>`;
    h += `<tr><td><strong>Costo total lote</strong></td><td>$${a.economico.costoTotal.toFixed(2)}</td><td><strong>Costo por kg</strong></td><td>$${a.economico.costoPerKg.toFixed(4)}</td></tr>`;
    h += `<tr><td><strong>Costo por litro</strong></td><td>$${a.economico.costoPerL.toFixed(4)}</td><td><strong>% aditivos del total</strong></td><td>${((a.economico.costoAditivos/a.economico.costoTotal)*100).toFixed(1)}%</td></tr></table>`;
    h += `<h2>10.1 Desglose por aditivo</h2><table><thead><tr><th>Aditivo</th><th>Costo (USD)</th><th>% del total aditivos</th></tr></thead><tbody>`;
    a.economico.desglose.forEach(d => { h += `<tr><td>${Utils.escapeHtml(d.nombre)}</td><td>$${d.costo.toFixed(2)}</td><td>${d.pct}%</td></tr>`; });
    h += `</tbody></table>`;

    // 11. ETIQUETADO
    h += `<h1>11. Requisitos de Etiquetado (NTE INEN 1334 + RTE INEN 022)</h1>`;
    h += `<h2>11.1 Declaración de aditivos</h2><p>Los aditivos deben declararse en el listado de ingredientes con su función tecnológica + número INS:</p><ul>`;
    a.etiquetado.declaraciones.forEach(d => { h += `<li>${Utils.escapeHtml(d)}</li>`; });
    h += `</ul><h2>11.2 Alérgenos</h2><p>Declarar: <strong>${a.etiquetado.alergenos.join(', ')}</strong></p>`;
    if (a.etiquetado.frases.length) { h += `<h2>11.3 Frases obligatorias ARCSA</h2><ul>`; a.etiquetado.frases.forEach(f => { h += `<li>${Utils.escapeHtml(f)}</li>`; }); h += `</ul>`; }
    h += `<h2>11.4 Semáforo nutricional RTE INEN 022</h2><table><tr><th>Nutriente</th><th>Nivel</th></tr><tr><td>Grasas</td><td>${a.etiquetado.semaforo.grasas}</td></tr><tr><td>Azúcares</td><td>${a.etiquetado.semaforo.azucares}</td></tr></table>`;

    // 12. RIESGOS
    h += `<h1>12. Evaluación de Riesgos</h1>`;
    h += `<table><thead><tr><th>Riesgo</th><th>Probabilidad (1-5)</th><th>Impacto (1-5)</th><th>Nivel</th><th>Clase</th><th>Acción de mitigación</th></tr></thead><tbody>`;
    a.riesgos.sort((x,y) => y.nivel - x.nivel).forEach(r => { h += `<tr><td>${Utils.escapeHtml(r.riesgo)}</td><td>${r.prob}</td><td>${r.imp}</td><td><strong>${r.nivel}</strong></td><td>${r.clase}</td><td>${Utils.escapeHtml(r.accion)}</td></tr>`; });
    h += `</tbody></table>`;

    // 13. RECOMENDACIONES
    h += `<h1>13. Recomendaciones</h1><ul>`;
    a.recomendaciones.forEach(r => { h += `<li>${Utils.escapeHtml(r)}</li>`; });
    h += `</ul>`;

    // 14. CONTROL DE CALIDAD
    h += `<h1>14. Plan de Control de Calidad</h1>`;
    h += `<table><thead><tr><th>Parámetro</th><th>Especificación</th><th>Método</th><th>Frecuencia</th></tr></thead><tbody>`;
    h += `<tr><td>pH</td><td>${p.ph} ± 0.2</td><td>Potenciómetro</td><td>Cada lote</td></tr>`;
    h += `<tr><td>Acidez titulable</td><td>70-150 °D</td><td>Titulación NaOH</td><td>Cada lote</td></tr>`;
    h += `<tr><td>Sólidos totales</td><td>${p.solidos}% mín</td><td>Estufa 105°C</td><td>Cada lote</td></tr>`;
    h += `<tr><td>Grasa</td><td>${p.grasa}% ± 0.5</td><td>Gerber/Röse-Gottlieb</td><td>Cada lote</td></tr>`;
    h += `<tr><td>Coliformes</td><td>&lt;10 NMP/g</td><td>NTE INEN 1528</td><td>Cada lote</td></tr>`;
    h += `<tr><td>Mohos/levaduras</td><td>&lt;100 UFC/g</td><td>Recuento placa</td><td>Cada lote</td></tr>`;
    a.dosificacion.forEach(d => {
      const lim = parseFloat(String(d.inen).replace(/[^0-9.]/g,'')) || 0;
      if (lim > 0) h += `<tr><td>${Utils.escapeHtml(d.nombre)}</td><td>≤ ${d.inen} mg/kg</td><td>HPLC-UV</td><td>Cada lote</td></tr>`;
    });
    h += `</tbody></table>`;

    // 15. BIBLIOGRAFÍA
    h += `<h1>15. Bibliografía y Referencias</h1>`;
    h += `<ul>
      <li>Codex Alimentarius. CODEX STAN 192-1995 (Rev. 2024). Norma General para Aditivos Alimentarios.</li>
      <li>NTE INEN-CODEX 192:2013. Adopción idéntica Codex GSFA. Ley nacional Ecuador.</li>
      <li>ARCSA-DE-067-2015. Normativa Técnica Sanitaria para Alimentos Procesados.</li>
      <li>NTE INEN 2395:2011. Leches fermentadas (yogur).</li>
      <li>NTE INEN 1334-1/2/3:2014-2016. Rotulado de productos alimenticios.</li>
      <li>RTE INEN 022 (2R). Etiquetado de alimentos procesados — semáforo nutricional.</li>
      <li>JECFA. Ingesta Diaria Admisible (IDA) para aditivos alimentarios.</li>
      <li>FAO/WHO. Food Additives and Contaminants. Codex Alimentarius Commission.</li>
      <li>EFSA. Reglamento (CE) N° 1333/2008 sobre aditivos alimentarios (UE).</li>
      <li>FDA. 21 CFR Parts 172-184. Food Additives (EEUU).</li>
      <li>Manual Técnico Integral de Aditivos Alimentarios en Productos Lácteos. Keif Organics S.A. 2026.</li>
    </ul>`;

    return h;
  },

  imprimirInforme() {
    if (!this._informeHTML) return;
    DocTemplate.print({
      tipo: 'analisis',
      titulo: 'Informe Ejecutivo de Formulación Transversal',
      subtitulo: `${Utils.escapeHtml(this._producto.producto)} · ${this._producto.volumen} L · ${this._aditivos.length} aditivos`,
      contenido: this._informeHTML,
      metadata: { reviso: 'Jefe de Calidad', aprobo: 'Director Técnico' }
    });
  },

  guardarInforme() {
    if (!this._informeHTML) return;
    DocTemplate.save({
      tipo: 'analisis',
      titulo: 'Informe Ejecutivo de Formulación Transversal',
      subtitulo: `${Utils.escapeHtml(this._producto.producto)} · ${this._producto.volumen} L · ${this._aditivos.length} aditivos`,
      contenido: this._informeHTML,
      metadata: { reviso: 'Jefe de Calidad', aprobo: 'Director Técnico' }
    });
  }
};
