/* Ângela Alves Personal Trainer — ligação com o Supabase (login, alunos e sincronização) */
(function(){
/* ===== CONFIGURAÇÃO DO BANCO (Supabase da Ângela) ===== */
const URL='https://pizjlepcwwlswnziiclw.supabase.co';
const KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpempsZXBjd3dsc3duemlpY2x3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNzA2MDgsImV4cCI6MjExMjg0NjYwOH0.9olhrHDqtovR1MWtVQ8G7uCSuWNy0kTWjmMd2uFDQ5k'; // chave pública (anon): segura no navegador, o acesso é protegido pelas regras do banco
const PERFIL=['nome','nasc','nasc_d','sexo','tel','end','urn','urp','urt','tsg','email','whats','cep','logr','num','comp','bairro','cidade','uf'];
const ANAM=['ob','med','cro','les','ale','cir','q0','q1','q2','q3','q4','q5','lgpd','ver','ass','sa_ale','sa_cro','sa_acomp','sa_acomp_q','sa_med','sa_obs','parq1','parq2','parq3','parq4','parq5','parq6','parq7','pq_term','pq_ass','pq_data'];
const pick=(o,ks)=>{const r={};ks.forEach(k=>{if(o&&o[k]!==undefined)r[k]=o[k]});return r};
const snapOf=k=>k=='perfil'?pick(S.v,PERFIL):Object.assign(pick(S.v,ANAM),S.t!==undefined?{t:S.t}:{});
const VER='v51';
const ov=document.getElementById('cl');
const css=`#cl{font-family:system-ui,sans-serif;color:#f3e9e2;overflow-y:auto;padding:20px}
#cl .bx{width:100%;max-width:360px;text-align:center;margin:auto}#cl h2{color:#d99a8c;margin:0 0 6px;font-weight:600}#cl p{margin:6px 0;color:#c9b8ad;font-size:14px}
#cl input{width:100%;box-sizing:border-box;margin:6px 0;padding:12px;border-radius:10px;border:1px solid #5a3a36;background:#140d0a;color:#fff;font-size:16px}
#cl button{width:100%;margin:6px 0;padding:12px;border-radius:10px;border:0;background:#d99a8c;color:#000;font-weight:600;font-size:16px;cursor:pointer}
#cl button.s{background:transparent;color:#d99a8c;border:1px solid #d99a8c}#cl .er{color:#ff9d8a;min-height:20px}
#cbar{position:sticky;top:0;z-index:30;display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 12px;background:#140d0a;color:#f3e9e2;font:14px system-ui,sans-serif;border-bottom:1px solid #3a2519}
#cbar select{flex:1;min-width:0;padding:8px;border-radius:8px;background:#000;color:#fff;border:1px solid #5a3a36}#cbar button{padding:8px 12px;border-radius:8px;border:1px solid #d99a8c;background:transparent;color:#d99a8c;cursor:pointer}#cbar small{color:#c9b8ad}#cbar #cnm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#tb #tbs{order:-1}#cl button{display:block!important}#cbar button{display:inline-block!important}
body.pro header,#tbs{display:none!important}#nsb{margin:6px 0 14px;padding:14px 16px;border:1px solid var(--ac);border-radius:16px;background:rgba(217,154,140,.08)}#nsb b{display:block;font-size:16px;margin-bottom:2px}#nsb .m{display:block;margin-bottom:10px}#nsb input{width:100%;margin:0}#nsr button{display:block;width:100%;text-align:left;margin-top:6px}body.nostu .tab:not(#t6)>*{opacity:.4;pointer-events:none;user-select:none}body.pro .tabs{top:calc(var(--cbh,52px) + env(safe-area-inset-top,0px) + 12px)!important}body.nostu #cfind,body.nostu #cnm,body.nostu #cst{display:none!important}body.nostu #cbar{justify-content:flex-end}body.cb header{top:calc(var(--cbh,52px) + env(safe-area-inset-top,0px))}body.cb .tabs{top:calc(140px + var(--cbh,52px) + env(safe-area-inset-top,0px))}@media(min-width:820px){body.cb .tabs{top:calc(270px + var(--cbh,52px) + env(safe-area-inset-top,0px))}}body.cb::after{top:var(--cbh,52px)}
#cl select{width:100%;box-sizing:border-box;margin:6px 0;padding:12px;border-radius:10px;border:1px solid #5a3a36;background:#140d0a;color:#fff;font-size:16px}
#cl .tb2{display:flex;gap:6px}#cl .tb2 button{width:auto;flex:1;padding:9px 4px;font-size:13px}#cl .tb2 button.on{background:#d99a8c;color:#000}
#cl .rw{display:flex;gap:6px;align-items:center}#cl .rw .o{flex:1;text-align:left}#cl .rw .t{width:auto;flex:0 0 auto;font-size:13px;padding:10px}#cl .rw span{flex:1;text-align:left}#cl .rw small{display:block;color:#c9b8ad}#cl .ok{color:#9be3b0}#cl .gr{text-align:left;margin:8px 0 0;font-size:13px;color:#c9b8ad}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const say=h=>{ov.style.display='flex';ov.innerHTML='<div class="bx">'+h+'</div>'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $c=id=>document.getElementById(id);
let recMode=false,lmsg='',sb,me,role,sid,saving=Promise.resolve(),timer,cl={logs:new Set(),ck:{},ph:{}};
const ss=(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}};
const sg=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}};

function loginUI(msg){document.body.classList.remove('ro');
 say(`<img src="logo.png" alt="Ângela Alves Personal Trainer" style="width:100%;max-width:300px;display:block;margin:0 auto 14px"><input id="le" type="email" placeholder="E-mail" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false"><input id="lp" type="password" placeholder="Senha (mínimo 6 caracteres)" autocomplete="current-password"><input id="ln" placeholder="Seu nome (só para criar conta)" autocomplete="name"><p class="er" id="lm">${esc(msg||lmsg)}</p><button id="lin">Entrar</button><button class="s" id="lup">Criar conta de aluno</button><button class="s" id="lfg" style="background:none;border:0;text-decoration:underline;font-size:14px;margin-top:6px">Esqueci minha senha</button>`);
 const m=t=>$c('lm').textContent=t,val=()=>[$c('le').value.trim(),$c('lp').value];
 $c('lp').onkeydown=e=>{if(e.key=='Enter')$c('lin').click()};
 $c('lin').onclick=async()=>{const[e,p]=val();if(!e||!p)return m('Informe e-mail e senha.');m('Entrando…');
  const{error}=await sb.auth.signInWithPassword({email:e.toLowerCase(),password:p});
  if(error){const t=String(error.message||'').toLowerCase();
   if(/invalid login|invalid_credentials/.test(t))return m('E-mail ou senha incorretos. Confira se não há espaço no fim da senha. Se precisar, toque em "Esqueci minha senha".');
   if(/not confirmed/.test(t))return m('Falta confirmar o e-mail. Abra o link que enviamos para você e depois toque em Entrar.');
   if(/fetch|network|failed|timeout/.test(t))return m('Sem conexão com o servidor. Verifique a internet e tente de novo.');
   if(/rate|too many|limit/.test(t))return m('Muitas tentativas seguidas. Espere alguns minutos e tente de novo.');
   return m('Não foi possível entrar: '+(error.message||'erro desconhecido'))}
  start()};
 $c('lup').onclick=async()=>{const[e,p]=val(),n=$c('ln').value.trim();if(!e||p.length<6||!n)return m('Preencha nome, e-mail e uma senha de 6+ caracteres.');m('Criando…');
  const{data,error}=await sb.auth.signUp({email:e,password:p,options:{data:{nome:n}}});if(error)return m('Não foi possível criar: '+error.message);
  if(!data.session)return m('Conta criada. Confirme o e-mail que enviamos e depois toque em Entrar.');start()};
 $c('lfg').onclick=async()=>{const e=$c('le').value.trim();if(!e||e.indexOf('@')<1)return m('Digite seu e-mail acima e toque em "Esqueci minha senha".');m('Enviando…');
  const{error}=await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});
  if(error&&/rate|seconds|limit/i.test(error.message||''))return m('Muitos pedidos seguidos. Espere alguns minutos e tente de novo.');
  m('Se este e-mail tiver conta, enviamos um link para criar uma nova senha. Confira também a caixa de spam.')}}

