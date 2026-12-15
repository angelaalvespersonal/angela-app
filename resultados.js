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

/* ---- relação cintura-quadril (RCQ): referência da OMS (2008): a partir de 0,90 (homens) e 0,85 (mulheres) ---- */
const rcqOf=h=>{const p=h&&h.p;if(!p||!(p[3]>0)||!(p[5]>0))return null;return p[3]/p[5]};
const rcqLim=sx=>sx=='M'?.90:sx=='F'?.85:null;
const rcqTxt=v=>f1(v,2);
window.rcqInfo=(h,sx,ida)=>{const r=rcqOf(h);if(r==null)return null;const lim=rcqLim(sx),ad=ida==null||ida>=18;
 return{r,lim,adulto:ad,alto:lim!=null&&ad&&Math.round(r*100)/100>=lim}};
/* ---- indicadores disponíveis ---- */
const IND=[
 {k:'m',n:'Massa corporal',u:'kg',f:h=>h.m},{k:'imc',n:'IMC',u:'kg/m²',f:h=>h.imc},{k:'g',n:'% de gordura',u:'%',f:h=>h.g},
 {k:'mg',n:'Massa de gordura',u:'kg',f:mgOf},{k:'mlg',n:'Massa livre de gordura',u:'kg',f:mlgOf},
 {k:'en',n:'Endomorfia',u:'',f:h=>h.so?h.so[0]:null},{k:'me',n:'Mesomorfia',u:'',f:h=>h.so?h.so[1]:null},{k:'ec',n:'Ectomorfia',u:'',f:h=>h.so?h.so[2]:null},
 {k:'rcq',n:'Relação cintura-quadril',u:'',d:2,f:rcqOf}];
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
const pmc=document.getElementById('pm');
if(pmc){const card=pmc.closest('.c');[...pmc.children].forEach(l=>{const i=l.querySelector('input');l.hidden=!(i&&(i.id=='p3'||i.id=='p5'))});
 const h3=card.querySelector('h3');if(h3)h3.textContent='Cintura e quadril (cm)';
 pmc.insertAdjacentHTML('afterend','<p class="m">Só cintura e quadril são pedidos, para calcular a relação cintura-quadril. Os demais perímetros antigos continuam guardados.</p><div id="rcqo"></div>')}
function rcqUpd(){const o=document.getElementById('rcqo');if(!o)return;const c=n('p3'),q=n('p5');
 if(!(c>0)||!(q>0)){o.innerHTML='';return}
 const sx=document.getElementById('sexo').value,a=age(),I=window.rcqInfo({p:[0,0,0,c,0,q]},sx,a);
 const base='Relação cintura-quadril: <b>'+rcqTxt(I.r)+'</b>';
 if(I.lim==null)o.innerHTML='<p>'+base+'. Informe o sexo para comparar com a referência.</p>';
 else if(!I.adulto)o.innerHTML='<p>'+base+'. A referência da OMS vale para adultos (18+); não classificada.</p>';
 else if(I.alto)o.innerHTML='<p style="color:#ffb454;font-weight:600">⚠️ '+base+' — a partir da referência da OMS ('+rcqTxt(I.lim)+' para '+(sx=='M'?'homens':'mulheres')+'). Sinal de alerta: risco cardiometabólico aumentado. Peça avaliação individualizada; não é diagnóstico.</p>';
 else o.innerHTML='<p>'+base+' — abaixo da referência da OMS ('+rcqTxt(I.lim)+' para '+(sx=='M'?'homens':'mulheres')+').</p>'}
if(document.getElementById('rcqo')){['input','change'].forEach(e=>document.addEventListener(e,ev0=>{const i=ev0.target&&ev0.target.id;if(i=='p3'||i=='p5'||i=='sexo'||i=='nasc'||i=='dav')rcqUpd()}));setTimeout(rcqUpd,0);window.addEventListener('cloudctx',()=>setTimeout(rcqUpd,50))}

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

