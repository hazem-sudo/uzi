// Shared script for every page: project list, work grid, video player, footer year.
{
// Projects, in the order supplied. yt = YouTube video id, pl = YouTube playlist id, ig = Instagram path.
const P=[
 {t:"Basha Basha",a:"@zukksh × @young_zuksh × @fl.ex.20",c:"mv",k:"Music video",r:"DOP & Producer",g:"MDLBEAST",yt:"vCnP3DCMri0"},
 {t:"مصعبش عليك",a:"@sola_omar15",c:"mv",k:"Music video",r:"DOP & Video Editor",g:"",yt:"t7RQkDkl73k"},
 {t:"3ady Sahla — Teasers",a:"@marwanmoussaa",c:"ad",k:"Campaign teasers",r:"DOP & Video Editor",g:"@kord.agency × @eg.iqos",ig:"p/DcRiBWtAGN2",img:"images/work/3ady-sahla.jpg"},
 {t:"Haircode × Marawan Atia",a:"@haircodeg × @marawan_atia20",c:"ad",k:"Brand film",r:"DOP & Video Editor",g:"@findzegy",ig:"p/DOy3RYwAKbq",img:"images/work/haircode.jpg"},
 {t:"EGO",a:"@onuyofficial_",c:"mv",k:"Music video",r:"DOP & Producer",g:"@empire.wana",yt:"jWnxmLAgYHw"},
 {t:"Afelt El 3dad",a:"@showkeyofficiall",c:"mv",k:"Music video",r:"DOP",g:"@universalmusicmena",yt:"uwb5LhPyucQ"},
 {t:"A3en Alil",a:"@onuyofficial_",c:"mv",k:"Music video",r:"DOP & Producer",g:"@empire.wana",yt:"-1l2Psb6B6E"},
 {t:"2x1",a:"@tarekelsheikhofficial × @hadymoamer",c:"mv",k:"Music video",r:"DOP",g:"@music_yard_official",ig:"p/DZDayy-gCM_",img:"images/work/2x1.jpg"},
 {t:"Fomanshi",a:"@arsenikofficial × @aboelanwar × @mo3gezaaaaaa",c:"mv",k:"Music video",r:"DOP & Video Editor",g:"",yt:"gpdSUSMqtsE"},
 {t:"Men Yesadk",a:"Short film",c:"film",k:"Short film",r:"DOP",g:"@kord.agency",yt:"GNzqrVxFxR8",img:"images/work/men-yesadk.jpg"},
 {t:"Twist Energy Drink × Yonyo",a:"@twist.energy.drink × @itsyonyo",c:"ad",k:"Ad · music video",r:"DOP & Video Editor",g:"@kord.agency",ig:"reel/DC64MMxI10S",img:"images/work/twist.jpg"},
 {t:"Death May Take a Friend but Never Take the Bond",a:"Short film",c:"film",k:"Short film",r:"DOP",g:"@pixipine.egypt · @sonyalphaeg · @nanlite_egypt · @general_group.eg · @advancedmedia.eg",ig:"reel/Df7p6D2gBO_",img:"images/work/death-may-take-a-friend.jpg"},
 {t:"Alby Mat",a:"@showkeyofficiall",c:"mv",k:"Music video",r:"DOP",g:"@universalmusicmena",yt:"GNE8BfGsuHk",img:"images/work/alby-mat.jpg"},
 {t:"A3da2i",a:"@onuyofficial_",c:"mv",k:"Music video",r:"DOP & Producer",g:"@empire.wana",yt:"yQ2uCOji10U"},
 {t:"7adana",a:"@onuyofficial_",c:"mv",k:"Music video",r:"DOP & Producer",g:"@empire.wana",yt:"oT5q-yic4yo"},
 {t:"Mama",a:"@onuyofficial_",c:"mv",k:"Music video",r:"DOP & Producer",g:"@empire.wana",yt:"ZeziIV5tLA8"},
 {t:"3ada w Fat",a:"@showkeyofficiall",c:"mv",k:"Music video",r:"DOP & Video Editor",g:"@universalmusicmena",yt:"Ekt0AcRI8h4"},
 {t:"Le3bet",a:"@showkeyofficiall × @dj_tottii",c:"mv",k:"Music video",r:"DOP",g:"@music_yard_official",yt:"2kTuk_umkiI"},
 {t:"Project Meem — Concert",a:"@marwanmoussaa × @marwanpablo_",c:"live",k:"Live concert",r:"DOP",g:"@kord.agency",ig:"reel/DKPikEAsuNp",img:"images/work/project-meem.jpg"},
 {t:"The After School Records × Takwene Vol. 1",a:"10 music videos",c:"mv",k:"Music video series",r:"Director, Video Editor & DOP",g:"takwene",pl:"PLD0U4wMSpmhsRpTKZzwOY2n4bmjMfVbBu",img:"images/work/after-school.jpg"}
];
window.UZI_PROJECTS=P;
const F=[["all","All"],["mv","Music videos"],["ad","Commercials"],["film","Short films"],["live","Live"]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ytIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>';
const igIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>';
const thumb=p=>p.img?`<img loading="lazy" alt="" src="${p.img}">`:p.yt?`<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${p.yt}/maxresdefault.jpg" onerror="this.onerror=()=>this.remove();this.src='https://i.ytimg.com/vi/${p.yt}/hqdefault.jpg'">`:"";
const card=(p,i)=>`
  <button class="card" type="button" data-open="${i}" aria-label="Play ${esc(p.t)}">
    <div class="frame">
      <div class="ph"><span class="src">${p.ig?igIcon+"Instagram":ytIcon+"YouTube"}</span><span class="big chrome-t" dir="auto">${esc(p.t)}</span></div>
      ${thumb(p)}
      <span class="play" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg></span>
    </div>
    <div class="meta">
      <div class="t" dir="auto">${esc(p.t)}</div>
      <div class="a">${esc(p.a)}</div>
      <div class="tags"><span class="r">${esc(p.r)}</span><span>${esc(p.k)}</span>${p.g?`<span>${esc(p.g)}</span>`:""}</div>
    </div>
  </button>`;

// Work grid: <div class="grid" data-limit="6"> shows the first N; a #chips element adds filters.
const grid=document.getElementById("grid"),chips=document.getElementById("chips");
if(grid){
  const limit=+grid.dataset.limit||P.length;let cur="all";
  const render=()=>{grid.innerHTML=P.map((p,i)=>({p,i})).filter(o=>cur==="all"||o.p.c===cur).slice(0,limit).map(o=>card(o.p,o.i)).join("");};
  if(chips){
    chips.innerHTML=F.map(([v,l])=>`<button class="chip" type="button" data-f="${v}" aria-pressed="${v===cur}">${l}</button>`).join("");
    chips.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;cur=b.dataset.f;chips.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.f===cur));render();});
  }
  render();
}
document.querySelectorAll("[data-count]").forEach(el=>{const c=el.dataset.count;el.textContent=c?P.filter(p=>p.c===c).length:P.length;});
// mobile dropdown menu
const mb=document.querySelector(".menu-btn"),mn=document.getElementById("mainnav");
if(mb&&mn){
  const setOpen=o=>{mn.classList.toggle("open",o);mb.setAttribute("aria-expanded",String(o));mb.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.classList.toggle("menu-open",o);};
  mb.addEventListener("click",()=>setOpen(!mn.classList.contains("open")));
  mn.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mn.classList.contains("open")){setOpen(false);mb.focus();}});
  document.addEventListener("click",e=>{if(mn.classList.contains("open")&&!e.target.closest("header"))setOpen(false);});
  matchMedia("(min-width:721px)").addEventListener("change",m=>{if(m.matches)setOpen(false);});
}
// navbar gets a deeper shadow once the page scrolls
const hdr=document.querySelector("header");
if(hdr){const onS=()=>hdr.classList.toggle("scrolled",scrollY>10);addEventListener("scroll",onS,{passive:true});onS();}
document.querySelectorAll("[data-yr]").forEach(el=>el.textContent=new Date().getFullYear());

