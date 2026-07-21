/* ==========================================================================
   Keif Organics · storage.js — Capa de persistencia LocalStorage
   ========================================================================== */

const Storage = {
  PREFIX: 'proalim_',

  /* ── Bajo nivel ──────────────────────────────────────────────── */
  _key(k) { return this.PREFIX + k; },

  read(k, def = null) {
    try {
      const v = localStorage.getItem(this._key(k));
      return v === null ? def : JSON.parse(v);
    } catch (e) {
      console.warn('Storage.read error:', k, e);
      return def;
    }
  },

  write(k, v) {
    try {
      localStorage.setItem(this._key(k), JSON.stringify(v));
      return true;
    } catch (e) {
      console.warn('Storage.write error:', k, e);
      return false;
    }
  },

  remove(k) {
    localStorage.removeItem(this._key(k));
  },

  /* ── Historial de cálculos ───────────────────────────────────── */
  addCalcHistory(calcId, entry) {
    const hist = this.read('calc_history_' + calcId, []);
    entry.ts = Date.now();
    entry.id = Utils.uid('h');
    hist.unshift(entry);
    if (hist.length > 50) hist.length = 50;
    this.write('calc_history_' + calcId, hist);
  },

  getCalcHistory(calcId) {
    return this.read('calc_history_' + calcId, []);
  },

  clearCalcHistory(calcId) {
    this.remove('calc_history_' + calcId);
  },

  /* ── Favoritos ───────────────────────────────────────────────── */
  toggleFavorite(type, id) {
    const favs = this.read('favorites_' + type, []);
    const idx = favs.indexOf(id);
    if (idx >= 0) {
      favs.splice(idx, 1);
      this.write('favorites_' + type, favs);
      return false;
    }
    favs.push(id);
    this.write('favorites_' + type, favs);
    return true;
  },

  getFavorites(type) {
    return this.read('favorites_' + type, []);
  },

  isFavorite(type, id) {
    return this.getFavorites(type).includes(id);
  },

  /* ── Historial de navegación ─────────────────────────────────── */
  pushNavHistory(route) {
    const hist = this.read('nav_history', []);
    if (hist[0] === route) return;
    hist.unshift(route);
    if (hist.length > 30) hist.length = 30;
    this.write('nav_history', hist);
  },

  getNavHistory() {
    return this.read('nav_history', []);
  },

  /* ── Historial de búsqueda ───────────────────────────────────── */
  pushSearchTerm(term) {
    if (!term || term.length < 2) return;
    const hist = this.read('search_history', []);
    const idx = hist.indexOf(term);
    if (idx >= 0) hist.splice(idx, 1);
    hist.unshift(term);
    if (hist.length > 20) hist.length = 20;
    this.write('search_history', hist);
  },

  getSearchHistory() {
    return this.read('search_history', []);
  },

  /* ── Configuración IA ────────────────────────────────────────── */
  getIAConfig() {
    return this.read('ia_config', {
      provider: 'zai',
      zai_key: '',
      zai_model: 'glm-4.6',
      openai_key: '',
      openai_endpoint: '',
      openai_model: 'gpt-4o-mini'
    });
  },

  setIAConfig(cfg) {
    this.write('ia_config', cfg);
  },

  /* ── Bitácora ────────────────────────────────────────────────── */
  addLogEntry(entry) {
    const log = this.read('bitacora', []);
    entry.ts = Date.now();
    entry.id = Utils.uid('b');
    log.unshift(entry);
    if (log.length > 500) log.length = 500;
    this.write('bitacora', log);
  },

  getLog() {
    return this.read('bitacora', []);
  },

  /* ── No conformidades ────────────────────────────────────────── */
  addNonConformity(nc) {
    const list = this.read('nc', []);
    nc.ts = Date.now();
    nc.id = Utils.uid('nc');
    nc.status = nc.status || 'abierta';
    list.unshift(nc);
    this.write('nc', list);
  },

  getNonConformities() {
    return this.read('nc', []);
  },

  updateNonConformity(id, data) {
    const list = this.read('nc', []);
    const idx = list.findIndex(x => x.id === id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...data };
      this.write('nc', list);
      return true;
    }
    return false;
  },

  /* ── Formulaciones guardadas ─────────────────────────────────── */
  saveFormulation(form) {
    const list = this.read('formulations', []);
    form.ts = Date.now();
    form.id = Utils.uid('f');
    list.unshift(form);
    if (list.length > 100) list.length = 100;
    this.write('formulations', list);
    return form.id;
  },

  getFormulations() {
    return this.read('formulations', []);
  },

  deleteFormulation(id) {
    const list = this.read('formulations', []);
    const filtered = list.filter(f => f.id !== id);
    this.write('formulations', filtered);
  },

  /* ── Settings ────────────────────────────────────────────────── */
  getSettings() {
    return this.read('settings', {
      theme: 'light',
      density: 'normal',
      lastPage: 'dashboard'
    });
  },

  setSettings(s) {
    this.write('settings', s);
  },

  /* ── Backup completo ─────────────────────────────────────────── */
  exportAll() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith(this.PREFIX)) {
        data[k] = localStorage.getItem(k);
      }
    }
    return data;
  },

  importAll(data) {
    for (const k in data) {
      if (k.startsWith(this.PREFIX)) {
        localStorage.setItem(k, data[k]);
      }
    }
  },

  clearAll() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith(this.PREFIX)) keys.push(k);
    }
    keys.forEach(k => localStorage.removeItem(k));
  }
};
