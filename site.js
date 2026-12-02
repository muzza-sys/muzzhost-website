{
const rack=document.getElementById("rack");
if(rack){
 const sites=["bakery.co.uk","studio-north.uk","plumbing-leeds.uk","cafe-on-hill.uk","portfolio.dev","shop.example.uk"];
 const draw=()=>{
  const W=rack.clientWidth,H=rack.clientHeight;
  const rw=Math.min(W*.78,380),rx=(W-rw)/2,ry=14,rh=H-40;
  const units=Math.max(5,Math.min(8,Math.floor((rh-36)/52)));
  const uh=(rh-36)/units;
  let s=`<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="rk" x1="0" x2="1"><stop offset="0" stop-color="#1e1e1e"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient><linearGradient id="un" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2e2e"/><stop offset="1" stop-color="#222"/></linearGradient></defs>`;
  s+=`<ellipse cx="${W/2}" cy="${ry+rh+10}" rx="${rw*.62}" ry="10" fill="#00000040"/>`;
  s+=`<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="14" fill="url(#rk)" stroke="#3d3d3d" stroke-width="1.5"/>`;
  s+=`<rect x="${rx+10}" y="${ry+10}" width="${rw-20}" height="10" rx="3" fill="#ff7a1a" opacity=".2"/>`;
  for(let i=0;i<units;i++){
   const y=ry+26+i*uh,ux=rx+16,uw=rw-32,h=uh-8,warn=i===2;
   s+=`<rect x="${ux}" y="${y}" width="${uw}" height="${h}" rx="6" fill="url(#un)" stroke="#3d3d3d"/>`;
   for(let k=0;k<6;k++)s+=`<rect x="${ux+uw-84+k*9}" y="${y+h/2-7}" width="5" height="14" rx="1.5" fill="#0c0c0c"/>`;
   s+=`<circle class="blink" style="animation-delay:${(i*.37)%2}s" cx="${ux+18}" cy="${y+h/2}" r="5" fill="${warn?"#ffc23d":"#7dff9a"}"/>`;
   s+=`<circle cx="${ux+34}" cy="${y+h/2}" r="3.2" fill="#ff7a1a" opacity=".6"/>`;
   if(uw>230)s+=`<text x="${ux+48}" y="${y+h/2+5}" fill="#f3f1ef" font-family="Inter,sans-serif" font-size="14" font-weight="500">${warn?"patching…":sites[i%sites.length]}</text>`;
   s+=`<rect x="${ux+uw-22}" y="${y+h/2-9}" width="8" height="18" rx="2" fill="#ff7a1a" opacity=".35"/>`;
  }
  rack.innerHTML=s+`</svg>`;
 };
 const ro=new ResizeObserver(draw);ro.observe(rack);
}
const bm=document.getElementById("bm"),by=document.getElementById("by");
if(bm&&by){
 const set=y=>{
  bm.setAttribute("aria-pressed",String(!y));by.setAttribute("aria-pressed",String(y));
  document.querySelectorAll("#plansGrid .price").forEach(p=>{p.firstChild.textContent=y?p.dataset.y:p.dataset.m;p.querySelector("small").textContent=y?" /year ex VAT":" /month ex VAT"});
  document.querySelectorAll("#plansGrid .incvat").forEach(n=>{n.textContent=y?n.dataset.y:n.dataset.m});
 };
 bm.addEventListener("click",()=>set(false));by.addEventListener("click",()=>set(true));
}
}
{
const box=document.getElementById("cookie"),K="mh_consent";
const get=()=>{try{return localStorage.getItem(K)}catch(e){return null}};
const choose=v=>{try{localStorage.setItem(K,v)}catch(e){}
 if(typeof gtag==="function")gtag("consent","update",{analytics_storage:v==="granted"?"granted":"denied"});
 box.hidden=true};
if(box){
 if(!get())box.hidden=false;
 document.getElementById("cookieYes").addEventListener("click",()=>choose("granted"));
 document.getElementById("cookieNo").addEventListener("click",()=>choose("denied"));
 const cs=document.getElementById("cookieSettings");if(cs)cs.addEventListener("click",()=>{box.hidden=false;document.getElementById("cookieYes").focus()});
}
}
