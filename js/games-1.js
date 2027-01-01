/* Hawaii Arcade: games 1 to 6 */
/* ---------- 1 Shape Drawing ---------- */
const reg=(n,c=0,r=1)=>Array.from({length:n},(_,i)=>{const a=-Math.PI/2+(i+c)*TAU/n;return[Math.cos(a)*r,Math.sin(a)*r]});
const SHAPES=[['Triangle',3],['Square',4],['Pentagon',5],['Rhombus',4,1],['Hexagon',6],['Heptagon',7],['Octagon',8],['Nonagon',9],['Decagon',10],['Circle',0]];
const ideal=k=>{const[,n,r]=SHAPES[k];return r?[[0,-.58],[1,0],[0,.58],[-1,0]]:n?reg(n,n%2?0:.5):reg(72)};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function resample(p,N){const q=[...p,p[0]];let L=0;for(let i=1;i<q.length;i++)L+=dist(q[i],q[i-1]);const st=L/N,o=[];let d=0,i=1,a=q[0];while(o.length<N&&i<q.length){const s=dist(a,q[i]);if(d+s>=st&&s>0){const t=(st-d)/s;a=[a[0]+(q[i][0]-a[0])*t,a[1]+(q[i][1]-a[1])*t];o.push(a);d=0}else{d+=s;a=q[i++]}}while(o.length<N)o.push(q[0]);return{p:o,L}}
const wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
function judge(raw,k){
 const N=120,{p,L}=resample(raw,N),n=SHAPES[k][1],dev=(q,a,b)=>((q[0]-a[0])*(b[1]-a[1])-(q[1]-a[1])*(b[0]-a[0]))/(dist(a,b)||1);
 if(!n){let cx=0,cy=0;p.forEach(q=>{cx+=q[0]/N;cy+=q[1]/N});const R=p.map(q=>Math.hypot(q[0]-cx,q[1]-cy)),m=R.reduce((a,b)=>a+b)/N;let tilt=0,cur=0,sg=0,pk=0;
  for(let i=0;i<N;i++){const a=p[(i+N-5)%N],b=p[(i+5)%N],q=p[i],t=Math.atan2(b[1]-a[1],b[0]-a[0]),r=Math.atan2(q[1]-cy,q[0]-cx);tilt=Math.max(tilt,Math.abs(90-Math.abs(wrap(t-r))*deg));const d=(R[i]-m)/m,s=Math.sign(d);if(s!==sg){if(pk>.025)cur++;pk=0;sg=s}pk=Math.max(pk,Math.abs(d))}if(pk>.025)cur++;
  return{tilt:Math.round(tilt),curves:cur,uneven:0,fit:reg(72,0,m).map(q=>[q[0]+cx,q[1]+cy])}}
 const C=[];for(let i=0;i<N;i++){C[i]=new Float64Array(N+1);for(let l=2;l<N;l++){const a=p[i],b=p[(i+l)%N];let s=0;for(let j=1;j<l;j++)s+=dev(p[(i+j)%N],a,b)**2;C[i][l]=s}}
 let best=1e18,V;for(let s=0;s<N;s++){let D=new Float64Array(N+1).fill(1e17);D[0]=0;const B=[];for(let e=1;e<=n;e++){const E=new Float64Array(N+1).fill(1e17),b=new Int16Array(N+1);for(let j=e*3;j<=N;j++)for(let i=0;i<=j-3;i++){const c=D[i]+C[(s+i)%N][j-i];if(c<E[j]){E[j]=c;b[j]=i}}B.push(b);D=E}if(D[N]<best){best=D[N];V=[];let j=N;for(let e=n-1;e>=0;e--){j=B[e][j];V.unshift((s+j)%N)}}}
 const dir=[],len=[];let curves=0,bow=0;V.forEach((v,i)=>{const w=V[(i+1)%n],l=(w-v+N)%N,a=p[v],b=p[w],S=[];for(let j=Math.round(l*.12);j<=Math.round(l*.88);j++)S.push(p[(v+j)%N]);let mx=0,my=0;S.forEach(q=>{mx+=q[0]/S.length;my+=q[1]/S.length});let xx=0,yy=0,xy=0;S.forEach(q=>{const x=q[0]-mx,y=q[1]-my;xx+=x*x;yy+=y*y;xy+=x*y});let t=.5*Math.atan2(2*xy,xx-yy);if(Math.cos(t)*(b[0]-a[0])+Math.sin(t)*(b[1]-a[1])<0)t+=Math.PI;dir.push(t);const ln=dist(a,b);len.push(ln);
  let sg=0,pk=0,mxd=0;for(let j=1;j<l;j++){const d=dev(p[(v+j)%N],a,b),s=Math.sign(d);if(s!==sg){if(pk>Math.max(3.5,ln*.025))curves++;pk=0;sg=s}pk=Math.max(pk,Math.abs(d));mxd=Math.max(mxd,Math.abs(d))}if(pk>Math.max(3.5,ln*.025))curves++;bow+=Math.max(0,8*mxd/ln*deg-14)});
 const turn=dir.map((t,i)=>wrap(dir[(i+1)%n]-t)),sg=Math.sign(turn.reduce((a,b)=>a+b))||1,ang=turn.map(t=>180-t*sg*deg);
 const err=f=>ang.reduce((s,a,i)=>s+Math.abs(a-f(i)),0);const tilt=SHAPES[k][2]?Math.min(err(i=>i%2?60:120),err(i=>i%2?120:60)):err(()=>180-360/n);
 const m=len.reduce((a,b)=>a+b)/n,un=Math.max(...len.map(l=>Math.abs(l/m-1)))*100;
 return{tilt:Math.round(tilt+bow),curves,uneven:Math.round(Math.max(0,un-15)),fit:V.map(i=>p[i])}}
