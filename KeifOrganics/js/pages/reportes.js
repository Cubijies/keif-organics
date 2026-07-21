/* ==========================================================================
   Keif Organics · pages/reportes.js — 8 reportes operativos con Chart.js
   Portados desde reportes_aditivos_lacteos.html
   ========================================================================== */

const PagesReportesModule = {
  /* ── Definición de 8 reportes ────────────────────────────────── */
  REPORTES: [
    { id: 'produccion', num: 1, group: 'Operación', icon: '◧', label: 'Producción', desc: 'Lotes, aditivos consumidos, costos' },
    { id: 'calidad', num: 2, group: 'Operación', icon: '◆', label: 'Calidad', desc: 'Parámetros, cumplimiento, NC' },
    { id: 'economico', num: 3, group: 'Operación', icon: '◫', label: 'Económico', desc: 'Costos por categoría, tendencias' },
    { id: 'regulatorio', num: 4, group: 'Cumplimiento', icon: '◈', label: 'Regulatorio', desc: 'Auditorías, normas, hallazgos' },
    { id: 'inventario', num: 5, group: 'Operación', icon: '◰', label: 'Inventario', desc: 'Stock, vencimientos, compras' },
    { id: 'capacitacion', num: 6, group: 'Personal', icon: '◉', label: 'Capacitación', desc: 'Personal capacitado, temas' },
    { id: 'seguridad', num: 7, group: 'Personal', icon: '◬', label: 'Seguridad', desc: 'Incidentes, EPP, condiciones' },
    { id: 'ambiental', num: 8, group: 'Cumplimiento', icon: '◭', label: 'Ambiental', desc: 'Agua, energía, residuos' }
  ],

  /* ── Catálogos ───────────────────────────────────────────────── */
  CATALOGO_ADITIVOS: ['Sorbato K', 'Carragenina', 'Goma Xantana', 'Lecitina', 'Ácido Cítrico', 'Fosfato Disódico', 'Benzoato Na', 'Pectina', 'Natamicina', 'Nisina'],
  CATALOGO_PRODUCTOS: ['Yogur natural', 'Yogur griego', 'Queso fresco', 'Queso mozzarella', 'Helado', 'Leche UHT', 'Dulce de leche', 'Mantequilla'],
  NORMAS: ['ISO 22000:2018', 'HACCP', 'ARCSA', 'Codex', 'NTE INEN 2395', 'NTE INEN 1528', 'NTE INEN 2604'],
  TEMAS_CAP: ['BPM', 'HACCP', 'POES', 'Aditivos químicos', 'Trazabilidad', 'EPP', 'No conformidades', 'Limpieza'],
  TIPOS_INCIDENTE: ['Caída', 'Corte', 'Químico', 'Quemadura', 'Atrapamiento', 'Sobreesfuerzo'],
  EPP: ['Guantes nitrilo', 'Mascarilla', 'Gafas', 'Botas', 'Cofia', 'Mandil'],
  PROVEEDORES_TIPO: ['Aditivos', 'Empaques', 'Limpieza', 'Materia prima', 'EPP', 'Servicios'],

  /* ── Estado ──────────────────────────────────────────────────── */
  currentReport: null,
  charts: {},

  /* ── Render principal ────────────────────────────────────────── */
  render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Sistema de reportes operativos · 8 reportes</div>
        <h1 class="page-title">Reportes operativos</h1>
        <p class="page-desc">8 reportes en 3 grupos: Operación, Cumplimiento, Personal. Captura de datos + visualización con Chart.js + exportación multi-formato (CSV/JSON/XLSX/HTML/PDF).</p>
      </div>

      <div class="grid-4" style="margin-bottom:1.5rem">
        ${this.REPORTES.map(r => `
          <div class="stat-card" style="cursor:pointer" onclick="PagesReportesModule.openReport('${r.id}')">
            <div class="stat-label">${r.icon} ${r.label}</div>
            <div class="stat-val proalim" style="font-size:1rem;margin-top:4px">${r.group}</div>
            <div class="stat-sub">${Utils.escapeHtml(r.desc)}</div>
          </div>
        `).join('')}
      </div>

      <div id="rp-detail"></div>
    `;
  },

  /* ── Abrir reporte específico ────────────────────────────────── */
  openReport(id) {
    const rep = this.REPORTES.find(r => r.id === id);
    if (!rep) return;
    this.currentReport = id;

    const target = document.getElementById('rp-detail');
    target.innerHTML = `
      <div class="card">
        <div class="card-title">${rep.icon} ${rep.label} — ${rep.desc}</div>
        <p class="text-sm text-muted">Grupo: ${rep.group}</p>
      </div>

      <div class="card" style="margin-top:1rem">
        <div class="card-title">Formulario de captura</div>
        <div id="rp-form"></div>
        <div style="margin-top:1rem;display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" onclick="PagesReportesModule.saveRecord()">+ Añadir registro</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesReportesModule.addSample('${id}')">Cargar datos ejemplo</button>
          <button class="btn btn-danger btn-sm" onclick="PagesReportesModule.clearRecords('${id}')">Borrar todos</button>
        </div>
      </div>

      <div class="card" style="margin-top:1rem">
        <div class="card-title">Registros guardados</div>
        <div id="rp-records"></div>
      </div>

      <div class="card" style="margin-top:1rem">
        <div class="card-title">KPIs calculados</div>
        <div id="rp-kpis"></div>
      </div>

      <div class="card" style="margin-top:1rem">
        <div class="card-title">Gráfico</div>
        <div style="position:relative;height:300px">
          <canvas id="rp-chart"></canvas>
        </div>
      </div>

      <div class="card" style="margin-top:1rem;background:var(--surface-2)">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span class="text-sm text-bold">Exportar:</span>
          <button class="btn btn-ghost btn-sm" onclick="PagesReportesModule.exportCSV()">CSV</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesReportesModule.exportJSON()">JSON</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesReportesModule.exportHTML()">HTML</button>
          <button class="btn btn-ghost btn-sm" onclick="App.printCurrent()">PDF (imprimir)</button>
        </div>
      </div>
    `;

    this.renderForm(id);
    this.renderRecords(id);
    this.renderKPIs(id);
    this.renderChart(id);
  },

  /* ── Formularios por reporte ─────────────────────────────────── */
  renderForm(id) {
    const target = document.getElementById('rp-form');
    const today = new Date().toISOString().slice(0, 10);

    const forms = {
      produccion: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Producto</label><select id="rp-f-producto" class="input">${this.CATALOGO_PRODUCTOS.map(p=>`<option>${p}</option>`).join('')}</select></div>
          <div class="field"><label>Lote</label><input type="text" id="rp-f-lote" class="input" placeholder="L-2026-0001"></div>
          <div class="field"><label>Cantidad (kg)</label><input type="number" id="rp-f-cantidad" class="input" value="1000" step="0.1"></div>
          <div class="field"><label>Aditivo</label><select id="rp-f-aditivo" class="input">${this.CATALOGO_ADITIVOS.map(a=>`<option>${a}</option>`).join('')}</select></div>
          <div class="field"><label>Cant. aditivo (g)</label><input type="number" id="rp-f-aditivo-g" class="input" value="1000" step="0.1"></div>
          <div class="field"><label>Costo aditivo (USD)</label><input type="number" id="rp-f-costo" class="input" value="8.5" step="0.01"></div>
          <div class="field"><label>Turno</label><select id="rp-f-turno" class="input"><option>Mañana</option><option>Tarde</option><option>Noche</option></select></div>
        </div>
      `,
      calidad: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Producto</label><select id="rp-f-producto" class="input">${this.CATALOGO_PRODUCTOS.map(p=>`<option>${p}</option>`).join('')}</select></div>
          <div class="field"><label>Parámetro</label><select id="rp-f-param" class="input"><option>pH</option><option>Acidez</option><option>Grasa %</option><option>Humedad %</option><option>Recuento microbiano</option><option>Sólidos totales</option></select></div>
          <div class="field"><label>Valor obtenido</label><input type="text" id="rp-f-valor" class="input" placeholder="Ej: 4.2"></div>
          <div class="field"><label>Valor referencia</label><input type="text" id="rp-f-ref" class="input" placeholder="Ej: 4.0-4.4"></div>
          <div class="field"><label>¿Cumple?</label><select id="rp-f-cumple" class="input"><option>Sí</option><option>No</option><option>Parcial</option></select></div>
        </div>
        <div class="field"><label>No conformidad / observación</label><textarea id="rp-f-nc" class="input" rows="2"></textarea></div>
      `,
      economico: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Categoría</label><select id="rp-f-cat" class="input"><option>Aditivos</option><option>Materia prima</option><option>Mano de obra</option><option>Energía</option><option>Mantenimiento</option><option>Empaque</option><option>Logística</option></select></div>
          <div class="field"><label>Concepto</label><input type="text" id="rp-f-concepto" class="input" placeholder="Detalle"></div>
          <div class="field"><label>Monto (USD)</label><input type="number" id="rp-f-monto" class="input" value="100" step="0.01"></div>
        </div>
      `,
      regulatorio: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Norma</label><select id="rp-f-norma" class="input">${this.NORMAS.map(n=>`<option>${n}</option>`).join('')}</select></div>
          <div class="field"><label>Tipo actividad</label><select id="rp-f-tipo" class="input"><option>Auditoría interna</option><option>Auditoría externa</option><option>Inspección sanitaria</option><option>Autoevaluación</option></select></div>
          <div class="field"><label>Resultado</label><select id="rp-f-resultado" class="input"><option>Conforme</option><option>NC menor</option><option>NC mayor</option><option>Observación</option></select></div>
        </div>
        <div class="field"><label>Hallazgo</label><textarea id="rp-f-hallazgo" class="input" rows="2"></textarea></div>
      `,
      inventario: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Aditivo/insumo</label><select id="rp-f-item" class="input">${this.CATALOGO_ADITIVOS.map(a=>`<option>${a}</option>`).join('')}</select></div>
          <div class="field"><label>Stock actual</label><input type="number" id="rp-f-stock" class="input" value="50" step="0.1"></div>
          <div class="field"><label>Unidad</label><select id="rp-f-unidad" class="input"><option>kg</option><option>g</option><option>L</option><option>mL</option></select></div>
          <div class="field"><label>Stock mínimo</label><input type="number" id="rp-f-min" class="input" value="20" step="0.1"></div>
          <div class="field"><label>Vencimiento</label><input type="date" id="rp-f-venc" class="input"></div>
        </div>
      `,
      capacitacion: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Tema</label><select id="rp-f-tema" class="input">${this.TEMAS_CAP.map(t=>`<option>${t}</option>`).join('')}</select></div>
          <div class="field"><label>N° participantes</label><input type="number" id="rp-f-part" class="input" value="10"></div>
          <div class="field"><label>Duración (horas)</label><input type="number" id="rp-f-dur" class="input" value="2" step="0.5"></div>
          <div class="field"><label>Evaluación promedio (0-10)</label><input type="number" id="rp-f-eval" class="input" value="8.5" step="0.1" min="0" max="10"></div>
          <div class="field"><label>¿Eficaz?</label><select id="rp-f-eficaz" class="input"><option>Sí</option><option>Parcial</option><option>No</option></select></div>
        </div>
      `,
      seguridad: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Tipo evento</label><select id="rp-f-evento" class="input"><option>Incidente con lesión</option><option>Casi accidente</option><option>Condición insegura</option></select></div>
          <div class="field"><label>Tipo incidente</label><select id="rp-f-tipo" class="input">${this.TIPOS_INCIDENTE.map(t=>`<option>${t}</option>`).join('')}</select></div>
          <div class="field"><label>EPP utilizado</label><select id="rp-f-epp" class="input">${this.EPP.map(e=>`<option>${e}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label>Descripción</label><textarea id="rp-f-desc" class="input" rows="2"></textarea></div>
      `,
      ambiental: () => `
        <div class="grid-2">
          <div class="field"><label>Fecha</label><input type="date" id="rp-f-fecha" class="input" value="${today}"></div>
          <div class="field"><label>Consumo agua (m³)</label><input type="number" id="rp-f-agua" class="input" value="50" step="0.1"></div>
          <div class="field"><label>Consumo energía (kWh)</label><input type="number" id="rp-f-energia" class="input" value="500" step="0.1"></div>
          <div class="field"><label>Residuos orgánicos (kg)</label><input type="number" id="rp-f-resid-org" class="input" value="20" step="0.1"></div>
          <div class="field"><label>Residuos inorgánicos (kg)</label><input type="number" id="rp-f-resid-inorg" class="input" value="10" step="0.1"></div>
          <div class="field"><label>Residuos peligrosos (kg)</label><input type="number" id="rp-f-resid-pel" class="input" value="2" step="0.1"></div>
        </div>
      `
    };

    target.innerHTML = forms[id] ? forms[id]() : '<p class="text-muted">Formulario no definido</p>';
  },

  /* ── Persistencia ────────────────────────────────────────────── */
  getRecords(id) {
    return Storage.read('reporte_' + id, []);
  },
  saveRecords(id, records) {
    Storage.write('reporte_' + id, records);
  },

  /* ── Guardar registro ────────────────────────────────────────── */
  saveRecord() {
    if (!this.currentReport) return;
    const id = this.currentReport;
    const rec = { id: Utils.uid('r'), ts: Date.now() };
    document.querySelectorAll('[id^="rp-f-"]').forEach(el => {
      const key = el.id.replace('rp-f-', '');
      rec[key] = el.value;
    });
    const records = this.getRecords(id);
    records.push(rec);
    this.saveRecords(id, records);
    Utils.toast('✓ Registro añadido', 'ok', 2000);
    this.renderRecords(id);
    this.renderKPIs(id);
    this.renderChart(id);
  },

  /* ── Datos ejemplo ───────────────────────────────────────────── */
  addSample(id) {
    const samples = {
      produccion: () => Array.from({length: 8}, (_, i) => ({
        id: Utils.uid('r'), ts: Date.now() - (8-i)*86400000,
        fecha: new Date(Date.now() - (8-i)*86400000).toISOString().slice(0,10),
        producto: this.CATALOGO_PRODUCTOS[i % this.CATALOGO_PRODUCTOS.length],
        lote: `L-2026-${1000+i}`,
        cantidad: 800 + Math.random()*400,
        aditivo: this.CATALOGO_ADITIVOS[i % this.CATALOGO_ADITIVOS.length],
        'aditivo-g': 500 + Math.random()*1500,
        costo: 5 + Math.random()*15,
        turno: ['Mañana','Tarde','Noche'][i%3]
      })),
      calidad: () => Array.from({length: 10}, (_, i) => ({
        id: Utils.uid('r'), ts: Date.now() - (10-i)*86400000,
        fecha: new Date(Date.now() - (10-i)*86400000).toISOString().slice(0,10),
        producto: this.CATALOGO_PRODUCTOS[i % this.CATALOGO_PRODUCTOS.length],
        param: ['pH','Acidez','Grasa %','Humedad %'][i%4],
        valor: (3.8 + Math.random()*3).toFixed(2),
        ref: '4.0-4.4',
        cumple: Math.random() > 0.2 ? 'Sí' : 'No'
      })),
      economico: () => Array.from({length: 12}, (_, i) => ({
        id: Utils.uid('r'), ts: Date.now() - (12-i)*86400000,
        fecha: new Date(Date.now() - (12-i)*86400000).toISOString().slice(0,10),
        cat: ['Aditivos','Materia prima','Mano de obra','Energía','Mantenimiento','Empaque'][i%6],
        concepto: `Concepto ${i+1}`,
        monto: 100 + Math.random()*2000
      })),
      regulatorio: () => Array.from({length: 6}, (_, i) => ({
        id: Utils.uid('r'), ts: Date.now() - (6-i)*86400000*7,
        fecha: new Date(Date.now() - (6-i)*86400000*7).toISOString().slice(0,10),
        norma: this.NORMAS[i % this.NORMAS.length],
        tipo: ['Auditoría interna','Auditoría externa','Inspección sanitaria'][i%3],
        resultado: ['Conforme','NC menor','NC mayor','Observación'][i%4]
      })),
      inventario: () => this.CATALOGO_ADITIVOS.slice(0, 8).map((a, i) => ({
        id: Utils.uid('r'), ts: Date.now(),
        fecha: new Date().toISOString().slice(0,10),
        item: a,
        stock: 10 + Math.random()*100,
        unidad: 'kg',
        min: 20,
        venc: new Date(Date.now() + (30+i*15)*86400000).toISOString().slice(0,10)
      })),
      capacitacion: () => this.TEMAS_CAP.map((t, i) => ({
        id: Utils.uid('r'), ts: Date.now() - i*86400000*7,
        fecha: new Date(Date.now() - i*86400000*7).toISOString().slice(0,10),
        tema: t,
        part: 8 + Math.floor(Math.random()*15),
        dur: 1 + Math.random()*3,
        eval: (7 + Math.random()*3).toFixed(1),
        eficaz: Math.random() > 0.3 ? 'Sí' : 'Parcial'
      })),
      seguridad: () => Array.from({length: 5}, (_, i) => ({
        id: Utils.uid('r'), ts: Date.now() - (5-i)*86400000*5,
        fecha: new Date(Date.now() - (5-i)*86400000*5).toISOString().slice(0,10),
        evento: ['Incidente con lesión','Casi accidente','Condición insegura'][i%3],
        tipo: this.TIPOS_INCIDENTE[i % this.TIPOS_INCIDENTE.length],
        epp: this.EPP[i % this.EPP.length]
      })),
      ambiental: () => Array.from({length: 8}, (_, i) => ({
        id: Utils.uid('r'), ts: Date.now() - (8-i)*86400000,
        fecha: new Date(Date.now() - (8-i)*86400000).toISOString().slice(0,10),
        agua: 40 + Math.random()*30,
        energia: 400 + Math.random()*200,
        'resid-org': 15 + Math.random()*20,
        'resid-inorg': 5 + Math.random()*15,
        'resid-pel': 1 + Math.random()*3
      }))
    };
    if (!samples[id]) return;
    const data = samples[id]();
    this.saveRecords(id, data);
    Utils.toast(`✓ ${data.length} registros ejemplo cargados`, 'ok', 2500);
    this.renderRecords(id);
    this.renderKPIs(id);
    this.renderChart(id);
  },

  clearRecords(id) {
    if (!confirm(`¿Borrar todos los registros de ${id}?`)) return;
    this.saveRecords(id, []);
    Utils.toast('Registros borrados', 'warn', 2000);
    this.renderRecords(id);
    this.renderKPIs(id);
    this.renderChart(id);
  },

  /* ── Render registros ────────────────────────────────────────── */
  renderRecords(id) {
    const target = document.getElementById('rp-records');
    if (!target) return;
    const records = this.getRecords(id);
    if (!records.length) {
      target.innerHTML = '<p class="text-muted text-sm">Sin registros. Carga datos ejemplo o añade manualmente.</p>';
      return;
    }
    // Tomar últimas 5 columnas más relevantes
    const keys = Object.keys(records[0]).filter(k => !['id', 'ts'].includes(k)).slice(0, 6);
    target.innerHTML = `
      <p class="text-sm text-muted" style="margin-bottom:0.5rem">${records.length} registro${records.length!==1?'s':''}</p>
      <div class="tbl-wrap">
        <table style="font-size:0.75rem">
          <thead><tr>${keys.map(k => `<th>${Utils.escapeHtml(k)}</th>`).join('')}<th></th></tr></thead>
          <tbody>
            ${records.slice(-15).reverse().map(r => `<tr>
              ${keys.map(k => `<td class="text-xs">${Utils.escapeHtml(String(r[k] ?? '—').substring(0, 40))}</td>`).join('')}
              <td><button class="btn btn-danger btn-xs" onclick="PagesReportesModule.deleteRecord('${id}','${r.id}')">×</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  deleteRecord(id, recId) {
    const records = this.getRecords(id).filter(r => r.id !== recId);
    this.saveRecords(id, records);
    this.renderRecords(id);
    this.renderKPIs(id);
    this.renderChart(id);
  },

  /* ── KPIs por reporte ────────────────────────────────────────── */
  renderKPIs(id) {
    const target = document.getElementById('rp-kpis');
    if (!target) return;
    const records = this.getRecords(id);
    if (!records.length) {
      target.innerHTML = '<p class="text-muted text-sm">Sin datos para calcular KPIs</p>';
      return;
    }

    const kpiFns = {
      produccion: () => {
        const totalKg = records.reduce((s, r) => s + (parseFloat(r.cantidad) || 0), 0);
        const totalCosto = records.reduce((s, r) => s + (parseFloat(r.costo) || 0) * (parseFloat(r['aditivo-g']) || 0) / 1000, 0);
        const totalAditivo = records.reduce((s, r) => s + (parseFloat(r['aditivo-g']) || 0), 0);
        return [
          Utils.statCard('Lotes registrados', records.length, 'total', 'proalim'),
          Utils.statCard('Producción total', this._fmt(totalKg) + ' kg', 'suma cantidades', 'lacteo'),
          Utils.statCard('Aditivos consumidos', this._fmt(totalAditivo/1000, 2) + ' kg', 'total g/1000', 'amber'),
          Utils.statCard('Costo aditivos', '$' + this._fmt(totalCosto), 'USD', 'proalim')
        ];
      },
      calidad: () => {
        const cumplen = records.filter(r => r.cumple === 'Sí').length;
        const pct = (cumplen / records.length * 100).toFixed(1);
        return [
          Utils.statCard('Análisis', records.length, 'total', 'proalim'),
          Utils.statCard('Cumplen', cumplen, 'conformes', 'lacteo'),
          Utils.statCard('No conformes', records.length - cumplen, 'NC', 'amber'),
          Utils.statCard('% cumplimiento', pct + '%', 'calidad', parseFloat(pct) >= 80 ? 'lacteo' : 'amber')
        ];
      },
      economico: () => {
        const total = records.reduce((s, r) => s + (parseFloat(r.monto) || 0), 0);
        const byCat = {};
        records.forEach(r => { byCat[r.cat] = (byCat[r.cat] || 0) + parseFloat(r.monto || 0); });
        const topCat = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
        return [
          Utils.statCard('Registros', records.length, 'total', 'proalim'),
          Utils.statCard('Costo total', '$' + this._fmt(total), 'USD', 'amber'),
          Utils.statCard('Categoría top', topCat ? topCat[0] : '—', '$' + this._fmt(topCat ? topCat[1] : 0), 'lacteo'),
          Utils.statCard('Promedio', '$' + this._fmt(total / records.length), 'por registro', 'proalim')
        ];
      },
      regulatorio: () => {
        const conformes = records.filter(r => r.resultado === 'Conforme').length;
        const nc = records.filter(r => r.resultado && r.resultado.includes('NC')).length;
        return [
          Utils.statCard('Auditorías', records.length, 'total', 'proalim'),
          Utils.statCard('Conformes', conformes, 'OK', 'lacteo'),
          Utils.statCard('No conformes', nc, 'NC menor + mayor', 'amber'),
          Utils.statCard('% cumplimiento', (conformes / records.length * 100).toFixed(1) + '%', 'regulatorio', 'proalim')
        ];
      },
      inventario: () => {
        const bajoMin = records.filter(r => parseFloat(r.stock) < parseFloat(r.min)).length;
        return [
          Utils.statCard('Items', records.length, 'inventario', 'proalim'),
          Utils.statCard('Stock bajo', bajoMin, 'menor al mínimo', 'amber'),
          Utils.statCard('Stock OK', records.length - bajoMin, 'suficiente', 'lacteo'),
          Utils.statCard('% alerta', (bajoMin / records.length * 100).toFixed(1) + '%', 'reposición', bajoMin > 0 ? 'amber' : 'lacteo')
        ];
      },
      capacitacion: () => {
        const totalPart = records.reduce((s, r) => s + (parseInt(r.part) || 0), 0);
        const totalHoras = records.reduce((s, r) => s + (parseFloat(r.dur) || 0), 0);
        const eficaces = records.filter(r => r.eficaz === 'Sí').length;
        return [
          Utils.statCard('Capacitaciones', records.length, 'sesiones', 'proalim'),
          Utils.statCard('Participantes', totalPart, 'total', 'lacteo'),
          Utils.statCard('Horas totales', this._fmt(totalHoras, 1), 'capacitación', 'amber'),
          Utils.statCard('% eficaz', (eficaces / records.length * 100).toFixed(0) + '%', 'evaluación', 'proalim')
        ];
      },
      seguridad: () => {
        const lesiones = records.filter(r => r.evento === 'Incidente con lesión').length;
        return [
          Utils.statCard('Eventos', records.length, 'total', 'proalim'),
          Utils.statCard('Lesiones', lesiones, 'incidentes', 'amber'),
          Utils.statCard('Casi accidentes', records.filter(r => r.evento === 'Casi accidente').length, 'near miss', 'amber'),
          Utils.statCard('Cond. inseguras', records.filter(r => r.evento === 'Condición insegura').length, 'detectadas', 'lacteo')
        ];
      },
      ambiental: () => {
        const agua = records.reduce((s, r) => s + (parseFloat(r.agua) || 0), 0);
        const energia = records.reduce((s, r) => s + (parseFloat(r.energia) || 0), 0);
        const resid = records.reduce((s, r) => s + (parseFloat(r['resid-org']) || 0) + (parseFloat(r['resid-inorg']) || 0) + (parseFloat(r['resid-pel']) || 0), 0);
        return [
          Utils.statCard('Agua', this._fmt(agua) + ' m³', 'total', 'proalim'),
          Utils.statCard('Energía', this._fmt(energia) + ' kWh', 'total', 'amber'),
          Utils.statCard('Residuos', this._fmt(resid) + ' kg', 'total', 'lacteo'),
          Utils.statCard('Días', records.length, 'registrados', 'proalim')
        ];
      }
    };

    const fn = kpiFns[id];
    target.innerHTML = `<div class="grid-4">${fn ? fn().join('') : '<div class="text-muted">KPIs no definidos</div>'}</div>`;
  },

  /* ── Gráficos Chart.js ───────────────────────────────────────── */
  renderChart(id) {
    const canvas = document.getElementById('rp-chart');
    if (!canvas) return;
    const records = this.getRecords(id);
    if (this.charts[id]) {
      this.charts[id].destroy();
      delete this.charts[id];
    }
    if (!records.length) return;

    // Verificar que Chart.js esté cargado
    if (typeof Chart === 'undefined') {
      this._loadChartJS().then(() => this.renderChart(id));
      return;
    }

    const configs = {
      produccion: () => {
        const byProd = {};
        records.forEach(r => { byProd[r.producto] = (byProd[r.producto] || 0) + parseFloat(r.cantidad || 0); });
        return {
          type: 'bar',
          data: {
            labels: Object.keys(byProd),
            datasets: [{ label: 'Producción (kg)', data: Object.values(byProd), backgroundColor: '#467375' }]
          }
        };
      },
      calidad: () => {
        const cumple = records.filter(r => r.cumple === 'Sí').length;
        const nc = records.length - cumple;
        return {
          type: 'doughnut',
          data: {
            labels: ['Cumple', 'No conforme'],
            datasets: [{ data: [cumple, nc], backgroundColor: ['#5B9C7A', '#dc3545'] }]
          }
        };
      },
      economico: () => {
        const byCat = {};
        records.forEach(r => { byCat[r.cat] = (byCat[r.cat] || 0) + parseFloat(r.monto || 0); });
        return {
          type: 'bar',
          data: {
            labels: Object.keys(byCat),
            datasets: [{ label: 'Costo (USD)', data: Object.values(byCat), backgroundColor: '#B07820' }]
          },
          options: { indexAxis: 'y' }
        };
      },
      regulatorio: () => {
        const byNorma = {};
        records.forEach(r => { byNorma[r.norma] = (byNorma[r.norma] || 0) + 1; });
        return {
          type: 'bar',
          data: {
            labels: Object.keys(byNorma),
            datasets: [{ label: 'Auditorías', data: Object.values(byNorma), backgroundColor: '#467375' }]
          }
        };
      },
      inventario: () => {
        return {
          type: 'bar',
          data: {
            labels: records.map(r => r.item),
            datasets: [
              { label: 'Stock actual', data: records.map(r => parseFloat(r.stock) || 0), backgroundColor: '#467375' },
              { label: 'Stock mínimo', data: records.map(r => parseFloat(r.min) || 0), backgroundColor: '#dc3545' }
            ]
          }
        };
      },
      capacitacion: () => {
        const byTema = {};
        records.forEach(r => { byTema[r.tema] = (byTema[r.tema] || 0) + parseInt(r.part || 0); });
        return {
          type: 'bar',
          data: {
            labels: Object.keys(byTema),
            datasets: [{ label: 'Participantes', data: Object.values(byTema), backgroundColor: '#5B9C7A' }]
          }
        };
      },
      seguridad: () => {
        const byTipo = {};
        records.forEach(r => { byTipo[r.tipo] = (byTipo[r.tipo] || 0) + 1; });
        return {
          type: 'doughnut',
          data: {
            labels: Object.keys(byTipo),
            datasets: [{ data: Object.values(byTipo), backgroundColor: ['#dc3545', '#ffc107', '#5B9C7A', '#467375', '#B07820', '#7A7870'] }]
          }
        };
      },
      ambiental: () => {
        return {
          type: 'line',
          data: {
            labels: records.map(r => r.fecha),
            datasets: [
              { label: 'Agua (m³)', data: records.map(r => parseFloat(r.agua) || 0), borderColor: '#467375', backgroundColor: 'rgba(70,115,117,0.1)', fill: true },
              { label: 'Energía (kWh)', data: records.map(r => parseFloat(r.energia) || 0), borderColor: '#B07820', backgroundColor: 'rgba(176,120,32,0.1)', fill: true }
            ]
          }
        };
      }
    };

    const cfg = configs[id] ? configs[id]() : null;
    if (!cfg) return;

    const finalCfg = {
      ...cfg,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        ...(cfg.options || {}),
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Inter', size: 11 } } }
        }
      }
    };

    this.charts[id] = new Chart(canvas, finalCfg);
  },

  _chartLoaded: false,
  async _loadChartJS() {
    if (this._chartLoaded || typeof Chart !== 'undefined') {
      this._chartLoaded = true;
      return;
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
      script.onload = () => { this._chartLoaded = true; resolve(); };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  },

  /* ── Helpers ─────────────────────────────────────────────────── */
  _fmt(n, d=2) {
    if (n == null || isNaN(n)) return '—';
    return Number(n).toLocaleString('es-EC', { minimumFractionDigits: 0, maximumFractionDigits: d });
  },

  /* ── Exportación ─────────────────────────────────────────────── */
  exportCSV() {
    if (!this.currentReport) return;
    const records = this.getRecords(this.currentReport);
    if (!records.length) { Utils.toast('Sin datos para exportar', 'warn', 2000); return; }
    const keys = Object.keys(records[0]).filter(k => !['id', 'ts'].includes(k));
    const rows = [keys, ...records.map(r => keys.map(k => r[k]))];
    Utils.exportCSV(`reporte_${this.currentReport}.csv`, rows);
    Utils.toast('✓ CSV exportado', 'ok', 2000);
  },

  exportJSON() {
    if (!this.currentReport) return;
    const records = this.getRecords(this.currentReport);
    Utils.download(`reporte_${this.currentReport}.json`, JSON.stringify(records, null, 2), 'application/json');
    Utils.toast('✓ JSON exportado', 'ok', 2000);
  },

  exportHTML() {
    if (!this.currentReport) return;
    const records = this.getRecords(this.currentReport);
    const rep = this.REPORTES.find(r => r.id === this.currentReport);
    const keys = Object.keys(records[0] || {}).filter(k => !['id', 'ts'].includes(k));
    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Reporte ${Utils.escapeHtml(rep.label)}</title>
<style>body{font-family:Inter,sans-serif;margin:40px;color:#1A1A18}h1{color:#467375}table{border-collapse:collapse;width:100%;margin-top:20px}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#467375;color:#fff}</style>
</head><body><h1>Reporte: ${Utils.escapeHtml(rep.label)}</h1><p>Generado: ${new Date().toLocaleString('es-EC')}</p><p>${records.length} registros</p>
<table><thead><tr>${keys.map(k => `<th>${Utils.escapeHtml(k)}</th>`).join('')}</tr></thead><tbody>
${records.map(r => `<tr>${keys.map(k => `<td>${Utils.escapeHtml(String(r[k] ?? '—'))}</td>`).join('')}</tr>`).join('')}
</tbody></table></body></html>`;
    Utils.download(`reporte_${this.currentReport}.html`, html, 'text/html');
    Utils.toast('✓ HTML exportado', 'ok', 2000);
  }
};
