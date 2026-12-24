{
const $=i=>document.getElementById(i),todos=s=>[...document.querySelectorAll(s)],dlg=$('dlg'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ===== contatos (wa: 55 + DDD + 9 + número) ===== */
const gente=[
 {n:'Alexandre',t:'(41) 9787-3914',wa:'5541997873914'},
 {n:'Gustavo',t:'(41) 9556-0081',wa:'5541995560081'},
 {n:'Guilherme',t:'(41) 9791-5882',wa:'5541997915882'}];
$('gente').innerHTML=gente.map((p,i)=>`<a style="--i:${i}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="#i-wa"/></svg></i><div><b>${p.n}</b><span>${p.t}</span></div></a>`).join('');
let quando=null,pedido='',festa='';
const curta=d=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}),semana=d=>d.toLocaleDateString('pt-BR',{weekday:'long'});
const links=()=>{
 const v=i=>$(i).value.trim();
 document.querySelectorAll('#gente a').forEach((a,i)=>{
  const m=[`Olá, ${gente[i].n}! Gostaria de solicitar um orçamento com a AWR.`];
  if(pedido)m.push('Pedido: '+pedido);
  if(festa)m.push('Tipo de evento: '+festa);
  if(v('nome'))m.push('Nome: '+v('nome'));
  if(v('fone'))m.push('Telefone: '+v('fone'));
  if(quando)m.push(`Data do evento: ${curta(quando)} (${semana(quando)})`);
  a.href=`https://wa.me/${gente[i].wa}?text=${encodeURIComponent(m.join('\n'))}`;
 });
};
const so=(e,n)=>e.value.replace(/\D/g,'').slice(0,n),fimDe=e=>e.selectionStart===e.value.length;
$('fone').addEventListener('input',e=>{const c=e.target;if(!fimDe(c)||/^\+/.test(c.value)||e.inputType?.startsWith('delete'))return;const d=so(c,11);c.value=d.length<3?d:d.length<7?`(${d.slice(0,2)}) ${d.slice(2)}`:`(${d.slice(0,2)}) ${d.slice(2,-4)}-${d.slice(-4)}`});
links();dlg.addEventListener('input',links);

/* ===== data do evento: três colunas de rolar (dia, mês e ano), de hoje até 3 anos à frente ===== */
const rodas=['dia','mes','ano'].map($),painel=$('painel'),fundo=dlg.querySelector('.rolagem');
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const hoje=()=>{const d=new Date;return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
let ano0=0,marcados=[],parou;
const enche=(r,itens)=>{r.innerHTML=itens.map((t,i)=>`<li id="${r.id}${i}" role="option" aria-selected="false">${t}</li>`).join('');r.tabIndex=0;r.setAttribute('role','listbox')};
enche(rodas[0],Array.from({length:31},(_,i)=>i+1));enche(rodas[1],MES);
const alt=()=>rodas[0].firstChild.offsetHeight||44;
const pos=r=>Math.max(0,Math.min([...r.children].filter(l=>!l.hidden).length-1,Math.round(r.scrollTop/alt())));
const vai=(r,i,suave)=>r.scrollTo({top:i*alt(),behavior:suave&&!calmo?'smooth':'instant'});
const lida=()=>{const m=pos(rodas[1]),a=ano0+pos(rodas[2]),fim=new Date(a,m+1,0).getDate();
 [...rodas[0].children].forEach((l,i)=>l.hidden=i>=fim);
 return new Date(a,m,Math.min(pos(rodas[0])+1,fim))};
const mostra=()=>{const d=lida(),h=hoje(),passou=d<h;
 rodas.forEach((r,k)=>{const l=r.children[pos(r)];if(marcados[k]!==l){marcados[k]?.setAttribute('aria-selected','false');l.setAttribute('aria-selected','true');r.setAttribute('aria-activedescendant',l.id);marcados[k]=l}});
 return passou?h:d};
const escreve=d=>{$('escolhida').textContent=`${semana(d).replace('-feira','')}, ${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}`};
const leva=(d,suave)=>{vai(rodas[2],d.getFullYear()-ano0,suave);vai(rodas[1],d.getMonth(),suave);vai(rodas[0],d.getDate()-1,suave)};
rodas.forEach(r=>{
 r.addEventListener('scroll',()=>{if(painel.hidden)return;mostra();clearTimeout(parou);parou=setTimeout(()=>{if(painel.hidden)return;const d=mostra();if(lida()<d)leva(d,1);escreve(d)},140)},{passive:true});
 r.addEventListener('click',e=>{const l=e.target.closest('li');if(l)vai(r,[...r.children].indexOf(l),1)});
 r.addEventListener('keydown',e=>{const n={ArrowDown:1,ArrowUp:-1,PageDown:5,PageUp:-5,Home:-99,End:99}[e.key];if(!n)return;e.preventDefault();
  const u=[...r.children].filter(l=>!l.hidden).length-1;vai(r,Math.max(0,Math.min(u,pos(r)+n)))});
});
const abreData=()=>{const h=hoje(),d=quando&&quando>=h?quando:h;
 if(ano0!==h.getFullYear()){ano0=h.getFullYear();marcados[2]=null;enche(rodas[2],[0,1,2,3].map(i=>ano0+i))}
 painel.hidden=false;fundo.inert=true;$('data').setAttribute('aria-expanded','true');
 [...rodas[0].children].forEach(l=>l.hidden=false);leva(d);mostra();escreve(d);rodas[0].focus({preventScroll:true})};
const fechaData=()=>{if(painel.hidden)return;clearTimeout(parou);painel.hidden=true;fundo.inert=false;$('data').setAttribute('aria-expanded','false');$('data').focus({preventScroll:true})};
const guarda=d=>{quando=d;$('data').querySelector('b').textContent=d?`${curta(d)}, ${semana(d)}`:'';$('data').classList.toggle('tem',!!d);links();fechaData()};
$('data').onclick=abreData;$('okdata').onclick=()=>guarda(mostra());$('semdata').onclick=()=>guarda(null);
painel.addEventListener('click',e=>{if(e.target===painel)fechaData()});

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

/* fora da tela, tudo que se mexe para */
const vigia=(el,f)=>new IntersectionObserver(e=>f(e.at(-1).isIntersecting)).observe(el);
let naTela=true;
vigia($('inicio'),v=>{naTela=v;$('inicio').classList.toggle('parado',!v);giros.forEach(g=>v?g.play():g.pause())});
vigia($('monta'),v=>$('monta').classList.toggle('parado',!v));
addEventListener('resize',()=>setTimeout(()=>{if(!naTela)giros.forEach(g=>g.pause())},260));

/* aparece ao rolar; quem ficou para baixo da tela se recolhe e entra de novo */
const ver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('v');else if(e.boundingClientRect.top>innerHeight)e.target.classList.remove('v')}),{rootMargin:'0px 0px -6% 0px'});
todos('.r').forEach(e=>{const irmaos=[...e.parentNode.children].filter(x=>x.classList.contains('r'));e.style.transitionDelay=Math.min(3,irmaos.indexOf(e))*.07+'s';ver.observe(e)});