function shapeGame(){let lv=0,pts=[],fitP=null,on=false,msg='';const g0={w:600,h:600,
 start(){pts=[];fitP=null;on=false;msg='';this.chips()},
 chips(){ctl(...SHAPES.map((s,i)=>[i+1,()=>{lv=i;begin()},'chip'+(i===lv?' on':''),`Level ${i+1}: ${s[0]}`]))},
 down(x,y){pts=[[x,y]];fitP=null;on=true;msg=''},
 move(x,y){if(on&&dist([x,y],pts.at(-1))>2.5){pts.push([x,y])}},
 up(){if(!on)return;on=false;if(pts.length<8){msg='Draw the whole outline in one stroke';return}const{L}=resample(pts,60);if(L<420){msg='Too small. Draw it bigger!';return}if(dist(pts[0],pts.at(-1))>L*.09){msg='Not closed. End where you started!';return}
  const r=judge(pts,lv),sc=Math.max(0,100-r.tilt-r.curves-r.uneven);fitP=r.fit;const rows=[['Perfect shape',100],[`Tilt: ${r.tilt}°`,-r.tilt],[`Curves: ${r.curves}`,-r.curves]];if(r.uneven)rows.push(['Uneven sides',-r.uneven]);rows.push(['Score',`${sc} / 100`]);
  const nx=lv<9?[[`Next: ${SHAPES[lv+1][0]}`,()=>{lv++;begin()}],['Draw again',begin]]:[['Draw again',begin],['All games',home]];result(sc>=90?'Beautiful!':sc>=60?'Nice drawing!':'Keep practising!',rows,Math.floor(sc/10),nx)},
 draw(g){beach(g,600,600,.16,.6,.1);const s=ideal(lv);text(g,`Level ${lv+1}: ${SHAPES[lv][0]}`,24,34,27,'#4a2410','left','#fff3cf');
  rr(g,478,14,108,108,16,'#fffaf0');g.beginPath();s.forEach(q=>g.lineTo(532+q[0]*40,68+q[1]*40));g.closePath();g.strokeStyle='#1f5130';g.lineWidth=5;g.lineJoin='round';g.stroke();
  hibiscus(g,38,562,30);
  const line=(P,c,w,cl)=>{g.beginPath();P.forEach(q=>g.lineTo(...q));if(cl)g.closePath();g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  if(pts.length>1){line(pts,'#fbe2ad',17);line(pts,'#9a5a20',10)}else if(!msg)text(g,'Draw here in one stroke',300,340,25,'#8a5420');
  if(on)circle(g,...pts[0],9,'#e2364a');if(fitP)line(fitP,'#fffdf0',3,1);
  if(msg)text(g,msg,300,560,23,'#b01c33','center','#fff3cf')}};return g0}

/* ---------- 2 Block Stacking ---------- */
function stackGame(){const cm=24,bh=34,W=600,H=640,base=560;let b,mv,drops,cam,perf,end,tree,flash,ready;
 const sy=i=>base-i*bh+cam;
 return{w:W,h:H,always:true,
 start(){b=[{x:W/2-7.5*cm,w:15*cm}];drops=[];cam=0;perf=0;end=0;tree=0;flash=0;ready=false;this.next()},
 next(){const t=b.at(-1),l=b.length%2;mv={x:l?-t.w*.5:W-t.w*.5,w:t.w,d:l?1:-1,v:190+Math.min(260,b.length*9)}},
 down(){this.press()},
 press(){if(end||!mv)return;const t=b.at(-1),d=mv.x-t.x,i=b.length;
  if(Math.abs(d)<=cm*.2){b.push({x:t.x,w:t.w});perf++;flash=1;beep(700+Math.min(perf,12)*50,.14)}
  else{const x0=Math.max(mv.x,t.x),x1=Math.min(mv.x+mv.w,t.x+t.w);if(x1<=x0){drops.push({x:mv.x,w:mv.w,y:sy(i),v:0,i});mv=null;end=1;beep(150,.4,'sawtooth');return}
   b.push({x:x0,w:x1-x0});drops.push({x:d>0?x1:mv.x,w:mv.w-(x1-x0),y:sy(i),v:0,i});beep(320,.08);if(x1-x0<=cm){mv=null;end=1;return}}
  this.next()},
 update(dt){const low=tree&&innerWidth<1000,want=Math.max(0,b.length*bh-(base-370))-(low?150:0);cam+=(want-cam)*Math.min(1,dt*6);flash=Math.max(0,flash-dt*1.6);
  for(const q of drops){q.v+=1500*dt;q.y+=q.v*dt}drops=drops.filter(q=>q.y<H+60);
  if(!running&&!end)return;if(mv&&running){mv.x+=mv.d*mv.v*dt;if(mv.x<-mv.w*.6)mv.d=1;if(mv.x>W-mv.w*.4)mv.d=-1}
  if(end){end+=dt;if(end>1.5){if(!tree)beep(520,.3);tree=Math.min(1,tree+dt*1.2)}if(tree===1&&end>3&&!ready){ready=true;const n=b.length-1;result('Island complete!',[['Blocks stacked',n],[`${n} blocks × 2`,n*2+' C'],['Full overlaps × 1',perf+' C']],n*2+perf)}}},
 draw(g){g.fillStyle='#ffc531';g.fillRect(0,0,W,H);if(cam<0){g.fillStyle='#dfa04b';g.fillRect(0,H/2,W,H/2)}g.save();g.translate(0,cam<0?cam:Math.min(cam*.35,H*.5));beach(g,W,H,.72,.66,.5);g.restore();
  b.forEach((q,i)=>{const y=sy(i);if(y<H+40)sandBlock(g,q.x,y,q.w,bh,i)});drops.forEach(q=>sandBlock(g,q.x,q.y,q.w,bh,q.i));
  if(mv)sandBlock(g,mv.x,sy(b.length),mv.w,bh,b.length);const t=b.at(-1),ty=sy(b.length-1);
  if(tree){const e=1-(1-tree)**3*Math.cos(tree*9);drawPalm(g,t.x+t.w/2,ty+4,.95*e)}
  if(flash){g.globalAlpha=Math.min(1,flash*1.5);text(g,'Full overlap! +1 C',W/2,ty-70-(1-flash)*30,30,'#e2364a','center','#fffaf0');g.globalAlpha=1}
  text(g,`Blocks ${b.length-1}`,22,34,28,'#4a2410','left','#fff3cf');text(g,`Width ${(t.w/cm).toFixed(1)} cm`,W-22,34,24,'#4a2410','right','#fff3cf');ruler(g,22,68,cm)}}}

/* ---------- 3 Ball Merge ---------- */
function mergeGame(){const W=480,H=660,cm=14,L=30,R=450,T=150,B=636,rad=n=>Math.min(95,13+6*n),pick=()=>1+Math.floor(Math.random()*3);let a,x,n,nx,cool,pops,done,why,snd=0;
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* a hit squashes the ball along the line of impact, then it wobbles back */
 const squash=(b,v,ang)=>{const q=Math.min(.26,v*.045);if(q>(b.sq||0)*Math.exp(-(b.st||0)*6)){b.sq=q;b.sa=ang;b.st=0}};
 const thud=(v,X,Y)=>{if(v<2)return;if(pops.length<24)pops.push({x:X,y:Y,t:0,hit:1,v});const now=performance.now();if(now-snd>70){snd=now;beep(150+Math.random()*50,.07,'sine',Math.min(.14,v*.025))}};
 return{w:W,h:H,start(){a=[];x=W/2;n=pick();nx=pick();cool=0;pops=[];done=0},
 down(px){x=px},move(px){x=px},up(px){x=px;this.press()},arrow(k){if(k==='ArrowLeft')x-=22;if(k==='ArrowRight')x+=22;x=clamp(x,L,R);if(k==='ArrowDown')this.press()},
 press(){if(cool>0||done)return;const r=rad(n),q=clamp(x,L+r,R-r)+rnd(-.5,.5);a.push({x:q,y:96,px:q,py:94,n,r,age:0,hi:0});n=nx;nx=pick();cool=.45;beep(420,.05);if(a.length>=100){done=.01;why='100 balls!'}},
 update(dt){cool-=dt;pops=pops.filter(p=>(p.t+=dt)<.5);if(done){done+=dt;if(done>.8){const s=a.reduce((q,b)=>q+b.n,0);result(why,[['Balls in the box',a.length],['Biggest ball',Math.max(...a.map(b=>b.n))],['Sum of all numbers',s],[`${s} × 2`,s*2+' C']],s*2)}return}
  const S=4,h=dt/S;for(let s=0;s<S;s++){for(const b of a){let vx=(b.x-b.px)*.994,vy=(b.y-b.py)*.997;const m=9;vx=clamp(vx,-m,m);vy=clamp(vy,-m,m);b.px=b.x;b.py=b.y;b.x+=vx;b.y+=vy+1500*h*h}
   for(let k=0;k<4;k++){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j],dx=q.x-p.x,dy=q.y-p.y,rr=p.r+q.r;if(Math.abs(dx)>rr||Math.abs(dy)>rr)continue;const d=Math.hypot(dx,dy)||.01;if(d<rr){const mp=p.r*p.r,mq=q.r*q.r,M=mp+mq,nx=dx/d,ny=dy/d,v=-((q.x-q.px-p.x+p.px)*nx+(q.y-q.py-p.y+p.py)*ny);
      if(v>0){const hard=!k&&v>.7,j=v*(hard?1.5:1)/M;p.px+=nx*j*mq;p.py+=ny*j*mq;q.px-=nx*j*mp;q.py-=ny*j*mp;if(hard){const an=Math.atan2(ny,nx);squash(p,v*1.3*Math.sqrt(mq/M),an);squash(q,v*1.3*Math.sqrt(mp/M),an);thud(v,p.x+nx*p.r,p.y+ny*p.r)}}
      /* push apart without adding speed, so a merge never fires balls out of the box */
      const o=(rr-d)*.8/M,ax=nx*o*mq,ay=ny*o*mq,bx=nx*o*mp,by=ny*o*mp;p.x-=ax;p.px-=ax;p.y-=ay;p.py-=ay;q.x+=bx;q.px+=bx;q.y+=by;q.py+=by}}
    for(const b of a){const wx=clamp(b.x,L+b.r,R-b.r);if(wx!==b.x){const v=b.x-b.px;b.x=wx;b.px=wx+(Math.abs(v)>.7?v*.5:0);if(Math.abs(v)>.7)squash(b,Math.abs(v),0)}if(b.y<b.r+44){b.y=b.r+44;b.py=b.y}if(b.y>B-b.r){const v=b.y-b.py;b.y=B-b.r;b.px+=(b.x-b.px)*.05;b.py=b.y+(v>.9?v*.38:0);if(v>.9){squash(b,v,Math.PI/2);thud(v,b.x,B)}}}}}
  let hit=true;while(hit){hit=false;o:for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.n===q.n&&Math.hypot(p.x-q.x,p.y-q.y)-p.r-q.r<=cm){const X=(p.x+q.x)/2,Y=(p.y+q.y)/2,m=p.n+1,r=rad(m);a.splice(j,1);a.splice(i,1);const cx=clamp(X,L+r,R-r),cy=Math.min(Y,B-r);for(const z of a){const ex=z.x-cx,ey=z.y-cy,ed=Math.hypot(ex,ey)||1,gap=ed-r-z.r;if(gap<46){const f=1.2*(1-Math.max(0,gap)/46)*Math.min(1.3,r/z.r);z.px-=ex/ed*f;z.py-=ey/ed*f;squash(z,f*3,Math.atan2(ey,ex))}}
    a.push({x:cx,y:cy,px:cx,py:cy,n:m,r:Math.max(p.r,q.r),R:r,age:.5,hi:0,sq:.24,sa:Math.PI/2,st:0});pops.push({x:cx,y:cy,r,t:0});beep(260+m*60,.12);hit=true;break o}}}
  for(const b of a){if(b.R){b.r=Math.min(b.R,b.r+dt*60);if(b.r===b.R)b.R=0}b.age+=dt;b.st=(b.st||0)+dt;/* full only when a ball RESTS on others above the line; bouncing or flying balls never count */
   const over=b.age>1&&b.y-b.r<T,rest=over&&Math.hypot(b.x-b.px,b.y-b.py)<.4&&a.some(z=>z!==b&&z.y>b.y&&Math.hypot(z.x-b.x,z.y-b.y)<z.r+b.r+2);b.hi=rest?b.hi+dt:over?Math.max(0,b.hi-dt*2):0;if(b.hi>1.3){done=.01;why='The box is full!'}}},
 draw(g){beach(g,W,H,.5,.6,.5);g.fillStyle='#fffaf0c8';g.fillRect(L,T-10,R-L,B-T+10);g.strokeStyle='#7d4c22';g.lineWidth=14;g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(L-7,T-14);g.lineTo(L-7,B+7);g.lineTo(R+7,B+7);g.lineTo(R+7,T-14);g.stroke();
  g.strokeStyle='#e2364a';g.lineWidth=3;g.setLineDash([10,9]);g.beginPath();g.moveTo(L,T);g.lineTo(R,T);g.stroke();g.setLineDash([]);
  if(!done){const r=rad(n),q=clamp(x,L+r,R-r);g.strokeStyle='#4a241040';g.lineWidth=2;g.beginPath();g.moveTo(q,96+r);g.lineTo(q,B);g.stroke();g.globalAlpha=cool>0?.4:1;ball(g,q,96,r,n);g.globalAlpha=1}
  for(const b of a){const w=calm||!b.sq?0:b.sq*Math.exp(-b.st*6)*Math.cos(b.st*26);if(Math.abs(w)<.004){ball(g,b.x,b.y,b.r,b.n);continue}g.save();g.translate(b.x,b.y);g.rotate(b.sa);g.scale(1-w,1+w*.8);g.rotate(-b.sa);ball(g,0,0,b.r,b.n);g.restore()}for(const p of pops){if(p.hit){const q=p.t*2;g.globalAlpha=1-q;for(let i=0;i<6;i++){const h=i*TAU/6+p.x,d=6+q*(14+p.v*5);circle(g,p.x+Math.cos(h)*d,p.y+Math.sin(h)*d,(1-q)*4.5,i%2?'#ffc62e':'#fffef0')}g.globalAlpha=1;continue}g.strokeStyle=`rgba(255,198,46,${1-p.t*2})`;g.lineWidth=7;g.beginPath();g.arc(p.x,p.y,p.r+p.t*60,0,TAU);g.stroke()}
  text(g,`Sum ${a.reduce((s,b)=>s+b.n,0)}`,18,28,24,'#4a2410','left','#fff3cf');text(g,`Balls ${a.length} / 100`,W/2-8,28,20,'#4a2410','center','#fff3cf');text(g,'Next',W-62,28,20,'#4a2410','right','#fff3cf');ball(g,W-32,30,20,nx);ruler(g,20,56,cm)}}}

