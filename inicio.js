/* Visão geral da profissional: página inicial limpa e sofisticada (sem nomes de alunos).
   Reaproveita os cartões de aniversários (#bd) e de alertas de saúde (#hal) já existentes. */
(function(){
const t6=document.getElementById('t6');if(!t6)return;
const st=document.createElement('style');
st.textContent=`.lp{vertical-align:-.14em;flex:none}#t6 .hx{max-width:760px;margin:0 auto;padding:6px 0 24px}
#t6 .hx-top{display:flex;align-items:center;gap:12px;margin:4px 0 6px}
#t6 .hx-top img{height:88px;width:auto;flex:none;margin:0}
#t6 .hx-date{margin:0;font-size:15px;color:var(--mu)}#t6 #hxg:empty{display:none}#t6 #hxg:empty+.hx-date{font:italic 400 20px/1.25 'Cormorant Garamond',Georgia,serif;color:var(--tx,#f3ece6)}
#t6 .hx-top h1{margin:0 0 2px;font-size:clamp(28px,5.4vw,38px);font-weight:600;letter-spacing:-.01em;line-height:1.15}
#t6 .hx-top h1 span{color:inherit}
#t6 .hx-search{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:16px 20px;margin:0;border-radius:999px;border:1px solid rgba(217,154,140,.55);background:rgba(217,154,140,.07);color:var(--mu);font-size:16px;text-align:left;cursor:pointer;transition:background .2s,border-color .2s}
#t6 .hx-search:focus-within,#t6 .hx-search:hover{background:rgba(217,154,140,.14);border-color:var(--ac);outline:none}
#t6 .hx-search i{font-style:normal;font-size:19px;color:var(--ac,#d99a8c);display:flex;align-items:center}
#t6 .hx-stats{display:grid;grid-template-columns:repeat(3,1fr);margin:22px 0 4px;border:1px solid var(--bd);border-radius:18px;background:rgba(255,255,255,.025);overflow:hidden}
#t6 .hx-stats div{padding:16px 10px 14px;text-align:center;border-left:1px solid var(--bd)}#t6 .hx-stats div:first-child{border-left:0}
#t6 .hx-stats b{display:block;font-size:30px;font-weight:300;color:var(--tx);line-height:1.1;font-variant-numeric:tabular-nums}
#t6 .hx-stats small{display:block;margin-top:6px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--mu);line-height:1.25}
#t6 .hx-stats .on b{color:var(--ac)}#t6 #hxa{cursor:pointer;position:relative}#t6 #hxa::after{content:'›';position:absolute;top:8px;right:10px;color:var(--ac);font-size:20px;line-height:1;transition:transform .2s}#t6 #hxa.open::after{transform:rotate(90deg)}#t6 #hxa:hover{background:rgba(217,154,140,.08)}
#t6 #hxm{margin:8px 0 4px;border:1px solid var(--bd);border-radius:18px;background:rgba(255,255,255,.025);padding:10px 12px 12px}#t6 #hxm[hidden]{display:none}
#t6 .hxm-tabs{display:flex;gap:8px;margin:0 0 8px}#t6 .hxm-tabs button{flex:1;padding:9px 0;border-radius:12px;border:1px solid var(--bd);background:transparent;color:var(--mu);font-size:13px;cursor:pointer}#t6 .hxm-tabs button.on{border-color:var(--ac);color:var(--tx)}
#t6 .hxm-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--bd)}#t6 .hxm-row:first-of-type{border-top:0}#t6 .hxm-row .nm{flex:1;min-width:0;text-align:left;background:none;border:0;color:var(--tx);font-size:15px;padding:8px 2px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#t6 .hxm-row .tg{flex:none;padding:8px 12px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:var(--ac);font-size:13px;cursor:pointer}#t6 .hxm-no{margin:6px 2px;font-size:13px;color:var(--mu)}
#t6 .hx-mg{display:flex!important;align-items:center;justify-content:space-between;width:100%;margin:10px 0 4px;padding:14px 18px!important;border:1px solid var(--bd)!important;border-radius:18px!important;background:rgba(255,255,255,.025)!important;box-shadow:none!important;color:var(--tx)!important;text-align:left;cursor:pointer}
#t6 .hx-mg span{display:block}#t6 .hx-mg b{display:block;font-size:17px;font-weight:400;color:var(--tx);line-height:1.2}
#t6 .hx-mg small{display:block;margin-top:5px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--mu)}
#t6 .hx-mg i{font-style:normal;font-size:26px;font-weight:300;color:var(--ac);line-height:1}
#t6 .hx-sec{margin:26px 0 8px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--mu)}
#t6 .hx #bd .c,#t6 .hx #hal .c{margin:10px 0;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,.025);border:1px solid var(--bd)}
#t6 .hx #bd .c .eb,#t6 .hx #hal .c .eb{font-size:11px;letter-spacing:.16em;text-transform:uppercase}
#t6 .hx #bd .c p,#t6 .hx #hal .c p{margin:8px 0;font-size:14.5px;line-height:1.45}
#t6 .hx #bd .bdh{font-size:15px}
#t6 .hx #bd button,#t6 .hx #hal button{margin:6px 8px 0 0;padding:8px 14px;font-size:13px;border-radius:999px}
#t6 .hx-acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
#t6 .hx-acts button{flex:1;min-width:150px;padding:14px 18px;border-radius:14px;font-size:15px;border:1px solid var(--bd);background:transparent;color:var(--tx);cursor:pointer;transition:border-color .2s,background .2s}
#t6 .hx-acts button:hover{border-color:var(--ac);background:rgba(217,154,140,.08)}
#t6 .hx-acts button b{color:var(--ac);font-weight:500;margin-right:6px}
.hm #cont,.hm #idcard,body.nostu #idcard,body.nostu #cont{display:none!important}
#t6 .hx-search input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:var(--tx,#f4f0fb);font-size:16px;padding:0;margin:0;box-shadow:none}
#t6 .hx-res{margin-top:8px;border:1px solid var(--bd);border-radius:16px;overflow:hidden;background:rgba(255,255,255,.03)}
#t6 .hx-it{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;padding:15px 18px;margin:0;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:transparent;color:var(--tx,#f4f0fb);font-size:16px;cursor:pointer}
#t6 .hx-it:last-child{border-bottom:0}#t6 .hx-it:hover,#t6 .hx-it:active{background:rgba(217,154,140,.12)}
#t6 .hx-it em{font-style:normal;font-size:12px;color:var(--mu);border:1px solid var(--bd);border-radius:99px;padding:2px 9px}
#t6 .hx-no{margin:0;padding:15px 18px;color:var(--mu);font-size:14px}
#t6 .hx-all{display:block;margin:10px auto 0;padding:6px 10px;border:0;background:transparent;color:var(--mu);font-size:13px;text-decoration:underline;cursor:pointer}
#t6 .hx-tx{min-width:0;flex:1}#t6 .hx-fr{position:relative;margin:14px 0 20px;padding:14px 16px 14px 44px;border:1px solid rgba(232,165,150,.35);border-left:4px solid #e8a596;border-radius:14px;background:linear-gradient(90deg,rgba(232,165,150,.14),rgba(232,165,150,.04));color:var(--tx,#f3ece6);line-height:1.4;max-width:560px}#t6 .hx-fr::before{content:'“';position:absolute;left:12px;top:2px;font:600 46px/1 'Cormorant Garamond',Georgia,serif;color:#e8a596}
@media(max-width:520px){#t6 .hx-top h1{font-size:21px}#t6 .hx-date{font-size:14px}#t6 #hxg:empty+.hx-date{font-size:18px}#t6 .hx-top img{height:76px}
 #t6 .hx-stats div{padding:14px 4px 12px}#t6 .hx-stats b{font-size:26px}#t6 .hx-stats small{font-size:9.5px;letter-spacing:.07em}}`;
document.head.appendChild(st);

// estrutura nova (o #hs antigo fica oculto para não quebrar o código que o preenche)
const hs0=document.getElementById('hs');
t6.innerHTML=`<div class="hx"><div class="hx-top"><div class="lg"><img src="logo-ts.png" alt="Ângela Alves"><b>Ângela Alves</b><i>Personal Trainer</i></div><div class="hx-tx"><h1 id="hxg"></h1><p class="hx-date" id="hxd"></p></div></div><p class="hx-fr" id="hxf"></p>
<div class="hx-find"><div class="hx-search"><i><svg class="lp" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2 20 20"/></svg></i><input id="hxq" type="search" placeholder="Buscar aluno pelo nome" autocomplete="off" autocapitalize="words" aria-label="Buscar aluno pelo nome"></div><div class="hx-res" id="hxr" hidden></div></div>
<div class="hx-stats" id="hxst"><div id="hxa" role="button" tabindex="0" aria-label="Alunos: abrir a lista para ativar ou inativar"><b>—</b><small>Alunos</small></div><div id="hxb"><b>—</b><small>Aniversários<br>em 14 dias</small></div><div id="hxl"><b>—</b><small>Alertas<br>de saúde</small></div></div><div id="hxm" hidden></div>
<p class="hx-sec" id="hxsa" hidden>Atenção</p><div id="hal"></div><div id="bd"></div>
<div class="hx-acts"><button id="hxn" type="button"><b>＋</b>Novo aluno</button></div></div>`;
if(hs0){hs0.hidden=true;hs0.style.display='none';t6.appendChild(hs0)}

const first=n=>String(n||'').trim().split(/\s+/)[0];
function saud(){const h=new Date().getHours();return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'}
const FR=["Cada aluno que você acompanha está construindo uma versão mais forte de si. Você faz parte disso.", "Pequenos progressos, somados todos os dias, viram grandes transformações.", "Ensinar a se movimentar é ensinar a viver com mais liberdade.", "Constância vale mais que intensidade de um dia só, para quem treina e para quem orienta.", "Hoje alguém vai conseguir algo que ontem parecia impossível, e você ajudou.", "Cuidar das pessoas começa por escutar. Boas decisões de treino nascem daí.", "Cada avaliação registrada é uma história de evolução em andamento.", "Seu olhar atento faz o aluno se sentir visto. Isso também treina a confiança.", "Descanso também é parte do plano. Cuide de você como cuida dos seus alunos.", "Boas rotinas são construídas com paciência, e você tem de sobra.", "O resultado aparece no tempo de cada pessoa. Respeitar isso é parte da técnica.", "Um elogio sincero depois de um treino difícil pode mudar a semana de alguém.", "Organização hoje é tranquilidade amanhã. Registrar bem é cuidar bem.", "Você não treina só corpos: você ajuda pessoas a acreditarem em si.", "Todo grande resultado começa com um primeiro treino bem acolhido.", "A melhor motivação é ver o aluno perceber sozinho o quanto evoluiu.", "Dias corridos também contam. Faça o que é possível e faça bem.", "Ensinar com clareza é uma forma de respeito.", "Seu trabalho cuida da saúde de muita gente, inclusive de quem ainda nem começou.", "Celebre o que já foi conquistado antes de olhar para a próxima meta.", "Cada treino bem orientado deixa o aluno um pouco mais confiante.", "Persistir com carinho vale mais do que cobrar com pressa.", "Quem se sente acolhido volta. E quem volta, evolui.", "Você é referência de cuidado para muitas pessoas. Isso tem valor.", "Aprender sempre é o que mantém o seu trabalho vivo.", "Um passo por vez também leva longe, e leva junto quem você orienta.", "Foco no processo: os números acompanham quem continua aparecendo.", "Seu entusiasmo contagia. Comece o dia lembrando por que escolheu esta profissão.", "Cada aluno é único, e o melhor plano é o que cabe na vida dele.", "Respire, organize o dia e siga. O que importa é o próximo bom atendimento.", "A evolução de hoje é construída com os registros de ontem.", "Gratidão pelo que já foi feito, vontade de fazer ainda melhor.", "Treinar é um convite diário ao cuidado. Você renova esse convite todos os dias.", "Mesmo no dia difícil, um bom acolhimento muda o clima de uma sessão.", "Quem cuida com atenção colhe confiança. Continue.", "Hoje é um bom dia para fazer alguém se sentir capaz."];
function fraseDia(){const d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),L=FR.length,st=L%7?7:11;return FR[((n*st)+3)%L]}
function fraseSet(){const el=document.getElementById('hxf');if(el)el.textContent=fraseDia()}
function head(){const me=window.cloudMe,nm=(me&&/\s/.test(String(me.nome||'').trim()))?first(me.nome):'Ângela',d=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 document.getElementById('hxd').textContent=d.charAt(0).toUpperCase()+d.slice(1);
 const stu=window.cloudNoStudent===true?'':String(window.cloudStudentName||((window.cloudMe&&window.cloudMe.role=='professional')&&typeof S!=='undefined'&&S.v&&S.v.nome)||'').trim();
 if(stu){document.getElementById('hxg').textContent=stu;const ih=document.querySelector('#idcard h2');if(ih)ih.textContent=stu;const f=document.getElementById('hxf');if(f)f.hidden=true}
 else{document.getElementById('hxg').innerHTML='';const f=document.getElementById('hxf');if(f)f.hidden=false;fraseSet()}}
const idc0=document.getElementById('idc');if(idc0&&idc0.parentElement)idc0.parentElement.id='idcard';
window.homeHead=()=>{try{head()}catch(e){}};
const set=(id,v)=>{const el=document.getElementById(id);if(!el)return;el.querySelector('b').textContent=v==null?'—':v;el.classList.toggle('on',v>0&&(id=='hxl'||id=='hxb'))};
function nums(){const S1=window.cloudStats||{},B=window.cloudBdays||[],A=window.cloudAlerts||[];
 set('hxa',S1.ativos==null?null:S1.ativos);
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
document.getElementById('hxa').addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();mgToggle()}});
document.getElementById('hxq').addEventListener('keydown',e=>{if(e.key=='Enter'){const f=document.querySelectorAll('#hxr .hx-it');if(f.length>=1&&window.cloudOpen){f[0].click()}}});
const openMg=()=>{if(window.cloudManage)window.cloudManage()};const goSearch=()=>{const q=document.getElementById('hxq');if(q){window.scrollTo(0,0);q.focus()}};
let MT='a';const nm=document.getElementById('hxm');
function mgDraw(){if(!nm||nm.hidden)return;const L=(window.cloudStudents||[]),na=L.filter(x=>x.ativo).length,ni=L.length-na;nm.innerHTML='';
 const tabs=document.createElement('div');tabs.className='hxm-tabs';[['a','Ativos ('+na+')'],['i','Inativos ('+ni+')']].forEach(t=>{const b=document.createElement('button');b.type='button';b.dataset.mt=t[0];b.textContent=t[1];if(MT==t[0])b.className='on';tabs.appendChild(b)});nm.appendChild(tabs);
 const R=L.filter(x=>(MT=='a')==!!x.ativo).sort((a,b)=>nz(a.nome).localeCompare(nz(b.nome)));
 if(!window.cloudStudents){const p=document.createElement('p');p.className='hxm-no';p.textContent='Carregando alunos…';nm.appendChild(p);return}
 if(!R.length){const p=document.createElement('p');p.className='hxm-no';p.textContent=MT=='a'?'Nenhum aluno ativo.':'Nenhum aluno inativo.';nm.appendChild(p);return}
 R.forEach(x=>{const r=document.createElement('div');r.className='hxm-row';const n=document.createElement('button');n.type='button';n.className='nm';n.dataset.open=x.id;n.textContent=x.nome;const g=document.createElement('button');g.type='button';g.className='tg';g.dataset.tg=x.id;g.textContent=x.ativo?'Desativar':'Reativar';r.appendChild(n);r.appendChild(g);nm.appendChild(r)})}
