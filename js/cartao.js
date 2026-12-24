{
const $=i=>document.getElementById(i),dlg=$('dlg'),main=document.querySelector('main'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ===== contatos (wa: 55 + DDD + 9 + número) ===== */
const gente=[
 {n:'Alexandre',t:'(41) 9787-3914',wa:'5541997873914'},
 {n:'Gustavo',t:'(41) 9556-0081',wa:'5541995560081'},
 {n:'Guilherme',t:'(41) 9791-5882',wa:'5541997915882'}];
$('gente').innerHTML=gente.map((p,i)=>`<a style="--i:${i}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="#i-wa"/></svg></i><div><b>${p.n}</b><span>${p.t}</span></div></a>`).join('');
const links=()=>{
 const v=i=>$(i).value.trim();
 document.querySelectorAll('#gente a').forEach((a,i)=>{
  const m=[`Olá, ${gente[i].n}! Gostaria de solicitar um orçamento com a AWR.`];
  if(v('nome'))m.push('Nome: '+v('nome'));
  if(v('fone'))m.push('Telefone: '+v('fone'));
  if(v('data'))m.push('Data do evento: '+v('data'));
  a.href=`https://wa.me/${gente[i].wa}?text=${encodeURIComponent(m.join('\n'))}`;
 });
};
const so=(e,n)=>e.value.replace(/\D/g,'').slice(0,n),fimDe=e=>e.selectionStart===e.value.length;
$('fone').addEventListener('input',e=>{const c=e.target;if(!fimDe(c)||/^\+/.test(c.value)||e.inputType?.startsWith('delete'))return;const d=so(c,11);c.value=d.length<3?d:d.length<7?`(${d.slice(0,2)}) ${d.slice(2)}`:`(${d.slice(0,2)}) ${d.slice(2,-4)}-${d.slice(-4)}`});
$('data').addEventListener('input',e=>{const c=e.target;if(!fimDe(c)||/[a-zà-ú]/i.test(c.value)||e.inputType?.startsWith('delete'))return;const d=so(c,8);c.value=[d.slice(0,2),d.slice(2,4),d.slice(4)].filter(Boolean).join('/')});
links();dlg.addEventListener('input',links);

/* ===== palco: luz e fumaça desenhadas uma vez só; depois o navegador apenas gira as imagens ===== */
const pinta=(c,cor)=>{const x=c.getContext('2d'),d=x.createImageData(c.width,c.height);
 for(let j=0,k=0;j<c.height;j++)for(let i=0;i<c.width;i++,k+=4){d.data[k]=d.data[k+1]=d.data[k+2]=255;d.data[k+3]=Math.max(0,cor(i/c.width,j/c.height)*255+Math.random()-.5)}
 x.putImageData(d,0,0)};
const luz=document.createElement('canvas');luz.width=128;luz.height=320;
pinta(luz,(x,y)=>{const p=Math.abs(x-.5)*.52,w=.007+y*1.18*.1,q=p*p/(w*w),fim=Math.min(1,(1-y)/.25);
 return Math.min(1,(Math.exp(-q*1.3)*.4/(1+y*1.6)+Math.exp(-q*9)*.42/(1+y*3.4)+Math.exp(-(p*p+y*y)*5000)*.6)*fim*Math.min(1,(.26-p)/.06))});
const gr=Array.from({length:4096},Math.random),ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),s=t=>t*t*(3-2*t),u=s(x-i),v=s(y-j),h=(a,b)=>gr[(a&63)+(b&63)*64];
 return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v},
 fbm=(x,y)=>ns(x,y)*.5+ns(x*2,y*2)*.25+ns(x*4,y*4)*.125+ns(x*8,y*8)*.0625;
pinta($('fumaca'),(x,y)=>{const f=fbm(x*5+fbm(x*4,y*3)*1.6,y*3.4);return f*f*.85*Math.min(1,y*1.5)**2*Math.min(1,(1-y)*5+.35)*Math.min(1,x*8,(1-x)*8)});