/* ---------- 4 Line Connect: 10 x 10 squares, dots on the 11 x 11 corners ---------- */
const PAIR=['#d81e3a','#1f6f3a','#1c6fb5','#e07a00','#7b3fa8','#d6338a','#0b8a8f','#7a4418','#4d5b12','#33366e'];
/* Puzzle Bot: the date is its seed, so it releases one new board per day, the same one for every player */
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bot={
 rng(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},
 number:k=>Math.round((Date.parse(k)-Date.parse('2026-12-31'))/864e5)+1,
 valid(P){const u=new Set;return P.length===10&&P.every(w=>w.every((c,i)=>{if(u.has(c))return false;u.add(c);if(!i)return true;const d=Math.abs(c-w[i-1]);return d===11||d===1&&(c/11|0)===(w[i-1]/11|0)}))},
 level(P){const q=P.map(w=>[w[0],w.at(-1)].map(c=>[c%11,c/11|0])),o=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));let s=0;q.forEach(([a,b],i)=>{s+=P[i].length-1-Math.abs(a[0]-b[0])-Math.abs(a[1]-b[1]);if(P[i].length>2&&Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<2)s-=9;for(let j=i+1;j<10;j++){const[c,d]=q[j];if(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)s+=5}});return s},
 release(k){const R=this.rng('hawaii-'+k);let best=null,top=-1e9;for(let i=0;i<60;i++){const P=newBoard(R);if(!this.valid(P))continue;const v=this.level(P);if(v>top){top=v;best=P}}return best},
 next(){const n=new Date,m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),s=Math.max(0,Math.floor((m-n)/1000));return`${s/3600|0}h ${String((s/60|0)%60).padStart(2,'0')}m ${String(s%60).padStart(2,'0')}s`},
 face:'<svg viewBox="0 0 90 80" width="84" height="75" style="display:block;margin:0 auto 6px"><path d="M45 18V8" stroke="#4a2410" stroke-width="4"/><circle cx="45" cy="7" r="6" fill="#e2364a"/><rect x="12" y="18" width="66" height="48" rx="15" fill="#1f8fa3"/><rect x="20" y="28" width="50" height="26" rx="10" fill="#fffaf0"/><circle cx="35" cy="40" r="6" fill="#4a2410"/><circle cx="55" cy="40" r="6" fill="#4a2410"/><path d="M3 34v16M87 34v16" stroke="#ffc62e" stroke-width="7" stroke-linecap="round"/><path d="M28 72h34" stroke="#1f5130" stroke-width="8" stroke-linecap="round"/></svg>'};
