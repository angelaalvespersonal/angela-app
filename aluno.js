/* Visão do aluno: Hoje (treino + descanso), Evolução, Fotos e Perfil (dados, anamnese e avaliação). Biblioteca e "Montar treino" ficam só no modo profissional. */
(function(){
let U,L0,CONT,W=0,rest={end:0,t:null},AC;
const css=`body.aluno header{display:none!important}
body.aluno main{margin-left:var(--sw)!important;padding:0 12px 150px!important}
body.aluno #tb,body.aluno #t6,body.aluno #t2,body.aluno #t5,body.aluno #mdc,body.aluno #t1 details{display:none!important}
#sh,#sp,#sav{display:none}#sh.on,#sp.on,#sav.on{display:block}
#sh h2,#sp h2,#sav h2{margin:4px 0 2px}.hi{color:var(--mu,#c9b8ad);margin:0 0 10px}
.alh{display:flex;align-items:center;gap:12px;margin:4px 0 6px}.alh .alg{display:block;height:88px;width:auto;flex:none;margin:0}.alh h2{margin:0 0 2px}.alh .hi{margin:0}
.fd p{margin:6px 0 0;font-size:16px;line-height:1.4;font-style:italic}.c.fd{border:1px solid rgba(232,165,150,.35);border-left:4px solid #e8a596;background:linear-gradient(90deg,rgba(232,165,150,.14),rgba(232,165,150,.04));padding:14px 16px}.c.fd .eb{color:#e8a596;font-size:11px;letter-spacing:.14em;text-transform:uppercase}.c.fd p{font-size:19.5px!important;color:var(--tx,#f3ece6)}.ring{display:flex;align-items:center;gap:14px}.ring svg{flex:none}.ring b{font-size:22px}
.xc{border:1px solid var(--bd,#3a2519);border-radius:16px;padding:14px;margin:10px 0;background:var(--in,#140d0a)}
.xc.dn{border-color:var(--ok,#5fbf8a)}.xc h3{margin:0 0 2px;font-size:17px}.xc small{color:var(--mu,#c9b8ad)}
.wt{padding:12px 14px}.wtr{display:flex;align-items:baseline;justify-content:space-between}.wtr span{font-size:13px;color:var(--mu,#c9b8ad);letter-spacing:.04em}.wtr b{font:500 34px/1 'Cormorant Garamond',Georgia,serif;font-variant-numeric:lining-nums tabular-nums;font-feature-settings:'lnum','tnum';color:var(--tx,#f3ece6)}.wtb{display:flex;gap:8px;margin-top:10px}.wtb button{flex:1;padding:10px 0}.xg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.xg label{font-size:12px;color:var(--mu,#c9b8ad)}.xg input{width:100%;box-sizing:border-box;font-size:18px;padding:10px;margin-top:3px}
.st2{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.st2 button{min-width:46px;padding:10px 0;border-radius:12px}.st2 button.on{background:var(--ac,#d99a8c);color:#000;border-color:transparent;font-weight:700}
.lt{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.tl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.tile{text-align:left;border:1px solid var(--bd,#3a2519);background:var(--in,#140d0a);border-radius:16px;padding:14px;color:var(--tx,#f4f0fb);line-height:1.35}.tile small{display:block;color:var(--mu,#c9b8ad)}
.tl2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tl2 div{background:var(--in,#140d0a);border-radius:14px;padding:12px}.tl2 small{color:var(--mu,#c9b8ad);display:block}.tl2 b{font-size:20px}
.bk{margin:6px 0 2px;border-radius:12px;padding:8px 14px}
#sn{position:fixed;left:0;top:calc(var(--cbh,52px) + env(safe-area-inset-top,0px) + 12px);bottom:0;width:var(--sw);z-index:9;display:flex;flex-direction:column;gap:6px;padding:8px 6px;box-sizing:border-box;overflow-y:auto}#sn.hid{display:none}
#sn button{border:0;background:none;color:var(--mu,#c9b8ad);padding:12px 6px;border-radius:12px;font-size:13px;line-height:1.25;text-align:center}#sn button.on{color:var(--tx,#f4f0fb);background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 2px var(--tx,#f4f0fb);font-weight:700}
@media(min-width:820px){#sn button{text-align:left;padding:14px 16px;font-size:15px}}
#wz{position:fixed;left:var(--sw);right:0;bottom:0;z-index:70;background:#0b0705;border-top:1px solid var(--ac,#d99a8c);padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));display:none;align-items:center;gap:10px}#wz.on{display:flex}#wz span{flex:1;font-size:13px}#wz span.er{color:#ff9d8a}
#rest{position:fixed;left:calc(var(--sw) + 10px);right:10px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:60;background:#241410;border:1px solid var(--ac,#d99a8c);border-radius:16px;padding:10px 12px;display:none;align-items:center;gap:10px;color:#fff}
#rest.on{display:flex}#rest b{font-size:24px;min-width:70px}#rest span{flex:1;font-size:13px}#rest.fim{background:#143323;border-color:#5fbf8a}
body.aluno #sh button,body.aluno #sp button,body.aluno #sav button,body.aluno #sn button,body.aluno #rest button,body.aluno #wz button,body.aluno .bk{display:inline-block!important}
body.aluno .tile{display:block!important}body.aluno #addS,body.aluno #sl button{display:inline-block!important}#sl .row{position:relative}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const $a=id=>document.getElementById(id);
const today=()=>iso(new Date());
const FRASES=["Você não precisa fazer tudo perfeito hoje. Só precisa aparecer.", "Um treino de cada vez, um dia de cada vez. É assim que se constrói.", "Seu corpo agradece cada vez que você escolhe se movimentar.", "Constância vence motivação. Mesmo num dia difícil, o pouco que você faz conta.", "Cuidar de você não é luxo, é prioridade.", "Hoje é um ótimo dia para ficar um pouquinho mais forte.", "O progresso é feito de dias comuns em que você não desistiu.", "Comece de onde você está. O primeiro passo já é a vitória do dia.", "Respeite o seu ritmo. Evoluir também é saber se cuidar.", "Cada repetição é um voto de confiança em você.", "Treinar é um presente que você dá ao seu futuro.", "Não compare o seu começo com o meio da jornada de outra pessoa.", "Descansar também faz parte do treino. Dormir bem é evoluir.", "Você já fez coisas mais difíceis do que isso. Bora!", "Pequenos hábitos, grandes mudanças. Continue.", "O melhor treino é aquele que você realmente faz.", "Hoje você pode escolher se orgulhar do que fez. Escolha treinar.", "A força que você procura já está em você. O treino só ajuda a mostrar.", "Feito é melhor do que perfeito. Vai lá e faz.", "Seu esforço de hoje é a energia de amanhã.", "Saúde é construída aos poucos, com carinho e constância.", "Se hoje está pesado, comece leve. Mas comece.", "Cada treino concluído é uma promessa cumprida com você.", "Acredite no processo. Os resultados chegam para quem não para.", "Movimento é uma forma de se amar.", "Você está mais perto do que ontem. Isso já é motivo para sorrir.", "Foco no que você controla: o seu próximo treino.", "Não é sobre pressa, é sobre direção. Siga em frente.", "Sua dedicação de hoje vai agradecer você depois.", "Respire fundo, ajuste a postura e vá com calma e firmeza.", "A disciplina é uma forma de carinho com você.", "Um dia ruim de treino ainda é melhor do que nenhum treino.", "Sinta o corpo, ouça os sinais e celebre o que ele consegue fazer.", "Hoje é dia de lembrar por que você começou.", "A evolução aparece quando você insiste com paciência.", "Você é capaz de mais do que imagina. Dê o primeiro passo.", "Treinar com técnica é treinar com inteligência. Qualidade em cada repetição.", "Beba água, alongue, respire. O básico bem feito faz diferença.", "Cada semana de constância é uma conquista. Comemore.", "A sua jornada é só sua. Valorize cada passo.", "O corpo responde a quem cuida dele com regularidade.", "Mesmo com cansaço, você pode ir. Depois você se agradece.", "Foco, calma e constância. O resto vem.", "Hoje o seu treino é um momento só seu. Aproveite.", "A confiança vem com a prática. Treine e ela aparece.", "Pequenas vitórias merecem ser celebradas.", "Quem treina com carinho, evolui com leveza.", "Mais um dia, mais uma chance de cuidar de você.", "Seu futuro agradece cada escolha saudável de hoje.", "Seja gentil com você nos dias difíceis e firme nos dias bons.", "Força não é só músculo. É voltar sempre, com coragem.", "Troque o “não consigo” por “ainda estou aprendendo”.", "O que você faz com regularidade muda quem você é.", "Se está difícil, diminua a carga, não a vontade.", "Você chegou até aqui por esforço seu. Continue.", "Cuide do corpo que cuida de você todos os dias.", "Evoluir é um caminho, não uma corrida.", "Leve para o treino a atitude de quem vai se superar, não competir.", "Dê o seu melhor de hoje, e isso já é suficiente.", "A vontade pode falhar, mas o hábito te leva. Crie o hábito.", "Hoje o objetivo é simples: fazer o que está no plano.", "Seja a pessoa que treina mesmo quando ninguém está olhando.", "O seu bem-estar importa. Treine com alegria."];
function fraseDia(){const d=new Date(),k=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),n=FRASES.length,st=n%7?7:11;return FRASES[(k*st)%n]}
window.fraseDia=fraseDia;
const first=n=>String(n||'aluno').trim().split(/\s+/)[0];
const act=()=>L4.filter(l=>S.tr&&S.tr[l]&&S.tr[l].e&&S.tr[l].e.length);
function pickLetter(){const a=act();if(!a.length)return null;const td=S.ck[today()];if(td&&a.includes(td))return td;
 const ks=Object.keys(S.ck).sort(),lt=ks.length?S.ck[ks[ks.length-1]]:null;return a.includes(lt)?a[(a.indexOf(lt)+1)%a.length]:a[0]}
const wk=()=>{const t=new Date();t.setHours(12);const x=new Date(t);x.setDate(t.getDate()-6);return Object.keys(S.ck).filter(k=>k>=iso(x)&&k<=iso(t)).length};
const meta=()=>parseInt(S.v&&S.v.rmt)||3;
const online=()=>(S.v&&S.v.mod)==='online';
const cadOk=()=>{const v=S.v||{};return !!(v.nome&&v.nasc&&v.tel&&v.urt&&v.lgpd&&v.ver&&v.ass)};
const ssg=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},sss=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};

/* descanso */
const tone=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume()}catch(e){}};
function beep(){try{tone();const o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);o.frequency.value=880;g.gain.value=.2;o.start();setTimeout(()=>o.stop(),400)}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
const rsec=()=>{try{return parseInt(localStorage.getItem('ts_rest'))||60}catch(e){return 60}};
function startRest(s){tone();clearInterval(rest.t);rest.end=Date.now()+s*1000;const el=$a('rest');el.className='on';
 const tick=()=>{const r=Math.max(0,Math.ceil((rest.end-Date.now())/1000));el.querySelector('b').textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');
  if(r<=0){clearInterval(rest.t);el.className='on fim';el.querySelector('span').textContent='Descanso concluído! Próxima série.';beep();setTimeout(()=>{if(Date.now()>rest.end)el.className=''},6000)}else el.querySelector('span').textContent='Descansando…'};tick();rest.t=setInterval(tick,250)}

/* cronômetro do treino (tempo total; sobrevive a recarregar a página) */
const WTK='ts_wt';
const wtGet=()=>{try{const o=JSON.parse(localStorage.getItem(WTK)||'null');if(o&&typeof o=='object')return{run:!!o.run,start:+o.start||0,acc:+o.acc||0}}catch(e){}return{run:false,start:0,acc:0}};
const wtSet=o=>{try{localStorage.setItem(WTK,JSON.stringify(o))}catch(e){}};
const wtSec=()=>{const o=wtGet();return Math.max(0,Math.floor(o.acc+(o.run?(Date.now()-o.start)/1000:0)))};
const wtFmt=n=>{const h=Math.floor(n/3600),m=Math.floor(n%3600/60),x=n%60,p=v=>String(v).padStart(2,'0');return(h?h+':':'')+p(m)+':'+p(x)};
function wtStart(){const o=wtGet();if(!o.run)wtSet({run:true,start:Date.now(),acc:o.acc})}
function wtPause(){const o=wtGet();if(o.run)wtSet({run:false,start:0,acc:o.acc+(Date.now()-o.start)/1000})}
function wtReset(){wtSet({run:false,start:0,acc:0})}
function wtTick(){const el=document.getElementById('wtt');if(el)el.textContent=wtFmt(wtSec());const g=document.getElementById('wtg');if(g)g.textContent=wtGet().run?'Pausar':(wtSec()?'Continuar':'Iniciar')}
setInterval(wtTick,500);
function wtCard(){return`<div class="c wt"><div class="wtr"><span>⏱ Tempo de treino</span><b id="wtt">${wtFmt(wtSec())}</b></div><div class="wtb"><button class="p" id="wtg" data-wt="go">${wtGet().run?'Pausar':(wtSec()?'Continuar':'Iniciar')}</button><button data-wt="rz">Zerar</button></div></div>`}

/* Hoje */
let VIEW='v';
/* rascunho do treino em andamento: sobrevive se o celular fechar o app (ex.: ao abrir o vídeo do YouTube) */
const DKY='ts_draft';
const dGet=()=>{try{const d=JSON.parse(localStorage.getItem(DKY)||'null');if(d&&d.d!=today()){localStorage.removeItem(DKY);return null}return d}catch(e){return null}};
const dSave=()=>{try{const sh=$a('sh');if(!sh||VIEW!='t')return;const x={};sh.querySelectorAll('.xc[data-x]').forEach(card=>{const ci=card.querySelector('[data-c]'),ri=card.querySelector('[data-r]');if(!ci||!ri)return;const s=[...card.querySelectorAll('.st2 button')].map((b,i)=>b.classList.contains('on')?i:-1).filter(i=>i>=0);x[card.dataset.x]={c:ci.value,r:ri.value,s}});const ob=($a('tobs')||{}).value||'';const d=dGet()||{d:today(),x:{}};d.d=today();d.l=L0;d.x=Object.assign(d.x||{},x);d.ob=ob;localStorage.setItem(DKY,JSON.stringify(d))}catch(e){}};
const dRestore=()=>{try{const d=dGet();if(!d)return;const sh=$a('sh');if(!sh)return;sh.querySelectorAll('.xc[data-x]').forEach(card=>{const v=d.x&&d.x[card.dataset.x];if(!v)return;const ci=card.querySelector('[data-c]'),ri=card.querySelector('[data-r]');if(!ci||!ri)return;if(v.c!=null&&v.c!=='')ci.value=v.c;if(v.r!=null&&v.r!=='')ri.value=v.r;const bs=card.querySelectorAll('.st2 button');(v.s||[]).forEach(i=>{if(bs[i])bs[i].classList.add('on')})});const t=$a('tobs');if(t&&d.ob&&!t.value)t.value=d.ob}catch(e){}};
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('[data-c],[data-r],#tobs'))dSave()});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-set]'))setTimeout(dSave,0)});
function restCard(){const rd=rsec();return`<div class="c"><h3>Descanso entre séries</h3><p class="hi">Usado quando o exercício não tem descanso definido.</p><div class="lt">${[30,45,60,90,120].map(s=>`<button data-rs="${s}" class="${s==rd?'on':''}">${s}s</button>`).join('')}</div></div>`}
function hoje(){if(!L0){const dd=dGet();if(dd&&dd.l&&S.tr&&S.tr[dd.l])L0=dd.l}const sh=$a('sh'),L1=L0||pickLetter(),w=wk(),m=meta(),p=Math.min(1,w/m),R=30,C=2*Math.PI*R;
 let o=`<div class="alh"><div class="lg"><img class="alg" src="logo-ts.png" alt="Ângela Alves"><b>Ângela Alves</b><i>Personal Trainer</i></div><div><h2>Olá, ${esc(first(U&&U.nome||S.v.nome))} <span style="color:#d99a8c">♥︎</span></h2><p class="hi">${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}</p></div></div><div class="c fd"><span class="eb">Frase do dia</span><p>“${esc(fraseDia())}”</p></div>`;
 if(!cadOk())o+=`<div class="c" style="border-color:var(--ac,#d99a8c)"><b>💛 Complete seu cadastro</b><p class="hi">Seus dados e a anamnese ajudam a Ângela a cuidar melhor de você.</p><button class="p" id="cad">Preencher agora</button></div>`;
 if(true){const hj=(S.ses||[]).filter(r=>String(r.d).slice(0,10)==today()),bad=hj.length&&fl(hj[hj.length-1]).length;
  o+=`<div class="c"${bad?' style="border-color:var(--wa,#ff9090)"':''}><b>🩺 Aferições</b>${bad?'<p class="w">Sua última aferição de hoje ficou fora do limite combinado. Não treine agora e fale com a Ângela. Se passar mal, procure um médico.</p>':'<p class="hi">Registre pressão, frequência e glicemia antes e depois do treino.</p>'}<button class="p" id="goses">Registrar aferição</button></div>`}
 o+=`<div class="c ring"><svg width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="${R}" fill="none" stroke="#3a2519" stroke-width="8"/><circle cx="38" cy="38" r="${R}" fill="none" stroke="#d99a8c" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p)}" transform="rotate(-90 38 38)"/></svg><div><b>${w} de ${m}</b><br><small>treinos nos últimos 7 dias</small></div></div><div id="cwrap"></div>`;
 o+=window.cardioSlot?window.cardioSlot('hoje'):'';
 const a=act();
 const top=o;o='';
 const fin=()=>{if(VIEW=='v'){sh.innerHTML=top+(a.length?`<div class="c"><b>🏋️ Treino de hoje</b><p class="hi">${esc((S.tr[L1]&&S.tr[L1].t)||'Treino '+L1)}</p><button class="p" data-gt="1">Abrir treinos</button></div>`:'');const cw=sh.querySelector('#cwrap');if(cw)cw.appendChild(CONT);cont();return}
  sh.innerHTML='<h2>Treinos</h2>'+o;dRestore()};
 if(!a.length){o+='<div class="c"><p>Seu treino ainda não foi montado. Fale com a Ângela. 💬</p></div>'+restCard();fin();return}
 L0=L1;const t=S.tr[L1],td=today();
 o+=`<div class="c"><h3>Treino de hoje</h3><div class="lt">${a.map(l=>`<button data-l2="${l}" class="${l==L1?'on':''}">Treino ${l}</button>`).join('')}</div><p class="hi">${esc(t.t||'Treino '+L1)}</p></div>`+wtCard()+`<div class="c"><b>Aferições</b><p class="hi">Pressão, frequência e glicemia antes e depois do treino.</p><button class="p" id="goses">Registrar aferição</button></div>`;
 let any=false;
 o+=t.e.map((x,xi)=>{const e=S.lib.find(y=>y.id==x.id);if(!e)return'';const m2=String(x.s||'').match(/(\d+)\s*[x×X]\s*(\d+)/),ns=(parseInt(x.se)||(m2?+m2[1]:3)),nr=(x.re!=null&&x.re!==''?x.re:(m2?m2[2]:'')),cad=window.cadText?window.cadText(x):'',
  lastL=S.lg.slice().reverse().find(g=>g.x==x.id),dn=S.lg.find(g=>g.d==td&&g.l==L1&&g.x==x.id);
  if(dn)any=true;
  const rep0=String(nr).match(/^\d+$/)?nr:'',prx=parseFloat(String(x.ca||'').replace(',','.'));
  return`<div class="xc${dn?' dn':''}" data-x="${esc(x.id)}" ${x.de?`data-de="${+x.de}"`:''}><h3>${dn?'✓ ':''}${xi+1}. ${esc(e.n)}</h3><small>${esc(e.g||'')} · ${x.se||x.re?esc((x.se||ns)+' séries × '+(nr||'?')+' repetições'):esc(x.s||'')}${x.ca?' · carga prescrita '+esc(x.ca)+' kg':''}</small>${ok(e.u)?` · <a href="${esc(e.u)}" target="_blank" rel="noopener">▶ ver vídeo</a>`:''}
  ${cad?`<p class="hi" style="margin:6px 0"><b>${esc(cad)}</b></p>`:''}${x.de?`<p class="hi" style="margin:4px 0">Descanso entre as séries: <b>${+x.de} segundos</b></p>`:''}${x.ob?`<p class="hi" style="margin:4px 0">💡 ${esc(x.ob)}</p>`:''}
  ${dn?`<p>Feito: <b>${dn.c} kg × ${dn.s}×${dn.r}</b> <button data-undo="${esc(x.id)}">Desfazer</button></p>`:
  `<div class="xg"><label>Carga (kg)<input data-c inputmode="decimal" value="${lastL?lastL.c:(isNaN(prx)?'':prx)}"></label><label>Repetições<input data-r inputmode="numeric" value="${rep0}"></label></div>
  <small>Toque a cada série concluída (inicia o descanso):</small><div class="st2">${Array.from({length:ns},(_,i)=>`<button data-set="${i}">${i+1}</button>`).join('')}</div><button class="p" data-ok="${esc(x.id)}" data-ns="${ns}">Concluir exercício</button>`}</div>`}).join('');
 if(any){const pc=window.pseCfg?window.pseCfg():{on:false};o+=`<div class="c"><h3>Finalizar treino</h3>${pc.on&&window.pseHTML?window.pseHTML('sessao'):''}<label>Observações do treino (opcional)<textarea id="tobs" rows="2" placeholder="Como se sentiu, dores, dificuldades…"></textarea></label><br><button class="p" id="fim">Finalizar treino 💪</button></div>`}
 o+=restCard();fin()}

