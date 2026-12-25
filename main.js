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

// ---- a estrela na barra ----
const AULAS=[
 {n:"Pole acrobático",t:"Subidas, giros e força na barra.",m:"o pole acrobático",
  r:t=>.36+.12*Math.sin(t*.9),h:t=>.5-.38*Math.cos(t*.55)},
 {n:"Pole coreográfico",t:"Os movimentos viram dança, um ligado no outro.",m:"o pole coreográfico",
  r:t=>.62+.34*Math.sin(t*.8),h:t=>.5+.2*Math.sin(t*1.25)+.12*Math.sin(t*.5)},
 {n:"Flexibilidade",t:"Tempo para alongar e abrir os movimentos.",m:"a aula de flexibilidade",
  r:t=>.93+.05*Math.sin(t*.5),h:t=>.5-.3*Math.cos(t*.3)}];
const palco=$("#palco"),cv=$("#cena"),g=cv.getContext("2d"),P=new Path2D(ESTRELA),G={sel:0,voltas:0,pega:false,th:2.4,r:.5,h:.2,fr:.5,fh:.2,w:1,t:0,rastro:[],solta:-9};window.__gira=G;
let W=0,Hh=0,R=0,X=0,T0=0,T1=0,impulso=0;
function mede(){const b=palco.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;Hh=b.height;cv.width=W*d;cv.height=Hh*d;g.setTransform(d,0,0,d,0,0);X=W/2;R=Math.min(W*.4,330);T0=Hh*.12;T1=Hh*.86;if(CALMO)parado();else desenha()}
const ponto=(th,r,h)=>({x:X+R*r*Math.cos(th),y:T1-(T1-T0)*h+R*r*.2*Math.sin(th),z:Math.sin(th)});
// perto da barra o giro acelera, como quem fecha o corpo no giro
const vel=r=>Math.min(13,1.25/Math.pow(Math.max(r,.26),1.55));
function passo(dt){const a=AULAS[G.sel];G.t+=dt;const livre=!G.pega&&G.t-G.solta>2.2,k=1-Math.exp(-dt*(G.pega?16:3)),r0=G.r,h0=G.h;
 // dois filtros seguidos: a fita muda de rumo em curva, nunca em quina
 if(livre){G.fr+=(a.r(G.t)-G.fr)*k;G.fh+=(a.h(G.t)-G.fh)*k}else if(G.pega){G.fr+=(G.ar-G.fr)*k;G.fh+=(G.ah-G.fh)*k}
 G.r+=(G.fr-G.r)*k;G.h+=(G.fh-G.h)*k;
 impulso*=Math.exp(-dt*1.3);G.w+=(vel(G.r)+impulso-G.w)*(1-Math.exp(-dt*7));
 const n=Math.max(1,Math.ceil(G.w*dt/.09)),de=G.th;for(let i=1;i<=n;i++){const th=de+G.w*dt*i/n;G.rastro.push({th,r:r0+(G.r-r0)*i/n,h:h0+(G.h-h0)*i/n,t:G.t})}G.th=de+G.w*dt;
 const vida=G.sel==2?5.2:3.4;while(G.rastro.length>420||G.rastro.length&&G.t-G.rastro[0].t>vida)G.rastro.shift();
 if(G.mexeu){G.voltas+=G.w*dt/(2*Math.PI);conta()}}