function newPwUI(){
 say(`<img src="logo.png" alt="Ângela Alves Personal Trainer" style="width:100%;max-width:300px;display:block;margin:0 auto 14px"><h3 style="margin:0 0 8px;text-align:center">Criar nova senha</h3><input id="n1" type="password" placeholder="Nova senha (mínimo 6 caracteres)" autocomplete="new-password"><input id="n2" type="password" placeholder="Repita a nova senha" autocomplete="new-password"><p class="er" id="nm"></p><button id="nsv">Salvar nova senha</button>`);
 const m=t=>$c('nm').textContent=t;
 $c('n2').onkeydown=e=>{if(e.key=='Enter')$c('nsv').click()};
 $c('nsv').onclick=async()=>{const a=$c('n1').value,b=$c('n2').value;if(a.length<6)return m('A senha precisa ter pelo menos 6 caracteres.');if(a!==b)return m('As duas senhas não são iguais.');m('Salvando…');
  const{error}=await sb.auth.updateUser({password:a});if(error)return m('Não foi possível salvar: '+error.message);
  try{history.replaceState(null,'',location.pathname)}catch(e){}recMode=false;m('');say('<p style="text-align:center">Senha alterada com sucesso. <span style="color:#d99a8c">♥︎</span></p>');setTimeout(start,900)}}