document.addEventListener('click',e=>{
 const bk=e.target.closest('.bk');if(bk){go('h');return}
 const wz=e.target.closest('#wz button');if(wz){wizClick(wz.id);return}
 const sh=$a('sh');if(!sh||!sh.contains(e.target))return;
 const b=e.target.closest('button');if(!b)return;
 if(b.id=='goses'){go('s');return}
 if(b.dataset.gt){go('t');return}
 if(b.dataset.rs){try{localStorage.setItem('ts_rest',b.dataset.rs)}catch(e){}hoje();return}
 if(b.id=='cad'){sss('cad_skip','');wizard(1);return}
 if(b.dataset.l2){L0=b.dataset.l2;hoje();return}
 if(b.dataset.wt){if(b.dataset.wt=='go'){wtGet().run?wtPause():wtStart()}else if(!wtSec()||confirm('Zerar o cronômetro do treino?')){wtReset()}wtTick();return}
 if(b.dataset.set!=null){const was=b.classList.contains('on');b.classList.toggle('on');if(!was){if(!wtGet().run&&!wtSec())wtStart();wtTick();const xc=b.closest('[data-de]');startRest(xc?+xc.dataset.de:rsec())}return}
 if(b.dataset.ok){const card=b.closest('.xc'),id=b.dataset.ok,c=parseFloat(String(card.querySelector('[data-c]').value).replace(',','.')),r=parseInt(card.querySelector('[data-r]').value),
   s=card.querySelectorAll('.st2 button.on').length||+b.dataset.ns;if(!(c>=0)||!(r>0)){card.querySelector('[data-c]').focus();return}
   const d=today();S.lg.push({d,l:L0,x:id,c,s,r,i:null,du:null,de:null,v:c*s*r});S.ck[d]=L0;sv();hoje();return}
 if(b.dataset.undo){const d=today(),i=S.lg.findIndex(g=>g.d==d&&g.l==L0&&g.x==b.dataset.undo);if(i>=0){S.lg.splice(i,1);if(!S.lg.some(g=>g.d==d&&g.l==L0))delete S.ck[d];sv();hoje()}return}
 if(b.id=='fim'){const d=today(),pc=window.pseCfg?window.pseCfg():{on:false};let v=null;
  if(pc.on&&window.pseSel){v=window.pseSel('sessao');if(v==null&&pc.mode=='sessao'){window.pseWarn('sessao');return}}
  const ob=(($a('tobs')||{}).value||'').trim(),pd=n=>String(n).padStart(2,'0'),tt=new Date();
  if(v!=null)S.lg.forEach(g=>{if(g.d==d&&g.l==L0&&g.i==null)g.i=v});
  if(v!=null&&window.pseSave){window.pseSave({tp:'sessao',n:v,l:L0});window.pseReset('sessao')}
  S.tz=S.tz||[];if(!S.tz.some(z=>z.d==d&&z.l==L0)){const du=Math.round(wtSec()/60);S.tz.push(Object.assign({d,h:pd(tt.getHours())+':'+pd(tt.getMinutes()),l:L0,n:S.lg.filter(g=>g.d==d&&g.l==L0).length,ob,i:v},du>0?{du}:{}))}wtReset();
  S.ck[d]=L0;sv();clearInterval(rest.t);$a('rest').className='';
  try{localStorage.removeItem(DKY)}catch(e){}hoje();$a('sh').insertAdjacentHTML('afterbegin','<div class="c" style="border-color:#5fbf8a"><b>Treino concluído! 🎉</b><br><small>Ótimo trabalho. Descanse e hidrate-se.</small></div>');scrollTo(0,0)}});