function newBoard(R){const M=11;for(;;){const used=new Set,P=[];let tries=0;while(P.length<10&&tries++<400){let c=Math.floor(R()*121);if(used.has(c))continue;const want=6+Math.floor(R()*9),w=[c],me=new Set(w);let d=-1;while(w.length<want){const X=c%M,Y=c/M|0,o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b],i)=>({i,x:X+a,y:Y+b})).filter(q=>q.x>=0&&q.y>=0&&q.x<M&&q.y<M).map(q=>({...q,c:q.y*M+q.x})).filter(q=>!used.has(q.c)&&!me.has(q.c)&&![1,-1,M,-M].some(k=>{const z=q.c+k;return z!==c&&me.has(z)&&!(Math.abs(k)===1&&(z/M|0)!==q.y)}));if(!o.length)break;const s=o.find(q=>q.i===d),q=s&&R()<.6?s:o[Math.floor(R()*o.length)];d=q.i;c=q.c;w.push(c);me.add(c)}
   if(w.length<5)continue;w.forEach(q=>used.add(q));P.push(w)}if(P.length===10)return P}}
function lineGame(){const M=11,S=50,O=50,Y0=76;let sol,ends,path,act,day,el=0,lt=0,sv=0,L;const xy=c=>[O+c%M*S,Y0+(c/M|0)*S];
 const near=(x,y,lim=99)=>{const X=clamp(Math.round((x-O)/S),0,10),Y=clamp(Math.round((y-Y0)/S),0,10),c=Y*M+X,[a,b]=xy(c);return Math.hypot(a-x,b-y)<lim?c:-1};
 const owner=c=>{for(let i=0;i<10;i++)if(path[i].includes(c))return i;return ends.findIndex(e=>e.includes(c))};
 const linked=i=>path[i].length>1&&ends[i].includes(path[i][0])&&ends[i].includes(path[i].at(-1));
 const reward=s=>s>=1200?10:1000/2**Math.floor(s/300);const clock=s=>`${s/60|0}:${String((s|0)%60).padStart(2,'0')}`;
 return{w:600,h:620,start(){const k=dayKey();if(day!==k){day=k;sol=bot.release(k);ends=sol.map(p=>[p[0],p.at(-1)]);if(save.line?.day!==k)save.line={day:k,el:0,path:[],done:false};L=save.line;el=L.el||0;path=ends.map((e,i)=>Array.isArray(L.path?.[i])?[...L.path[i]]:[])}act=-1;lt=performance.now();if(L.done)running=false;
   this.lead=bot.face+`<p style="margin-bottom:10px"><b>Puzzle Bot released No. ${bot.number(day)} today.</b>${el>1?` Your clock is at ${clock(el)}.`:''}</p>`;
   ctl(['Clear all lines',()=>{if(running)path=path.map(()=>[])}])},
 keep(all){if(L.done)return;L.el=el;L.path=path;all?store():local()},leave(){this.keep(true)},
 intro(){if(!L.done)return false;panel(`<h3>Solved for today!</h3>${bot.face}${calc([['Puzzle',`No. ${bot.number(day)}`],['Your time',clock(el)]])}<p style="margin-bottom:14px">Puzzle Bot releases the next one at midnight.</p>`,[['All games',home],['Avatar shop',shop]],true);return true},
 update(){const n=performance.now();el+=(n-lt)/1000;lt=n;if(n-sv>2000){sv=n;this.keep()}},
 down(x,y){const c=near(x,y,30);if(c<0)return;const i=owner(c);if(i<0)return;act=i;const k=path[i].indexOf(c);if(ends[i].includes(c)&&(k<=0||linked(i)))path[i]=[c];else if(k>=0)path[i].length=k+1},
 move(x,y){if(act<0)return;const p=path[act],t=near(x,y);for(let g=0;g<24;g++){const c=p.at(-1);if(c===t)return;const k=p.indexOf(t);if(k>=0){p.length=k+1;return}if(p.length>1&&ends[act].includes(c))return;const X=c%M,Y=c/M|0,dx=t%M-X,dy=(t/M|0)-Y,o=[];if(dx)o.push([Math.abs(dx),c+Math.sign(dx)]);if(dy)o.push([Math.abs(dy),c+Math.sign(dy)*M]);o.sort((a,b)=>b[0]-a[0]);const q=o.find(([,z])=>{const w=owner(z);return(w<0||w===act)&&!p.includes(z)});if(!q)return;p.push(q[1]);beep(300+p.length*16,.03,'triangle',.05);if(linked(act)){beep(760,.15);return}}},
 up(){act=-1;if(ends.every((_,i)=>linked(i))){const s=el;L.el=s;L.path=path;L.done=true;store();result('All 10 pairs connected!',[['Your time',clock(s)],['Under 5 minutes','1,000 C'],['Each extra 5 minutes','÷ 2'],['20 minutes or more','10 C'],['Next puzzle in',bot.next()]],reward(s),[['Avatar shop',shop],['All games',home]])}},
 draw(g){beach(g,600,620,.1,.6,.1);rr(g,22,48,556,556,16,'#fffaf0');g.strokeStyle='#e6c893';g.lineWidth=2;g.beginPath();for(let i=0;i<M;i++){g.moveTo(O+i*S,Y0);g.lineTo(O+i*S,Y0+500);g.moveTo(O,Y0+i*S);g.lineTo(O+500,Y0+i*S)}g.stroke();for(let c=0;c<121;c++)circle(g,...xy(c),4,'#c9a062');
  const s=el;if(!running&&!L.done){text(g,'Press Play to see today’s dots',300,326,26,'#8a5420');return}
  path.forEach((p,i)=>{if(p.length<2)return;g.beginPath();p.forEach(c=>g.lineTo(...xy(c)));g.strokeStyle=PAIR[i];g.lineWidth=13;g.lineCap=g.lineJoin='round';g.stroke()});
  ends.forEach((e,i)=>e.forEach(c=>{const[x,y]=xy(c);if(linked(i)){circle(g,x,y,21,'#ffc62e')}circle(g,x,y,17,PAIR[i]);text(g,i+1,x,y+1,18,'#fff')}));
  text(g,clock(s),24,26,28,'#4a2410','left','#fff3cf');text(g,`${ends.filter((_,i)=>linked(i)).length} / 10 pairs`,300,26,23,'#4a2410','center','#fff3cf');text(g,L.done?`Next in ${bot.next()}`:`Now worth ${num(reward(s))} C`,578,26,L.done?18:22,'#b01c33','right','#fff3cf')}}}

