/* Keif Organics · calcs/advanced.js — 7 calculadoras avanzadas */
const CalcAdvanced = {
  LIST: [
    { id: 'ida-escenarios', num: 11, title: 'IDA con escenarios P/M/Crítico', desc: 'Ingesta diaria con 3 escenarios', cat: 'avanzada' },
    { id: 'formulador-inverso', num: 12, title: 'Formulador inverso', desc: 'Sugiere aditivos según producto+textura', cat: 'avanzada' },
    { id: 'sustituciones', num: 13, title: 'Sustitución inteligente', desc: 'Recomienda alternativas con factor', cat: 'avanzada' },
    { id: 'escalamiento-equipos', num: 14, title: 'Escalamiento con equipos', desc: 'Lab→Piloto→Prod con ajustes', cat: 'avanzada' },
    { id: 'vida-util-q10', num: 15, title: 'Arrhenius + Q10', desc: 'Predicción dual con promedio', cat: 'avanzada' },
    { id: 'optimizacion', num: 16, title: 'Optimización por costo', desc: '3 escenarios de reducción', cat: 'avanzada' },
    { id: 'compatibilidad-10', num: 17, title: 'Compatibilidad 10×10', desc: 'Matriz 10 aditivos con scoring', cat: 'avanzada' }
  ],
  _v(id) { const el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; },
  _s(id) { const el = document.getElementById(id); return el ? el.value : ''; },
  _fmt(n, d=2) { if(n==null||isNaN(n))return'—'; return Number(n).toLocaleString('es-EC',{minimumFractionDigits:0,maximumFractionDigits:d}); },
  _saveHistory(id, e) { Storage.addCalcHistory('adv_'+id, e); },
  _renderHistory(id) {
    const t = document.getElementById('calc-history');
    if (!t) return;
    const h = Storage.getCalcHistory('adv_' + id);
    if (!h.length) { t.innerHTML = '<p class="text-muted text-sm">Sin historial</p>'; return; }
    t.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem"><span class="text-sm">${h.length} registros</span><button class="btn btn-ghost btn-xs" onclick="Storage.clearCalcHistory('adv_${id}')">Limpiar</button></div><div class="tbl-wrap"><table><thead><tr><th>Fecha</th><th>Resultado</th></tr></thead><tbody>${h.slice(0,10).map(x=>`<tr><td class="text-xs">${new Date(x.ts).toLocaleString('es-EC')}</td><td class="text-xs">${Utils.escapeHtml(x.summary||'')}</td></tr>`).join('')}</tbody></table></div>`;
  },
  _renderers: {
    'ida-escenarios'(c) {
      const opts = DB.aditivos.filter(a => a.ida_mg_kg_pc && a.ida_mg_kg_pc !== 'NE').slice(0, 15).map(a => `<option value="${a.ida_mg_kg_pc}">${a.nombre} (${a.e_europa})</option>`).join('');
      c.innerHTML = `<div class="card"><div class="card-title">IDA con escenarios P/M/Crítico</div>
      <div class="grid-2" style="margin-top:1rem"><div class="field"><label>Peso (kg)</label><input type="number" id="adv-peso" class="input" value="70"></div>
      <div class="field"><label>Aditivo</label><select id="adv-aditivo" class="input" onchange="document.getElementById('adv-ida').value=this.value">${opts}</select></div></div>
      <div class="field"><label>IDA ref (mg/kg)</label><input type="number" id="adv-ida" class="input" value="25"></div>
      <div class="field"><label>Consumo total (mg/día)</label><input type="number" id="adv-consumo" class="input" value="500"></div>
      <button class="btn btn-primary" onclick="CalcAdvanced._calcIDADv()">Calcular</button></div><div id="adv-ida-result" style="margin-top:1rem"></div>`;
    },
    _calcIDADv() {
      const p=this._v('adv-peso'), ida=this._v('adv-ida'), con=this._v('adv-consumo');
      const ip=p*ida;
      const esc=[{n:'Promedio',f:0.6},{n:'Máximo',f:1.0},{n:'Crítico',f:1.5}].map(e=>{const c=con*e.f;const pct=(c/ip)*100;let s='SEGURO';if(pct>100)s='PELIGRO';else if(pct>80)s='ALERTA';return{...e,c,pct,s};});
      document.getElementById('adv-ida-result').innerHTML=`<div class="card"><div class="card-title">3 escenarios</div>
      <div class="grid-3">${esc.map(r=>`<div class="stat-card ${r.s==='SEGURO'?'lacteo':r.s==='ALERTA'?'amber':''}"><div class="stat-label">${r.n}</div><div class="stat-val ${r.s==='SEGURO'?'lacteo':r.s==='ALERTA'?'amber':'proalim'}" style="font-size:1.4rem">${this._fmt(r.pct,1)}%</div><div class="stat-sub">${this._fmt(r.c)} mg · ${Utils.badge(r.s,r.s==='SEGURO'?'ok':r.s==='ALERTA'?'warn':'danger')}</div></div>`).join('')}</div>
      <div class="callout callout-info" style="margin-top:1rem"><span class="callout-title">IDA permitida</span>${p} kg × ${ida} mg/kg = <strong>${this._fmt(ip)} mg/día</strong></div></div>`;
      this._saveHistory('ida-escenarios',{summary:`${this._fmt(esc[1].pct,1)}% máx · ${esc[1].s}`});
    },
    'formulador-inverso'(c) {
      const reglas = [
        {producto:'Yogur',textura:'Baja',aditivo1:'Pectina',dosis1:1500,aditivo2:'',dosis2:0,vu:14},
        {producto:'Yogur',textura:'Media',aditivo1:'Pectina',dosis1:2000,aditivo2:'Goma Guar',dosis2:500,vu:21},
        {producto:'Yogur',textura:'Alta',aditivo1:'Carragenina',dosis1:1500,aditivo2:'Goma Guar',dosis2:1000,vu:28},
        {producto:'Queso Fresco',textura:'Baja',aditivo1:'Fosfato Disódico',dosis1:1500,vu:10},
        {producto:'Queso Fresco',textura:'Media',aditivo1:'Fosfato Disódico',dosis1:2000,aditivo2:'Ácido Cítrico',dosis2:500,vu:15},
        {producto:'Queso Fresco',textura:'Alta',aditivo1:'Fosfato Disódico',dosis1:2500,aditivo2:'Goma Xantana',dosis2:500,vu:20},
        {producto:'Helado',textura:'Baja',aditivo1:'Goma Guar',dosis1:1000,vu:90},
        {producto:'Helado',textura:'Media',aditivo1:'Goma Guar',dosis1:1200,aditivo2:'Lecitina Soya',dosis2:1500,vu:120},
        {producto:'Helado',textura:'Alta',aditivo1:'Carragenina',dosis1:1000,aditivo2:'Monoestearato',dosis2:2000,vu:150},
        {producto:'Leche Saborizada',textura:'Baja',aditivo1:'Carragenina',dosis1:500,vu:30},
        {producto:'Leche Saborizada',textura:'Media',aditivo1:'Carragenina',dosis1:800,aditivo2:'Goma Xantana',dosis2:300,vu:45},
        {producto:'Leche Saborizada',textura:'Alta',aditivo1:'Carragenina',dosis1:1200,aditivo2:'Pectina',dosis2:500,vu:60}
      ];
      c.innerHTML = `<div class="card"><div class="card-title">Formulador inverso</div>
      <div class="grid-3" style="margin-top:1rem">
        <div class="field"><label>Producto</label><select id="fi-producto" class="input">${[...new Set(reglas.map(r=>r.producto))].map(p=>`<option>${p}</option>`).join('')}</select></div>
        <div class="field"><label>Textura</label><select id="fi-textura" class="input"><option>Baja</option><option selected>Media</option><option>Alta</option></select></div>
        <div class="field"><label>Vida útil obj (días)</label><input type="number" id="fi-vu" class="input" value="21"></div>
      </div>
      <button class="btn btn-primary" onclick='CalcAdvanced._calcFormInv(${JSON.stringify(reglas).replace(/'/g,"\\'")})'>Sugerir</button></div><div id="fi-result" style="margin-top:1rem"></div>`;
    },
    _calcFormInv(reglas) {
      const p=this._s('fi-producto'), t=this._s('fi-textura'), vu=this._v('fi-vu');
      const r=reglas.find(x=>x.producto===p&&x.textura===t);
      if(!r){document.getElementById('fi-result').innerHTML=`<div class="callout callout-warn">No hay regla para ${p}-${t}.</div>`;return;}
      const cv=r.vu>=vu;
      document.getElementById('fi-result').innerHTML=`<div class="card"><div class="card-title">Formulación: ${Utils.escapeHtml(p)} ${Utils.escapeHtml(t)}</div>
      <div class="grid-2">
        ${Utils.statCard('Aditivo 1',Utils.escapeHtml(r.aditivo1),this._fmt(r.dosis1)+' mg/kg','proalim')}
        ${r.aditivo2?Utils.statCard('Aditivo 2',Utils.escapeHtml(r.aditivo2),this._fmt(r.dosis2)+' mg/kg','lacteo'):Utils.statCard('Aditivo 2','—','no requerido','amber')}
        ${Utils.statCard('Vida útil',r.vu+' días',cv?'cumple':'menor al obj',cv?'lacteo':'amber')}
        ${Utils.statCard('Objetivo',vu+' días',cv?'✓':'revisar','proalim')}
      </div></div>`;
      this._saveHistory('formulador-inverso',{summary:`${p} ${t} → ${r.aditivo1}+${r.aditivo2||'—'}`});
    },
    sustituciones(c) {
      const sust = [
        {o:'Carragenina',a:'Goma Guar',f:1.3,p:'Ajustar mezclado +10%',s:'Textura menos firme',c:-0.15},
        {o:'Carragenina',a:'Pectina',f:0.9,p:'Ajustar pH',s:'Textura similar',c:0.10},
        {o:'Goma Xantana',a:'Goma Guar',f:1.1,p:'Sin cambios',s:'Menos viscosidad',c:-0.08},
        {o:'Fosfato Disódico',a:'Ácido Cítrico',f:1.5,p:'Ajustar gradual',s:'Más ácido',c:-0.20},
        {o:'Sorbato K',a:'Benzoato Na',f:0.8,p:'Verificar pH<4.5',s:'Sin cambio',c:-0.30},
        {o:'Benzoato Na',a:'Sorbato K',f:1.2,p:'Sin cambios',s:'Sin cambio',c:0.40},
        {o:'Lecitina Soya',a:'Monoestearato',f:0.9,p:'Más agitación',s:'Más cremoso',c:0.10},
        {o:'Pectina',a:'Carragenina',f:1.1,p:'Ajustar temp gel',s:'Más firme',c:0.18},
        {o:'Goma Guar',a:'Goma Xantana',f:0.9,p:'Sin cambios',s:'Más estable térmicamente',c:0.09},
        {o:'Ácido Cítrico',a:'Fosfato Disódico',f:0.65,p:'Ajustar gradual',s:'Menos ácido',c:0.25}
      ];
      c.innerHTML = `<div class="card"><div class="card-title">Sustitución inteligente</div>
      <div class="field"><label>Aditivo a sustituir</label><select id="sust-original" class="input">${[...new Set(sust.map(s=>s.o))].map(o=>`<option>${o}</option>`).join('')}</select></div>
      <button class="btn btn-primary" onclick='CalcAdvanced._calcSust(${JSON.stringify(sust).replace(/'/g,"\\'")})'>Buscar</button></div><div id="sust-result" style="margin-top:1rem"></div>`;
    },
    _calcSust(sust) {
      const o=this._s('sust-original');
      const alts=sust.filter(s=>s.o===o);
      document.getElementById('sust-result').innerHTML=`<div class="card"><div class="card-title">Alternativas para ${Utils.escapeHtml(o)}</div>
      <div class="tbl-wrap"><table><thead><tr><th>Alternativa</th><th>Factor</th><th>Proceso</th><th>Sensorial</th><th>ΔCosto</th></tr></thead><tbody>
      ${alts.map(a=>`<tr><td><strong>${Utils.escapeHtml(a.a)}</strong></td><td class="mono">${a.f}×</td><td class="text-xs">${Utils.escapeHtml(a.p)}</td><td class="text-xs">${Utils.escapeHtml(a.s)}</td><td class="mono ${a.c<0?'text-ok':'text-danger'}">${a.c>0?'+':''}${(a.c*100).toFixed(1)}%</td></tr>`).join('')}
      </tbody></table></div></div>`;
      this._saveHistory('sustituciones',{summary:`${o} → ${alts.length} alternativas`});
    },
    'escalamiento-equipos'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Escalamiento con equipos</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Vol. original (L)</label><input type="number" id="ee-vol-orig" class="input" value="5"></div>
        <div class="field"><label>Vol. objetivo (L)</label><input type="number" id="ee-vol-obj" class="input" value="1000"></div>
        <div class="field"><label>Eq. origen</label><select id="ee-orig" class="input"><option>Laboratorio</option><option>Planta Piloto</option><option>Producción</option></select></div>
        <div class="field"><label>Eq. destino</label><select id="ee-dest" class="input"><option>Laboratorio</option><option>Planta Piloto</option><option selected>Producción</option></select></div>
      </div>
      <div class="field"><label>Dosis original (mg/kg)</label><input type="number" id="ee-dosis" class="input" value="1000"></div>
      <button class="btn btn-primary" onclick="CalcAdvanced._calcEscEq()">Calcular</button></div><div id="ee-result" style="margin-top:1rem"></div>`;
    },
    _calcEscEq() {
      const vO=this._v('ee-vol-orig'),vObj=this._v('ee-vol-obj'),eO=this._s('ee-orig'),eD=this._s('ee-dest'),d=this._v('ee-dosis');
      const f={'Laboratorio-Planta Piloto':1.05,'Laboratorio-Producción':1.12,'Planta Piloto-Producción':1.08,'Laboratorio-Laboratorio':1,'Planta Piloto-Planta Piloto':1,'Producción-Producción':1};
      const k=`${eO}-${eD}`; const aj=f[k]||1; const fb=vObj/vO; const ff=fb*aj; const da=d*(2-aj);
      const val=ff>50?'Riesgo alto':ff>10?'Riesgo medio':'Riesgo bajo';
      document.getElementById('ee-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="grid-2">
        ${Utils.statCard('Combinación',Utils.escapeHtml(k),`${eO}→${eD}`,'proalim')}
        ${Utils.statCard('Factor ajuste',this._fmt(aj,3),'según tabla','amber')}
        ${Utils.statCard('Factor final',this._fmt(ff,2)+'×',`${this._fmt(fb,2)}×${aj}`,'lacteo')}
        ${Utils.statCard('Dosis ajustada',this._fmt(da)+' mg/kg','recomendada','proalim')}
      </div>
      <div class="callout callout-${ff>50?'alert':ff>10?'warn':'ok'}" style="margin-top:1rem">${val}</div>
      <h4 style="margin-top:1rem">Tabla factores</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Combinación</th><th>Factor</th></tr></thead><tbody>${Object.entries(f).map(([k2,v])=>`<tr ${k2===k?'style="background:var(--proalim-pale);font-weight:600"':''}><td>${Utils.escapeHtml(k2)}</td><td class="mono">${v}</td></tr>`).join('')}</tbody></table></div></div>`;
      this._saveHistory('escalamiento-equipos',{summary:`${k}: ${this._fmt(ff,2)}×`});
    },
    'vida-util-q10'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Arrhenius + Q10</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Vida útil ref (días)</label><input type="number" id="vq-ref" class="input" value="60"></div>
        <div class="field"><label>T° ref (°C)</label><input type="number" id="vq-tref" class="input" value="4" step="0.1"></div>
        <div class="field"><label>T° almac. (°C)</label><input type="number" id="vq-talm" class="input" value="25" step="0.1"></div>
        <div class="field"><label>Ea (kJ/mol)</label><input type="number" id="vq-ea" class="input" value="75" step="0.1"></div>
        <div class="field"><label>Q10</label><input type="number" id="vq-q10" class="input" value="2.5" step="0.1"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcAdvanced._calcVUQ10()">Calcular</button></div><div id="vq-result" style="margin-top:1rem"></div>`;
    },
    _calcVUQ10() {
      const r=this._v('vq-ref'),tr=this._v('vq-tref'),ta=this._v('vq-talm'),ea=this._v('vq-ea'),q=this._v('vq-q10');
      const R=8.314,trK=tr+273.15,taK=ta+273.15;
      const fa=Math.exp((ea*1000/R)*(1/trK-1/taK));
      const fq=Math.pow(q,(ta-tr)/10);
      const va=r/fa, vq=r/fq, vp=(va+vq)/2;
      document.getElementById('vq-result').innerHTML=`<div class="card"><div class="card-title">Comparación Arrhenius vs Q10</div>
      <div class="grid-3">
        ${Utils.statCard('Arrhenius',this._fmt(va,1)+' días',`FA=${this._fmt(fa,3)}`,'proalim')}
        ${Utils.statCard('Q10',this._fmt(vq,1)+' días',`FA=${this._fmt(fq,3)}`,'amber')}
        ${Utils.statCard('Promedio',this._fmt(vp,1)+' días','recomendado','lacteo')}
      </div>
      <div class="callout callout-info" style="margin-top:1rem"><span class="callout-title">Fórmulas</span>FA_arr = exp[(Ea/R)×(1/T_ref - 1/T_alm)]<br>FA_q10 = Q10^((T_alm-T_ref)/10)</div></div>`;
      this._saveHistory('vida-util-q10',{summary:`Arr ${this._fmt(va,1)}d · Q10 ${this._fmt(vq,1)}d · prom ${this._fmt(vp,1)}d`});
    },
    optimizacion(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Optimización por costo</div>
      <p class="text-sm text-muted">3 escenarios: A) reducir 10%, B) sustituir 15%, C) dosis mínima.</p>
      <h4>Fórmula actual</h4>
      <div id="opt-rows">
        <div class="grid-3" style="gap:6px"><input type="text" id="opt-ad-0" class="input" value="Carragenina" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-dosis-0" class="input" value="1500" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-precio-0" class="input" value="15.8" step="0.01" style="font-size:0.8rem;padding:5px 8px"></div>
        <div class="grid-3" style="gap:6px;margin-top:6px"><input type="text" id="opt-ad-1" class="input" value="Fosfato Disódico" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-dosis-1" class="input" value="2000" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-precio-1" class="input" value="6.9" step="0.01" style="font-size:0.8rem;padding:5px 8px"></div>
        <div class="grid-3" style="gap:6px;margin-top:6px"><input type="text" id="opt-ad-2" class="input" value="Sorbato K" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-dosis-2" class="input" value="800" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-precio-2" class="input" value="8.5" step="0.01" style="font-size:0.8rem;padding:5px 8px"></div>
      </div>
      <button class="btn btn-ghost btn-xs" style="margin-top:6px" onclick="CalcAdvanced._addOptRow()">+ Añadir</button>
      <div class="field" style="margin-top:1rem"><label>Costo máx obj (USD/kg)</label><input type="number" id="opt-objetivo" class="input" value="0.045" step="0.001"></div>
      <button class="btn btn-primary" onclick="CalcAdvanced._calcOptimizacion()">Optimizar</button></div><div id="opt-result" style="margin-top:1rem"></div>`;
    },
    _optRowCount: 3,
    _addOptRow() {
      const c=document.getElementById('opt-rows'); const i=this._optRowCount++;
      const d=document.createElement('div'); d.className='grid-3'; d.style.gap='6px'; d.style.marginTop='6px';
      d.innerHTML=`<input type="text" id="opt-ad-${i}" class="input" placeholder="Aditivo" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-dosis-${i}" class="input" placeholder="0" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="opt-precio-${i}" class="input" placeholder="0" step="0.01" style="font-size:0.8rem;padding:5px 8px">`;
      c.appendChild(d);
    },
    _calcOptimizacion() {
      const items=[]; let ca=0;
      for(let i=0;i<this._optRowCount;i++){
        const ad=document.getElementById('opt-ad-'+i)?.value.trim();
        const d=parseFloat(document.getElementById('opt-dosis-'+i)?.value||0);
        const p=parseFloat(document.getElementById('opt-precio-'+i)?.value||0);
        if(ad&&d>0&&p>0){const c=d/1000000*p*1000;items.push({ad,d,p,c});ca+=c;}
      }
      const obj=this._v('opt-objetivo');
      const mc=items.reduce((m,i)=>i.c>m.c?i:m,items[0]);
      const ea=ca-mc.c*0.1, eb=ca-mc.c*0.15, ec=ca*0.8;
      const esc=[{n:'A',d:'Reducir 10% más costoso',c:ea,cum:ea<=obj},{n:'B',d:'Sustituir 15% más caro',c:eb,cum:eb<=obj},{n:'C',d:'Dosis mínima reg.',c:ec,cum:ec<=obj}];
      const mejor=esc.filter(e=>e.cum).sort((a,b)=>a.c-b.c)[0];
      document.getElementById('opt-result').innerHTML=`<div class="card"><div class="card-title">Optimización</div>
      <div class="grid-2">
        ${Utils.statCard('Costo actual','$'+this._fmt(ca,4)+'/kg',`${items.length} aditivos`,'amber')}
        ${Utils.statCard('Objetivo','$'+this._fmt(obj,4)+'/kg','máximo','proalim')}
        ${Utils.statCard('Más caro',Utils.escapeHtml(mc.ad),'$'+this._fmt(mc.c,4)+'/kg','amber')}
        ${Utils.statCard('Mejor esc.',mejor?'Esc '+mejor.n:'Ninguno',mejor?'$'+this._fmt(mejor.c,4)+'/kg':'revisar',mejor?'lacteo':'amber')}
      </div>
      <h4 style="margin-top:1rem">Escenarios</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Esc</th><th>Desc</th><th>Costo</th><th>Ahorro</th><th>Cumple</th></tr></thead><tbody>
      ${esc.map(e=>`<tr><td><strong>${e.n}</strong></td><td class="text-xs">${Utils.escapeHtml(e.d)}</td><td class="mono">$${this._fmt(e.c,4)}</td><td class="mono text-ok">${this._fmt((ca-e.c)/ca*100,1)}%</td><td>${e.cum?Utils.badge('Sí','ok'):Utils.badge('No','danger')}</td></tr>`).join('')}
      </tbody></table></div></div>`;
      this._saveHistory('optimizacion',{summary:`Actual $${this._fmt(ca,4)} → mejor $${this._fmt(mejor?mejor.c:0,4)}`});
    },
    'compatibilidad-10'(c) {
      const m=[
        ['N/A','Comp','Comp','Comp','Comp','Comp','Comp','Prec','Comp','Comp'],
        ['Comp','N/A','Prec','Comp','Comp','Comp','Comp','Comp','Comp','Comp'],
        ['Comp','Prec','N/A','Inco','Comp','Comp','Comp','Comp','Comp','Comp'],
        ['Comp','Comp','Inco','N/A','Prec','Comp','Comp','Comp','Comp','Comp'],
        ['Comp','Comp','Comp','Prec','N/A','Comp','Comp','Comp','Comp','Comp'],
        ['Comp','Comp','Comp','Comp','Comp','N/A','Comp','Comp','Comp','Prec'],
        ['Comp','Comp','Comp','Comp','Comp','Comp','N/A','Comp','Prec','Comp'],
        ['Prec','Comp','Comp','Comp','Comp','Comp','Comp','N/A','Comp','Comp'],
        ['Comp','Comp','Comp','Comp','Comp','Comp','Prec','Comp','N/A','Comp'],
        ['Comp','Comp','Comp','Comp','Comp','Prec','Comp','Comp','Comp','N/A']
      ];
      const n=['Sorbato K','Xantana','Carragenina','Fosfato','Cítrico','Lecitina','Pectina','Benzoato','Guar','Monoest.'];
      c.innerHTML=`<div class="card"><div class="card-title">Matriz compatibilidad 10×10</div>
      <div class="tbl-wrap" style="margin-top:1rem"><table style="font-size:0.72rem"><thead><tr><th></th>${n.map(x=>`<th style="writing-mode:vertical-lr;transform:rotate(180deg);padding:4px 2px">${Utils.escapeHtml(x)}</th>`).join('')}</tr></thead><tbody>
      ${m.map((row,i)=>`<tr><td style="font-weight:600;background:var(--surface-2)">${Utils.escapeHtml(n[i])}</td>${row.map(v=>{let bg='#fff',c='';if(v==='Comp'){bg='var(--lacteo-pale)';c='var(--lacteo-2)';}else if(v==='Prec'){bg='var(--amber-pale)';c='var(--amber)';}else if(v==='Inco'){bg='var(--danger-pale)';c='var(--danger)';}else{bg='var(--surface-3)';c='var(--ink-3)';}return `<td style="text-align:center;padding:4px 2px;background:${bg};color:${c};font-size:0.7rem">${v==='N/A'?'—':v}</td>`;}).join('')}</tr>`).join('')}
      </tbody></table></div>
      <div style="display:flex;gap:1rem;margin-top:1rem;flex-wrap:wrap"><span class="badge badge-ok">Compatible</span><span class="badge badge-amber">Precaución</span><span class="badge badge-danger">Incompatible</span></div>
      <div class="callout callout-warn" style="margin-top:1rem">Matriz ILUSTRATIVA. No reemplaza pruebas de laboratorio.</div></div>`;
      this._saveHistory('compatibilidad-10',{summary:'Matriz 10×10 mostrada'});
    }
  }
};
// Shim: exponer métodos _calc* de _renderers al nivel superior
for (const _k in CalcAdvanced._renderers) { if (_k.startsWith('_')) CalcAdvanced[_k] = CalcAdvanced._renderers[_k]; }
