/* Visão geral da profissional: página inicial limpa e sofisticada (sem nomes de alunos).
   Reaproveita os cartões de aniversários (#bd) e de alertas de saúde (#hal) já existentes. */
(function(){
const t6=document.getElementById('t6');if(!t6)return;
const st=document.createElement('style');
st.textContent=`#t6 .hx{max-width:760px;margin:0 auto;padding:6px 0 24px}
#t6 .hx-top{display:flex;align-items:center;gap:18px;margin:8px 0 22px}
#t6 .hx-top img{width:104px;height:auto;flex:none}
#t6 .hx-date{margin:0 0 4px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}
#t6 .hx-top h1{margin:0;font-size:clamp(24px,5.5vw,34px);font-weight:600;letter-spacing:-.01em;line-height:1.15}
#t6 .hx-top h1 span{color:var(--ac)}
#t6 .hx-search{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:16px 20px;margin:0;border-radius:999px;border:1px solid rgba(205,127,90,.55);background:rgba(205,127,90,.07);color:var(--mu);font-size:16px;text-align:left;cursor:pointer;transition:background .2s,border-color .2s}
#t6 .hx-search:focus-within,#t6 .hx-search:hover{background:rgba(205,127,90,.14);border-color:var(--ac);outline:none}
#t6 .hx-search i{font-style:normal;font-size:18px;opacity:.9}
#t6 .hx-stats{display:grid;grid-template-columns:repeat(4,1fr);margin:22px 0 4px;border:1px solid var(--bd);border-radius:18px;background:rgba(255,255,255,.025);overflow:hidden}
#t6 .hx-stats div{padding:16px 10px 14px;text-align:center;border-left:1px solid var(--bd)}#t6 .hx-stats div:first-child{border-left:0}
#t6 .hx-stats b{display:block;font-size:30px;font-weight:300;color:var(--tx);line-height:1.1;font-variant-numeric:tabular-nums}
#t6 .hx-stats small{display:block;margin-top:6px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--mu);line-height:1.25}
#t6 .hx-stats .on b{color:var(--ac)}
#t6 .hx-sec{margin:26px 0 8px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--mu)}
#t6 .hx #bd .c,#t6 .hx #hal .c{margin:10px 0;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,.025);border:1px solid var(--bd)}
#t6 .hx #bd .c .eb,#t6 .hx #hal .c .eb{font-size:11px;letter-spacing:.16em;text-transform:uppercase}
#t6 .hx #bd .c p,#t6 .hx #hal .c p{margin:8px 0;font-size:14.5px;line-height:1.45}
#t6 .hx #bd .bdh{font-size:15px}
#t6 .hx #bd button,#t6 .hx #hal button{margin:6px 8px 0 0;padding:8px 14px;font-size:13px;border-radius:999px}
#t6 .hx-acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
#t6 .hx-acts button{flex:1;min-width:150px;padding:14px 18px;border-radius:14px;font-size:15px;border:1px solid var(--bd);background:transparent;color:var(--tx);cursor:pointer;transition:border-color .2s,background .2s}
#t6 .hx-acts button:hover{border-color:var(--ac);background:rgba(205,127,90,.08)}
#t6 .hx-acts button b{color:var(--ac);font-weight:500;margin-right:6px}
.hm #cont{display:none}
#t6 .hx-search input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:var(--tx,#f4f0fb);font-size:16px;padding:0;margin:0;box-shadow:none}
#t6 .hx-res{margin-top:8px;border:1px solid var(--bd);border-radius:16px;overflow:hidden;background:rgba(255,255,255,.03)}
#t6 .hx-it{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;padding:15px 18px;margin:0;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:transparent;color:var(--tx,#f4f0fb);font-size:16px;cursor:pointer}
#t6 .hx-it:last-child{border-bottom:0}#t6 .hx-it:hover,#t6 .hx-it:active{background:rgba(205,127,90,.12)}
#t6 .hx-it em{font-style:normal;font-size:12px;color:var(--mu);border:1px solid var(--bd);border-radius:99px;padding:2px 9px}
#t6 .hx-no{margin:0;padding:15px 18px;color:var(--mu);font-size:14px}
#t6 .hx-all{display:block;margin:10px auto 0;padding:6px 10px;border:0;background:transparent;color:var(--mu);font-size:13px;text-decoration:underline;cursor:pointer}
@media(max-width:520px){#t6 .hx-top{flex-direction:column;align-items:flex-start;gap:10px}#t6 .hx-top img{width:88px}
 #t6 .hx-stats{grid-template-columns:repeat(2,1fr)}#t6 .hx-stats div:nth-child(3){border-left:0}#t6 .hx-stats div:nth-child(n+3){border-top:1px solid var(--bd)}#t6 .hx-stats b{font-size:26px}}`;
document.head.appendChild(st);

// estrutura nova (o #hs antigo fica oculto para não quebrar o código que o preenche)
const hs0=document.getElementById('hs');
t6.innerHTML=`<div class="hx"><div class="hx-top"><img src="logo.png" alt="Ângela Alves Personal Trainer"><div><p class="hx-date" id="hxd"></p><h1 id="hxg"></h1></div></div>
<div class="hx-find"><div class="hx-search"><i>🔍</i><input id="hxq" type="search" placeholder="Buscar aluno pelo nome" autocomplete="off" autocapitalize="words" aria-label="Buscar aluno pelo nome"></div><div class="hx-res" id="hxr" hidden></div><button class="hx-all" id="hxs" type="button">Gerenciar alunos (inativos e aguardando acesso)</button></div>
<div class="hx-stats" id="hxst"><div id="hxa"><b>—</b><small>Alunos ativos</small></div><div id="hxp"><b>—</b><small>Aguardando acesso</small></div><div id="hxb"><b>—</b><small>Aniversários<br>em 14 dias</small></div><div id="hxl"><b>—</b><small>Alertas<br>de saúde</small></div></div>
<p class="hx-sec" id="hxsa" hidden>Atenção</p><div id="hal"></div><div id="bd"></div>
<div class="hx-acts"><button id="hxn" type="button"><b>＋</b>Novo aluno</button></div></div>`;
if(hs0){hs0.hidden=true;hs0.style.display='none';t6.appendChild(hs0)}

const first=n=>String(n||'').trim().split(/\s+/)[0];
function saud(){const h=new Date().getHours();return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'}
function head(){const me=window.cloudMe,nm=(me&&/\s/.test(String(me.nome||'').trim()))?first(me.nome):'Ângela',d=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 document.getElementById('hxd').textContent=d.charAt(0).toUpperCase()+d.slice(1);
 document.getElementById('hxg').innerHTML=saud()+',<br><span></span>';document.querySelector('#hxg span').textContent=nm}
const set=(id,v)=>{const el=document.getElementById(id);if(!el)return;el.querySelector('b').textContent=v==null?'—':v;el.classList.toggle('on',v>0&&(id=='hxl'||id=='hxb'))};
function nums(){const S1=window.cloudStats||{},B=window.cloudBdays||[],A=window.cloudAlerts||[];
 set('hxa',S1.ativos==null?null:S1.ativos);set('hxp',S1.pend==null?null:S1.pend);
 set('hxb',window.cloudBdays?B.length:null);set('hxl',window.cloudAlerts?A.length:null);
 const sa=document.getElementById('hxsa');if(sa)sa.hidden=!((B.length)||(A.length))}
['bdays','alerts','hstats','cloudctx'].forEach(e=>window.addEventListener(e,()=>{head();nums()}));
const nz=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function res(){const q=nz(document.getElementById('hxq').value).trim(),box=document.getElementById('hxr');
 if(!q){box.hidden=true;box.innerHTML='';return}
 const L=(window.cloudStudents||[]).filter(x=>nz(x.nome).includes(q)).sort((a,b)=>(b.ativo-a.ativo)||(nz(a.nome).startsWith(q)?0:1)-(nz(b.nome).startsWith(q)?0:1)).slice(0,8);
 box.hidden=false;box.innerHTML=L.length?L.map(x=>'<button type="button" class="hx-it" data-open="'+x.id+'"><span></span>'+(x.ativo?'':'<em>inativo</em>')+'</button>').join(''):'<p class="hx-no">'+(window.cloudStudents?'Nenhum aluno encontrado.':'Carregando alunos…')+'</p>';
 box.querySelectorAll('.hx-it').forEach((b,i)=>b.querySelector('span').textContent=L[i].nome)}
document.getElementById('hxq').addEventListener('input',()=>{if(!window.cloudStudents&&window.cloudReload)window.cloudReload();res()});
document.getElementById('hxq').addEventListener('focus',()=>{if(!window.cloudStudents&&window.cloudReload)window.cloudReload()});
window.addEventListener('hstats',()=>{if(document.getElementById('hxq').value.trim())res()});
document.getElementById('hxq').addEventListener('keydown',e=>{if(e.key=='Enter'){const f=document.querySelectorAll('#hxr .hx-it');if(f.length>=1&&window.cloudOpen){f[0].click()}}});
t6.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o&&window.cloudOpen){o.disabled=true;o.firstChild.textContent='Abrindo… ';window.cloudOpen(o.dataset.open);return}const b=e.target.closest('button');if(!b)return;
 if(b.id=='hxs'&&(window.cloudManage||window.cloudFind))(window.cloudManage||window.cloudFind)();
 else if(b.id=='hxn'&&window.cloudNew)window.cloudNew()});
// mantém o render original (outros cartões) e redesenha o cabeçalho
const h0=window.home;
window.home=function(){try{h0()}catch(e){}head();nums()};
head();nums();
})();
