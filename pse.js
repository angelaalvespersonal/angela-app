/* PSE — percepção subjetiva de esforço: escolha da escala pela profissional, seleção visual pelo aluno e histórico */
(function(){
const EMO=['😌','🙂','😊','😐','😅','😓','😰','😖','😫','🥵','😵'];
const SC={
 omni:{nome:'OMNI-RES',sub:'escala de percepção de esforço para exercícios resistidos (musculação)',img:'omni-',
  lab:{0:'Extremamente fácil',2:'Fácil',4:'Um pouco fácil',6:'Um pouco difícil',8:'Difícil',10:'Extremamente difícil'}},
 borg:{nome:'CR-10 de Borg (Foster)',sub:'PSE da sessão para outras modalidades (aeróbio, funcional, esportes)',img:'borg-',
  lab:{0:'Repouso',1:'Muito, muito fácil',2:'Fácil',3:'Moderado',4:'Um pouco difícil',5:'Difícil',7:'Muito difícil',10:'Máximo'}}};
// legenda curta de cada nível (os níveis pares do OMNI-RES e os níveis da CR-10 que têm texto oficial usam o texto original; os demais são intermediários)
const CAP={omni:['Extremamente fácil','Muito fácil','Fácil','Meio fácil','Um pouco fácil','Moderado','Um pouco difícil','Meio difícil','Difícil','Muito difícil','Extremamente difícil'],
 borg:['Repouso','Muito, muito fácil','Fácil','Moderado','Um pouco difícil','Difícil','Difícil a muito difícil','Muito difícil','Muito, muito difícil','Quase máximo','Máximo']};
const cap=(k,n)=>((CAP[k]||CAP.omni)[n])||'';
window.pseCap=cap;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cfg=()=>Object.assign({on:true,scale:'omni',mode:'exercicio'},S.pse||{});
const desc=(k,n)=>{const l=(SC[k]||SC.omni).lab;if(l[n]!=null)return l[n];let a=n-1,b=n+1;while(l[a]==null&&a>0)a--;while(l[b]==null&&b<10)b++;return l[a]!=null&&l[b]!=null?'Entre “'+l[a]+'” e “'+l[b]+'”':''};
window.pseCfg=cfg;window.pseDesc=desc;window.pseScales=SC;
const SEL={};
const st=document.createElement('style');
st.textContent=`.pse .pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:6px;margin:10px 0}
.pse .pt,body.aluno .pse .pt{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;padding:6px 3px 9px;min-height:68px;border-radius:12px;border:2px solid var(--bd,#3a2519);background:var(--in,#140d0a);color:var(--tx,#f4f0fb);cursor:pointer;position:relative}
.pse .pt .em{font-style:normal;font-size:24px;line-height:1.1}.pse .pt b{font-size:17px;line-height:1}.pse .pt span{font-size:10.5px;line-height:1.12;text-align:center;color:var(--tx,#f4f0fb);margin-bottom:6px}
.pse .pt::after{content:"";position:absolute;left:8px;right:8px;bottom:4px;height:4px;border-radius:3px;background:var(--h)}
.pse .pt.on{border-color:var(--ac,#d99a8c);background:rgba(217,154,140,.2)}.pse .pt.on::before{content:"✓";position:absolute;top:3px;right:6px;color:var(--ac,#d99a8c);font-weight:700}
.pse .pst{min-height:22px;font-weight:600}.pse .pst.w{color:#ff9d8a}
#pmod{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.82);display:flex;align-items:flex-end;justify-content:center;padding:0}
#pmod>div{width:100%;max-width:520px;max-height:92vh;overflow:auto;background:#140d0a;border:1px solid var(--ac,#d99a8c);border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px))}
#pmod button.b2{display:inline-block!important;margin:6px 6px 0 0}#pmod button.p{display:inline-block!important}
.ph th,.ph td{font-size:12px}`;
document.head.appendChild(st);

function tiles(k,sel){const sc=SC[k];let o='';for(let n=0;n<=10;n++){const lb=cap(k,n);
 o+=`<button type="button" class="pt${sel===n?' on':''}" data-n="${n}" style="--h:hsl(${130-13*n} 62% 46%)" aria-label="Nível ${n}${lb?': '+esc(lb):''}"><i class="em" aria-hidden="true">${EMO[n]}</i><b>${n}</b><span>${esc(lb)}</span></button>`}return o}
window.pseHTML=(ctx,force)=>{const c=cfg(),k=force&&SC[force]?force:(c.scale in SC?c.scale:'omni'),sc=SC[k],v=SEL[ctx];
 return`<div class="pse" data-ctx="${ctx}" data-scale="${k}"><h3>Como foi o esforço${ctx=='ex'?' neste exercício':ctx=='cardio'?' do cardio':' do treino'}?</h3><p class="m">${esc(sc.nome)} — ${esc(sc.sub)}. Toque no número que melhor descreve o seu esforço. Você pode trocar antes de confirmar.</p><div class="pg">${tiles(k,v)}</div>
 <p class="pst">${v!=null?'Selecionado: '+v+(cap(k,v)?' — '+esc(cap(k,v)):''):'Nenhuma opção selecionada.'}</p></div>`};
window.pseCapOf=(k,n)=>cap(k,n);
window.pseSel=ctx=>SEL[ctx]==null?null:SEL[ctx];
window.pseWarn=ctx=>{const el=document.querySelector('.pse[data-ctx="'+ctx+'"] .pst');if(el){el.textContent='Escolha um número para registrar o seu esforço.';el.classList.add('w');el.scrollIntoView&&el.scrollIntoView({block:'center'})}};
window.pseReset=ctx=>{delete SEL[ctx]};
const pad=n=>String(n).padStart(2,'0');
window.pseSave=o=>{const t=new Date(),c=cfg();S.ps=S.ps||[];
 S.ps.push({d:t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate()),h:pad(t.getHours())+':'+pad(t.getMinutes()),l:o.l,x:o.x||null,sc:o.sc||c.scale,n:o.n,tp:o.tp});sv()};
/* aba Sessão: escala OMNI-RES para o aluno marcar no momento do treino */
window.pseRender=()=>{const btn=document.getElementById('addS');if(!btn)return;let el=document.getElementById('sesPse');if(!el){el=document.createElement('div');el.id='sesPse';btn.parentNode.insertBefore(el,btn)}el.innerHTML=cfg().on?window.pseHTML('ses','omni'):''};
window.pseRender();
document.addEventListener('click',()=>setTimeout(()=>{try{const el=document.getElementById('sesPse');if(el&&(!!el.innerHTML)!==!!cfg().on)window.pseRender()}catch(e){}},0));

document.addEventListener('click',e=>{const t=e.target.closest('.pt');if(!t)return;const box=t.closest('.pse');if(!box)return;
 const ctx=box.dataset.ctx,n=+t.dataset.n;SEL[ctx]=n;box.querySelectorAll('.pt').forEach(x=>x.classList.toggle('on',x===t));
 const p=box.querySelector('.pst'),k=box.dataset.scale||cfg().scale;p.classList.remove('w');p.textContent='Selecionado: '+n+(cap(k,n)?' — '+cap(k,n):'');
 const ok=document.getElementById('pok');if(ok&&ctx=='ex')ok.disabled=false});

// PSE por exercício: abre depois que o aluno conclui o exercício
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.ok)return;const c=cfg();if(!c.on||c.mode!='exercicio')return;
 const id=b.dataset.ok;
 setTimeout(()=>{ // espera o app registrar o exercício antes de perguntar
  const d=new Date(),k=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),g=(S.lg||[]).slice().reverse().find(x=>x.d==k&&x.x==id);if(!g||document.getElementById('pmod'))return;
  const ex=(S.lib||[]).find(x=>x.id==id);delete SEL.ex;
  const m=document.createElement('div');m.id='pmod';m.innerHTML='<div><b>'+esc(ex?ex.n:'Exercício')+'</b>'+window.pseHTML('ex')+'<button class="p" id="pok" disabled>Confirmar</button><button class="b2" id="pno">Agora não</button></div>';document.body.appendChild(m);
  m.querySelector('#pno').onclick=()=>m.remove();
  m.querySelector('#pok').onclick=()=>{const n=SEL.ex;if(n==null)return;g.i=n;window.pseSave({tp:'exercicio',n,l:g.l,x:id});delete SEL.ex;m.remove()}},0)});