/* Perfil e avaliação */
function perfil(){const sp=$a('sp'),h=S.h||[],u=h.length?h[h.length-1]:null,rd=rsec();
 sp.innerHTML=`<h2>Meu perfil</h2><div class="c"><h3>${esc(U&&U.nome||S.v.nome||'')}</h3><p class="hi">${S.v.ob?'Objetivo: '+esc(S.v.ob):'Seu espaço de acompanhamento'}</p>
 <p>Treinos registrados: <b>${Object.keys(S.ck).length}</b> dias</p></div>
 <div class="tl"><button class="tile" data-op="t8">📝<b> Meus dados</b><small>contato, urgência, alergias</small></button>
 <button class="tile" data-op="t0">🩺<b> Minha anamnese</b><small>saúde e termos</small></button>
 <button class="tile" data-op="sav">📏<b> Minha avaliação</b><small>${u?'última em '+new Date(u.d+'T12:00').toLocaleDateString('pt-BR'):'ainda não realizada'}</small></button><button class="tile" data-op="t1">🩺<b> Minhas aferições</b><small>pressão, FC e glicemia</small></button></div>
 <div class="c"><h3>Descanso entre séries</h3><div class="lt">${[30,45,60,90,120].map(s=>`<button data-rs="${s}" class="${s==rd?'on':''}">${s}s</button>`).join('')}</div></div>
 <div class="c"><button id="sair">Sair da conta</button></div>`;
 sp.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('ts_rest',b.dataset.rs)}catch(e){}perfil()});
 sp.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>openSec(b.dataset.op));
 sp.querySelector('#sair').onclick=()=>{const o=$a('cout');o&&o.click()}}
