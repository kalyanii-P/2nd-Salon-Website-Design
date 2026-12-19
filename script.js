const IMG={
  "honey": "images/honey.jpg",
  "stylistF": "images/stylistF.jpg",
  "stylistM": "images/stylistM.jpg",
  "therapist": "images/therapist.jpg",
  "backhair": "images/backhair.jpg",
  "foil": "images/foil.jpg",
  "facial": "images/facial.jpg",
  "mocha": "images/mocha.jpg",
  "scalp": "images/scalp.jpg",
  "mask": "images/mask.jpg",
  "bridalmakeup": "images/bridalmakeup.jpg",
  "caramel": "images/caramel.jpg",
  "skintools": "images/skintools.jpg",
  "chair": "images/chair.jpg",
  "roses": "images/roses.jpg",
  "braid": "images/braid.jpg",
  "trim": "images/trim.jpg",
  "lounge": "images/lounge.jpg",
  "before": "images/before.jpg",
  "after": "images/after.jpg"
};
const TILE={"Hair": "backhair", "Colour": "foil", "Skin": "facial", "Nails": "mocha"};
const data={
 Hair:[["Signature cut","Consultation, wash, cut and blow-dry",1800],["Long hair restyle","Shape, layers and finish",2600],["Blow-dry and set","Smooth, wave or curl",900],["Bridal hair","Trial and wedding day styling",9500]],
 Colour:[["Root colour","Single-process, gloss included",2800],["Balayage","Hand-painted, toner and treatment",8500],["Full blonde","Lightening, toning and bond repair",11000],["Gloss refresh","Shine and tone in 30 minutes",1900]],
 Skin:[["Calming facial","Cleanse, massage and mask",2400],["Hydra glow facial","Deep hydration with LED light",3800],["Scalp therapy","Detox, massage and steam",2200]],
 Nails:[["Classic manicure","Shape, cuticle care and polish",800],["Gel manicure","Long-wear colour",1400],["Spa pedicure","Soak, scrub and massage",1600]]
};
const tabs=document.querySelector(".tabs"),list=document.getElementById("list"),svc=document.getElementById("svc");
function show(k){
 tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.dataset.k===k));if(typeof updArt==="function")updArt(k);
 list.innerHTML=data[k].map(([a,b,c])=>`<li><div><b>${a}</b><small>${b}</small></div><span class="d"></span><span class="p">₹${c.toLocaleString("en-IN")}</span></li>`).join("");
}
Object.keys(data).forEach((k,i)=>{
 const b=document.createElement("button");b.textContent=k;b.dataset.k=k;b.setAttribute("role","tab");b.onclick=()=>show(k);tabs.appendChild(b);
 const g=document.createElement("optgroup");g.label=k;data[k].forEach(s=>{const o=document.createElement("option");o.textContent=s[0];g.appendChild(o)});svc.appendChild(g);
});
show("Hair");
document.querySelectorAll(".tile").forEach(t=>t.addEventListener("click",()=>{show(t.dataset.k);document.getElementById("menu").scrollIntoView({behavior:"smooth"})}));
const g=document.getElementById("glass");
g.parentElement.addEventListener("pointermove",e=>{const r=g.getBoundingClientRect();g.style.setProperty("--x",((e.clientX-r.left)/r.width*100)+"%");g.style.setProperty("--y",((e.clientY-r.top)/r.height*100)+"%")});
document.getElementById("date").min=new Date().toISOString().slice(0,10);
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();const f=e.target;
 document.getElementById("msg").textContent=`Thank you, ${f.n.value.split(" ")[0]}. We will call you about ${svc.value} on ${f.querySelector("#date").value}.`;
 f.style.display="none";document.getElementById("done").style.display="block";
});
const GD=[["Hair", "Soft long layers", 1.368, "backhair"], ["Colour", "Caramel balayage", 1.256, "caramel"], ["Skin", "Hydra glow facial", 0.648, "skintools"], ["Salon", "The private chair", 0.75, "chair"], ["Nails", "Rose gel set", 1.5, "roses"], ["Hair", "Bridal braid", 1.5, "braid"], ["Colour", "Foil highlights", 1.25, "foil"], ["Salon", "Gold mirror lounge", 0.562, "lounge"], ["Skin", "Signature facial", 1.5, "facial"], ["Hair", "Bridal look", 1.333, "bridalmakeup"], ["Nails", "Mocha gloss manicure", 1.25, "mocha"], ["Skin", "Scalp therapy", 0.667, "scalp"], ["Skin", "Cucumber clay mask", 0.521, "mask"], ["Hair", "Precision trim", 1.5, "trim"]];
const MO={Hair:'<g fill="none" stroke="#f7effb" stroke-width="1" stroke-linecap="round"><path d="M20 8c18 20-18 36 0 62" opacity=".5"/><path d="M40 4c18 20-18 36 0 62"/><path d="M60 8c18 20-18 36 0 62" opacity=".6"/><path d="M80 4c18 20-18 36 0 62" opacity=".5"/></g>',Colour:'<g fill="url(#gc)"><rect x="18" y="14" width="14" height="58" rx="7"/><rect x="38" y="8" width="14" height="66" rx="7"/><rect x="58" y="12" width="14" height="62" rx="7"/><rect x="78" y="18" width="14" height="52" rx="7"/></g>',Skin:'<g fill="none" stroke="#f7effb" stroke-width="1"><path d="M50 14c14 20 22 32 22 46a22 22 0 0 1-44 0c0-14 8-26 22-46z"/><ellipse cx="50" cy="78" rx="26" ry="5" opacity=".6"/><ellipse cx="50" cy="78" rx="42" ry="9" opacity=".3"/></g>',Nails:'<g stroke="#f7effb" stroke-width="1"><rect x="16" y="34" width="14" height="28" rx="7" fill="#f7effb" fill-opacity=".15"/><rect x="34" y="20" width="14" height="38" rx="7" fill="#d49aab"/><rect x="52" y="14" width="14" height="42" rx="7" fill="#d2ac66"/><rect x="70" y="22" width="14" height="36" rx="7" fill="#d49aab"/></g>',Salon:'<g fill="none" stroke="#f7effb" stroke-width="1"><path d="M28 78V40a22 22 0 0 1 44 0v38z"/><path d="M34 78V41a16 16 0 0 1 32 0v37z" opacity=".5"/><path d="M20 78h60"/></g>'};
const art=c=>`<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a3c"/><stop offset="1" stop-color="#f6dfb0"/></linearGradient></defs>${MO[c]}</svg>`;
const mas=document.getElementById("mas"),chips=document.getElementById("chips"),lb=document.createElement("div");
let vis=[],at=0;
lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-label","Gallery image");
lb.innerHTML='<div class="box"></div><button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button>';
document.body.appendChild(lb);
function view(n){at=(n+vis.length)%vis.length;const d=GD[vis[at]],b=lb.querySelector(".box");b.style.aspectRatio="1/"+d[2];b.style.width="min(560px,92vw,"+(78/d[2])+"vh)";b.innerHTML=`<img class="ph" alt="${d[1]}" src="${IMG[d[3]]}"><div class="cap">${d[1]}</div>`;lb.classList.add("on")}
function draw(f){
 vis=[];
 mas.innerHTML=GD.map((d,i)=>{if(f!=="All"&&d[0]!==f)return"";vis.push(i);return `<button class="g" data-i="${vis.length-1}" style="aspect-ratio:1/${d[2]}" aria-label="Enlarge ${d[1]}"><img class="ph" loading="lazy" alt="${d[1]}" src="${IMG[d[3]]}"><span>${d[1]}<small>${d[0]}</small></span></button>`}).join("");
 chips.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.textContent===f));
}
["All","Hair","Colour","Skin","Nails","Salon"].forEach(k=>{const b=document.createElement("button");b.textContent=k;b.onclick=()=>draw(k);chips.appendChild(b)});
draw("All");
mas.addEventListener("click",e=>{const g=e.target.closest(".g");if(g)view(+g.dataset.i)});
lb.addEventListener("click",e=>{if(e.target===lb||e.target.classList.contains("x"))lb.classList.remove("on");else if(e.target.classList.contains("pv"))view(at-1);else if(e.target.classList.contains("nx"))view(at+1)});
document.addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")lb.classList.remove("on");if(e.key==="ArrowLeft")view(at-1);if(e.key==="ArrowRight")view(at+1)});
const ba=document.getElementById("ba");ba.querySelector("input").addEventListener("input",e=>ba.style.setProperty("--p",e.target.value+"%"));
function updArt(k){try{const c={Hair:["#8f64a6","#4e2f68"],Colour:["#d49aab","#8f5068"],Skin:["#a77fbd","#5a3772"],Nails:["#c4a366","#7d6030"]}[k],e=document.getElementById("mart");e.style.background=`linear-gradient(170deg,${c[0]},${c[1]})`;e.innerHTML=`<img class="ph" alt="${k}" src="${IMG[TILE[k]]}"><div class="shade"></div><div class="cap">${k}</div>`}catch(x){}}
updArt("Hair");
document.querySelectorAll("img[data-img]").forEach(i=>i.src=IMG[i.dataset.img]);
