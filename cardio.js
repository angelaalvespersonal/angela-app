/* Registro de exercícios cardiorrespiratórios (caminhada, corrida, bicicleta etc.).
   Cada sessão vira um registro "cardio" (aluno e profissional podem registrar). O esforço usa a CR-10 de Borg,
   escala própria para outras modalidades, sem misturar com a OMNI-RES da musculação. */
(function(){
const MOD=['Caminhada','Corrida','Esteira','Bicicleta (rua)','Bicicleta ergométrica','Elíptico','Natação','Remo','Pular corda','Escada / step','Dança / aeróbica','HIIT / funcional','Outro'];
const RITMO=['Caminhada','Corrida','Esteira'];
const st=document.createElement('style');
st.textContent=`#cdv{position:fixed;inset:0;z-index:80;background:#0b0706;color:#f3e9e2;overflow:auto;padding:16px 16px calc(32px + env(safe-area-inset-bottom,0px));font-family:system-ui,sans-serif}
#cdv .bx{max-width:520px;margin:0 auto}#cdv h2{color:#d99a8c;margin:8px 0}#cdv label{display:block;margin:10px 0 0;font-size:14px;color:#c9b8ad}
#cdv input,#cdv select,#cdv textarea{width:100%;box-sizing:border-box;margin-top:4px;padding:12px;border-radius:10px;border:1px solid #5a3a36;background:#140d0a;color:#fff;font-size:16px}
#cdv .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#cdv button,body.aluno #cdc button,body.aluno .cdh button{display:inline-block!important}
#cdv button.p,.cdh button.p,#cdc button.p{padding:12px 16px;border-radius:10px;border:0;background:#d99a8c;color:#000;font-weight:600;font-size:16px;cursor:pointer;margin:10px 6px 0 0}
#cdv button.b2{padding:10px 14px;border-radius:10px;border:1px solid #d99a8c;background:transparent;color:#d99a8c;cursor:pointer}
.cdr{display:flex;gap:8px;align-items:flex-start;justify-content:space-between;padding:8px 0;border-bottom:1px solid #3a2519}.cdr small{display:block;color:#c9b8ad}.cdr button{padding:6px 10px;font-size:13px;border-radius:8px;border:1px solid #5a3a36;background:transparent;color:#c9b8ad;cursor:pointer}
.cdk{display:flex;gap:14px;flex-wrap:wrap;margin:6px 0}.cdk div{min-width:90px}.cdk b{display:block;font-size:22px}.cdk small{color:#c9b8ad}`;
document.head.appendChild(st);

const pad=n=>String(n).padStart(2,'0');
const tod=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fD=d=>String(d).slice(8,10)+'/'+String(d).slice(5,7)+'/'+String(d).slice(2,4);
const nf=(x,dec=1)=>String(Math.round(x*Math.pow(10,dec))/Math.pow(10,dec)).replace('.',',');
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isNaN(x)?null:x};
const L=()=>(S.cd=S.cd||[]);
const wkStart=d=>{const t=new Date(d+'T12:00'),k=(t.getDay()+6)%7;t.setDate(t.getDate()-k);return t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate())};
const ago=n=>{const t=new Date();t.setDate(t.getDate()-n);return t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate())};
function extra(x){const a=[];
 if(x.km>0&&x.min>0){if(RITMO.includes(x.tp)){const p=x.min/x.km,m=Math.floor(p);let s=Math.round((p-m)*60),mm=m;if(s==60){s=0;mm++}a.push('ritmo '+mm+':'+pad(s)+' min/km')}else a.push(nf(x.km/(x.min/60))+' km/h')}
 return a}
function line(x){const a=[x.min+' min'];if(x.km>0)a.push(nf(x.km)+' km');a.push(...extra(x));if(x.fc)a.push('FC média '+x.fc+' bpm');
 if(x.pse!=null)a.push('esforço '+x.pse+(window.pseCapOf?' ('+window.pseCapOf('borg',x.pse)+')':''));return a.join(' · ')}
function rows(max){const a=L().map((x,i)=>[x,i]).sort((p,q)=>p[0].d==q[0].d?q[1]-p[1]:(p[0].d<q[0].d?1:-1)).slice(0,max);
 return a.length?a.map(([x,i])=>`<div class="cdr"><div><b>${fD(x.d)} — ${esc(x.tp)}</b><small>${esc(line(x))}</small>${x.ob?`<small>“${esc(x.ob)}”</small>`:''}</div><button data-cdx="${i}" aria-label="Excluir registro">Excluir</button></div>`).join(''):'<p class="m">Nenhum cardio registrado ainda.</p>'}
function resumo(){const a=L(),w0=wkStart(tod()),d30=ago(29),sw=a.filter(x=>x.d>=w0),s30=a.filter(x=>x.d>=d30),m=l=>l.reduce((s,x)=>s+(+x.min||0),0),k=l=>l.reduce((s,x)=>s+(+x.km||0),0);
 return{sw:sw.length,mw:m(sw),s30:s30.length,m30:m(s30),k30:k(s30)}}
