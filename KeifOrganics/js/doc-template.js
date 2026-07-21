/* ==========================================================================
   Keif Organics · doc-template.js — Plantilla normalizada ISO 9001 / BPM
   Genera documentos imprimibles y guardables con:
   - Código de documento (PRO-DOC-TIPO-NUM)
   - Numeración secuencial autoincremental (LocalStorage)
   - Tipo de documento
   - Carpeta de almacenamiento sugerida
   - Header con logo + datos del documento
   - Footer con paginación + firmas
   - Guardado en disco (download HTML/MD)
   ========================================================================== */

const DocTemplate = {

  /* ── Tipos de documento con su código y carpeta ──────────────── */
  TIPOS: {
    'capitulo':       { codigo: 'CAP',  carpeta: '01_Manual_Tecnico',    label: 'Capítulo del Manual' },
    'ficha-aditivo':  { codigo: 'FIC',  carpeta: '02_Fichas_Aditivos',   label: 'Ficha Técnica Aditivo' },
    'caso-practico':  { codigo: 'CAS',  carpeta: '03_Casos_Practicos',   label: 'Caso Práctico' },
    'reporte':        { codigo: 'REP',  carpeta: '04_Reportes',          label: 'Reporte Operativo' },
    'regulacion':     { codigo: 'REG',  carpeta: '05_Regulacion',        label: 'Documento Regulatorio' },
    'consulta-ia':    { codigo: 'CON',  carpeta: '06_Consultas_IA',      label: 'Consulta IA' },
    'formulacion':    { codigo: 'FOR',  carpeta: '07_Formulaciones',     label: 'Formulación IA' },
    'calculadora':    { codigo: 'CAL',  carpeta: '08_Calculos',          label: 'Resultado Calculadora' },
    'analisis':       { codigo: 'ANL',  carpeta: '09_Analisis',          label: 'Análisis y Decisiones' },
    'general':        { codigo: 'DOC',  carpeta: '10_Documentos',        label: 'Documento General' }
  },

  /* ── Datos de la empresa ─────────────────────────────────────── */
  EMPRESA: {
    nombre: 'Keif Organics S.A.',
    razon: 'Procesadora de Alimentos',
    ruc: '1790000000001',
    direccion: 'Av. Edelberto Bonilla Oleas y Calle Tucumán (Esquina, frente a Hormigones Moreno)',
    ciudad: 'Riobamba - Ecuador',
    contacto: '099 870 6208',
    representante: 'Ing. Alimentos Senior — Reg. SENESCYT',
    normaCalidad: 'ISO 9001:2015 · BPM · HACCP · FSSC 22000',
    codigoSistema: 'PRO-MAN-ADL-EC-2026'
  },

  /* ── Obtener siguiente número secuencial ─────────────────────── */
  getNextNum(tipo) {
    const key = 'docnum_' + tipo;
    const current = parseInt(Storage.read(key, '0')) || 0;
    const next = current + 1;
    Storage.write(key, String(next));
    return next;
  },

  /* ── Generar código de documento ─────────────────────────────── */
  generateCode(tipo) {
    const t = this.TIPOS[tipo] || this.TIPOS['general'];
    const num = this.getNextNum(tipo);
    const year = new Date().getFullYear();
    return `PRO-${t.codigo}-${year}-${String(num).padStart(4, '0')}`;
  },

  /* ── Generar documento completo ──────────────────────────────── */
  buildDocument(opts) {
    const {
      tipo = 'general',
      titulo,
      subtitulo = '',
      contenido,  // HTML
      metadata = {}
    } = opts;

    const tipoInfo = this.TIPOS[tipo] || this.TIPOS['general'];
    const codigo = metadata.codigo || this.generateCode(tipo);
    const fecha = new Date();
    const fechaStr = fecha.toLocaleDateString('es-EC', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const fechaISO = fecha.toISOString().slice(0, 10);
    const year = fecha.getFullYear();

    // Carpeta sugerida
    const carpeta = `Keif Organics/${tipoInfo.carpeta}/${year}/${codigo}/`;

    // Header con logo + datos
    const header = this._buildHeader(codigo, titulo, subtitulo, tipoInfo, fechaStr, fechaISO);

    // Footer con firmas
    const footer = this._buildFooter(codigo, tipoInfo, fechaStr);

    // Metadata table
    const metaTable = this._buildMetaTable(codigo, tipo, tipoInfo, titulo, subtitulo, fechaStr, fechaISO, carpeta, metadata);

    return {
      codigo,
      tipo: tipoInfo.label,
      carpeta,
      fecha: fechaStr,
      fechaISO,
      html: `${header}${metaTable}${contenido}${footer}`,
      header: header,
      footer: footer,
      metaTable: metaTable
    };
  },

  _buildHeader(codigo, titulo, subtitulo, tipoInfo, fechaStr, fechaISO) {
    return `
      <div class="doc-iso-header">
        <div class="doc-iso-logo">
          <img src="${this._logoCache || ''}" alt="Keif Organics" style="max-width:140px;max-height:60px;object-fit:contain"/>
        </div>
        <div class="doc-iso-info">
          <div class="doc-iso-empresa">${this.EMPRESA.nombre}</div>
          <div class="doc-iso-razon">${this.EMPRESA.razon}</div>
          <div class="doc-iso-norma">${this.EMPRESA.normaCalidad}</div>
        </div>
        <div class="doc-iso-meta">
          <table class="doc-iso-meta-table">
            <tr><td>Código:</td><td><strong>${codigo}</strong></td></tr>
            <tr><td>Tipo:</td><td>${tipoInfo.label}</td></tr>
            <tr><td>Versión:</td><td>1.0</td></tr>
            <tr><td>Fecha:</td><td>${fechaStr}</td></tr>
          </table>
        </div>
      </div>
      <div class="doc-iso-title-block">
        <h1 class="doc-iso-title">${Utils.escapeHtml(titulo)}</h1>
        ${subtitulo ? `<p class="doc-iso-subtitle">${Utils.escapeHtml(subtitulo)}</p>` : ''}
      </div>
    `;
  },

  _buildMetaTable(codigo, tipo, tipoInfo, titulo, subtitulo, fechaStr, fechaISO, carpeta, metadata) {
    const reviso = metadata.reviso || '—';
    const aprobo = metadata.aprobo || '—';
    return `
      <table class="doc-iso-metadata">
        <tr>
          <td class="doc-iso-meta-label">Código documento</td>
          <td class="doc-iso-meta-value"><strong>${codigo}</strong></td>
          <td class="doc-iso-meta-label">Tipo</td>
          <td class="doc-iso-meta-value">${tipoInfo.label}</td>
        </tr>
        <tr>
          <td class="doc-iso-meta-label">Fecha emisión</td>
          <td class="doc-iso-meta-value">${fechaStr}</td>
          <td class="doc-iso-meta-label">Vigencia</td>
          <td class="doc-iso-meta-value">2 años (${fechaISO} a ${fechaISO.slice(0,4)+2}-${fechaISO.slice(5,7)}-${fechaISO.slice(8,10)})</td>
        </tr>
        <tr>
          <td class="doc-iso-meta-label">Revisión</td>
          <td class="doc-iso-meta-value">00</td>
          <td class="doc-iso-meta-label">Página</td>
          <td class="doc-iso-meta-value">1 de 1</td>
        </tr>
        <tr>
          <td class="doc-iso-meta-label">Elaboró</td>
          <td class="doc-iso-meta-value">${this.EMPRESA.representante}</td>
          <td class="doc-iso-meta-label">Revisó</td>
          <td class="doc-iso-meta-value">${Utils.escapeHtml(reviso)}</td>
        </tr>
        <tr>
          <td class="doc-iso-meta-label">Aprobó</td>
          <td class="doc-iso-meta-value">${Utils.escapeHtml(aprobo)}</td>
          <td class="doc-iso-meta-label">Carpeta almacenamiento</td>
          <td class="doc-iso-meta-value">${carpeta}</td>
        </tr>
      </table>
      <div class="doc-iso-separator"></div>
    `;
  },

  _buildFooter(codigo, tipoInfo, fechaStr) {
    return `
      <div class="doc-iso-separator"></div>
      <div class="doc-iso-footer">
        <div class="doc-iso-footer-left">
          <strong>${codigo}</strong><br>
          ${this.EMPRESA.nombre} · ${this.EMPRESA.razon}<br>
          ${this.EMPRESA.direccion}<br>
          ${this.EMPRESA.ciudad}<br>
          Tel: ${this.EMPRESA.contacto} · RUC: ${this.EMPRESA.ruc}
        </div>
        <div class="doc-iso-footer-center">
          <div class="doc-iso-firma">
            <div class="doc-iso-firma-line"></div>
            <div class="doc-iso-firma-label">Elaboró</div>
          </div>
          <div class="doc-iso-firma">
            <div class="doc-iso-firma-line"></div>
            <div class="doc-iso-firma-label">Revisó</div>
          </div>
          <div class="doc-iso-firma">
            <div class="doc-iso-firma-line"></div>
            <div class="doc-iso-firma-label">Aprobó</div>
          </div>
        </div>
        <div class="doc-iso-footer-right">
          Documento controlado<br>
          Sistema de Gestión de Calidad<br>
          ${this.EMPRESA.normaCalidad}<br>
          <strong>Página <span class="page-num"></span> de <span class="page-total"></span></strong>
        </div>
      </div>
    `;
  },

  /* ── Logo como data URL (para que funcione en popup y guardado) ─ */
  _logoCache: null,
  async _logoDataUrl() {
    if (this._logoCache) return this._logoCache;
    try {
      const res = await fetch('assets/icons/logo-proalim-small.png');
      if (!res.ok) throw new Error('logo no encontrado');
      const blob = await res.blob();
      this._logoCache = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(blob);
      });
      return this._logoCache;
    } catch (e) {
      // Fallback: texto
      return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="140" height="50" viewBox="0 0 140 50"><rect width="140" height="50" fill="%23467375"/><text x="70" y="32" text-anchor="middle" font-family="Arial" font-size="18" font-weight="bold" fill="white">Keif Organics</text></svg>';
    }
  },

  /* ── CSS completo para documento ISO 9001 ────────────────────── */
  getCSS() {
    return `
      * { box-sizing: border-box; margin: 0; padding: 0; }
      @page {
        size: A4;
        margin: 1.8cm 1.5cm 2.2cm 1.5cm;
        @top-center {
          content: "Keif Organics · Sistema de Gestión de Calidad · ${this.EMPRESA.codigoSistema}";
          font-family: 'Inter', Arial, sans-serif;
          font-size: 7.5pt;
          color: #666;
        }
        @top-right {
          content: "${new Date().toLocaleDateString('es-EC')}";
          font-family: 'Inter', Arial, sans-serif;
          font-size: 7.5pt;
          color: #666;
        }
        @bottom-left {
          content: "${this.EMPRESA.nombre} · RUC ${this.EMPRESA.ruc}";
          font-family: 'Inter', Arial, sans-serif;
          font-size: 7.5pt;
          color: #666;
        }
        @bottom-right {
          content: "Página " counter(page) " de " counter(pages);
          font-family: 'Inter', Arial, sans-serif;
          font-size: 7.5pt;
          color: #666;
        }
      }
      body {
        font-family: 'Inter', Arial, sans-serif;
        color: #1A1A18;
        line-height: 1.65;
        font-size: 10.5pt;
      }
      /* Header ISO */
      .doc-iso-header {
        display: flex;
        align-items: center;
        gap: 16px;
        border-bottom: 2.5pt solid #467375;
        padding-bottom: 10pt;
        margin-bottom: 14pt;
      }
      .doc-iso-logo { flex: 0 0 auto; }
      .doc-iso-info { flex: 1; text-align: center; }
      .doc-iso-empresa { font-family: 'Lora', Georgia, serif; font-size: 14pt; font-weight: 700; color: #467375; }
      .doc-iso-razon { font-size: 9pt; color: #555; }
      .doc-iso-norma { font-size: 8pt; color: #888; margin-top: 2pt; }
      .doc-iso-meta { flex: 0 0 auto; }
      .doc-iso-meta-table { font-size: 8pt; border-collapse: collapse; }
      .doc-iso-meta-table td { padding: 1.5pt 4pt; border: 0.5pt solid #ccc; }
      .doc-iso-meta-table td:first-child { background: #f0ede6; color: #555; font-weight: 600; }

      /* Title block */
      .doc-iso-title-block { text-align: center; margin: 14pt 0; }
      .doc-iso-title {
        font-family: 'Lora', Georgia, serif;
        font-size: 16pt;
        color: #1A1A18;
        font-weight: 700;
        line-height: 1.3;
      }
      .doc-iso-subtitle { font-size: 10pt; color: #555; font-style: italic; margin-top: 4pt; }

      /* Metadata table */
      .doc-iso-metadata {
        width: 100%;
        border-collapse: collapse;
        font-size: 8.5pt;
        margin-bottom: 12pt;
      }
      .doc-iso-metadata td {
        border: 0.5pt solid #999;
        padding: 3pt 6pt;
        vertical-align: top;
      }
      .doc-iso-meta-label {
        background: #EEFBFC;
        color: #467375;
        font-weight: 600;
        width: 18%;
      }
      .doc-iso-meta-value { width: 32%; }

      /* Separator */
      .doc-iso-separator {
        border-top: 1pt solid #467375;
        margin: 14pt 0;
      }

      /* Footer ISO */
      .doc-iso-footer {
        display: flex;
        gap: 14pt;
        margin-top: 18pt;
        padding-top: 10pt;
        border-top: 2pt solid #467375;
        font-size: 7.5pt;
        color: #555;
      }
      .doc-iso-footer-left { flex: 1; line-height: 1.5; }
      .doc-iso-footer-center {
        flex: 1.2;
        display: flex;
        justify-content: space-around;
        gap: 10pt;
      }
      .doc-iso-firma { text-align: center; }
      .doc-iso-firma-line { width: 100%; border-top: 0.8pt solid #333; margin-top: 24pt; padding-top: 2pt; }
      .doc-iso-firma-label { font-size: 7pt; color: #555; text-transform: uppercase; letter-spacing: 0.05em; }
      .doc-iso-footer-right { flex: 1; text-align: right; line-height: 1.5; }

      /* Content styles */
      h1 { font-family: 'Lora', Georgia, serif; font-size: 15pt; color: #467375; border-bottom: 1pt solid #ccc; padding-bottom: 4pt; margin: 14pt 0 8pt 0; }
      h2 { font-family: 'Lora', Georgia, serif; font-size: 13pt; color: #467375; margin: 12pt 0 6pt 0; }
      h3 { font-size: 11.5pt; color: #1A1A18; margin: 10pt 0 4pt 0; }
      h4 { font-size: 10pt; color: #467375; text-transform: uppercase; letter-spacing: 0.04em; margin: 8pt 0 3pt 0; }
      p { margin: 0 0 7pt 0; font-size: 10.5pt; }
      ul, ol { margin: 0 0 7pt 1.4rem; }
      li { margin-bottom: 3pt; font-size: 10.5pt; }
      strong { font-weight: 700; }
      em { font-style: italic; color: #467375; }

      /* Tables */
      table:not(.doc-iso-meta-table):not(.doc-iso-metadata) {
        width: 100%;
        border-collapse: collapse;
        margin: 8pt 0;
        font-size: 9pt;
      }
      table:not(.doc-iso-meta-table):not(.doc-iso-metadata) th {
        background: #467375 !important;
        color: #fff !important;
        padding: 4pt 6pt;
        border: 0.7pt solid #467375;
        text-align: left;
        font-weight: 600;
        font-size: 8.5pt;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      table:not(.doc-iso-meta-table):not(.doc-iso-metadata) td {
        padding: 3pt 6pt;
        border: 0.5pt solid #999;
        vertical-align: top;
        font-size: 9pt;
      }
      table:not(.doc-iso-meta-table):not(.doc-iso-metadata) tr:nth-child(even) td {
        background: #f4f4f0;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      /* Callouts */
      .callout {
        border-left: 3pt solid #467375;
        background: #f8f8f8;
        padding: 6pt 10pt;
        margin: 6pt 0;
        font-size: 9.5pt;
      }
      .callout-title {
        font-weight: 700;
        text-transform: uppercase;
        font-size: 8.5pt;
        color: #467375;
        display: block;
        margin-bottom: 3pt;
      }
      .callout-pcc { border-left-color: #B07820; background: #F5EDD8; }
      .callout-pcc .callout-title { color: #B07820; }
      .callout-poes { border-left-color: #5B9C7A; background: #E6F2EC; }
      .callout-poes .callout-title { color: #3D7A5A; }
      .callout-alert { border-left-color: #dc3545; background: #F5E8E8; }
      .callout-alert .callout-title { color: #8C2020; }
      .callout-warn { border-left-color: #ffc107; background: #F5EDD0; }
      .callout-warn .callout-title { color: #7A5000; }
      .callout-ok { border-left-color: #5B9C7A; background: #E0EEE0; }
      .callout-ok .callout-title { color: #1A4A1A; }
      .callout-info { border-left-color: #467375; background: #EEFBFC; }
      .callout-info .callout-title { color: #467375; }

      /* Badges */
      .badge {
        display: inline-block;
        padding: 1pt 5pt;
        border: 0.7pt solid #555;
        font-size: 8pt;
        font-weight: 600;
        background: #fff;
        color: #333;
      }
      .badge-ok { border-color: #1A4A1A; color: #1A4A1A; background: #E0EEE0; }
      .badge-warn { border-color: #7A5000; color: #7A5000; background: #F5EDD0; }
      .badge-danger { border-color: #8C2020; color: #8C2020; background: #F5E8E8; }
      .badge-info { border-color: #467375; color: #467375; background: #EEFBFC; }

      /* Stat cards */
      .stat-card {
        border: 0.7pt solid #999;
        padding: 5pt 8pt;
        margin-bottom: 5pt;
        background: #fff;
      }
      .stat-label { font-size: 7.5pt; color: #666; text-transform: uppercase; }
      .stat-val { font-family: 'Lora', Georgia, serif; font-size: 13pt; color: #1A1A18; }
      .stat-sub { font-size: 8pt; color: #777; }

      /* Glosario */
      .glosario-entry { padding: 4pt 0; border-bottom: 0.5pt solid #999; margin-bottom: 4pt; }
      .glosario-term { font-weight: 700; font-size: 10pt; }
      .glosario-def { font-size: 9.5pt; color: #333; margin-top: 2pt; }

      /* Code */
      code { background: #f0ede6; padding: 1pt 4pt; font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; }
      pre { background: #f0ede6; border: 0.5pt solid #999; padding: 6pt; font-size: 8.5pt; overflow-x: auto; }
      pre code { background: none; padding: 0; }

      /* Blockquote */
      blockquote { border-left: 3pt solid #B07820; background: #F5EDD8; padding: 6pt 12pt; margin: 8pt 0; font-size: 9.5pt; }

      /* IA messages */
      .ia-query { background: #EEFBFC; border-left: 4pt solid #467375; padding: 8pt 12pt; margin: 8pt 0; font-size: 10pt; }
      .ia-query-label { font-weight: 700; color: #467375; font-size: 8pt; text-transform: uppercase; margin-bottom: 3pt; }
      .ia-response { background: #f8f6f1; border: 0.5pt solid #D8D4CA; padding: 12pt; margin: 8pt 0; font-size: 10pt; }
      .ia-response-label { font-weight: 700; color: #3D7A5A; font-size: 8pt; text-transform: uppercase; margin-bottom: 3pt; }

      /* SVG icons fix: evitar que se agranden */
      svg { max-width: 16px; max-height: 16px; display: inline-block; vertical-align: middle; }
      .ico { width: 14px; height: 14px; }

      /* Grid */
      .grid-2, .grid-3, .grid-4 { display: grid; gap: 8pt; margin: 8pt 0; }
      .grid-2 { grid-template-columns: 1fr 1fr; }
      .grid-3 { grid-template-columns: 1fr 1fr 1fr; }
      .grid-4 { grid-template-columns: 1fr 1fr 1fr 1fr; }
      .grid-auto { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8pt; }

      /* Card (para reportes) */
      .card {
        border: 0.5pt solid #D8D4CA;
        border-radius: 4pt;
        padding: 10pt 12pt;
        margin-bottom: 8pt;
        background: #fff;
      }
      .card-title {
        font-family: 'Lora', Georgia, serif;
        font-size: 11.5pt;
        color: #467375;
        font-weight: 600;
        margin-bottom: 5pt;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .card-title .ico { width: 14px; height: 14px; color: #467375; }
      .card p { font-size: 9.5pt; color: #555; margin-bottom: 5pt; }

      /* Sinérgico / incompatible */
      .sinergia-item, .incompat-item {
        border-left: 3pt solid #5B9C7A;
        background: #E6F2EC;
        padding: 6pt 10pt;
        margin-bottom: 5pt;
        font-size: 9pt;
      }
      .incompat-item { border-left-color: #dc3545; background: #F5E8E8; }

      /* Print breaks */
      h1, h2, h3, h4, .card, .stat-card, .callout, .glosario-entry, table, tr, .sinergia-item, .incompat-item {
        page-break-inside: avoid;
      }
      h1, h2, h3, h4 { page-break-after: avoid; }
    `;
  },

  /* ── Imprimir documento ISO 9001 ─────────────────────────────── */
  async print(opts) {
    const doc = await this._buildDoc(opts);
    this._printHTML(doc.html, doc.codigo);
    return doc;
  },

  async _buildDoc(opts) {
    // Si el logo no está cacheado, precargar
    if (!this._logoCache) {
      await this._logoDataUrl();
    }
    return this.buildDocument(opts);
  },

  _printHTML(html, codigo) {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      Utils.toast('Popup bloqueado. Permite popups para este sitio.', 'warn', 4000);
      return;
    }

    printWindow.document.write(`<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8">
<title>${Utils.escapeHtml(codigo || 'Documento Keif Organics')}</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${this.getCSS()}</style>
</head><body>
${html}
</body></html>`);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      setTimeout(() => printWindow.close(), 1500);
    }, 1500);
  },

  /* ── Guardar documento en disco (download HTML) ──────────────── */
  async save(opts) {
    const doc = await this._buildDoc(opts);
    const filename = `${doc.codigo}_${doc.fechaISO}.html`;
    const fullHTML = `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8">
<title>${Utils.escapeHtml(doc.codigo)} - ${Utils.escapeHtml(opts.titulo)}</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${this.getCSS()}</style>
</head><body>
${doc.html}
</body></html>`;
    Utils.download(filename, fullHTML, 'text/html');
    Utils.toast(`✓ Documento guardado: ${filename}`, 'ok', 4000);
    return doc;
  },

  /* ── Extraer contenido limpio del DOM (sin regex destructivos) ─ */
  _extractCleanContent(contentEl) {
    // Clonar el contenido
    const clone = contentEl.cloneNode(true);

    // Eliminar elementos no imprimibles del clon
    const toRemove = [
      '.page-header',       // header con título + botones
      '.page-actions',      // botones de acción
      '.secciones-nav',     // tabs de navegación
      'button',             // todos los botones
      'input',              // campos de formulario
      'select',             // dropdowns
      'textarea',           // áreas de texto
      '.spinner',           // spinners de carga
      '.ia-input-row',      // input del chat IA
      '.ia-config',         // configuración IA
      '#newFermentModule',  // selectores de módulos
      '.sidebar-backdrop',  // backdrop móvil
      '#toast',             // notificaciones
      'script',             // scripts
      'canvas'              // canvas de gráficos (no se imprimen)
    ];

    toRemove.forEach(selector => {
      clone.querySelectorAll(selector).forEach(el => el.remove());
    });

    // Eliminar atributos onclick, onchange, oninput
    clone.querySelectorAll('[onclick], [onchange], [oninput]').forEach(el => {
      el.removeAttribute('onclick');
      el.removeAttribute('onchange');
      el.removeAttribute('oninput');
    });

    // Eliminar style="cursor:pointer" que ensucia
    clone.querySelectorAll('[style*="cursor:pointer"]').forEach(el => {
      el.style.cursor = '';
    });

    // Eliminar SVGs con clase "ico" (iconos decorativos)
    clone.querySelectorAll('svg.ico').forEach(el => el.remove());

    // Eliminar divs vacíos
    clone.querySelectorAll('div:empty').forEach(el => el.remove());

    return clone.innerHTML;
  },

  /* ── Detectar tipo de documento desde el hash de la URL ──────── */
  _detectTipo() {
    // Leer directamente del hash para máxima fiabilidad
    const hash = window.location.hash || '#/dashboard';
    const route = hash.replace(/^#\//, '').split('?')[0] || 'dashboard';

    const tipoMap = {
      'cap': 'capitulo',
      'aditivo': 'ficha-aditivo',
      'casos': 'caso-practico',
      'reportes': 'reporte',
      'regulacion': 'regulacion',
      'ia': 'consulta-ia',
      'formulador': 'formulacion',
      'calc': 'calculadora',
      'analisis': 'analisis',
      'busqueda': 'general',
      'aditivos': 'general',
      'productos': 'general',
      'sinergias': 'general',
      'glosario': 'general',
      'dashboard': 'general'
    };
    return tipoMap[route] || 'general';
  },

  /* ── Imprimir contenido actual (auto-detectar tipo) ──────────── */
  async printCurrent() {
    const content = document.getElementById('content');
    if (!content) return;

    const titleEl = content.querySelector('.page-title');
    const title = titleEl ? titleEl.textContent : 'Documento Keif Organics';
    const eyebrow = content.querySelector('.page-eyebrow')?.textContent || '';
    const tipo = this._detectTipo();

    const contentHtml = this._extractCleanContent(content);

    if (!contentHtml.trim()) {
      Utils.toast('No hay contenido para imprimir', 'warn', 2500);
      return;
    }

    return this.print({
      tipo,
      titulo: title,
      subtitulo: eyebrow,
      contenido: contentHtml
    });
  },

  /* ── Guardar contenido actual ────────────────────────────────── */
  async saveCurrent() {
    const content = document.getElementById('content');
    if (!content) return;

    const titleEl = content.querySelector('.page-title');
    const title = titleEl ? titleEl.textContent : 'Documento Keif Organics';
    const eyebrow = content.querySelector('.page-eyebrow')?.textContent || '';
    const tipo = this._detectTipo();

    const contentHtml = this._extractCleanContent(content);

    if (!contentHtml.trim()) {
      Utils.toast('No hay contenido para guardar', 'warn', 2500);
      return;
    }

    return this.save({
      tipo,
      titulo: title,
      subtitulo: eyebrow,
      contenido: contentHtml
    });
  }
};
