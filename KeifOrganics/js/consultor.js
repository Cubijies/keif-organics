/* ==========================================================================
   Keif Organics v2.3 · Consultor Inteligente de Aditivos
   Sistema experto que responde preguntas naturales del usuario
   ========================================================================== */

const Consultor = {
  data: {
    aditivos: null,
    sinergias: null,
    troubleshooting: null,
    optimizaciones: null,
    procesos: null,
    productos: null,
    gmc15: null
  },

  _cache: {},
  async _fetch(path, def) {
    if (this._cache[path]) return this._cache[path];
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      this._cache[path] = data;
      return data;
    } catch (e) {
      console.warn('[Consultor] No se pudo cargar', path, e);
      return def;
    }
  },

  async cargar() {
    if (!this.data.aditivos) this.data.aditivos = DB.getAditivos() || [];
    if (!this.data.sinergias) this.data.sinergias = await this._fetch('data/sinergias_explicadas.json', []);
    if (!this.data.troubleshooting) this.data.troubleshooting = await this._fetch('data/troubleshooting.json', {});
    if (!this.data.optimizaciones) this.data.optimizaciones = await this._fetch('data/optimizaciones.json', []);
    if (!this.data.procesos) this.data.procesos = await this._fetch('data/procesos_lacteos.json', {});
    if (!this.data.productos) this.data.productos = await this._fetch('data/productos_lacteos_matriz.json', {});
    if (!this.data.gmc15) this.data.gmc15 = await this._fetch('data/gmc_15_23_lacteos.json', {});
  },

  /* ── Analizar pregunta ─────────────────────────────────────── */
  analizarPregunta(query) {
    const q = (query || '').toLowerCase();
    const intencion = {
      mejorar: /mejorar|aumentar|incrementar|subir|más|mas/i.test(query),
      reducir: /reducir|bajar|disminuir|menos|quitar/i.test(query),
      sustituir: /sustituir|reemplazar|alternativa|cambiar/i.test(query),
      validar: /puedo|permite|autorizado|validar|cumple|permitido/i.test(query),
      problema: /problema|falla|falló|fallo|liquido|líquido|separacion|separación|amargo|cristal/i.test(query),
      info: true
    };

    let producto = null;
    if (/yogur|yogurt/i.test(q)) producto = 'yogur';
    else if (/queso.*fresco|fresco/i.test(q)) producto = 'queso_fresco';
    else if (/queso.*fundido|fundido|procesado/i.test(q)) producto = 'queso_fundido';
    else if (/manjar|arequipe|dulce.*leche/i.test(q)) producto = 'manjar_leche';
    else if (/leche.*pasteurizada|pasteurizada/i.test(q)) producto = 'leche_pasteurizada';

    let propiedad = null;
    if (/consistencia|textura|viscosidad|espeso|liquido|líquido/i.test(q)) propiedad = 'textura';
    else if (/palatabilidad|sabor|gusto|mouthfeel/i.test(q)) propiedad = 'sabor';
    else if (/color|amarillo|rojo|blanco/i.test(q)) propiedad = 'color';
    else if (/vida.*util|vida útil|conservacion|conservación/i.test(q)) propiedad = 'conservacion';
    else if (/sinergis|sinergia|combinacion|combinación|mezcla/i.test(q)) propiedad = 'sinergia';

    return { intencion, producto, propiedad, raw: query };
  },

  /* ── Buscar en troubleshooting ─────────────────────────────── */
  buscarTroubleshooting(analisis) {
    if (!analisis.producto || !analisis.propiedad) return null;
    const t = this.data.troubleshooting || {};
    if (analisis.producto === 'yogur' && analisis.propiedad === 'textura' && t.yogur_liquido) return { key: 'yogur_liquido', ...t.yogur_liquido };
    if (analisis.producto === 'yogur' && t.sinéresis_alta_yogur) return { key: 'sinéresis_alta_yogur', ...t.sinéresis_alta_yogur };
    if (analisis.producto === 'queso_fundido' && t.queso_fundido_aceita) return { key: 'queso_fundido_aceita', ...t.queso_fundido_aceita };
    if (analisis.producto === 'manjar_leche' && t.manjar_cristalizacion) return { key: 'manjar_cristalizacion', ...t.manjar_cristalizacion };
    if (analisis.producto === 'queso_fresco' && t.queso_amargo) return { key: 'queso_amargo', ...t.queso_amargo };
    return null;
  },

  /* ── Buscar optimizaciones ──────────────────────────────────── */
  buscarOptimizaciones(analisis) {
    const opts = this.data.optimizaciones || [];
    return opts.filter(o => {
      if (!analisis.producto) return o.aplica_a && o.aplica_a.includes('todos');
      const prod = analisis.producto;
      if (prod === 'yogur' && o.aplica_a && o.aplica_a.includes('yogur')) return true;
      if (prod === 'queso_fresco' && o.aplica_a && o.aplica_a.includes('queso_fresco')) return true;
      if (prod === 'queso_fundido' && o.aplica_a && o.aplica_a.includes('queso_fundido')) return true;
      if (prod === 'manjar_leche' && o.aplica_a && o.aplica_a.some(a => a.includes('manjar'))) return true;
      return o.aplica_a && o.aplica_a.includes('todos');
    });
  },

  /* ── Buscar sinergias ───────────────────────────────────────── */
  buscarSinergias(analisis) {
    if (!this.data.sinergias) return [];
    return this.data.sinergias.filter(s => {
      if (!analisis.producto) return s.intensidad > 0.7;
      const prod = analisis.producto.toLowerCase().split('_')[0];
      return s.aplicaciones && s.aplicaciones.some(a => a.toLowerCase().includes(prod));
    });
  },

  /* ── Buscar aditivos relevantes ─────────────────────────────── */
  buscarAditivos(analisis) {
    if (!analisis.propiedad) return [];
    const map = {
      textura: ['Espesante', 'Gelificante', 'Estabilizante', 'Sales de fundio'],
      sabor: ['Edulcorante', 'Potenciador', 'Acidulante'],
      color: ['Colorante'],
      conservacion: ['Conservante', 'Antioxidante']
    };
    const cats = map[analisis.propiedad] || [];
    return (this.data.aditivos || []).filter(a => cats.includes(a.categoria)).slice(0, 10);
  },

  /* ── Formatear respuesta ────────────────────────────────────── */
  formatearRespuesta({ analisis, troubleshooting, optimizaciones, sinergias, aditivos }) {
    const lines = [];
    lines.push('═══════════════════════════════════════════════════════════════');
    lines.push('CONSULTOR Keif Organics v2.3 · Análisis de consulta');
    lines.push('═══════════════════════════════════════════════════════════════');
    lines.push('');
    lines.push(`Pregunta: "${analisis.raw}"`);
    lines.push(`Producto detectado: ${analisis.producto || 'No específico'}`);
    lines.push(`Propiedad objetivo: ${analisis.propiedad || 'No específica'}`);
    lines.push('');

    if (troubleshooting) {
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('DIAGNÓSTICO');
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('');
      lines.push(`Síntomas: ${troubleshooting.sintomas.join(', ')}`);
      lines.push('');
      lines.push('Causas probables (en orden de probabilidad):');
      lines.push('');
      (troubleshooting.causas_posibles || []).forEach((c, i) => {
        lines.push(`${i+1}. ${(c.probabilidad*100).toFixed(0)}% — ${c.causa.toUpperCase()}`);
        lines.push(`   Diagnóstico: ${c.diagnostico}`);
        lines.push(`   Solución: ${c.solucion}`);
        lines.push(`   Tiempo: ${c.tiempo_dias} día(s)`);
        lines.push('');
      });
    }

    if (sinergias && sinergias.length > 0) {
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('SINERGIAS Y ANTAGONISMOS RELEVANTES');
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('');
      sinergias.slice(0, 5).forEach(s => {
        const tipo = s.tipo === 'SINERGIA' ? '✓ SINERGIA' : '⚠ ANTAGONISMO';
        lines.push(`${tipo}: ${s.aditivoA} + ${s.aditivoB} (intensidad: ${s.intensidad})`);
        if (s.ratioOptimo && s.ratioOptimo !== 'N/A') lines.push(`   Ratio óptimo: ${s.ratioOptimo}`);
        lines.push(`   ${s.explicacion}`);
        if (s.aplicaciones && s.aplicaciones.length) lines.push(`   Aplicaciones: ${s.aplicaciones.join(', ')}`);
        if (s.fuente) lines.push(`   Fuente: ${s.fuente}`);
        lines.push('');
      });
    }

    if (optimizaciones && optimizaciones.length > 0) {
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('REGLAS DE ORO (aplicables)');
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('');
      optimizaciones.slice(0, 5).forEach(o => {
        lines.push(`◆ ${o.titulo}`);
        lines.push(`  ${o.texto}`);
        if (o.dosis_optima) lines.push(`  Dosis óptima: ${o.dosis_optima}`);
        if (o.fuente) lines.push(`  Fuente: ${o.fuente}`);
        lines.push('');
      });
    }

    if (aditivos && aditivos.length > 0) {
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('ADITIVOS RECOMENDADOS');
      lines.push('═══════════════════════════════════════════════════════════════');
      lines.push('');
      aditivos.slice(0, 8).forEach(a => {
        const mad = a.madurezRegulatoria ? ` [${a.madurezRegulatoria.codigo}]` : '';
        lines.push(`• ${a.nombre} (INS ${a.ins || a.eNumber})${mad}`);
        if (a.dosisTipica) lines.push(`  Dosis típica: ${a.dosisTipica}`);
        if (a.funcion && a.funcion.length) lines.push(`  Función: ${a.funcion.slice(0,3).join(', ')}`);
      });
      lines.push('');
    }

    if (analisis.producto && this.data.procesos) {
      const procKey = analisis.producto === 'yogur' ? 'yogur_fresa' : analisis.producto;
      const proc = this.data.procesos[procKey];
      if (proc) {
        lines.push('═══════════════════════════════════════════════════════════════');
        lines.push('PROCESO DE FABRICACIÓN (parámetros clave)');
        lines.push('═══════════════════════════════════════════════════════════════');
        lines.push('');
        (proc.etapas || []).forEach(e => {
          lines.push(`Etapa ${e.n}: ${e.nombre}`);
          Object.keys(e).forEach(k => {
            if (k !== 'n' && k !== 'nombre') {
              lines.push(`  ${k}: ${e[k]}`);
            }
          });
        });
        lines.push('');
      }
    }

    lines.push('═══════════════════════════════════════════════════════════════');
    lines.push('PRÓXIMOS PASOS SUGERIDOS');
    lines.push('═══════════════════════════════════════════════════════════════');
    lines.push('');
    lines.push('1. Revisar el diagnóstico y priorizar la causa más probable');
    lines.push('2. Verificar la hipótesis antes de hacer cambios mayores');
    lines.push('3. Documentar cambios en el Formulador IA');
    lines.push('4. Programar ensayo de banco (lote 5-10 L) si cambio formulación');
    lines.push('5. Si cambios de proceso, validar en producción pequeña escala');
    lines.push('');
    lines.push('Para análisis más profundo, usar el Simulador o el Validador Regulatorio.');

    return lines.join('\n');
  },

  /* ── Responder ──────────────────────────────────────────────── */
  async responder(query) {
    await this.cargar();
    const analisis = this.analizarPregunta(query);
    const troubleshooting = this.buscarTroubleshooting(analisis);
    const optimizaciones = this.buscarOptimizaciones(analisis);
    const sinergias = this.buscarSinergias(analisis);
    const aditivos = this.buscarAditivos(analisis);
    return this.formatearRespuesta({ analisis, troubleshooting, optimizaciones, sinergias, aditivos });
  }
};

