/* Resultados da avaliação, Minha Evolução, Meu Acompanhamento e treinos realizados (dados reais, sem classificações inventadas) */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>typeof v=='number'&&isFinite(v);
const fD=d=>d?new Date(d+'T12:00').toLocaleDateString('pt-BR'):'—';
const fs=(v,dec=1)=>num(v)?f1(v,dec):'—';
const mgOf=h=>num(h.mg)?h.mg:(num(h.g)&&num(h.m)?h.m*h.g/100:null);
const mlgOf=h=>num(h.mlg)?h.mlg:(num(h.m)&&mgOf(h)!=null?h.m-mgOf(h):null);
const ageAt=h=>{if(num(h.ida))return h.ida;const b=S.v&&S.v.nasc;if(!b)return null;const B=new Date(b+'T12:00'),T=new Date(h.d+'T12:00');let y=T.getFullYear()-B.getFullYear();if(T.getMonth()<B.getMonth()||(T.getMonth()==B.getMonth()&&T.getDate()<B.getDate()))y--;return y};
window.avalHelpers={mgOf,mlgOf,ageAt};

/* ---- indicadores disponíveis ---- */
const IND=[
 {k:'m',n:'Massa corporal',u:'kg',f:h=>h.m},{k:'imc',n:'IMC',u:'kg/m²',f:h=>h.imc},{k:'g',n:'% de gordura',u:'%',f:h=>h.g},
 {k:'mg',n:'Massa de gordura',u:'kg',f:mgOf},{k:'mlg',n:'Massa livre de gordura',u:'kg',f:mlgOf},
 {k:'en',n:'Endomorfia',u:'',f:h=>h.so?h.so[0]:null},{k:'me',n:'Mesomorfia',u:'',f:h=>h.so?h.so[1]:null},{k:'ec',n:'Ectomorfia',u:'',f:h=>h.so?h.so[2]:null}];
window.avalIndicators=IND;
const have=k=>(S.h||[]).filter(h=>num(IND.find(i=>i.k==k).f(h)));

/* ---- somatotipo aproveita as dobras tricipital e subescapular já medidas no JP7 (sem repetir medidas) ---- */
[['tr','s_tr'],['sb','s_sb']].forEach(([a,b])=>{const A=document.getElementById(a),B=document.getElementById(b);if(!A||!B)return;
 if(!A.value&&B.value){A.value=B.value;S.v[a]=B.value}
 if(B.value!==A.value){B.value=A.value;S.v[b]=A.value}
 const l=B.closest('label');if(l)l.hidden=true;
 A.addEventListener('input',()=>{B.value=A.value;S.v[b]=A.value;B.dispatchEvent(new Event('input',{bubbles:true}))})});
const hn=document.querySelector('#ht');if(hn){const p=hn.closest('.c').querySelector('p.m');if(p)p.textContent='As dobras tricipital e subescapular são as mesmas do JP7 e já entram no cálculo. Preencha só as demais medidas.'}
/* ---- perímetros saem da avaliação (os dados já registrados continuam guardados) ---- */
const pmc=document.getElementById('pm');if(pmc)pmc.closest('.c').hidden=true;

/* ---- grava dobras, diâmetros, sexo e idade junto de cada avaliação (para o relatório) ---- */
const sA=document.getElementById('svA');
if(sA)sA.addEventListener('click',()=>{const d=document.getElementById('dav').value;if(!d||!n('mc')||!n('est'))return;const h=S.h.find(x=>x.d==d);if(!h)return;
 h.dob={};JP.forEach(a=>h.dob[a[0]]=n(a[0]));h.ht={};['s_tr','s_sb','s_se','s_pm','dh','df','pb','pp'].forEach(k=>h.ht[k]=n(k));
 h.sx=document.getElementById('sexo').value;h.ida=age();
 if(num(h.g)&&num(h.m)){h.mg=h.m*h.g/100;h.mlg=h.m-h.mg}sv()});

/* ---- painel do aluno: Minha avaliação ---- */
const EXP={
 imc:'O IMC é uma relação entre massa corporal e estatura, mas não diferencia gordura e massa muscular.',
 g:'O percentual de gordura representa a proporção estimada de gordura corporal. Aqui ele é estimado pelo protocolo de 7 dobras cutâneas (Jackson e Pollock).',
 mg:'É a quantidade estimada de gordura corporal em quilos (massa corporal × percentual de gordura).',
 mlg:'A massa livre de gordura compreende os demais componentes corporais (músculos, ossos, órgãos, água…). Ela não é sinônimo de massa muscular.',
 so:'O somatotipo representa três componentes da constituição física: endomorfia (adiposidade relativa), mesomorfia (robustez músculo-esquelética relativa) e ectomorfia (linearidade relativa). Os números descrevem a constituição; não são nota.'};