const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
async function pickUI(inApp,only){ // área Alunos: ativos / inativos / aguardando acesso, busca e novo aluno
 const[a,b]=await Promise.all([sb.from('profiles').select('id,nome,ativo').eq('role','student').order('nome'),sb.from('prereg').select('email,nome,created_at').is('claimed_at',null).order('nome')]);
 if(a.error){say('<p class="er">Erro ao listar alunos.</p><button id="lo">Sair</button>');$c('lo').onclick=logout;return}
 const stu=a.data||[],pend=b.error?[]:(b.data||[]);let tab='a',opening=false;
 const nAt=()=>stu.filter(x=>x.ativo!==false).length,nIn=()=>stu.filter(x=>x.ativo===false).length;
 say(`<div class="lg" style="margin:0 auto 12px"><img src="logo-ts.png" alt="" style="height:64px;width:auto"><b>Ângela Alves</b><i>Personal Trainer</i></div><h2>${inApp?'Buscar aluno':'Olá, '+esc(/\s/.test(String(me.nome||'').trim())?String(me.nome).trim().split(/\s+/)[0]:'Ângela')+' <span style="color:#d99a8c">♥︎</span>'}</h2>${inApp?'':'<p>Digite o nome do aluno para abrir o perfil.</p>'}<input id="qs" type="search" placeholder="Buscar aluno pelo nome…" autocomplete="off" enterkeyhint="search"><div id="ql"></div><p class="m" id="qn"></p><div class="tb2" id="qt"></div><button class="s" id="qnew">＋ Novo aluno</button>${inApp?'<button class="s" id="qx">Voltar ao painel</button>':''}<button class="s" id="lo">Sair da conta</button><p class="m" style="font-size:11px;margin-top:14px">Versão ${VER}</p>`);
 const draw=()=>{const q=norm($c('qs').value).trim();
  $c('qt').innerHTML=only?'':[['a','Ativos',nAt()],['i','Inativos',nIn()]].map(t=>`<button class="s${tab==t[0]?' on':''}" data-t="${t[0]}">${t[1]} (${t[2]})</button>`).join('');
  let h='';
  if(q||only){
   if(tab=='p')h+=pend.filter(x=>norm(x.nome).includes(q)||norm(x.email).includes(q)).map(x=>`<div class="rw"><span>${esc(x.nome)}<small>${esc(x.email)} · aguardando criar a conta</small></span><button class="s t" data-rm="${esc(x.email)}">Remover</button></div>`).join('');
   else h+=stu.filter(x=>(tab=='i')==(x.ativo===false)&&norm(x.nome).includes(q)).map(x=>`<div class="rw"><button class="s o" data-id="${x.id}">${inApp&&x.id==sid?'✓ ':''}${esc(x.nome||'Sem nome')}</button><button class="s t" data-tg="${x.id}">${x.ativo===false?'Reativar':'Inativar'}</button></div>`).join('')}
  $c('ql').innerHTML=h;
  const tot=tab=='p'?pend.length:tab=='i'?nIn():nAt(),found=$c('ql').querySelectorAll('.rw').length;
  $c('qn').textContent=!q?(tot?'Digite o nome do aluno para buscar. Os nomes só aparecem na pesquisa.':(tab=='a'&&!stu.length&&!pend.length?'Nenhum aluno cadastrado ainda. Use “Novo aluno” ou peça para criarem a conta pelo link do app.':'Nenhum aluno nesta lista.')):(found?'':'Nenhum aluno encontrado.');
  $c('qt').querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{tab=x.dataset.t;draw()});
  ov.querySelectorAll('[data-id]').forEach(x=>x.onclick=async()=>{if(opening)return;opening=true;const al=stu.find(y=>y.id==x.dataset.id);
   say('<div class="lg" style="margin:0 auto 12px"><img src="logo-ts.png" alt="" style="height:64px;width:auto"><b>Ângela Alves</b><i>Personal Trainer</i></div><h2>Abrindo '+esc((al&&al.nome)||'aluno')+'…</h2><p>Carregando os dados.</p>');
   try{await flush()}catch(e){}ss('cloud_sid',x.dataset.id);ss('cloud_loaded',null);location.reload()});
  ov.querySelectorAll('[data-tg]').forEach(x=>x.onclick=async()=>{const al=stu.find(y=>y.id==x.dataset.tg);if(!al)return;const novo=al.ativo===false;
   if(!novo&&!confirm('Inativar '+(al.nome||'este aluno')+'? Nenhum dado é apagado. O acesso dele fica pausado até você reativar.'))return;
   const{error}=await sb.from('profiles').update({ativo:novo}).eq('id',al.id);
   if(error){$c('qn').textContent='Não foi possível alterar a situação do aluno.';return}al.ativo=novo;draw()});
  ov.querySelectorAll('[data-rm]').forEach(x=>x.onclick=async()=>{if(!confirm('Remover este pré-cadastro? O aluno ainda poderá criar a conta, mas sem os dados preenchidos.'))return;
   const{error}=await sb.from('prereg').delete().eq('email',x.dataset.rm);if(error){$c('qn').textContent='Não foi possível remover.';return}
   const k=pend.findIndex(y=>y.email==x.dataset.rm);if(k>=0)pend.splice(k,1);draw()})};
 $c('qs').oninput=draw;$c('qs').onkeydown=e=>{if(e.key=='Enter'){const f=ov.querySelectorAll('#ql [data-id]');if(f.length==1)f[0].click();else $c('qs').blur()}};draw();$c('lo').onclick=logout;$c('qnew').onclick=()=>newStudentUI(inApp);
 if(inApp)$c('qx').onclick=()=>{ov.style.display='none';ov.innerHTML=''};else $c('qs').focus()}
const parseBR=t=>{const m=String(t||'').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!m)return null;const d=new Date(m[3]+'-'+m[2]+'-'+m[1]+'T12:00');
 if(isNaN(d)||d.getDate()!=+m[1]||d>new Date()||+m[3]<1900)return null;return m[3]+'-'+m[2]+'-'+m[1]};