/* ── Página: Consultor Inteligente ─────────────────────────────── */
const PagesConsultor = {
  async render(content) {
    content.innerHTML = `
      <div class="page-header">
        <h1>🤖 Consultor Inteligente de Aditivos</h1>
        <p>Sistema experto de causas-efectos con diagnóstico, sinergias y validación multi-mercado</p>
      </div>

      <div class="card">
        <div class="card-title">Haz tu pregunta (lenguaje natural)</div>
        <textarea id="consultorInput" class="form-input" rows="3" style="font-size:1rem;padding:12px"
          placeholder="Ej: ¿Cómo mejorar la consistencia de mi yogur de fresa?"></textarea>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
          <button class="btn btn-outline btn-sm" onclick="PagesConsultor.preguntar('¿Cómo mejorar la consistencia de mi yogur de fresa?')">Mejorar consistencia yogur</button>
          <button class="btn btn-outline btn-sm" onclick="PagesConsultor.preguntar('¿Por qué mi queso fundido aceita?')">Queso fundido aceita</button>
          <button class="btn btn-outline btn-sm" onclick="PagesConsultor.preguntar('¿Cómo evitar cristalización en manjar de leche?')">Cristalización manjar</button>
          <button class="btn btn-outline btn-sm" onclick="PagesConsultor.preguntar('¿Puedo agregar más goma guar al yogur?')">Agregar más goma guar</button>
          <button class="btn btn-outline btn-sm" onclick="PagesConsultor.preguntar('¿Cómo sustituir Stevia por Sucralosa?')">Sustituir Stevia</button>
          <button class="btn btn-outline btn-sm" onclick="PagesConsultor.preguntar('¿Qué pasa si bajo la temperatura de fermentación a 40°C?')">Bajar T fermentación</button>
        </div>
        <div style="margin-top:14px">
          <button class="btn btn-primary" style="background:var(--proalim);border-color:var(--proalim)" onclick="PagesConsultor.preguntar(document.getElementById('consultorInput').value)">
            🔍 Consultar al experto
          </button>
        </div>
      </div>

      <div id="consultorResponse"></div>
    `;
  },

  async preguntar(query) {
    if (!query || query.trim().length < 5) {
      Utils.toast('Escribe una pregunta más detallada', 'warning');
      return;
    }
    document.getElementById('consultorInput').value = query;
    const resDiv = document.getElementById('consultorResponse');
    resDiv.innerHTML = '<div class="card"><p>🤖 Analizando consulta...</p></div>';

    try {
      const respuesta = await Consultor.responder(query);
      resDiv.innerHTML = `
        <div class="card">
          <div class="card-title">📋 Respuesta del Consultor</div>
          <pre style="white-space:pre-wrap;font-family:'JetBrains Mono','Courier New',monospace;font-size:0.85rem;line-height:1.6;background:var(--bg-soft);padding:16px;border-radius:6px;overflow-x:auto">${Utils.escapeHtml(respuesta)}</pre>
        </div>
      `;
    } catch (e) {
      resDiv.innerHTML = `<div class="card"><p>Error: ${Utils.escapeHtml(e.message)}</p></div>`;
    }
  }
};
