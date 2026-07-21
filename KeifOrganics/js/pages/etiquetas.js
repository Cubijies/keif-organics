/* ==========================================================================
   Keif Organics · pages/etiquetas.js — Generador de Etiquetas INEN 1334 + RTE 022
   Paso 2: Etiquetado normalizado Ecuador
   ========================================================================== */

const PagesEtiquetas = {
  _ingredientes: [],
  _aditivos: [],

  render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Generador de etiquetas · NTE INEN 1334 · RTE INEN 022</div>
        <h1 class="page-title">Generador de Etiquetas</h1>
        <p class="page-desc">Genera etiquetas conformes con NTE INEN 1334-1/2/3 y RTE INEN 022 (semáforo nutricional). Auto-rellena aditivos con función+INS, calcula semáforo, detecta alérgenos y valida frases obligatorias ARCSA.</p>
      </div>

      <div class="grid-2" style="align-items:start">
        <!-- FORMULARIO -->
        <div class="card">
          <div class="card-title">Datos del producto</div>

          <div class="field">
            <label>Nombre del producto *</label>
            <input type="text" id="etq-nombre" class="input" placeholder="Ej: Yogur bebible sabor fresa light">
          </div>

          <div class="grid-2" style="gap:10px">
            <div class="field">
              <label>Marca</label>
              <input type="text" id="etq-marca" class="input" placeholder="Ej: AndiYogur®">
            </div>
            <div class="field">
              <label>Contenido neto</label>
              <input type="text" id="etq-neto" class="input" placeholder="Ej: 1 L" value="1 L">
            </div>
          </div>

          <div class="grid-2" style="gap:10px">
            <div class="field">
              <label>Lote</label>
              <input type="text" id="etq-lote" class="input" placeholder="YYJJJPL">
            </div>
            <div class="field">
              <label>Notificación sanitaria ARCSA</label>
              <input type="text" id="etq-arcsa" class="input" placeholder="XXXXX-ARCSA-2026">
            </div>
          </div>

          <h4 style="margin-top:0.75rem">Ingredientes (orden decreciente)</h4>
          <div id="etq-ing-list"></div>
          <button class="btn btn-ghost btn-xs" style="margin-top:6px" onclick="PagesEtiquetas.addIngrediente()">+ Añadir ingrediente</button>

          <h4 style="margin-top:0.75rem">Aditivos (se declaran con función + INS)</h4>
          <div id="etq-adit-list"></div>
          <button class="btn btn-ghost btn-xs" style="margin-top:6px" onclick="PagesEtiquetas.addAditivo()">+ Añadir aditivo</button>

          <h4 style="margin-top:0.75rem">Información nutricional (por 100 g/mL)</h4>
          <div class="grid-2" style="gap:6px">
            <div class="field"><label>Grasa (g)</label><input type="number" id="etq-grasa" class="input" value="1.8" step="0.1"></div>
            <div class="field"><label>Grasa saturada (g)</label><input type="number" id="etq-grasa-sat" class="input" value="1.2" step="0.1"></div>
            <div class="field"><label>Azúcares (g)</label><input type="number" id="etq-azucares" class="input" value="3.5" step="0.1"></div>
            <div class="field"><label>Sodio (mg)</label><input type="number" id="etq-sodio" class="input" value="50" step="1"></div>
            <div class="field"><label>Proteína (g)</label><input type="number" id="etq-proteina" class="input" value="2.7" step="0.1"></div>
            <div class="field"><label>Energía (kcal)</label><input type="number" id="etq-energia" class="input" value="45" step="1"></div>
          </div>

          <h4 style="margin-top:0.75rem">Alérgenos y frases</h4>
          <div class="field">
            <label>Alérgenos (separar por coma)</label>
            <input type="text" id="etq-alergenos" class="input" value="Leche" placeholder="Ej: Leche, Soya">
          </div>
          <div class="field">
            <label>Frases obligatorias adicionales</label>
            <textarea id="etq-frases" class="input" rows="2" placeholder="Una por línea"></textarea>
          </div>

          <div class="grid-2" style="gap:10px;margin-top:0.5rem">
            <div class="field">
              <label>Conservación</label>
              <input type="text" id="etq-conserv" class="input" value="Conservar entre 2°C y 4°C">
            </div>
            <div class="field">
              <label>Elaborado por</label>
              <input type="text" id="etq-elaborador" class="input" value="Keif Organics S.A. — Riobamba, Ecuador">
            </div>
          </div>

          <div style="margin-top:1rem;display:flex;gap:8px">
            <button class="btn btn-primary" onclick="PagesEtiquetas.generar()">Generar etiqueta</button>
            <button class="btn btn-ghost" onclick="PagesEtiquetas.loadEjemplo()">Cargar ejemplo</button>
          </div>
        </div>

        <!-- VISTA PREVIA -->
        <div class="card">
          <div class="card-title">Vista previa de etiqueta</div>
          <div id="etq-preview" style="min-height:400px">
            <p class="text-muted text-sm">Completa el formulario y click "Generar etiqueta" para ver la vista previa.</p>
          </div>
          <div id="etq-validation" style="margin-top:1rem"></div>
          <div style="margin-top:1rem;display:flex;gap:8px">
            <button class="btn btn-primary btn-sm" onclick="PagesEtiquetas.imprimir()" id="etq-btn-print" style="display:none">Imprimir / PDF</button>
            <button class="btn btn-ghost btn-sm" onclick="PagesEtiquetas.guardar()" id="etq-btn-save" style="display:none">Guardar HTML</button>
          </div>
        </div>
      </div>
    `;

    this._ingredientes = [];
    this._aditivos = [];
    this.addIngrediente();
    this.addAditivo();
  },

  addIngrediente() {
    const i = this._ingredientes.length;
    this._ingredientes.push({ id: i, nombre: '', sub: false });
    this.renderIngredientes();
  },

  removeIngrediente(id) {
    this._ingredientes = this._ingredientes.filter(x => x.id !== id);
    this.renderIngredientes();
  },

  renderIngredientes() {
    const target = document.getElementById('etq-ing-list');
    if (!target) return;
    target.innerHTML = this._ingredientes.map(ing => `
      <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center">
        <input type="text" id="etq-ing-${ing.id}" class="input" placeholder="Ingrediente" style="font-size:0.8rem;padding:5px 8px;flex:1" value="${Utils.escapeHtml(ing.nombre)}" oninput="PagesEtiquetas._ingredientes[${ing.id}].nombre=this.value">
        <input type="checkbox" id="etq-ing-sub-${ing.id}" ${ing.sub ? 'checked' : ''} onchange="PagesEtiquetas._ingredientes[${ing.id}].sub=this.checked" title="Sub-ingrediente (entre corchetes)" style="margin:0">
        <button class="btn btn-danger btn-xs" onclick="PagesEtiquetas.removeIngrediente(${ing.id})">×</button>
      </div>
    `).join('');
  },

  addAditivo() {
    const i = this._aditivos.length;
    this._aditivos.push({ id: i, aditivoId: 0 });
    this.renderAditivos();
  },

  removeAditivo(id) {
    this._aditivos = this._aditivos.filter(x => x.id !== id);
    this.renderAditivos();
  },

  renderAditivos() {
    const target = document.getElementById('etq-adit-list');
    if (!target) return;
    const opts = DB.aditivos.slice(0, 40).map(a =>
      `<option value="${a.id}" data-funcion="${a.funcion_principal || ''}" data-ins="${a.sin_codex || ''}" data-etiqueta="${a.etiqueta_ec_funcion_ins || ''}">${Utils.escapeHtml(a.nombre)} (${a.e_europa || '-'})</option>`
    ).join('');
    target.innerHTML = this._aditivos.map(ad => `
      <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center">
        <select id="etq-ad-${ad.id}" class="input" style="font-size:0.8rem;padding:5px 8px;flex:1" onchange="PagesEtiquetas._aditivos[${ad.id}].aditivoId=parseInt(this.value)">
          <option value="">— Seleccionar aditivo —</option>
          ${opts}
        </select>
        <button class="btn btn-danger btn-xs" onclick="PagesEtiquetas.removeAditivo(${ad.id})">×</button>
      </div>
    `).join('');
  },

  loadEjemplo() {
    document.getElementById('etq-nombre').value = 'Yogur bebible sabor fresa';
    document.getElementById('etq-marca').value = 'AndiYogur®';
    document.getElementById('etq-neto').value = '1 L';
    document.getElementById('etq-grasa').value = '1.8';
    document.getElementById('etq-grasa-sat').value = '1.2';
    document.getElementById('etq-azucares').value = '4.8';
    document.getElementById('etq-sodio').value = '55';
    document.getElementById('etq-proteina').value = '2.7';
    document.getElementById('etq-energia').value = '48';
    document.getElementById('etq-alergenos').value = 'Leche';
    document.getElementById('etq-frases').value = 'Contiene edulcorante(s): sucralosa y acesulfame K\nNo recomendable en niños';
    document.getElementById('etq-conserv').value = 'Conservar entre 2°C y 4°C';

    // Limpiar y re-llenar ingredientes
    this._ingredientes = [
      { id: 0, nombre: 'Leche entera pasteurizada', sub: false },
      { id: 1, nombre: 'Preparado de fresa [fresa, azúcar, estabilizante (pectina INS 440), acidulante (ácido cítrico INS 330), colorante natural (rojo remolacha INS 162)]', sub: true },
      { id: 2, nombre: 'Leche descremada en polvo', sub: false },
      { id: 3, nombre: 'Sólidos lácteos', sub: false },
    ];
    this.renderIngredientes();

    // Seleccionar aditivos
    this._aditivos = [{ id: 0, aditivoId: 0 }];
    const sorbato = DB.aditivos.find(a => a.nombre && a.nombre.includes('Sorbato'));
    if (sorbato) this._aditivos[0].aditivoId = sorbato.id;
    this.renderAditivos();
    if (sorbato) document.getElementById('etq-ad-0').value = sorbato.id;
  },

  // Calcular semáforo RTE INEN 022
  _calcularSemaforo(grasa, azucares, sodio, grasaSat) {
    // RTE INEN 022: alto/medio/bajo basado en porción de 100g/mL
    const evaluar = (valor, bajo, medio) => {
      if (valor <= bajo) return { nivel: 'bajo', color: '#28a745', label: 'BAJO' };
      if (valor <= medio) return { nivel: 'medio', color: '#ffc107', label: 'MEDIO' };
      return { nivel: 'alto', color: '#dc3545', label: 'ALTO' };
    };
    return {
      grasas: evaluar(grasa, 3, 17.5),
      azucares: evaluar(azucares, 5, 22.5),
      sal: evaluar(sodio / 400, 0.3, 1.5), // mg sodio → g sal (NaCl = Na × 2.5)
      grasasSat: evaluar(grasaSat, 1.5, 5)
    };
  },

  generar() {
    const nombre = document.getElementById('etq-nombre').value.trim();
    if (!nombre) { Utils.toast('Ingresa el nombre del producto', 'warn', 2500); return; }

    const marca = document.getElementById('etq-marca').value.trim();
    const neto = document.getElementById('etq-neto').value.trim();
    const lote = document.getElementById('etq-lote').value.trim();
    const arcsa = document.getElementById('etq-arcsa').value.trim();
    const grasa = parseFloat(document.getElementById('etq-grasa').value) || 0;
    const grasaSat = parseFloat(document.getElementById('etq-grasa-sat').value) || 0;
    const azucares = parseFloat(document.getElementById('etq-azucares').value) || 0;
    const sodio = parseFloat(document.getElementById('etq-sodio').value) || 0;
    const proteina = parseFloat(document.getElementById('etq-proteina').value) || 0;
    const energia = parseFloat(document.getElementById('etq-energia').value) || 0;
    const alergenos = document.getElementById('etq-alergenos').value.trim();
    const frases = document.getElementById('etq-frases').value.trim().split('\n').filter(x => x.trim());
    const conserv = document.getElementById('etq-conserv').value.trim();
    const elaborador = document.getElementById('etq-elaborador').value.trim();

    // Procesar ingredientes
    const ingredientes = this._ingredientes.filter(i => i.nombre.trim()).map(i => i.nombre.trim());

    // Procesar aditivos → declaraciones INS
    const aditivosDecl = this._aditivos.filter(a => a.aditivoId > 0).map(a => {
      const ad = DB.getAditivoById(a.aditivoId);
      if (!ad) return null;
      return ad.etiqueta_ec_funcion_ins || `${ad.funcion_principal ? ad.funcion_principal.toLowerCase() : 'aditivo'} (${ad.nombre} INS ${ad.sin_codex || ad.e_europa?.replace('E', '') || '—'})`;
    }).filter(Boolean);

    // Semáforo
    const sem = this._calcularSemaforo(grasa, azucares, sodio, grasaSat);

    // Validaciones
    const validaciones = [];
    if (!ingredientes.length) validaciones.push({ ok: false, msg: 'No hay ingredientes declarados' });
    else validaciones.push({ ok: true, msg: `${ingredientes.length} ingredientes declarados` });
    if (aditivosDecl.length) validaciones.push({ ok: true, msg: `${aditivosDecl.length} aditivos con función+INS` });
    else validaciones.push({ ok: true, msg: 'Sin aditivos adicionales' });
    if (alergenos.toLowerCase().includes('leche')) validaciones.push({ ok: true, msg: 'Alérgeno "Leche" declarado ✓' });
    else validaciones.push({ ok: false, msg: '⚠ Producto lácteo debe declarar alérgeno "Leche"' });
    frases.forEach(f => {
      if (f.toLowerCase().includes('edulcorante')) validaciones.push({ ok: true, msg: 'Frase edulcorante incluida ✓' });
      if (f.toLowerCase().includes('fenilalanina')) validaciones.push({ ok: true, msg: 'Frase fenilalanina incluida ✓' });
    });

    // Generar HTML de etiqueta
    const target = document.getElementById('etq-preview');
    target.innerHTML = `
      <div style="border:2px solid #ddd;border-radius:8px;overflow:hidden;font-family:Inter,sans-serif;font-size:0.78rem;line-height:1.5">
        <!-- FRENTE -->
        <div style="padding:16px;background:#fff;border-bottom:2px solid #467375">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <div style="font-size:1.4rem;font-weight:700;color:#467375">${Utils.escapeHtml(marca)}</div>
              <div style="font-size:1rem;font-weight:600">${Utils.escapeHtml(nombre)}</div>
            </div>
            <!-- Semáforo RTE INEN 022 -->
            <div style="display:flex;flex-direction:column;gap:3px;align-items:flex-end">
              <div style="font-size:0.6rem;color:#888;text-transform:uppercase">RTE INEN 022</div>
              <div style="display:flex;align-items:center;gap:4px">
                <span style="font-size:0.65rem;width:40px">Grasas</span>
                <div style="width:16px;height:16px;border-radius:50%;background:${sem.grasas.color}"></div>
                <span style="font-size:0.6rem;font-weight:700">${sem.grasas.label}</span>
              </div>
              <div style="display:flex;align-items:center;gap:4px">
                <span style="font-size:0.65rem;width:40px">Azúcares</span>
                <div style="width:16px;height:16px;border-radius:50%;background:${sem.azucares.color}"></div>
                <span style="font-size:0.6rem;font-weight:700">${sem.azucares.label}</span>
              </div>
              <div style="display:flex;align-items:center;gap:4px">
                <span style="font-size:0.65rem;width:40px">Sal</span>
                <div style="width:16px;height:16px;border-radius:50%;background:${sem.sal.color}"></div>
                <span style="font-size:0.6rem;font-weight:700">${sem.sal.label}</span>
              </div>
            </div>
          </div>
          <div style="margin-top:8px;font-size:1.1rem;font-weight:700">Cont. Neto ${Utils.escapeHtml(neto)}</div>
        </div>

        <!-- DORSO -->
        <div style="padding:16px;background:#fff">
          <div style="font-weight:700;margin-bottom:6px">INGREDIENTES:</div>
          <div style="margin-bottom:10px">Ingredientes: ${ingredientes.join(', ')}${aditivosDecl.length ? ', ' + aditivosDecl.join(', ') : ''}.</div>

          ${alergenos ? `<div style="margin-bottom:8px;padding:6px 8px;background:#fff3cd;border-radius:4px"><strong>Contiene:</strong> ${Utils.escapeHtml(alergenos)}.</div>` : ''}

          ${frases.length ? frases.map(f => `<div style="margin-bottom:4px;font-size:0.72rem">${Utils.escapeHtml(f)}</div>`).join('') : ''}

          <!-- Info nutricional -->
          <div style="margin-top:10px">
            <table style="width:100%;font-size:0.72rem;border-collapse:collapse">
              <thead><tr><th colspan="3" style="background:#467375;color:#fff;padding:4px;text-align:center">INFORMACIÓN NUTRICIONAL</th></tr></thead>
              <tbody>
                <tr><td colspan="2" style="padding:3px 6px;border-bottom:1px solid #ddd">Porción 200 mL (porciones por envase: 5)</td><td style="text-align:right;border-bottom:1px solid #ddd"></td></tr>
                <tr><td style="padding:3px 6px;border-bottom:1px solid #eee">Energía</td><td style="text-align:right;border-bottom:1px solid #eee">${(energia * 2).toFixed(0)} kcal</td><td style="text-align:right;border-bottom:1px solid #eee;font-size:0.65rem">${energia} kcal/100mL</td></tr>
                <tr><td style="padding:3px 6px;border-bottom:1px solid #eee">Grasas</td><td style="text-align:right;border-bottom:1px solid #eee">${(grasa * 2).toFixed(1)} g</td><td style="text-align:right;border-bottom:1px solid #eee;font-size:0.65rem">${grasa} g/100mL</td></tr>
                <tr><td style="padding:3px 6px;border-bottom:1px solid #eee;padding-left:18px">de las cuales saturadas</td><td style="text-align:right;border-bottom:1px solid #eee">${(grasaSat * 2).toFixed(1)} g</td><td style="text-align:right;border-bottom:1px solid #eee;font-size:0.65rem">${grasaSat} g</td></tr>
                <tr><td style="padding:3px 6px;border-bottom:1px solid #eee">Azúcares</td><td style="text-align:right;border-bottom:1px solid #eee">${(azucares * 2).toFixed(1)} g</td><td style="text-align:right;border-bottom:1px solid #eee;font-size:0.65rem">${azucares} g</td></tr>
                <tr><td style="padding:3px 6px;border-bottom:1px solid #eee">Proteína</td><td style="text-align:right;border-bottom:1px solid #eee">${(proteina * 2).toFixed(1)} g</td><td style="text-align:right;border-bottom:1px solid #eee;font-size:0.65rem">${proteina} g</td></tr>
                <tr><td style="padding:3px 6px">Sodio</td><td style="text-align:right">${(sodio * 2).toFixed(0)} mg</td><td style="text-align:right;font-size:0.65rem">${sodio} mg</td></tr>
              </tbody>
            </table>
          </div>

          <div style="margin-top:10px;font-size:0.72rem">
            ${Utils.escapeHtml(conserv)}<br>
            Lote: ${Utils.escapeHtml(lote)} · F. Elab: DD/MM/AAAA · F. Venc: DD/MM/AAAA<br>
            ${Utils.escapeHtml(elaborador)}<br>
            Notificación Sanitaria: ${Utils.escapeHtml(arcsa)}<br>
            Industria Ecuatoriana
          </div>
        </div>
      </div>
    `;

    // Mostrar validaciones
    const valTarget = document.getElementById('etq-validation');
    valTarget.innerHTML = `
      <h4 style="margin-bottom:0.5rem">Validación automática</h4>
      ${validaciones.map(v => `<div class="text-sm" style="margin-bottom:3px;color:${v.ok ? 'var(--lacteo-2)' : 'var(--danger)'}">${v.ok ? '✓' : '✗'} ${Utils.escapeHtml(v.msg)}</div>`).join('')}
    `;

    document.getElementById('etq-btn-print').style.display = 'inline-flex';
    document.getElementById('etq-btn-save').style.display = 'inline-flex';
    Utils.toast('✓ Etiqueta generada', 'ok', 2000);
  },

  imprimir() {
    const preview = document.getElementById('etq-preview');
    if (!preview) return;
    const nombre = document.getElementById('etq-nombre').value.trim() || 'Etiqueta';
    DocTemplate.print({
      tipo: 'general',
      titulo: 'Etiqueta — ' + nombre,
      subtitulo: 'NTE INEN 1334 + RTE INEN 022',
      contenido: preview.innerHTML
    });
  },

  guardar() {
    const preview = document.getElementById('etq-preview');
    if (!preview) return;
    const nombre = document.getElementById('etq-nombre').value.trim() || 'etiqueta';
    DocTemplate.save({
      tipo: 'general',
      titulo: 'Etiqueta — ' + nombre,
      subtitulo: 'NTE INEN 1334 + RTE INEN 022',
      contenido: preview.innerHTML
    });
  }
};
