/* Montagem de treinos: séries, repetições, carga, cadência (descida/subida), descanso, observações, imagem e reordenação */
(function(){
const st=document.createElement('style');
st.textContent=`.tx{border-top:1px solid var(--bd);margin:0;background:transparent;overflow:hidden}.tx:first-of-type{border-top:0}.tx.drg{opacity:.45}.tx.ovr{outline:2px dashed var(--ac)}
.th{display:flex;align-items:center;gap:6px;padding:2px 0}.th .hd{cursor:grab;font-size:21px;color:var(--mu);padding:10px 8px 10px 2px;touch-action:none;user-select:none}
.th .tg{flex:1;min-width:0;display:flex!important;align-items:center;gap:10px;background:none!important;border:0!important;box-shadow:none!important;color:var(--tx);text-align:left;padding:11px 2px!important;min-height:48px;cursor:pointer}
.th .tg .n{color:var(--ac);font-size:14px;min-width:22px}.th .tg .nm{flex:1;min-width:0}.th .tg .nm b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.th .tg .nm small{display:block;color:var(--mu);font-size:12px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.th .tg .cv{color:var(--mu);font-size:15px;padding:0 4px}
.tl-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:2px 0 4px}.tl-top .m{margin:0;font-size:12.5px}
.tl-top button{background:none!important;border:0!important;box-shadow:none!important;color:var(--ac)!important;font-weight:600;font-size:13px;padding:6px 2px!important;min-height:0;white-space:nowrap}
.ep{padding:2px 2px 14px 32px}.ep .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px}
.ep .ac2{display:flex;gap:8px;margin-top:12px}.ep .ac2 button{flex:1;padding:9px 6px;font-size:13px}.ep .ac2 .rm{color:#ff9d8a;border-color:#5a2a22}
.ep .im{display:flex;align-items:center;gap:10px;margin:8px 0;flex-wrap:wrap}`;
document.head.appendChild(st);
const tl=document.getElementById('tl');if(!tl)return;
const OPEN=new Set();let DRAG=null,PICK=null;
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isNaN(x)?null:x};
const PRE=[30,45,60,90,120,180];
const sr=x=>{const m=String(x.s||'').match(/(\d+)\s*[x×X]\s*(\d+)/);return{se:x.se!=null&&x.se!==''?x.se:(m?m[1]:''),re:x.re!=null&&x.re!==''?x.re:(m?m[2]:'')}};
const seg=n=>n+(n==1?' segundo':' segundos');
window.cadText=x=>{const a=[];if(x.ex!=null&&x.ex!=='')a.push('Descida: '+seg(x.ex));if(x.co!=null&&x.co!=='')a.push('Subida: '+seg(x.co));return a.join(' | ')};
function sum(x){const r=sr(x),a=[];if(r.se||r.re)a.push((r.se||'?')+' × '+(r.re||'?'));else if(x.s)a.push(x.s);
 if(x.ca)a.push(x.ca+' kg');const c=window.cadText(x);if(c)a.push(c);if(x.de)a.push('descanso '+x.de+' s');return a.join(' · ')||'sem detalhes ainda'}
const emp=v=>v==null||v==='';
const cdf=()=>(S.tr[L]&&S.tr[L].cad)||{};
function fillCad(){const c=cdf(),a=S.tr[L].e;let ch=false;
 a.forEach(x=>{const inh=x.cd===1||(emp(x.ex)&&emp(x.co)&&!x.cx);if(!inh||x.cx)return;
  const ne=emp(c.ex)?null:c.ex,nc=emp(c.co)?null:c.co;if(ne==null&&nc==null&&x.cd!==1)return;
  if((x.ex==null?null:x.ex)!==ne||(x.co==null?null:x.co)!==nc||x.cd!==1){if(ne==null)delete x.ex;else x.ex=ne;if(nc==null)delete x.co;else x.co=nc;x.cd=1;ch=true}});
 return ch}
const nrm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const mv=(a,i,j)=>{if(j<0||j>=a.length||i==j)return;const[x]=a.splice(i,1);a.splice(j,0,x)};
function row(x,i){const e=S.lib.find(y=>y.id==x.id),r=sr(x),open=OPEN.has(x),pre=PRE.includes(+x.de),cust=x.de&&!pre;
 return`<div class="tx" draggable="false" data-i="${i}"><div class="th"><span class="hd" title="Arraste para mudar a ordem">☰</span>
 <button class="tg" data-ed="${i}" aria-expanded="${open}"><b class="n">${i+1}.</b><span class="nm"><b>${esc(e?e.n:'(exercício excluído)')}</b><small>${esc(sum(x))}</small></span><span class="cv">${open?'⌃':'⌄'}</span></button></div>
 ${open?`<div class="ep"><div class="g">
  <label>Séries<input data-f="se" data-i="${i}" inputmode="numeric" value="${esc(r.se)}"></label><label>Repetições<input data-f="re" data-i="${i}" placeholder="12 ou 8-12" value="${esc(r.re)}"></label>
  <label>Carga (kg)<input data-f="ca" data-i="${i}" inputmode="decimal" value="${esc(x.ca||'')}"></label>
  <label>Fase excêntrica — descida (segundos)<input data-f="ex" data-i="${i}" inputmode="decimal" value="${esc(x.ex==null?'':x.ex)}"></label>
  <label>Fase concêntrica — subida (segundos)<input data-f="co" data-i="${i}" inputmode="decimal" value="${esc(x.co==null?'':x.co)}"></label>
  <label>Intervalo de descanso<select data-f="dsel" data-i="${i}"><option value="">Não definido</option>${PRE.map(p=>`<option value="${p}" ${+x.de==p?'selected':''}>${p} segundos</option>`).join('')}<option value="p" ${cust?'selected':''}>Personalizado</option></select></label>
  <label ${cust?'':'hidden'} data-cw="${i}">Descanso personalizado (segundos)<input data-f="dcu" data-i="${i}" inputmode="numeric" value="${cust?esc(x.de):''}"></label></div>
  <label>Observações técnicas<textarea data-f="ob" data-i="${i}" rows="2">${esc(x.ob||'')}</textarea></label>
  <label>Link do vídeo (opcional)<input data-f="vu" data-i="${i}" type="url" placeholder="https://" value="${esc(e&&e.u?e.u:'')}"></label><p class="m" data-vm="${i}">O vídeo fica no exercício e aparece em todos os treinos que o usam.</p>
  ${x.cx?`<button data-cdr="${i}">Voltar à cadência padrão do treino</button>`:(cdf().ex!=null||cdf().co!=null?'<p class="m">Usando a cadência padrão do treino. Edite os campos acima para mudar só neste exercício.</p>':'')}
  <div class="ac2"><button data-up="${i}" title="Mover para cima" ${i==0?'disabled':''}>↑ Subir</button><button data-dn="${i}" title="Mover para baixo" ${i==S.tr[L].e.length-1?'disabled':''}>↓ Descer</button><button class="rm" data-rm="${i}">Remover</button></div></div>`:''}</div>`}
function paint(){const a=S.tr[L].e;
 if(fillCad())sv();
 const c=cdf(),i1=document.getElementById('cdex'),i2=document.getElementById('cdco');
 if(i1&&document.activeElement!==i1)i1.value=emp(c.ex)?'':c.ex;if(i2&&document.activeElement!==i2)i2.value=emp(c.co)?'':c.co;
 const sl=document.getElementById('tqs');if(sl){const e=S.lib.find(y=>y.id==PICK);sl.textContent=e?'Selecionado: '+e.n+'. Agora toque em “Adicionar ao treino”.':''}
 const all=a.length&&a.every(x=>OPEN.has(x));
 tl.innerHTML=a.length?'<div class="tl-top"><p class="m">Toque no exercício para editar. Arraste pelo ☰ para mudar a ordem.</p><button data-all="1">'+(all?'Recolher todos ⌃':'Expandir todos ⌄')+'</button></div>'+a.map(row).join(''):'<p class="m">Treino '+L+' vazio. Adicione exercícios abaixo.</p>'}
const tr1=tr;tr=function(){tr1();paint()};
window.treinoMove=(i,j)=>{const a=S.tr[L].e;mv(a,i,j);sv();paint()};

tl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,a=S.tr[L].e;
 if(d.up!=null){mv(a,+d.up,+d.up-1);sv();paint()}
 else if(d.dn!=null){mv(a,+d.dn,+d.dn+1);sv();paint()}
 else if(d.all!=null){const al=a.length&&a.every(x=>OPEN.has(x));a.forEach(x=>al?OPEN.delete(x):OPEN.add(x));paint()}
 else if(d.ed!=null){const x=a[+d.ed];OPEN.has(x)?OPEN.delete(x):OPEN.add(x);paint()}
 else if(d.cdr!=null){const x=a[+d.cdr];delete x.cx;x.cd=1;fillCad();sv();paint()}
});
// campos de edição (um por vez, sem recriar a tela enquanto digita)
tl.addEventListener('input',e=>{const t=e.target,f=t.dataset.f;if(!f)return;const x=S.tr[L].e[+t.dataset.i];if(!x)return;
 if(f=='se'||f=='re'||f=='ca'||f=='ob')x[f]=t.value;
 else if(f=='ex'||f=='co'){const v=num(t.value);if(v==null)delete x[f];else x[f]=v;x.cx=1;delete x.cd}
 else if(f=='vu'){const ex=S.lib.find(y=>y.id==x.id),m=tl.querySelector('[data-vm="'+t.dataset.i+'"]'),u=t.value.trim();if(!ex)return;
  if(!u){delete ex.u;if(m)m.textContent='Vídeo removido deste exercício.'}else if(/^https?:\/\//i.test(u)){ex.u=u;if(m)m.textContent='Vídeo salvo.'}else{if(m)m.textContent='O link deve começar com https://';return}}
 else if(f=='dcu'){const v=num(t.value);if(v==null)delete x.de;else x.de=Math.round(v)}
 else return;
 const sm=t.closest('.tx').querySelector('.nm small');if(sm)sm.textContent=sum(x);sv()});
tl.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.f=='dsel'){const x=S.tr[L].e[+t.dataset.i],w=tl.querySelector('[data-cw="'+t.dataset.i+'"]');
  if(t.value==''){delete x.de;w.hidden=true}else if(t.value=='p'){w.hidden=false;const c=num(w.querySelector('input').value);if(c==null)delete x.de;else x.de=Math.round(c)}else{x.de=+t.value;w.hidden=true;w.querySelector('input').value=''}
  t.closest('.tx').querySelector('.nm small').textContent=sum(x);sv()}});
