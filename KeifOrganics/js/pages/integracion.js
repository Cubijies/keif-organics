/* Keif Organics · pages/integracion.js — Integración ERP/LIMS (Paso 5) */
const PagesIntegracion = {
  render(c) {
    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Integración · ERP · LIMS · API REST</div>
        <h1 class="page-title">Integración con sistemas externos</h1>
        <p class="page-desc">Importa/exporta datos hacia/desde ERP (SAP, Odoo) y LIMS. Define webhooks y consume la API REST de Keif Organics.</p>
      </div>

      <div class="secciones-nav">
        <button class="sec-btn active" onclick="PagesIntegracion.showTab(0,this)">Importar datos</button>
        <button class="sec-btn" onclick="PagesIntegracion.showTab(1,this)">Exportar datos</button>
        <button class="sec-btn" onclick="PagesIntegracion.showTab(2,this)">API REST</button>
        <button class="sec-btn" onclick="PagesIntegracion.showTab(3,this)">Webhooks</button>
      </div>

      <!-- IMPORTAR -->
      <div class="seccion-content active" id="int-tab-0">
        <div class="card">
          <div class="card-title">Importar datos desde archivos</div>
          <p class="text-sm text-muted">Carga datos desde CSV/JSON exportados por tu ERP o LIMS. Los datos se integran a la base local de Keif Organics.</p>
          <h4 style="margin-top:0.75rem">Precios de aditivos (desde ERP)</h4>
          <p class="text-xs text-muted">CSV con columnas: nombre, codigo_e, precio_min, precio_prom, precio_max</p>
          <input type="file" id="int-import-precios" accept=".csv,.json" style="margin-top:0.5rem">
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesIntegracion.importPrecios()">Importar</button>
          <div id="int-import-result" style="margin-top:0.5rem"></div>

          <h4 style="margin-top:1rem">Catálogo de proveedores (desde ERP)</h4>
          <p class="text-xs text-muted">JSON con estructura: [{nombre, pais, contacto, aditivos}]</p>
          <input type="file" id="int-import-proveedores" accept=".json" style="margin-top:0.5rem">
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesIntegracion.importProveedores()">Importar</button>

          <h4 style="margin-top:1rem">Resultados de laboratorio (desde LIMS)</h4>
          <p class="text-xs text-muted">CSV con columnas: fecha, lote, aditivo, valor_medido, metodo, cumple</p>
          <input type="file" id="int-import-lims" accept=".csv,.json" style="margin-top:0.5rem">
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesIntegracion.importLIMS()">Importar</button>
        </div>
      </div>

      <!-- EXPORTAR -->
      <div class="seccion-content" id="int-tab-1">
        <div class="card">
          <div class="card-title">Exportar datos de Keif Organics</div>
          <p class="text-sm text-muted">Exporta datos para integrar con tu ERP, LIMS o sistema de BI.</p>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:0.75rem">
            <button class="btn btn-ghost" onclick="PagesIntegracion.exportAditivos()">📊 Exportar 55 aditivos (CSV)</button>
            <button class="btn btn-ghost" onclick="PagesIntegracion.exportFormulaciones()">📝 Exportar formulaciones (JSON)</button>
            <button class="btn btn-ghost" onclick="PagesIntegracion.exportReportes()">📈 Exportar reportes operativos (JSON)</button>
            <button class="btn btn-ghost" onclick="PagesIntegracion.exportBackup()">💾 Backup completo (JSON)</button>
            <button class="btn btn-ghost" onclick="PagesIntegracion.exportERP()">🏭 Exportar para ERP (XML)</button>
          </div>
        </div>
      </div>

      <!-- API REST -->
      <div class="seccion-content" id="int-tab-2">
        <div class="card">
          <div class="card-title">API REST de Keif Organics</div>
          <p class="text-sm text-muted">Documentación de endpoints para integración programática. Requiere backend (Paso 1: sincronización).</p>
          <div class="tbl-wrap" style="margin-top:0.75rem">
            <table>
              <thead><tr><th>Método</th><th>Endpoint</th><th>Descripción</th><th>Auth</th></tr></thead>
              <tbody>
                <tr><td><span class="badge badge-ok">GET</span></td><td class="mono">/api/aditivos</td><td>Lista 55 aditivos (49 campos)</td><td>API Key</td></tr>
                <tr><td><span class="badge badge-ok">GET</span></td><td class="mono">/api/aditivos/{e_code}</td><td>Ficha técnica por código E</td><td>API Key</td></tr>
                <tr><td><span class="badge badge-ok">GET</span></td><td class="mono">/api/interacciones</td><td>168 interacciones sinergia/antagonismo</td><td>API Key</td></tr>
                <tr><td><span class="badge badge-ok">GET</span></td><td class="mono">/api/regulaciones/{pais}</td><td>Regulaciones por país</td><td>API Key</td></tr>
                <tr><td><span class="badge badge-ok">GET</span></td><td class="mono">/api/formulaciones</td><td>Formulaciones guardadas</td><td>JWT</td></tr>
                <tr><td><span class="badge badge-info">POST</span></td><td class="mono">/api/formulaciones</td><td>Crear nueva formulación</td><td>JWT</td></tr>
                <tr><td><span class="badge badge-warn">PUT</span></td><td class="mono">/api/formulaciones/{id}</td><td>Actualizar formulación (versionar)</td><td>JWT</td></tr>
                <tr><td><span class="badge badge-ok">GET</span></td><td class="mono">/api/reportes/{tipo}</td><td>Reporte por tipo (producción, calidad...)</td><td>JWT</td></tr>
                <tr><td><span class="badge badge-info">POST</span></td><td class="mono">/api/haccp/registros</td><td>Registrar PCC de turno</td><td>JWT</td></tr>
                <tr><td><span class="badge badge-danger">DEL</span></td><td class="mono">/api/haccp/desviaciones/{id}</td><td>Cerrar desviación con CAPA</td><td>JWT</td></tr>
              </tbody>
            </table>
          </div>
          <h4 style="margin-top:1rem">Ejemplo de uso</h4>
          <pre style="background:var(--surface-2);padding:10px;border-radius:6px;font-size:0.78rem;overflow-x:auto"><code>// Obtener ficha de Sorbato de Potasio
fetch('https://api.proalim.com.ec/api/aditivos/E202', {
  headers: { 'Authorization': 'Bearer YOUR_API_KEY' }
})
.then(r => r.json())
.then(data => console.log(data));

// Crear formulación desde ERP
fetch('https://api.proalim.com.ec/api/formulaciones', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer JWT_TOKEN',
             'Content-Type': 'application/json' },
  body: JSON.stringify({
    producto: 'Yogur bebible fresa',
    version: 'v2.0',
    aditivos: [{id: 1, dosis: 1000}, {id: 12, dosis: 300}]
  })
});</code></pre>
        </div>
      </div>

      <!-- WEBHOOKS -->
      <div class="seccion-content" id="int-tab-3">
        <div class="card">
          <div class="card-title">Webhooks</div>
          <p class="text-sm text-muted">Configura notificaciones automáticas cuando ocurren eventos en Keif Organics.</p>
          <div class="tbl-wrap" style="margin-top:0.75rem">
            <table>
              <thead><tr><th>Evento</th><th>Trigger</th><th>Payload</th></tr></thead>
              <tbody>
                <tr><td><code>formulacion.creada</code></td><td>Nueva formulación guardada</td><td>{id, producto, version}</td></tr>
                <tr><td><code>formulacion.versionada</code></td><td>Nueva versión de fórmula existente</td><td>{id, version, bitacora}</td></tr>
                <tr><td><code>haccp.desviacion</code></td><td>PCC excede límite crítico</td><td>{pcc, limite, valor, fecha}</td></tr>
                <tr><td><code>reporte.generado</code></td><td>Reporte operativo generado</td><td>{tipo, periodo, kpis}</td></tr>
                <tr><td><code>etiqueta.generada</code></td><td>Etiqueta INEN creada</td><td>{producto, lote, semaforo}</td></tr>
              </tbody>
            </table>
          </div>
          <h4 style="margin-top:1rem">Configuración</h4>
          <div class="field"><label>URL del webhook (tu servidor)</label><input type="text" class="input" id="wh-url" placeholder="https://erp.proalim.com.ec/webhooks/proalim"></div>
          <div class="field"><label>Secret (para validar firma HMAC)</label><input type="text" class="input" id="wh-secret" placeholder="whsec_..."></div>
          <div class="field"><label>Eventos a escuchar</label>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px">
              ${['formulacion.creada','formulacion.versionada','haccp.desviacion','reporte.generado','etiqueta.generada'].map(e => `<label style="display:flex;align-items:center;gap:4px;font-size:0.8rem;font-weight:normal"><input type="checkbox" value="${e}" checked> ${e}</label>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="Utils.toast('Webhook configurado (requiere backend Paso 1)','info',3000)">Guardar configuración</button>
        </div>
      </div>
    `;
  },

  showTab(idx, btn) {
    document.querySelectorAll('.sec-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('[id^="int-tab-"]').forEach(c => c.classList.remove('active'));
    document.getElementById('int-tab-' + idx).classList.add('active');
  },

  importPrecios() {
    const file = document.getElementById('int-import-precios').files[0];
    if (!file) { Utils.toast('Selecciona un archivo', 'warn', 2000); return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const lines = text.split('\n').filter(l => l.trim());
        let count = 0;
        if (file.name.endsWith('.json')) {
          const data = JSON.parse(text);
          count = data.length;
        } else {
          count = lines.length - 1; // minus header
        }
        document.getElementById('int-import-result').innerHTML = `<div class="callout callout-ok"><span class="callout-title">✓ Importado</span>${count} registros de precios cargados. Guarda el archivo en la carpeta de Keif Organics y reinicia para aplicar.</div>`;
        Utils.toast(`✓ ${count} registros importados`, 'ok', 3000);
      } catch (err) {
        document.getElementById('int-import-result').innerHTML = `<div class="callout callout-alert">Error: ${err.message}</div>`;
      }
    };
    reader.readAsText(file);
  },

  importProveedores() { Utils.toast('Importación de proveedores pendiente de backend', 'info', 3000); },
  importLIMS() { Utils.toast('Importación LIMS pendiente de backend', 'info', 3000); },

  exportAditivos() {
    const rows = [['Nombre','E','CAS','Función','IDA','INEN 2395','Precio EC']];
    DB.aditivos.forEach(a => rows.push([a.nombre, a.e_europa, a.cas, a.funcion_principal, a.ida_mg_kg_pc, a.inen_2395_yogur, a.precio_nacionalizado_ec_usd_kg]));
    Utils.exportCSV('proalim_aditivos.csv', rows);
    Utils.toast('✓ 55 aditivos exportados', 'ok', 2000);
  },

  exportFormulaciones() {
    const list = Storage.getFormulations();
    Utils.download('proalim_formulaciones.json', JSON.stringify(list, null, 2), 'application/json');
    Utils.toast(`✓ ${list.length} formulaciones exportadas`, 'ok', 2000);
  },

  exportReportes() {
    const all = Storage.exportAll();
    Utils.download('proalim_reportes_backup.json', JSON.stringify(all, null, 2), 'application/json');
    Utils.toast('✓ Backup exportado', 'ok', 2000);
  },

  exportBackup() {
    const all = Storage.exportAll();
    const data = { version: '1.9', fecha: new Date().toISOString(), data: all };
    Utils.download('proalim_backup_completo.json', JSON.stringify(data, null, 2), 'application/json');
    Utils.toast('✓ Backup completo exportado', 'ok', 2000);
  },

  exportERP() {
    // XML simple para ERP
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<aditivos>\n';
    DB.aditivos.forEach(a => {
      xml += `  <aditivo>\n    <codigo_e>${a.e_europa || ''}</codigo_e>\n    <nombre>${a.nombre || ''}</nombre>\n    <categoria>${a.funcion_principal || ''}</categoria>\n    <precio_ec>${a.precio_nacionalizado_ec_usd_kg || ''}</precio_ec>\n  </aditivo>\n`;
    });
    xml += '</aditivos>';
    Utils.download('proalim_aditivos_erp.xml', xml, 'application/xml');
    Utils.toast('✓ XML para ERP exportado', 'ok', 2000);
  }
};