function newStudentUI(inApp){ // pré-cadastro: quando o aluno criar a conta com o mesmo e-mail, os dados se ligam sozinhos
 const I=(id,ph,x='')=>`<input id="${id}" placeholder="${ph}" ${x}>`;
 say(`<div class="lg" style="margin:0 auto 12px"><img src="logo-ts.png" alt="" style="height:56px;width:auto"><b>Ângela Alves</b><i>Personal Trainer</i></div><h2>＋ Novo aluno</h2>
  ${I('nn','Nome completo *','autocomplete="off"')}${I('ne','E-mail *','type="email" autocomplete="off"')}${I('nb','Data de nascimento (dd/mm/aaaa)','inputmode="numeric" maxlength="10"')}
  <select id="nx"><option value="">Sexo</option><option value="M">Masculino</option><option value="F">Feminino</option></select>
  ${I('nt','Telefone','type="tel"')}${I('nw','WhatsApp','type="tel"')}
  ${I('nc','CEP','inputmode="numeric" maxlength="9"')}<p class="gr" id="ncm"></p>${I('nl','Logradouro')}${I('nu','Número')}${I('no','Complemento')}${I('nh','Bairro')}${I('ni','Cidade')}
  <select id="nf">${window.ufOptions?window.ufOptions():'<option value="">UF</option>'}</select>
  <p class="er" id="nm"></p><button id="ns">Salvar pré-cadastro</button><button class="s" id="nv">Voltar</button>`);
 const mk=v=>window.cepMask?window.cepMask(v):v;let seq=0;
 $c('nb').oninput=()=>{let v=$c('nb').value.replace(/\D/g,'').slice(0,8);if(v.length>4)v=v.slice(0,2)+'/'+v.slice(2,4)+'/'+v.slice(4);else if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);$c('nb').value=v};
 $c('nc').oninput=async()=>{$c('nc').value=mk($c('nc').value);const n=++seq,m=$c('ncm');if($c('nc').value.replace(/\D/g,'').length<8){m.textContent='';return}
  if(!window.cepLookup){return}m.textContent='Buscando endereço…';
  try{const r=await window.cepLookup($c('nc').value);if(n!=seq)return;if(r&&r.erro){m.textContent='CEP não encontrado. Preencha manualmente.';return}
   $c('nl').value=r.logr;$c('nh').value=r.bairro;$c('ni').value=r.cidade;$c('nf').value=r.uf;m.textContent='Endereço preenchido. Confira e complete número e complemento.'}
  catch(e){if(n==seq)m.textContent='Não foi possível buscar o CEP agora. Preencha manualmente.'}};
 $c('nv').onclick=()=>pickUI(inApp);
 $c('ns').onclick=async()=>{const m=$c('nm'),g=id=>$c(id).value.trim(),nome=g('nn'),email=g('ne').toLowerCase();
  if(!nome)return m.textContent='Informe o nome do aluno.';
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return m.textContent='Informe um e-mail válido.';
  let nasc='';if(g('nb')){nasc=parseBR(g('nb'));if(!nasc)return m.textContent='Data de nascimento inválida. Use dd/mm/aaaa.'}
  const raw={nasc,nasc_d:nasc?g('nb'):'',sexo:$c('nx').value,tel:g('nt'),whats:g('nw'),cep:g('nc'),logr:g('nl'),num:g('nu'),comp:g('no'),bairro:g('nh'),cidade:g('ni'),uf:$c('nf').value},data={};
  Object.keys(raw).forEach(k=>{if(raw[k])data[k]=raw[k]});
  m.textContent='Salvando…';const{error}=await sb.from('prereg').insert({email,nome,data});
  if(error)return m.textContent=error.code=='23505'?'Já existe um pré-cadastro com este e-mail.':'Não foi possível salvar: '+error.message;
  say(`<h2>✔ Pré-cadastro salvo</h2><p class="ok">${esc(nome)}</p><p>Peça para o aluno abrir o link do app, tocar em <b>Criar conta de aluno</b> e usar exatamente este e-mail:<br><b>${esc(email)}</b></p><p>Os dados que você preencheu já vão aparecer no cadastro dele. Se ele já tiver criado a conta antes, os dados não se ligam sozinhos.</p><button id="n2">Cadastrar outro</button><button class="s" id="nv2">Voltar à lista</button>`);
  $c('n2').onclick=()=>newStudentUI(inApp);$c('nv2').onclick=()=>pickUI(inApp)}}
window.cloudUpload=async blob=>{if(role!='professional')throw new Error('sem permissão');const path=(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2))+'.jpg';
 const{error}=await sb.storage.from('exercicios').upload(path,blob,{contentType:'image/jpeg',cacheControl:'31536000'});if(error)throw error;return sb.storage.from('exercicios').getPublicUrl(path).data.publicUrl};
window.cloudSetAtivo=async v=>{if(role!='professional'||!sid||sid==me.id)return;const{error}=await sb.from('profiles').update({ativo:v}).eq('id',sid);if(error)throw error;window.cloudCtx.ativo=v};
window.cloudFind=()=>{if(role!='professional')return;const q=document.getElementById('hxq');if(q&&document.body.classList.contains('nostu')&&q.offsetParent){window.scrollTo(0,0);q.focus();return}pickUI(true)};
window.cloudReload=()=>loadStats();window.cloudHome=async()=>{try{await flush()}catch(e){}try{localStorage.removeItem('ts');localStorage.removeItem('ts_ph')}catch(e){}ss('cloud_sid',null);ss('cloud_loaded',null);location.reload()};window.cloudManage=()=>{if(window.cloudFind)window.cloudFind()};window.cloudSetActive=async(id,ativo)=>{if(role!='professional')return false;const{error}=await sb.from('profiles').update({ativo:!!ativo}).eq('id',id);if(error)return false;const al=(window.cloudStudents||[]).find(x=>x.id==id);if(al)al.ativo=!!ativo;if(window.cloudStats){window.cloudStats.ativos=(window.cloudStudents||[]).filter(x=>x.ativo).length}window.dispatchEvent(new Event('hstats'));return true};