function mgToggle(){if(!window.cloudStudents&&window.cloudReload)window.cloudReload();nm.hidden=!nm.hidden;document.getElementById('hxa').classList.toggle('open',!nm.hidden);mgDraw()}
window.addEventListener('hstats',mgDraw);
t6.addEventListener('click',async e=>{const tb=e.target.closest('[data-mt]');if(tb){MT=tb.dataset.mt;mgDraw();return}const tg=e.target.closest('[data-tg]');if(tg&&window.cloudSetActive){const al=(window.cloudStudents||[]).find(x=>x.id==tg.dataset.tg);if(!al)return;if(al.ativo&&!confirm('Desativar '+al.nome+'? Nenhum dado é apagado. O acesso dele fica pausado até você reativar.'))return;tg.disabled=true;const ok=await window.cloudSetActive(al.id,!al.ativo);if(!ok){tg.disabled=false;alert('Não foi possível alterar a situação do aluno.')}return}if(e.target.closest('#hxa')){mgToggle();return}const o=e.target.closest('[data-open]');if(o&&window.cloudOpen){o.disabled=true;o.firstChild.textContent='Abrindo… ';window.cloudOpen(o.dataset.open);return}const b=e.target.closest('button');if(!b)return;
 if(b.id=='hxs'&&(window.cloudManage||window.cloudFind))(window.cloudManage||window.cloudFind)();
 else if(b.id=='hxn'&&window.cloudNew)window.cloudNew()});
// mantém o render original (outros cartões) e redesenha o cabeçalho
window.moveSessao=function(){const t5=document.getElementById('t5'),t1=document.getElementById('t1');if(!t5||!t1||document.getElementById('afWrap'))return;const d=document.createElement('details');d.className='c';d.id='afWrap';d.innerHTML='<summary>Aferições (PA, FC, glicemia) e limites de alerta</summary>';[...t1.children].forEach(x=>{if(x.tagName!='H2')d.appendChild(x)});t5.appendChild(d);const b=document.querySelector('#tb button[data-i="2"]');if(b)b.hidden=true;d.addEventListener('toggle',()=>{if(d.open&&typeof sl=='function'){try{sl()}catch(e){}}})};
const h0=window.home;
window.home=function(){try{h0()}catch(e){}head();nums()};
head();nums();
})();
