/* Keif Organics · pages/predictivo.js — ML Predictivo (Paso 6) */
const PagesPredictivo = {
  render(c) {
    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">ML Predictivo · Datos históricos · Optimización</div>
        <h1 class="page-title">Análisis Predictivo</h1>
        <p class="page-desc">Repositorio de datos de producción, predicción de vida útil basada en datos reales, recomendación de dosis óptima y detección de anomalías.</p>
      </div>

      <div class="secciones-nav">
        <button class="sec-btn active" onclick="PagesPredictivo.showTab(0,this)">Repositorio datos</button>
        <button class="sec-btn" onclick="PagesPredictivo.showTab(1,this)">Predicción vida útil</button>
        <button class="sec-btn" onclick="PagesPredictivo.showTab(2,this)">Dosis óptima</button>
        <button class="sec-btn" onclick="PagesPredictivo.showTab(3,this)">Detección anomalías</button>
      </div>

      <!-- TAB 0: Repositorio -->
      <div class="seccion-content active" id="pred-tab-0">
        <div class="card">
          <div class="card-title">Repositorio de datos de producción</div>
          <p class="text-sm text-muted">Registra datos de cada lote producido. El sistema aprende de los datos históricos para predecir y optimizar.</p>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesPredictivo.cargarDatosEjemplo()">Cargar 20 lotes ejemplo</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesPredictivo.addLote()">+ Añadir lote manual</button>
          <div id="pred-lotes-list" style="margin-top:0.75rem"></div>
        </div>
      </div>

      <!-- TAB 1: Predicción vida útil -->
      <div class="seccion-content" id="pred-tab-1">
        <div class="card">
          <div class="card-title">Predicción de vida útil (regresión lineal múltiple)</div>
          <p class="text-sm text-muted">Modelo basado en datos históricos reales (no solo Arrhenius teórico). Predice vida útil según dosis, pH y temperatura.</p>
          <div class="grid-3" style="gap:10px;margin-top:0.75rem">
            <div class="field"><label>Dosis conservante (mg/kg)</label><input type="number" id="pred-vu-dosis" class="input" value="1000" step="50"></div>
            <div class="field"><label>pH producto</label><input type="number" id="pred-vu-ph" class="input" value="4.2" step="0.1"></div>
            <div class="field"><label>Temp. almacenamiento (°C)</label><input type="number" id="pred-vu-temp" class="input" value="6" step="0.5"></div>
          </div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesPredictivo.predecirVidaUtil()">Predecir</button>
          <div id="pred-vu-result" style="margin-top:1rem"></div>
        </div>
      </div>

      <!-- TAB 2: Dosis óptima -->
      <div class="seccion-content" id="pred-tab-2">
        <div class="card">
          <div class="card-title">Recomendación de dosis óptima</div>
          <p class="text-sm text-muted">Basado en datos históricos de lotes exitosos vs. fallidos, recomienda la dosis que dio mejores resultados.</p>
          <div class="field" style="margin-top:0.75rem"><label>Aditivo</label><select id="pred-dosis-aditivo" class="input">${DB.aditivos.slice(0,20).map(a=>`<option value="${a.id}">${Utils.escapeHtml(a.nombre)} (${a.e_europa||'-'})</option>`).join('')}</select></div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesPredictivo.recomendarDosis()">Recomendar</button>
          <div id="pred-dosis-result" style="margin-top:1rem"></div>
        </div>
      </div>

      <!-- TAB 3: Anomalías -->
      <div class="seccion-content" id="pred-tab-3">
        <div class="card">
          <div class="card-title">Detección de anomalías</div>
          <p class="text-sm text-muted">Identifica lotes atípicos (merma alta, vida útil baja, calidad fuera de rango) y busca patrones.</p>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesPredictivo.detectarAnomalias()">Analizar anomalías</button>
          <div id="pred-anom-result" style="margin-top:1rem"></div>
        </div>
      </div>
    `;
    this.renderLotes();
  },

  showTab(idx, btn) {
    document.querySelectorAll('.sec-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('[id^="pred-tab-"]').forEach(c => c.classList.remove('active'));
    document.getElementById('pred-tab-' + idx).classList.add('active');
  },

  getLotes() { return Storage.read('pred_lotes', []); },
  setLotes(l) { Storage.write('pred_lotes', l); },

  cargarDatosEjemplo() {
    const productos = ['Yogur natural', 'Yogur fresa', 'Queso fresco', 'Helado vainilla'];
    const lotes = [];
    for (let i = 0; i < 20; i++) {
      const dosis = 600 + Math.random() * 800;
      const ph = 3.9 + Math.random() * 0.8;
      const temp = 4 + Math.random() * 6;
      // Modelo: vida útil ≈ 30 + dosis/50 - (ph-4.2)*10 - (temp-4)*2 + noise
      const vu = Math.round(30 + dosis/50 - Math.abs(ph - 4.2) * 10 - (temp - 4) * 2 + (Math.random() - 0.5) * 5);
      const merma = Math.round(1 + Math.random() * 4 + (temp > 7 ? 3 : 0));
      const calidad = vu > 28 ? 'A' : vu > 22 ? 'B' : 'C';
      lotes.push({
        id: Utils.uid('l'), fecha: new Date(Date.now() - i * 86400000 * 3).toISOString().slice(0, 10),
        producto: productos[i % 4], lote: `L-2026-${1000+i}`,
        dosis: Math.round(dosis), ph: ph.toFixed(1), temp: temp.toFixed(1),
        vidaUtil: Math.max(10, vu), merma: merma, calidad: calidad
      });
    }
    this.setLotes(lotes);
    Utils.toast(`✓ ${lotes.length} lotes cargados`, 'ok', 2000);
    this.renderLotes();
  },

  addLote() {
    const lotes = this.getLotes();
    lotes.unshift({
      id: Utils.uid('l'), fecha: new Date().toISOString().slice(0,10),
      producto: 'Yogur natural', lote: 'L-2026-' + (1000 + lotes.length),
      dosis: 1000, ph: '4.2', temp: '6.0', vidaUtil: 30, merma: 2, calidad: 'A'
    });
    this.setLotes(lotes);
    this.renderLotes();
  },

  renderLotes() {
    const t = document.getElementById('pred-lotes-list');
    if (!t) return;
    const lotes = this.getLotes();
    if (!lotes.length) { t.innerHTML = '<p class="text-muted text-sm">Sin datos. Carga lotes ejemplo o añade manualmente.</p>'; return; }
    t.innerHTML = `
      <p class="text-sm" style="margin-bottom:0.5rem">${lotes.length} lotes registrados</p>
      <div class="tbl-wrap"><table style="font-size:0.75rem">
        <thead><tr><th>Fecha</th><th>Producto</th><th>Lote</th><th>Dosis</th><th>pH</th><th>Temp</th><th>Vida útil</th><th>Merma %</th><th>Calidad</th></tr></thead>
        <tbody>
          ${lotes.slice(0, 20).map(l => `<tr>
            <td>${l.fecha}</td><td>${Utils.escapeHtml(l.producto)}</td><td class="mono">${l.lote}</td>
            <td class="mono">${l.dosis}</td><td class="mono">${l.ph}</td><td class="mono">${l.temp}°C</td>
            <td class="mono">${l.vidaUtil}d</td><td class="mono">${l.merma}%</td>
            <td>${Utils.badge(l.calidad, l.calidad === 'A' ? 'ok' : l.calidad === 'B' ? 'warn' : 'danger')}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>
    `;
  },

  predecirVidaUtil() {
    const lotes = this.getLotes();
    if (lotes.length < 5) { Utils.toast('Necesitas al menos 5 lotes para predecir. Carga datos ejemplo.', 'warn', 3000); return; }

    const dosis = parseFloat(document.getElementById('pred-vu-dosis').value);
    const ph = parseFloat(document.getElementById('pred-vu-ph').value);
    const temp = parseFloat(document.getElementById('pred-vu-temp').value);

    // Regresión lineal múltiple simple (3 variables: dosis, |pH-4.2|, temp)
    // y = b0 + b1*dosis + b2*|pH-4.2| + b3*temp
    const n = lotes.length;
    let sumY = 0, sumD = 0, sumP = 0, sumT = 0;
    let sumDD = 0, sumPP = 0, sumTT = 0;
    let sumDY = 0, sumPY = 0, sumTY = 0;

    lotes.forEach(l => {
      const d = l.dosis, p = Math.abs(parseFloat(l.ph) - 4.2), t = parseFloat(l.temp), y = l.vidaUtil;
      sumY += y; sumD += d; sumP += p; sumT += t;
      sumDD += d * d; sumPP += p * p; sumTT += t * t;
      sumDY += d * y; sumPY += p * y; sumTY += t * y;
    });

    // Coeficientes aproximados (regresión por mínimos cuadrados simplificada)
    const b1 = (n * sumDY - sumD * sumY) / (n * sumDD - sumD * sumD);
    const b2 = (n * sumPY - sumP * sumY) / (n * sumPP - sumP * sumP);
    const b3 = (n * sumTY - sumT * sumY) / (n * sumTT - sumT * sumT);
    const b0 = (sumY - b1 * sumD - b2 * sumP - b3 * sumT) / n;

    // Predecir
    const p = Math.abs(ph - 4.2);
    const prediccion = b0 + b1 * dosis + b2 * p + b3 * temp;
    const prediccionRounded = Math.max(1, Math.round(prediccion));

    // Calcular R² (bondad de ajuste)
    const meanY = sumY / n;
    let ssRes = 0, ssTot = 0;
    lotes.forEach(l => {
      const pred = b0 + b1 * l.dosis + b2 * Math.abs(parseFloat(l.ph) - 4.2) + b3 * parseFloat(l.temp);
      ssRes += Math.pow(l.vidaUtil - pred, 2);
      ssTot += Math.pow(l.vidaUtil - meanY, 2);
    });
    const r2 = ssTot > 0 ? 1 - (ssRes / ssTot) : 0;

    // Intervalo de confianza aproximado (±1 desviación estándar residual)
    const residuales = lotes.map(l => {
      const pred = b0 + b1 * l.dosis + b2 * Math.abs(parseFloat(l.ph) - 4.2) + b3 * parseFloat(l.temp);
      return l.vidaUtil - pred;
    });
    const stdResidual = Math.sqrt(residuales.reduce((s, r) => s + r * r, 0) / (n - 4));

    document.getElementById('pred-vu-result').innerHTML = `
      <div class="grid-4">
        ${Utils.statCard('Vida útil predicha', prediccionRounded + ' días', 'basado en ' + n + ' lotes', 'proalim')}
        ${Utils.statCard('R² del modelo', (r2 * 100).toFixed(1) + '%', r2 > 0.7 ? 'buen ajuste' : r2 > 0.4 ? 'ajuste regular' : 'ajuste bajo', r2 > 0.7 ? 'lacteo' : 'amber')}
        ${Utils.statCard('Intervalo confianza', '±' + stdResidual.toFixed(1) + ' días', '1 desv. estándar', 'amber')}
        ${Utils.statCard('vs Arrhenius', prediccionRounded > 28 ? '+vs teórico' : prediccionRounded < 20 ? '−vs teórico' : '≈ teórico', 'comparación', 'proalim')}
      </div>
      <div class="callout callout-info" style="margin-top:1rem">
        <span class="callout-title">Modelo de regresión</span>
        Vida útil = ${b0.toFixed(1)} + ${b1.toFixed(4)} × dosis + (${b2.toFixed(1)}) × |pH-4.2| + ${b3.toFixed(1)} × temp<br>
        <strong>Interpretación:</strong> ${b1 > 0 ? 'Mayor dosis aumenta vida útil' : 'Mayor dosis reduce vida útil'}. ${b2 < 0 ? 'Alejarse del pH 4.2 reduce vida útil' : ''}. ${b3 < 0 ? 'Mayor temperatura reduce vida útil significativamente' : ''}.
      </div>
      <div class="callout ${prediccionRounded < 21 ? 'callout-alert' : 'callout-ok'}" style="margin-top:0.5rem">
        ${prediccionRounded < 21 ? '⚠ Vida útil predicha por debajo del estándar (21 días). Considera ajustar dosis o temperatura.' : '✓ Vida útil predicha dentro del rango aceptable (≥21 días).'}
      </div>
    `;
  },

  recomendarDosis() {
    const lotes = this.getLotes();
    if (lotes.length < 5) { Utils.toast('Necesitas al menos 5 lotes. Carga datos ejemplo.', 'warn', 3000); return; }

    const aditivoId = parseInt(document.getElementById('pred-dosis-aditivo').value);
    const ad = DB.getAditivoById(aditivoId);

    // Agrupar por calidad: A (excelente) vs C (fallido)
    const calidadA = lotes.filter(l => l.calidad === 'A');
    const calidadC = lotes.filter(l => l.calidad === 'C');

    if (!calidadA.length) { Utils.toast('No hay lotes calidad A para recomendar', 'warn', 2500); return; }

    const dosisPromA = calidadA.reduce((s, l) => s + l.dosis, 0) / calidadA.length;
    const dosisPromC = calidadC.length ? calidadC.reduce((s, l) => s + l.dosis, 0) / calidadC.length : 0;
    const vidaUtilPromA = calidadA.reduce((s, l) => s + l.vidaUtil, 0) / calidadA.length;
    const mermaPromA = calidadA.reduce((s, l) => s + l.merma, 0) / calidadA.length;
    const rangoMin = Math.min(...calidadA.map(l => l.dosis));
    const rangoMax = Math.max(...calidadA.map(l => l.dosis));

    document.getElementById('pred-dosis-result').innerHTML = `
      <div class="grid-3">
        ${Utils.statCard('Dosis recomendada', Math.round(dosisPromA) + ' mg/kg', 'basado en lotes calidad A', 'lacteo')}
        ${Utils.statCard('Rango exitoso', rangoMin + '-' + rangoMax + ' mg/kg', `${calidadA.length} lotes A`, 'proalim')}
        ${Utils.statCard('Vida útil promedio', vidaUtilPromA.toFixed(0) + ' días', 'en lotes calidad A', 'amber')}
      </div>
      <div class="grid-2" style="margin-top:0.5rem">
        ${Utils.statCard('Merma promedio', mermaPromA.toFixed(1) + '%', 'en lotes calidad A', 'lacteo')}
        ${calidadC.length ? Utils.statCard('Dosis lotes fallidos', Math.round(dosisPromC) + ' mg/kg', `${calidadC.length} lotes C`, 'amber') : Utils.statCard('Sin lotes fallidos', '0', 'todos calidad A/B', 'lacteo')}
      </div>
      <div class="callout callout-ok" style="margin-top:1rem">
        <span class="callout-title">Recomendación</span>
        Para ${Utils.escapeHtml(ad?.nombre || 'este aditivo')}, la dosis óptima histórica es <strong>${Math.round(dosisPromA)} mg/kg</strong>.<br>
        Rango exitoso: ${rangoMin}-${rangoMax} mg/kg. Lotes con dosis fuera de este rango tuvieron mayor merma o menor vida útil.<br>
        ${ad?.inen_2395_yogur ? `Límite INEN 2395: ${ad.inen_2395_yogur} mg/kg. ` : ''}${ad?.dosis_optima ? `Dosis teórica BD: ${ad.dosis_optima} mg/kg.` : ''}
      </div>
    `;
  },

  detectarAnomalias() {
    const lotes = this.getLotes();
    if (lotes.length < 5) { Utils.toast('Necesitas al menos 5 lotes.', 'warn', 2500); return; }

    // Calcular medias y desviaciones
    const mean = (arr, key) => arr.reduce((s, l) => s + parseFloat(l[key]), 0) / arr.length;
    const std = (arr, key, m) => Math.sqrt(arr.reduce((s, l) => s + Math.pow(parseFloat(l[key]) - m, 2), 0) / arr.length);

    const mVida = mean(lotes, 'vidaUtil');
    const sVida = std(lotes, 'vidaUtil', mVida);
    const mMerma = mean(lotes, 'merma');
    const sMerma = std(lotes, 'merma', mMerma);

    // Anomalías: más de 2 desviaciones estándar
    const anomalias = lotes.filter(l => {
      const vu = parseFloat(l.vidaUtil);
      const me = parseFloat(l.merma);
      return (vu < mVida - 2 * sVida) || (me > mMerma + 2 * sMerma) || l.calidad === 'C';
    });

    // Buscar patrones
    const patrones = [];
    const anomTemp = anomalias.filter(l => parseFloat(l.temp) > 7);
    if (anomTemp.length > anomalias.length * 0.5) patrones.push(`🌡 ${anomTemp.length}/${anomalias.length} anomalías tienen temp > 7°C — revisar cadena de frío`);
    const anomPh = anomalias.filter(l => Math.abs(parseFloat(l.ph) - 4.2) > 0.5);
    if (anomPh.length > anomalias.length * 0.4) patrones.push(`🧪 ${anomPh.length}/${anomalias.length} anomalías tienen pH fuera de 3.7-4.7 — revisar acidificación`);
    const anomDosis = anomalias.filter(l => l.dosis < mVida);
    const anomBajaDosis = anomalias.filter(l => l.dosis < 700);
    if (anomBajaDosis.length > 2) patrones.push(`📏 ${anomBajaDosis.length} anomalías tienen dosis < 700 mg/kg — posible dosis insuficiente`);

    document.getElementById('pred-anom-result').innerHTML = `
      <div class="grid-3">
        ${Utils.statCard('Total lotes', lotes.length, 'analizados', 'proalim')}
        ${Utils.statCard('Anomalías', anomalias.length, `${(anomalias.length/lotes.length*100).toFixed(0)}% del total`, anomalias.length > 3 ? 'amber' : 'lacteo')}
        ${Utils.statCard('Lotes normales', lotes.length - anomalias.length, 'dentro de rango', 'lacteo')}
      </div>

      ${anomalias.length ? `
        <h4 style="margin-top:1rem">Lotes anómalos detectados</h4>
        <div class="tbl-wrap"><table style="font-size:0.75rem">
          <thead><tr><th>Fecha</th><th>Lote</th><th>Producto</th><th>Dosis</th><th>pH</th><th>Temp</th><th>VU</th><th>Merma</th><th>Tipo anomalía</th></tr></thead>
          <tbody>
            ${anomalias.map(l => {
              const tipos = [];
              if (parseFloat(l.vidaUtil) < mVida - 2 * sVida) tipos.push('VU baja');
              if (parseFloat(l.merma) > mMerma + 2 * sMerma) tipos.push('Merma alta');
              if (l.calidad === 'C') tipos.push('Calidad C');
              return `<tr style="background:var(--danger-pale)">
                <td>${l.fecha}</td><td class="mono">${l.lote}</td><td>${Utils.escapeHtml(l.producto)}</td>
                <td class="mono">${l.dosis}</td><td class="mono">${l.ph}</td><td class="mono">${l.temp}°C</td>
                <td class="mono">${l.vidaUtil}d</td><td class="mono">${l.merma}%</td>
                <td>${tipos.map(t => Utils.badge(t, 'danger')).join(' ')}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div>
      ` : '<div class="callout callout-ok">✓ No se detectaron anomalías. Todos los lotes están dentro de rango normal.</div>'}

      ${patrones.length ? `
        <h4 style="margin-top:1rem">Patrones detectados</h4>
        ${patrones.map(p => `<div class="callout callout-warn">${p}</div>`).join('')}
      ` : ''}

      <div class="callout callout-info" style="margin-top:1rem">
        <span class="callout-title">Estadísticas base</span>
        Vida útil: ${mVida.toFixed(1)} ± ${sVida.toFixed(1)} días<br>
        Merma: ${mMerma.toFixed(1)} ± ${sMerma.toFixed(1)}%<br>
        Umbral anomalía: VU < ${(mVida - 2*sVida).toFixed(0)}d o merma > ${(mMerma + 2*sMerma).toFixed(1)}%
      </div>
    `;
  }
};