// arrastar e soltar (só pela alça ☰, para não atrapalhar a digitação)
tl.addEventListener('mousedown',e=>{const r=e.target.closest('.tx');tl.querySelectorAll('.tx').forEach(x=>x.draggable=false);if(r&&e.target.closest('.hd'))r.draggable=true});
tl.addEventListener('dragstart',e=>{const r=e.target.closest&&e.target.closest('.tx');if(!r)return;DRAG=+r.dataset.i;r.classList.add('drg');try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(DRAG))}catch(_){}});
tl.addEventListener('dragover',e=>{if(DRAG==null)return;e.preventDefault();tl.querySelectorAll('.ovr').forEach(x=>x.classList.remove('ovr'));const r=e.target.closest('.tx');if(r)r.classList.add('ovr')});
tl.addEventListener('drop',e=>{if(DRAG==null)return;e.preventDefault();const r=e.target.closest('.tx'),a=S.tr[L].e;if(r){const j=+r.dataset.i;mv(a,DRAG,j);sv()}DRAG=null;paint()});
tl.addEventListener('dragend',()=>{DRAG=null;paint()});
// ao adicionar um exercício, abre a edição dele
document.getElementById('t5').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id=='addE'){const a=S.tr[L].e;if(a.length){OPEN.add(a[a.length-1]);paint()}}});
// cadência padrão do treino
const cd=document.createElement('div');cd.id='cdp';
cd.innerHTML='<details><summary>Cadência padrão do treino (opcional)</summary><div class="g"><label>Cadência padrão — descida (segundos)<input id="cdex" inputmode="decimal" placeholder="Ex.: 3"></label><label>Cadência padrão — subida (segundos)<input id="cdco" inputmode="decimal" placeholder="Ex.: 2"></label></div><p class="m">Vale para todos os exercícios deste treino que você não editou, e os novos já entram com ela. Dá para editar em cada exercício.</p><button id="cdall">Aplicar a todos os exercícios</button></details>';
tl.parentNode.insertBefore(cd,tl.nextSibling);
cd.addEventListener('input',e=>{const t=e.target;if(t.id!='cdex'&&t.id!='cdco')return;const v=num(t.value),k=t.id=='cdex'?'ex':'co';
 const c=Object.assign({},cdf());if(v==null)delete c[k];else c[k]=v;S.tr[L].cad=c;fillCad();sv();paint()});