async function loadFull(){ // 1ª fase: baixa tudo do aluno e grava onde o app já lê (então recarrega)
 const[r,e,pf]=await Promise.all([sb.from('records').select('data').eq('student_id',sid).maybeSingle(),sb.from('entries').select('id,kind,data,created_at').eq('student_id',sid).order('created_at'),sb.from('profiles').select('nome').eq('id',sid).maybeSingle()]);
 if(r.error||e.error)throw new Error((r.error||e.error).message);
 const S0=Object.assign({},r.data&&r.data.data||{}),ck={},lg=[],ph=[],ses=[],ps=[],tz=[],cd=[];S0.v=Object.assign({},S0.v||{});
 for(const x of e.data){if(x.kind=='checkin')ck[x.data.d]=x.data.l;else if(x.kind=='log')lg.push(Object.assign({},x.data,{_k:x.id}));else if(x.kind=='photo')ph.push(x.data);else if(x.kind=='sessao')ses.push(Object.assign({},x.data,{_k:x.id}));else if(x.kind=='pse')ps.push(Object.assign({},x.data,{_k:x.id}));else if(x.kind=='treino')tz.push(Object.assign({},x.data,{_k:x.id}));else if(x.kind=='cardio')cd.push(Object.assign({},x.data,{_k:x.id}));
  else if(x.kind=='perfil'||x.kind=='anamnese'){const{t,...kv}=x.data;Object.assign(S0.v,kv);if(t!==undefined)S0.t=t}}
 if(!S0.v.nome&&pf&&pf.data&&pf.data.nome&&!(role=='professional'&&sid==me.id))S0.v.nome=pf.data.nome;
 S0.ck=ck;S0.lg=lg;S0.ses=ses;S0.ps=ps;S0.tz=tz;S0.cd=cd;
 localStorage.setItem('ts',JSON.stringify(S0));localStorage.setItem('ts_ph',JSON.stringify(ph))}

async function loadMaps(){ // 2ª fase: só os identificadores, para saber o que já existe na nuvem
 const{data,error}=await sb.from('entries').select('id,kind,created_at,d:data->>d,l:data->>l,pid:data->>id').eq('student_id',sid).order('created_at');
 if(error)throw new Error(error.message);cl={logs:new Set(),ses:new Set(),cd:new Set(),ck:{},ph:{},pa:{perfil:[],anamnese:[]},js:{perfil:JSON.stringify(snapOf('perfil')),anamnese:JSON.stringify(snapOf('anamnese'))}};
 for(const x of data){if(x.kind=='log')cl.logs.add(x.id);else if(x.kind=='sessao')cl.ses.add(x.id);else if(x.kind=='cardio')cl.cd.add(x.id);else if(x.kind=='checkin')cl.ck[x.d]={id:x.id,l:x.l};else if(x.kind=='photo')cl.ph[x.pid]=x.id;else if(x.kind=='perfil'||x.kind=='anamnese')cl.pa[x.kind].push(x.id)}}

async function loadBdays(){ // aniversariantes: só para a profissional
 try{const{data,error}=await sb.from('entries').select('student_id,created_at,nasc:data->>nasc,nome:data->>nome').eq('kind','perfil').order('created_at');if(error)return;
  const m={};data.forEach(x=>{if(x.student_id!=me.id)m[x.student_id]=x});const h=new Date();h.setHours(0,0,0,0);const out=[];
  Object.values(m).forEach(x=>{if(!x.nasc)return;const[y,mo,d]=x.nasc.split('-').map(Number);if(!y||!mo||!d)return;let n=new Date(h.getFullYear(),mo-1,d);if(n<h)n=new Date(h.getFullYear()+1,mo-1,d);
   const dias=Math.round((n-h)/864e5);if(dias<=14)out.push({nome:x.nome||'Aluno',dia:d,mes:mo,dias,idade:n.getFullYear()-y})});
  out.sort((a,b)=>a.dias-b.dias);window.cloudBdays=out;window.dispatchEvent(new Event('bdays'))}catch(e){}}

async function loadAlerts(){ // alerta de relação cintura-quadril (OMS): só para a profissional
 try{const[r,pf,pr]=await Promise.all([sb.from('records').select('student_id,h:data->h,sx:data->v->>sexo,nasc:data->v->>nasc'),sb.from('entries').select('student_id,created_at,sexo:data->>sexo,nasc:data->>nasc').eq('kind','perfil').order('created_at'),sb.from('profiles').select('id,nome,ativo').eq('role','student')]);
  if(r.error||pr.error)return;const P={};(pf.data||[]).forEach(x=>{P[x.student_id]=x});const out=[];
  (r.data||[]).forEach(x=>{const al=(pr.data||[]).find(y=>y.id==x.student_id);if(!al||al.ativo===false)return;const H=Array.isArray(x.h)?x.h:[];if(!H.length)return;
   const z=H.slice().sort((a,b)=>a.d<b.d?-1:1).pop(),p=z.p;if(!p||!(p[3]>0)||!(p[5]>0))return;
   const pe=P[x.student_id]||{},sx=z.sx||pe.sexo||x.sx,nasc=pe.nasc||x.nasc;let ida=z.ida;
   if(ida==null&&nasc){const b=new Date(nasc+'T12:00'),t=new Date(z.d+'T12:00');ida=t.getFullYear()-b.getFullYear()-((t.getMonth()<b.getMonth()||(t.getMonth()==b.getMonth()&&t.getDate()<b.getDate()))?1:0)}
   const lim=sx=='M'?.90:sx=='F'?.85:null,rc=p[3]/p[5];if(lim==null||(ida!=null&&ida<18))return;
   if(Math.round(rc*100)/100>=lim)out.push({id:x.student_id,nome:al.nome||'Aluno',rcq:rc,lim,d:z.d})});
  out.sort((a,b)=>b.rcq-a.rcq);window.cloudAlerts=out;window.dispatchEvent(new Event('alerts'))}catch(e){}}