/* somatotipo: três silhuetas (endo, meso, ecto) e destaque do predominante */
const SIL={
 endo:'<circle cx="30" cy="13" r="8.5"/><path d="M17 27Q30 22 43 27Q52 48 44 68Q30 74 16 68Q8 48 17 27Z"/><path d="M15 29L7 60L15 63L21 34Z"/><path d="M45 29L53 60L45 63L39 34Z"/><path d="M19 70L16 112L28 112L30 74Z"/><path d="M41 70L44 112L32 112L30 74Z"/>',
 meso:'<circle cx="30" cy="13" r="8.5"/><path d="M12 27Q30 20 48 27L41 68Q30 71 19 68Z"/><path d="M11 28L3 62L10 65L18 34Z"/><path d="M49 28L57 62L50 65L42 34Z"/><path d="M20 69L18 112L28 112L30 73Z"/><path d="M40 69L42 112L32 112L30 73Z"/>',
 ecto:'<circle cx="30" cy="13" r="8"/><path d="M22 26Q30 23 38 26L36.5 66Q30 68 23.5 66Z"/><path d="M20.5 28L15 62L18.5 63L23.5 32Z"/><path d="M39.5 28L45 62L41.5 63L36.5 32Z"/><path d="M24 66L22.5 112L28 112L30 70Z"/><path d="M36 66L37.5 112L32 112L30 70Z"/>'};
window.somFig=function(so){if(!so||so.length<3)return'';const[en,me,ec]=so,mx=Math.max(en,me,ec),mxs=Math.max(9,mx);
 const col=[['endo','Endomorfo','Endomorfia',en],['meso','Mesomorfo','Mesomorfia',me],['ecto','Ectomorfo','Ectomorfia',ec]];
 return`<div class="sfg">${col.map(([k,nome,comp,v])=>{const on=v==mx;return`<div class="sf${on?' on':''}"><svg viewBox="0 0 60 120" aria-hidden="true" fill="${on?'#e8a596':'#5b4a40'}">${SIL[k]}</svg><b>${fs(v)}</b><span>${nome}</span><i><u style="width:${Math.max(6,v/mxs*100).toFixed(0)}%;background:${on?'#e8a596':'#7a6558'}"></u></i>${on?'<em>Seu biotipo</em>':'<em>&nbsp;</em>'}</div>`}).join('')}</div>`};
function somato(h){if(!h.so)return'';const[en,me,ec]=h.so,mx=Math.max(9,en,me,ec),B=(l,v,c)=>`<div class="sb"><span>${l}</span><div><i style="width:${v/mx*100}%;background:${c}"></i></div><b>${fs(v)}</b></div>`;
 const x=ec-en,y=2*me-(en+ec),px=150+Math.max(-8,Math.min(8,x))*16,py=220-(Math.max(-10,Math.min(16,y))+10)*8;
 return`<div class="c"><h3>Somatotipo (Heath-Carter)</h3>${B('Endomorfia',en,'#d98a6c')}${B('Mesomorfia',me,'#d99a8c')}${B('Ectomorfia',ec,'#8fb3e6')}
 ${window.somFig([en,me,ec])}
 <p class="m">${window.somDom([en,me,ec])}</p><p class="m" style="font-size:12px">O biotipo corresponde ao componente de maior valor. As silhuetas são ilustrativas.</p>
 <details><summary>O que é?</summary><p>${EXP.so}</p></details></div>`}
function atencao(){const out=[],H=S.h||[],z=H[H.length-1];
 const br=t=>esc(t).replace(/\n/g,'<br>');
 if(S.v&&S.v.foco&&S.v.foco.trim())out.push('<p><b>Combinado com a Ângela:</b><br>'+br(S.v.foco.trim())+'</p>');
 if(z&&!(S.v&&S.v.rcqOff)){const I=window.rcqInfo(z,z.sx||(S.v&&S.v.sexo),z.ida);
  if(I&&I.alto)out.push('<p><b>Relação cintura-quadril:</b> '+rcqTxt(I.r)+'. A referência da OMS para você é abaixo de '+rcqTxt(I.lim)+'. É um ponto de atenção: converse com a Ângela sobre treino, alimentação e hábitos. Este número não é um diagnóstico.</p>')}
 return out.length?'<div class="c"><h3>Pontos de atenção e foco</h3>'+out.join('')+'</div>':''}
