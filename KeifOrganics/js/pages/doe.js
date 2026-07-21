/* Keif Organics · pages/doe.js — DOE y Análisis Estadístico R&D (Paso 4) */
const PagesDOE = {
  render(c) {
    c.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Diseño de Experimentos · ANOVA · R&D estadístico</div>
        <h1 class="page-title">DOE y Análisis Estadístico</h1>
        <p class="page-desc">Diseños 2² y 2³ con cálculo ANOVA, efectos principales, interacciones y comparación estadística entre versiones de formulación.</p>
      </div>

      <div class="secciones-nav">
        <button class="sec-btn active" onclick="PagesDOE.showTab(0,this)">Diseño 2²</button>
        <button class="sec-btn" onclick="PagesDOE.showTab(1,this)">Diseño 2³</button>
        <button class="sec-btn" onclick="PagesDOE.showTab(2,this)">Comparar versiones</button>
      </div>

      <div class="seccion-content active" id="doe-tab-0">
        <div class="card">
          <div class="card-title">Diseño 2² — 2 factores, 2 niveles</div>
          <p class="text-sm text-muted">4 corridas experimentales. Calcula efectos principales, interacción y ANOVA.</p>
          <div class="grid-3" style="gap:10px;margin-top:0.75rem">
            <div class="field"><label>Factor A</label><input type="text" id="doe-a" class="input" value="Carragenina %" placeholder="Factor A"></div>
            <div class="field"><label>Factor B</label><input type="text" id="doe-b" class="input" value="Goma Guar %" placeholder="Factor B"></div>
            <div class="field"><label>Respuesta</label><input type="text" id="doe-resp" class="input" value="Viscosidad (mPa·s)" placeholder="Variable respuesta"></div>
          </div>
          <div class="grid-2" style="gap:10px;margin-top:0.5rem">
            <div class="field"><label>Nivel bajo A (-1)</label><input type="text" id="doe-a-low" class="input" value="0.1"></div>
            <div class="field"><label>Nivel alto A (+1)</label><input type="text" id="doe-a-high" class="input" value="0.3"></div>
            <div class="field"><label>Nivel bajo B (-1)</label><input type="text" id="doe-b-low" class="input" value="0.05"></div>
            <div class="field"><label>Nivel alto B (+1)</label><input type="text" id="doe-b-high" class="input" value="0.15"></div>
          </div>
          <h4 style="margin-top:0.75rem">Resultados experimentales (4 corridas)</h4>
          <div class="tbl-wrap"><table style="font-size:0.8rem">
            <thead><tr><th>Corrida</th><th>A</th><th>B</th><th>Respuesta (y)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>-1</td><td>-1</td><td><input type="number" id="doe-y1" class="input" value="38" step="0.1" style="font-size:0.78rem;padding:4px 8px;width:80px"></td></tr>
              <tr><td>2</td><td>+1</td><td>-1</td><td><input type="number" id="doe-y2" class="input" value="52" step="0.1" style="font-size:0.78rem;padding:4px 8px;width:80px"></td></tr>
              <tr><td>3</td><td>-1</td><td>+1</td><td><input type="number" id="doe-y3" class="input" value="45" step="0.1" style="font-size:0.78rem;padding:4px 8px;width:80px"></td></tr>
              <tr><td>4</td><td>+1</td><td>+1</td><td><input type="number" id="doe-y4" class="input" value="68" step="0.1" style="font-size:0.78rem;padding:4px 8px;width:80px"></td></tr>
            </tbody>
          </table></div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.75rem" onclick="PagesDOE.calcular22()">Calcular ANOVA</button>
          <div id="doe-result" style="margin-top:1rem"></div>
        </div>
      </div>

      <div class="seccion-content" id="doe-tab-1">
        <div class="card">
          <div class="card-title">Diseño 2³ — 3 factores, 2 niveles</div>
          <p class="text-sm text-muted">8 corridas experimentales. Calcula 3 efectos principales + 3 interacciones dobles + 1 triple.</p>
          <div class="grid-3" style="gap:10px;margin-top:0.75rem">
            <div class="field"><label>Factor A</label><input type="text" id="doe3-a" class="input" value="pH"></div>
            <div class="field"><label>Factor B</label><input type="text" id="doe3-b" class="input" value="Temperatura °C"></div>
            <div class="field"><label>Factor C</label><input type="text" id="doe3-c" class="input" value="Sorbato mg/kg"></div>
          </div>
          <div class="field"><label>Respuesta</label><input type="text" id="doe3-resp" class="input" value="Vida útil (días)"></div>
          <h4 style="margin-top:0.75rem">Resultados (8 corridas)</h4>
          <div class="tbl-wrap"><table style="font-size:0.78rem">
            <thead><tr><th>#</th><th>A</th><th>B</th><th>C</th><th>y</th></tr></thead>
            <tbody id="doe3-rows"></tbody>
          </table></div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.75rem" onclick="PagesDOE.calcular23()">Calcular ANOVA</button>
          <div id="doe3-result" style="margin-top:1rem"></div>
        </div>
      </div>

      <div class="seccion-content" id="doe-tab-2">
        <div class="card">
          <div class="card-title">Comparar versiones de formulación (t-test)</div>
          <p class="text-sm text-muted">Compara si dos versiones (ej: v1.0 vs v1.1) tienen diferencias estadísticamente significativas.</p>
          <div class="grid-2" style="margin-top:0.75rem;gap:14px">
            <div>
              <h4>Versión A</h4>
              <div class="field"><label>Datos (coma separado)</label><textarea id="ttest-a" class="input" rows="4" placeholder="38, 40, 42, 39, 41">38, 40, 42, 39, 41</textarea></div>
            </div>
            <div>
              <h4>Versión B</h4>
              <div class="field"><label>Datos (coma separado)</label><textarea id="ttest-b" class="input" rows="4" placeholder="45, 47, 44, 46, 48">45, 47, 44, 46, 48</textarea></div>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="PagesDOE.calcularTTest()">Comparar</button>
          <div id="ttest-result" style="margin-top:1rem"></div>
        </div>
      </div>
    `;
    // Init 2³ rows
    const signs = [[-1,-1,-1],[1,-1,-1],[-1,1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]];
    const defaults = [21,28,24,32,26,34,30,38];
    document.getElementById('doe3-rows').innerHTML = signs.map((s,i) => `<tr><td>${i+1}</td><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td><input type="number" id="doe3-y${i}" class="input" value="${defaults[i]}" step="0.1" style="font-size:0.72rem;padding:3px 6px;width:70px"></td></tr>`).join('');
  },

  showTab(idx, btn) {
    document.querySelectorAll('.sec-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('[id^="doe-tab-"]').forEach(c => c.classList.remove('active'));
    document.getElementById('doe-tab-' + idx).classList.add('active');
  },

  calcular22() {
    const y1 = parseFloat(document.getElementById('doe-y1').value) || 0;
    const y2 = parseFloat(document.getElementById('doe-y2').value) || 0;
    const y3 = parseFloat(document.getElementById('doe-y3').value) || 0;
    const y4 = parseFloat(document.getElementById('doe-y4').value) || 0;
    const mean = (y1 + y2 + y3 + y4) / 4;
    // Efectos
    const efA = ((-y1 + y2 - y3 + y4) / 2);
    const efB = ((-y1 - y2 + y3 + y4) / 2);
    const efAB = ((y1 - y2 - y3 + y4) / 2);
    // Suma de cuadrados
    const ssA = 2 * Math.pow(efA / 2, 2);
    const ssB = 2 * Math.pow(efB / 2, 2);
    const ssAB = 2 * Math.pow(efAB / 2, 2);
    const ssT = Math.pow(y1 - mean, 2) + Math.pow(y2 - mean, 2) + Math.pow(y3 - mean, 2) + Math.pow(y4 - mean, 2);
    const ssE = ssT - ssA - ssB - ssAB;
    const labels = { a: document.getElementById('doe-a').value, b: document.getElementById('doe-b').value, resp: document.getElementById('doe-resp').value };

    document.getElementById('doe-result').innerHTML = `
      <div class="grid-3">
        ${Utils.statCard('Efecto A', efA.toFixed(2), labels.a, 'proalim')}
        ${Utils.statCard('Efecto B', efB.toFixed(2), labels.b, 'lacteo')}
        ${Utils.statCard('Interacción AB', efAB.toFixed(2), labels.a + ' × ' + labels.b, 'amber')}
      </div>
      <h4 style="margin-top:1rem">Tabla ANOVA</h4>
      <div class="tbl-wrap"><table>
        <thead><tr><th>Fuente</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr></thead>
        <tbody>
          <tr><td>${Utils.escapeHtml(labels.a)} (A)</td><td class="mono">${ssA.toFixed(2)}</td><td>1</td><td class="mono">${ssA.toFixed(2)}</td><td class="mono">${ssE > 0 ? (ssA / ssE).toFixed(2) : '∞'}</td></tr>
          <tr><td>${Utils.escapeHtml(labels.b)} (B)</td><td class="mono">${ssB.toFixed(2)}</td><td>1</td><td class="mono">${ssB.toFixed(2)}</td><td class="mono">${ssE > 0 ? (ssB / ssE).toFixed(2) : '∞'}</td></tr>
          <tr><td>Interacción AB</td><td class="mono">${ssAB.toFixed(2)}</td><td>1</td><td class="mono">${ssAB.toFixed(2)}</td><td class="mono">${ssE > 0 ? (ssAB / ssE).toFixed(2) : '∞'}</td></tr>
          <tr><td>Error</td><td class="mono">${ssE.toFixed(2)}</td><td>0</td><td>—</td><td>—</td></tr>
          <tr style="font-weight:600"><td>Total</td><td class="mono">${ssT.toFixed(2)}</td><td>3</td><td>—</td><td>—</td></tr>
        </tbody>
      </table></div>
      <div class="callout callout-info" style="margin-top:1rem">
        <span class="callout-title">Interpretación</span>
        <strong>Efecto ${Math.abs(efA) > Math.abs(efB) && Math.abs(efA) > Math.abs(efAB) ? labels.a : Math.abs(efB) > Math.abs(efAB) ? labels.b : labels.a + '×' + labels.b}</strong> tiene el mayor impacto en ${Utils.escapeHtml(labels.resp)}.
        ${efAB !== 0 ? '<br>Existe interacción: el efecto de un factor depende del nivel del otro.' : '<br>No hay interacción: los efectos son aditivos.'}
      </div>
      <button class="btn btn-ghost btn-sm" style="margin-top:0.5rem" onclick="PagesDOE.imprimirDOE()">Imprimir reporte</button>
    `;
    this._lastResult = { tipo: '2²', labels, effects: { A: efA, B: efB, AB: efAB }, anova: { ssA, ssB, ssAB, ssE, ssT } };
  },

  calcular23() {
    const ys = [];
    for (let i = 0; i < 8; i++) ys.push(parseFloat(document.getElementById('doe3-y' + i).value) || 0);
    const mean = ys.reduce((a, b) => a + b, 0) / 8;
    // Signs for 2³ design
    const signs = [[-1,-1,-1],[1,-1,-1],[-1,1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]];
    // Effects
    const calcEffect = (col) => ys.reduce((sum, y, i) => sum + y * signs[i][col], 0) / 4;
    const efA = calcEffect(0), efB = calcEffect(1), efC = calcEffect(2);
    const efAB = ys.reduce((s, y, i) => s + y * signs[i][0] * signs[i][1], 0) / 4;
    const efAC = ys.reduce((s, y, i) => s + y * signs[i][0] * signs[i][2], 0) / 4;
    const efBC = ys.reduce((s, y, i) => s + y * signs[i][1] * signs[i][2], 0) / 4;
    const efABC = ys.reduce((s, y, i) => s + y * signs[i][0] * signs[i][1] * signs[i][2], 0) / 4;
    const ss = (e) => 2 * Math.pow(e / 2, 2);
    const labels = { a: document.getElementById('doe3-a').value, b: document.getElementById('doe3-b').value, c: document.getElementById('doe3-c').value, resp: document.getElementById('doe3-resp').value };

    document.getElementById('doe3-result').innerHTML = `
      <h4>Efectos principales e interacciones</h4>
      <div class="tbl-wrap"><table>
        <thead><tr><th>Efecto</th><th>Valor</th><th>SS</th><th>% Contribución</th></tr></thead>
        <tbody>
          ${[['A: '+labels.a, efA], ['B: '+labels.b, efB], ['C: '+labels.c, efC], ['AB', efAB], ['AC', efAC], ['BC', efBC], ['ABC', efABC]].map(([n, e]) => {
            const s = ss(e);
            const total = ss(efA)+ss(efB)+ss(efC)+ss(efAB)+ss(efAC)+ss(efBC)+ss(efABC);
            return `<tr><td>${Utils.escapeHtml(n)}</td><td class="mono">${e.toFixed(2)}</td><td class="mono">${s.toFixed(2)}</td><td class="mono">${total > 0 ? (s/total*100).toFixed(1) : 0}%</td></tr>`;
          }).join('')}
        </tbody>
      </table></div>
      <div class="callout callout-info" style="margin-top:1rem">
        <span class="callout-title">Pareto de efectos</span>
        ${[['A',efA],['B',efB],['C',efC],['AB',efAB],['AC',efAC],['BC',efBC],['ABC',efABC]].sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).map(([n,e])=>`${n}: ${'█'.repeat(Math.ceil(Math.abs(e)/2))} ${e.toFixed(1)}`).join('<br>')}
      </div>
    `;
  },

  calcularTTest() {
    const parse = (id) => document.getElementById(id).value.split(',').map(x => parseFloat(x.trim())).filter(x => !isNaN(x));
    const a = parse('ttest-a'), b = parse('ttest-b');
    if (a.length < 2 || b.length < 2) { Utils.toast('Datos insuficientes', 'warn', 2500); return; }
    const mean = (arr) => arr.reduce((s, x) => s + x, 0) / arr.length;
    const variance = (arr, m) => arr.reduce((s, x) => s + Math.pow(x - m, 2), 0) / (arr.length - 1);
    const mA = mean(a), mB = mean(b);
    const vA = variance(a, mA), vB = variance(b, mB);
    const nA = a.length, nB = b.length;
    // Pooled t-test
    const pooledVar = ((nA - 1) * vA + (nB - 1) * vB) / (nA + nB - 2);
    const t = Math.abs(mA - mB) / Math.sqrt(pooledVar * (1 / nA + 1 / nB));
    const df = nA + nB - 2;
    // Critical t (approx for common df)
    const tCrit = df >= 30 ? 2.0 : df >= 10 ? 2.228 : df >= 5 ? 2.571 : 3.182;
    const significativo = t > tCrit;

    document.getElementById('ttest-result').innerHTML = `
      <div class="grid-4">
        ${Utils.statCard('Media A', mA.toFixed(2), 'n=' + nA, 'proalim')}
        ${Utils.statCard('Media B', mB.toFixed(2), 'n=' + nB, 'lacteo')}
        ${Utils.statCard('Δ diferencia', (mB - mA).toFixed(2), 'B - A', 'amber')}
        ${Utils.statCard('t calculado', t.toFixed(3), 'df=' + df, significativo ? 'lacteo' : 'amber')}
      </div>
      <div class="callout callout-${significativo ? 'ok' : 'warn'}" style="margin-top:1rem">
        <span class="callout-title">${significativo ? '✓ Diferencia significativa' : '⚠ Sin diferencia significativa'}</span>
        t=${t.toFixed(3)} vs t crítico=${tCrit} (α=0.05, df=${df}). ${significativo ? 'Las versiones son estadísticamente diferentes. El cambio SÍ tiene efecto.' : 'Las versiones NO son estadísticamente diferentes. El cambio podría ser ruido experimental.'}
      </div>
    `;
  },

  imprimirDOE() {
    if (!this._lastResult) return;
    const r = this._lastResult;
    let html = `<h2>Análisis DOE 2²</h2>`;
    html += `<p>Factores: ${r.labels.a} y ${r.labels.b} — Respuesta: ${r.labels.resp}</p>`;
    html += `<table><thead><tr><th>Efecto</th><th>Valor</th></tr></thead><tbody>`;
    html += `<tr><td>Efecto A (${r.labels.a})</td><td>${r.effects.A.toFixed(2)}</td></tr>`;
    html += `<tr><td>Efecto B (${r.labels.b})</td><td>${r.effects.B.toFixed(2)}</td></tr>`;
    html += `<tr><td>Interacción AB</td><td>${r.effects.AB.toFixed(2)}</td></tr>`;
    html += `</tbody></table>`;
    DocTemplate.print({ tipo: 'analisis', titulo: 'Reporte DOE 2²', subtitulo: r.labels.resp, contenido: html });
  }
};
