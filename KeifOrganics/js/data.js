/* ==========================================================================
   Keif Organics · data.js — Carga y exposición de los datos JSON
   ========================================================================== */

const DB = {
  aditivos: [],
  productos: [],
  proveedores: [],
  regulaciones: [],
  interacciones: [],
  metodos: [],
  procesos: [],
  calculosTipo: [],
  precios: [],
  casosPracticos: [],
  dosificacion: [],
  capsMeta: [],

  _loaded: false,
  _loading: null,

  /* ── Cargar todos los JSONs en paralelo ──────────────────────── */
  async init() {
    if (this._loaded) return Promise.resolve();
    if (this._loading) return this._loading;

    this._loading = (async () => {
      const files = [
        ['aditivos', 'data/aditivos.json'],
        ['productos', 'data/productos.json'],
        ['proveedores', 'data/proveedores.json'],
        ['regulaciones', 'data/regulaciones.json'],
        ['interacciones', 'data/interacciones.json'],
        ['metodos', 'data/metodos_analiticos.json'],
        ['procesos', 'data/procesos.json'],
        ['calculosTipo', 'data/calculos_tipo.json'],
        ['precios', 'data/precios_mercado.json'],
        ['casosPracticos', 'data/casos_practicos.json'],
        ['dosificacion', 'data/dosificacion.json'],
        ['capsMeta', 'data/caps_meta.json']
      ];

      const results = await Promise.all(
        files.map(async ([key, path]) => {
          try {
            const res = await fetch(path);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            this[key] = data;
            console.log(`[DB] ${key}: ${Array.isArray(data) ? data.length : Object.keys(data).length} registros`);
            return { key, ok: true };
          } catch (e) {
            console.warn(`[DB] Error cargando ${key}:`, e);
            return { key, ok: false, error: e.message };
          }
        })
      );

      // Indexar aditivos por id, e_number y nombre
      this._idxById = {};
      this._idxByE = {};
      this._idxByNombre = {};
      this.aditivos.forEach(a => {
        if (a.id) this._idxById[a.id] = a;
        if (a.e_europa) this._idxByE[a.e_europa] = a;
        if (a.nombre) this._idxByNombre[a.nombre.toLowerCase().trim()] = a;
      });

      // Indexar interacciones por par de aditivos
      this._idxInteractions = {};
      this.interacciones.forEach(int => {
        const k1 = `${int.aditivo_1_id || int.aditivo_1?.id}-${int.aditivo_2_id || int.aditivo_2?.id}`;
        const k2 = `${int.aditivo_2_id || int.aditivo_2?.id}-${int.aditivo_1_id || int.aditivo_1?.id}`;
        this._idxInteractions[k1] = int;
        this._idxInteractions[k2] = int;
      });

      this._loaded = true;
      const ok = results.filter(r => r.ok).length;
      const total = results.length;
      console.log(`[DB] Carga completa: ${ok}/${total} archivos OK`);
      if (ok < total) {
        const failed = results.filter(r => !r.ok).map(r => r.key);
        console.warn(`[DB] Fallidos: ${failed.join(', ')}`);
      }
    })();

    return this._loading;
  },

  /* ── API Aditivos ────────────────────────────────────────────── */
  getAditivos() { return this.aditivos; },

  getAditivoById(id) { return this._idxById[id]; },

  getAditivoByENumber(e) {
    if (!e) return null;
    e = e.toUpperCase().trim();
    return this._idxByE[e];
  },

  getAditivoByNombre(nombre) {
    if (!nombre) return null;
    return this._idxByNombre[nombre.toLowerCase().trim()];
  },

  getCategorias() {
    const cats = {};
    this.aditivos.forEach(a => {
      const c = a.funcion_principal || 'Otros';
      if (!cats[c]) cats[c] = [];
      cats[c].push(a);
    });
    return cats;
  },

  getAditivosByCategoria(cat) {
    return this.aditivos.filter(a => a.funcion_principal === cat);
  },

  /* ── API Productos ───────────────────────────────────────────── */
  getProductos() { return this.productos; },
  getProductoById(id) { return this.productos.find(p => p.id === id); },

  /* ── API Proveedores ─────────────────────────────────────────── */
  getProveedores() { return this.proveedores; },
  getProveedorById(id) { return this.proveedores.find(p => p.id === id); },

  /* ── API Regulaciones ────────────────────────────────────────── */
  getRegulaciones() { return this.regulaciones; },
  getRegulacionById(id) { return this.regulaciones.find(r => r.id === id); },
  getRegulacionesByPais(pais) {
    return this.regulaciones.filter(r =>
      (r.pais || '').toLowerCase().includes(pais.toLowerCase())
    );
  },

  /* ── API Interacciones ───────────────────────────────────────── */
  getInteracciones() { return this.interacciones; },

  getInteraccion(id1, id2) {
    const k = `${id1}-${id2}`;
    return this._idxInteractions[k];
  },

  getInteraccionesByAditivo(id) {
    return this.interacciones.filter(int =>
      (int.aditivo_1_id || int.aditivo_1?.id) === id ||
      (int.aditivo_2_id || int.aditivo_2?.id) === id
    );
  },

  /* ── API Métodos analíticos ──────────────────────────────────── */
  getMetodos() { return this.metodos; },
  getMetodoByAditivo(aditivoId) {
    return this.metodos.filter(m => m.aditivo_id === aditivoId);
  },

  /* ── API Procesos ────────────────────────────────────────────── */
  getProcesos() { return this.procesos; },
  getProcesoById(id) { return this.procesos.find(p => p.id === id); },

  /* ── API Cálculos tipo ───────────────────────────────────────── */
  getCalculosTipo() { return this.calculosTipo; },

  /* ── API Precios ─────────────────────────────────────────────── */
  getPrecios() { return this.precios; },
  getPrecioByAditivo(nombre) {
    return this.precios.find(p =>
      (p.aditivo || '').toLowerCase().includes((nombre || '').toLowerCase())
    );
  },

  /* ── API Casos prácticos ─────────────────────────────────────── */
  getCasosPracticos() { return this.casosPracticos; },
  getCasoPractico(idx) { return this.casosPracticos[idx]; },

  /* ── API Dosificación ────────────────────────────────────────── */
  getDosificacion() { return this.dosificacion; },
  getDosificacionByProducto(producto) {
    return this.dosificacion.filter(d =>
      (d.producto || '').toLowerCase().includes(producto.toLowerCase())
    );
  },

  /* ── API Caps ────────────────────────────────────────────────── */
  getCapsMeta() { return this.capsMeta; },
  getCapsByVolumen(vol) {
    return this.capsMeta.filter(c => c.vol.startsWith(vol));
  },

  /* ── Cargar capítulo markdown ────────────────────────────────── */
  async getCapMarkdown(num) {
    const padded = String(num).padStart(2, '0');
    try {
      const res = await fetch(`content/caps/cap-${padded}.md`);
      if (!res.ok) {
        // Capítulo no cargado todavía
        const meta = this.capsMeta.find(c => c.num === num);
        return {
          error: 'not_loaded',
          title: meta ? meta.title : `Capítulo ${num}`,
          message: 'Este capítulo aún no se ha cargado en la app. Disponible en el Libro Maestro completo.'
        };
      }
      const text = await res.text();
      return { markdown: text };
    } catch (e) {
      return { error: 'fetch_error', message: e.message };
    }
  },

  /* ── Estadísticas para dashboard ─────────────────────────────── */
  getStats() {
    const cats = this.getCategorias();
    return {
      totalAditivos: this.aditivos.length,
      totalProductos: this.productos.length,
      totalProveedores: this.proveedores.length,
      totalRegulaciones: this.regulaciones.length,
      totalInteracciones: this.interacciones.length,
      totalMetodos: this.metodos.length,
      totalProcesos: this.procesos.length,
      totalCasos: this.casosPracticos.length,
      totalPrecios: this.precios.length,
      totalDosificacion: this.dosificacion.length,
      totalCaps: 37,
      totalCalculadoras: 25,
      totalHerramientas: 8,
      totalReportes: 8,
      categorias: Object.keys(cats).map(k => ({ nombre: k, count: cats[k].length })),
      arcsaAutorizados: this.aditivos.filter(a =>
        (a.arcsa_autorizado || '').toUpperCase().startsWith('SI')
      ).length
    };
  },

  isReady() { return this._loaded; }
};