/* ---------- 5 Perfect Stop ---------- */
function stopGame(){let tg,t0,n,end,pn;return{w:600,h:560,always:true,
 start(){tg=71+Math.floor(Math.random()*30);t0=performance.now();n=0;pn=0;end=0;ctl(['STOP',()=>this.press(),'btn'])},
 down(){this.press()},press(){if(!running||end)return;this.tickN();this.fin()},
 tickN(){n=Math.floor((performance.now()-t0)/200)},
 fin(){end=1;const d=Math.abs(n-tg);beep(d?240:990,.3);running=false;const me=this;setTimeout(()=>{if(G!==me)return;result(d?d<4?'So close!':'Missed the wave':'Perfect stop!',[['Target',tg],['You stopped at',n],['Starting prize','100 C'],[`${d} away × 5`,(d?'−':'')+d*5+' C']],Math.max(0,100-d*5))},650)},
 update(){if(end||!running)return;this.tickN();if(n!==pn){pn=n;beep(n%5?300:380,.03,'triangle',.05)}if(n>=tg+20)this.fin()},
 draw(g){beach(g,600,560,.68,.5,.55);const X=300,Y=250;circle(g,X,Y,150,'#fff6c890');circle(g,X,Y,128,'#fffef0');g.strokeStyle='#e2364a';g.lineWidth=14;g.lineCap='round';g.beginPath();g.arc(X,Y,138,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,n/tg)+.001);g.stroke();text(g,n,X,Y+6,120,end&&n===tg?'#1f7a3e':'#4a2410');
  rr(g,170,18,260,66,33,'#1f5130');text(g,`Target ${tg}`,300,53,38,'#fff');drawPalm(g,82,520,1.05);drawPalm(g,540,535,.8);hibiscus(g,300,505,34)}}}

