/* Ajuda para instalar o app na tela inicial (iPhone/Safari e Android/Chrome) */
(function(){
const ua=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
if(standalone)return;
const key='ts_inst';let seen=false;try{seen=localStorage.getItem(key)==='1'}catch(e){}
if(seen)return;
const st=document.createElement('style');
st.textContent='#inst{position:fixed;left:10px;right:10px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:45;background:#241410;border:1px solid #d99a8c;border-radius:16px;padding:12px 14px;color:#f3e9e2;font:14px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5)}#inst b{color:#d99a8c}#inst button{display:inline-block!important;margin:8px 8px 0 0;padding:8px 14px;border-radius:10px;border:1px solid #d99a8c;background:transparent;color:#d99a8c;font-size:14px}#inst button.p{background:#d99a8c;color:#000}';
document.head.appendChild(st);
let deferred=null;
const show=html=>{if(document.getElementById('inst'))return;const d=document.createElement('div');d.id='inst';d.innerHTML=html+'<button id="instx">Agora não</button>';document.body.appendChild(d);
 d.querySelector('#instx').onclick=()=>{try{localStorage.setItem(key,'1')}catch(e){}d.remove()}};
if(ios){const safari=/Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA|Instagram|FBAN|FBAV|Line|WhatsApp/.test(ua);
 setTimeout(()=>show(safari?'<b>Instale o app no seu iPhone:</b> toque em <b>Compartilhar</b> (o quadrado com a seta ⬆, na barra do Safari) e depois em <b>Adicionar à Tela de Início</b>.':'<b>Para instalar no iPhone</b>, abra este link no <b>Safari</b>, toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.'),2500)}
else{window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;show('<b>Instale o app</b> na tela inicial para abrir como um aplicativo.<br><button class="p" id="insty">Instalar</button>');
  document.getElementById('insty').onclick=async()=>{try{deferred.prompt();await deferred.userChoice}catch(_){}deferred=null;const d=document.getElementById('inst');if(d)d.remove()}})}
window.addEventListener('appinstalled',()=>{try{localStorage.setItem(key,'1')}catch(e){}const d=document.getElementById('inst');if(d)d.remove()});
})();
