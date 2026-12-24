{
const $=i=>document.getElementById(i),R=document.documentElement;
const V=[["1","Notte","Bodoni + Instrument Sans, nero e oro"],["2","Marmo","Marcellus + Figtree, chiaro e bronzo"],["3","Foglia","Sofia Sans, verde e ambra"]];
let tt;const toast=t=>{const e=$("toast");if(!e)return;e.textContent=t;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),5200)};

/* versioni */
const setV=(v,save)=>{R.setAttribute("data-v",v);if(save)try{localStorage.setItem("zf-v",v)}catch(e){}
 document.querySelectorAll('a[href*=".html"]').forEach(a=>a.setAttribute("href",a.getAttribute("href").split("?")[0]+"?v="+v));
 if($("vbtn"))$("vbtn").textContent="Stile: "+V[v-1][1];
 document.querySelectorAll(".vers button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v))};
if($("vers")){
 $("vers").insertAdjacentHTML("beforeend",V.map(([n,t,f])=>`<button type="button" data-v="${n}">${n}. ${t}<small>${f}</small></button>`).join(""));
 const tog=o=>{$("vers").hidden=!o;$("vbtn").setAttribute("aria-expanded",o)};
 $("vbtn").onclick=()=>tog($("vers").hidden);
 $("vers").onclick=e=>{const b=e.target.closest("button");if(b){setV(b.dataset.v,1);tog(false);scrollTo({top:0})}};
 addEventListener("keydown",e=>{if(e.key==="Escape")tog(false)});
}
setV(R.getAttribute("data-v")||"1");

/* iscrizione: la tessera si compila mentre scrivi. Simulata, non invia nulla */
const form=$("form"),tess=$("tess");
if(form){
 const P=[...form.querySelectorAll(".passo")],D=[...$("passi").children];let k=0,prima="";
 /* retro: reticolo di rombi, solo decorativo */
 let h="";for(let r=0;r<17;r++)for(let c=0;c<14;c++){const x=c*40+(r%2?20:0),y=r*20+4;h+=`<path style="--d:${(Math.hypot(x-260,y-164)/310).toFixed(2)}" d="M${x},${y-17}L${x+17},${y}L${x},${y+17}L${x-17},${y}Z"/>`}
 $("lat").innerHTML=h;
 /* nome inciso: si animano solo le lettere nuove, il corpo si adatta */
 const nome=()=>{const t=$("nome").value.replace(/\s+/g," ").trimStart(),e=$("tnome");e.classList.toggle("vuoto",!t);
  if(!t)e.textContent="Il tuo nome";else{let i=0;while(i<t.length&&t[i]===prima[i])i++;
   if(!prima)e.textContent="";while(e.childNodes.length>i)e.lastChild.remove();
   for(const c of t.slice(i)){const s=document.createElement("i");s.textContent=c;e.append(s)}}
  prima=t;e.style.setProperty("--fs","2.3rem");const f=e.clientWidth/e.scrollWidth;if(f<1)e.style.setProperty("--fs",(2.3*f*.98)+"rem")};
 $("nome").addEventListener("input",nome);addEventListener("resize",nome);
 const fascia=()=>form.querySelector("[name=fascia]:checked")?.value;
 $("fasce").addEventListener("change",()=>{tess.dataset.f=fascia();$("tfascia").textContent=fascia()});
 $("att").addEventListener("change",()=>{const a=[...$("att").querySelectorAll(":checked")].map(x=>x.value);$("tint").textContent=a.join(", ")||"Zermeghedo, 2027"});
 const vai=n=>{k=n;P.forEach((p,i)=>p.hidden=i!==n);D.forEach((d,i)=>d.classList.toggle("on",i<=n));$("err").textContent="";
  $("ind").hidden=n===0||n===4;$("av").hidden=n===4;$("av").textContent=n===3?"Iscriviti al club":"Avanti"};
 const fuoco=()=>(k===4?P[4]:P[k].querySelector("input")).focus({preventScroll:true});
 const no=(t,id)=>{$("err").textContent=t;$(id).focus()};
 $("ind").onclick=()=>{vai(k-1);fuoco()};
 form.onsubmit=e=>{e.preventDefault();
  if(k===0&&$("nome").value.trim().length<2)return no("Scrivi il tuo nome per iniziare la tessera.","nome");
  if(k===1&&!fascia())return no("Scegli una fascia: puoi cambiarla quando vuoi.","f1");
  if(k===2&&!$("att").querySelector(":checked"))return no("Scegli almeno un'attività.","a1");
  if(k===3){if($("tel").value.replace(/\D/g,"").length<8)return no("Controlla il numero di telefono: sembra incompleto.","tel");
   if(!$("privacy").checked)return no("Per iscriverti conferma di aver letto l'informativa.","privacy");
   $("fineh").textContent="Ci vediamo dentro, "+$("nome").value.trim().split(/\s+/)[0];tess.classList.add("gira");
   $("scena").scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
  if(k<4){vai(k+1);fuoco()}};
 /* la tessera segue il dito o il mouse */
 const posa=(x,y)=>{tess.style.setProperty("--ry",(x*26).toFixed(1)+"deg");tess.style.setProperty("--rx",(-y*18).toFixed(1)+"deg");tess.style.setProperty("--lx",(x*70).toFixed(1)+"%")};
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches){
  $("iscriviti").addEventListener("pointermove",e=>{const b=$("scena").getBoundingClientRect(),q=v=>Math.max(-.5,Math.min(.5,v));posa(q((e.clientX-b.left)/b.width-.5),q((e.clientY-b.top)/b.height-.5))});
  /* sul telefono si inclina anche scorrendo la pagina */
  if(matchMedia("(hover:none)").matches)addEventListener("scroll",()=>{const b=$("scena").getBoundingClientRect(),v=(b.top+b.height/2)/innerHeight-.5;if(Math.abs(v)<.9)posa(Math.max(-.5,Math.min(.5,v*1.1)),v*.4)},{passive:true})}
 vai(0);
 /* mentre ci si iscrive la barra in basso lascia spazio */
 new IntersectionObserver(s=>document.querySelector(".dock").classList.toggle("via",s[0].isIntersecting),{rootMargin:"-45% 0px -45% 0px"}).observe($("iscriviti"));
}
/* la giornata: il cursore cambia ora, foto, luce e testo */
const cur=$("cursore");
if(cur){
 const M=[[480,"Prima di tutti","Ti alleni con il primo caffè e arrivi al lavoro già sveglio."],[720,"La mattina con calma","La luce entra dalle finestre e hai la giornata davanti."],[900,"In pausa pranzo","Un'ora per te, poi si riparte."],[1140,"Appena stacchi","Dal lavoro alla sala, senza guardare l'orologio."],[1381,"Anche dopo cena","Le luci del club restano accese fino alle 23."]];
 const q=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a)));
 const segna=()=>{const v=+cur.value,m=M.find(x=>v<x[0]),t=Math.floor(v/60)+":"+String(v%60).padStart(2,"0");
  $("ora").textContent=t;$("oratit").textContent=m[1];$("oratxt").textContent=m[2];cur.setAttribute("aria-valuetext",t+", "+m[1]);
  cur.style.setProperty("--p",(v-300)/10.8+"%");
  $("fuori").style.opacity=Math.max(1-q(v,390,480),q(v,1125,1215));
  $("alba").style.opacity=1-q(v,330,510);$("tramonto").style.opacity=q(v,900,1110)*(1-q(v,1170,1260))};
 let raf=0;const ferma=()=>{cancelAnimationFrame(raf);raf=0};
 cur.addEventListener("input",segna);["pointerdown","keydown"].forEach(e=>cur.addEventListener(e,ferma));segna();
 /* alla prima comparsa la giornata scorre da sola una volta */
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)new IntersectionObserver((s,o)=>{if(!s[0].isIntersecting)return;o.disconnect();
  let t0=0;const f=t=>{t0=t0||t;const k=Math.min(1,(t-t0)/5200),e=k<.5?2*k*k:1-2*(1-k)*(1-k);cur.value=300+e*810;segna();raf=k<1?requestAnimationFrame(f):0};raf=requestAnimationFrame(f)},{threshold:.5}).observe(cur);
}
/* galleria */
const gal=$("gal");
if(gal){const go=d=>gal.scrollBy({left:d*gal.clientWidth*.7,behavior:"smooth"});$("gp").onclick=()=>go(-1);$("gn").onclick=()=>go(1);
 gal.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(d)}})}
/* pannelli */
document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>$(b.dataset.open).showModal());
document.querySelectorAll("dialog").forEach(d=>{d.querySelector(".x").onclick=()=>d.close();d.addEventListener("click",e=>{if(e.target===d)d.close()})});
document.querySelectorAll("[data-ck]").forEach(b=>b.onclick=()=>{$("cookie").close();toast("Demo: cookie statistici "+b.dataset.ck.toLowerCase()+".")});
if(/[?&]info=1/.test(location.search)&&$("info"))$("info").showModal();
/* PROTEZIONE DEMO: togliere al go-live insieme a .wm */
addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("dragstart",e=>e.preventDefault());
addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(k==="f12"||((e.ctrlKey||e.metaKey)&&(k==="u"||k==="s"||(e.shiftKey&&"ijc".includes(k)))))e.preventDefault()});
}