async function loadStats(){ // números gerais da página inicial (sem nomes)
 try{const[a,b]=await Promise.all([sb.from('profiles').select('id,nome,ativo').eq('role','student').order('nome'),sb.from('prereg').select('email').is('claimed_at',null)]);if(a.error)return;
  window.cloudStudents=(a.data||[]).map(x=>({id:x.id,nome:x.nome||'Sem nome',ativo:x.ativo!==false}));window.cloudStats={ativos:(a.data||[]).filter(x=>x.ativo!==false).length,pend:b.error?0:(b.data||[]).length};window.dispatchEvent(new Event('hstats'))}catch(e){}}
window.cloudNew=()=>{if(role=='professional')newStudentUI(true)};
window.cloudOpen=async id=>{try{await flush()}catch(e){}ss('cloud_sid',id);ss('cloud_loaded',null);location.reload()};

async function sync(){
 if(!sid||window.cloudPreview)return;
 const T=sb.from('entries');
 if(role=='professional'){const{ck,lg,ses:_s,ps:_p,tz:_z,cd:_cd,t:_t,...rest}=S;const rv=Object.assign({},rest.v);PERFIL.concat(ANAM).forEach(k=>delete rv[k]);rest.v=rv;const{error}=await sb.from('records').upsert({student_id:sid,data:rest,updated_at:new Date().toISOString()});if(error)throw error}
 // registros de execução
 const keep=new Set(S.lg.filter(x=>x._k).map(x=>x._k)),gone=[...cl.logs].filter(i=>!keep.has(i));
 if(gone.length){const{error}=await T.delete().in('id',gone);if(error)throw error;gone.forEach(i=>cl.logs.delete(i))}
 const nw=S.lg.filter(x=>!x._k);
 if(nw.length){const{data,error}=await T.insert(nw.map(x=>({student_id:sid,kind:'log',data:x}))).select('id');if(error)throw error;data.forEach((d,i)=>{nw[i]._k=d.id;cl.logs.add(d.id)});localStorage.setItem('ts',JSON.stringify(S))}
 // aferições (sessão)
 const ks=new Set((S.ses||[]).filter(x=>x._k).map(x=>x._k)),sg2=[...cl.ses].filter(i=>!ks.has(i));
 if(sg2.length){const{error}=await T.delete().in('id',sg2);if(error)throw error;sg2.forEach(i=>cl.ses.delete(i))}
 const kc=new Set((S.cd||[]).filter(x=>x._k).map(x=>x._k)),gc=[...cl.cd].filter(i=>!kc.has(i));
 if(gc.length){const{error}=await T.delete().in('id',gc);if(error)throw error;gc.forEach(i=>cl.cd.delete(i))}
 const cn=(S.cd||[]).filter(x=>!x._k);
 if(cn.length){const{data,error}=await T.insert(cn.map(x=>({student_id:sid,kind:'cardio',data:x}))).select('id');if(error)throw error;data.forEach((d,i)=>{cn[i]._k=d.id;cl.cd.add(d.id)});localStorage.setItem('ts',JSON.stringify(S))}
 const sn=(S.ses||[]).filter(x=>!x._k);
 if(sn.length){const{data,error}=await T.insert(sn.map(x=>({student_id:sid,kind:'sessao',data:x}))).select('id');if(error)throw error;data.forEach((d,i)=>{sn[i]._k=d.id;cl.ses.add(d.id)});localStorage.setItem('ts',JSON.stringify(S))}
 // PSE e treinos realizados (só se acrescentam; cada item recebe o id da nuvem ao gravar)
 for(const[nm,kd]of[['ps','pse'],['tz','treino']]){const nv=(S[nm]||[]).filter(x=>!x._k);
  if(nv.length){const{data,error}=await T.insert(nv.map(x=>({student_id:sid,kind:kd,data:x}))).select('id');if(error)throw error;data.forEach((d,i)=>{nv[i]._k=d.id});localStorage.setItem('ts',JSON.stringify(S))}}
 // dias de treino marcados
 const dels=Object.keys(cl.ck).filter(d=>S.ck[d]!==cl.ck[d].l);
 if(dels.length){const{error}=await T.delete().in('id',dels.map(d=>cl.ck[d].id));if(error)throw error;dels.forEach(d=>delete cl.ck[d])}
 const ad=Object.keys(S.ck).filter(d=>!cl.ck[d]);
 if(ad.length){const{data,error}=await T.insert(ad.map(d=>({student_id:sid,kind:'checkin',data:{d,l:S.ck[d]}}))).select('id');if(error)throw error;data.forEach((x,i)=>cl.ck[ad[i]]={id:x.id,l:S.ck[ad[i]]})}
 // fotos
 const pids=new Set(PH.map(p=>p.id)),pg=Object.keys(cl.ph).filter(i=>!pids.has(i));
 if(pg.length){const{error}=await T.delete().in('id',pg.map(i=>cl.ph[i]));if(error)throw error;pg.forEach(i=>delete cl.ph[i])}
 const pn=PH.filter(p=>!cl.ph[p.id]);
 for(const p of pn){const{data,error}=await T.insert({student_id:sid,kind:'photo',data:p}).select('id');if(error)throw error;cl.ph[p.id]=data[0].id}
 // dados pessoais e anamnese (um registro atual por aluno; o antigo só é apagado depois de gravar o novo)
 for(const kind of['perfil','anamnese']){const d=snapOf(kind),js=JSON.stringify(d);if(js===cl.js[kind]||js==='{}')continue;
  const{data,error}=await T.insert({student_id:sid,kind,data:d}).select('id');if(error)throw error;
  const old=cl.pa[kind]||[];if(old.length){const r2=await T.delete().in('id',old);if(r2.error)throw r2.error}
  cl.pa[kind]=[data[0].id];cl.js[kind]=js}}