// cartão (compacto na tela Hoje; completo na Evolução)
window.cardioSlot=v=>{const r=resumo();
 if(v=='hoje')return`<div class="c cdh" data-cdslot="hoje"><b>🏃 Cardio</b><p class="hi">${r.sw?'Esta semana: <b>'+r.sw+(r.sw==1?' sessão':' sessões')+'</b> · <b>'+r.mw+' min</b>':'Registre caminhada, corrida, bike e outras atividades.'}</p><button class="p" data-cdo>Registrar cardio</button></div>`;
 return`<div class="c" id="cdc" data-cdslot="ev"><h3>🏃 Cardio</h3><div class="cdk"><div><b>${r.sw}</b><small>sessões nesta semana</small></div><div><b>${r.mw}</b><small>min nesta semana</small></div><div><b>${r.m30}</b><small>min em 30 dias</small></div>${r.k30>0?`<div><b>${nf(r.k30)}</b><small>km em 30 dias</small></div>`:''}</div>
 <p class="m">Só entram as sessões registradas como realizadas.</p>${rows(8)}<button class="p" data-cdo>Registrar cardio</button></div>`};
function refresh(){document.querySelectorAll('[data-cdslot]').forEach(el=>{const t=document.createElement('div');t.innerHTML=window.cardioSlot(el.dataset.cdslot);el.replaceWith(t.firstElementChild)});
 const l=document.getElementById('cdl');if(l)l.innerHTML=rows(30)}
// tela de registro
function open(){if(document.getElementById('cdv'))return;
 const v=document.createElement('div');v.id='cdv';v.className='stu';
 v.innerHTML=`<div class="bx"><button class="b2" id="cdb">← Voltar</button><h2>🏃 Registrar cardio</h2>
 <label>Data<input id="cdd" type="date" value="${tod()}" max="${tod()}"></label>
 <label>Modalidade<select id="cdt">${MOD.map(m=>`<option>${m}</option>`).join('')}</select></label>
 <div class="g2"><label>Duração (min) *<input id="cdm" inputmode="numeric" placeholder="Ex.: 30"></label><label>Distância (km)<input id="cdk" inputmode="decimal" placeholder="Opcional"></label></div>
 <label>Frequência cardíaca média (bpm)<input id="cdf" inputmode="numeric" placeholder="Opcional"></label>
 ${window.pseHTML?window.pseHTML('cardio','borg'):''}
 <label>Observações<textarea id="cdo" rows="2" placeholder="Como se sentiu, percurso, clima…"></textarea></label>
 <p class="w" id="cdg"></p><button class="p" id="cds">Salvar registro</button>
 <h3 style="color:#d99a8c;margin-top:22px">Últimos registros</h3><div id="cdl">${rows(30)}</div></div>`;
 document.body.appendChild(v);document.body.style.overflow='hidden';v.scrollTop=0}
function close(){const v=document.getElementById('cdv');if(v)v.remove();document.body.style.overflow='';refresh()}
function save(){const g=document.getElementById('cdg'),d=document.getElementById('cdd').value,tp=document.getElementById('cdt').value,min=num(document.getElementById('cdm').value),km=num(document.getElementById('cdk').value),fc=num(document.getElementById('cdf').value);
 const er=m=>{g.textContent=m;g.style.color='#ff9d8a'};
 if(!d||d>tod())return er('Escolha uma data de hoje ou anterior.');
 if(!(min>0)||min>600)return er('Informe a duração em minutos (de 1 a 600).');
 if(km!=null&&(km<0||km>500))return er('A distância deve estar entre 0 e 500 km.');
 if(fc!=null&&(fc<30||fc>230))return er('A frequência cardíaca deve estar entre 30 e 230 bpm.');
 const ps=window.pseSel?window.pseSel('cardio'):null,o={d,tp,min:Math.round(min)};
 if(km>0)o.km=Math.round(km*100)/100;if(fc!=null)o.fc=Math.round(fc);if(ps!=null){o.pse=ps;o.sc='borg'}
 const ob=document.getElementById('cdo').value.trim();if(ob)o.ob=ob.slice(0,300);
 L().push(o);sv();
 ['cdm','cdk','cdf','cdo'].forEach(i=>document.getElementById(i).value='');if(window.pseReset)window.pseReset('cardio');
 const box=document.querySelector('#cdv .pse');if(box){box.querySelectorAll('.pt').forEach(x=>x.classList.remove('on'));const p=box.querySelector('.pst');if(p)p.textContent='Nenhuma opção selecionada.'}
 g.textContent='Registro salvo! 💪';g.style.color='#9be3b0';document.getElementById('cdl').innerHTML=rows(30)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-cdo'))open();
 else if(b.id=='cdb')close();
 else if(b.id=='cds')save();
 else if(b.dataset.cdx!=null){if(confirm('Excluir este registro de cardio?')){L().splice(+b.dataset.cdx,1);sv();refresh()}}});
// aparece na evolução (aluno e profissional)
if(typeof ev=='function'){const e0=ev;ev=function(){e0();const box=document.getElementById('ev');if(box&&!box.querySelector('#cdc'))box.insertAdjacentHTML('beforeend',window.cardioSlot('ev'))}}
window.cardioOpen=open;
})();