/* ---------- 6 Bridge Builder ---------- */
function bridgeGame(){const W=720,H=540,cm=20,GY=360;let gap,x0,len,st,t,rot,px,over,total,wins,fall,note,noteT,fade;
 const lay=()=>{gap=Math.round(rnd(7,20)*10)/10;x0=130;len=0;st='wait';t=0;rot=0;px=x0-34;fall=0;fade=0};
 return{w:W,h:H,_gap:()=>gap,start(){total=0;wins=0;note='';noteT=0;lay()},
 down(){this.press()},up(){this.release()},press(){if(st==='wait')st='grow'},release(){if(st==='grow'){st='tip';t=0}},
 lose(why){const s=total;pay(0);result('Splash!',[[why,''],['Bridges crossed',wins]],s,[['Try again',begin],['All games',home]],true)},
 update(dt){noteT=Math.max(0,noteT-dt);const near=x0+gap*cm;
  if(st==='grow'){len=Math.min(26,len+dt*8);beep(180+len*22,.03,'sine',.03);if(len>=26)this.release()}
  else if(st==='tip'){t+=dt*2.2;rot=Math.min(1,t*t);over=len-gap;if(rot>=1){beep(130,.15);if(over<0){st='drop';t=0;}else{st='walk'}}}
  else if(st==='drop'){t+=dt;rot=1+Math.min(.55,t*1.4);px=Math.min(x0+8,px+dt*130);if(px>=x0+8)fall+=dt*520;if(t>1.5)this.lose(`Too short by ${(-over).toFixed(1)} cm`)}
  else if(st==='walk'){px+=dt*170;if(over>=5&&px>near-30){st='slip';t=0;beep(140,.4,'sawtooth')}else if(px>near+36){st='won';t=0;const k=Math.floor(over/.5+1e-6),c=150-10*k;total+=c;wins++;pay(c);note=k?`${over.toFixed(1)} cm over: +${c} C`:`Perfect! +${c} C`;noteT=2.2}}
  else if(st==='slip'){t+=dt;fall+=dt*520;if(t>1.2)this.lose(`${over.toFixed(1)} cm over the wall (limit: under 5 cm)`)}
  else if(st==='won'){t+=dt;px+=dt*170;if(t>1.7)lay()}},
 draw(g){beach(g,W,H,.62,.55,1);const near=x0+gap*cm;
  g.fillStyle='#8fc4a8';g.fillRect(0,478,W,H);g.fillStyle='#fffdf0';for(let i=0;i<9;i++){g.beginPath();g.ellipse(((i*97+tick*22)%(W+80))-40,490+i%3*16,34,3,0,0,TAU);g.fill()}
  const wall=(a,b,s)=>{g.beginPath();g.moveTo(a,GY);g.lineTo(b,GY);if(s>0){g.lineTo(b-34,H);g.lineTo(a,H)}else{g.lineTo(b,H);g.lineTo(a+34,H)}g.closePath();const q=g.createLinearGradient(0,GY,0,H);q.addColorStop(0,'#c98a3e');q.addColorStop(1,'#8d5523');g.fillStyle=q;g.fill();rr(g,a,GY,b-a,14,5,'#f5cf8a')};
  if(st==='drop')this.bridge(g);
  wall(-20,x0,1);wall(near,W+20,-1);drawPalm(g,34,GY+5,.85);if(near<W-120)drawPalm(g,W-46,GY+5,1);
  if(st!=='drop')this.bridge(g);
  const onB=(st==='walk'||st==='slip'||st==='won')&&px>x0-6&&px<x0+len*cm;g.save();if(fall>0)g.beginPath(),g.rect(0,0,W,500),g.clip();person(g,px,GY+fall-(onB?14:0),st==='walk'||st==='won'||(st==='drop'&&!fall)?tick*16:0);g.restore();
  rr(g,14,12,190,42,21,'#fffaf0');text(g,`Bridges ${wins}`,109,34,22);text(g,`This run ${total} C`,W-20,34,24,'#4a2410','right','#fff3cf');
  if(st==='wait')text(g,'Hold to grow the palm trunk, let go to drop it',W/2,H*.2,23,'#4a2410','center','#fff3cf');if(st==='grow')text(g,`${len.toFixed(1)} cm`,x0+24,GY-24,24,'#4a2410','left','#fff3cf');
  if(noteT)text(g,note,W/2,H*.24,36,'#e2364a','center','#fffaf0');ruler(g,22,72,cm)},
 bridge(g){if(!len)return;g.save();g.translate(x0,GY);g.rotate((rot-1)*Math.PI/2);log(g,len*cm,14);g.translate(len*cm,-7);g.rotate(Math.PI/2);g.scale(.3,.3);for(const[a,l,d]of[[-2.6,88,30],[-.5,88,30],[-1.9,72,10],[-1.2,72,10]])frond(g,l,a,d);g.restore()}}}

