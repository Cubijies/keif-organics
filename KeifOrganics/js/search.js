/* ==========================================================================
   Keif Organics · search.js — Motor de búsqueda fuzzy
   ========================================================================== */

const SearchEngine = {
  _index: [],
  _built: false,

  /* ── Construir índice a partir de DB ─────────────────────────── */
  buildIndex() {
    this._index = [];

    // Aditivos
    DB.aditivos.forEach(a => {
      this._index.push({
        type: 'aditivo',
        source: 'Base de datos · Aditivos',
        title: a.nombre || 'Sin nombre',
        snippet: [
          a.nombre_quimico,
          a.funcion_principal,
          a.codigo_e || a.e_europa,
          a.cas
        ].filter(Boolean).join(' · '),
        meta: a,
        route: 'aditivo',
        params: { id: a.id },
        keywords: [
          a.nombre, a.nombre_quimico, a.sinonimos, a.nombre_ingles,
          a.e_europa, a.sin_codex, a.cas,
          a.funcion_principal, a.funciones_secundarias,
          a.aplicaciones_ids
        ].filter(Boolean).join(' ').toLowerCase()
      });
    });

    // Productos
    DB.productos.forEach(p => {
      this._index.push({
        type: 'producto',
        source: 'Productos lácteos',
        title: p.nombre,
        snippet: [p.tipo, p.categoria, p.vida_util_dias + ' días vida útil'].filter(Boolean).join(' · '),
        meta: p,
        route: 'producto',
        params: { id: p.id },
        keywords: [p.nombre, p.tipo, p.categoria].filter(Boolean).join(' ').toLowerCase()
      });
    });

    // Proveedores
    DB.proveedores.forEach(p => {
      this._index.push({
        type: 'proveedor',
        source: 'Proveedores · ' + (p.pais || ''),
        title: p.nombre,
        snippet: [p.ciudad, p.pais, (p.aditivos_ofrece || []).length + ' aditivos'].filter(Boolean).join(' · '),
        meta: p,
        route: 'proveedor',
        params: { id: p.id },
        keywords: [p.nombre, p.pais, p.ciudad, p.contacto_nombre].filter(Boolean).join(' ').toLowerCase()
      });
    });

    // Regulaciones
    DB.regulaciones.forEach(r => {
      this._index.push({
        type: 'regulacion',
        source: 'Regulación · ' + (r.pais || ''),
        title: r.norma_codigo + ' — ' + r.norma_nombre,
        snippet: [r.organismo, r.pais, r.tipo].filter(Boolean).join(' · '),
        meta: r,
        route: 'regulacion',
        params: { id: r.id },
        keywords: [r.norma_codigo, r.norma_nombre, r.organismo, r.pais, r.tipo].filter(Boolean).join(' ').toLowerCase()
      });
    });

    // Métodos analíticos
    DB.metodos.forEach(m => {
      this._index.push({
        type: 'metodo',
        source: 'Métodos analíticos',
        title: m.nombre,
        snippet: [m.tipo, m.principio, m.matriz].filter(Boolean).join(' · '),
        meta: m,
        route: 'metodo',
        params: { id: m.id },
        keywords: [m.nombre, m.tipo, m.principio, m.matriz, m.referencia_aoac, m.referencia_iso, m.referencia_inen].filter(Boolean).join(' ').toLowerCase()
      });
    });

    // Caps
    DB.capsMeta.forEach(c => {
      this._index.push({
        type: 'cap',
        source: `Manual · Vol ${c.vol}`,
        title: `Cap ${c.num}: ${c.title}`,
        snippet: c.loaded ? 'Capítulo disponible' : 'Capítulo pendiente de cargar',
        meta: c,
        route: 'cap',
        params: { num: c.num },
        keywords: `${c.num} ${c.title} ${c.vol}`.toLowerCase()
      });
    });

    this._built = true;
    console.log('[Search] Índice construido:', this._index.length, 'entradas');
  },

  /* ── Buscar ──────────────────────────────────────────────────── */
  search(query, opts = {}) {
    if (!this._built) this.buildIndex();
    if (!query || query.trim().length < 1) return [];

    const q = query.toLowerCase().trim();
    const limit = opts.limit || 50;
    const filterType = opts.type || null;

    // Match exacto en E-number: prioridad máxima
    if (/^e\d{3,4}$/i.test(q)) {
      const e = q.toUpperCase();
      const exact = this._index.filter(item =>
        item.type === 'aditivo' &&
        (item.meta.e_europa === e || item.meta.sin_codex === e.replace('E', ''))
      ).map(item => ({ ...item, score: 1000 }));
      if (exact.length) return exact.slice(0, limit);
    }

    // Búsqueda fuzzy
    const results = [];
    for (const item of this._index) {
      if (filterType && item.type !== filterType) continue;

      let score = 0;
      const title = (item.title || '').toLowerCase();
      const kw = item.keywords || '';

      if (title === q) score = 1000;
      else if (title.startsWith(q)) score = 800 - title.length;
      else if (title.includes(q)) score = 600 - title.indexOf(q);
      else if (kw.includes(q)) score = 300 - kw.indexOf(q);
      else {
        // Fuzzy: caracteres en orden
        let qi = 0;
        for (let i = 0; i < kw.length && qi < q.length; i++) {
          if (kw[i] === q[qi]) qi++;
        }
        if (qi === q.length) score = 100 - (kw.length - q.length);
      }

      if (score > 0) results.push({ ...item, score });
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit);
  },

  /* ── Sugerencias (autocompletado) ────────────────────────────── */
  suggestions(prefix, limit = 8) {
    if (!prefix || prefix.length < 1) return [];
    if (!this._built) this.buildIndex();
    const p = prefix.toLowerCase();
    const sugg = new Set();
    for (const item of this._index) {
      if ((item.title || '').toLowerCase().includes(p)) {
        sugg.add(item.title);
        if (sugg.size >= limit) break;
      }
    }
    return Array.from(sugg);
  }
};
