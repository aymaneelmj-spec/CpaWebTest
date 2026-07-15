// RewardPilot premium interactions
const $ = s=>document.querySelector(s);
const $$ = s=>document.querySelectorAll(s);

// loader
window.addEventListener('load',()=>{ setTimeout(()=>$('#loader').classList.add('hide'),600); });

// nav scroll
const nav=$('#nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled', scrollY>20);
  const h=document.documentElement;
  const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight))*100;
  $('#scrollProgress').style.width=scrolled+'%';
});

// mobile menu
$('#hamburger').addEventListener('click',()=>$('#mobileMenu').classList.toggle('open'));

// cursor
const dot=$('#cursorDot'), ring=$('#cursorRing'), glow=$('#mouseGlow');
let mx=0,my=0,rx=0,ry=0;
window.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
  glow.style.left=mx+'px'; glow.style.top=my+'px';
});
(function animRing(){ rx+=(mx-rx)*0.15; ry+=(my-ry)*0.15; ring.style.left=rx-16+'px'; ring.style.top=ry-16+'px'; requestAnimationFrame(animRing); })();
$$('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect(); const x=e.clientX-r.left-r.width/2; const y=e.clientY-r.top-r.height/2;
    btn.style.transform=`translate(${x*0.15}px, ${y*0.25}px)`;
  });
  btn.addEventListener('mouseleave',()=>{ btn.style.transform='translate(0,0)'; });
});
$$('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect(); const x=e.clientX-r.left-r.width/2; const y=e.clientY-r.top-r.height/2;
    card.style.transform=`perspective(800px) rotateX(${ -y/20}deg) rotateY(${x/20}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave',()=>{ card.style.transform=''; });
});

// reveal on scroll
const io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:0.15});
$$('.reveal').forEach(el=>io.observe(el));

// counters
const countIo=new IntersectionObserver(es=>{
  es.forEach(entry=>{
    if(!entry.isIntersecting) return;
    const el=entry.target; const target=parseFloat(el.dataset.count); const isDec=el.dataset.decimals; const suffix=el.dataset.suffix||''; let cur=0; const step=target/60;
    const tick=()=>{ cur+=step; if(cur>=target){ el.textContent=(isDec?target.toFixed(isDec):Math.round(target))+suffix; return; } el.textContent=(isDec?cur.toFixed(isDec):Math.round(cur))+suffix; requestAnimationFrame(tick); }; tick();
    countIo.unobserve(el);
  });
},{threshold:0.6});
$$('[data-count]').forEach(el=>countIo.observe(el));

// particles
const canvas=$('#particles'); const ctx=canvas.getContext('2d'); let particles=[];
function resize(){ canvas.width=innerWidth; canvas.height=innerHeight; } resize(); window.addEventListener('resize',resize);
for(let i=0;i<80;i++) particles.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+0.3,vx:(Math.random()-0.5)*0.4,vy:(Math.random()-0.5)*0.4,alpha:Math.random()*0.6+0.2});
function drawParticles(){ ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>canvas.width) p.vx*=-1; if(p.y<0||p.y>canvas.height) p.vy*=-1; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(139,92,246,${p.alpha})`; ctx.fill(); }); requestAnimationFrame(drawParticles);} drawParticles();

// calculator
const range=$('#calcRange'), val=$('#calcVal'), money=$('#calcMoney'), circle=$('#progressCircle'), pText=$('#progressText');
if(range){ const C=439; function upd(){ const v=+range.value; val.textContent=v; const m=v*40*4; money.textContent='$'+m; const pct=v*10; pText.textContent=pct+'%'; circle.style.strokeDashoffset=C-(C*pct/100); } range.addEventListener('input',upd); upd(); }

// accordion
$$('.acc-head').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const item=btn.parentElement; const wasOpen=item.classList.contains('open');
    $$('.acc-item').forEach(i=>i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

// card stack parallax
const stack=$('#cardStack');
if(stack){ window.addEventListener('mousemove',e=>{
  const x=(e.clientX/innerWidth-0.5)*10; const y=(e.clientY/innerHeight-0.5)*10;
  stack.style.transform=`translate(${x}px, ${y}px)`;
}); }
