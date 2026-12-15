/* Relatório individual em PDF (gerado no próprio aparelho; a biblioteca jsPDF é carregada só quando o botão é usado) */
(function(){
const JSPDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const COP=[201,135,120],INK=[30,24,22],MUT=[110,100,95],LIN=[210,200,195];
const nf=(v,d=1)=>typeof v=='number'&&isFinite(v)?v.toFixed(d).replace('.',','):'—';
const fd=d=>d?d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(0,4):'—';
const sg=(v,d=1)=>(v>0?'+':'')+nf(v,d);

function build(jsPDF,D){
 const H=(D.h||[]).slice().sort((a,b)=>a.d<b.d?-1:1),V=D.v||{},doc=new jsPDF({unit:'mm',format:'a4'});
 const W=210,M=16,CW=W-2*M;let y=0;
 const mgOf=h=>typeof h.mg=='number'?h.mg:(typeof h.g=='number'&&typeof h.m=='number'?h.m*h.g/100:null);
 const mlOf=h=>typeof h.mlg=='number'?h.mlg:(typeof h.m=='number'&&mgOf(h)!=null?h.m-mgOf(h):null);
 const txt=(s,x,yy,o={})=>{doc.setFont('helvetica',o.b?'bold':'normal');doc.setFontSize(o.s||10);doc.setTextColor(...(o.c||INK));doc.text(String(s),x,yy,o.a?{align:o.a}:undefined)};
 const need=h=>{if(y+h>278){doc.addPage();y=18}};
 const sec=t=>{need(14);y+=4;txt(t,M,y,{b:1,s:12,c:COP});y+=2;doc.setDrawColor(...COP);doc.setLineWidth(.5);doc.line(M,y,W-M,y);y+=6};
 const para=(t,o={})=>{doc.setFont('helvetica',o.b?'bold':'normal');doc.setFontSize(o.s||9.5);const L=doc.splitTextToSize(t,CW);need(L.length*4.6+2);doc.setTextColor(...(o.c||INK));doc.text(L,M,y);y+=L.length*4.6+2};
 function table(cols,rows,o={}){const fz=o.s||9,lh=fz*.42;need(14);
  const draw=(r,hd,k)=>{doc.setFont('helvetica',hd||0?'bold':'normal');doc.setFontSize(fz);const L=r.map((c,i)=>doc.splitTextToSize(String(c),cols[i]-4)),nl=Math.max(...L.map(l=>l.length)),rh=Math.max(o.rh||6.4,nl*lh+2.8);need(rh);
   if(hd){doc.setFillColor(...INK);doc.rect(M,y-4.4,CW,rh,'F')}else if(k%2){doc.setFillColor(247,243,240);doc.rect(M,y-4.4,CW,rh,'F')}
   let x=M;L.forEach((l,i)=>{doc.setFont('helvetica',hd||(i==0&&o.bold1)?'bold':'normal');doc.setFontSize(fz);doc.setTextColor(...(hd?[255,255,255]:INK));doc.text(l,x+2,y);x+=cols[i]});y+=rh};
  draw(o.head,true);rows.forEach((r,k)=>draw(r,false,k));y+=2}
 function line(x,yy,w,h,title,pts){doc.setDrawColor(...LIN);doc.setLineWidth(.3);doc.rect(x,yy,w,h);txt(title,x+2,yy+4.6,{b:1,s:9});
  if(!pts.length){txt('Sem dados',x+w/2,yy+h/2,{a:'center',s:8,c:MUT});return}
  const vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),r=(mx-mn)||1,px=8,top=yy+11,bh=h-20,
   X=i=>pts.length>1?x+px+i*(w-2*px)/(pts.length-1):x+w/2,Y=v=>top+(1-(v-mn)/r)*(bh-4)+2;
  doc.setDrawColor(...COP);doc.setLineWidth(.6);for(let i=1;i<pts.length;i++)doc.line(X(i-1),Y(vs[i-1]),X(i),Y(vs[i]));
  doc.setFillColor(...COP);pts.forEach((p,i)=>{doc.circle(X(i),Y(p.v),1,'F');txt(nf(p.v),X(i),Y(p.v)-2,{a:'center',s:7});txt(p.l,X(i),yy+h-2.5,{a:'center',s:6.5,c:MUT})})}

 // cabeçalho
 doc.setFillColor(12,8,6);doc.rect(0,0,W,30,'F');
 if(D.logo){try{doc.addImage(D.logo,'PNG',M,4,44,22)}catch(e){D.logo=null}}
 if(!D.logo)txt('Ângela Alves | Personal Trainer',M,16,{b:1,s:15,c:[240,190,160]});
 txt('Relatório de avaliação física',W-M,15,{a:'right',b:1,s:13,c:[255,255,255]});txt('Gerado em '+fd(D.hoje),W-M,22,{a:'right',s:9,c:[200,190,185]});
 y=40;
 const u=H[H.length-1];
 // 1. identificação
 sec('Identificação');
 const nasc=V.nasc?fd(V.nasc):'—',sexo=(u&&u.sx||V.sexo)=='M'?'Masculino':(u&&u.sx||V.sexo)=='F'?'Feminino':'—';
 table([60,40,40,CW-140],[[V.nome||'—',nasc,u&&typeof u.ida=='number'?u.ida+' anos':'—',sexo]],{head:['Nome','Nascimento','Idade','Sexo']});
 if(!u){para('Nenhuma avaliação registrada ainda.');return finish()}
 para('Data da avaliação: '+fd(u.d)+(H.length>1?'   ·   Avaliações registradas: '+H.length:''),{b:1});
 // 2. medidas
 sec('Medidas antropométricas');
 table([50,40,CW-90],[['Massa corporal',nf(u.m)+' kg',''],['Estatura',nf(u.h,0)+' cm',''],['IMC',nf(u.imc)+' kg/m²','Relação entre massa e estatura; não diferencia gordura de músculo.']],{head:['Medida','Valor','Observação'],s:8.5});
 // 3. dobras
 sec('Dobras cutâneas e diâmetros');
 if(u.dob&&Object.values(u.dob).some(v=>typeof v=='number')){const J=D.jp||[],soma=J.reduce((a,j)=>a+(u.dob[j[0]]||0),0);
  table([70,40,CW-110],J.map(j=>[j[1],nf(u.dob[j[0]])+' mm','']).concat([['Soma das 7 dobras',nf(soma)+' mm','']]),{head:['Dobra (JP7)','Valor',''],s:8.5,rh:5.8})}
 else para('As dobras desta avaliação não foram guardadas no sistema (avaliação anterior ao relatório). Elas passam a ser guardadas nas próximas avaliações.',{c:MUT});
 if(u.ht&&Object.values(u.ht).some(v=>typeof v=='number')){const hl=[['s_se','Dobra supraespinal','mm'],['s_pm','Dobra panturrilha medial','mm'],['dh','Diâmetro do úmero','cm'],['df','Diâmetro do fêmur','cm'],['pb','Braço flexionado e contraído','cm'],['pp','Panturrilha','cm']];
  para('Medidas do somatotipo (Heath-Carter) — as dobras tricipital e subescapular são as do JP7',{b:1});const rows=[];for(let i=0;i<hl.length;i+=2)rows.push([hl[i][1],nf(u.ht[hl[i][0]])+' '+hl[i][2],hl[i+1][1],nf(u.ht[hl[i+1][0]])+' '+hl[i+1][2]]);table([52,28,52,CW-132],rows,{head:['Medida','Valor','Medida','Valor'],s:8.5,rh:5.8})}
 // 4. composição
 sec('Composição corporal');
 table([60,40,CW-100],[['Percentual de gordura',u.g!=null?nf(u.g)+' %':'—','Estimado pelo protocolo Jackson e Pollock de 7 dobras (equação de Siri).'],['Massa de gordura',mgOf(u)!=null?nf(mgOf(u))+' kg':'—','Massa corporal × percentual de gordura.'],['Massa livre de gordura',mlOf(u)!=null?nf(mlOf(u))+' kg':'—','Demais componentes (músculos, ossos, órgãos, água). Não é sinônimo de massa muscular.']],{head:['Indicador','Valor','Observação'],s:8.5,rh:7.2});
 if(mgOf(u)!=null){need(16);const t=mgOf(u)+mlOf(u),pg=mgOf(u)/t*CW;doc.setFillColor(...COP);doc.rect(M,y,pg,8,'F');doc.setFillColor(111,143,214);doc.rect(M+pg,y,CW-pg,8,'F');
  txt('Gordura '+nf(mgOf(u)/t*100,0)+'%',M+2,y+5.4,{s:8,b:1,c:[0,0,0]});txt('Massa livre de gordura '+nf(mlOf(u)/t*100,0)+'%',W-M-2,y+5.4,{s:8,b:1,c:[0,0,0],a:'right'});y+=14}
 // 5. somatotipo
 sec('Somatotipo (Heath-Carter)');
 if(u.so){const[en,me,ec]=u.so;table([60,40,CW-100],[['Endomorfia',nf(en),'Adiposidade relativa'],['Mesomorfia',nf(me),'Robustez músculo-esquelética relativa'],['Ectomorfia',nf(ec),'Linearidade relativa']],{head:['Componente','Valor','Significado'],s:8.5});
  const N3=['Endomorfia','Mesomorfia','Ectomorfia'],o3=[en,me,ec].map((v,i)=>[v,i]).sort((p,q)=>q[0]-p[0]),pf=v=>nf(v);
  const dm=o3[0][0]-o3[2][0]<.5?'Componentes equilibrados (diferença menor que 0,5 entre eles)':'Componente predominante: '+N3[o3[0][1]]+' ('+pf(o3[0][0])+')'+(o3[0][0]-o3[1][0]<.5?' - '+N3[o3[1][1]].toLowerCase()+' muito próxima ('+pf(o3[1][0])+'): diferença menor que 0,5':'');
  y+=1;txt(dm+'.',M,y+3,{s:8.5,c:MUT});y+=7;
  need(62);const bx=M+CW/2-35,by=y,bw=70,bh=56,x=ec-en,yy=2*me-(en+ec),px=bx+bw/2+Math.max(-8,Math.min(8,x))*(bw/2/8.6),py=by+bh-((Math.max(-10,Math.min(16,yy))+10)/26)*bh;
  doc.setDrawColor(...LIN);doc.setLineWidth(.3);doc.rect(bx,by,bw,bh);doc.line(bx+bw/2,by,bx+bw/2,by+bh);const y0=by+bh-(10/26)*bh;doc.line(bx,y0,bx+bw,y0);
  txt('Endomorfo',bx+1,by+bh+4,{s:7,c:MUT});txt('Ectomorfo',bx+bw-1,by+bh+4,{s:7,c:MUT,a:'right'});txt('Mesomorfo',bx+bw/2+1,by+3.5,{s:7,c:MUT});
  doc.setFillColor(...COP);doc.circle(px,py,1.8,'F');y+=bh+9}
 else para('Somatotipo não calculado nesta avaliação.',{c:MUT});
 // 6. evolução
 need(110);sec('Evolução');
 const IND=[['Massa corporal (kg)',h=>h.m],['% de gordura',h=>h.g],['Massa de gordura (kg)',mgOf],['Massa livre de gordura (kg)',mlOf]];
 if(H.length<2)para('A evolução aparece a partir da segunda avaliação.',{c:MUT});
 const cw=(CW-6)/2,chh=46;need(chh*2+8);
 IND.forEach((it,i)=>{const cx=M+(i%2)*(cw+6),cy=y+Math.floor(i/2)*(chh+5);line(cx,cy,cw,chh,it[0],H.filter(h=>typeof it[1](h)=='number').map(h=>({v:it[1](h),l:h.d.slice(8)+'/'+h.d.slice(5,7)})))});
 y+=chh*2+10;
 // 7. comparação
 sec('Comparação entre avaliações');
 if(H.length<2)para('Disponível quando houver ao menos duas avaliações.',{c:MUT});
 else{const a=H[0],z=H[H.length-1],mid=H.length>=3?H[Math.floor((H.length-1)/2)]:null,cols=[['Inicial',a]].concat(mid?[['Intermediária',mid]]:[],[['Atual',z]]);
  const IN=[['Massa corporal (kg)',h=>h.m],['IMC',h=>h.imc],['% de gordura',h=>h.g],['Massa de gordura (kg)',mgOf],['Massa livre de gordura (kg)',mlOf],['Endomorfia',h=>h.so&&h.so[0]],['Mesomorfia',h=>h.so&&h.so[1]],['Ectomorfia',h=>h.so&&h.so[2]]];
  const first=cols[0][1],last=cols[cols.length-1][1],cwid=(CW-58)/(cols.length+1);
  table([58].concat(cols.map(()=>cwid),[cwid]),IN.map(it=>{const v=cols.map(c=>it[1](c[1])),ok=typeof v[0]=='number'&&typeof v[v.length-1]=='number';return[it[0]].concat(v.map(x=>nf(x)),[ok?sg(v[v.length-1]-v[0]):'—'])}),
   {head:['Indicador'].concat(cols.map(c=>c[0]+' '+c[1].d.slice(8)+'/'+c[1].d.slice(5,7)),['Variação']),s:8,rh:6.2});
  void first;void last;
  para('Aumento ou redução de um indicador não significam, por si só, melhora ou piora. A interpretação deve ser feita pela profissional, considerando objetivo, idade, sexo e histórico do aluno.',{c:MUT,s:8.5})}
 return finish();
 function finish(){const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setDrawColor(...LIN);doc.setLineWidth(.2);doc.line(M,286,W-M,286);
   txt('Ângela Alves | Personal Trainer — relatório gerado em '+fd(D.hoje),M,291,{s:7.5,c:MUT});txt('Página '+i+' de '+n,W-M,291,{s:7.5,c:MUT,a:'right'})}return doc}
}
window.pdfBuild=build;

const toData=url=>fetch(url).then(r=>r.ok?r.blob():Promise.reject()).then(b=>new Promise((ok,er)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=er;f.readAsDataURL(b)}));
const loadLib=()=>window.jspdf?Promise.resolve():new Promise((ok,er)=>{const s=document.createElement('script');s.src=JSPDF;s.onload=ok;s.onerror=()=>er(new Error('lib'));document.head.appendChild(s)});
window.pdfOpen=async btn=>{const lab=btn?btn.textContent:'';if(btn){btn.disabled=true;btn.textContent='Gerando PDF…'}
 try{await loadLib();let logo=null;try{logo=await toData('logo.png')}catch(e){}
  const t=new Date(),hoje=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
  const doc=build(window.jspdf.jsPDF,{h:S.h,v:S.v,pm:typeof PM!='undefined'?PM:[],jp:typeof JP!='undefined'?JP:[],logo,hoje});
  const nome=String((S.v&&S.v.nome)||'aluno').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');
  doc.save('Relatorio-'+nome+'-'+hoje+'.pdf')}
 catch(e){alert('Não foi possível gerar o PDF agora. Verifique a conexão com a internet e tente de novo.')}
 if(btn){btn.disabled=false;btn.textContent=lab}};
})();
