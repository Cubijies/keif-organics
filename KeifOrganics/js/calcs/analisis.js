/* Keif Organics · calcs/analisis.js — 8 herramientas de análisis y decisiones */
const CalcAnalisis = {
  LIST: [
    { id: 'matriz-decision', num: 1, title: 'Matriz multicriterio', desc: '6 criterios × 5 alternativas con pesos' },
    { id: 'foda', num: 2, title: 'Análisis FODA', desc: 'Fortalezas, Oportunidades, Debilidades, Amenazas' },
    { id: 'riesgos', num: 3, title: 'Análisis de riesgos', desc: 'Probabilidad × Impacto con clasificación' },
    { id: 'ishikawa', num: 4, title: 'Diagrama Ishikawa', desc: '6M: Mano obra, Maquinaria, Material, Método, Medición, Medio' },
    { id: '5-por-que', num: 5, title: '5 Por Qué', desc: 'Análisis de causa raíz encadenado' },
    { id: 'pareto', num: 6, title: 'Pareto 80/20', desc: 'Identificación de causas prioritarias' },
    { id: 'benchmarking', num: 7, title: 'Benchmarking', desc: 'Comparativa vs estándar y mejor práctica' },
    { id: 'kpis', num: 8, title: 'Panel de KPIs', desc: '12 KPIs en 6 categorías con alertas' }
  ],
  render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Herramientas de análisis y decisiones · 8 herramientas</div>
        <h1 class="page-title">Análisis y decisiones</h1>
        <p class="page-desc">Matriz multicriterio, FODA, riesgos, Ishikawa, 5 Por Qué, Pareto, benchmarking y KPIs.</p>
      </div>
      <div class="grid-auto">
        ${this.LIST.map(a => `
          <div class="stat-card" style="cursor:pointer" onclick="CalcAnalisis.open('${a.id}')">
            <div class="stat-label">Herramienta ${a.num}</div>
            <div class="stat-val proalim" style="font-size:1.1rem;line-height:1.3;margin:6px 0">${Utils.escapeHtml(a.title)}</div>
            <div class="stat-sub">${Utils.escapeHtml(a.desc)}</div>
          </div>
        `).join('')}
      </div>
    `;
  },
  open(id) {
    const tool = this.LIST.find(t => t.id === id);
    if (!tool) return;
    const container = document.getElementById('content');
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Herramienta ${tool.num} de 8</div>
        <h1 class="page-title">${Utils.escapeHtml(tool.title)}</h1>
        <p class="page-desc">${Utils.escapeHtml(tool.desc)}</p>
        <div class="page-actions"><button class="btn btn-ghost btn-sm" onclick="App.navigate('analisis')">← Volver</button></div>
      </div>
      <div id="an-body"></div>
    `;
    const body = document.getElementById('an-body');
    const fn = this._renderers[id];
    if (fn) fn.call(this, body);
    else body.innerHTML = Utils.emptyState('En implementación', '⏳');
  },
  _v(id) { const el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; },
  _s(id) { const el = document.getElementById(id); return el ? el.value : ''; },
  _fmt(n, d=2) { if(n==null||isNaN(n))return'—'; return Number(n).toLocaleString('es-EC',{minimumFractionDigits:0,maximumFractionDigits:d}); },
  _riesgoCount: 4,
  _paretoCount: 10,
  _benchCount: 8,
  _kpiCount: 12,
  _renderers: {
    'matriz-decision'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Matriz multicriterio</div>
      <div class="field"><label>Decisión</label><input type="text" id="md-decision" class="input" value="Selección de proveedor"></div>
      <h4>Criterios y pesos</h4>
      ${['Precio','Calidad','Tiempo entrega','Certificaciones','Servicio','Flexibilidad pago'].map((cr,i)=>`<div class="grid-2" style="gap:6px;margin-bottom:6px"><input type="text" id="md-crit-${i}" class="input" value="${cr}" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="md-peso-${i}" class="input" value="${[0.25,0.25,0.15,0.15,0.10,0.10][i]}" step="0.05" style="font-size:0.8rem;padding:5px 8px"></div>`).join('')}
      <h4>Alternativas (1-5)</h4>
      <div class="tbl-wrap"><table style="font-size:0.78rem"><thead><tr><th>Criterio</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody>
      ${[0,1,2,3,4,5].map(i=>`<tr><td><input type="text" id="md-cn-${i}" class="input" value="${['Precio','Calidad','Tiempo','Cert','Servicio','Pago'][i]}" style="font-size:0.72rem;padding:3px 5px" readonly></td>${[0,1,2,3,4].map(j=>`<td><input type="number" id="md-val-${i}-${j}" class="input" value="3" min="1" max="5" style="font-size:0.72rem;padding:3px 5px;width:50px"></td>`).join('')}</tr>`).join('')}
      </tbody></table></div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcMatriz()">Calcular</button></div><div id="md-result" style="margin-top:1rem"></div>`;
    },
    _calcMatriz() {
      const ps=[],ns=[];
      for(let i=0;i<6;i++){const n=document.getElementById('md-crit-'+i)?.value.trim();const p=parseFloat(document.getElementById('md-peso-'+i)?.value||0);if(n&&p>0){ps.push(p);ns.push(n);}}
      const sm=ps.reduce((a,b)=>a+b,0);
      const al=['A','B','C','D','E']; const sc=[0,0,0,0,0];
      for(let i=0;i<ps.length;i++)for(let j=0;j<5;j++){const v=parseFloat(document.getElementById(`md-val-${i}-${j}`)?.value||0);sc[j]+=ps[i]*v;}
      const mx=Math.max(...sc); const w=al[sc.indexOf(mx)];
      document.getElementById('md-result').innerHTML=`<div class="card"><div class="card-title">Resultado: ${Utils.escapeHtml(this._s('md-decision'))}</div>
      <div class="grid-2">
        ${Utils.statCard('Suma pesos',this._fmt(sm*100,1)+'%',sm===1?'✓':'debe ser 100%',sm===1?'lacteo':'amber')}
        ${Utils.statCard('Ganadora','Alt '+w,this._fmt(mx,2)+' pts','proalim')}
      </div>
      <div class="tbl-wrap"><table><thead><tr><th>Alt</th><th>Puntaje</th><th>%</th></tr></thead><tbody>${al.map((n,i)=>`<tr ${n===w?'style="background:var(--proalim-pale);font-weight:600"':''}><td>Alt ${n}</td><td class="mono">${this._fmt(sc[i],2)}</td><td class="mono">${this._fmt(sc[i]/mx*100,1)}%</td></tr>`).join('')}</tbody></table></div></div>`;
    },
    foda(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Análisis FODA</div>
      <div class="grid-2" style="margin-top:1rem"><div class="field"><label>Producto/proceso</label><input type="text" id="foda-prod" class="input" placeholder="Ej: Línea de yogur"></div><div class="field"><label>Contexto</label><input type="text" id="foda-contexto" class="input" placeholder="Ej: Lanzamiento Q3 2026"></div></div>
      <div class="grid-2" style="margin-top:1rem">
        <div><h4 style="color:var(--lacteo-2)">Fortalezas</h4><textarea id="foda-f" class="input" rows="5" placeholder="Una por línea"></textarea></div>
        <div><h4 style="color:var(--danger)">Debilidades</h4><textarea id="foda-d" class="input" rows="5" placeholder="Una por línea"></textarea></div>
        <div><h4 style="color:var(--proalim)">Oportunidades</h4><textarea id="foda-o" class="input" rows="5" placeholder="Una por línea"></textarea></div>
        <div><h4 style="color:var(--amber)">Amenazas</h4><textarea id="foda-a" class="input" rows="5" placeholder="Una por línea"></textarea></div>
      </div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcFoda()">Generar estrategias</button></div><div id="foda-result" style="margin-top:1rem"></div>`;
    },
    _calcFoda() {
      const f=this._s('foda-f').split('\n').filter(x=>x.trim());
      const d=this._s('foda-d').split('\n').filter(x=>x.trim());
      const o=this._s('foda-o').split('\n').filter(x=>x.trim());
      const a=this._s('foda-a').split('\n').filter(x=>x.trim());
      document.getElementById('foda-result').innerHTML=`<div class="card"><div class="card-title">FODA</div>
      <div class="grid-2">
        <div class="stat-card lacteo"><div class="stat-label">Fortalezas</div><div class="stat-val lacteo">${f.length}</div></div>
        <div class="stat-card" style="background:var(--danger-pale)"><div class="stat-label">Debilidades</div><div class="stat-val" style="color:var(--danger)">${d.length}</div></div>
        <div class="stat-card proalim"><div class="stat-label">Oportunidades</div><div class="stat-val proalim">${o.length}</div></div>
        <div class="stat-card" style="background:var(--amber-pale)"><div class="stat-label">Amenazas</div><div class="stat-val" style="color:var(--amber)">${a.length}</div></div>
      </div>
      <h4 style="margin-top:1rem">Estrategias FO</h4><div class="callout callout-ok">${f.length&&o.length?`${f[0]} → ${o[0]}`:'Completa F y O'}</div>
      <h4>Estrategias DO</h4><div class="callout callout-warn">${d.length&&o.length?`${o[0]} → resolver ${d[0]}`:'Completa D y O'}</div>
      <h4>Estrategias FA</h4><div class="callout callout-info">${f.length&&a.length?`${f[0]} → mitigar ${a[0]}`:'Completa F y A'}</div>
      <h4>Estrategias DA</h4><div class="callout callout-alert">${d.length&&a.length?`Evitar ${a[0]} mientras se resuelve ${d[0]}`:'Completa D y A'}</div></div>`;
    },
    riesgos(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Análisis de riesgos</div>
      <div class="field"><label>Proceso/producto</label><input type="text" id="ries-prod" class="input" placeholder="Ej: Línea queso fundido"></div>
      <div class="tbl-wrap"><table style="font-size:0.78rem"><thead><tr><th>Riesgo</th><th>P(1-5)</th><th>I(1-5)</th><th>Mitigación</th><th>Resp.</th></tr></thead><tbody id="ries-rows">
      ${[0,1,2,3].map(i=>`<tr><td><input type="text" id="ries-nombre-${i}" class="input" placeholder="Riesgo ${i+1}" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="ries-prob-${i}" class="input" value="3" min="1" max="5" style="font-size:0.72rem;padding:3px 5px;width:50px"></td><td><input type="number" id="ries-imp-${i}" class="input" value="3" min="1" max="5" style="font-size:0.72rem;padding:3px 5px;width:50px"></td><td><input type="text" id="ries-mit-${i}" class="input" placeholder="Plan" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="text" id="ries-resp-${i}" class="input" placeholder="Resp." style="font-size:0.72rem;padding:3px 5px"></td></tr>`).join('')}
      </tbody></table></div>
      <button class="btn btn-ghost btn-xs" style="margin-top:6px" onclick="CalcAnalisis._addRiesgo()">+ Añadir</button>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcRiesgos()">Evaluar</button></div><div id="ries-result" style="margin-top:1rem"></div>`;
    },
    _addRiesgo() {
      const tb=document.getElementById('ries-rows'); const i=this._riesgoCount++;
      const tr=document.createElement('tr');
      tr.innerHTML=`<td><input type="text" id="ries-nombre-${i}" class="input" placeholder="Riesgo" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="ries-prob-${i}" class="input" value="3" min="1" max="5" style="font-size:0.72rem;padding:3px 5px;width:50px"></td><td><input type="number" id="ries-imp-${i}" class="input" value="3" min="1" max="5" style="font-size:0.72rem;padding:3px 5px;width:50px"></td><td><input type="text" id="ries-mit-${i}" class="input" placeholder="Mit." style="font-size:0.72rem;padding:3px 5px"></td><td><input type="text" id="ries-resp-${i}" class="input" placeholder="Resp." style="font-size:0.72rem;padding:3px 5px"></td>`;
      tb.appendChild(tr);
    },
    _calcRiesgos() {
      const rs=[];
      for(let i=0;i<this._riesgoCount;i++){
        const n=document.getElementById('ries-nombre-'+i)?.value.trim();
        if(!n)continue;
        const p=parseInt(document.getElementById('ries-prob-'+i)?.value||3);
        const im=parseInt(document.getElementById('ries-imp-'+i)?.value||3);
        const nv=p*im; const cl=nv>=15?'Alto':nv>=8?'Medio':'Bajo';
        const mt=document.getElementById('ries-mit-'+i)?.value||'';
        const rp=document.getElementById('ries-resp-'+i)?.value||'';
        rs.push({n,p,im,nv,cl,mt,rp});
      }
      const al=rs.filter(r=>r.cl==='Alto').length, me=rs.filter(r=>r.cl==='Medio').length, ba=rs.filter(r=>r.cl==='Bajo').length;
      document.getElementById('ries-result').innerHTML=`<div class="card"><div class="card-title">${rs.length} riesgos</div>
      <div class="grid-3">
        ${Utils.statCard('Altos',al,'inmediata','amber')}
        ${Utils.statCard('Medios',me,'plan','proalim')}
        ${Utils.statCard('Bajos',ba,'monitoreo','lacteo')}
      </div>
      <div class="tbl-wrap"><table><thead><tr><th>Riesgo</th><th>P</th><th>I</th><th>Nivel</th><th>Clase</th><th>Mit.</th></tr></thead><tbody>${rs.sort((a,b)=>b.nv-a.nv).map(r=>`<tr><td>${Utils.escapeHtml(r.n)}</td><td class="mono">${r.p}</td><td class="mono">${r.im}</td><td class="mono"><strong>${r.nv}</strong></td><td>${Utils.badge(r.cl,r.cl==='Alto'?'danger':r.cl==='Medio'?'warn':'ok')}</td><td class="text-xs">${Utils.escapeHtml(r.mt)}</td></tr>`).join('')}</tbody></table></div></div>`;
    },
    ishikawa(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Diagrama Ishikawa (6M)</div>
      <div class="field"><label>Problema (efecto)</label><input type="text" id="ish-problema" class="input" placeholder="Ej: Yogur con sinéresis"></div>
      <div class="grid-2" style="margin-top:1rem">
      ${['Mano de obra','Maquinaria','Material','Método','Medición','Medio ambiente'].map((cat,i)=>`<div class="card" style="padding:0.75rem;background:var(--surface-2)"><h4 style="color:var(--proalim);margin-bottom:0.5rem">${cat}</h4><textarea id="ish-${i}" class="input" rows="3" placeholder="Causas (una por línea)" style="font-size:0.78rem"></textarea></div>`).join('')}
      </div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcIshikawa()">Generar</button></div><div id="ish-result" style="margin-top:1rem"></div>`;
    },
    _calcIshikawa() {
      const p=this._s('ish-problema')||'(sin problema)';
      const cats=['Mano de obra','Maquinaria','Material','Método','Medición','Medio ambiente'];
      const cs=cats.map((c,i)=>({c,items:(this._s('ish-'+i)||'').split('\n').filter(x=>x.trim())}));
      const t=cs.reduce((s,c)=>s+c.items.length,0);
      document.getElementById('ish-result').innerHTML=`<div class="card"><div class="card-title">Ishikawa — ${Utils.escapeHtml(p)}</div>
      <p class="text-sm">${t} causas potenciales en 6 categorías.</p>
      <div class="grid-2" style="margin-top:1rem">${cs.map(c=>`<div class="callout callout-info"><span class="callout-title">${Utils.escapeHtml(c.c)} (${c.items.length})</span>${c.items.length?`<ul style="margin:4px 0 0 1rem;font-size:0.82rem">${c.items.map(i=>`<li>${Utils.escapeHtml(i)}</li>`).join('')}</ul>`:'<span class="text-xs text-muted">Sin causas</span>'}</div>`).join('')}</div></div>`;
    },
    '5-por-que'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">5 Por Qué — Causa raíz</div>
      <div class="field"><label>Problema inicial</label><input type="text" id="pq-problema" class="input" placeholder="Ej: pH fuera de rango"></div>
      ${[0,1,2,3,4].map(i=>`<div class="grid-2" style="gap:6px;margin-bottom:6px"><input type="text" id="pq-pregunta-${i}" class="input" placeholder="¿Por qué...?" readonly style="font-size:0.8rem;padding:5px 8px;background:var(--surface-2)"><input type="text" id="pq-respuesta-${i}" class="input" placeholder="Respuesta" style="font-size:0.8rem;padding:5px 8px" oninput="CalcAnalisis._updatePQ()"></div>`).join('')}
      <div class="field"><label>Causa raíz</label><input type="text" id="pq-causa" class="input" readonly style="background:var(--proalim-pale)"></div>
      <div class="field"><label>Solución propuesta</label><textarea id="pq-solucion" class="input" rows="3" placeholder="Acción correctiva"></textarea></div>
      <button class="btn btn-primary" onclick="CalcAnalisis._calc5PorQue()">Documentar</button></div><div id="pq-result" style="margin-top:1rem"></div>`;
      this._updatePQ();
    },
    _updatePQ() {
      const p=this._s('pq-problema')||'(problema)';
      document.getElementById('pq-pregunta-0').value=`¿Por qué ocurre: ${p}?`;
      for(let i=1;i<5;i++){const pv=document.getElementById('pq-respuesta-'+(i-1)).value;document.getElementById('pq-pregunta-'+i).value=pv?`¿Por qué ${pv}?`:'(responde anterior)';}
      document.getElementById('pq-causa').value=document.getElementById('pq-respuesta-4').value||'(responde 5 preguntas)';
    },
    _calc5PorQue() {
      const p=this._s('pq-problema'),c=this._s('pq-causa'),s=this._s('pq-solucion');
      const rs=[]; for(let i=0;i<5;i++){const r=document.getElementById('pq-respuesta-'+i).value;if(r)rs.push({q:document.getElementById('pq-pregunta-'+i).value,r});}
      document.getElementById('pq-result').innerHTML=`<div class="card"><div class="card-title">5 Por Qué</div>
      <div class="callout callout-info"><span class="callout-title">Problema</span>${Utils.escapeHtml(p||'—')}</div>
      <h4 style="margin-top:1rem">Cadena causal</h4>
      <ol style="margin-left:1.5rem">${rs.map(r=>`<li style="margin-bottom:0.5rem"><strong>${Utils.escapeHtml(r.q)}</strong><br><span class="text-sm">${Utils.escapeHtml(r.r)}</span></li>`).join('')}</ol>
      <div class="callout callout-ok" style="margin-top:1rem"><span class="callout-title">Causa raíz</span>${Utils.escapeHtml(c||'—')}</div>
      <div class="callout callout-warn"><span class="callout-title">Solución</span>${Utils.escapeHtml(s||'—')}</div></div>`;
    },
    pareto(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Pareto 80/20</div>
      <div id="par-rows">${[{c:'Derrame dosificación',v:420},{c:'Error pesado',v:310},{c:'MP fuera spec',v:180},{c:'Falla equipo',v:150},{c:'Contaminación',v:90},{c:'Error etiquetado',v:60},{c:'Retraso proveedor',v:45},{c:'Capacitación',v:30},{c:'Otros',v:15},{c:'Ajuste proceso',v:10}].map((r,i)=>`<div class="grid-2" style="gap:6px;margin-bottom:6px"><input type="text" id="par-cat-${i}" class="input" value="${r.c}" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="par-val-${i}" class="input" value="${r.v}" style="font-size:0.8rem;padding:5px 8px"></div>`).join('')}</div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcPareto()">Calcular</button></div><div id="par-result" style="margin-top:1rem"></div>`;
    },
    _calcPareto() {
      const it=[];
      for(let i=0;i<this._paretoCount;i++){const c=document.getElementById('par-cat-'+i)?.value.trim();const v=parseFloat(document.getElementById('par-val-'+i)?.value||0);if(c&&v>0)it.push({c,v});}
      it.sort((a,b)=>b.v-a.v);
      const t=it.reduce((s,i)=>s+i.v,0); let ac=0;
      it.forEach(i=>{ac+=i.v;i.pct=(i.v/t)*100;i.acp=(ac/t)*100;i.pri=i.acp<=80;});
      const pr=it.filter(i=>i.pri);
      document.getElementById('par-result').innerHTML=`<div class="card"><div class="card-title">${pr.length} causas prioritarias (80/20)</div>
      <div class="grid-3">
        ${Utils.statCard('Total',this._fmt(t),`${it.length} cat.`,'proalim')}
        ${Utils.statCard('Prioritarias',pr.length,this._fmt(pr.reduce((s,i)=>s+i.v,0))+' casos','amber')}
        ${Utils.statCard('% total',this._fmt(pr.reduce((s,i)=>s+i.pct,0),1)+'%','acumulado','lacteo')}
      </div>
      <div class="tbl-wrap"><table><thead><tr><th>Categoría</th><th>Valor</th><th>%</th><th>Acum</th><th>Prior</th></tr></thead><tbody>${it.map(i=>`<tr ${i.pri?'style="background:var(--amber-pale);font-weight:600"':''}><td>${Utils.escapeHtml(i.c)}</td><td class="mono">${this._fmt(i.v)}</td><td class="mono">${this._fmt(i.pct,1)}%</td><td class="mono">${this._fmt(i.acp,1)}%</td><td>${i.pri?Utils.badge('Sí','warn'):Utils.badge('No','pending')}</td></tr>`).join('')}</tbody></table></div></div>`;
    },
    benchmarking(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Benchmarking</div>
      <div class="tbl-wrap"><table style="font-size:0.78rem"><thead><tr><th>Indicador</th><th>Actual</th><th>Estándar</th><th>Mejor</th></tr></thead><tbody>
      ${[{i:'Rendimiento %',a:0.92,e:0.95,m:0.97},{i:'Merma %',a:0.025,e:0.02,m:0.015},{i:'Costo/u',a:0.58,e:0.52,m:0.45},{i:'Tiempo ciclo (h)',a:4.5,e:4,m:3.5},{i:'Cumpl entregas %',a:0.90,e:0.95,m:0.99},{i:'No conformidades',a:3,e:2,m:0},{i:'Consumo kWh/kg',a:0.38,e:0.32,m:0.25},{i:'Satisfacción (1-5)',a:4.1,e:4.5,m:4.8}].map((r,i)=>`<tr><td><input type="text" id="bench-ind-${i}" class="input" value="${r.i}" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="bench-act-${i}" class="input" value="${r.a}" step="0.001" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="bench-est-${i}" class="input" value="${r.e}" step="0.001" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="bench-mejor-${i}" class="input" value="${r.m}" step="0.001" style="font-size:0.72rem;padding:3px 5px"></td></tr>`).join('')}
      </tbody></table></div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcBench()">Comparar</button></div><div id="bench-result" style="margin-top:1rem"></div>`;
    },
    _calcBench() {
      const it=[];
      for(let i=0;i<this._benchCount;i++){
        const ind=document.getElementById('bench-ind-'+i)?.value.trim();
        const a=parseFloat(document.getElementById('bench-act-'+i)?.value||0);
        const e=parseFloat(document.getElementById('bench-est-'+i)?.value||0);
        const m=parseFloat(document.getElementById('bench-mejor-'+i)?.value||0);
        if(ind){const b=a-e;const pe=(a/e)*100;const men=/merma|costo|tiempo|no conform|consumo/i.test(ind);const cu=men?a<=e:a>=e;it.push({ind,a,e,m,b,pe,cu});}
      }
      const cu=it.filter(i=>i.cu).length;
      document.getElementById('bench-result').innerHTML=`<div class="card"><div class="card-title">${cu}/${it.length} cumplen</div>
      <div class="grid-2">
        ${Utils.statCard('Cumplen',cu,'OK','lacteo')}
        ${Utils.statCard('Mejorar',it.length-cu,'plan','amber')}
      </div>
      <div class="tbl-wrap"><table><thead><tr><th>Indicador</th><th>Actual</th><th>Estándar</th><th>Mejor</th><th>Brecha</th><th>Estado</th></tr></thead><tbody>${it.map(i=>`<tr><td>${Utils.escapeHtml(i.ind)}</td><td class="mono">${this._fmt(i.a,3)}</td><td class="mono">${this._fmt(i.e,3)}</td><td class="mono">${this._fmt(i.m,3)}</td><td class="mono ${i.b>0?'text-danger':'text-ok'}">${i.b>0?'+':''}${this._fmt(i.b,3)}</td><td>${Utils.badge(i.cu?'Cumple':'Mejorar',i.cu?'ok':'warn')}</td></tr>`).join('')}</tbody></table></div></div>`;
    },
    kpis(c) {
      const data=[
        {cat:'Producción',kpi:'Volumen L/mes',meta:50000,act:47500},
        {cat:'Producción',kpi:'Cumpl Plan %',meta:1,act:0.95},
        {cat:'Calidad',kpi:'Rendim Prom %',meta:0.95,act:0.93},
        {cat:'Calidad',kpi:'Lotes NC %',meta:0.02,act:0.03},
        {cat:'Costos',kpi:'Costo/L USD',meta:0.55,act:0.58},
        {cat:'Costos',kpi:'Costo Mermas USD',meta:300,act:324},
        {cat:'Seguridad',kpi:'Accidentes/mes',meta:0,act:0},
        {cat:'Seguridad',kpi:'Cumpl BPM %',meta:1,act:0.96},
        {cat:'Tiempo',kpi:'Tiempo Ciclo (h)',meta:4,act:4.3},
        {cat:'Tiempo',kpi:'Cumpl Plazos %',meta:0.98,act:0.94},
        {cat:'Eficiencia',kpi:'Efic Global %',meta:1,act:0.97},
        {cat:'Eficiencia',kpi:'Productividad kg/h/p',meta:60,act:55}
      ];
      c.innerHTML=`<div class="card"><div class="card-title">Panel KPIs — 12 indicadores</div>
      <div class="tbl-wrap"><table style="font-size:0.78rem"><thead><tr><th>Cat</th><th>KPI</th><th>Meta</th><th>Actual</th></tr></thead><tbody>
      ${data.map((r,i)=>`<tr><td>${Utils.escapeHtml(r.cat)}</td><td>${Utils.escapeHtml(r.kpi)}</td><td><input type="number" id="kpi-meta-${i}" class="input" value="${r.meta}" step="0.001" style="font-size:0.72rem;padding:3px 5px;width:80px"></td><td><input type="number" id="kpi-act-${i}" class="input" value="${r.act}" step="0.001" style="font-size:0.72rem;padding:3px 5px;width:80px"></td></tr>`).join('')}
      </tbody></table></div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcAnalisis._calcKPIs()">Evaluar</button></div><div id="kpi-result" style="margin-top:1rem"></div>`;
      this._kpiData=data;
    },
    _calcKPIs() {
      const it=[];
      for(let i=0;i<this._kpiCount;i++){
        const d=this._kpiData[i]||{};
        const meta=parseFloat(document.getElementById('kpi-meta-'+i)?.value||0);
        const act=parseFloat(document.getElementById('kpi-act-'+i)?.value||0);
        const nom=d.kpi||`KPI ${i+1}`;
        const men=/no conforme|costo|merma|accidentes|tiempo ciclo/i.test(nom);
        const pct=meta>0?(men?(meta/act)*100:(act/meta)*100):100;
        let al='OK'; if(pct<80)al='CRÍTICO'; else if(pct<95)al='ATENCIÓN';
        it.push({cat:d.cat,nom,meta,act,pct,al});
      }
      const cr=it.filter(i=>i.al==='CRÍTICO').length,at=it.filter(i=>i.al==='ATENCIÓN').length,ok=it.filter(i=>i.al==='OK').length;
      document.getElementById('kpi-result').innerHTML=`<div class="card"><div class="card-title">Panel KPI</div>
      <div class="grid-3">
        ${Utils.statCard('OK',ok,'cumplen','lacteo')}
        ${Utils.statCard('Atención',at,'monitorear','amber')}
        ${Utils.statCard('Crítico',cr,'acción','danger')}
      </div>
      <div class="tbl-wrap"><table><thead><tr><th>Cat</th><th>KPI</th><th>Meta</th><th>Actual</th><th>%</th><th>Alerta</th></tr></thead><tbody>${it.map(i=>`<tr><td class="text-xs">${Utils.escapeHtml(i.cat)}</td><td>${Utils.escapeHtml(i.nom)}</td><td class="mono">${this._fmt(i.meta,3)}</td><td class="mono">${this._fmt(i.act,3)}</td><td class="mono">${this._fmt(i.pct,1)}%</td><td>${Utils.badge(i.al,i.al==='OK'?'ok':i.al==='ATENCIÓN'?'warn':'danger')}</td></tr>`).join('')}</tbody></table></div></div>`;
    }
  }
};
// Shim: exponer métodos _calc* de _renderers al nivel superior
for (const _k in CalcAnalisis._renderers) { if (_k.startsWith('_')) CalcAnalisis[_k] = CalcAnalisis._renderers[_k]; }