/* ===== profissional: configuração e histórico (aba Treinos) ===== */
const t5=document.getElementById('t5');
const hist=(list,limit)=>{if(!list.length)return'<p class="m">Nenhuma resposta registrada ainda.</p>';
 const by={};list.forEach(x=>{(by[x.sc||'omni']=by[x.sc||'omni']||[]).push(x)});
 return Object.keys(by).map(k=>{const sc=SC[k]||SC.omni,L=by[k].slice().sort((a,b)=>(a.d+(a.h||''))<(b.d+(b.h||''))?1:-1).slice(0,limit||40);
  return`<h4>${esc(sc.nome)}</h4><div class="sc"><table class="ph"><tr><th>Data</th><th>Treino</th><th>Exercício</th><th>Nível</th></tr>${L.map(x=>{const ex=x.x&&(S.lib||[]).find(e=>e.id==x.x);
   return`<tr><td>${x.d.slice(8)}/${x.d.slice(5,7)}${x.h?' '+x.h:''}</td><td>${esc(x.l||'—')}</td><td>${x.tp=='exercicio'?esc(ex?ex.n:'exercício'):'Sessão'}</td><td><b>${x.n}</b> <small>${esc(desc(k,x.n))}</small></td></tr>`}).join('')}</table></div>`}).join('')};