function desenha(){g.clearRect(0,0,W,Hh);const L=G.rastro.map(q=>ponto(q.th,q.r,q.h)),n=L.length;
 g.lineCap="round";
 // chão
 g.strokeStyle="#393457";g.lineWidth=1.5;for(const k of[1,.62,.3]){g.beginPath();g.ellipse(X,T1+R*.12,R*k,R*k*.2,0,0,7);g.stroke()}
 const fita=f=>{for(let i=1;i<n;i++){if((L[i].z>=0)!=f)continue;const u=i/n;g.strokeStyle=u>.82?"#ff4dff":f?"#a84bb8":"#5f3377";g.lineWidth=(f?1:.7)*(1+6*u);g.beginPath();g.moveTo(L[i-1].x,L[i-1].y);g.lineTo(L[i].x,L[i].y);g.stroke()}};
 const q=ponto(G.th,G.r,G.h),est=()=>{const s=R/330*(3+.75*q.z)*(W<600?1.35:1);g.save();g.translate(q.x,q.y);g.rotate(G.sel==0?-G.h*Math.PI*1.2+.3:G.sel==1?.35*Math.sin(G.t*2):0);g.scale(s,s);g.translate(-171,-158);g.fillStyle="#ff4dff";g.fill(P);g.restore()};
 fita(false);if(q.z<0)est();
 // barra: do teto ao chão, com a base
 const w=Math.max(9,R*.045);g.fillStyle="#d9d6ea";g.fillRect(X-w/2,0,w,T1+R*.12);g.fillStyle="#fff";g.fillRect(X-w*.22,0,w*.3,T1+R*.12);g.fillStyle="#8d88ad";g.fillRect(X+w*.28,0,w*.22,T1+R*.12);
 g.fillStyle="#0d0c17";g.beginPath();g.ellipse(X,T1+R*.12,w*2.3,w*.75,0,0,7);g.fill();g.fillRect(X-w*.8,T1+R*.12-w*.9,w*1.6,w*.9);
 if(W<600){g.fillStyle="#393457";g.fillRect(X-w*2.3,0,w*4.6,w*.8)}
 fita(true);if(q.z>=0)est();
 palco.setAttribute("aria-valuenow",Math.round(lim((G.r-.2)/.8,0,1)*100))}
let ultimo=-1;function conta(){const n=Math.floor(G.voltas);if(n==ultimo)return;ultimo=n;$("#n-voltas").textContent=n;$("#t-voltas").textContent=n==1?"volta":"voltas";msg()}
function msg(){const a=AULAS[G.sel],n=Math.floor(G.voltas),b=$("#bt-aula");b.textContent="Quero "+a.n.toLowerCase();zap(b,`Olá! Vi o site da Nix${n>0?`, dei ${n} ${n==1?"volta":"voltas"} com a estrela`:""} e quero conhecer ${a.m}.`)}
// movimento reduzido: um desenho parado por aula, que muda ao escolher ou arrastar
function parado(){const a=AULAS[G.sel];G.rastro=[];for(let i=0;i<=260;i++){const t=i/260*[5.6,7,9][G.sel];G.rastro.push({th:i/260*[24,17,11][G.sel],r:G.fixo?G.r:a.r(t),h:a.h(t),t})}const u=G.rastro[260];G.th=u.th;G.r=u.r;G.h=u.h;desenha()}
function escolhe(i){G.sel=i;G.solta=-9;G.fixo=false;$$("#aulas button").forEach((b,k)=>b.setAttribute("aria-pressed",k==i));msg();if(CALMO&&W)parado()}
AULAS.forEach((a,i)=>{const b=document.createElement("button");b.type="button";b.innerHTML=`<b>${a.n}</b><span>${a.t}</span>`;b.onclick=()=>escolhe(i);$("#aulas").append(b)});
let ux=0,ut=0;
const alvo=e=>{const b=palco.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;G.ar=lim(Math.abs(x-X)/R,.2,1);G.ah=lim((T1-y)/(T1-T0),0,1);const v=Math.abs(e.clientX-ux)/Math.max(8,e.timeStamp-ut);impulso=Math.min(5,impulso+v*.12);ux=e.clientX;ut=e.timeStamp;if(CALMO){G.r=G.ar;G.fixo=true;parado()}};
palco.addEventListener("pointerdown",e=>{if(e.button)return;G.pega=true;G.mexeu=true;ux=e.clientX;ut=e.timeStamp;palco.setPointerCapture(e.pointerId);alvo(e)});
palco.addEventListener("pointermove",e=>G.pega&&alvo(e));
["pointerup","pointercancel","lostpointercapture"].forEach(n=>palco.addEventListener(n,()=>{if(G.pega){G.pega=false;G.solta=G.t}}));
palco.addEventListener("keydown",e=>{const d={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!d)return;e.preventDefault();G.mexeu=true;G.r=lim(G.r+d[0],.2,1);G.h=lim(G.h+d[1],0,1);G.fr=G.r;G.fh=G.h;G.solta=G.t;if(CALMO){G.fixo=true;parado()}});
escolhe(0);mede();new ResizeObserver(mede).observe(palco);
if(!CALMO){let vis=false,ant=0;const anda=n=>{if(!vis){ant=0;return}const dt=ant?Math.min(.05,(n-ant)/1000):.016;ant=n;passo(dt);desenha();requestAnimationFrame(anda)};
 new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(anda)}else vis=v}).observe(palco)}
$$(".sobe,.corte,.semana").forEach(e=>ver.observe(e));