/* janela do orçamento: nasce do botão tocado e volta para ele */
let origem=null;
const doBotao=()=>{const o=origem.getBoundingClientRect(),b=dlg.getBoundingClientRect();
 return {transform:`translate(${o.x+o.width/2-b.x-b.width/2}px,${o.y+o.height/2-b.y-b.height/2}px) scale(${o.width/b.width},${o.height/b.height})`,opacity:.3}};
const abrir=(b,p,f)=>{if(dlg.open)return;origem=b;pedido=p||'';festa=f||'';links();
 $('pedido').textContent=[pedido,festa].filter(Boolean).join(', ')||'O que você preencher já vai na mensagem';
 dlg.showModal();if(!calmo)dlg.animate([doBotao(),{opacity:1,offset:.4},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.9,.3,1.04)'})};
let saindo=0;
const fechar=async()=>{if(saindo||!dlg.open)return;saindo=1;fechaData();
 if(!calmo){dlg.classList.add('sai');try{await dlg.animate([{transform:'none'},doBotao()],{duration:260,delay:150,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'}).finished}catch(e){}}
 dlg.close();dlg.getAnimations().forEach(a=>a.cancel());dlg.classList.remove('sai');dlg.querySelector('.ido')?.classList.remove('ido');origem?.focus({preventScroll:true});saindo=0};
$('x').onclick=fechar;
dlg.addEventListener('cancel',e=>{e.preventDefault();painel.hidden?fechar():fechaData()});
dlg.addEventListener('click',e=>{const r=dlg.getBoundingClientRect();if(e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))fechar()});
document.querySelectorAll('#gente a').forEach(a=>a.addEventListener('click',()=>{a.classList.add('ido');setTimeout(fechar,380)}));

todos('[data-pedido]').forEach(b=>b.addEventListener('click',()=>abrir(b,b.dataset.pedido)));
todos('[data-evento]').forEach(b=>b.addEventListener('click',()=>abrir(b,'',b.dataset.evento)));
todos('[data-wa]').forEach(a=>a.href=`https://wa.me/${a.dataset.wa}?text=${encodeURIComponent(`Olá, ${a.dataset.n}! Vim pelo site da AWR e gostaria de um orçamento.`)}`);

/* acenda o seu palco */
const ligas=todos('.liga'),lista=()=>{const n=ligas.filter(b=>b.getAttribute('aria-pressed')==='true').map((b,i)=>i&&!/LED|DJ/.test(b.textContent)?b.textContent.toLowerCase():i?b.textContent.replace(/^P/,'p'):b.textContent);
 return n.length>1?n.slice(0,-1).join(', ')+' e '+n.at(-1):n[0]||''};
const acende=()=>{ligas.forEach(b=>document.querySelector(`[data-p=${b.dataset.i}]`).classList.toggle('on',b.getAttribute('aria-pressed')==='true'));
 const l=lista();$('pedepalco').querySelector('span').textContent=l?`Pedir ${l.replace(/^(Som|Luz|Pista|Painel)/,m=>m.toLowerCase())}`:'Pedir orçamento'};
ligas.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');acende()}));
$('pedepalco').addEventListener('click',()=>abrir($('pedepalco'),lista()));acende();

/* fotos e menu */
const fotos=document.querySelector('.fotos'),setas=todos('[data-passa]');
const fimFoto=()=>{setas[0].disabled=fotos.scrollLeft<8;setas[1].disabled=fotos.scrollLeft+fotos.clientWidth>fotos.scrollWidth-8};
setas.forEach(b=>b.addEventListener('click',()=>fotos.scrollBy({left:b.dataset.passa*(fotos.firstElementChild.offsetWidth+16),behavior:calmo?'instant':'smooth'})));
fotos.addEventListener('scroll',fimFoto,{passive:true});fimFoto();
const menu=document.querySelector('.menu');
document.addEventListener('click',e=>{if(menu.open&&(!menu.contains(e.target)||e.target.closest('.menu a')))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.firstElementChild.focus()}});
}
