/* Keif Organics · pages/haccp.js — Módulo HACCP digital con PCC (Paso 3) */
const PagesHACCP = {
  render(c) {
    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">HACCP digital · PCC monitoreo · ARCSA</div>
        <h1 class="page-title">HACCP Digital</h1>
        <p class="page-desc">Plan HACCP por producto con PCC, límites críticos, monitoreo digital por turno, registro de desviaciones y acciones correctivas (CAPA). Exportable para auditoría ARCSA.</p>
      </div>

      <div class="secciones-nav">
        <button class="sec-btn active" onclick="PagesHACCP.showTab(0,this)">Plan HACCP</button>
        <button class="sec-btn" onclick="PagesHACCP.showTab(1,this)">Registro PCC (turno)</button>
        <button class="sec-btn" onclick="PagesHACCP.showTab(2,this)">Desviaciones / CAPA</button>
      </div>

      <div class="seccion-content active" id="haccp-tab-0">
        <div class="card">
          <div class="card-title">Plan HACCP por producto</div>
          <p class="text-sm text-muted">Define peligros, PCC, límites críticos, monitoreo y acciones correctivas por producto.</p>
          <div class="grid-2" style="margin-top:1rem;gap:10px">
            <div class="field"><label>Producto</label><select id="haccp-producto" class="input">${DB.productos.map(p=>`<option>${p.nombre}</option>`).join('')}</select></div>
            <div class="field"><label>Fecha plan</label><input type="date" id="haccp-fecha" class="input" value="${new Date().toISOString().slice(0,10)}"></div>
          </div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesHACCP.addPCC()">+ Añadir PCC</button>
          <div id="haccp-pcc-list" style="margin-top:0.75rem"></div>
          <button class="btn btn-ghost btn-sm" style="margin-top:0.5rem" onclick="PagesHACCP.imprimirPlan()">Imprimir Plan HACCP</button>
        </div>
      </div>

      <div class="seccion-content" id="haccp-tab-1">
        <div class="card">
          <div class="card-title">Registro de PCC por turno</div>
          <div class="grid-3" style="gap:10px;margin-top:0.75rem">
            <div class="field"><label>Fecha</label><input type="date" id="haccp-reg-fecha" class="input" value="${new Date().toISOString().slice(0,10)}"></div>
            <div class="field"><label>Turno</label><select id="haccp-reg-turno" class="input"><option>Mañana</option><option>Tarde</option><option>Noche</option></select></div>
            <div class="field"><label>Operador</label><input type="text" id="haccp-reg-operador" class="input" placeholder="Nombre"></div>
          </div>
          <h4 style="margin-top:0.75rem">Registros de monitoreo</h4>
          <div class="tbl-wrap">
            <table style="font-size:0.78rem">
              <thead><tr><th>PCC</th><th>Parámetro</th><th>Límite crítico</th><th>Valor medido</th><th>Estado</th><th>Hora</th><th></th></tr></thead>
              <tbody id="haccp-reg-rows"></tbody>
            </table>
          </div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesHACCP.guardarRegistro()">Guardar registro</button>
          <div id="haccp-reg-historial" style="margin-top:1rem"></div>
        </div>
      </div>

      <div class="seccion-content" id="haccp-tab-2">
        <div class="card">
          <div class="card-title">Desviaciones y Acciones Correctivas (CAPA)</div>
          <p class="text-sm text-muted">Registro automático de desviaciones de PCC + acciones correctivas y preventivas.</p>
          <div id="haccp-desv-list" style="margin-top:1rem"></div>
        </div>
      </div>
    `;
    this._pccList = [];
    this._regRows = [];
    this.loadDesviaciones();
    this.renderRegistros();
  },

  _pccList: [],
  _regRows: [],

  showTab(idx, btn) {
    document.querySelectorAll('.sec-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('[id^="haccp-tab-"]').forEach(c => c.classList.remove('active'));
    document.getElementById('haccp-tab-' + idx).classList.add('active');
  },

  addPCC() {
    const i = this._pccList.length;
    this._pccList.push({ id: i, pcc: '', peligro: '', limite: '', monitoreo: '', accion: '' });
    this.renderPCCs();
  },

  renderPCCs() {
    const t = document.getElementById('haccp-pcc-list');
    if (!t) return;
    if (!this._pccList.length) { t.innerHTML = '<p class="text-muted text-sm">Sin PCC definidos. Click "+ Añadir PCC".</p>'; return; }
    t.innerHTML = this._pccList.map(p => `
      <div class="card" style="background:var(--surface-2);margin-bottom:0.5rem;padding:0.75rem">
        <div class="grid-2" style="gap:8px">
          <div class="field"><label>PCC</label><input type="text" id="haccp-pcc-${p.id}" class="input" style="font-size:0.8rem;padding:5px 8px" placeholder="Ej: PCC1 Pasteurización" oninput="PagesHACCP._pccList[${p.id}].pcc=this.value"></div>
          <div class="field"><label>Peligro</label><input type="text" id="haccp-peligro-${p.id}" class="input" style="font-size:0.8rem;padding:5px 8px" placeholder="Ej: Patógenos" oninput="PagesHACCP._pccList[${p.id}].peligro=this.value"></div>
          <div class="field"><label>Límite crítico</label><input type="text" id="haccp-limite-${p.id}" class="input" style="font-size:0.8rem;padding:5px 8px" placeholder="Ej: ≥72°C × 15s" oninput="PagesHACCP._pccList[${p.id}].limite=this.value"></div>
          <div class="field"><label>Monitoreo</label><input type="text" id="haccp-mon-${p.id}" class="input" style="font-size:0.8rem;padding:5px 8px" placeholder="Ej: Termómetro cada 30 min" oninput="PagesHACCP._pccList[${p.id}].monitoreo=this.value"></div>
          <div class="field"><label>Acción correctiva</label><input type="text" id="haccp-accion-${p.id}" class="input" style="font-size:0.8rem;padding:5px 8px" placeholder="Ej: Reprocesar lote" oninput="PagesHACCP._pccList[${p.id}].accion=this.value"></div>
        </div>
        <button class="btn btn-danger btn-xs" style="margin-top:4px" onclick="PagesHACCP._pccList.splice(${p.id},1);PagesHACCP.renderPCCs()">Eliminar</button>
      </div>
    `).join('');
    // Actualizar opciones de registro
    this._regRows = this._pccList.filter(p => p.pcc).map((p, i) => ({ id: i, pcc: p.pcc, limite: p.limite, valor: '', hora: '', estado: '' }));
    this.renderRegRows();
  },

  renderRegRows() {
    const t = document.getElementById('haccp-reg-rows');
    if (!t) return;
    if (!this._pccList.filter(p => p.pcc).length) { t.innerHTML = '<tr><td colspan="7" class="text-muted text-sm">Define PCC en la pestaña "Plan HACCP" primero</td></tr>'; return; }
    t.innerHTML = this._pccList.filter(p => p.pcc).map((p, i) => `
      <tr>
        <td>${Utils.escapeHtml(p.pcc)}</td>
        <td>${Utils.escapeHtml(p.monitoreo || '—')}</td>
        <td class="mono">${Utils.escapeHtml(p.limite || '—')}</td>
        <td><input type="text" id="haccp-val-${i}" class="input" style="font-size:0.72rem;padding:3px 6px;width:80px" placeholder="Valor" oninput="PagesHACCP._checkDeviation(${i},'${Utils.escapeHtml(p.limite || '')}')"></td>
        <td id="haccp-estado-${i}">—</td>
        <td><input type="time" id="haccp-hora-${i}" class="input" style="font-size:0.72rem;padding:3px 6px;width:70px"></td>
        <td></td>
      </tr>
    `).join('');
  },

  _checkDeviation(idx, limite) {
    const val = document.getElementById('haccp-val-' + idx)?.value.trim() || '';
    const estadoEl = document.getElementById('haccp-estado-' + idx);
    if (!val) { estadoEl.innerHTML = '—'; return; }
    // Heurística simple: si el valor contiene un número y el límite también, comparar
    const limNum = parseFloat((limite || '').match(/[\d.]+/)?.[0] || '0');
    const valNum = parseFloat(val.match(/[\d.]+/)?.[0] || '0');
    if (limNum > 0 && valNum > 0) {
      if (limite.includes('≥') && valNum < limNum) {
        estadoEl.innerHTML = Utils.badge('DESVIACIÓN', 'danger');
        this._autoDesviacion(idx, val, limite);
      } else if (limite.includes('≤') && valNum > limNum) {
        estadoEl.innerHTML = Utils.badge('DESVIACIÓN', 'danger');
        this._autoDesviacion(idx, val, limite);
      } else {
        estadoEl.innerHTML = Utils.badge('OK', 'ok');
      }
    } else {
      estadoEl.innerHTML = Utils.badge('Registrado', 'info');
    }
  },

  _autoDesviacion(idx, valor, limite) {
    const pcc = this._pccList.filter(p => p.pcc)[idx];
    if (!pcc) return;
    const desv = {
      id: Utils.uid('d'),
      ts: Date.now(),
      fecha: document.getElementById('haccp-reg-fecha')?.value || new Date().toISOString().slice(0,10),
      turno: document.getElementById('haccp-reg-turno')?.value || '—',
      pcc: pcc.pcc,
      limite: limite,
      valor: valor,
      accion: pcc.accion || 'Definir acción',
      estado: 'abierta',
      capa: ''
    };
    const list = Storage.read('haccp_desviaciones', []);
    if (!list.find(d => d.fecha === desv.fecha && d.pcc === desv.pcc && d.valor === desv.valor)) {
      list.unshift(desv);
      Storage.write('haccp_desviaciones', list);
      Utils.toast('⚠ Desviación registrada en ' + pcc.pcc, 'warn', 3000);
    }
  },

  guardarRegistro() {
    const fecha = document.getElementById('haccp-reg-fecha').value;
    const turno = document.getElementById('haccp-reg-turno').value;
    const operador = document.getElementById('haccp-reg-operador').value;
    const registros = this._pccList.filter(p => p.pcc).map((p, i) => ({
      pcc: p.pcc, limite: p.limite, valor: document.getElementById('haccp-val-' + i)?.value || '',
      hora: document.getElementById('haccp-hora-' + i)?.value || ''
    }));
    const entry = { id: Utils.uid('r'), ts: Date.now(), fecha, turno, operador, registros };
    const log = Storage.read('haccp_registros', []);
    log.unshift(entry);
    Storage.write('haccp_registros', log);
    Utils.toast('✓ Registro guardado', 'ok', 2000);
    this.renderRegistros();
  },

  renderRegistros() {
    const t = document.getElementById('haccp-reg-historial');
    if (!t) return;
    const log = Storage.read('haccp_registros', []);
    if (!log.length) { t.innerHTML = '<p class="text-muted text-sm">Sin registros guardados.</p>'; return; }
    t.innerHTML = `<p class="text-sm" style="margin-bottom:0.5rem">${log.length} registros</p><div class="tbl-wrap"><table style="font-size:0.75rem"><thead><tr><th>Fecha</th><th>Turno</th><th>Operador</th><th>PCCs</th><th></th></tr></thead><tbody>${log.slice(0,10).map(r=>`<tr><td>${r.fecha}</td><td>${r.turno}</td><td>${Utils.escapeHtml(r.operador||'—')}</td><td>${r.registros.length}</td><td><button class="btn btn-ghost btn-xs" onclick="PagesHACCP.imprimirRegistro('${r.id}')">Ver</button></td></tr>`).join('')}</tbody></table></div>`;
  },

  loadDesviaciones() {
    const t = document.getElementById('haccp-desv-list');
    if (!t) return;
    const list = Storage.read('haccp_desviaciones', []);
    if (!list.length) { t.innerHTML = '<p class="text-muted text-sm">Sin desviaciones registradas.</p>'; return; }
    t.innerHTML = list.slice(0, 20).map(d => `
      <div class="card" style="background:${d.estado === 'abierta' ? 'var(--danger-pale)' : 'var(--lacteo-pale)'};margin-bottom:0.5rem;padding:0.75rem 1rem">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${Utils.badge(d.estado === 'abierta' ? 'Abierta' : 'Cerrada', d.estado === 'abierta' ? 'danger' : 'ok')}
          <strong>${Utils.escapeHtml(d.pcc)}</strong>
          <span class="text-xs text-muted">${d.fecha} · ${d.turno}</span>
          <span style="margin-left:auto">Límite: ${Utils.escapeHtml(d.limite)} → Medido: <strong style="color:var(--danger)">${Utils.escapeHtml(d.valor)}</strong></span>
        </div>
        <div class="text-sm" style="margin-top:4px">Acción: ${Utils.escapeHtml(d.accion)}</div>
        ${d.capa ? `<div class="text-sm" style="margin-top:4px;color:var(--lacteo-2)">CAPA: ${Utils.escapeHtml(d.capa)}</div>` : `
          <div style="margin-top:6px;display:flex;gap:6px;align-items:center">
            <input type="text" id="capa-${d.id}" class="input" style="font-size:0.75rem;padding:4px 8px;flex:1" placeholder="Acción correctiva/preventiva (CAPA)">
            <button class="btn btn-primary btn-xs" onclick="PagesHACCP.cerrarDesviacion('${d.id}')">Cerrar</button>
          </div>`}
      </div>
    `).join('');
  },

  cerrarDesviacion(id) {
    const list = Storage.read('haccp_desviaciones', []);
    const d = list.find(x => x.id === id);
    if (!d) return;
    d.capa = document.getElementById('capa-' + id)?.value || '';
    d.estado = 'cerrada';
    Storage.write('haccp_desviaciones', list);
    Utils.toast('✓ Desviación cerrada con CAPA', 'ok', 2500);
    this.loadDesviaciones();
  },

  imprimirPlan() {
    const producto = document.getElementById('haccp-producto').value;
    const fecha = document.getElementById('haccp-fecha').value;
    let html = `<h2>Plan HACCP — ${Utils.escapeHtml(producto)}</h2><p>Fecha: ${fecha}</p>`;
    html += '<table><thead><tr><th>PCC</th><th>Peligro</th><th>Límite crítico</th><th>Monitoreo</th><th>Acción correctiva</th></tr></thead><tbody>';
    this._pccList.forEach(p => {
      html += `<tr><td><strong>${Utils.escapeHtml(p.pcc)}</strong></td><td>${Utils.escapeHtml(p.peligro)}</td><td>${Utils.escapeHtml(p.limite)}</td><td>${Utils.escapeHtml(p.monitoreo)}</td><td>${Utils.escapeHtml(p.accion)}</td></tr>`;
    });
    html += '</tbody></table>';
    DocTemplate.print({ tipo: 'general', titulo: 'Plan HACCP — ' + producto, subtitulo: 'Sistema de Gestión ARCSA', contenido: html });
  },

  imprimirRegistro(id) {
    const log = Storage.read('haccp_registros', []);
    const r = log.find(x => x.id === id);
    if (!r) return;
    let html = `<h2>Registro PCC — ${r.fecha} · ${r.turno}</h2><p>Operador: ${r.operador || '—'}</p>`;
    html += '<table><thead><tr><th>PCC</th><th>Límite</th><th>Valor</th><th>Hora</th></tr></thead><tbody>';
    r.registros.forEach(reg => { html += `<tr><td>${Utils.escapeHtml(reg.pcc)}</td><td>${Utils.escapeHtml(reg.limite)}</td><td>${Utils.escapeHtml(reg.valor)}</td><td>${reg.hora}</td></tr>`; });
    html += '</tbody></table>';
    DocTemplate.print({ tipo: 'general', titulo: 'Registro PCC', subtitulo: r.fecha + ' ' + r.turno, contenido: html });
  }
};