const sgn=v=>(v>0?'+':'')+f1(v),clsI=i=>i<18.5?'baixo peso':i<25?'eutrófico':i<30?'sobrepeso':i<35?'obesidade I':i<40?'obesidade II':'obesidade III';
function avalView(){const el=$a('sav'),H=S.h||[];if(window.avalPanel){window.avalPanel(el,()=>go('e'));return}let o='<button class="bk">← Voltar</button><h2>Minha avaliação</h2>';
 if(!H.length)o+='<div class="c"><p>Sua avaliação física ainda não foi registrada. Assim que a Ângela fizer, ela aparece aqui. 💛</p></div>';
 else{const u=H[H.length-1],i0=H[0],T=(l,v)=>`<div><small>${l}</small><b>${v}</b></div>`;
  o+=`<div class="c"><span class="eb">Última avaliação · ${new Date(u.d+'T12:00').toLocaleDateString('pt-BR')}</span><div class="tl2" style="margin-top:8px">${T('Massa',f1(u.m)+' kg')}${T('Estatura',f1(u.h,0)+' cm')}${u.imc?T('IMC',f1(u.imc)+'<small>'+clsI(u.imc)+'</small>'):''}${u.g!=null?T('% de gordura',f1(u.g)+'%'):''}</div></div>`;
  if(H.length>1)o+=`<div class="c"><h3>Desde a primeira avaliação</h3><p>Massa: <b>${sgn(u.m-i0.m)} kg</b>${u.g!=null&&i0.g!=null?` · Gordura: <b>${sgn(u.g-i0.g)} pontos %</b>`:''}</p></div>`;
  o+='<button class="p" id="vev">Ver evolução completa</button>'}
 el.innerHTML=o;const v=el.querySelector('#vev');if(v)v.onclick=()=>go('e')}