const ap0=null;
window.avalPanel=function(el,goEvo){const H=S.h||[];
 let o='<button class="bk">← Voltar</button><h2>Minha avaliação</h2>';
 if(!H.length){el.innerHTML=o+'<div class="c"><p>Sua avaliação física ainda não foi registrada. Assim que a Ângela fizer, ela aparece aqui. 💛</p></div>';return}
 const u=H[H.length-1];
 o+=atencao();o+=`<div class="c"><span class="eb">Última avaliação · ${fD(u.d)}</span><div class="rg">`+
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
.cmp th,.cmp td{font-size:11.5px;padding:6px 4px}.cmp th{white-space:normal;vertical-align:bottom}.cmp td:first-child{min-width:84px;white-space:normal}.acomp p{margin:3px 0;font-size:13.5px;line-height:1.35}.acomp h3{margin-bottom:6px}
body.aluno #t3 button.p,body.aluno #sav button.p{display:inline-block!important}
.sfg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0 6px}.sf{text-align:center;padding:8px 4px 6px;border:1px solid var(--bd,rgba(255,255,255,.1));border-radius:14px;background:var(--in,#140d0a)}.sf.on{border-color:#e8a596;background:rgba(232,165,150,.08)}.sf svg{height:92px;width:auto;display:block;margin:0 auto 4px}.sf b{display:block;font-size:20px;font-weight:500;color:var(--tx)}.sf span{display:block;font-size:10px;letter-spacing:.02em;text-transform:uppercase;color:var(--mu)}.sf i{display:block;height:5px;border-radius:4px;background:rgba(255,255,255,.08);margin:6px 8px 4px;overflow:hidden}.sf u{display:block;height:100%;border-radius:4px}.sf em{display:block;font-style:normal;font-size:11px;color:#e8a596;min-height:14px}.eg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.ec{background:var(--in,#140d0a);border:1px solid var(--bd,rgba(255,255,255,.1));border-radius:12px;padding:8px 9px 7px;display:flex;flex-direction:column;gap:1px;min-width:0}
.ec small{color:var(--mu,#c9b8ad);font-size:11px;line-height:1.2}.ec>b{font-size:19px;line-height:1.15}.ec>b em{font-style:normal;font-size:11px;color:var(--mu,#c9b8ad);font-weight:400}.ec .df{font-size:11px;color:var(--tx,#f4f0fb);opacity:.8}
.ec .sp{width:100%;height:20px;margin:3px 0 1px;display:block}.ec .dts{font-size:10px}.ec.wide{grid-column:1/-1}.s3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:2px 0}.s3 b{display:block;font-size:18px}.s3 .df{display:block;font-size:11px}
.br{display:grid;grid-template-columns:78px 1fr 44px;gap:6px;align-items:center;margin:5px 0}.br span{font-size:12px;line-height:1.2}.br span small{display:block;color:var(--mu,#c9b8ad);font-size:10px}.br>div{background:rgba(255,255,255,.07);border-radius:6px;height:10px;overflow:hidden}.br>div i{display:block;height:100%;background:var(--ac,#d99a8c);border-radius:6px}.br b{text-align:right;font-size:13px}
.br2{display:grid;grid-template-columns:56px 1fr;gap:2px 6px;align-items:center;margin:5px 0}.br2>div{display:flex;height:10px;border-radius:6px;overflow:hidden;background:rgba(255,255,255,.07)}.br2 .g1,.lgd .g1{background:#e0927f}.br2 .g2,.lgd .g2{background:#4aa3df}.br2 .g2{background:#4aa3df}.v3{display:flex;gap:8px;margin:6px 0 10px}.v3>div{flex:1;text-align:center;padding:8px 4px;border:1px solid rgba(232,165,150,.35);border-radius:12px;background:rgba(232,165,150,.07)}.v3 b{display:block;font-size:20px;font-weight:600;color:#fff;margin:2px 0}.v3 small{display:block;font-size:11px;color:var(--mu)}.lch{display:block;margin:6px 0 4px;overflow:visible}.br2 small{grid-column:2;color:var(--mu,#c9b8ad);font-size:10.5px}.br2 span{font-size:12px}
.lgd{display:flex;gap:12px;flex-wrap:wrap;font-size:11px;color:var(--mu,#c9b8ad);margin:2px 0}.lgd i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px}.c h4{margin:10px 0 2px;font-size:13px;color:var(--ac,#d99a8c)}
`;
document.head.appendChild(st);
const sg=(v,d=1)=>(v>0?'+':'')+f1(v,d);
function acomp(){const H=S.h||[],o=[];
 const obj=(S.v&&(S.v.meta||S.v.ob))||'';
 const ind=IND.filter(i=>have(i.k).length).map(i=>i.n);
 let rv='Não cadastrada';if(S.v&&S.v.reav){const dias=Math.ceil((new Date(S.v.reav+'T12:00')-new Date())/864e5);rv=fD(S.v.reav)+(dias>0?' (faltam '+dias+' dias)':dias==0?' (hoje)':' (data já passou)')}
 return`<div class="c acomp"><h3>Meu acompanhamento</h3><p><b>Objetivo:</b> ${obj?esc(obj):'ainda não definido'}</p><p><b>Indicadores acompanhados:</b> ${ind.length?esc(ind.join(', ')):'nenhum ainda'}</p>
 <p><b>Próxima reavaliação:</b> ${rv}</p><p><b>Histórico de avaliações:</b> ${H.length?H.map(h=>fD(h.d)).join(' · '):'nenhuma avaliação registrada'}</p></div>`}
function comparacao(){const H=S.h||[];if(H.length<2)return H.length?'<div class="c"><h3>Comparação entre avaliações</h3><p class="m">A comparação aparece a partir da segunda avaliação.</p></div>':'';
 const a=H[0],z=H[H.length-1],mid=H.length>=3?H[Math.floor((H.length-1)/2)]:null,cols=[['Inicial',a],...(mid?[['Intermediária',mid]]:[]),['Atual',z]];
 const rows=IND.filter(i=>have(i.k).length).map(i=>{const v=cols.map(c=>i.f(c[1])),df=num(v[0])&&num(v[v.length-1])?sg(v[v.length-1]-v[0],i.d)+(i.u?' '+i.u:''):'—';
  return`<tr><td>${i.n}</td>${v.map(x=>`<td>${num(x)?f1(x,i.d||1)+(i.u&&i.u!='kg/m²'?' '+i.u:''):'—'}</td>`).join('')}<td><b>${df}</b></td></tr>`}).join('');
 return`<div class="c"><h3>Comparação entre avaliações</h3><div class="sc"><table class="cmp"><tr><th></th>${cols.map(c=>`<th>${c[0]}<br><small>${c[1].d.slice(8)}/${c[1].d.slice(5,7)}/${c[1].d.slice(2,4)}</small></th>`).join('')}<th>Variação<br><small>inicial → atual</small></th></tr>${rows}</table></div>
 <p class="m">Aumento ou redução não significam, por si só, melhora ou piora. Interprete os números junto com a Ângela.</p></div>`}
const spark=vs=>{const v=vs.filter(num);if(!v.length)return'';const W=100,Hh=30,p=4,mn=Math.min(...v),mx=Math.max(...v),r=(mx-mn)||1,X=k=>v.length>1?p+k*(W-2*p)/(v.length-1):W/2,Y=x=>mx==mn?Hh/2:Hh-p-(x-mn)/r*(Hh-2*p);
 const pts=v.map((x,k)=>X(k).toFixed(1)+','+Y(x).toFixed(1)).join(' ');
 return`<svg class="sp" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" aria-hidden="true">${v.length>1?`<polyline points="${pts}" fill="none" stroke="var(--ac,#d99a8c)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`:''}${v.map((x,k)=>`<circle cx="${X(k).toFixed(1)}" cy="${Y(x).toFixed(1)}" r="${k==v.length-1?3:2}" fill="${k==v.length-1?'var(--ac,#d99a8c)':'var(--mu,#c9b8ad)'}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`};
const dm=h=>h.d.slice(8)+'/'+h.d.slice(5,7);
function evoCards(){const H=S.h||[];if(!H.length)return'';
 const one=(i)=>{const L=have(i.k),vs=L.map(h=>i.f(h)),u=vs[vs.length-1],a=vs[0],d=i.d||1;
  const df=L.length>1?sg(u-a,d)+(i.u&&i.u!='kg/m²'?' '+i.u:''):'primeira avaliação';
  return`<div class="ec"><small>${i.n}</small><b>${f1(u,d)}<em>${i.u&&i.u!='kg/m²'?' '+i.u:''}</em></b><span class="df">${df}</span>${L.length>1?spark(vs):''}<small class="dts">${L.length>1?dm(L[0])+' → '+dm(L[L.length-1]):dm(L[0])}</small></div>`};
 const main=['m','imc','g','mg','mlg','rcq'].map(k=>IND.find(i=>i.k==k)).filter(i=>have(i.k).length).map(one).join('');
 const hs=H.filter(h=>h.so),z=hs[hs.length-1];
 const som=z?`<div class="ec wide"><small>Somatotipo</small><div class="s3">${[['Endo',0],['Meso',1],['Ecto',2]].map(([n,k])=>`<div><small>${n}</small><b>${f1(z.so[k])}</b><span class="df">${hs.length>1?sg(z.so[k]-hs[0].so[k]):'—'}</span></div>`).join('')}</div>${window.somDom?`<small class="dts">${window.somDom(z.so)}</small>`:''}</div>`:'';
 return`<div class="c"><h3>Meus números</h3><div class="eg">${main}${som}</div><p class="m">Aumento ou redução não significam, por si só, melhora ou piora. Interprete os números junto com a Ângela.</p></div>`}
const lineChart=(L,i)=>{const d=i.d||1,pts=L.map(h=>({v:i.f(h),t:h.d})).filter(p=>num(p.v));if(!pts.length)return'';
 const W=320,Hh=210,pl=44,pr=18,pt=22,pb=32;let mn=Math.min(...pts.map(p=>p.v)),mx=Math.max(...pts.map(p=>p.v));if(mn==mx){mn-=1;mx+=1}const pad=(mx-mn)*.18;mn-=pad;mx+=pad;
 const X=k=>pts.length>1?pl+k*(W-pl-pr)/(pts.length-1):(pl+W-pr)/2,Y=v=>pt+(mx-v)/(mx-mn)*(Hh-pt-pb);
 const gl=[0,1,2,3].map(g=>{const v=mn+(mx-mn)*g/3,y=Y(v);return`<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W-pr}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,.14)" stroke-width="1"/><text x="${pl-6}" y="${(y+3.5).toFixed(1)}" font-size="15" fill="#f0e4da" text-anchor="end">${f1(v,d)}</text>`}).join('');
 const xs=pts.map((p,k)=>`<text x="${X(k).toFixed(1)}" y="${Hh-10}" font-size="15" fill="#f0e4da" text-anchor="${pts.length>1&&k==0?'start':pts.length>1&&k==pts.length-1?'end':'middle'}">${dm({d:p.t})}/${p.t.slice(2,4)}</text>`).join('');
 const line=pts.map((p,k)=>X(k).toFixed(1)+','+Y(p.v).toFixed(1)).join(' '),area=pts.length>1?`<polygon points="${X(0).toFixed(1)},${Hh-pb} ${line} ${X(pts.length-1).toFixed(1)},${Hh-pb}" fill="#e0927f" opacity=".18"/>`:'';
 const dots=pts.map((p,k)=>`<circle cx="${X(k).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${k==pts.length-1?5.5:4.5}" fill="${k==pts.length-1?'#e0927f':'#16100d'}" stroke="#e0927f" stroke-width="2.5"/><text x="${X(k).toFixed(1)}" y="${(Y(p.v)-10).toFixed(1)}" font-size="15.5" font-weight="700" fill="#ffffff" text-anchor="middle">${f1(p.v,d)}</text>`).join('');
 return`<svg class="lch" viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="Gráfico de linha de ${i.n}"><line x1="${pl}" y1="${pt}" x2="${pl}" y2="${Hh-pb}" stroke="rgba(255,255,255,.3)"/><line x1="${pl}" y1="${Hh-pb}" x2="${W-pr}" y2="${Hh-pb}" stroke="rgba(255,255,255,.3)"/>${gl}${area}${pts.length>1?`<polyline points="${line}" fill="none" stroke="#e0927f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`:''}${dots}${xs}</svg>`};
function evoBars(){const H=S.h||[];const av=IND.filter(i=>have(i.k).length);if(!av.length)return'';if(!av.some(i=>i.k==CUR))CUR=av[0].k;const i=IND.find(x=>x.k==CUR),L=have(CUR),d=i.d||1;
 const pick=L.length>=3?[['Inicial',L[0]],['Intermediária',L[Math.floor((L.length-1)/2)]],['Atual',L[L.length-1]]]:L.length==2?[['Inicial',L[0]],['Atual',L[1]]]:[['Atual',L[0]]];
 const mx=Math.max(...pick.map(c=>i.f(c[1])))||1;
 const bars=pick.map(([n,h],k)=>{const v=i.f(h);return`<div class="br"><span>${n}<small>${dm(h)}/${h.d.slice(2,4)}</small></span><div><i style="width:${Math.max(4,v/mx*100).toFixed(1)}%;opacity:${(0.45+0.55*(k+1)/pick.length).toFixed(2)}"></i></div><b>${f1(v,d)}</b></div>`}).join('');
 const vals=`<div class="v3">${pick.map(([n,h])=>`<div><small>${n}</small><b>${f1(i.f(h),d)}</b><small>${dm(h)}/${h.d.slice(2,4)}</small></div>`).join('')}</div>`;
 const comp=H.filter(h=>mgOf(h)!=null&&mlgOf(h)!=null);
 const cb=comp.length?`<h4>Composição corporal</h4><div class="lgd"><span><i class="g1"></i>Massa de gordura</span><span><i class="g2"></i>Massa livre de gordura</span></div>`+(comp.length>2?[comp[0],comp[comp.length-1]]:comp).map(h=>{const g=mgOf(h),l=mlgOf(h),t=g+l,pg=g/t*100;return`<div class="br2"><span>${dm(h)}/${h.d.slice(2,4)}</span><div><i class="g1" style="width:${pg.toFixed(1)}%"></i><i class="g2" style="width:${(100-pg).toFixed(1)}%"></i></div><small>${f1(g)} kg · ${f1(l)} kg</small></div>`}).join('')+'<p class="m">Massa livre de gordura reúne os demais componentes do corpo e não é o mesmo que massa muscular.</p>':'';
 return`<div class="c"><h3>Comparar avaliações</h3><div class="chip2">${av.map(x=>`<button data-ind="${x.k}" class="${x.k==CUR?'on':''}">${x.n}</button>`).join('')}</div><h4>${i.n}${i.u?' ('+i.u+')':''}</h4>${lineChart(L,i)}${vals}${L.length<2?'<p class="m">Com uma só avaliação ainda não há evolução para comparar.</p>':''}${cb}</div>`}
function treinos(){const ck=S.ck||{},tz=S.tz||[],lg=S.lg||[];const days=Object.keys(ck).sort().reverse().slice(0,20);
 if(!days.length&&!(S.ps||[]).length)return'';
 const rows=days.map(d=>{const t=tz.find(z=>z.d==d),L=lg.filter(g=>g.d==d),ex=new Set(L.map(g=>g.x)).size,ps=t&&t.i!=null?'PSE '+t.i:(L.filter(g=>g.i!=null).length?'PSE por exercício: '+L.filter(g=>g.i!=null).map(g=>g.i).join(', '):'');
  return`<tr><td>${d.slice(8)}/${d.slice(5,7)}${t&&t.h?' '+t.h:''}</td><td>${esc(ck[d])}</td><td>${ex||(t?t.n:0)}</td><td>${esc(ps)}</td><td>${t&&t.ob?esc(t.ob):''}</td></tr>`}).join('');
 return`<div class="c"><h3>Treinos realizados</h3><p class="m">Só entram treinos efetivamente registrados.</p><div class="sc"><table class="cmp"><tr><th>Data</th><th>Treino</th><th>Exercícios</th><th>Esforço</th><th>Observações</th></tr>${rows||'<tr><td colspan="5">Nenhum treino registrado.</td></tr>'}</table></div>
 ${(S.ps||[]).length&&window.pseHist?'<h4>Minha percepção de esforço (PSE)</h4>'+window.pseHist(S.ps,30):''}</div>`}
const ev1=ev;ev=function(){ev1();const h2=document.querySelector('#t3 h2');if(h2)h2.textContent=document.body.classList.contains('aluno')?'Minha Evolução':'Evolução';
 const box=document.getElementById('ev');box.insertAdjacentHTML('afterbegin',acomp()+atencao()+evoCards()+evoBars()+comparacao()+treinos());
 box.querySelectorAll('h3').forEach(h=>{if(h.textContent=='Perímetros'){const t=h.nextElementSibling;if(t&&t.tagName=='TABLE')t.remove();h.remove()}});
 const pb=document.getElementById('pdfE');if(!pb&&(S.h||[]).length)box.insertAdjacentHTML('beforeend','<p><button class="p" id="pdfE">📄 Baixar relatório em PDF</button></p>')};
document.getElementById('ev').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ind){CUR=b.dataset.ind;ev()}else if(b.id=='pdfE'&&window.pdfOpen)window.pdfOpen(b)});

/* ---- profissional: objetivo, próxima reavaliação e botão de PDF ---- */
const d5=document.getElementById('d5');
if(d5){d5.insertAdjacentHTML('beforeend',F('meta','Objetivo definido (aparece para o aluno)','text')+'<label>Próxima reavaliação<input id="reav" type="date"></label><label>Pontos a melhorar / foco (aparece para o aluno)<textarea id="foco" rows="3" placeholder="Ex.: aumentar a frequência para 4x por semana; melhorar a postura no agachamento"></textarea></label><label style="display:flex;gap:8px;align-items:center"><input id="rcqoff" type="checkbox" style="width:auto"> Não mostrar ao aluno o alerta de cintura-quadril</label>');
 const fo=document.getElementById('foco'),ro=document.getElementById('rcqoff');if(fo){if(S.v.foco!=null)fo.value=S.v.foco;fo.disabled=false;fo.addEventListener('input',()=>{S.v.foco=fo.value;sv()})}
 if(ro){ro.checked=!!S.v.rcqOff;ro.disabled=false;ro.addEventListener('change',()=>{S.v.rcqOff=ro.checked;sv()})}
 ['meta','reav'].forEach(id=>{const el=document.getElementById(id);if(S.v[id]!=null)el.value=S.v[id];el.disabled=false;el.addEventListener('input',()=>{S.v[id]=el.value;sv()})})}
const svB=document.getElementById('svA');if(svB&&!document.getElementById('pdfP'))svB.insertAdjacentHTML('afterend',' <button class="p" id="pdfP">📄 Relatório em PDF</button>');
const pp=document.getElementById('pdfP');if(pp)pp.addEventListener('click',()=>window.pdfOpen&&window.pdfOpen(pp));
ev();
})();
