/* Cadastro completo (e-mail, WhatsApp, endereço com CEP), situação do aluno, bloco ATENÇÃO de saúde e PAR-Q (CEPE/USP) */
(function(){
const st=document.createElement('style');
st.textContent=`.yn{display:flex;gap:8px;margin:6px 0}.yn label{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border:1px solid var(--bd);border-radius:12px;background:var(--in);cursor:pointer;margin:0}
.yn input{width:auto;margin:0}.yn label:has(input:checked){border-color:var(--ac);background:rgba(217,154,140,.18)}
.warn{border:2px solid #e0a14a!important;background:rgba(224,161,74,.07)}.warn .eb{color:#f0b866;font-weight:700;letter-spacing:.04em}
.pq{padding:10px 0;border-bottom:1px solid var(--bd)}.pq p{margin:0 0 4px}.sq{padding:8px 0}.sq>b{display:block}
details.c0{margin-top:10px}details.c0 summary{cursor:pointer;color:var(--mu)}`;
document.head.appendChild(st);
const lab=id=>{const e=document.getElementById(id);return e&&e.closest('label')};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bind=id=>{const el=document.getElementById(id);if(!el)return;if(S.v[id]!=null)el.value=S.v[id];el.disabled=false;
 el.addEventListener('input',()=>{S.v[id]=el.value;sv()})};
const enable=root=>root.querySelectorAll('input,select,textarea').forEach(e=>e.disabled=false);

/* ===== CEP (ViaCEP, gratuito) ===== */
window.cepMask=v=>{v=String(v||'').replace(/\D/g,'').slice(0,8);return v.length>5?v.slice(0,5)+'-'+v.slice(5):v};
window.cepLookup=async c=>{c=String(c||'').replace(/\D/g,'');if(c.length!=8)return null;
 const r=await fetch('https://viacep.com.br/ws/'+c+'/json/');if(!r.ok)throw new Error('http '+r.status);const j=await r.json();
 if(j.erro)return{erro:true};return{logr:j.logradouro||'',bairro:j.bairro||'',cidade:j.localidade||'',uf:j.uf||''}};
const UFS='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
window.ufOptions=()=>'<option value="">UF</option>'+UFS.map(u=>`<option value="${u}">${u}</option>`).join('');

/* ===== Dados pessoais: e-mail, WhatsApp, endereço ===== */
const t8=document.getElementById('t8');
if(t8){
 const d2=document.getElementById('d2');
 d2.insertAdjacentHTML('afterbegin',F('email','E-mail','email','autocomplete="email"'));
 const lt=lab('tel');if(lt)lt.insertAdjacentHTML('afterend',F('whats','WhatsApp','tel'));
 const le=lab('end');
 d2.closest('.c').insertAdjacentHTML('afterend',`<div class="c"><h3>Endereço</h3><div class="g">
  <label>CEP<input id="cep" inputmode="numeric" maxlength="9" placeholder="00000-000" autocomplete="postal-code"></label>
  <p class="m" id="cepm"></p>
  ${F('logr','Logradouro (rua, avenida…)','text')}${F('num','Número','text')}${F('comp','Complemento','text')}${F('bairro','Bairro','text')}${F('cidade','Cidade','text')}
  <label>UF<select id="uf">${window.ufOptions()}</select></label></div><div id="endv"></div></div>`);
 if(le){if(S.v.end){document.getElementById('endv').innerHTML='<details class="c0"><summary>Endereço anterior (texto livre)</summary></details>';document.querySelector('#endv details').appendChild(le)}else le.remove()}
 ['email','whats','cep','logr','num','comp','bairro','cidade','uf'].forEach(bind);
 const cep=document.getElementById('cep');
 if(S.v.cep)cep.value=window.cepMask(S.v.cep);
 const put=(id,v)=>{const el=document.getElementById(id);el.value=v;S.v[id]=v;};
 let seq=0;
 cep.addEventListener('input',async()=>{cep.value=window.cepMask(cep.value);const m=document.getElementById('cepm'),n=++seq;
  S.v.cep=cep.value;sv();
  if(cep.value.replace(/\D/g,'').length<8){m.textContent='';return}
  m.textContent='Buscando endereço…';
  try{const a=await window.cepLookup(cep.value);if(n!=seq)return;
   if(a&&a.erro){m.textContent='CEP não encontrado. Preencha o endereço manualmente.';return}
   put('logr',a.logr);put('bairro',a.bairro);put('cidade',a.cidade);put('uf',a.uf);sv();
   m.textContent='Endereço preenchido. Confira e complete número e complemento.'}
  catch(e){if(n==seq)m.textContent='Não foi possível buscar o CEP agora. Preencha o endereço manualmente.'}});
}

/* ===== Situação do aluno (só profissional) ===== */
window.addEventListener('cloudctx',()=>{const c=window.cloudCtx;if(!c||c.role!='professional'||c.sid==c.meId)return;
 const d5=document.getElementById('d5');if(!d5||document.getElementById('situ'))return;
 d5.insertAdjacentHTML('beforeend',SE('situ','Situação do aluno',[['1','Ativo'],['0','Inativo']])+'<p class="m" id="situm">Aluno inativo sai da lista de ativos e fica com o acesso pausado. Nada é apagado: ao reativar, tudo volta.</p>');
 const s=document.getElementById('situ');s.value=c.ativo===false?'0':'1';s.disabled=false;
 s.addEventListener('change',async()=>{const m=document.getElementById('situm');m.textContent='Salvando…';
  try{await window.cloudSetAtivo(s.value=='1');m.textContent=s.value=='1'?'Aluno ativo.':'Aluno inativo. O acesso dele fica pausado e nenhum dado foi apagado.'}
  catch(e){m.textContent='Não foi possível salvar. Verifique a conexão.';s.value=s.value=='1'?'0':'1'}})});

/* ===== Anamnese: ATENÇÃO + PAR-Q ===== */
const t0=document.getElementById('t0'),an=document.getElementById('an');
if(t0&&an){
 const YN=k=>`<div class="yn" data-k="${k}"><label><input type="radio" name="${k}" value="S">Sim</label><label><input type="radio" name="${k}" value="N">Não</label></div>`;
 const relab=(id,txt)=>{const l=lab(id);if(l&&l.firstChild&&l.firstChild.nodeType==3)l.firstChild.nodeValue=txt;return l};
 const PQ=['Algum médico já disse que você possui algum problema de coração e que só deveria realizar atividade física supervisionado por profissionais de saúde?',
  'Você sente dores no peito quando pratica atividade física?','No último mês, você sentiu dores no peito quando praticou atividade física?',
  'Você apresenta desequilíbrio devido à tontura e/ ou perda de consciência?','Você possui algum problema ósseo ou articular que poderia ser piorado pela atividade física?',
  'Você toma atualmente algum medicamento para pressão arterial e/ou problema de coração?','Sabe de alguma outra razão pela qual você não deve praticar atividade física?'];
 an.insertAdjacentHTML('beforebegin',`<div class="c warn" id="sa"><span class="eb">⚠ ATENÇÃO — INFORMAÇÕES IMPORTANTES DE SAÚDE</span>
  <div class="sq"><b>Possui alguma alergia?</b>${YN('sa_ale')}<div id="w_ale" hidden></div></div>
  <div class="sq"><b>Possui alguma doença crônica?</b>${YN('sa_cro')}<div id="w_cro" hidden></div></div>
  <div class="sq"><b>Faz acompanhamento médico?</b>${YN('sa_acomp')}<div id="w_acomp" hidden>${F('sa_acomp_q','Qual especialidade ou motivo?','text')}</div></div>
  <div class="sq"><b>Usa algum medicamento?</b>${YN('sa_med')}<div id="w_med" hidden></div></div>
  <div class="sq">${TA('sa_obs','Observações importantes de saúde')}</div></div>
 <div class="c" id="parq"><span class="eb">Questionário de Prontidão para Atividade Física (PAR-Q)</span>
  <p>Este questionário tem o objetivo de identificar a necessidade de avaliação por um médico antes do início da atividade física. Caso você responda “SIM” a uma ou mais perguntas, converse com seu médico ANTES de aumentar seu nível atual de atividade física. Mencione este questionário e as perguntas às quais você respondeu “SIM”.</p>
  <p><b>Por favor, assinale “SIM” ou “NÃO” às seguintes perguntas:</b></p>
  ${PQ.map((q,i)=>`<div class="pq"><p><b>${i+1}.</b> ${q}</p>${YN('parq'+(i+1))}</div>`).join('')}
  <div id="pqa"></div><p class="m">Fonte: CEPE/USP — Questionário de Prontidão para Atividade Física (PAR-Q).</p></div>`);
 // "quais": reaproveita os campos que já existiam (alergias, doenças crônicas, medicamentos)
 document.getElementById('w_ale').appendChild(relab('ale','Quais alergias? (medicamentos, alimentos, materiais)'));
 document.getElementById('w_cro').appendChild(relab('cro','Quais doenças? (hipertensão, diabetes, cardiopatias…)'));
 document.getElementById('w_med').appendChild(relab('med','Quais medicamentos? (nome, dose, frequência)'));
 an.insertAdjacentHTML('afterbegin','<h3>Outras informações de saúde</h3>');
 const h3=[...an.querySelectorAll('h3')].find(h=>h.textContent=='Triagem');
 if(h3){const det=document.createElement('details');det.className='c0';det.innerHTML='<summary>Triagem complementar anterior (opcional)</summary>';
  an.querySelectorAll('label.k').forEach(l=>{if(/^q\d$/.test((l.querySelector('input')||{}).id||''))det.appendChild(l)});h3.remove();an.appendChild(det)}
 ['sa_acomp_q','sa_obs'].forEach(bind);

 const val=k=>{let v=S.v[k];if(v==null&&k=='sa_ale'&&S.v.ale)v='S';if(v==null&&k=='sa_cro'&&S.v.cro)v='S';if(v==null&&k=='sa_med'&&S.v.med)v='S';if(v==null&&k=='sa_acomp'&&S.v.sa_acomp_q)v='S';return v};
 const txt={sa_ale:'ale',sa_cro:'cro',sa_med:'med',sa_acomp:'sa_acomp_q'},wrap={sa_ale:'w_ale',sa_cro:'w_cro',sa_med:'w_med',sa_acomp:'w_acomp'};
 function paint(){
  t0.querySelectorAll('.yn').forEach(g=>{const k=g.dataset.k,v=val(k);g.querySelectorAll('input').forEach(r=>r.checked=(r.value==v))});
  Object.keys(wrap).forEach(k=>{const t=document.getElementById(txt[k]);document.getElementById(wrap[k]).hidden=!(val(k)=='S'||(t&&t.value.trim()))});
  const sim=[1,2,3,4,5,6,7].filter(i=>S.v['parq'+i]=='S'),el=document.getElementById('pqa');
  if(!sim.length){el.innerHTML=[1,2,3,4,5,6,7].every(i=>S.v['parq'+i]=='N')?'<div class="b">Todas as respostas foram “NÃO”.</div>':'';return}
  el.innerHTML=`<div class="b" id="pqal" style="border-left-color:#e0a14a"><b>⚠ Atenção:</b> uma ou mais respostas foram “SIM” (pergunta${sim.length>1?'s':''} ${sim.join(', ')}). Conforme o PAR-Q, é recomendável conversar com um médico antes de aumentar o nível atual de atividade física. Isto não é um diagnóstico nem uma proibição: a Ângela fará a avaliação individual e, se necessário, pedirá a liberação médica.</div>
   <h3>Termo de Responsabilidade para Prática de Atividade Física</h3>
   <label class="k"><input type="checkbox" id="pq_term">Estou ciente de que é recomendável conversar com um médico antes de aumentar meu nível atual de atividade física, por ter respondido “SIM” a uma ou mais perguntas do “Questionário de Prontidão para Atividade Física” (PAR-Q). Assumo plena responsabilidade por qualquer atividade física praticada sem o atendimento a essa recomendação.</label>
   <label>Nome completo<input id="pq_ass"></label><p class="m" id="pq_dt"></p>`;
  const tm=document.getElementById('pq_term'),as=document.getElementById('pq_ass');tm.checked=!!S.v.pq_term;as.value=S.v.pq_ass||'';enable(el);
  document.getElementById('pq_dt').textContent=S.v.pq_term&&S.v.pq_data?'Termo aceito em '+S.v.pq_data:''}
 t0.addEventListener('change',e=>{const r=e.target;
  if(r.type=='radio'&&/^(sa_|parq)/.test(r.name)){S.v[r.name]=r.value;sv();paint();return}
  if(r.id=='pq_term'){S.v.pq_term=r.checked;S.v.pq_data=r.checked?new Date().toLocaleString('pt-BR'):'';
   if(r.checked&&!S.v.pq_ass&&S.v.nome){S.v.pq_ass=S.v.nome;document.getElementById('pq_ass').value=S.v.nome}
   document.getElementById('pq_dt').textContent=r.checked?'Termo aceito em '+S.v.pq_data:'';sv()}});
 t0.addEventListener('input',e=>{const id=e.target.id;
  if(id=='pq_ass'){S.v.pq_ass=e.target.value;sv()}
  if(id=='ale'||id=='cro'||id=='med'||id=='sa_acomp_q')paint()});
 enable(t0);paint();window.parqPaint=paint;
}
})();