/* ---------- catalogue ---------- */
GAMES.push(
{id:'shape',set:'Build and draw',name:'Shape Drawing',tag:'10 shapes, one stroke each',make:shapeGame,rules:['Draw the shape shown in one stroke and close it. Any size works.','Your score starts at 100. Lose 1 for every degree of tilt and 1 for every curve in a side.','Very uneven sides lower the score too.','A score of 90 earns 9 C: 1 C for every 10.'],
 art(g){beach(g,320,180,.3,.75,.2);g.lineJoin='round';for(const[s,x,y,r]of[[ideal(0),66,122,38],[ideal(4),160,112,42],[ideal(9),256,118,36]])for(const[c,w]of[['#fbe2ad',13],['#9a5a20',7]]){g.beginPath();s.forEach(q=>g.lineTo(x+q[0]*r,y+q[1]*r));g.closePath();g.strokeStyle=c;g.lineWidth=w;g.stroke()}}},
{id:'stack',set:'Build and draw',name:'Block Stacking',tag:'Build a sandy tower',make:stackGame,rules:['The first block is 15 cm wide. Tap to drop the next one.','Whatever hangs over the edge falls off, and the next block is that much shorter.','Each block earns 2 C. A full overlap earns 1 C more.','The tower ends when the top is 1 cm or less, or you miss. Then a palm tree is planted on top!'],
 art(g){beach(g,320,180,.7,.8,.5);[[70,170],[78,150],[92,124],[100,104]].forEach(([x,w],i)=>sandBlock(g,x,146-i*24,w,24,i));drawPalm(g,152,76,.34)}},
{id:'merge',set:'Luck and wits',name:'Ball Merge',tag:'Same numbers join up',make:mergeGame,rules:['Balls numbered 1 to 3 come at random. Slide to aim, let go to drop.','Two balls with the same number merge into the next number when they are 1 cm apart or closer.','The game ends when balls pile up and rest above the red line, or at 100 balls. Bouncing balls do not count.','You earn the sum of every number in the box × 2 in C.'],
 art(g){beach(g,320,180,.6,.2,.4);[[60,138,30,2],[126,130,38,4],[206,122,46,6],[270,142,28,1],[164,62,24,3],[266,88,24,3]].forEach(b=>ball(g,...b))}},
{id:'line',set:'Luck and wits',name:'Line Connect',tag:'A new puzzle every day',make:lineGame,rules:['One new puzzle a day. Your clock starts when you press Play and pauses if you leave.','Connect all 10 matching pairs on the 10 × 10 board. Lines may not overlap or touch.','Drag from a numbered dot along the grid. Drag back to undo.','Under 5 minutes earns 1,000 C. The prize halves with every extra 5 minutes, and 20 minutes or more earns 10 C.'],
 art(g){g.fillStyle='#fffaf0';g.fillRect(0,0,320,180);g.strokeStyle='#e6c893';g.lineWidth=2;g.beginPath();for(let i=0;i<9;i++){g.moveTo(i*40,0);g.lineTo(i*40,180)}for(let i=0;i<5;i++){g.moveTo(0,20+i*35);g.lineTo(320,20+i*35)}g.stroke();[[0,[[40,20],[40,125],[120,125]]],[2,[[80,55],[160,55],[160,125],[240,125]]],[3,[[120,20],[280,20],[280,90]]],[1,[[40,160],[280,160]]]].forEach(([k,p])=>{g.beginPath();p.forEach(q=>g.lineTo(...q));g.strokeStyle=PAIR[k];g.lineWidth=9;g.lineCap=g.lineJoin='round';g.stroke();[p[0],p.at(-1)].forEach(q=>{circle(g,...q,13,PAIR[k]);text(g,k+1,q[0],q[1]+1,15,'#fff')})})}},
{id:'stop',set:'Action',name:'Perfect Stop',tag:'Freeze on the target',make:stopGame,rules:['You get a target number, always above 70.','Numbers race by, 5 every second. Press STOP right on the target.','An exact stop earns 100 C.','Each number you are off costs 5 C.'],
 art(g){beach(g,320,180,.75,.5,.5);circle(g,160,88,66,'#fffef0');g.strokeStyle='#e2364a';g.lineWidth=8;g.lineCap='round';g.beginPath();g.arc(160,88,70,-Math.PI/2,3.6);g.stroke();text(g,'77',160,92,62);drawPalm(g,44,172,.55);drawPalm(g,284,176,.45)}},
{id:'bridge',set:'Build and draw',name:'Bridge Builder',tag:'Cross on a palm trunk',make:bridgeGame,rules:['Press and hold to grow a palm trunk. Let go and it drops across the gap.','Too short fails. Resting 5 cm or more on the far wall fails too.','A perfect bridge earns 150 C. Every 0.5 cm extra costs 10 C.','Keep crossing until you fall. You keep every C you earned.'],
 art(g){beach(g,320,180,.6,.6,1);g.fillStyle='#b57935';g.beginPath();g.moveTo(0,110);g.lineTo(96,110);g.lineTo(78,180);g.lineTo(0,180);g.moveTo(320,110);g.lineTo(224,110);g.lineTo(242,180);g.lineTo(320,180);g.fill();rr(g,0,110,96,8,3,'#f5cf8a');rr(g,224,110,96,8,3,'#f5cf8a');g.save();g.translate(84,111);log(g,156,10);g.restore();person(g,122,102,1);drawPalm(g,284,112,.42)}});