function imcRef(h){const a=ageAt(h);if(!num(h.imc))return'';
 if(a==null)return'<small>Para interpretar o IMC é preciso informar a data de nascimento.</small>';
 if(a<20)return'<small>Até os 19 anos o IMC é interpretado com curvas de crescimento por idade e sexo. A Ângela faz essa leitura com você.</small>';
 const i=h.imc,c=i<18.5?'abaixo da faixa de referência':i<25?'dentro da faixa de referência (18,5 a 24,9)':i<30?'acima da faixa de referência (sobrepeso)':'acima da faixa de referência (obesidade)';
 return'<small>Referência da OMS para adultos: '+c+'.</small>'}
function card(t,v,ex,extra){return`<div class="rc"><small>${t}</small><b>${v}</b>${extra||''}${ex?`<details><summary>O que é?</summary><p>${ex}</p></details>`:''}</div>`}
function compBar(h){const mg=mgOf(h),ml=mlgOf(h);if(mg==null||ml==null)return'';const t=mg+ml,pg=mg/t*100;
 return`<div class="c"><h3>Composição corporal</h3><svg viewBox="0 0 300 54" width="100%" role="img" aria-label="Massa de gordura ${fs(mg)} kg e massa livre de gordura ${fs(ml)} kg"><rect x="0" y="8" width="${3*pg}" height="26" rx="6" fill="var(--ac)"/><rect x="${3*pg}" y="8" width="${300-3*pg}" height="26" rx="6" fill="#6f8fd6"/><text x="6" y="26" fill="#000" font-size="12" font-weight="700">${fs(pg,0)}%</text><text x="294" y="26" fill="#000" text-anchor="end" font-size="12" font-weight="700">${fs(100-pg,0)}%</text></svg>
 <p class="lg"><span style="color:var(--ac)">■</span> Massa de gordura: <b>${fs(mg)} kg</b> &nbsp; <span style="color:#6f8fd6">■</span> Massa livre de gordura: <b>${fs(ml)} kg</b></p></div>`}
function somato(h){if(!h.so)return'';const[en,me,ec]=h.so,mx=Math.max(9,en,me,ec),B=(l,v,c)=>`<div class="sb"><span>${l}</span><div><i style="width:${v/mx*100}%;background:${c}"></i></div><b>${fs(v)}</b></div>`;
 const x=ec-en,y=2*me-(en+ec),px=150+Math.max(-8,Math.min(8,x))*16,py=220-(Math.max(-10,Math.min(16,y))+10)*8;
 return`<div class="c"><h3>Somatotipo (Heath-Carter)</h3>${B('Endomorfia',en,'#d98a6c')}${B('Mesomorfia',me,'#d99a8c')}${B('Ectomorfia',ec,'#8fb3e6')}
 <svg viewBox="0 0 300 230" width="100%" style="max-width:320px;display:block;margin:8px auto"><rect x="22" y="12" width="256" height="208" fill="none" stroke="var(--bd)"/><line x1="150" y1="12" x2="150" y2="220" stroke="var(--bd)"/><line x1="22" y1="140" x2="278" y2="140" stroke="var(--bd)"/><text x="24" y="226" font-size="11" fill="var(--mu)">Endomorfo ←</text><text x="276" y="226" font-size="11" fill="var(--mu)" text-anchor="end">→ Ectomorfo</text><text x="154" y="24" font-size="11" fill="var(--mu)">Mesomorfo ↑</text><circle cx="${px}" cy="${py}" r="7" fill="var(--ac)"/></svg>
 <p class="m">${window.somDom([en,me,ec])}</p><p class="m" style="font-size:12px">O ponto no gráfico resume os três valores. O biotipo corresponde ao componente de maior valor.</p>
 <details><summary>O que é?</summary><p>${EXP.so}</p></details></div>`}