const note=t=>{const n=$c('cst');if(n)n.textContent=t};
let dirtyN=0;const setPend=v=>{try{v?localStorage.setItem('ts_pend','1'):localStorage.removeItem('ts_pend')}catch(e){}};
function queue(){saving=saving.then(async()=>{const n=dirtyN;note('Salvando…');try{await sync();if(dirtyN==n)setPend(false);note('Salvo ✓')}catch(e){console.error(e);note('Erro ao salvar: sem conexão ou sem permissão')}})}
window.cloudSave=window.cloudPhotos=()=>{dirtyN++;setPend(true);clearTimeout(timer);note('Salvando…');timer=setTimeout(queue,700)};
async function flush(){clearTimeout(timer);queue();await saving}
async function logout(){try{await flush()}catch(e){}await sb.auth.signOut();try{localStorage.removeItem('ts');localStorage.removeItem('ts_ph')}catch(e){}ss('cloud_sid',null);ss('cloud_loaded',null);location.reload()}

async function bar(){
 const b=document.createElement('div');b.id='cbar';
 if(role=='professional'){let nm='Aluno';if(sid){const{data}=await sb.from('profiles').select('nome').eq('id',sid).maybeSingle();nm=(data&&data.nome)||S.v.nome||'Aluno';window.cloudStudentName=nm;if(window.homeHead)window.homeHead()}else nm='';
  document.body.classList.add('pro');b.innerHTML=window.cloudPreview?`<button id="cback">← Voltar ao modo profissional</button><span id="cnm">Vendo como ${esc(nm)}</span><small id="cst">nada é salvo</small>`:`<button id="cfind">← Início</button><span id="cnm">${esc(nm)}</span>${sid?'<button id="cview">Ver como aluno</button>':''}<small id="cst"></small><button id="cout">Sair</button>`;
}
 else b.innerHTML=`<span>Olá, ${esc(me.nome||'aluno')}</span><small id="cst"></small><button id="cout">Sair</button>`;
 document.body.insertBefore(b,document.body.firstChild);document.body.classList.add('cb');document.documentElement.style.setProperty('--cbh',(b.offsetHeight||52)+'px');
 if($c('cout'))$c('cout').onclick=logout;
 if($c('cback'))$c('cback').onclick=async()=>{ss('cloud_view',null);location.reload()};
 if($c('cview'))$c('cview').onclick=async()=>{try{await flush()}catch(e){}ss('cloud_view','1');location.reload()};
 if(role=='professional'&&$c('cfind')){$c('cfind').onclick=window.cloudHome;
  // abas laterais abrem sem aluno: faixa de busca no topo e conteúdo apenas para visualização
  (()=>{const main=document.querySelector('main');if(!main)return;const nb=document.createElement('div');nb.id='nsb';nb.hidden=true;
   nb.innerHTML='<b>Nenhum aluno aberto</b><span class="m">Busque um aluno para ver e editar esta aba.</span><input id="nsq" type="search" placeholder="Buscar aluno pelo nome…" autocomplete="off"><div id="nsr"></div>';main.insertBefore(nb,main.firstChild);
   const upd=()=>{const h=document.getElementById('t6');nb.hidden=!(window.cloudNoStudent&&h&&h.hidden)};
   document.getElementById('tb').addEventListener('click',()=>setTimeout(upd,0));upd();
   const res=()=>{const q=norm(document.getElementById('nsq').value).trim(),box=document.getElementById('nsr');if(!q){box.innerHTML='';return}
    if(!window.cloudStudents&&window.cloudReload)window.cloudReload();
    const L=(window.cloudStudents||[]).filter(x=>norm(x.nome).includes(q)).sort((x,y)=>(y.ativo-x.ativo)).slice(0,8);
    box.innerHTML=L.length?L.map(x=>'<button type="button" class="s" data-open="'+x.id+'"><span></span>'+(x.ativo?'':' <em>inativo</em>')+'</button>').join(''):'<p class="m">'+(window.cloudStudents?'Nenhum aluno encontrado.':'Carregando alunos…')+'</p>';
    box.querySelectorAll('[data-open]').forEach((bt,i)=>bt.querySelector('span').textContent=L[i].nome)};
   document.getElementById('nsq').addEventListener('input',res);window.addEventListener('hstats',()=>{if(document.getElementById('nsq').value.trim())res()});
   nb.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o&&window.cloudOpen){o.disabled=true;window.cloudOpen(o.dataset.open)}});
   document.getElementById('nsq').addEventListener('keydown',e=>{if(e.key=='Enter'){const f=document.querySelector('#nsr [data-open]');if(f)f.click()}})})()}}

