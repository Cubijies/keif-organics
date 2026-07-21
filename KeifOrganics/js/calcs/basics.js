/* ==========================================================================
   Keif Organics · calcs/basics.js — 10 calculadoras básicas
   Estructura: todos los métodos al nivel superior de CalcBasics
   ========================================================================== */

const CalcBasics = {

  LIST: [
    { id: 'dosificacion', num: 1, title: 'Dosificación', desc: 'Cantidad de aditivo por volumen/densidad/dosis', cat: 'básica' },
    { id: 'conversion', num: 2, title: 'Conversión de Unidades', desc: 'mg/kg ↔ % ↔ ppm + modo molar', cat: 'básica' },
    { id: 'dilucion', num: 3, title: 'Diluciones (C₁V₁=C₂V₂)', desc: 'Cálculo de diluciones y concentraciones', cat: 'básica' },
    { id: 'ida', num: 4, title: 'IDA con alertas', desc: 'Ingesta Diaria Admisible multi-aditivo', cat: 'básica' },
    { id: 'vida-util', num: 5, title: 'Vida Útil (Arrhenius)', desc: 'Predicción por modelo Arrhenius', cat: 'básica' },
    { id: 'rendimiento', num: 6, title: 'Rendimiento', desc: 'Eficiencia de proceso MP→PT', cat: 'básica' },
    { id: 'punto-equilibrio', num: 7, title: 'Punto de Equilibrio', desc: 'Análisis financiero break-even', cat: 'básica' },
    { id: 'escalamiento', num: 8, title: 'Escalamiento', desc: 'Lab → Producción con factores', cat: 'básica' },
    { id: 'compatibilidad', num: 9, title: 'Compatibilidad', desc: 'Verificador de pares de aditivos', cat: 'básica' },
    { id: 'concentracion', num: 10, title: 'Concentración', desc: 'ppm / molaridad / normalidad', cat: 'básica' }
  ],

  renderIndex(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Herramientas técnicas · 25 calculadoras</div>
        <h1 class="page-title">Calculadoras</h1>
        <p class="page-desc">Suite completa: 10 básicas + 7 avanzadas + 8 operativas. Cada calculadora guarda historial en LocalStorage.</p>
      </div>
      <div class="secciones-nav" id="calc-tabs">
        <button class="sec-btn active" onclick="CalcBasics.showCat('básica',this)">Básicas (10)</button>
        <button class="sec-btn" onclick="CalcBasics.showCat('avanzada',this)">Avanzadas (7)</button>
        <button class="sec-btn" onclick="CalcBasics.showCat('operativa',this)">Operativas (8)</button>
      </div>
      <div id="calc-cat-content"></div>
    `;
    this.showCat('básica', document.querySelector('#calc-tabs .sec-btn'));
  },

  showCat(cat, btn) {
    document.querySelectorAll('#calc-tabs .sec-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const target = document.getElementById('calc-cat-content');
    let list = [];
    if (cat === 'básica') list = CalcBasics.LIST;
    else if (cat === 'avanzada') list = CalcAdvanced.LIST;
    else if (cat === 'operativa') list = CalcOperativas.LIST;
    target.innerHTML = `
      <div class="grid-auto">
        ${list.map(c => `
          <div class="stat-card" style="cursor:pointer" onclick="CalcBasics.openCalc('${cat}', '${c.id}')">
            <div class="stat-label">Calculadora ${c.num}</div>
            <div class="stat-val proalim" style="font-size:1.1rem;line-height:1.3;margin:6px 0">${Utils.escapeHtml(c.title)}</div>
            <div class="stat-sub">${Utils.escapeHtml(c.desc)}</div>
          </div>
        `).join('')}
      </div>
    `;
  },

  openCalc(cat, id) {
    let calc = null;
    if (cat === 'básica') calc = CalcBasics.LIST.find(c => c.id === id);
    else if (cat === 'avanzada') calc = CalcAdvanced.LIST.find(c => c.id === id);
    else if (cat === 'operativa') calc = CalcOperativas.LIST.find(c => c.id === id);
    if (!calc) return;
    const container = document.getElementById('content');
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Calculadora ${calc.num} · ${cat}</div>
        <h1 class="page-title">${Utils.escapeHtml(calc.title)}</h1>
        <p class="page-desc">${Utils.escapeHtml(calc.desc)}</p>
        <div class="page-actions">
          <button class="btn btn-ghost btn-sm" onclick="App.navigate('calc')">← Volver al índice</button>
        </div>
      </div>
      <div id="calc-body"></div>
      <div class="card" style="margin-top:1.5rem">
        <div class="card-title">Historial</div>
        <div id="calc-history"></div>
      </div>
    `;
    const body = document.getElementById('calc-body');
    let fn = null, histPrefix = '';
    if (cat === 'básica') {
      fn = CalcBasics._renderers[id];
      histPrefix = 'basics_';
    } else if (cat === 'avanzada') {
      fn = CalcAdvanced._renderers[id];
      histPrefix = 'adv_';
    } else if (cat === 'operativa') {
      fn = CalcOperativas._renderers[id];
      histPrefix = 'op_';
    }
    if (fn) {
      fn.call(this, body);
      const hist = Storage.getCalcHistory(histPrefix + id);
      const ht = document.getElementById('calc-history');
      if (ht) {
        if (!hist.length) ht.innerHTML = '<p class="text-muted text-sm">Sin historial aún</p>';
        else ht.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem"><span class="text-sm">${hist.length} registros</span><button class="btn btn-ghost btn-xs" onclick="Storage.clearCalcHistory('${histPrefix}${id}');CalcBasics.openCalc('${cat}','${id}')">Limpiar</button></div><div class="tbl-wrap"><table><thead><tr><th>Fecha</th><th>Resultado</th></tr></thead><tbody>${hist.slice(0,10).map(h=>`<tr><td class="text-xs">${new Date(h.ts).toLocaleString('es-EC')}</td><td class="text-xs">${Utils.escapeHtml(h.summary||'')}</td></tr>`).join('')}</tbody></table></div>`;
      }
    } else {
      body.innerHTML = Utils.emptyState('Calculadora en implementación', '⏳');
    }
  },

  _v(id) { const el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; },
  _s(id) { const el = document.getElementById(id); return el ? el.value : ''; },
  _fmt(n, d=2) { if(n==null||isNaN(n))return'—'; return Number(n).toLocaleString('es-EC',{minimumFractionDigits:0,maximumFractionDigits:d}); },
  _saveHistory(id, e) { Storage.addCalcHistory('basics_'+id, e); },

  // ═══ CALC 1: Dosificación ═══
  _autoDosis() {
    const sel = document.getElementById('dos-aditivo');
    const opt = sel.options[sel.selectedIndex];
    if (opt) {
      document.getElementById('dos-dosis').value = opt.dataset.dosis || 1000;
      document.getElementById('dos-pureza').value = opt.dataset.pureza || 100;
    }
  },
  _calcDosificacion() {
    const a = document.getElementById('dos-aditivo');
    const nom = a.options[a.selectedIndex].text;
    const dosis = this._v('dos-dosis'), vol = this._v('dos-vol'), dens = this._v('dos-dens');
    const pureza = this._v('dos-pureza'), rend = this._v('dos-rend');
    const masa = vol * dens, masar = masa * (rend/100);
    const cg = (masar * dosis) / (pureza/100) / 1000;
    document.getElementById('dos-result').innerHTML = `<div class="card"><div class="card-title">Resultado</div>
      <div class="grid-2">
        ${Utils.statCard('Masa total', this._fmt(masa)+' kg','volumen × densidad','proalim')}
        ${Utils.statCard('Masa aprovechable', this._fmt(masar)+' kg',rend+'% rendimiento','amber')}
        ${Utils.statCard('Cantidad aditivo', this._fmt(cg)+' g',this._fmt(cg/1000,4)+' kg','lacteo')}
        ${Utils.statCard('Dosis aplicada', this._fmt(dosis)+' mg/kg','en producto final','proalim')}
      </div>
      <div class="callout callout-info" style="margin-top:1rem"><span class="callout-title">Fórmula</span>Cantidad (g) = (Masa real × Dosis) / Pureza = <strong>${this._fmt(cg)} g</strong></div>
    </div>`;
    this._saveHistory('dosificacion', { summary: `${nom} · ${this._fmt(cg)} g para ${this._fmt(vol)} L` });
    this.openCalc('básica','dosificacion');
  },

  // ═══ CALC 2: Conversión ═══
  _toggleConv() {
    const t = this._s('conv-tipo');
    document.getElementById('conv-molar-box').style.display = t==='molaridad'?'block':'none';
    const de=document.getElementById('conv-de'), a=document.getElementById('conv-a');
    if(t==='volumen'){
      de.innerHTML='<option value="L">Litros</option><option value="mL">mL</option><option value="gal">Galones</option>';
      a.innerHTML='<option value="L">Litros</option><option value="mL">mL</option><option value="gal">Galones</option>';
    } else {
      de.innerHTML='<option value="mgkg">mg/kg</option><option value="pct">%</option><option value="ppm">ppm</option>';
      a.innerHTML='<option value="mgkg">mg/kg</option><option value="pct">%</option><option value="ppm">ppm</option>';
    }
  },
  _calcConversion() {
    const t=this._s('conv-tipo'), v=this._v('conv-valor'), de=this._s('conv-de'), a=this._s('conv-a');
    let r=0, f='';
    if(t==='concentracion'||t==='molaridad'){
      let mg=v; if(de==='pct')mg=v*10000; else if(de==='ppm')mg=v;
      if(a==='mgkg')r=mg; else if(a==='pct')r=mg/10000; else r=mg;
      f=`${v} ${de} = ${this._fmt(r)} ${a}`;
    } else {
      const tl={L:1,mL:0.001,gal:3.78541}; const inl=v*tl[de]; r=inl/tl[a];
      f=`${v} ${de} = ${this._fmt(r)} ${a}`;
    }
    document.getElementById('conv-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="stat-card proalim"><div class="stat-label">Valor convertido</div><div class="stat-val proalim">${this._fmt(r,6)}</div><div class="stat-sub">${Utils.escapeHtml(f)}</div></div>
      ${t==='concentracion'?`<div class="callout callout-info" style="margin-top:1rem"><span class="callout-title">Equivalencias</span><strong>1% = 10.000 mg/kg = 10.000 ppm</strong></div>`:''}
    </div>`;
    this._saveHistory('conversion',{summary:f});
  },

  // ═══ CALC 3: Dilución ═══
  _calcDilucion() {
    const c1=document.getElementById('dil-c1').value, v1=document.getElementById('dil-v1').value;
    const c2=document.getElementById('dil-c2').value, v2=document.getElementById('dil-v2').value;
    let r=0,f='';
    if(!v1&&c1&&c2&&v2){r=(c2*v2)/c1;f=`V₁=(${c2}×${v2})/${c1}=${this._fmt(r)}`;document.getElementById('dil-v1').value=r.toFixed(4);}
    else if(!v2&&c1&&v1&&c2){r=(c1*v1)/c2;f=`V₂=(${c1}×${v1})/${c2}=${this._fmt(r)}`;document.getElementById('dil-v2').value=r.toFixed(4);}
    else if(!c1&&v1&&c2&&v2){r=(c2*v2)/v1;f=`C₁=(${c2}×${v2})/${v1}=${this._fmt(r)}`;document.getElementById('dil-c1').value=r.toFixed(4);}
    else if(!c2&&c1&&v1&&v2){r=(c1*v1)/v2;f=`C₂=(${c1}×${v1})/${v2}=${this._fmt(r)}`;document.getElementById('dil-c2').value=r.toFixed(4);}
    else{document.getElementById('dil-result').innerHTML=`<div class="callout callout-warn">Deja exactamente UN campo vacío.</div>`;return;}
    document.getElementById('dil-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="stat-card proalim"><div class="stat-label">Valor calculado</div><div class="stat-val proalim">${this._fmt(r,4)}</div><div class="stat-sub">${Utils.escapeHtml(f)}</div></div>
      <div class="callout callout-info" style="margin-top:1rem"><span class="callout-title">Principio</span>Ley de conservación: C₁V₁ = C₂V₂</div>
    </div>`;
    this._saveHistory('dilucion',{summary:f});
  },

  // ═══ CALC 4: IDA ═══
  _idaRowCount: 1,
  _autoIDA() {
    const sel=document.getElementById('ida-aditivo'); const opt=sel.options[sel.selectedIndex];
    if(opt) document.getElementById('ida-ref').value=opt.dataset.ida||25;
  },
  _addIDARow() {
    const tb=document.getElementById('ida-rows'); const i=this._idaRowCount++;
    const tr=document.createElement('tr');
    tr.innerHTML=`<td><input type="text" id="ida-alim-${i}" class="input" placeholder="Alimento" style="font-size:0.8rem;padding:5px 8px"></td><td><input type="number" id="ida-cant-${i}" class="input" placeholder="0" style="font-size:0.8rem;padding:5px 8px"></td><td><input type="number" id="ida-conc-${i}" class="input" placeholder="0" style="font-size:0.8rem;padding:5px 8px"></td><td><button class="btn btn-danger btn-xs" onclick="this.closest('tr').remove()">×</button></td>`;
    tb.appendChild(tr);
  },
  _calcIDA() {
    const peso=this._v('ida-peso'), idaRef=this._v('ida-ref');
    const aSel=document.getElementById('ida-aditivo'); const nom=aSel.options[aSel.selectedIndex].text;
    let tot=0; const det=[];
    for(let i=0;i<this._idaRowCount;i++){
      const c=parseFloat(document.getElementById('ida-cant-'+i)?.value||0);
      const co=parseFloat(document.getElementById('ida-conc-'+i)?.value||0);
      const al=document.getElementById('ida-alim-'+i)?.value||'';
      if(c>0&&co>0){const ct=(c*co)/1000;tot+=ct;det.push({al,c,co,ct});}
    }
    const idaPerm=peso*idaRef; const pct=(tot/idaPerm)*100;
    let est='SEGURO',bc='ok'; if(pct>100){est='PELIGRO';bc='danger';} else if(pct>80){est='ALERTA';bc='warn';}
    document.getElementById('ida-result').innerHTML=`<div class="card"><div class="card-title">Resultado IDA — ${Utils.badge(est,bc)}</div>
      <div class="grid-2">
        ${Utils.statCard('Total consumido',this._fmt(tot)+' mg','suma contribuciones','amber')}
        ${Utils.statCard('IDA permitida',this._fmt(idaPerm)+' mg',peso+'kg × '+idaRef+'mg/kg','proalim')}
        ${Utils.statCard('% IDA utilizada',this._fmt(pct)+' %',est,bc==='ok'?'lacteo':bc)}
        ${Utils.statCard('Margen restante',this._fmt(Math.max(0,100-pct))+' %','hasta superar IDA','proalim')}
      </div>
      ${det.length?`<h4 style="margin-top:1rem">Desglose por alimento</h4><div class="tbl-wrap"><table><thead><tr><th>Alimento</th><th>Cant.</th><th>Conc.</th><th>Contrib.</th></tr></thead><tbody>${det.map(d=>`<tr><td>${Utils.escapeHtml(d.al)}</td><td class="mono">${this._fmt(d.c)} g/mL</td><td class="mono">${this._fmt(d.co)}</td><td class="mono"><strong>${this._fmt(d.ct)} mg</strong></td></tr>`).join('')}</tbody></table></div>`:''}
      <div class="callout callout-${bc==='ok'?'ok':bc==='warn'?'warn':'alert'}" style="margin-top:1rem"><span class="callout-title">Estado: ${est}</span>${est==='SEGURO'?'Consumo dentro de límites seguros.':est==='ALERTA'?'Consumo cercano al límite.':'Consumo EXCEDE la IDA.'}</div>
    </div>`;
    this._saveHistory('ida',{summary:`${nom} · ${this._fmt(pct)}% IDA · ${est}`});
  },

  // ═══ CALC 5: Vida Útil ═══
  _calcVidaUtil() {
    const ref=this._v('vu-ref'), tref=this._v('vu-tref'), talm=this._v('vu-talm'), ea=this._v('vu-ea');
    const R=8.314, tK=tref+273.15, aK=talm+273.15;
    const fa=Math.exp((ea*1000/R)*(1/tK-1/aK)); const vu=ref/fa;
    const temps=[0,4,10,15,20,25,30,35];
    const tab=temps.map(t=>{const k=t+273.15;const f=Math.exp((ea*1000/R)*(1/tK-1/k));return {t,v:ref/f};});
    document.getElementById('vu-result').innerHTML=`<div class="card"><div class="card-title">Resultado — Vida útil estimada</div>
      <div class="grid-2">
        ${Utils.statCard('Vida útil',this._fmt(vu,1)+' días',`a ${talm}°C`,'proalim')}
        ${Utils.statCard('Factor aceleración',this._fmt(fa,3),'Arrhenius','amber')}
      </div>
      <div class="callout callout-info" style="margin-top:1rem"><span class="callout-title">Fórmula</span>FA = exp[(Ea/R) × (1/T_ref - 1/T_alm)]<br>Vida_útil = Vida_ref / FA</div>
      <h4 style="margin-top:1rem">Tabla por temperatura</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Temp</th><th>Vida útil</th><th>Factor</th></tr></thead><tbody>${tab.map(r=>`<tr ${r.t===talm?'style="background:var(--proalim-pale);font-weight:600"':''}><td>${r.t}°C</td><td class="mono">${this._fmt(r.v,1)} días</td><td class="mono">${this._fmt(ref/r.v,3)}</td></tr>`).join('')}</tbody></table></div>
    </div>`;
    this._saveHistory('vida-util',{summary:`${this._fmt(vu,1)} días a ${talm}°C`});
  },

  // ═══ CALC 6: Rendimiento ═══
  _calcRendimiento() {
    const mp=this._v('rend-mp'), pt=this._v('rend-pt'), est=this._v('rend-est'), t=this._v('rend-tiempo');
    const r=(pt/mp)*100, m=mp-pt, mp_=(m/mp)*100, prod=pt/t, ef=(r/est)*100;
    let est2='OK',bc='ok'; if(ef<90){est2='CRÍTICO';bc='danger';} else if(ef<95){est2='ATENCIÓN';bc='warn';}
    document.getElementById('rend-result').innerHTML=`<div class="card"><div class="card-title">Resultado — ${Utils.badge(est2,bc)}</div>
      <div class="grid-2">
        ${Utils.statCard('Rendimiento',this._fmt(r,2)+' %','PT/MP','proalim')}
        ${Utils.statCard('Merma',this._fmt(m)+' kg',`(${this._fmt(mp_,2)}%)`,'amber')}
        ${Utils.statCard('Productividad',this._fmt(prod)+' kg/h','PT/tiempo','lacteo')}
        ${Utils.statCard('Eficiencia',this._fmt(ef,1)+' %',`vs estándar ${est}%`,bc==='ok'?'lacteo':bc)}
      </div>
    </div>`;
    this._saveHistory('rendimiento',{summary:`${this._fmt(r,2)}% · ${this._fmt(m)} kg merma`});
  },

  // ═══ CALC 7: Punto Equilibrio ═══
  _calcPE() {
    const cf=this._v('pe-cf'), cv=this._v('pe-cv'), pv=this._v('pe-pv'), vol=this._v('pe-vol');
    const mc=pv-cv, mcp=(mc/pv)*100, pe=cf/mc, pei=pe*pv, u=mc*vol-cf, ms=((vol-pe)/vol)*100;
    document.getElementById('pe-result').innerHTML=`<div class="card"><div class="card-title">Resultado — Análisis financiero</div>
      <div class="grid-2">
        ${Utils.statCard('Margen contrib.','$'+this._fmt(mc)+'/u',this._fmt(mcp,1)+'% del precio','proalim')}
        ${Utils.statCard('Punto equilibrio',this._fmt(pe)+' u','$'+this._fmt(pei)+' ingresos','amber')}
        ${Utils.statCard('Utilidad actual','$'+this._fmt(u),`${this._fmt(vol)} u/mes`,u>0?'lacteo':'amber')}
        ${Utils.statCard('Margen seguridad',this._fmt(ms,1)+' %','sobre PE',ms>20?'lacteo':'amber')}
      </div>
      <div class="callout callout-${u>0?'ok':'alert'}" style="margin-top:1rem"><span class="callout-title">${u>0?'Operación rentable':'Operación en pérdida'}</span>${u>0?`Con ${this._fmt(vol)} u/mes generas $${this._fmt(u)} de utilidad.`:`Necesitas vender al menos ${this._fmt(pe)} u.`}</div>
    </div>`;
    this._saveHistory('punto-equilibrio',{summary:`PE ${this._fmt(pe)}u · Util $${this._fmt(u)}`});
  },

  // ═══ CALC 8: Escalamiento ═══
  _escRowCount: 3,
  _addEscRow() {
    const c=document.getElementById('esc-rows'); const i=this._escRowCount++;
    const d=document.createElement('div'); d.className='grid-2'; d.style.gap='6px'; d.style.marginTop='6px';
    d.innerHTML=`<input type="text" id="esc-ing-${i}" class="input" placeholder="Ingrediente" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="esc-cant-${i}" class="input" placeholder="0" step="0.0001" style="font-size:0.8rem;padding:5px 8px">`;
    c.appendChild(d);
  },
  _calcEscalamiento() {
    const vO=this._v('esc-vol-orig'), vObj=this._v('esc-vol-obj'), eO=this._s('esc-eq-orig'), eD=this._s('esc-eq-dest');
    const f={'lab-piloto':1.05,'lab-prod':1.12,'piloto-prod':1.08,'lab-lab':1,'piloto-piloto':1,'prod-prod':1};
    const aj=f[`${eO}-${eD}`]||1; const fb=vObj/vO; const ff=fb*aj;
    const ings=[];
    for(let i=0;i<this._escRowCount;i++){
      const n=document.getElementById('esc-ing-'+i)?.value.trim();
      const c=parseFloat(document.getElementById('esc-cant-'+i)?.value||0);
      if(n&&c>0)ings.push({n,c,e:c*ff});
    }
    const val=ff>50?'Riesgo alto: validación exhaustiva':ff>10?'Riesgo medio: validar parámetros':'Riesgo bajo: seguro';
    document.getElementById('esc-result').innerHTML=`<div class="card"><div class="card-title">Resultado — Escalamiento</div>
      <div class="grid-3">
        ${Utils.statCard('Factor base',this._fmt(fb,2)+'×',`${vObj}/${vO}`,'proalim')}
        ${Utils.statCard('Ajuste equipo',this._fmt(aj,3),`${eO}→${eD}`,'amber')}
        ${Utils.statCard('Factor final',this._fmt(ff,2)+'×','base×ajuste','lacteo')}
      </div>
      <div class="callout callout-${ff>50?'alert':ff>10?'warn':'ok'}" style="margin-top:1rem"><span class="callout-title">Validación</span>${val}</div>
      <h4 style="margin-top:1rem">Ingredientes escalados</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Ingrediente</th><th>Original (kg)</th><th>Escalado (kg)</th></tr></thead><tbody>${ings.map(i=>`<tr><td>${Utils.escapeHtml(i.n)}</td><td class="mono">${this._fmt(i.c,4)}</td><td class="mono"><strong>${this._fmt(i.e,4)}</strong></td></tr>`).join('')}</tbody></table></div>
    </div>`;
    this._saveHistory('escalamiento',{summary:`Factor ${this._fmt(ff,2)}× (${vO}→${vObj}L)`});
  },

  // ═══ CALC 9: Compatibilidad ═══
  _calcCompatibilidad() {
    const ids=[];
    for(let i=1;i<=4;i++){const v=document.getElementById('comp-'+i).value;if(v)ids.push(parseInt(v));}
    if(ids.length<2){document.getElementById('comp-result').innerHTML=`<div class="callout callout-warn">Selecciona al menos 2 aditivos.</div>`;return;}
    const pares=[]; let co=0,si=0,an=0,ne=0;
    for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
      const a1=DB.getAditivoById(ids[i]), a2=DB.getAditivoById(ids[j]);
      const int=DB.getInteraccion(ids[i],ids[j]);
      let tp='neutro',ef='Sin interacciones documentadas';
      if(int){const t=(int.tipo||'').toLowerCase();if(t.includes('sinerg')){tp='sinergia';si++;}else if(t.includes('antag')||t.includes('incompat')){tp='antagonismo';an++;}else{ne++;}ef=int.efecto||ef;}
      else{co++;}
      pares.push({a1,a2,tp,ef});
    }
    const est=an>0?'PELIGRO':si>0?'ÓPTIMO':'COMPATIBLE'; const bc=an>0?'danger':si>0?'ok':'info';
    document.getElementById('comp-result').innerHTML=`<div class="card"><div class="card-title">Resultado — ${Utils.badge(est,bc)}</div>
      <div class="grid-4">
        ${Utils.statCard('Sinergias',si,'positivas','lacteo')}
        ${Utils.statCard('Compatibles',co,'sin interacción','proalim')}
        ${Utils.statCard('Neutrales',ne,'condicionadas','amber')}
        ${Utils.statCard('Antagonismos',an,'incompatibles','danger')}
      </div>
      <h4 style="margin-top:1rem">Detalle por par</h4>
      ${pares.map(p=>{
        if(p.tp==='sinergia')return `<div class="sinergia-item"><div class="sinergia-combo">${Utils.escapeHtml(p.a1.nombre)} + ${Utils.escapeHtml(p.a2.nombre)}</div><div class="sinergia-mec">${Utils.escapeHtml(p.ef)}</div></div>`;
        if(p.tp==='antagonismo')return `<div class="incompat-item"><div class="incompat-title">${Utils.escapeHtml(p.a1.nombre)} × ${Utils.escapeHtml(p.a2.nombre)}</div><div class="text-sm">${Utils.escapeHtml(p.ef)}</div></div>`;
        return `<div class="callout callout-info" style="margin-bottom:0.5rem"><strong>${Utils.escapeHtml(p.a1.nombre)} + ${Utils.escapeHtml(p.a2.nombre)}</strong><br><span class="text-sm">${Utils.escapeHtml(p.ef)}</span></div>`;
      }).join('')}
    </div>`;
    this._saveHistory('compatibilidad',{summary:`${ids.length} aditivos · ${si} sin · ${an} antag · ${est}`});
  },

  // ═══ CALC 10: Concentración ═══
  _toggleConc() {
    document.getElementById('conc-valencia-wrap').style.display=this._s('conc-tipo')==='ppm-normal'?'block':'none';
  },
  _calcConcentracion() {
    const t=this._s('conc-tipo'), v=this._v('conc-valor'), pm=this._v('conc-pm'), va=this._v('conc-valencia');
    let r=0,f='',u='';
    if(t==='ppm-molar'){r=(v/1000)/pm;f=`M=ppm/(1000×PM)=${this._fmt(r,6)}`;u='mol/L (M)';}
    else if(t==='molar-ppm'){r=v*pm*1000;f=`ppm=M×PM×1000=${this._fmt(r,4)}`;u='ppm (mg/L)';}
    else{r=(v/1000/pm)*va;f=`N=(ppm/1000/PM)×val=${this._fmt(r,6)}`;u='eq/L (N)';}
    document.getElementById('conc-result').innerHTML=`<div class="card"><div class="card-title">Resultado</div>
      <div class="stat-card proalim"><div class="stat-label">Concentración</div><div class="stat-val proalim">${this._fmt(r,6)} ${u}</div><div class="stat-sub">${Utils.escapeHtml(f)}</div></div>
    </div>`;
    this._saveHistory('concentracion',{summary:`${this._fmt(r,6)} ${u}`});
  },

  // ═══ RENDERERS (solo generan HTML) ═══
  _renderers: {
    dosificacion(c) {
      const opts = DB.aditivos.slice(0, 20).map(a => `<option value="${a.id}" data-dosis="${a.dosis_optima || 1000}" data-pureza="${a.pureza_pct || 100}">${a.nombre} (${a.e_europa || '-'})</option>`).join('');
      c.innerHTML = `<div class="card"><div class="card-title">Calculadora de dosificación</div><p class="text-sm text-muted">Cantidad de aditivo por volumen, densidad y dosis.</p>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Aditivo</label><select id="dos-aditivo" class="input" onchange="CalcBasics._autoDosis()">${opts}</select></div>
        <div class="field"><label>Dosis (mg/kg)</label><input type="number" id="dos-dosis" class="input" value="1000" step="1"></div>
        <div class="field"><label>Volumen (L)</label><input type="number" id="dos-vol" class="input" value="1000" step="0.1"></div>
        <div class="field"><label>Densidad (kg/L)</label><input type="number" id="dos-dens" class="input" value="1.03" step="0.01"></div>
        <div class="field"><label>Pureza (%)</label><input type="number" id="dos-pureza" class="input" value="100" step="0.1"></div>
        <div class="field"><label>Rendimiento (%)</label><input type="number" id="dos-rend" class="input" value="98" step="0.1"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcDosificacion()">Calcular</button></div>
      <div id="dos-result" style="margin-top:1rem"></div>`;
      CalcBasics._autoDosis();
    },
    conversion(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Conversión de unidades</div><p class="text-sm text-muted">mg/kg ↔ % ↔ ppm + modo molar.</p>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Tipo</label><select id="conv-tipo" class="input" onchange="CalcBasics._toggleConv()"><option value="concentracion">Concentración</option><option value="molaridad">Molaridad</option><option value="volumen">Volumen</option></select></div>
        <div class="field"><label>Valor</label><input type="number" id="conv-valor" class="input" value="1000" step="0.0001"></div>
        <div class="field"><label>De</label><select id="conv-de" class="input"><option value="mgkg">mg/kg</option><option value="pct">%</option><option value="ppm">ppm</option></select></div>
        <div class="field"><label>A</label><select id="conv-a" class="input"><option value="mgkg">mg/kg</option><option value="pct" selected>%</option><option value="ppm">ppm</option></select></div>
      </div>
      <div id="conv-molar-box" style="display:none"><div class="field"><label>Peso molecular (g/mol)</label><input type="number" id="conv-pm" class="input" value="150.22" step="0.01"></div></div>
      <button class="btn btn-primary" onclick="CalcBasics._calcConversion()">Convertir</button></div>
      <div id="conv-result" style="margin-top:1rem"></div>`;
    },
    dilucion(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Diluciones (C₁V₁ = C₂V₂)</div><p class="text-sm text-muted">Deja en blanco el valor a calcular.</p>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>C₁</label><input type="number" id="dil-c1" class="input" value="100" step="0.0001"></div>
        <div class="field"><label>V₁</label><input type="number" id="dil-v1" class="input" value="" step="0.0001" placeholder="Calcular..."></div>
        <div class="field"><label>C₂</label><input type="number" id="dil-c2" class="input" value="10" step="0.0001"></div>
        <div class="field"><label>V₂</label><input type="number" id="dil-v2" class="input" value="500" step="0.0001"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcDilucion()">Calcular</button></div>
      <div id="dil-result" style="margin-top:1rem"></div>`;
    },
    ida(c) {
      const opts = DB.aditivos.filter(a => a.ida_mg_kg_pc && a.ida_mg_kg_pc !== 'NE').slice(0, 15).map(a => `<option value="${a.ida_mg_kg_pc}">${a.nombre} (${a.e_europa}) — IDA ${a.ida_mg_kg_pc}</option>`).join('');
      c.innerHTML = `<div class="card"><div class="card-title">IDA (Ingesta Diaria Admisible)</div><p class="text-sm text-muted">SEGURO / ALERTA / PELIGRO.</p>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Peso (kg)</label><input type="number" id="ida-peso" class="input" value="70" step="0.1"></div>
        <div class="field"><label>Aditivo</label><select id="ida-aditivo" class="input" onchange="CalcBasics._autoIDA()">${opts}</select></div>
      </div>
      <div class="field"><label>IDA ref (mg/kg p.c./día)</label><input type="number" id="ida-ref" class="input" value="25" step="0.1"></div>
      <h4>Alimentos del día</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Alimento</th><th>Cantidad (g/mL)</th><th>Conc. (mg/kg)</th><th></th></tr></thead><tbody id="ida-rows"><tr><td><input type="text" id="ida-alim-0" class="input" value="Yogur natural" style="font-size:0.8rem;padding:5px 8px"></td><td><input type="number" id="ida-cant-0" class="input" value="200" style="font-size:0.8rem;padding:5px 8px"></td><td><input type="number" id="ida-conc-0" class="input" value="800" style="font-size:0.8rem;padding:5px 8px"></td><td><button class="btn btn-ghost btn-xs" onclick="CalcBasics._addIDARow()">+</button></td></tr></tbody></table></div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcBasics._calcIDA()">Calcular IDA</button></div>
      <div id="ida-result" style="margin-top:1rem"></div>`;
      CalcBasics._autoIDA();
    },
    'vida-util'(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Vida Útil (Arrhenius)</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Vida útil ref (días)</label><input type="number" id="vu-ref" class="input" value="60"></div>
        <div class="field"><label>T° ref (°C)</label><input type="number" id="vu-tref" class="input" value="4" step="0.1"></div>
        <div class="field"><label>T° almac. (°C)</label><input type="number" id="vu-talm" class="input" value="25" step="0.1"></div>
        <div class="field"><label>Ea (kJ/mol)</label><input type="number" id="vu-ea" class="input" value="75" step="0.1"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcVidaUtil()">Calcular</button></div>
      <div id="vu-result" style="margin-top:1rem"></div>`;
    },
    rendimiento(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Rendimiento</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>MP (kg)</label><input type="number" id="rend-mp" class="input" value="1050" step="0.1"></div>
        <div class="field"><label>PT (kg)</label><input type="number" id="rend-pt" class="input" value="985" step="0.1"></div>
        <div class="field"><label>Estándar (%)</label><input type="number" id="rend-est" class="input" value="95" step="0.1"></div>
        <div class="field"><label>Tiempo (h)</label><input type="number" id="rend-tiempo" class="input" value="4" step="0.1"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcRendimiento()">Calcular</button></div>
      <div id="rend-result" style="margin-top:1rem"></div>`;
    },
    'punto-equilibrio'(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Punto de Equilibrio</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Costos fijos (USD/mes)</label><input type="number" id="pe-cf" class="input" value="15000" step="100"></div>
        <div class="field"><label>Costo variable (USD/u)</label><input type="number" id="pe-cv" class="input" value="1.20" step="0.01"></div>
        <div class="field"><label>Precio venta (USD/u)</label><input type="number" id="pe-pv" class="input" value="1.85" step="0.01"></div>
        <div class="field"><label>Volumen actual (u/mes)</label><input type="number" id="pe-vol" class="input" value="30000" step="100"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcPE()">Calcular</button></div>
      <div id="pe-result" style="margin-top:1rem"></div>`;
    },
    escalamiento(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Escalamiento de fórmulas</div>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Vol. original (L)</label><input type="number" id="esc-vol-orig" class="input" value="5" step="0.1"></div>
        <div class="field"><label>Vol. objetivo (L)</label><input type="number" id="esc-vol-obj" class="input" value="1000" step="0.1"></div>
        <div class="field"><label>Eq. origen</label><select id="esc-eq-orig" class="input"><option value="lab">Laboratorio</option><option value="piloto">Planta piloto</option><option value="prod">Producción</option></select></div>
        <div class="field"><label>Eq. destino</label><select id="esc-eq-dest" class="input"><option value="lab">Laboratorio</option><option value="piloto">Planta piloto</option><option value="prod" selected>Producción</option></select></div>
      </div>
      <h4>Ingredientes</h4>
      <div id="esc-rows">
        <div class="grid-2" style="gap:6px"><input type="text" id="esc-ing-0" class="input" value="Leche entera" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="esc-cant-0" class="input" value="4.8" step="0.001" style="font-size:0.8rem;padding:5px 8px"></div>
        <div class="grid-2" style="gap:6px;margin-top:6px"><input type="text" id="esc-ing-1" class="input" value="Sorbato de Potasio" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="esc-cant-1" class="input" value="0.005" step="0.0001" style="font-size:0.8rem;padding:5px 8px"></div>
        <div class="grid-2" style="gap:6px;margin-top:6px"><input type="text" id="esc-ing-2" class="input" value="Goma Xantana" style="font-size:0.8rem;padding:5px 8px"><input type="number" id="esc-cant-2" class="input" value="0.010" step="0.0001" style="font-size:0.8rem;padding:5px 8px"></div>
      </div>
      <button class="btn btn-ghost btn-xs" style="margin-top:6px" onclick="CalcBasics._addEscRow()">+ Añadir</button>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="CalcBasics._calcEscalamiento()">Calcular</button></div>
      <div id="esc-result" style="margin-top:1rem"></div>`;
    },
    compatibilidad(c) {
      const opts = DB.aditivos.slice(0, 12).map(a => `<option value="${a.id}">${a.nombre} (${a.e_europa || '-'})</option>`).join('');
      c.innerHTML = `<div class="card"><div class="card-title">Compatibilidad</div><p class="text-sm text-muted">2-4 aditivos. Verifica interacciones documentadas.</p>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Aditivo 1</label><select id="comp-1" class="input">${opts}</select></div>
        <div class="field"><label>Aditivo 2</label><select id="comp-2" class="input">${opts}</select></div>
        <div class="field"><label>Aditivo 3 (opcional)</label><select id="comp-3" class="input"><option value="">— Sin —</option>${opts}</select></div>
        <div class="field"><label>Aditivo 4 (opcional)</label><select id="comp-4" class="input"><option value="">— Sin —</option>${opts}</select></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcCompatibilidad()">Verificar</button></div>
      <div id="comp-result" style="margin-top:1rem"></div>`;
    },
    concentracion(c) {
      c.innerHTML = `<div class="card"><div class="card-title">Concentración de soluciones</div><p class="text-sm text-muted">ppm / molaridad / normalidad.</p>
      <div class="grid-2" style="margin-top:1rem">
        <div class="field"><label>Tipo</label><select id="conc-tipo" class="input" onchange="CalcBasics._toggleConc()"><option value="ppm-molar">ppm → Molaridad</option><option value="molar-ppm">Molaridad → ppm</option><option value="ppm-normal">ppm → Normalidad</option></select></div>
        <div class="field"><label>Valor</label><input type="number" id="conc-valor" class="input" value="1000" step="0.0001"></div>
        <div class="field"><label>Peso molecular (g/mol)</label><input type="number" id="conc-pm" class="input" value="150.22" step="0.01"></div>
        <div class="field" id="conc-valencia-wrap"><label>Valencia</label><input type="number" id="conc-valencia" class="input" value="1" min="1"></div>
      </div>
      <button class="btn btn-primary" onclick="CalcBasics._calcConcentracion()">Calcular</button></div>
      <div id="conc-result" style="margin-top:1rem"></div>`;
    }
  }
};