window.avalPanel=function(el,goEvo){const H=S.h||[];
 let o='<button class="bk">← Voltar</button><h2>Minha avaliação</h2>';
 if(!H.length){el.innerHTML=o+'<div class="c"><p>Sua avaliação física ainda não foi registrada. Assim que a Ângela fizer, ela aparece aqui. 💛</p></div>';return}
 const u=H[H.length-1];
 o+=`<div class="c"><span class="eb">Última avaliação · ${fD(u.d)}</span><div class="rg">`+
  card('Massa corporal',fs(u.m)+' kg')+card('Estatura',fs(u.h,0)+' cm')+
  card('IMC',fs(u.imc),EXP.imc,imcRef(u))+card('% de gordura',num(u.g)?fs(u.g)+'%':'—',EXP.g,num(u.g)?'<small>Faixas de referência dependem de idade e sexo e devem ser interpretadas junto com a Ângela.</small>':'')+
  card('Massa de gordura',mgOf(u)!=null?fs(mgOf(u))+' kg':'—',EXP.mg)+card('Massa livre de gordura',mlgOf(u)!=null?fs(mlgOf(u))+' kg':'—',EXP.mlg)+
  card('Somatotipo',u.so?u.so.map(v=>fs(v)).join(' – '):'—',EXP.so,u.so?'<small>Endo – Meso – Ecto</small>':'')+`</div></div>`;
 o+=compBar(u)+somato(u);
 o+='<button class="p" id="vev">📈 Ver minha evolução</button> <button class="p" id="pdfA">📄 Baixar relatório em PDF</button>';
 el.innerHTML=o;el.querySelector('#vev').onclick=goEvo;const b=el.querySelector('#pdfA');if(b)b.onclick=()=>window.pdfOpen&&window.pdfOpen(b)};

/* ---- Minha Evolução ---- */
let CUR='m';
const st=document.createElement('style');
st.textContent=`.rg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}.rc{background:var(--in,#140d0a);border-radius:14px;padding:12px}.rc small{display:block;color:var(--mu,#c9b8ad)}.rc b{font-size:22px}
.rc details{margin-top:6px}.rc summary,.c details summary{cursor:pointer;color:var(--ac,#d99a8c);font-size:13px}.rc p{font-size:13px;margin:6px 0 0}
.sb{display:flex;align-items:center;gap:8px;margin:6px 0}.sb span{width:92px;font-size:13px}.sb div{flex:1;background:rgba(255,255,255,.08);border-radius:6px;height:14px;overflow:hidden}.sb i{display:block;height:100%}.sb b{width:40px;text-align:right}
.lg{font-size:13px}.chip2{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.chip2 button,body.aluno .chip2 button{display:inline-block!important;padding:7px 10px;border-radius:999px;font-size:13px}.chip2 button.on{background:var(--ac,#d99a8c);color:#000;border-color:transparent}
.cmp th,.cmp td{font-size:11.5px;padding:6px 4px}.cmp th{white-space:normal;vertical-align:bottom}.cmp td:first-child{min-width:84px;white-space:normal}.acomp p{margin:4px 0}
body.aluno #t3 button.p,body.aluno #sav button.p{display:inline-block!important}`;
document.head.appendChild(st);
const sg=v=>(v>0?'+':'')+f1(v);
function acomp(){const H=S.h||[],o=[];
 const obj=(S.v&&(S.v.meta||S.v.ob))||'';
 const ind=IND.filter(i=>have(i.k).length).map(i=>i.n);
 let rv='Não cadastrada';if(S.v&&S.v.reav){const dias=Math.ceil((new Date(S.v.reav+'T12:00')-new Date())/864e5);rv=fD(S.v.reav)+(dias>0?' (faltam '+dias+' dias)':dias==0?' (hoje)':' (data já passou)')}
 return`<div class="c acomp"><h3>Meu acompanhamento</h3><p><b>Objetivo:</b> ${obj?esc(obj):'ainda não definido'}</p><p><b>Indicadores acompanhados:</b> ${ind.length?esc(ind.join(', ')):'nenhum ainda'}</p>
 <p><b>Próxima reavaliação:</b> ${rv}</p><p><b>Histórico de avaliações:</b> ${H.length?H.map(h=>fD(h.d)).join(' · '):'nenhuma avaliação registrada'}</p></div>`}
function comparacao(){const H=S.h||[];if(H.length<2)return H.length?'<div class="c"><h3>Comparação entre avaliações</h3><p class="m">A comparação aparece a partir da segunda avaliação.</p></div>':'';
 const a=H[0],z=H[H.length-1],mid=H.length>=3?H[Math.floor((H.length-1)/2)]:null,cols=[['Inicial',a],...(mid?[['Intermediária',mid]]:[]),['Atual',z]];
 const rows=IND.filter(i=>have(i.k).length).map(i=>{const v=cols.map(c=>i.f(c[1])),df=num(v[0])&&num(v[v.length-1])?sg(v[v.length-1]-v[0])+(i.u?' '+i.u:''):'—';
  return`<tr><td>${i.n}</td>${v.map(x=>`<td>${num(x)?f1(x)+(i.u&&i.u!='kg/m²'?' '+i.u:''):'—'}</td>`).join('')}<td><b>${df}</b></td></tr>`}).join('');
 return`<div class="c"><h3>Comparação entre avaliações</h3><div class="sc"><table class="cmp"><tr><th></th>${cols.map(c=>`<th>${c[0]}<br><small>${c[1].d.slice(8)}/${c[1].d.slice(5,7)}/${c[1].d.slice(2,4)}</small></th>`).join('')}<th>Variação<br><small>inicial → atual</small></th></tr>${rows}</table></div>
 <p class="m">Aumento ou redução não significam, por si só, melhora ou piora. Interprete os números junto com a Ângela.</p></div>`}