/* navegação (menu lateral igual ao da profissional) */
const SEC=['t3','t7','t0','t8','t1'];
function hideAll(){['sh','sp','sav'].forEach(i=>$a(i).classList.remove('on'));SEC.forEach(i=>$a(i).hidden=true)}
function navOn(k){document.querySelectorAll('#sn button').forEach(b=>b.classList.toggle('on',b.dataset.n==k))}
const K2S={t8:'d',t0:'a',t1:'s',sav:'v'};
function openSec(id){go(K2S[id]||'h')}
function go(k){hideAll();VIEW=k=='t'?'t':'v';if(k=='t'||k=='h'){try{localStorage.setItem('ts_view',JSON.stringify({d:today(),k}))}catch(e){}}$a('sh').classList.toggle('on',k=='h'||k=='t');$a('t3').hidden=k!='e';$a('t7').hidden=k!='f';$a('t8').hidden=k!='d';$a('t0').hidden=k!='a';$a('t1').hidden=k!='s';
 if(k=='v'){avalView();$a('sav').classList.add('on')}
 navOn(k);if(k=='h'||k=='t')hoje();if(k=='e')ev();if(k=='f')phr();if(k=='d'&&window.dadosUpd)window.dadosUpd();
 if(k=='s'){const sd=$a('sd');if(sd&&!sd.value&&window.agoraLocal)sd.value=window.agoraLocal();sl()}scrollTo(0,0)}

