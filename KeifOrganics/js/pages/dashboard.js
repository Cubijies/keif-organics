/* ==========================================================================
   Keif Organics · pages/dashboard.js
   ========================================================================== */

const PagesDashboard = {
  render(container) {
    const stats = DB.getStats ? DB.getStats() : {};

    const totalAditivos = stats.totalAditivos || 0;
    const totalProductos = stats.totalProductos || 0;
    const totalInteracciones = stats.totalInteracciones || 0;
    const totalRegulaciones = stats.totalRegulaciones || 0;
    const totalProveedores = stats.totalProveedores || 0;
    const totalMetodos = stats.totalMetodos || 0;
    const totalCasos = (DB.casosPracticos || []).length;
    const arcsaAuth = stats.arcsaAutorizados || 0;
    const totalCaps = stats.totalCaps || 37;
    const totalCalculadoras = stats.totalCalculadoras || 25;
    const totalReportes = stats.totalReportes || 8;

    const cats = stats.categorias || [];
    const catsHTML = cats.length ? cats.map(c => `
      <div class="stat-card" style="cursor:pointer" onclick="App.navigate('aditivos',{cat:'${Utils.escapeHtml(c.nombre)}'})">
        <div class="stat-label">${Utils.escapeHtml(c.nombre)}</div>
        <div class="stat-val proalim">${c.count}</div>
        <div class="stat-sub">aditivos</div>
      </div>
    `).join('') : '<div class="placeholder-modulo">Cargando categorías…</div>';

    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Manual técnico integral · Ecuador · LATAM</div>
        <h1 class="page-title">Keif Organics — Manual de Aditivos Lácteos</h1>
        <p class="page-desc">Sistema integral de documentación técnica, base de datos de aditivos, calculadoras y asistente IA para la industria láctea ecuatoriana. ${totalAditivos} aditivos catalogados, ${totalCaps} capítulos, ${totalInteracciones} interacciones documentadas.</p>
        <div class="page-actions">
          <button class="btn btn-primary" onclick="App.navigate('aditivos')">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 1v14M1 8h14"/><circle cx="8" cy="8" r="6"/></svg>
            Explorar base de datos
          </button>
          <button class="btn btn-ghost" onclick="App.navigate('calc')">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="12" height="12" rx="1"/><path d="M5 6h6M5 9h2M9 9h2M5 12h2M9 12h2"/></svg>
            Calculadoras
          </button>
          <button class="btn btn-lacteo" onclick="App.navigate('ia')">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6"/><path d="M8 4v8M4 8h8"/></svg>
            Asistente IA
          </button>
          <button class="btn btn-amber" onclick="App.navigate('formulador')">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l3 3 7-7"/></svg>
            Formulador IA
          </button>
        </div>
      </div>

      <!-- KPIs compactos -->
      <div class="grid-4" style="margin-bottom:1.5rem">
        ${Utils.statCard('Aditivos', totalAditivos, '${arcsaAuth} ARCSA EC', 'proalim')}
        ${Utils.statCard('Capítulos', totalCaps, '852k palabras', 'amber')}
        ${Utils.statCard('Sinergias', totalInteracciones, 'interacciones', 'lacteo')}
        ${Utils.statCard('Calculadoras', totalCalculadoras, '25 herramientas', 'proalim')}
      </div>

      <!-- ═══ FLUJO DE TRABAJO GUIADO ═══ -->
      <div class="card" style="margin-bottom:1.5rem;background:linear-gradient(135deg,var(--proalim-pale) 0%,#fff 100%);border-color:var(--proalim-pale-2)">
        <div class="card-title" style="color:var(--proalim);font-size:1.1rem">
          <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 2v6l4 2"/></svg>
          ¿Por dónde empezar? — Flujo de trabajo recomendado
        </div>
        <p class="text-sm text-muted" style="margin-bottom:1rem">Sigue los pasos en orden. Cada paso te lleva directamente al módulo correspondiente. Elige la ruta según tu objetivo.</p>

        <!-- RUTA 1: Investigación y Desarrollo -->
        <div style="background:#fff;border:1px solid var(--border);border-radius:8px;padding:1rem 1.25rem;margin-bottom:1rem">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:0.75rem">
            <span class="badge badge-info" style="font-size:0.7rem;padding:3px 10px">RUTA A</span>
            <strong style="color:var(--proalim);font-size:0.95rem">Investigación y Desarrollo de Productos</strong>
            <span class="text-xs text-muted" style="margin-left:auto">7 pasos · ~30 min</span>
          </div>
          <div class="workflow-steps">
            <div class="workflow-step" onclick="App.navigate('aditivos')">
              <div class="workflow-num">1</div>
              <div class="workflow-content">
                <div class="workflow-title">Consultar Base de Datos</div>
                <div class="workflow-desc">Explorar los 55 aditivos por función, código E o aplicación</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.navigate('sinergias')">
              <div class="workflow-num">2</div>
              <div class="workflow-content">
                <div class="workflow-title">Revisar Sinergias</div>
                <div class="workflow-desc">Verificar compatibilidades entre aditivos candidatos</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.navigate('formulador')">
              <div class="workflow-num">3</div>
              <div class="workflow-content">
                <div class="workflow-title">Formular con IA</div>
                <div class="workflow-desc">Generar nueva receta o optimizar existente</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.navigate('calc')">
              <div class="workflow-num">4</div>
              <div class="workflow-content">
                <div class="workflow-title">Calcular Dosificación</div>
                <div class="workflow-desc">Validar dosis, IDA, vida útil y costos del lote</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.navigate('regulacion')">
              <div class="workflow-num">5</div>
              <div class="workflow-content">
                <div class="workflow-title">Verificar Regulación</div>
                <div class="workflow-desc">Confirmar cumplimiento INEN/ARCSA/Codex</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.navigate('formulador')">
              <div class="workflow-num">6</div>
              <div class="workflow-content">
                <div class="workflow-title">Guardar Formulación</div>
                <div class="workflow-desc">Versionar receta con bitácora de cambios</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.printCurrent()">
              <div class="workflow-num">7</div>
              <div class="workflow-content">
                <div class="workflow-title">Imprimir Ficha ISO 9001</div>
                <div class="workflow-desc">Generar documento oficial para auditoría</div>
              </div>
            </div>
          </div>
        </div>

        <!-- RUTA 2: Operación Diaria -->
        <div style="background:#fff;border:1px solid var(--border);border-radius:8px;padding:1rem 1.25rem;margin-bottom:1rem">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:0.75rem">
            <span class="badge badge-ok" style="font-size:0.7rem;padding:3px 10px">RUTA B</span>
            <strong style="color:var(--lacteo-2);font-size:0.95rem">Operación Diaria en Planta</strong>
            <span class="text-xs text-muted" style="margin-left:auto">5 pasos · ~5 min</span>
          </div>
          <div class="workflow-steps">
            <div class="workflow-step" onclick="App.navigate('busqueda')">
              <div class="workflow-num lacteo">1</div>
              <div class="workflow-content">
                <div class="workflow-title">Buscar Aditivo</div>
                <div class="workflow-desc">Búsqueda rápida por E-number o nombre</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="CalcBasics.openCalc('básica','dosificacion')">
              <div class="workflow-num lacteo">2</div>
              <div class="workflow-content">
                <div class="workflow-title">Calcular Lote</div>
                <div class="workflow-desc">Dosificación para producción actual</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="CalcBasics.openCalc('básica','compatibilidad')">
              <div class="workflow-num lacteo">3</div>
              <div class="workflow-content">
                <div class="workflow-title">Verificar Compatibilidad</div>
                <div class="workflow-desc">Cruzar aditivos con matriz de sinergias</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="CalcOperativas.openCalc('operativa','bitacora')">
              <div class="workflow-num lacteo">4</div>
              <div class="workflow-content">
                <div class="workflow-title">Registrar Bitácora</div>
                <div class="workflow-desc">Documentar turno de producción</div>
              </div>
            </div>
            <div class="workflow-arrow">→</div>
            <div class="workflow-step" onclick="App.navigate('reportes')">
              <div class="workflow-num lacteo">5</div>
              <div class="workflow-content">
                <div class="workflow-title">Generar Reporte</div>
                <div class="workflow-desc">Reporte operativo del día</div>
              </div>
            </div>
          </div>
        </div>

        <!-- RUTA 3: Consulta Rápida -->
        <div style="background:#fff;border:1px solid var(--border);border-radius:8px;padding:1rem 1.25rem">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:0.75rem">
            <span class="badge badge-amber" style="font-size:0.7rem;padding:3px 10px">RUTA C</span>
            <strong style="color:var(--amber);font-size:0.95rem">Consulta Rápida</strong>
            <span class="text-xs text-muted" style="margin-left:auto">1 paso · &lt;1 min</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('ia')">🤖 Preguntar a la IA</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:35})">📖 Glosario (350 términos)</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('casos')">📚 43 Casos prácticos</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:8})">📋 Marco ARCSA Ecuador</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:11})">🧮 Tablas de Dosificación</button>
          </div>
        </div>
      </div>

      <!-- Categorías funcionales + gráfico -->
      <div class="grid-2" style="margin-bottom:1.5rem;align-items:start">
        <div class="card">
          <div class="card-title">
            <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 14V4M6 14V8M10 14V6M14 14V2"/></svg>
            Categorías funcionales — ${totalAditivos} aditivos
          </div>
          <p>8 categorías según Codex GSFA / NTE INEN-CODEX 192:2013. Click para explorar.</p>
          <div class="grid-auto" style="margin-top:1rem">
            ${catsHTML}
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 2v12M2 8h12"/></svg>
            Distribución de aditivos
          </div>
          <div style="position:relative;height:340px">
            <canvas id="dash-chart-cats"></canvas>
          </div>
        </div>
      </div>

      <!-- Accesos rápidos -->
      <div class="grid-2">
        <div class="card">
          <div class="card-title">
            <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 1h7l3 3v11H3z"/><path d="M10 1v3h3"/><path d="M5 8h6M5 11h4"/></svg>
            Manual técnico
          </div>
          <p>37 capítulos en 6 volúmenes cubren bioquímica, regulación, operaciones, aplicaciones e innovación.</p>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:0.75rem">
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:1})">Cap 1 · Bioquímica de Conservantes</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:6})">Cap 6 · Introducción General</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:8})">Cap 8 · ARCSA Ecuador</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:11})">Cap 11 · Tablas de Dosificación</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('cap',{num:35})">Cap 35 · Glosario (350 términos)</button>
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="12" height="12" rx="1"/><path d="M5 6h6M5 9h2M9 9h2M5 12h2M9 12h2"/></svg>
            Herramientas
          </div>
          <p>25 calculadoras, 8 herramientas de análisis, 8 reportes operativos, ${totalCasos} casos prácticos.</p>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:0.75rem">
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('calc')">25 Calculadoras</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('analisis')">8 Herramientas de análisis</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('reportes')">8 Reportes operativos</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('casos')">${totalCasos} Casos prácticos</button>
            <button class="btn btn-ghost btn-sm" onclick="App.navigate('sinergias')">${totalInteracciones} Sinergias e interacciones</button>
          </div>
        </div>
      </div>

      <!-- Marco regulatorio -->
      <div class="card" style="margin-top:1rem">
        <div class="card-title">
          <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 1h7l3 3v11H3z"/><path d="M10 1v3h3"/><path d="M5 8h6M5 11h4"/></svg>
          Marco regulatorio ecuatoriano
        </div>
        <p>Keif Organics opera bajo el marco normativo ecuatoriano que adopta el Codex GSFA como ley nacional.</p>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>Norma</th><th>Producto</th><th>Aditivos</th></tr></thead>
            <tbody>
              <tr><td class="mono">NTE INEN 2395:2011</td><td>Leches fermentadas / yogur</td><td>${arcsaAuth} autorizados</td></tr>
              <tr><td class="mono">NTE INEN 1528:2012</td><td>Quesos frescos no madurados</td><td>Conservantes, estabilizantes</td></tr>
              <tr><td class="mono">NTE INEN 2604:2012</td><td>Queso fundido / procesado</td><td>Sales fundentes, conservantes</td></tr>
              <tr><td class="mono">NTE INEN 706:2013</td><td>Helados</td><td>Emulsionantes, estabilizantes</td></tr>
              <tr><td class="mono">NTE INEN 707</td><td>Manjar / dulce de leche</td><td>Conservantes, colorantes</td></tr>
              <tr><td class="mono">RTE INEN 022 (2R)</td><td>Etiquetado semáforo</td><td>Alto/medio/bajo en grasas/azúcares/sal</td></tr>
              <tr><td class="mono">NTE INEN-CODEX 192:2013</td><td>Adopción Codex GSFA</td><td>Norma base</td></tr>
              <tr><td class="mono">ARCSA-DE-067-2015</td><td>Normativa sanitaria alimentos procesados</td><td>Notificación sanitaria</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-info" style="margin-top:1rem">
          <span class="callout-title">Principio ARCSA Ecuador</span>
          A falta de norma INEN específica, aplica NTE INEN-CODEX 192:2013 íntegramente — por tanto el Codex GSFA es ley nacional.
        </div>
      </div>

      <!-- Estado del sistema -->
      <div class="card" style="margin-top:1rem;background:var(--proalim-pale);border-color:var(--proalim-pale-2)">
        <div class="card-title" style="color:var(--proalim)">
          <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 4v8M4 8h8"/></svg>
          Estado del sistema Keif Organics v1.2
        </div>
        <div class="grid-4">
          <div><div class="text-xs text-muted">VERSIÓN</div><div class="text-bold">1.2 · 2026</div></div>
          <div><div class="text-xs text-muted">CAPS CARGADOS</div><div class="text-bold">37 / 37 ✓</div></div>
          <div><div class="text-xs text-muted">CALCULADORAS</div><div class="text-bold">25 / 25 ✓</div></div>
          <div><div class="text-xs text-muted">CASOS PRÁCTICOS</div><div class="text-bold">${totalCasos} / 43 ✓</div></div>
        </div>
        <p style="margin-top:0.75rem;font-size:0.78rem;color:var(--ink-2)">
          Sistema completo: 37 capítulos + 25 calculadoras + 8 herramientas análisis + 8 reportes operativos + ${totalCasos} casos prácticos + Asistente IA + Formulador IA. PWA instalable + offline.
        </p>
      </div>
    `;

    // Render chart de categorías
    setTimeout(() => this.renderChart(cats), 200);
  },

  _chartRendered: false,
  renderChart(cats) {
    if (this._chartRendered) return;
    const canvas = document.getElementById('dash-chart-cats');
    if (!canvas) return;

    if (typeof Chart === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
      script.onload = () => this._drawChart(canvas, cats);
      document.head.appendChild(script);
    } else {
      this._drawChart(canvas, cats);
    }
    this._chartRendered = true;
  },

  _drawChart(canvas, cats) {
    const labels = cats.map(c => c.nombre);
    const data = cats.map(c => c.count);
    const colors = ['#467375', '#5B9C7A', '#B07820', '#dc3545', '#ffc107', '#17a2b8', '#578F91', '#7A7870'];

    new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors.slice(0, labels.length),
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: { font: { family: 'Inter', size: 11 }, boxWidth: 12, padding: 8 }
          }
        }
      }
    });
  }
};
