{
const $=i=>document.getElementById(i),dlg=$('dlg'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ===== mensagem do WhatsApp: junta o que a pessoa preencheu ===== */
let quando=null;
const curta=d=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}),semana=d=>d.toLocaleDateString('pt-BR',{weekday:'long'});
const zaps=[...document.querySelectorAll('.zap')].map(a=>({a,base:a.href,nome:a.dataset.nome}));
const links=()=>{
 const tipo=document.querySelector('[name=tipo]:checked')?.value,nome=$('nome').value.trim(),local=$('local').value.trim();
 const resto=[nome&&'Nome: '+nome,tipo&&'Evento: '+tipo,quando&&`Data: ${curta(quando)} (${semana(quando)})`,local&&'Local: '+local].filter(Boolean);
 zaps.forEach(z=>z.a.href=z.base+'?text='+encodeURIComponent([`Olá, ${z.nome}! Gostaria de solicitar um orçamento com a AWR.`,...resto].join('\n')));
};
links();dlg.addEventListener('input',links);
/* tocar de novo no tipo já marcado desmarca */
let marcado=null;
document.querySelectorAll('[name=tipo]').forEach(r=>r.addEventListener('click',()=>{if(marcado===r){r.checked=false;marcado=null}else marcado=r;links()}));

/* ===== data do evento: dia, mês e ano de rolar, de hoje até 3 anos à frente ===== */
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
const mostra=()=>{const d=lida(),h=hoje();
 rodas.forEach((r,k)=>{const l=r.children[pos(r)];if(marcados[k]!==l){marcados[k]?.setAttribute('aria-selected','false');l.setAttribute('aria-selected','true');r.setAttribute('aria-activedescendant',l.id);marcados[k]=l}});
 return d<h?h:d};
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

/* ===== painel de LED: liga módulo por módulo na entrada ===== */
if(!calmo)$('modulos').innerHTML=Array.from({length:49},(_,i)=>`<i style="--d:${(Math.abs(i%7-3)*.09+Math.abs((i/7|0)-3)*.07+Math.random()*.3).toFixed(2)}"></i>`).join('');
setTimeout(()=>$('modulos').textContent='',1700);

/* ===== fachos: a luz é desenhada uma vez; depois o navegador só gira a imagem ===== */
const luz=document.createElement('canvas');luz.width=128;luz.height=320;
{const x=luz.getContext('2d'),d=x.createImageData(128,320);
 for(let j=0,k=0;j<320;j++)for(let i=0;i<128;i++,k+=4){
  const X=i/128,y=j/320,p=Math.abs(X-.5)*.52,w=.009+y*.1,q=p*p/(w*w);
  const a=(Math.exp(-q*1.3)*.30/(1+y*2)+Math.exp(-q*9)*.34/(1+y*4))*Math.min(1,(1-y)/.45)*Math.min(1,Math.max(0,(.26-p)/.06));
  d.data[k]=d.data[k+1]=d.data[k+2]=255;d.data[k+3]=Math.max(0,a*255+Math.random()-.5)}
 x.putImageData(d,0,0)}
/* x e y: lente de cada refletor no render, em % do cenário. a: ângulo parado, v: quanto balança (graus) */
const EMPE=[[19,24.6,24,15],[39.2,24.6,9,9],[60.8,24.6,-9,9],[81,24.6,-24,15],[9.300,72.8,172,13],[90.700,72.8,188,13]];
const LARGO=[[56.3,25.9,26,16],[65.3,25.9,10,9],[74.7,25.9,-10,9],[83.7,25.9,-26,16],[52.4,72.6,172,14],[87.6,72.6,188,14]];
const largo=matchMedia('(min-aspect-ratio:3/2)');
let giros=[];
const montar=()=>{
 giros.forEach(g=>g.cancel());giros=[];$('fachos').textContent='';
 (largo.matches?LARGO:EMPE).forEach(([x,y,a,v],i)=>{
  const e=document.createElement('div'),c=luz.cloneNode();c.getContext('2d').drawImage(luz,0,0);
  e.className='facho';e.style.cssText=`--n:${i};left:${x}%;top:${y}%;transform:rotate(${a}deg)`;e.append(c);$('fachos').append(e);
  if(calmo)return;
  const lado=x<(largo.matches?70:50)?1:-1,fase=i<4?0:Math.PI/2;
  giros.push(e.animate(Array.from({length:49},(_,q)=>{const t=q/48*Math.PI*2;return{transform:`rotate(${(a+lado*v*(Math.sin(t+fase)*.75+Math.sin(t*2+i%2)*.25)).toFixed(2)}deg)`}}),{duration:i<4?14000:18000,iterations:Infinity}));
 });
};
montar();largo.addEventListener('change',montar);
const acelera=()=>{giros.forEach(g=>g.updatePlaybackRate(4));setTimeout(()=>giros.forEach(g=>g.updatePlaybackRate(1)),700)};

/* ===== janela do orçamento ===== */
const lado=()=>matchMedia('(min-aspect-ratio:1/1)').matches?'translateX(-110%)':'translateY(100%)';
let saindo=0;
const abrir=()=>{if(dlg.open)return;dlg.showModal();fundo.scrollTop=0;if(!calmo){acelera();dlg.animate([{transform:lado()},{transform:'none'}],{duration:460,easing:'cubic-bezier(.2,.85,.25,1)'})}};
const fechar=async()=>{if(saindo||!dlg.open)return;saindo=1;fechaData();
 if(!calmo){dlg.classList.add('sai');try{await dlg.animate([{transform:'none'},{transform:lado()}],{duration:240,easing:'cubic-bezier(.5,0,.8,.4)',fill:'both'}).finished}catch(e){}}
 dlg.close();dlg.getAnimations().forEach(a=>a.cancel());dlg.classList.remove('sai');saindo=0};
$('pedir').onclick=abrir;$('fechar').onclick=fechar;
dlg.addEventListener('cancel',e=>{e.preventDefault();painel.hidden?fechar():fechaData()});
dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)fechar()});
zaps.forEach(z=>z.a.addEventListener('click',()=>setTimeout(fechar,400)));
}
