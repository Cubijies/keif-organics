/* ==========================================================================
   Keif Organics · pages/cap.js — Lector de capítulos
   ========================================================================== */

const PagesCap = {
  async render(container, params) {
    const num = parseInt(params.num);
    if (!num || num < 1 || num > 37) {
      container.innerHTML = `<div class="card"><div class="card-title">Capítulo no válido</div><p>Debe ser un número entre 1 y 37.</p></div>`;
      return;
    }

    const meta = DB.capsMeta.find(c => c.num === num) || { num, title: 'Capítulo ' + num, vol: '?' };

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Volumen ${Utils.escapeHtml(meta.vol)} · Capítulo ${num} de 37</div>
        <h1 class="page-title">${Utils.escapeHtml(meta.title)}</h1>
        <p class="page-desc">Cargando contenido del capítulo…</p>
      </div>
      <div id="cap-content"><div class="card" style="text-align:center"><div class="spinner" style="margin:1rem auto"></div><p>Cargando…</p></div></div>
    `;

    // Cargar markdown
    const result = await DB.getCapMarkdown(num);

    const contentDiv = document.getElementById('cap-content');
    const descP = container.querySelector('.page-desc');

    if (result.error) {
      contentDiv.innerHTML = `
        <div class="card">
          <div class="card-title">Capítulo pendiente de cargar</div>
          <p>${Utils.escapeHtml(result.message || 'Este capítulo no está disponible en la versión MVP.')}</p>
          <div class="callout callout-info">
            <span class="callout-title">Disponibilidad</span>
            Esta versión MVP (F0-F2) incluye 5 capítulos demo: 1, 6, 8, 11 y 35. Los 32 capítulos restantes se cargarán en la fase F3.
          </div>
          <p style="margin-top:1rem">
            <button class="btn btn-primary" onclick="App.navigate('dashboard')">Volver al dashboard</button>
            <button class="btn btn-ghost" onclick="App.navigate('cap',{num:1})">Ver Cap 1 demo</button>
            <button class="btn btn-ghost" onclick="App.navigate('cap',{num:6})">Ver Cap 6 demo</button>
            <button class="btn btn-ghost" onclick="App.navigate('cap',{num:8})">Ver Cap 8 demo</button>
            <button class="btn btn-ghost" onclick="App.navigate('cap',{num:11})">Ver Cap 11 demo</button>
            <button class="btn btn-ghost" onclick="App.navigate('cap',{num:35})">Ver Cap 35 (Glosario) demo</button>
          </p>
        </div>
      `;
      if (descP) descP.textContent = 'Capítulo no disponible en MVP';
      return;
    }

    // Renderizar markdown
    if (descP) {
      const wordCount = (result.markdown.split(/\s+/).length).toLocaleString('es-EC');
      descP.textContent = `${wordCount} palabras · Volumen ${meta.vol}`;
    }
    Markdown.renderInto(contentDiv, result.markdown, {
      onXref: (ref) => Utils.toast('Referencia: ' + ref, 'info', 2500),
      onElink: (e) => {
        const ad = DB.getAditivoByENumber(e);
        if (ad) App.navigate('aditivo', { id: ad.id });
        else Utils.toast(e + ' no encontrado en BD', 'warn', 2000);
      }
    });

    // Navegación entre caps
    const navDiv = document.createElement('div');
    navDiv.className = 'card';
    navDiv.style.marginTop = '2rem';
    navDiv.style.display = 'flex';
    navDiv.style.justifyContent = 'space-between';
    navDiv.innerHTML = `
      <div>${num > 1 ? `<button class="btn btn-ghost" onclick="App.navigate('cap',{num:${num - 1}})">← Cap ${num - 1}</button>` : ''}</div>
      <div>${num < 37 ? `<button class="btn btn-ghost" onclick="App.navigate('cap',{num:${num + 1}})">Cap ${num + 1} →</button>` : ''}</div>
    `;
    contentDiv.appendChild(navDiv);
  }
};