/* cadastro inicial: dados pessoais -> anamnese */
function wizard(n){W=n;const z=$a('wz');z.className='on';$a('sn').classList.add('hid');$a('rest').className='';
 openSec(n==1?'t8':'t0');z.innerHTML=`<span id="wzm">Cadastro · passo ${n} de 2</span><button id="wzl">Agora não</button><button class="p" id="wzn">${n==1?'Continuar':'Concluir cadastro'}</button>`;scrollTo(0,0)}
function wizEnd(done){W=0;$a('wz').className='';$a('sn').classList.remove('hid');go('h');
 if(done)$a('sh').insertAdjacentHTML('afterbegin','<div class="c" style="border-color:#5fbf8a"><b>Cadastro concluído! 💛</b><br><small>Obrigada por preencher. A Ângela já pode cuidar do seu treino com mais segurança.</small></div>')}
function wizClick(id){const m=$a('wzm');
 if(id=='wzl'){sss('cad_skip','1');wizEnd(false);return}
 const need=W==1?[['nome','nome'],['nasc','data de nascimento'],['tel','telefone'],['urt','telefone de urgência']]:[['lgpd','autorização LGPD'],['ver','declaração de veracidade'],['ass','assinatura']];
 const miss=need.filter(x=>!S.v[x[0]]).map(x=>x[1]);
 if(miss.length){m.className='er';m.textContent='Falta: '+miss.join(', ')+'.';return}
 m.className='';if(W==1)wizard(2);else{sv();wizEnd(true)}}