async function start(){
 try{
  const{data:{session}}=await sb.auth.getSession();if(!session)return loginUI();
  const{data:p,error}=await sb.from('profiles').select('id,nome,role,ativo').eq('id',session.user.id).maybeSingle();
  if(error||!p)throw new Error(error?error.message:'perfil não encontrado');
  me=p;role=p.role;
  if(role=='student'&&p.ativo===false){say('<div class="lg" style="margin:0 auto 12px"><img src="logo-ts.png" alt="" style="height:64px;width:auto"><b>Ângela Alves</b><i>Personal Trainer</i></div><h2>Acesso pausado</h2><p>Seu acesso está pausado no momento. Fale com a Ângela para reativar. Seus dados continuam guardados.</p><button id="lo">Sair</button>');$c('lo').onclick=logout;return}
  if(role=='professional'){try{const la=+localStorage.getItem('ts_last')||0;if(Date.now()-la>600000){ss('cloud_sid',null);ss('cloud_loaded',null);ss('cloud_view',null)}localStorage.setItem('ts_last',String(Date.now()));setInterval(()=>{try{localStorage.setItem('ts_last',String(Date.now()))}catch(e){}},60000)}catch(e){}sid=sg('cloud_sid');if(sid==me.id){ss('cloud_sid',null);ss('cloud_loaded',null);sid=null}if(!sid){window.cloudNoStudent=true;document.body.classList.add('nostu')}}else sid=p.id;
  let stale=false;if(role=='student'){try{stale=localStorage.getItem('ts_pend')!='1'&&Date.now()-(+sg('cloud_fresh')||0)>20000}catch(e){}}
  if(!window.cloudNoStudent&&(sg('cloud_loaded')!=sid||stale)){say('<p>Carregando seus dados…</p>');await loadFull();ss('cloud_loaded',sid);ss('cloud_fresh',String(Date.now()));location.reload();return}
  if(role=='student'){let hid=0;const busy=()=>{try{if(localStorage.getItem('ts_draft'))return true;const w=JSON.parse(localStorage.getItem('ts_wt')||'null');return !!(w&&w.run&&Date.now()-(+w.start||0)<14400000)}catch(e){return false}};document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now()}else if(hid&&Date.now()-hid>120000&&localStorage.getItem('ts_pend')!='1'&&!busy()){hid=0;location.reload()}})}
  if(!window.cloudNoStudent)await loadMaps();window.cloudMe=me;
  let at=true;if(role=='professional'&&sid&&sid!=me.id){const{data:ap}=await sb.from('profiles').select('ativo').eq('id',sid).maybeSingle();at=!(ap&&ap.ativo===false)}
  window.cloudCtx={role,sid,meId:me.id,ativo:at};window.dispatchEvent(new Event('cloudctx'));
  if(role=='professional'&&sid&&sid!=me.id&&sg('cloud_view')=='1'){window.cloudPreview=true;RO=true;applyMode();let pn=S.v.nome||'Aluno';try{const{data:pp}=await sb.from('profiles').select('nome').eq('id',sid).maybeSingle();if(pp&&pp.nome)pn=pp.nome}catch(e){}window.cloudStudentName=pn;if(window.alunoUI)window.alunoUI({id:sid,nome:pn})}else{if(role=='professional')ss('cloud_view',null);if(role=='professional'){RO=false;applyMode();if(window.home)window.home()}else{RO=true;applyMode();if(window.alunoUI)window.alunoUI(me)}}
  if(role=='professional'&&!window.cloudPreview&&window.moveSessao)window.moveSessao();
  await bar();ov.style.display='none';ov.innerHTML='';if(role=='professional'){loadBdays();loadAlerts();loadStats()}
 }catch(e){console.error(e);say(`<p class="er">Erro ao conectar: ${esc(e.message)}</p><button id="rt">Tentar de novo</button><button class="s" id="lo2">Sair</button>`);$c('rt').onclick=()=>location.reload();$c('lo2').onclick=logout}}

try{sb=supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true}});recMode=/type=recovery/.test(location.hash);if(/error_code=otp_expired|error=access_denied/.test(location.hash)){lmsg='O link expirou ou já foi usado. Digite seu e-mail e toque em "Esqueci minha senha" para receber outro.';try{history.replaceState(null,'',location.pathname)}catch(e){}}if(sb.auth.onAuthStateChange)sb.auth.onAuthStateChange(ev=>{if(ev=='PASSWORD_RECOVERY'){recMode=true;newPwUI()}});if(!recMode)start();else setTimeout(()=>{if(recMode&&!$c('n1'))sb.auth.getSession().then(({data:{session}})=>{if(session)newPwUI();else{recMode=false;start()}})},3000)}
catch(e){say('<p class="er">Sem conexão. Verifique a internet e tente de novo.</p><button onclick="location.reload()">Tentar de novo</button>')}
})();