cd.addEventListener('click',e=>{if(e.target.id!='cdall')return;const a=S.tr[L].e;if(!a.length)return;
 if(!confirm('Aplicar esta cadência a todos os exercícios do treino '+L+'? Os valores que você editou em exercícios individuais serão substituídos.'))return;
 a.forEach(x=>{delete x.cx;x.cd=1});fillCad();sv();paint()});
// busca de exercício (lupa) no lugar da lista
const sel=document.getElementById('tex');
if(sel){const lab=sel.closest('label'),row=lab.parentNode;lab.hidden=true;
 const bx=document.createElement('div');bx.id='exs';
 bx.innerHTML='<label><svg class="lp" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2 20 20"/></svg> Buscar exercício<input id="tq" type="search" placeholder="Digite o nome ou o grupo muscular" autocomplete="off"></label><div id="tqr"></div><p class="m" id="tqs"></p>';
 row.parentNode.insertBefore(bx,row);
 const tq=document.getElementById('tq'),rs=document.getElementById('tqr');
 const draw=()=>{const q=nrm(tq.value).trim();if(!q){rs.innerHTML='';return}
  const l=S.lib.filter(e=>nrm(e.n).includes(q)||nrm(e.g).includes(q)).slice(0,8);
  rs.innerHTML=l.length?l.map(e=>`<button data-pk="${esc(e.id)}" style="display:block;width:100%;text-align:left;margin:4px 0">${esc(e.n)}<small style="display:block;opacity:.7">${esc(e.g||'')}${e.u?' · ▶ vídeo':''}</small></button>`).join(''):'<p class="m">Nenhum exercício encontrado. Cadastre abaixo em “Cadastrar exercício e vídeos”.</p>'};
 tq.addEventListener('input',draw);
 tq.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();const b=rs.querySelector('[data-pk]');if(b)b.click()}});
 rs.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;PICK=b.dataset.pk;tq.value='';rs.innerHTML='';paint()});
 // antes do botão original: usa o exercício escolhido na busca
 document.getElementById('t5').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.id!='addE')return;
  const m=document.getElementById('tm');if(!PICK||!S.lib.some(y=>y.id==PICK)){e.stopImmediatePropagation();e.stopPropagation();if(m)m.textContent='Busque e toque no exercício desejado primeiro.';return}
  sel.innerHTML='<option value="'+esc(PICK)+'">x</option>';sel.value=PICK;PICK=null;setTimeout(paint,0)},true);
 // biblioteca escondida: só fica o cadastro de exercícios e vídeos
 const lq=document.getElementById('lq');if(lq){const card=lq.closest('.c');
  [lq.closest('label'),document.getElementById('lf'),document.getElementById('lc'),document.getElementById('la')].forEach(x=>x&&(x.hidden=true));
  card.querySelectorAll(':scope > p.m').forEach(p=>p.hidden=true);const h=card.querySelector('h3');if(h)h.textContent='Cadastrar exercício e vídeos';
  const d=card.querySelector('details');if(d)d.open=false}}
tr();
})();
