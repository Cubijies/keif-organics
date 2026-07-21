/* ==========================================================================
   Keif Organics · utils.js — Helpers compartidos
   ========================================================================== */

const Utils = {
  /* ── Formato ─────────────────────────────────────────────────── */
  formatNumber(n, dec = 2) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    return Number(n).toLocaleString('es-EC', {
      minimumFractionDigits: 0,
      maximumFractionDigits: dec
    });
  },

  formatUSD(n, dec = 2) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    return '$' + Number(n).toLocaleString('es-EC', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  },

  formatUSDkg(n) {
    return this.formatUSD(n, 2) + '/kg';
  },

  formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('es-EC', { day: '2-digit', month: 'short', year: 'numeric' });
  },

  /* ── Escape HTML ─────────────────────────────────────────────── */
  escapeHtml(s) {
    if (s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  /* ── Debounce ────────────────────────────────────────────────── */
  debounce(fn, wait = 300) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  },

  /* ── Validación ──────────────────────────────────────────────── */
  isNumber(v) {
    return v !== '' && v !== null && v !== undefined && !isNaN(Number(v));
  },

  clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  },

  /* ── Búsqueda fuzzy ( scoring simple ) ───────────────────────── */
  fuzzyMatch(query, text) {
    if (!query || !text) return 0;
    query = query.toLowerCase().trim();
    text = String(text).toLowerCase();
    if (!query) return 0;
    if (text.includes(query)) return 100 - (text.indexOf(query) * 2);
    let score = 0;
    let qi = 0;
    for (let i = 0; i < text.length && qi < query.length; i++) {
      if (text[i] === query[qi]) {
        score += 5;
        qi++;
      }
    }
    return qi === query.length ? score : 0;
  },

  /* ── Highlight término en texto ──────────────────────────────── */
  highlight(text, term) {
    if (!term || !text) return this.escapeHtml(text);
    const escaped = this.escapeHtml(text);
    const re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return escaped.replace(re, '<mark>$1</mark>');
  },

  /* ── Random ID ───────────────────────────────────────────────── */
  uid(prefix = 'id') {
    return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  },

  /* ── Toast ───────────────────────────────────────────────────── */
  toast(msg, type = 'info', ms = 3500) {
    const t = document.getElementById('toast');
    if (!t) { console.log('[toast:' + type + ']', msg); return; }
    t.className = '';
    t.classList.add('show', type);
    t.textContent = msg;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.remove('show'), ms);
  },

  /* ── Copy to clipboard ───────────────────────────────────────── */
  async copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      this.toast('Copiado al portapapeles', 'ok', 2000);
    } catch (e) {
      console.error('Error copiando:', e);
      this.toast('No se pudo copiar', 'danger', 2000);
    }
  },

  /* ── Descargar archivo ───────────────────────────────────────── */
  download(filename, content, mime = 'text/plain') {
    const blob = new Blob([content], { type: mime + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  /* ── Exportar CSV ────────────────────────────────────────────── */
  exportCSV(filename, rows) {
    const csv = rows.map(r =>
      r.map(c => {
        c = String(c == null ? '' : c);
        if (c.includes(',') || c.includes('"') || c.includes('\n')) {
          return '"' + c.replace(/"/g, '""') + '"';
        }
        return c;
      }).join(',')
    ).join('\n');
    this.download(filename, '\ufeff' + csv, 'text/csv');
  },

  /* ── Estado vacío ────────────────────────────────────────────── */
  emptyState(msg, icon = '∅') {
    return `<div class="placeholder-modulo"><div style="font-size:2rem;margin-bottom:0.5rem">${icon}</div>${this.escapeHtml(msg)}</div>`;
  },

  /* ── Imprimir documento específico (no la pantalla) ──────────── */
  printDocument(title, contentHtml) {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      this._printInline(title, contentHtml);
      return;
    }

    // CSS completo INLINE (no depende de archivos externos)
    const css = `
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        font-family: 'Inter', Arial, sans-serif;
        color: #1A1A18;
        line-height: 1.65;
        padding: 2cm;
        max-width: 900px;
        margin: 0 auto;
        font-size: 11pt;
      }
      h1 { font-family: 'Lora', Georgia, serif; font-size: 18pt; color: #467375; border-bottom: 2px solid #467375; padding-bottom: 6px; margin: 0 0 12pt 0; }
      h2 { font-family: 'Lora', Georgia, serif; font-size: 14pt; color: #467375; margin: 18pt 0 6pt 0; }
      h3 { font-size: 12pt; color: #1A1A18; margin: 12pt 0 4pt 0; }
      h4 { font-size: 10.5pt; color: #467375; text-transform: uppercase; letter-spacing: 0.04em; margin: 10pt 0 3pt 0; }
      p { margin: 0 0 8pt 0; font-size: 10.5pt; }
      ul, ol { margin: 0 0 8pt 1.5rem; }
      li { margin-bottom: 3pt; font-size: 10.5pt; }
      strong { font-weight: 700; }
      em { font-style: italic; color: #467375; }
      table { width: 100%; border-collapse: collapse; margin: 8pt 0; font-size: 9.5pt; }
      th { background: #467375; color: #fff; padding: 5pt 7pt; border: 1px solid #000; text-align: left; font-weight: 600; }
      td { padding: 4pt 7pt; border: 1px solid #555; vertical-align: top; }
      tr:nth-child(even) td { background: #f4f4f0; }
      .callout { border-left: 3px solid #467375; background: #f8f8f8; padding: 6pt 10pt; margin: 6pt 0; font-size: 10pt; }
      .callout-title { font-weight: 700; text-transform: uppercase; font-size: 9pt; color: #467375; display: block; margin-bottom: 3pt; }
      .badge { display: inline-block; padding: 1pt 5pt; border: 1px solid #000; font-size: 8.5pt; font-weight: 600; }
      .stat-card { border: 1px solid #555; padding: 6pt 10pt; margin-bottom: 6pt; }
      .stat-label { font-size: 8.5pt; color: #555; text-transform: uppercase; }
      .stat-val { font-family: 'Lora', Georgia, serif; font-size: 14pt; }
      .glosario-entry { padding: 4pt 0; border-bottom: 0.5px solid #999; margin-bottom: 4pt; }
      .glosario-term { font-weight: 700; font-size: 10.5pt; }
      .glosario-def { font-size: 10pt; color: #333; margin-top: 2pt; }
      .doc-header { text-align: center; border-bottom: 2px solid #467375; padding-bottom: 8pt; margin-bottom: 12pt; }
      .doc-footer { margin-top: 18pt; padding-top: 8pt; border-top: 1px solid #999; text-align: center; font-size: 8pt; color: #555; }
      code { background: #f4f4f0; padding: 1pt 4pt; font-family: 'JetBrains Mono', monospace; font-size: 9pt; }
      pre { background: #f4f4f0; border: 1px solid #999; padding: 6pt; overflow-x: auto; font-size: 9pt; }
      pre code { background: none; padding: 0; }
      blockquote { border-left: 3px solid #B07820; background: #F5EDD8; padding: 6pt 12pt; margin: 8pt 0; font-size: 10pt; }
      hr { border: none; border-top: 1px solid #999; margin: 12pt 0; }
      .ia-query { background: #EEFBFC; border-left: 4px solid #467375; padding: 10pt 14pt; margin: 10pt 0; font-size: 10.5pt; }
      .ia-query-label { font-weight: 700; color: #467375; font-size: 9pt; text-transform: uppercase; margin-bottom: 4pt; }
      .ia-response { background: #F8F6F1; border: 1px solid #D8D4CA; padding: 14pt; margin: 10pt 0; font-size: 10.5pt; }
      .ia-response-label { font-weight: 700; color: #5B9C7A; font-size: 9pt; text-transform: uppercase; margin-bottom: 4pt; }
      .ia-response h1, .ia-response h2, .ia-response h3 { margin-top: 8pt; }
      @page { size: A4; margin: 2cm 2cm 2.5cm 2cm; }
    `;

    printWindow.document.write(`<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8">
<title>${this.escapeHtml(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${css}</style>
</head><body>
<div class="doc-header">
  <div style="font-size:8pt;letter-spacing:0.1em;color:#467375;font-weight:600;text-transform:uppercase">Keif Organics · Manual Técnico de Aditivos Lácteos · v1.3 · 2026</div>
  <h1 style="border:none;margin-top:6pt">${this.escapeHtml(title)}</h1>
  <div style="font-size:9pt;color:#555">Generado: ${new Date().toLocaleString('es-EC')}</div>
</div>
${contentHtml}
<div class="doc-footer">
  Keif Organics S.A. · Procesadora de Alimentos · Ecuador<br>
  Documento técnico interno · Manual de Aditivos Alimentarios en Productos Lácteos v1.3
</div>
</body></html>`);
    printWindow.document.close();
    // Esperar a que cargue fuentes e imprimir
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      setTimeout(() => printWindow.close(), 1000);
    }, 1200);
  },

  /* ── Print inline (alternativa si popup bloqueado) ──────────── */
  _printInline(title, contentHtml) {
    const existing = document.getElementById('_print-area');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.id = '_print-area';
    div.className = 'printable';
    div.innerHTML = `<h1>${this.escapeHtml(title)}</h1>${contentHtml}`;
    document.body.appendChild(div);
    window.print();
    setTimeout(() => div.remove(), 1000);
  },

  /* ── Stat card helper ────────────────────────────────────────── */
  statCard(label, val, sub = '', variant = '') {
    return `<div class="stat-card ${variant}">
      <div class="stat-label">${this.escapeHtml(label)}</div>
      <div class="stat-val ${variant}">${val}</div>
      ${sub ? `<div class="stat-sub">${this.escapeHtml(sub)}</div>` : ''}
    </div>`;
  },

  /* ── Badge helper ────────────────────────────────────────────── */
  badge(text, type = 'pending') {
    return `<span class="badge badge-${type}">${this.escapeHtml(text)}</span>`;
  },

  /* ── E-number helper ─────────────────────────────────────────── */
  eBadge(e) {
    if (!e || e === 'N/A') return '';
    return `<span class="e-badge">${this.escapeHtml(e)}</span>`;
  },

  codeTag(text, type = '') {
    return `<span class="code-tag ${type}">${this.escapeHtml(text)}</span>`;
  },

  /* ── Conectividad ────────────────────────────────────────────── */
  isOnline() {
    return navigator.onLine;
  },

  /* ── Tamaño humano de archivo ────────────────────────────────── */
  humanSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
};
