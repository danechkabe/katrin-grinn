const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ===== Орбита: программы + обложки Reels вокруг Катрин ===== */
const orbit=$('#orbit'),hero=$('.hero'),dlg=$('#dlg'),cards=[];
const progs=[...document.querySelectorAll('.poster')];
progs.forEach((d,i)=>{const b=document.createElement('button'),q=s=>d.querySelector(s).textContent;
  b.className='card prog '+d.dataset.tone;b.innerHTML=`<b>${q('h3')}</b><span>${d.dataset.s}<br>${q('.foot em')}</span>`;d.querySelector('button').onclick=()=>show(d);b.setAttribute('aria-label','Открыть: '+q('h3'));
  b.onclick=()=>{if(moved<8)fly(c,d)};const c={el:b,a:i/progs.length*6.283,ring:0,f:0};cards.push(c);orbit.append(b)});
const small=matchMedia('(max-width:760px)').matches?[0,1,3,5,7,11,14,22]:[0,1,2,3,5,6,7,8,11,14,17,19,22,23];
small.forEach((n,i)=>{const e=document.createElement('div');e.className='card reel';e.innerHTML=`<img src="img/s${String(n).padStart(2,'0')}.webp" alt="">`;
  cards.push({el:e,a:i/small.length*6.283,ring:1+i%2,f:0});orbit.append(e)});
let rot=-.35,vel=0,W,H,mob,seen=true,moved=0,down=null,focus=null;
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;mob=W<=760};size();addEventListener('resize',size);
function place(c){const m=mob;
  const R=[m?W*.47:Math.min(W*.34,560),m?W*.62:Math.min(W*.46,800),m?W*.56:Math.min(W*.42,720)][c.ring];
  const a=c.a+rot*[1,.72,.86][c.ring],z=Math.cos(a),x=Math.sin(a)*R;
  const cy=[.06,.0,.12][c.ring]*H-(m?H*.1:0),tilt=(m?[.122,.216,.173]:[.17,.2,.13])[c.ring]*H;
  let y=cy+z*tilt+Math.sin(a*2+c.ring)*H*.025,s=.78+z*.26,ry=Math.sin(a)*48,px=x,rx=-z*8,rz=Math.sin(a+c.ring)*7;
  if(c.f>0){const k=c.f*c.f*(3-2*c.f),L=(p,q)=>p+(q-p)*k;px=L(px,0);y=L(y,m?-H*.06:0);s=L(s,m?1.9:1.8);ry=L(ry,0);rx=L(rx,0);rz=L(rz,0)}
  c.el.style.transform=`translate3d(${px.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(900px) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg) scale(${s.toFixed(3)})`;
  const zi=c.f>.02?2800:Math.round(z>0?1100+z*200+(c.ring?0:400):500+z*200+(c.ring?0:150)),op=c.f>.02||z>-.05?1:Math.round((1+z*.5)*20)/20;
  if(zi!==c.zi)c.el.style.zIndex=c.zi=zi;if(op!==c.op)c.el.style.opacity=c.op=op}
let last=0;
function tick(t){const dt=Math.min(40,t-last)/1000;last=t;
  if(seen){if(!down&&!focus){rot+=((calm?0:.16)+vel)*dt;vel*=Math.pow(.12,dt)}
    cards.forEach(c=>{const to=c===focus?1:0;c.f+=(to-c.f)*Math.min(1,dt*7);if(c.f<.004)c.f=0;place(c)})}
  requestAnimationFrame(tick)}
