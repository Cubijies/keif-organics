/* Keif Organics · calcs/operativas.js — 8 herramientas operativas */
const CalcOperativas = {
  LIST: [
    { id: 'batch', num: 18, title: 'Calculadora de batch', desc: 'Lote de producción con masa, aditivo, costos', cat: 'operativa' },
    { id: 'mermas', num: 19, title: 'Mermas en planta', desc: 'Registro de mermas por producto/causa', cat: 'operativa' },
    { id: 'rendimiento-proc', num: 20, title: 'Rendimiento de proceso', desc: '14 KPIs: rendimiento, productividad, consumos', cat: 'operativa' },
    { id: 'planificador', num: 21, title: 'Planificador semanal', desc: 'Programación por día/línea/turno', cat: 'operativa' },
    { id: 'bitacora', num: 22, title: 'Bitácora de turno', desc: 'Recepción, pesado, dosificación, NC', cat: 'operativa' },
    { id: 'punto-equilibrio-avanzado', num: 23, title: 'Punto equilibrio avanzado', desc: 'Análisis con datos para gráfico', cat: 'operativa' },
    { id: 'generador-reportes', num: 24, title: 'Generador de reportes', desc: 'Genera reporte por período/producto', cat: 'operativa' },
    { id: 'configuracion', num: 25, title: 'Configuración central', desc: 'BD empresa, productos, parámetros', cat: 'operativa' }
  ],
  _v(id) { const el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; },
  _s(id) { const el = document.getElementById(id); return el ? el.value : ''; },
  _fmt(n, d=2) { if(n==null||isNaN(n))return'—'; return Number(n).toLocaleString('es-EC',{minimumFractionDigits:0,maximumFractionDigits:d}); },
  _saveHistory(id, e) { Storage.addCalcHistory('op_'+id, e); },
  _mermRowCount: 1,
  _planRowCount: 1,
  _renderers: {
    batch(c) {
      const pOpts = DB.productos.map(p => `<option value="${p.id}">${p.nombre}</option>`).join('');
      const aOpts = DB.aditivos.slice(0, 20).map(a => `<option value="${a.id}" data-dosis="${a.dosis_optima||1000}" data-pureza="${a.pureza_pct||100}" data-precio="${a.precio_nacionalizado_ec_usd_kg||0}">${a.nombre} (${a.e_europa||'-'})</option>`).join('');
      c.innerHTML = `<div class="card"><div class="card-title">Calculadora de batch</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Producto</label><select id="bat-producto" class="input">${pOpts}</select></div>
        <div class="field"><label>Volumen (L)</label><input type="number" id="bat-vol" class="input" value="1000"></div>
        <div class="field"><label>Densidad (kg/L)</label><input type="number" id="bat-dens" class="input" value="1.03" step="0.01"></div>
        <div class="field"><label>Aditivo principal</label><select id="bat-aditivo" class="input" onchange="CalcOperativas._autoBatch()">${aOpts}</select></div>
        <div class="field"><label>Dosis (mg/kg)</label><input type="number" id="bat-dosis" class="input" value="1000"></div>
        <div class="field"><label>Pureza (%)</label><input type="number" id="bat-pureza" class="input" value="100"></div>
        <div class="field"><label>Precio aditivo (USD/kg)</label><input type="number" id="bat-precio" class="input" value="8.5" step="0.01"></div>
        <div class="field"><label>Precio base (USD/L)</label><input type="number" id="bat-precio-base" class="input" value="0.55" step="0.01"></div>
        <div class="field"><label>Rendimiento (%)</label><input type="number" id="bat-rend" class="input" value="98"></div>
        <div class="field"><label>Merma (%)</label><input type="number" id="bat-merma" class="input" value="2"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcOperativas._calcBatch()">Calcular</button></div><div id="bat-result" style="margin-top:1rem"></div>`;
    },
    _autoBatch() {
      const sel=document.getElementById('bat-aditivo'); const o=sel.options[sel.selectedIndex];
      if(o){document.getElementById('bat-dosis').value=o.dataset.dosis||1000;document.getElementById('bat-pureza').value=o.dataset.pureza||100;document.getElementById('bat-precio').value=o.dataset.precio||8.5;}
    },
    _calcBatch() {
      const v=this._v('bat-vol'),d=this._v('bat-dens'),dos=this._v('bat-dosis'),pu=this._v('bat-pureza'),pr=this._v('bat-precio'),pb=this._v('bat-precio-base'),r=this._v('bat-rend'),m=this._v('bat-merma');
      const masa=v*d; const ca=(masa*dos/1000000)/(pu/100); const cca=ca*pr; const ccb=v*pb; const ct=cca+ccb; const vr=v*(r/100); const mk=masa*(m/100); const cpl=ct/vr;
      document.getElementById('bat-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="grid-2">
        ${Utils.statCard('Masa total',this._fmt(masa)+' kg','vol×dens','proalim')}
        ${Utils.statCard('Cantidad aditivo',this._fmt(ca,3)+' kg',`pureza ${pu}%`,'amber')}
        ${Utils.statCard('Costo aditivo','$'+this._fmt(cca),`@$${this._fmt(pr)}/kg`,'amber')}
        ${Utils.statCard('Costo base','$'+this._fmt(ccb),`@$${this._fmt(pb)}/L`,'proalim')}
        ${Utils.statCard('Costo total','$'+this._fmt(ct),'aditivo+base','lacteo')}
        ${Utils.statCard('Vol. real',this._fmt(vr)+' L',`${r}% rend`,'proalim')}
        ${Utils.statCard('Merma',this._fmt(mk)+' kg',`${m}%`,'amber')}
        ${Utils.statCard('Costo/L','$'+this._fmt(cpl,3)+'/L','unitario','lacteo')}
      </div></div>`;
      this._saveHistory('batch',{summary:`${this._fmt(v)}L · $${this._fmt(ct)} · $${this._fmt(cpl,3)}/L`});
    },
    mermas(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Mermas en planta</div>
      <div class="field"><label>Estándar merma (%)</label><input type="number" id="merm-est" class="input" value="2" step="0.1"></div>
      <div class="tbl-wrap"><table style="font-size:0.78rem"><thead><tr><th>Producto</th><th>Vol. ini (L)</th><th>Vol. fin (L)</th><th>Tipo</th><th>Causa</th><th></th></tr></thead><tbody id="merm-rows"><tr><td><input type="text" id="merm-prod-0" class="input" value="Yogur" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="merm-vi-0" class="input" value="1000" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="merm-vf-0" class="input" value="985" style="font-size:0.72rem;padding:3px 5px"></td><td><select id="merm-tipo-0" class="input" style="font-size:0.72rem;padding:3px 5px"><option>Derrame</option><option>Rechazo</option><option>Evaporación</option></select></td><td><select id="merm-causa-0" class="input" style="font-size:0.72rem;padding:3px 5px"><option>Error operador</option><option>Falla equipo</option><option>MP defectuosa</option></select></td><td><button class="btn btn-ghost btn-xs" onclick="CalcOperativas._addMermRow()">+</button></td></tr></tbody></table></div>
      <div class="field" style="margin-top:1rem"><label>Costo unitario (USD/L)</label><input type="number" id="merm-costo" class="input" value="0.55" step="0.01"></div>
      <button class="btn btn-primary" onclick="CalcOperativas._calcMermas()">Calcular</button></div><div id="merm-result" style="margin-top:1rem"></div>`;
    },
    _addMermRow() {
      const tb=document.getElementById('merm-rows'); const i=this._mermRowCount++;
      const tr=document.createElement('tr');
      tr.innerHTML=`<td><input type="text" id="merm-prod-${i}" class="input" placeholder="Producto" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="merm-vi-${i}" class="input" placeholder="0" style="font-size:0.72rem;padding:3px 5px"></td><td><input type="number" id="merm-vf-${i}" class="input" placeholder="0" style="font-size:0.72rem;padding:3px 5px"></td><td><select id="merm-tipo-${i}" class="input" style="font-size:0.72rem;padding:3px 5px"><option>Derrame</option><option>Rechazo</option><option>Evaporación</option></select></td><td><select id="merm-causa-${i}" class="input" style="font-size:0.72rem;padding:3px 5px"><option>Error operador</option><option>Falla equipo</option><option>MP defectuosa</option></select></td><td><button class="btn btn-danger btn-xs" onclick="this.closest('tr').remove()">×</button></td>`;
      tb.appendChild(tr);
    },
    _calcMermas() {
      const est=this._v('merm-est'),cu=this._v('merm-costo');
      const regs=[];
      for(let i=0;i<this._mermRowCount;i++){
        const p=document.getElementById('merm-prod-'+i)?.value.trim();
        const vi=parseFloat(document.getElementById('merm-vi-'+i)?.value||0);
        const vf=parseFloat(document.getElementById('merm-vf-'+i)?.value||0);
        const ca=document.getElementById('merm-causa-'+i)?.value||'';
        if(p&&vi>0){const ml=vi-vf;const mp=(ml/vi)*100;const mc=ml*cu;regs.push({p,vi,vf,ca,ml,mp,mc,cl:mp>est?'Anormal':'Normal'});}
      }
      const tl=regs.reduce((s,r)=>s+r.ml,0); const tc=regs.reduce((s,r)=>s+r.mc,0);
      const pc={}; regs.forEach(r=>{if(!pc[r.ca])pc[r.ca]={L:0,c:0};pc[r.ca].L+=r.ml;pc[r.ca].c+=r.mc;});
      document.getElementById('merm-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="grid-3">
        ${Utils.statCard('Total merma',this._fmt(tl)+' L',`${regs.length} registros`,'amber')}
        ${Utils.statCard('Costo total','$'+this._fmt(tc),`@$${this._fmt(cu)}/L`,'danger')}
        ${Utils.statCard('Estándar',est+'%','referencia','proalim')}
      </div>
      <h4 style="margin-top:1rem">Detalle</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Producto</th><th>Merma (L)</th><th>%</th><th>Costo</th><th>Clasif</th></tr></thead><tbody>${regs.map(r=>`<tr><td>${Utils.escapeHtml(r.p)}</td><td class="mono">${this._fmt(r.ml)}</td><td class="mono">${this._fmt(r.mp,2)}%</td><td class="mono">$${this._fmt(r.mc)}</td><td>${Utils.badge(r.cl,r.cl==='Normal'?'ok':'danger')}</td></tr>`).join('')}</tbody></table></div>
      <h4 style="margin-top:1rem">Por causa</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Causa</th><th>Merma (L)</th><th>Costo</th></tr></thead><tbody>${Object.entries(pc).map(([k,v])=>`<tr><td>${Utils.escapeHtml(k)}</td><td class="mono">${this._fmt(v.L)}</td><td class="mono">$${this._fmt(v.c)}</td></tr>`).join('')}</tbody></table></div></div>`;
      this._saveHistory('mermas',{summary:`${this._fmt(tl)}L · $${this._fmt(tc)}`});
    },
    'rendimiento-proc'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Rendimiento de proceso — KPIs</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Producto</label><input type="text" id="rp-prod" class="input" value="Yogur"></div>
        <div class="field"><label>MP (kg)</label><input type="number" id="rp-mp" class="input" value="1050"></div>
        <div class="field"><label>PT (kg)</label><input type="number" id="rp-pt" class="input" value="985"></div>
        <div class="field"><label>Tiempo (h)</label><input type="number" id="rp-tiempo" class="input" value="4"></div>
        <div class="field"><label>Personal</label><input type="number" id="rp-personal" class="input" value="3"></div>
        <div class="field"><label>Energía (kWh)</label><input type="number" id="rp-energia" class="input" value="344.8"></div>
        <div class="field"><label>Agua (L)</label><input type="number" id="rp-agua" class="input" value="1970"></div>
        <div class="field"><label>Estándar (%)</label><input type="number" id="rp-est" class="input" value="95"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcOperativas._calcRendProc()">Calcular</button></div><div id="rp-result" style="margin-top:1rem"></div>`;
    },
    _calcRendProc() {
      const mp=this._v('rp-mp'),pt=this._v('rp-pt'),t=this._v('rp-tiempo'),pe=this._v('rp-personal'),en=this._v('rp-energia'),ag=this._v('rp-agua'),est=this._v('rp-est');
      const r=(pt/mp)*100,pr=pt/t,pp=pt/(t*pe),ce=en/pt,ca=ag/pt,ef=(r/est)*100;
      document.getElementById('rp-result').innerHTML=`<div class="card"><div class="card-title">KPIs</div>
      <div class="grid-3">
        ${Utils.statCard('Rendimiento',this._fmt(r,2)+'%','PT/MP','proalim')}
        ${Utils.statCard('Productividad',this._fmt(pr)+' kg/h','PT/tiempo','lacteo')}
        ${Utils.statCard('Prod/pers',this._fmt(pp)+' kg/h/p','PT/(t×p)','lacteo')}
        ${Utils.statCard('Cons energía',this._fmt(ce,3)+' kWh/kg','energía/PT','amber')}
        ${Utils.statCard('Cons agua',this._fmt(ca,2)+' L/kg','agua/PT','amber')}
        ${Utils.statCard('Eficiencia',this._fmt(ef,1)+'%',`vs ${est}%`,ef>=95?'lacteo':'amber')}
      </div>
      <div class="callout callout-${ef>=95?'ok':ef>=90?'warn':'alert'}" style="margin-top:1rem">${ef>=95?'Óptimo':ef>=90?'Aceptable':'Crítico'}</div></div>`;
      this._saveHistory('rendimiento-proc',{summary:`${this._fmt(r,2)}% · ${this._fmt(ef,1)}% ef`});
    },
    planificador(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Planificador semanal</div>
      <div class="field"><label>Semana del</label><input type="date" id="plan-semana" class="input" value="2026-07-06"></div>
      <div class="tbl-wrap"><table style="font-size:0.72rem"><thead><tr><th>Producto</th><th>Línea</th><th>Lun</th><th>Mar</th><th>Mié</th><th>Jue</th><th>Vie</th><th>Sáb</th><th>Dom</th><th>Total</th></tr></thead><tbody id="plan-rows"><tr><td><input type="text" id="plan-prod-0" class="input" value="Yogur" style="font-size:0.68rem;padding:2px 4px"></td><td><input type="text" id="plan-linea-0" class="input" value="L1" style="font-size:0.68rem;padding:2px 4px;width:35px"></td>${['lun','mar','mie','jue','vie','sab','dom'].map(d=>`<td><input type="number" id="plan-${d}-0" class="input" value="${d==='sab'?'500':d==='dom'?'0':'1000'}" style="font-size:0.68rem;padding:2px 4px;width:50px"></td>`).join('')}<td><input type="text" id="plan-total-0" class="input" readonly style="font-size:0.68rem;padding:2px 4px;width:60px;background:var(--surface-2)"></td></tr></tbody></table></div>
      <div class="field" style="margin-top:1rem"><label>Densidad (kg/L)</label><input type="number" id="plan-dens" class="input" value="1.03" step="0.01"></div>
      <div class="field"><label>Dosis aditivo (mg/kg)</label><input type="number" id="plan-dosis" class="input" value="1500"></div>
      <button class="btn btn-primary" onclick="CalcOperativas._calcPlan()">Calcular</button></div><div id="plan-result" style="margin-top:1rem"></div>`;
    },
    _calcPlan() {
      const d=this._v('plan-dens'),dos=this._v('plan-dosis');
      const dias=['lun','mar','mie','jue','vie','sab','dom'];
      const ps=[]; let ts=0;
      for(let i=0;i<this._planRowCount;i++){
        const p=document.getElementById('plan-prod-'+i)?.value.trim();
        if(!p)continue;
        let tp=0; dias.forEach(d2=>{tp+=parseFloat(document.getElementById(`plan-${d2}-${i}`)?.value||0);});
        const ti=document.getElementById('plan-total-'+i); if(ti)ti.value=tp+' L';
        const mk=tp*d; const ak=(mk*dos)/1000000;
        ps.push({p,tL:tp,mk,ak}); ts+=tp;
      }
      const tm=ps.reduce((s,p)=>s+p.mk,0); const ta=ps.reduce((s,p)=>s+p.ak,0);
      document.getElementById('plan-result').innerHTML=`<div class="card"><div class="card-title">Planificación semanal</div>
      <div class="grid-3">
        ${Utils.statCard('Total semanal',this._fmt(ts)+' L',`${ps.length} productos`,'proalim')}
        ${Utils.statCard('MP necesaria',this._fmt(tm)+' kg',`dens ${d}`,'amber')}
        ${Utils.statCard('Aditivo',this._fmt(ta,2)+' kg',`dosis ${dos} mg/kg`,'lacteo')}
      </div>
      <h4 style="margin-top:1rem">Detalle</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Producto</th><th>Total (L)</th><th>MP (kg)</th><th>Aditivo (kg)</th></tr></thead><tbody>${ps.map(p=>`<tr><td>${Utils.escapeHtml(p.p)}</td><td class="mono">${this._fmt(p.tL)}</td><td class="mono">${this._fmt(p.mk)}</td><td class="mono">${this._fmt(p.ak,2)}</td></tr>`).join('')}</tbody></table></div></div>`;
      this._saveHistory('planificador',{summary:`${this._fmt(ts)}L · ${this._fmt(ta,2)}kg aditivo`});
    },
    bitacora(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Bitácora de turno</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Fecha</label><input type="date" id="bit-fecha" class="input" value="${new Date().toISOString().slice(0,10)}"></div>
        <div class="field"><label>Turno</label><select id="bit-turno" class="input"><option>Mañana</option><option>Tarde</option><option>Noche</option></select></div>
        <div class="field"><label>Supervisor</label><input type="text" id="bit-supervisor" class="input" placeholder="Nombre"></div>
        <div class="field"><label>Operador</label><input type="text" id="bit-operador" class="input" placeholder="Nombre"></div>
      </div>
      <h4>Observaciones</h4>
      <textarea id="bit-obs" class="input" rows="3" placeholder="Observaciones del turno..."></textarea>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcOperativas._saveBitacora()">Guardar bitácora</button></div><div id="bit-result" style="margin-top:1rem"></div>`;
    },
    _saveBitacora() {
      const e={fecha:this._s('bit-fecha'),turno:this._s('bit-turno'),supervisor:this._s('bit-supervisor'),operador:this._s('bit-operador'),obs:this._s('bit-obs'),ts:Date.now()};
      Storage.addLogEntry(e);
      document.getElementById('bit-result').innerHTML=`<div class="callout callout-ok"><span class="callout-title">✓ Bitácora guardada</span>Turno ${e.turno} · ${e.fecha} · ${e.supervisor||'sin supervisor'}</div>`;
      this._saveHistory('bitacora',{summary:`Turno ${e.turno} · ${e.fecha}`});
    },
    'punto-equilibrio-avanzado'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Punto equilibrio avanzado</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Costos fijos (USD/mes)</label><input type="number" id="pea-cf" class="input" value="15000" step="100"></div>
        <div class="field"><label>Costo variable (USD/u)</label><input type="number" id="pea-cv" class="input" value="1.20" step="0.01"></div>
        <div class="field"><label>Precio venta (USD/u)</label><input type="number" id="pea-pv" class="input" value="1.85" step="0.01"></div>
        <div class="field"><label>Volumen actual (u/mes)</label><input type="number" id="pea-vol" class="input" value="30000" step="100"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcOperativas._calcPEA()">Calcular</button></div><div id="pea-result" style="margin-top:1rem"></div>`;
    },
    _calcPEA() {
      const cf=this._v('pea-cf'),cv=this._v('pea-cv'),pv=this._v('pea-pv'),vol=this._v('pea-vol');
      const mc=pv-cv,pe=cf/mc,pei=pe*pv,u=mc*vol-cf,ms=((vol-pe)/vol)*100;
      const pts=[]; for(let i=0;i<=10;i++){const v=pe*2*i/10;pts.push({v,ing:v*pv,cost:cf+v*cv});}
      document.getElementById('pea-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="grid-2">
        ${Utils.statCard('Margen contrib.','$'+this._fmt(mc)+'/u',this._fmt(mc/pv*100,1)+'%','proalim')}
        ${Utils.statCard('Punto equilibrio',this._fmt(pe)+' u','$'+this._fmt(pei),'amber')}
        ${Utils.statCard('Utilidad actual','$'+this._fmt(u),`${this._fmt(vol)} u/mes`,u>0?'lacteo':'amber')}
        ${Utils.statCard('Margen seguridad',this._fmt(ms,1)+'%','sobre PE',ms>20?'lacteo':'amber')}
      </div>
      <h4 style="margin-top:1rem">Datos para gráfico</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Volumen</th><th>Ingresos</th><th>Costos</th><th>Utilidad</th></tr></thead><tbody>${pts.map(p=>`<tr ${Math.abs(p.v-pe)<pe*0.05?'style="background:var(--amber-pale);font-weight:600"':''}><td class="mono">${this._fmt(p.v)}</td><td class="mono">$${this._fmt(p.ing)}</td><td class="mono">$${this._fmt(p.cost)}</td><td class="mono ${p.ing-p.cost>=0?'text-ok':'text-danger'}">$${this._fmt(p.ing-p.cost)}</td></tr>`).join('')}</tbody></table></div></div>`;
      this._saveHistory('punto-equilibrio-avanzado',{summary:`PE ${this._fmt(pe)}u · Util $${this._fmt(u)}`});
    },
    'generador-reportes'(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Generador de reportes</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Período</label><input type="month" id="gr-periodo" class="input" value="${new Date().toISOString().slice(0,7)}"></div>
        <div class="field"><label>Producto</label><select id="gr-prod" class="input"><option value="">Todos</option>${DB.productos.map(p=>`<option>${p.nombre}</option>`).join('')}</select></div>
      </div>
      <button class="btn btn-primary" onclick="CalcOperativas._genReporte()">Generar</button></div><div id="gr-result" style="margin-top:1rem"></div>`;
    },
    _genReporte() {
      const per=this._s('gr-periodo'),pf=this._s('gr-prod');
      const log=Storage.getLog(); const bits=log.filter(l=>l.fecha&&l.fecha.startsWith(per));
      const tm=bits.filter(b=>b.turno==='Mañana').length;
      const tt=bits.filter(b=>b.turno==='Tarde').length;
      const tn=bits.filter(b=>b.turno==='Noche').length;
      document.getElementById('gr-result').innerHTML=`<div class="card"><div class="card-title">Reporte ${per} ${pf?'· '+pf:''}</div>
      <div class="grid-3">
        ${Utils.statCard('Bitácoras',bits.length,'registros','proalim')}
        ${Utils.statCard('Turnos mañana',tm,'registros','amber')}
        ${Utils.statCard('Turnos tarde',tt,'registros','lacteo')}
      </div>
      <button class="btn btn-ghost btn-sm" style="margin-top:0.5rem" onclick="App.printCurrent()">Imprimir</button></div>`;
      this._saveHistory('generador-reportes',{summary:`Reporte ${per} · ${bits.length} registros`});
    },
    configuracion(c) {
      c.innerHTML=`<div class="card"><div class="card-title">Configuración central</div>
      <h4>Datos de empresa</h4>
      <div class="grid-2">
        <div class="field"><label>Empresa</label><input type="text" id="cfg-empresa" class="input" value="Keif Organics S.A."></div>
        <div class="field"><label>RUC</label><input type="text" id="cfg-ruc" class="input" value="1790000000001"></div>
        <div class="field"><label>Dirección</label><input type="text" id="cfg-dir" class="input" value="Guayaquil, Ecuador"></div>
        <div class="field"><label>Representante técnico</label><input type="text" id="cfg-rep" class="input" value="Ing. Alimentos Senior"></div>
      </div>
      <h4>Preferencias</h4>
      <div class="grid-2">
        <div class="field"><label>Moneda</label><select id="cfg-moneda" class="input"><option value="USD" selected>USD</option></select></div>
        <div class="field"><label>Densidad ref (kg/L)</label><input type="number" id="cfg-dens" class="input" value="1.03" step="0.01"></div>
        <div class="field"><label>Estándar merma (%)</label><input type="number" id="cfg-merma" class="input" value="2" step="0.1"></div>
        <div class="field"><label>Rendimiento estándar (%)</label><input type="number" id="cfg-rend" class="input" value="95" step="0.1"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcOperativas._saveConfig()">Guardar</button>
      <button class="btn btn-danger" style="margin-left:0.5rem" onclick="if(confirm('¿Borrar TODO el LocalStorage?')){Storage.clearAll();Utils.toast('Datos borrados','warn',2000);window.location.reload();}">Borrar datos</button></div><div id="cfg-result" style="margin-top:1rem"></div>`;
    },
    _saveConfig() {
      const s=Storage.getSettings();
      s.empresa=this._s('cfg-empresa'); s.ruc=this._s('cfg-ruc'); s.dir=this._s('cfg-dir'); s.rep=this._s('cfg-rep');
      s.moneda=this._s('cfg-moneda'); s.densRef=this._v('cfg-dens'); s.mermaStd=this._v('cfg-merma'); s.rendStd=this._v('cfg-rend');
      Storage.setSettings(s);
      document.getElementById('cfg-result').innerHTML=`<div class="callout callout-ok"><span class="callout-title">✓ Guardado</span>Configuración almacenada en LocalStorage.</div>`;
      this._saveHistory('configuracion',{summary:`Config: ${s.empresa}`});
    }
  }
};
// Shim: exponer métodos _calc* de _renderers al nivel superior
for (const _k in CalcOperativas._renderers) { if (_k.startsWith('_')) CalcOperativas[_k] = CalcOperativas._renderers[_k]; }