const sl0=window.sl;
window.sl=function(){sl0();if(!document.body.classList.contains('aluno'))return;const rows=document.querySelectorAll('#sl .row'),n=(S.ses||[]).length;rows.forEach((r,i)=>{r.insertAdjacentHTML('beforeend',`<br><button data-sdel="${n-1-i}">Excluir</button>`)})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sdel]');if(!b)return;if(confirm('Excluir esta aferição?')){S.ses.splice(+b.dataset.sdel,1);sv();sl()}});
window.alunoUI=function(user){U=user;CONT=CONT||$a('cont');document.body.classList.add('aluno');
 const main=document.querySelector('main');
 ['sh','sp','sav'].forEach(id=>{if(!$a(id)){const d=document.createElement('section');d.id=id;main.appendChild(d)}});
 document.querySelectorAll('main .tab').forEach(s=>s.hidden=true);
 $a('t1').classList.add('stu');
 document.querySelectorAll('#t8 input,#t8 select,#t8 textarea,#t0 input,#t0 select,#t0 textarea,#t1 input,#t1 select,#t1 textarea').forEach(e=>e.disabled=false);
 const h2=$a('t1').querySelector('h2');if(h2)h2.textContent='Minhas aferições';
 if(!$a('t1').querySelector('.sfn'))$a('t1').querySelector('.c').insertAdjacentHTML('afterbegin','<p class="m sfn">Meça com o aparelho em repouso e informe os valores exatos. Se algo estiver fora do limite combinado ou você passar mal, não treine e procure a Ângela ou um médico.</p>');
 if(!$a('sn')){const n=document.createElement('nav');n.id='sn';n.innerHTML='<button data-n="h">Visão geral</button><button data-n="d">Dados pessoais</button><button data-n="a">Anamnese</button><button data-n="v">Avaliação</button><button data-n="t">Treinos</button><button data-n="f">Fotos</button><button data-n="e">Evolução</button>';
  n.onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.n)};document.body.appendChild(n);
  const z=document.createElement('div');z.id='wz';document.body.appendChild(z);
  const r=document.createElement('div');r.id='rest';r.innerHTML='<b>0:00</b><span></span><button id="r15">+15s</button><button id="rx">Pular</button>';document.body.appendChild(r);
  r.querySelector('#rx').onclick=()=>{clearInterval(rest.t);r.className=''};r.querySelector('#r15').onclick=()=>startRest(Math.max(0,Math.ceil((rest.end-Date.now())/1000))+15)}
 dGet();go((()=>{try{const v=JSON.parse(localStorage.getItem('ts_view')||'null');return v&&v.d==today()&&v.k=='t'?'t':'h'}catch(e){return'h'}})());if(!cadOk()&&ssg('cad_skip')!='1')wizard(1)};
})();