requestAnimationFrame(tick);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;hero.classList.toggle('off',!seen)}).observe(hero);
/* палец / мышь */
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;down={x:e.clientX,t:performance.now()};moved=0;vel=0;orbit.classList.add('drag')});
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-down.x,n=performance.now();moved+=Math.abs(d);rot+=d*2.4/W;vel=Math.max(-4,Math.min(4,d*2.4/W/Math.max(.008,(n-down.t)/1000)));down={x:e.clientX,t:n}});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{down=null;orbit.classList.remove('drag')}));
function fly(c,d){focus=c;setTimeout(()=>show(d),calm?0:620)}
function show(d){const q=s=>d.querySelector(s).textContent;
  $('#dc').innerHTML=`<h3>${q('h3')}</h3><p class="meta">${q('.foot span')}.<br>${q('.foot em')[0].toUpperCase()+q('.foot em').slice(1)}</p>`;const n=d.querySelector('.body').cloneNode(true);n.hidden=false;$('#dc').append(n);dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener('close',()=>focus=null);$('#dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
/* ===== 3D-лента Reels: крутится прокруткой ===== */
const R=[[0,'Очень простое объяснение','1,77 млн','Ddycb6_sMgg'],[1,'Знаете ли вы, какое место занимаете в чьей-то жизни','1,35 млн','Dekdfvlsw4p'],[2,'Миллиардер, который ходит со старым айфоном','1,19 млн','DfKb8sHsPss'],[3,'Обожаю этот фильм и этот фрагмент','757 тыс.','Dd4VwJWMctI'],[5,'3 вещи, которые должен знать каждый человек','717 тыс.','Deq2mWcMbAI'],[7,'На 100% лучшая притча про любовь','441 тыс.','DexPCCzsLsd'],[8,'Как нужно относиться к мнению других людей','397 тыс.','Depm5i2s39U'],[9,'Вот мой совет для каждой женщины','338 тыс.','DenEsfLMQUZ']];
const wheel=$('#wheel'),sec=$('.reels');
const ws=R.map(([n,t,v,u])=>{const a=document.createElement('a');a.href=`https://www.instagram.com/reel/${u}/`;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',t);a.innerHTML=`<img src="img/r${String(n).padStart(2,'0')}.webp" loading="lazy" alt="">`;wheel.append(a);return a});
let cur=-1;
function turn(){const b=sec.getBoundingClientRect(),p=Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)))*(R.length-1);
  const base=Math.round(p),d0=p-base,q=base+Math.sign(d0)*Math.pow(Math.abs(d0)*2,2.2)/2,h=ws[0].offsetHeight;
  ws.forEach((a,i)=>{const d=i-q,k=Math.abs(d),sg=Math.sign(d);a.style.visibility=k>2.7?'hidden':'visible';
    const y=sg*(k<1?k*h*.8:h*.8+(k-1)*h*.42);
    a.style.transform=`translateY(-50%) translateY(${y}px) translateZ(${-Math.min(k,3)*70}px) rotateX(${-sg*Math.min(k,1.25)*52}deg)`;
    a.style.opacity=mob?Math.max(0,1-k*.62):1;a.style.zIndex=100-Math.round(k*10);a.style.filter=k<.06?'none':`blur(${Math.min(k*2.2,4).toFixed(1)}px) brightness(${(1-Math.min(k,2)*.24).toFixed(2)})`});
  if(base!==cur){cur=base;$('#rn').textContent=R[cur][2];$('#rt').textContent=R[cur][1];$('#ra').href=ws[cur].href;const A=$('#amb').children,o=cur%2;A[o].src=`img/t${String(R[cur][0]).padStart(2,'0')}.webp`;A[o].style.opacity=1;A[1-o].style.opacity=0}}
addEventListener('scroll',()=>requestAnimationFrame(turn),{passive:true});addEventListener('resize',turn);turn();
/* ===== Фраза загорается по словам ===== */
const lt=$('#light');lt.innerHTML=lt.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
function glow(){const b=lt.getBoundingClientRect(),n=lt.children.length,p=(innerHeight*.86-b.top)/(innerHeight*.5);[...lt.children].forEach((w,i)=>w.style.opacity=calm?1:Math.max(.16,Math.min(1,p*(n+1)-i)))}
addEventListener('scroll',()=>requestAnimationFrame(glow),{passive:true});glow();