/* coreografia: onda, leque, todos juntos e cruzados, 6 s cada, em laço de 24 s */
const w=Math.PI/3,passo=[(s,i)=>Math.sin(s*w+i*.9)*.5,(s,i,u)=>u*Math.sin(s*w)*.62,s=>Math.sin(s*w)*.52,(s,i)=>(i%2?1:-1)*Math.sin(s*w)*.48];
let giros=[],larg=0;
const montar=()=>{
 if(innerWidth===larg)return;larg=innerWidth;
 const n=larg<600?4:6,est=Math.min(1,larg/innerHeight*.9);
 giros.forEach(g=>g.cancel());giros=[];$('fachos').textContent='';
 for(let i=0;i<n;i++){
  const u=i/(n-1)*2-1,e=document.createElement('div'),c=luz.cloneNode();
  c.getContext('2d').drawImage(luz,0,0);
  e.className='facho';e.style.cssText=`--n:${i};left:calc(50% + ${u} * (50% - ${larg<600?'34px':'7%'}))`;
  e.innerHTML='<svg><use href="#i-cab"/></svg>';e.prepend(c);$('fachos').append(e);
  const ang=s=>{const f=s/6,k=Math.floor(f)%4,m=Math.max(0,Math.min(1,(f%1-.7)/.3)),a=m*m*(3-2*m);
   return u*(.12+.3*est)-(passo[k](s,i,u)*(1-a)+passo[(k+1)%4](s,i,u)*a)*(.5+.5*est)};
  if(calmo){e.style.transform=`rotate(${ang(0)}rad)`;continue}
  giros.push(e.animate(Array.from({length:73},(_,q)=>({transform:`rotate(${ang(q/3).toFixed(4)}rad)`})),{duration:24000,iterations:Infinity}));
 }
};
montar();let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(montar,200)});

/* ===== cena: tudo sai quando a pessoa escolhe algo e volta quando ela volta ===== */
let tg;
const cena=k=>{if(calmo)return;
 document.querySelectorAll('.pulsa').forEach(b=>b.classList.remove('pulsa'));main.className=k;
 giros.forEach(g=>g.updatePlaybackRate(2.6));clearTimeout(tg);tg=setTimeout(()=>giros.forEach(g=>g.updatePlaybackRate(1)),550)};
const pulsa=b=>{b.classList.remove('pulsa');void b.offsetWidth;b.classList.add('pulsa')};

/* janela: nasce do botão do WhatsApp e volta para ele (a posição vem da grade, porque o botão pode estar encolhido) */
const doBotao=()=>{const n=document.querySelector('nav').getBoundingClientRect(),l=(n.width-16)/2,b=dlg.getBoundingClientRect();
 return {transform:`translate(${n.x+l/2-b.x-b.width/2}px,${n.y+l/2-b.y-b.height/2}px) scale(${l/b.width},${l/b.height})`}};
const abrir=()=>{if(dlg.open)return;cena('sai');dlg.showModal();if(!calmo)dlg.animate([{...doBotao(),opacity:.4},{opacity:1,offset:.4},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.9,.3,1.04)'})};
let saindo=0;
const fechar=async()=>{if(saindo||!dlg.open)return;saindo=1;
 if(!calmo){dlg.classList.add('sai');try{await dlg.animate([{transform:'none'},doBotao()],{duration:260,delay:150,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'}).finished}catch(e){}}
 dlg.close();dlg.getAnimations().forEach(a=>a.cancel());dlg.classList.remove('sai');dlg.querySelector('.ido')?.classList.remove('ido');saindo=0;cena('entra volta')};
$('wa').onclick=()=>{pulsa($('wa'));setTimeout(abrir,calmo?0:110)};
$('x').onclick=fechar;
dlg.addEventListener('cancel',e=>{e.preventDefault();fechar()});
dlg.addEventListener('click',e=>{const r=dlg.getBoundingClientRect();if(e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))fechar()});
document.querySelectorAll('#gente a').forEach(a=>a.addEventListener('click',()=>{a.classList.add('ido');setTimeout(fechar,380)}));

/* Instagram: o link abre na hora, a cena sai e volta quando a pessoa retorna */
let fora=0;
const chegar=()=>{if(fora&&!document.hidden){fora=0;cena('entra')}};
$('ig').addEventListener('click',()=>{pulsa($('ig'));if(calmo)return;fora=1;setTimeout(()=>{if(fora)cena('sai')},160);setTimeout(chegar,1700)});
document.addEventListener('visibilitychange',()=>setTimeout(chegar,250));addEventListener('pageshow',chegar);
}