function indicador(){const av=IND.filter(i=>have(i.k).length);if(!av.length)return'';if(!av.some(i=>i.k==CUR))CUR=av[0].k;const i=IND.find(x=>x.k==CUR),H=have(CUR);
 return`<div class="c"><h3>Indicadores ao longo do tempo</h3><div class="chip2">${av.map(x=>`<button data-ind="${x.k}" class="${x.k==CUR?'on':''}">${x.n}</button>`).join('')}</div>${line(i.n+(i.u?' ('+i.u+')':''),H.map(h=>h.d.slice(8)+'/'+h.d.slice(5,7)),H.map(h=>i.f(h)))}${H.length<2?'<p class="m">Com uma só avaliação ainda não há evolução para mostrar.</p>':''}</div>`}
function treinos(){const ck=S.ck||{},tz=S.tz||[],lg=S.lg||[];const days=Object.keys(ck).sort().reverse().slice(0,20);
 if(!days.length&&!(S.ps||[]).length)return'';
 const rows=days.map(d=>{const t=tz.find(z=>z.d==d),L=lg.filter(g=>g.d==d),ex=new Set(L.map(g=>g.x)).size,ps=t&&t.i!=null?'PSE '+t.i:(L.filter(g=>g.i!=null).length?'PSE por exercício: '+L.filter(g=>g.i!=null).map(g=>g.i).join(', '):'');
  return`<tr><td>${d.slice(8)}/${d.slice(5,7)}${t&&t.h?' '+t.h:''}</td><td>${esc(ck[d])}</td><td>${ex||(t?t.n:0)}</td><td>${esc(ps)}</td><td>${t&&t.ob?esc(t.ob):''}</td></tr>`}).join('');
 return`<div class="c"><h3>Treinos realizados</h3><p class="m">Só entram treinos efetivamente registrados.</p><div class="sc"><table class="cmp"><tr><th>Data</th><th>Treino</th><th>Exercícios</th><th>Esforço</th><th>Observações</th></tr>${rows||'<tr><td colspan="5">Nenhum treino registrado.</td></tr>'}</table></div>
 ${(S.ps||[]).length&&window.pseHist?'<h4>Minha percepção de esforço (PSE)</h4>'+window.pseHist(S.ps,30):''}</div>`}
const ev1=ev;ev=function(){ev1();const h2=document.querySelector('#t3 h2');if(h2)h2.textContent=document.body.classList.contains('aluno')?'Minha Evolução':'Evolução';
 const box=document.getElementById('ev');box.insertAdjacentHTML('afterbegin',acomp()+comparacao()+indicador()+treinos());
 box.querySelectorAll('h3').forEach(h=>{if(h.textContent=='Perímetros'){const t=h.nextElementSibling;if(t&&t.tagName=='TABLE')t.remove();h.remove()}});
 const pb=document.getElementById('pdfE');if(!pb&&(S.h||[]).length)box.insertAdjacentHTML('beforeend','<p><button class="p" id="pdfE">📄 Baixar relatório em PDF</button></p>')};
document.getElementById('ev').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ind){CUR=b.dataset.ind;ev()}else if(b.id=='pdfE'&&window.pdfOpen)window.pdfOpen(b)});

/* ---- profissional: objetivo, próxima reavaliação e botão de PDF ---- */
const d5=document.getElementById('d5');
if(d5){d5.insertAdjacentHTML('beforeend',F('meta','Objetivo definido (aparece para o aluno)','text')+'<label>Próxima reavaliação<input id="reav" type="date"></label>');
 ['meta','reav'].forEach(id=>{const el=document.getElementById(id);if(S.v[id]!=null)el.value=S.v[id];el.disabled=false;el.addEventListener('input',()=>{S.v[id]=el.value;sv()})})}
const svB=document.getElementById('svA');if(svB&&!document.getElementById('pdfP'))svB.insertAdjacentHTML('afterend',' <button class="p" id="pdfP">📄 Relatório em PDF</button>');
const pp=document.getElementById('pdfP');if(pp)pp.addEventListener('click',()=>window.pdfOpen&&window.pdfOpen(pp));
ev();
})();