window.pseHist=hist;
if(t5){const card=document.createElement('div');card.className='c';card.id='pseC';
 card.innerHTML=`<h3>PSE — percepção subjetiva de esforço</h3>
 <label class="k"><input type="checkbox" id="pse_on">Pedir a PSE ao aluno</label>
 <label>Escala<select id="pse_sc"><option value="omni">OMNI-RES — musculação</option><option value="borg">CR-10 de Borg (Foster) — outras modalidades</option></select></label>
 <label>Quando perguntar<select id="pse_md"><option value="sessao">Ao final da sessão</option><option value="exercicio">Ao final de cada exercício</option></select></label>
 <p class="m">A PSE é a percepção informada pelo aluno. O app não altera carga, repetições nem a prescrição com base nela, e nunca mistura escalas.</p>
 <p class="m" id="pse_im"></p><h4>Respostas registradas</h4><div id="pse_h"></div>`;
 const mt=[...t5.querySelectorAll('.c')].find(x=>/Montar o treino/.test(x.textContent));if(mt)t5.insertBefore(card,mt);else t5.appendChild(card);
 const g=id=>document.getElementById(id);
 const paint=()=>{const c=cfg();g('pse_on').checked=c.on;g('pse_sc').value=c.scale;g('pse_md').value=c.mode;
  g('pse_im').textContent='O aluno vê um emoji, o número e a descrição de cada nível, e toca no que representa o esforço dele.';
  g('pse_h').innerHTML=hist(S.ps||[],40)};
 card.addEventListener('change',e=>{const c=Object.assign({},cfg());if(e.target.id=='pse_on')c.on=e.target.checked;else if(e.target.id=='pse_sc')c.scale=e.target.value;else if(e.target.id=='pse_md')c.mode=e.target.value;else return;S.pse=c;sv();paint()});
 paint();
 document.getElementById('tb').addEventListener('click',e=>{if(e.target.dataset.i=='5')paint()});
 window.addEventListener('cloudctx',paint)}
})();
