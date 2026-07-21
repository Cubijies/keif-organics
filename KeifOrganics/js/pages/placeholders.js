/* Placeholders simples para páginas F3+ */
const PagesAnalisis = {
  render(c) { CalcAnalisis.render(c); }
};
const PagesReportes = {
  render(c, params) { PagesReportesModule.render(c, params); }
};
const PagesCasos = {
  render(c, params) { PagesCasosModule.render(c, params); }
};
const PagesRegulacion = {
  async render(c) {
    const regs = DB.regulaciones || [];
    const paises = {};
    regs.forEach(r => {
      const p = r.pais || 'Otros';
      if (!paises[p]) paises[p] = [];
      paises[p].push(r);
    });

    // Cargar dosis detalladas INEN
    let dosisDetalladas = {};
    try {
      const res = await fetch('data/dosis_inen_detalladas.json');
      if (res.ok) dosisDetalladas = await res.json();
    } catch (e) { console.warn('No se cargaron dosis detalladas'); }

    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Marco regulatorio · ${regs.length} regulaciones · ${Object.keys(paises).length} países</div>
        <h1 class="page-title">Marco regulatorio</h1>
        <p class="page-desc">Regulaciones de aditivos lácteos por país: Ecuador ARCSA/INEN, Codex GSFA, UE 1333/2008, FDA 21 CFR, MERCOSUR, México COFEPRIS, Colombia INVIMA, Perú DIGESA, Chile, Brasil ANVISA. Incluye dosis máximas específicas por norma INEN.</p>
      </div>

      <!-- Sección 1: Dosis máximas detalladas por norma INEN -->
      ${Object.keys(dosisDetalladas).length ? `
        <div class="card" style="background:var(--proalim-pale);border-color:var(--proalim-pale-2);margin-bottom:1.5rem">
          <div class="card-title" style="color:var(--proalim)">
            <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 1h7l3 3v11H3z"/><path d="M10 1v3h3"/><path d="M5 8h6M5 11h4"/></svg>
            Dosis máximas específicas por norma INEN Ecuador
          </div>
          <p class="text-sm">Dosis máximas en mg/kg para cada aditivo según norma INEN específica. Datos extraídos de la Matriz 55 profesional.</p>
          <div id="dosis-tabs" class="secciones-nav" style="margin-top:1rem">
            ${Object.keys(dosisDetalladas).map((k, i) => `<button class="sec-btn ${i === 0 ? 'active' : ''}" onclick="PagesRegulacion.showDosisTab(${i},this)">${Utils.escapeHtml(k)} (${dosisDetalladas[k].total_aditivos})</button>`).join('')}
          </div>
          <div id="dosis-content" style="margin-top:1rem"></div>
        </div>
      ` : ''}

      <!-- Sección 2: Regulaciones por país -->
      <h2 style="font-family:var(--font-display);color:var(--proalim);margin:1.5rem 0 0.75rem;font-size:1.2rem">Regulaciones por país</h2>
      ${Object.keys(paises).sort().map(pais => `
        <div class="card">
          <div class="card-title">${Utils.escapeHtml(pais)} (${paises[pais].length})</div>
          <div class="tbl-wrap">
            <table>
              <thead><tr><th>Norma</th><th>Nombre</th><th>Organismo</th><th>Tipo</th><th>Dosis máximas</th></tr></thead>
              <tbody>
                ${paises[pais].map(r => `<tr>
                  <td class="mono">${Utils.escapeHtml(r.norma_codigo || '—')}</td>
                  <td>${Utils.escapeHtml(r.norma_nombre || '—')}</td>
                  <td>${Utils.escapeHtml(r.organismo || '—')}</td>
                  <td>${Utils.escapeHtml(r.tipo || '—')}</td>
                  <td class="text-xs">${Utils.escapeHtml(r.dosis_maximas || '—')}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `).join('')}
    `;

    // Guardar referencia para tabs
    this._dosisDetalladas = dosisDetalladas;
    this._dosisKeys = Object.keys(dosisDetalladas);
    if (this._dosisKeys.length) this.showDosisTab(0, document.querySelector('#dosis-tabs .sec-btn'));
  },

  showDosisTab(idx, btn) {
    document.querySelectorAll('#dosis-tabs .sec-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const target = document.getElementById('dosis-content');
    if (!target) return;
    const key = this._dosisKeys[idx];
    const data = this._dosisDetalladas[key];
    if (!data) return;
    target.innerHTML = `
      <div class="callout callout-info" style="margin-bottom:1rem">
        <span class="callout-title">${Utils.escapeHtml(data.norma_codigo)} · ${Utils.escapeHtml(data.norma_nombre)}</span>
        ${data.total_aditivos} aditivos con dosis máxima regulada en esta norma.
      </div>
      <div class="tbl-wrap">
        <table>
          <thead><tr><th>Código E</th><th>Aditivo</th><th>Función</th><th>Dosis máxima (mg/kg)</th>${data.tabla_dosis[0] && data.tabla_dosis[0].etiqueta ? '<th>Etiqueta EC</th>' : ''}</tr></thead>
          <tbody>
            ${data.tabla_dosis.map(d => `<tr>
              <td>${d.e ? Utils.codeTag(d.e, 'e-num') : '—'}</td>
              <td><strong>${Utils.escapeHtml(d.nombre)}</strong></td>
              <td class="text-xs">${Utils.escapeHtml(d.funcion || '—')}</td>
              <td class="mono"><strong>${Utils.escapeHtml(String(d.dosis))}</strong></td>
              ${d.etiqueta ? `<td class="text-xs">${Utils.escapeHtml(d.etiqueta)}</td>` : ''}
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
};
const PagesGlosario = {
  render(c) {
    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Glosario técnico · 350 términos · ES/EN</div>
        <h1 class="page-title">Glosario</h1>
        <p class="page-desc">350 términos técnicos con traducción inglés-español, definición precisa, contexto de uso y términos relacionados.</p>
      </div>
      <div class="card" style="background:var(--proalim-pale);border-color:var(--proalim-pale-2)">
        <div class="card-title" style="color:var(--proalim)">Glosario completo en Capítulo 35</div>
        <p>Los 350 términos del glosario están cargados en el Capítulo 35 del Manual Técnico.</p>
        <button class="btn btn-primary" onclick="App.navigate('cap',{num:35})">Abrir Cap 35 — Glosario</button>
      </div>
    `;
  }
};