// Count-up numbers: [data-to] elements count from 0 when they scroll into view.
const nums=[...document.querySelectorAll("[data-to]")];
if(nums.length&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const fmt=(el,v)=>{el.textContent=v+(el.dataset.suffix||"");};
  nums.forEach(el=>fmt(el,0));
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;io.unobserve(e.target);
    const el=e.target,to=+el.dataset.to,dur=1600,t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-k,3);fmt(el,Math.round(to*ease));if(k<1)requestAnimationFrame(step);};
    requestAnimationFrame(step);
  }),{threshold:.4});
  nums.forEach(el=>io.observe(el));
}

// Video player dialog, added to every page.
document.body.insertAdjacentHTML("beforeend",`<dialog id="dlg" aria-labelledby="dT"><div class="mod"><div class="top"><div><h3 id="dT"></h3><div class="sub" id="dS"></div></div><button class="x" type="button" id="dX" aria-label="Close video"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><div class="vid" id="dV"></div><a class="ext" id="dL" href="#" target="_blank" rel="noopener">Open on the original site</a></div></dialog>`);
const dlg=document.getElementById("dlg"),dV=document.getElementById("dV");
function open(i){
  const p=P[i];if(!p)return;let src,url;
  if(p.yt){src=`https://www.youtube.com/embed/${p.yt}?autoplay=1&rel=0`;url=`https://www.youtube.com/watch?v=${p.yt}`;}
  else if(p.pl){src=`https://www.youtube.com/embed/videoseries?list=${p.pl}&rel=0`;url=`https://www.youtube.com/playlist?list=${p.pl}`;}
  else{src=`https://www.instagram.com/p/${p.ig.split("/").pop()}/embed/captioned/`;url=`https://www.instagram.com/${p.ig}/`;} // reels only embed via the /p/ address
  document.getElementById("dT").textContent=p.t;
  document.getElementById("dS").textContent=[p.a,p.r,p.g].filter(Boolean).join(" · ");
  dV.className="vid"+(p.ig?" ig":"");
  dV.innerHTML=`<iframe src="${src}" title="${esc(p.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  const l=document.getElementById("dL");l.href=url;l.textContent=p.ig?"Open on Instagram":"Open on YouTube";
  dlg.showModal();
}
dlg.addEventListener("close",()=>{dV.innerHTML="";});
document.getElementById("dX").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});
document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)open(+b.dataset.open);});

// Contact form: builds a WhatsApp message from the fields.
const form=document.getElementById("book");
if(form){form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);
  const msg=`Hi Uzi, I'm ${d.get("name")}.\nProject: ${d.get("type")}${d.get("date")?"\nDate: "+d.get("date"):""}\n\n${d.get("msg")}`;
  window.location.href="https://wa.me/201158511583?text="+encodeURIComponent(msg);});}
}
