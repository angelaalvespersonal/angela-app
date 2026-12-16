/* Ajuda para instalar o app na tela inicial (iPhone/Safari e Android/Chrome) */
(function(){
const ua=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
if(standalone)return;
const key='ts_inst';let seen=false;try{seen=localStorage.getItem(key)==='1'}catch(e){}
// Safari de verdade: tem "Safari" e não é Chrome/Firefox/Edge nem navegador interno de WhatsApp, Instagram, Facebook etc.
const safari=ios&&/Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA|Instagram|FBAN|FBAV|Line|WhatsApp|Snapchat|TikTok|LinkedIn|Twitter/.test(ua);
const st=document.createElement('style');
st.textContent='#inst{position:fixed;left:10px;right:10px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:45;background:#241410;border:1px solid #d99a8c;border-radius:16px;padding:12px 14px;color:#f3e9e2;font:14px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5)}#inst b{color:#d99a8c}#inst button,#instm button{display:inline-block!important;margin:8px 8px 0 0;padding:8px 14px;border-radius:10px;border:1px solid #d99a8c;background:transparent;color:#d99a8c;font-size:14px}#inst button.p,#instm button.p{background:#d99a8c;color:#000}'
+'#instp{position:fixed;left:10px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:44;padding:8px 13px;border-radius:999px;border:1px solid #d99a8c;background:#1a0f0c;color:#d99a8c;font:13px system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.5)}'
+'#instm{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}#instm>div{max-width:420px;width:100%;max-height:86vh;overflow:auto;background:#1a0f0c;border:1px solid #d99a8c;border-radius:18px;padding:18px 18px 14px;color:#f3e9e2;font:14.5px/1.5 system-ui,sans-serif}#instm h3{margin:0 0 6px;font-size:18px;color:#d99a8c}#instm ol{margin:8px 0 10px;padding-left:20px}#instm li{margin:6px 0}#instm small{color:#b9a79c}';
document.head.appendChild(st);
let deferred=null;
const copy=async()=>{const u=location.href.split('#')[0];try{await navigator.clipboard.writeText(u);return true}catch(e){try{const t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();return ok}catch(_){return false}}};
const modal=()=>{if(document.getElementById('instm'))return;
 const m=document.createElement('div');m.id='instm';
 const iph='<h3>Instalar no iPhone</h3>'+(safari?'':'<p><b>Você não está no Safari.</b> Abra este link no <b>Safari</b> (ícone azul de bússola). Se estiver no WhatsApp ou Instagram, toque nos três pontinhos ou no ícone da bússola e escolha <b>Abrir no Safari</b>, ou copie o link abaixo e cole no Safari.</p>')
 +'<ol><li>No Safari, toque em <b>Compartilhar</b> (o quadrado com uma seta para cima, na barra de baixo; no iPad fica no alto).</li><li>Role o menu e toque em <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b>. O ícone do app aparece na tela inicial.</li></ol>'
 +'<small>No Chrome do iPhone (iOS 16.4 ou mais novo): toque nos três pontinhos, depois em Compartilhar e em Adicionar à Tela de Início. Se a opção não aparecer, use o Safari. Atualize o iOS se o menu estiver sem essa opção.</small>';
 const and='<h3>Instalar no Android</h3><ol><li>No <b>Chrome</b>, toque nos três pontinhos (⋮).</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li><li>Confirme em <b>Instalar</b>.</li></ol>';
 m.innerHTML='<div>'+(ios?iph:and)+'<br><button class="p" id="instc">Copiar link do app</button><button id="instcl">Fechar</button><p id="instok" style="margin:6px 0 0;color:#d99a8c"></p></div>';
 document.body.appendChild(m);
 m.querySelector('#instcl').onclick=()=>m.remove();m.addEventListener('click',e=>{if(e.target===m)m.remove()});
 m.querySelector('#instc').onclick=async()=>{m.querySelector('#instok').textContent=(await copy())?'Link copiado. Cole no Safari.':'Não consegui copiar. Segure o endereço no topo do navegador e copie.'}};
const pill=()=>{if(document.getElementById('instp')||document.getElementById('inst'))return;const b=document.createElement('button');b.id='instp';b.textContent='📲 Instalar app';b.onclick=modal;document.body.appendChild(b)};
const show=html=>{if(document.getElementById('inst'))return;const p=document.getElementById('instp');if(p)p.remove();const d=document.createElement('div');d.id='inst';d.innerHTML=html+'<button id="instm2">Ver passo a passo</button><button id="instx">Agora não</button>';document.body.appendChild(d);
 d.querySelector('#instm2').onclick=modal;
 d.querySelector('#instx').onclick=()=>{try{localStorage.setItem(key,'1')}catch(e){}d.remove();pill()}};
if(ios){setTimeout(()=>{if(seen){pill();return}show(safari?'<b>Instale o app no seu iPhone:</b> toque em <b>Compartilhar</b> (o quadrado com a seta ⬆) e depois em <b>Adicionar à Tela de Início</b>.':'<b>Para instalar no iPhone</b>, abra este link no <b>Safari</b>, toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.')},2500)}
else{window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;
  const go=async()=>{try{deferred.prompt();await deferred.userChoice}catch(_){}deferred=null;['inst','instp'].forEach(i=>{const d=document.getElementById(i);if(d)d.remove()})};
  if(seen){pill();const p=document.getElementById('instp');if(p)p.onclick=go;return}
  show('<b>Instale o app</b> na tela inicial para abrir como um aplicativo.<br><button class="p" id="insty">Instalar</button>');
  document.getElementById('insty').onclick=go});
  setTimeout(()=>{if(!deferred&&/Android/.test(ua))pill()},4000)}
window.addEventListener('appinstalled',()=>{try{localStorage.setItem(key,'1')}catch(e){}['inst','instp','instm'].forEach(i=>{const d=document.getElementById(i);if(d)d.remove()})});
})();
