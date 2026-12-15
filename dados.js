/* Dados pessoais (aba nova), visão geral acolhedora e aniversários — modo profissional e base para o aluno */
(function(){
const st=document.createElement('style');
st.textContent=`main>.c:first-child{display:none}
#tb button[data-i="0"]{order:0}#tb button[data-i="7"]{order:1}#tb button:not([data-i="0"]):not([data-i="7"]){order:2}
.wl{text-align:center;padding:8px 0 4px}.wl img{display:block;width:min(300px,82%);margin:0 auto 10px}
.wl h1{font-size:clamp(24px,5vw,34px);margin:6px 0 4px}.wl p{margin:2px 0;color:var(--mu)}
#t6 .st .c{background:rgba(255,255,255,.04)}#t6 .st b{font-size:30px;color:var(--ac)}
.hm #cnm{display:none}.bdc{border-color:var(--ac)}.bdc p{margin:6px 0}.bdh{font-size:16px}`;
document.head.appendChild(st);
const first=n=>String(n||'').trim().split(/\s+/)[0],pad=n=>String(n).padStart(2,'0');

/* 1) aba "Dados pessoais": reaproveita nome, nascimento e sexo do cartão antigo */
const lab=id=>{const e=document.getElementById(id);return e&&e.closest('label')};
const t8=document.createElement('section');t8.className='tab stu';t8.id='t8';t8.hidden=true;
t8.innerHTML=`<h2>Dados pessoais</h2>
<div class="c"><h3>Identificação</h3><div class="g" id="d1"></div><p class="r">Idade: <b id="dpi">—</b> · Aniversário: <b id="dpa">—</b></p></div>
<div class="c"><h3>Contato</h3><div class="g" id="d2"></div></div>
<div class="c"><h3>Contato de urgência</h3><div class="g" id="d3"></div></div>
<div class="c" id="mdc"><h3>Acompanhamento</h3><div class="g" id="d5"></div><p class="m">Todos os alunos podem registrar as próprias aferições (pressão, FC, glicemia) pelo app. A modalidade serve para você organizar o acompanhamento.</p></div>
<div class="c"><h3>Saúde essencial</h3><div class="g" id="d4"></div><p class="m">Medicações, lesões e doenças ficam na aba Anamnese.</p></div>`;
document.querySelector('main').appendChild(t8);
['nome','nasc_d','sexo'].forEach(id=>{const l=lab(id);if(l)document.getElementById('d1').appendChild(l)});
const dv=lab('dav_d'),bs=document.getElementById('bs');if(dv&&bs)bs.insertBefore(dv,bs.firstChild); // data da avaliação passa para a aba Avaliação
document.getElementById('d2').innerHTML=F('tel','Telefone / WhatsApp','tel')+F('end','Endereço (rua, número, bairro, cidade)','text');
document.getElementById('d3').innerHTML=F('urn','Nome do contato de urgência','text')+F('urp','Parentesco','text')+F('urt','Telefone de urgência','tel');
document.getElementById('d5').innerHTML=SE('mod','Modalidade do aluno',[['presencial','Presencial'],['online','Consultoria online']]);
document.getElementById('d4').innerHTML=TA('ale_d','Alergias (medicamentos, alimentos, materiais)')+F('tsg','Tipo sanguíneo (opcional)','text');
['tel','end','urn','urp','urt','tsg','mod'].forEach(id=>{const el=document.getElementById(id);if(S.v[id]!=null)el.value=S.v[id];el.addEventListener('input',()=>{S.v[id]=el.value;sv()})});
const a=document.getElementById('ale'),ad=document.getElementById('ale_d'); // alergias: mesmo dado da anamnese
ad.value=a.value||S.v.ale||'';
ad.addEventListener('input',()=>{a.value=ad.value;a.dispatchEvent(new Event('input',{bubbles:true}))});
a.addEventListener('input',()=>{ad.value=a.value});
document.getElementById('t0').classList.add('stu');
document.querySelectorAll('#t8 input,#t8 select,#t8 textarea,#t0 input,#t0 select,#t0 textarea').forEach(e=>e.disabled=false); // o app trava tudo no início; aqui o aluno precisa digitar
document.getElementById('tb').insertAdjacentHTML('beforeend','<button data-i="7">Dados pessoais</button>');
function upd(){const iso0=(document.getElementById('nasc')||{}).value;let i='—',n='—';
 if(iso0){const B=new Date(iso0+'T12:00'),T=new Date();let y=T.getFullYear()-B.getFullYear();if(T.getMonth()<B.getMonth()||(T.getMonth()==B.getMonth()&&T.getDate()<B.getDate()))y--;i=y>=0?y+' anos':'—';n=pad(B.getDate())+'/'+pad(B.getMonth()+1)}
 document.getElementById('dpi').textContent=i;document.getElementById('dpa').textContent=n}
document.getElementById('nasc_d').addEventListener('input',()=>setTimeout(upd,0));upd();
document.getElementById('tb').addEventListener('click',e=>{if(e.target.dataset.i=='7')upd()});
window.dadosUpd=upd;
/* aferições: usa a hora local (o app gravava em UTC) */
const agora=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16);
window.agoraLocal=agora;
document.addEventListener('click',e=>{if(e.target.id=='addS'){const sd=document.getElementById('sd');if(sd&&!sd.value)sd.value=agora()}},true);

/* 2) visão geral mais limpa e acolhedora */
const hero=document.querySelector('#t6 .hero');
if(hero)hero.outerHTML='<div class="wl"><img src="logo.png" alt="Ângela Alves Personal Trainer"><h1 id="wh"></h1><p id="wd"></p></div><div id="bd"></div><div id="hal"></div>';
const qg=document.querySelector('#t6 .qa .g');if(qg){qg.insertAdjacentHTML('afterbegin','<button id="qf"><svg class="lp" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2 20 20"/></svg> Buscar aluno</button>');qg.insertAdjacentHTML('beforeend','<button data-go="7">Dados pessoais</button>')}
function greet(){const me=window.cloudMe,nm=first(me&&me.nome),d=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const wh=document.getElementById('wh'),wd=document.getElementById('wd');if(!wh||!wd)return;
 wh.textContent=nm?'Bem-vinda, '+nm+' <span style="color:#d99a8c">♥︎</span>':'Bem-vinda <span style="color:#d99a8c">♥︎</span>';
 wd.textContent=d.charAt(0).toUpperCase()+d.slice(1)}

/* 3) aniversariantes */
let bdShow=false;
function bd(){const el=document.getElementById('bd');if(!el)return;const L=window.cloudBdays||[];if(!L.length){el.innerHTML='';return}
 const hj=L.filter(x=>x.dias==0),pr=L.filter(x=>x.dias>0),canN=('Notification' in window)&&Notification.permission=='default',pl=n=>n==1?'1 aluno':n+' alunos';
 el.innerHTML='<div class="c bdc"><span class="eb">Aniversários</span>'
  +(hj.length?`<p class="bdh">🎂 <b>Hoje</b> ${hj.length==1?'é aniversário de':'são aniversários de'} <b>${pl(hj.length)}</b>! Que tal enviar uma mensagem? 🎉</p>`:'')
  +(pr.length?`<p>🎈 Nos próximos 14 dias: <b>${pl(pr.length)}</b></p>`:'')
  +'<button id="bdv">'+(bdShow?'Ocultar nomes':'Ver quem')+'</button>'
  +(bdShow?hj.map(x=>`<p>🎂 ${esc(x.nome)} — hoje · ${x.idade} anos</p>`).join('')+pr.map(x=>`<p>🎈 ${esc(x.nome)} — ${pad(x.dia)}/${pad(x.mes)} (${x.dias==1?'amanhã':'em '+x.dias+' dias'}) · ${x.idade} anos</p>`).join(''):'')
  +(canN?'<button id="nt">🔔 Ativar avisos neste aparelho</button><p class="m">Os avisos aparecem quando você abre o app.</p>':'')+'</div>'}
/* 4) alertas de saúde (relação cintura-quadril acima da referência da OMS) */
let alShow=false;
function alr(){const el=document.getElementById('hal');if(!el)return;const L=window.cloudAlerts||[];if(!L.length){el.innerHTML='';return}
 const pl=n=>n==1?'1 aluno':n+' alunos';
 el.innerHTML='<div class="c bdc" style="border-color:#ffb454"><span class="eb" style="color:#ffb454">⚠️ Alertas de saúde</span><p><b>'+pl(L.length)+'</b> com relação cintura-quadril acima da referência da OMS na última avaliação.</p>'
  +'<button id="alv">'+(alShow?'Ocultar nomes':'Ver quem')+'</button>'
  +(alShow?L.map(x=>'<div style="display:flex;gap:6px;align-items:center;margin:6px 0"><span style="flex:1">'+esc(x.nome)+' — RCQ '+x.rcq.toFixed(2).replace('.',',')+' (ref. '+x.lim.toFixed(2).replace('.',',')+')</span><button data-op="'+esc(x.id)+'" style="width:auto">Abrir</button></div>').join('')+'<p class="m">Sinal de alerta para avaliação individualizada. Não é diagnóstico.</p>':'')+'</div>'}
function notify(t,b){try{if(!('Notification' in window)||Notification.permission!=='granted')return false;
 if(navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(r=>r.showNotification(t,{body:b,icon:'icon-192.png'})).catch(()=>{try{new Notification(t,{body:b})}catch(e){}});else new Notification(t,{body:b});return true}catch(e){return false}}
function bdayNotify(){const L=(window.cloudBdays||[]).filter(x=>x.dias==0);if(!L.length)return;const k=iso(new Date());
 try{if(localStorage.getItem('ts_bn')==k)return}catch(e){}
 if(notify('🎂 Aniversário hoje',L.length==1?'1 aluno faz aniversário hoje. Abra o app para ver.':L.length+' alunos fazem aniversário hoje. Abra o app para ver.')){try{localStorage.setItem('ts_bn',k)}catch(e){}}}
document.getElementById('t6').addEventListener('click',e=>{if(e.target.id=='qf'&&window.cloudFind)window.cloudFind();if(e.target.id=='bdv'){bdShow=!bdShow;bd()}if(e.target.id=='alv'){alShow=!alShow;alr()}if(e.target.dataset&&e.target.dataset.op&&window.cloudOpen)window.cloudOpen(e.target.dataset.op);if(e.target.id=='nt'&&window.Notification)Notification.requestPermission().then(()=>{bd();bdayNotify()})});
window.addEventListener('bdays',()=>{bd();bdayNotify()});window.addEventListener('alerts',alr);

const home0=window.home;
window.home=function(){home0();const hs=document.getElementById('hs');if(hs&&hs.children[3])hs.children[3].remove();greet();bd()};
window.home();
function hm(){const t=document.getElementById('t6');document.body.classList.toggle('hm',!!t&&!t.hidden)}
document.getElementById('tb').addEventListener('click',()=>setTimeout(hm,0));hm();
})();
