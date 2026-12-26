// ZAP: telefone que está na página da Nix no Wellhub (25/12/2026). Falta confirmar se tem WhatsApp.
// Se não tiver, deixe ZAP="" e todos os botões passam a abrir o Instagram.
const ZAP="5547991399089",IG="https://www.instagram.com/nixpoledance/";
// horário: Wellhub, 25/12/2026. Domingo = 0, em minutos.
const HORAS=[null,[450,1080],[450,1080],[450,1080],[450,1080],[450,1080],[510,690]],DIAS=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],CALMO=matchMedia("(prefers-reduced-motion:reduce)").matches,lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const zap=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>zap(a,a.dataset.zap));
const ESTRELA=$("#estrela").getAttribute("d");

// ---- entradas ----
$$(".sobe").forEach(e=>{const t=e.textContent;e.setAttribute("aria-label",t);e.innerHTML=t.split(" ").map((p,i)=>`<i aria-hidden="true" style="--i:${i}">${p}</i>`).join(" ")});
const ver=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");ver.unobserve(x.target)}}),{threshold:.25});

// ---- horário ----
const hm=m=>Math.floor(m/60)+"h"+(m%60?String(m%60).padStart(2,"0"):"");
function pascoa(a){const c=a%19,b=a/100|0,d=a%100,h=(19*c+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(d/4|0)-h-d%4)%7,m=(c+11*h+22*l)/451|0,k=h+l-7*m+114;return Date.UTC(a,(k/31|0)-1,k%31+1)}
function local(d){const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(d).map(x=>[x.type,x.value])),u=Date.UTC(p.year,p.month-1,p.day);
 const fer=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(p.month+"-"+p.day)||[-48,-47,-2,60].includes(Math.round((u-pascoa(+p.year))/864e5));
 return{dia:new Date(u).getUTCDay(),min:+p.hour*60+ +p.minute,fer}}
function agora(d){const{dia,min,fer}=local(d),h=HORAS[dia];
 if(fer)return{t:"Feriado: pergunte antes de vir",dia,min,ab:false};
 if(h&&min>=h[0]&&min<h[1])return{t:"Aberto até "+hm(h[1]),dia,min,ab:true};
 if(h&&min<h[0])return{t:"Abre às "+hm(h[0]),dia,min,ab:false};
 let n=1;while(!HORAS[(dia+n)%7])n++;const p=(dia+n)%7;
 return{t:`Fechado. Abre ${n==1?"amanhã":p==6?"no sábado":"na "+DIAS[p].toLowerCase()} às ${hm(HORAS[p][0])}`,dia,min,ab:false}}
window.__agora=agora;
const sem=$("#semana"),A=360,B=1200,alt=m=>(1-(m-A)/(B-A))*100; // barra das 6h às 20h
[1,2,3,4,5,6,0].forEach((d,i)=>{const h=HORAS[d],b=document.createElement("button");b.type="button";b.dataset.d=d;b.setAttribute("aria-label",DIAS[d]+(h?`, das ${hm(h[0])} às ${hm(h[1])}`:", fechado"));
 b.innerHTML=`<span class="haste">${h?`<span class="aberto" style="--i:${i};top:${alt(h[1])}%;height:${alt(h[0])-alt(h[1])}%"></span><em style="top:calc(${alt(h[1])}% - 22px)">${hm(h[1])}</em><em style="top:calc(${alt(h[0])}% + 8px)">${hm(h[0])}</em>`:""}<svg viewBox="150 135 42 43" style="top:98%" aria-hidden="true"><path fill="#ff4dff" d="${ESTRELA}"/></svg></span><span class="dia">${DIAS[d].slice(0,3)}</span>`;
 b.onclick=()=>marca(d,1);sem.append(b)});
function marca(d,clique){const a=agora(new Date()),h=HORAS[d];sem.querySelectorAll("button").forEach(b=>{const s=b.dataset.d==d;b.setAttribute("aria-pressed",s);
  if(s)b.querySelector("svg").style.top=(h?alt(d==a.dia?lim(a.min,h[0]+70,h[1]-70):(h[0]+h[1])/2):98)+"%"});
 if(clique)$("#dito").textContent=h?`${DIAS[d]}, das ${hm(h[0])} às ${hm(h[1])}.`:`${DIAS[d]}, fechado.`}
function relogio(){const a=agora(new Date());$("#agora").textContent=a.t;return a}
marca(relogio().dia);setInterval(relogio,30000);

$$(".sobe,.corte,.semana").forEach(e=>ver.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
