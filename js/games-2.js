/* Hawaii Arcade: games 7 to 15 */
/* ---------- shared vacation sprites ---------- */
const hud=(g,W,l,r,c)=>{if(l!=null)text(g,l,18,26,23,'#4a2410','left','#fff3cf');if(r!=null)text(g,r,W-18,26,23,'#4a2410','right','#fff3cf');if(c!=null)text(g,c,W/2,26,23,'#b01c33','center','#fff3cf')};
const clock=s=>`${Math.max(0,s)/60|0}:${String((Math.max(0,s)|0)%60).padStart(2,'0')}`;
const stopBtn=f=>['Stop and collect',()=>{if(running){fairBot.quit=true;f()}},'btn'];
const mark=c=>{pay(c);if(c>(save.best[cur.id]||0)){save.best[cur.id]=c;store()}};
const ell=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const poly=(g,c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach(q=>g.lineTo(...q));g.closePath();g.fill()};
const stroke=(g,c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()};
/* little splashes used by many games */
const burst=(L,x,y,c,n=9,v=150)=>{for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.3,1)*v;L.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-50,t:0,c,r:rnd(3,7)})}};
const puffs=(L,dt)=>{for(const p of L){p.t+=dt*1.7;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt}return L.filter(p=>p.t<1)};
const drawPuffs=(g,L)=>{for(const p of L)circle(g,p.x,p.y,p.r*(1-p.t),p.c)};
/* beach seen from above */
function sandTop(g,w,h,flat){const c=scenes['top'+[w,h,!!flat]]??=make(w,h,g=>{let q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#f8d796');q.addColorStop(1,'#e9b868');if(flat)q='#f1c983';g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<w*h/500;i++)circle(g,rnd(0,w),rnd(0,h),rnd(.6,1.7),i%2?'#fff0c4':'#cf9a4e');for(let i=0;i<w*h/42000;i++){const x=rnd(20,w-20),y=rnd(20,h-20);g.save();g.translate(x,y);g.rotate(rnd(0,TAU));if(i%2)for(let k=0;k<5;k++){g.rotate(TAU/5);ell(g,6,0,7,3,'#f58a5a')}else for(let k=-2;k<=2;k++)ell(g,k*3,-Math.abs(k)*-1,2,7,'#fff6e6',k*.3);g.restore()}});g.drawImage(c,0,0,w,h)}
/* snowy top of Mauna Kea, the island's own ski hill */
function snowTop(g,w,h){const c=scenes['snow'+[w,h]]??=make(w,h,g=>{const q=g.createLinearGradient(0,0,0,h*.45);q.addColorStop(0,'#ffb347');q.addColorStop(1,'#ffe9b0');g.fillStyle=q;g.fillRect(0,0,w,h);circle(g,w*.78,h*.17,34,'#fffef0');ell(g,w*.25,h*.5,w*.5,h*.16,'#e9a75a');ell(g,w*.9,h*.5,w*.5,h*.2,'#d98f48');const s=g.createLinearGradient(0,h*.36,0,h);s.addColorStop(0,'#ffffff');s.addColorStop(1,'#cfe6ef');g.fillStyle=s;g.beginPath();g.moveTo(0,h*.42);g.bezierCurveTo(w*.3,h*.33,w*.6,h*.47,w,h*.37);g.lineTo(w,h);g.lineTo(0,h);g.fill();for(let i=0;i<60;i++)ell(g,rnd(0,w),rnd(h*.5,h),rnd(8,30),2,'#b9d8e6')});g.drawImage(c,0,0,w,h)}
/* animal heads. ear: long, point, round, flap, side, horn, none */
const CRIT={rabbit:['#f7eee2','long','#f5a9a0'],quokka:['#b98255','round','#5a3a22'],parrotfish:['#35b8a6','none','#ff7f66'],tortoise:['#79a94f','none','#3c5a2a'],cow:['#fbf3e6','side','#f5a9a0'],elephant:['#93a8b8','flap','#7c91a1'],giraffe:['#f2bd4b','horn','#a5682a'],lion:['#f2b648','round','#6a3414'],tiger:['#f59a34','round','#3a2114'],shark:['#6f93ab','none','#3b5567'],fox:['#ef7b32','point','#3a2114'],mole:['#705549','none','#f08f86'],goat:['#efe6d6','horn','#8b7355']};
function critter(g,x,y,r,kind){const[c,e,n]=CRIT[kind];g.save();g.translate(x,y);g.scale(r/30,r/30);g.lineCap='round';
 if(kind==='lion')for(let i=0;i<14;i++){const a=i*TAU/14;circle(g,Math.cos(a)*29,Math.sin(a)*29,9,'#a85a1e')}
 if(kind==='shark'){poly(g,c,[-10,-20],[4,-50],[16,-20]);ell(g,-30,10,12,6,c,-.6);ell(g,30,10,12,6,c,.6)}
 if(kind==='parrotfish'){poly(g,'#ffc62e',[-12,-22],[0,-42],[16,-22]);ell(g,-30,4,11,7,'#ff7f66',.5);ell(g,30,4,11,7,'#ff7f66',-.5)}
 for(const k of[-1,1]){if(e==='long'){ell(g,k*11,-40,8,24,c,k*.16);ell(g,k*11,-40,4,17,n,k*.16)}if(e==='point'){poly(g,c,[k*27,-8],[k*25,-44],[k*6,-26]);poly(g,n,[k*23,-26],[k*24,-38],[k*15,-29])}if(e==='round'){circle(g,k*21,-22,10,c);circle(g,k*21,-22,5,'#00000030')}if(e==='flap'){ell(g,k*34,-3,19,26,c);ell(g,k*34,-3,12,18,'#c9a7ad')}if(e==='side'||e==='horn')ell(g,k*32,-10,12,6,c,k*-.3);if(e==='horn'||kind==='cow'){stroke(g,kind==='goat'?n:'#b98b4a',6,[k*9,-24],[k*12,-41]);circle(g,k*12,-42,4.5,kind==='giraffe'?n:'#b98b4a')}}
 circle(g,0,0,30,c);
 if(kind==='tiger')for(const[a,b,d,f]of[[-5,-28,-3,-17],[5,-28,3,-17],[0,-29,0,-15],[-29,-4,-18,-2],[29,-4,18,-2],[-27,8,-17,7],[27,8,17,7]])stroke(g,n,4,[a,b],[d,f]);
 if(kind==='giraffe')for(const[a,b]of[[-17,-12],[16,-15],[-20,8],[21,7],[0,-20]])circle(g,a,b,5,n);
 if(kind==='cow'){ell(g,-14,-9,11,13,'#5b4032')}
 if(kind==='tortoise')for(const[a,b]of[[-12,-19],[3,-22],[16,-15]])ell(g,a,b,6,4,n);
 if(kind==='fox'){ell(g,-14,11,14,13,'#fff4e6');ell(g,14,11,14,13,'#fff4e6')}
 ell(g,0,12,kind==='shark'?22:15,kind==='shark'?13:11,kind==='mole'?'#a07f6e':kind==='elephant'?c:kind==='tortoise'?'#96c267':'#fff4e6');
 for(const k of[-1,1]){circle(g,k*11,-4,kind==='mole'?3:5,'#2b1710');circle(g,k*11+1.5,-6,1.6,'#fff')}
 if(kind==='elephant'){g.strokeStyle=n;g.lineWidth=13;g.beginPath();g.moveTo(0,7);g.quadraticCurveTo(2,30,16,36);g.stroke()}
 else if(kind==='shark'){for(let i=-2;i<=2;i++)poly(g,'#fff',[i*7-3,10],[i*7+3,10],[i*7,17]);stroke(g,n,2.5,[-18,9],[18,9])}
 else{ell(g,0,7,5,3.6,n==='#f5a9a0'||kind==='mole'?'#e8746b':'#3a2114');stroke(g,'#3a2114',2,[-6,15],[0,17],[6,15]);if(kind==='rabbit'||kind==='quokka')rr(g,-3,17,6,5,1,'#fff')}
 g.restore()}
/* crab trooper, feet at (x,y) */
function crab(g,x,y,s=1,ph=0,c='#e8503c',hat='#2f6b34'){g.save();g.translate(x,y);g.scale(s,s);const w=Math.sin(ph)*3;for(const k of[-1,1]){for(let i=0;i<3;i++)stroke(g,c,3.5,[k*12,-10],[k*(20+i*3),-7+i*2],[k*(19+i*4)+w*(i%2?1:-1),0]);stroke(g,c,5,[k*14,-16],[k*24,-25+w]);g.fillStyle=c;g.beginPath();g.arc(k*25,-31+w,8,k>0?-1.1:-1.5,k>0?4.6:4.2);g.lineTo(k*25,-31+w);g.fill()}ell(g,0,-14,18,13,c);ell(g,0,-10,11,6,'#ffb28a');for(const k of[-1,1]){stroke(g,c,3,[k*6,-24],[k*6,-30]);circle(g,k*6,-31,4.4,'#fff');circle(g,k*6-1.5,-31,2,'#222')}if(hat){ell(g,0,-36,15,4,hat);rr(g,-8,-45,16,10,5,hat);rr(g,-8,-39,16,3,1,'#ffc62e')}g.restore()}
/* seabird */
function gull(g,x,y,s=1,ph=0,c='#ffffff'){g.save();g.translate(x,y);g.scale(s,s);const f=Math.sin(ph)*15;ell(g,0,0,18,8,c);poly(g,c,[-14,0],[-29,-5],[-27,5]);poly(g,'#8fa3ad',[-7,-2],[9,-2],[-6,-22-f],[-16,-22-f]);circle(g,17,-5,7.5,c);poly(g,'#ff9d2e',[23,-7],[34,-3],[23,-2]);circle(g,19,-7,1.6,'#222');g.restore()}
const pineapple=(g,x,y,s)=>{for(const a of[-.9,-.45,0,.45,.9])poly(g,'#2f6b34',[x-3*s,y-18*s],[x+Math.sin(a)*18*s,y-18*s-Math.cos(a)*17*s],[x+3*s,y-18*s]);ell(g,x,y,13*s,19*s,'#f2a900');for(let i=-2;i<3;i++)stroke(g,'#b87400',1.4*s,[x-11*s,y+i*6*s-5*s],[x+11*s,y+i*6*s+5*s])};

/* ---------- 7 Candy Making ---------- */
function candyGame(){const C=300,CY=290,R=245,TH=11;let p,on,why,turn,loops,done;
 const end=w=>{on=false;why=w;done=1;const n=Math.floor(loops+.06);running=false;const me=this_;setTimeout(()=>{if(G===me)result(n>7?'Giant swirl!':n>2?'Sweet!':'Try a bigger spiral!',[[why,''],['Full circles',n],[`${n} × 10`,n*10+' C']],n*10)},700)};
 const this_={w:600,h:640,start(){p=[];on=false;why='';turn=0;loops=0;done=0},
 down(x,y){if(done||Math.hypot(x-C,y-CY)>R)return;p=[[x,y]];on=true;turn=0;loops=0},
 move(x,y){if(!on)return;let q=p.at(-1),d=Math.hypot(x-q[0],y-q[1]);if(d<7)return;const n=Math.ceil(d/10);for(let i=1;i<=n;i++){this.add(q[0]+(x-q[0])*i/n,q[1]+(y-q[1])*i/n);if(!on)return}},
 add(x,y){const n=p.length,a=p.at(-1);if(Math.hypot(x-C,y-CY)>R){end('You left the candy mould');return}
  if(n>1){const b=p[n-2],t=wrap(Math.atan2(y-a[1],x-a[0])-Math.atan2(a[1]-b[1],a[0]-b[0]));turn+=t;loops=Math.abs(turn)/TAU}
  let back=0;for(let i=n-2;i>=0;i--){back+=dist(p[i+1],p[i]);if(back<46)continue;if(Math.hypot(x-p[i][0],y-p[i][1])<TH){p.push([x,y]);end('Two lines touched');return}}
  p.push([x,y]);let L=0,i=p.length-1;while(i>0&&L<130){L+=dist(p[i],p[i-1]);i--}
  if(L>=130){const m=(i+p.length-1)>>1,u=Math.atan2(p[m][1]-p[i][1],p[m][0]-p[i][0]),v=Math.atan2(y-p[m][1],x-p[m][0]);if(Math.abs(wrap(u-v))<.05)end('That part was a straight line')}},
 up(){if(on)end('Candy finished')},
 draw(g){beach(g,600,640,.3,.8,.3);rr(g,C-11,CY+R-10,22,160,9,'#fffaf0');circle(g,C,CY,R+16,'#e2364a');for(let i=0;i<24;i++){g.fillStyle='#fffaf0';g.beginPath();g.moveTo(C,CY);g.arc(C,CY,R+16,i*TAU/24,i*TAU/24+.13);g.fill()}circle(g,C,CY,R,'#fff3d9');
  if(p.length>1){stroke(g,'#c2203a',9,...p);g.setLineDash([11,13]);stroke(g,'#ffd9de',5,...p);g.setLineDash([])}else if(!done){text(g,'Press and draw a spiral',C,CY-16,27,'#8a5420');text(g,'Keep it curvy, never touch your own line',C,CY+20,19,'#8a5420')}
  if(done&&p.length){const q=p.at(-1);circle(g,...q,11,'#ffc62e')}hud(g,600,`Circles ${Math.floor(loops)}`,`${Math.floor(loops)*10} C`)}};return this_}

/* ---------- 8 Wall Building ---------- */
function wallGame(){const cm=28,BW=84,BH=28,W=600,H=620,X0=27,X1=573,GY=560;let b,mv,t,fall,cam,dead,n0,msg;
 const row=r=>b.filter(q=>q.r===r),sy=r=>GY-(r+1)*BH+cam;
 return{w:W,h:H,always:true,start(){b=[];mv={x:X0,d:1};fall=null;cam=0;dead=0;n0=0;msg=''},
 down(){this.press()},press(){if(fall||dead||!running)return;const x=mv.x,over=b.filter(q=>Math.abs(q.x-x)<BW-1),r=over.length?Math.max(...over.map(q=>q.r))+1:0;fall={x,r,y:70,v:0};beep(330,.05)},
 land(){const f=fall;fall=null;n0=b.length;let bad='';if(f.r>0){const u=row(f.r-1),d=Math.min(...u.map(q=>Math.abs(q.x-f.x)));if(d>=1.5*cm)bad=`${(d/cm).toFixed(1)} cm off the brick below`;else if(u.length<5)bad='The row below had fewer than 5 bricks'}
  b.push({x:f.x,r:f.r});if(bad){dead=.01;msg=bad;for(const q of b){q.vx=rnd(-150,150);q.vy=rnd(-260,-20);q.a=0;q.va=rnd(-5,5);q.px=q.x;q.py=sy(q.r)}beep(110,.5,'sawtooth')}else{beep(200,.09);beep(520+f.r*30,.05)}},
 update(dt){const top=b.length?Math.max(...b.map(q=>q.r)):0;if(!dead)cam+=(Math.max(0,(top-9)*BH)-cam)*Math.min(1,dt*5);
  if(fall){fall.v+=2600*dt;fall.y+=fall.v*dt;if(fall.y>=sy(fall.r))this.land()}else if(!dead){const v=(170+Math.min(260,b.length*3.5))*hard();mv.x+=mv.d*v*dt;if(mv.x<X0){mv.x=X0;mv.d=1}if(mv.x>X1-BW){mv.x=X1-BW;mv.d=-1}}
  if(dead){dead+=dt;for(const q of b){q.vy+=1100*dt;q.px+=q.vx*dt;q.py=Math.min(GY-BH/2,q.py+q.vy*dt);q.a+=q.py<GY-BH/2?q.va*dt:0}if(dead>1.5&&running)result('The wall fell down!',[[msg,''],['Bricks before the fall',n0],[`${n0} × 3`,n0*3+' C']],n0*3)}},
 brick(g,x,y,i){const c=['#ff8b6e','#f9a36a','#f57f7f'][i%3];rr(g,x+1,y+1,BW-2,BH-2,5,'#b3522f');rr(g,x+1,y+1,BW-2,BH-6,5,c);ell(g,x+20,y+10,8,3,'#ffffff55');circle(g,x+62,y+13,3,'#ffffff40')},
 draw(g){beach(g,W,H,.72,.3,.35);rr(g,X0-12,GY,X1-X0+24,14,6,'#a5682a');
  if(dead)b.forEach((q,i)=>{g.save();g.translate(q.px+BW/2,q.py+BH/2);g.rotate(q.a);this.brick(g,-BW/2,-BH/2,i);g.restore()});else b.forEach((q,i)=>this.brick(g,q.x,sy(q.r),i));
  if(!dead){const x=fall?fall.x:mv.x,y=fall?fall.y:70;stroke(g,'#7a4a20',3,[x+BW/2,44],[x+BW/2,70]);if(!fall){g.setLineDash([6,8]);stroke(g,'#4a241055',2,[x,y+BH],[x,GY]);stroke(g,'#4a241055',2,[x+BW,y+BH],[x+BW,GY]);g.setLineDash([])}this.brick(g,x,y,b.length);const top=b.length?Math.max(...b.map(q=>q.r)):0;text(g,`This row: ${row(top).length}, needs 5`,W/2,594,20,'#4a2410','center','#fff3cf')}
  hud(g,W,`Bricks ${b.length-(dead?1:0)}`);ruler(g,W-90,26,cm)}}}

/* ---------- 9 Obstacle Race ---------- */
function raceGame(){const W=720,H=440,GY=350,X=140;let y,vy,hold,obs,d,steps,sp,next,dead,why;
 return{w:W,h:H,start(){y=0;vy=0;hold=false;obs=[];d=0;steps=0;sp=280;next=520;dead=0},
 down(){this.press()},up(){this.release()},press(){if(y===0&&!dead){vy=-600;hold=true;beep(420,.08)}},release(){if(hold&&vy<-230)vy=-230;hold=false},arrow(k){if(k==='ArrowUp'){this.press()}},
 update(dt){if(dead){dead+=dt;vy+=1900*dt;y+=vy*dt;if(dead>1)result('What a run!',[[why,''],['Steps',num(steps)],[`${num(steps)} × 5`,num(steps*5)+' C']],steps*5);return}
  sp=Math.min(470,280+steps*.22);d+=sp*dt;steps=Math.floor(d/42);if(y<0||vy<0){vy+=1900*dt;y+=vy*dt;if(y>=0){y=0;vy=0}}
  next-=sp*dt;if(next<=0){const c=sp*.12*hard();if(steps>400&&Math.random()<.42){const hi=Math.random()<.5;obs.push({x:W+40,w:44,b:1,h:hi?92:30})}else{const n=1+Math.floor(Math.random()*Math.min(3,1+steps/40));obs.push({x:W+20,w:c*n,n,c})}next=sp*rnd(1.15,2)/hard()}
  for(const o of obs)o.x-=(sp+(o.b?70:0))*dt;obs=obs.filter(o=>o.x>-140);
  for(const o of obs){if(o.b){if(Math.abs(o.x-X)<26&&-y<o.h+10&&-y+56>o.h-8){dead=.01;why='A seabird got in the way'}}else if(o.x<X+7&&o.x+o.w>X-7&&-y<27){dead=.01;why=`Prickly bush, ${o.n} wide`}}if(dead){vy=-420;beep(140,.4,'sawtooth')}},
 draw(g){beach(g,W,H,.58,.7,.3);for(let i=0;i<4;i++)drawPalm(g,((i*260-d*.35)%1040+1040)%1040-120,GY-24,.62);g.fillStyle='#d99f4f';g.fillRect(0,GY,W,H-GY);g.fillStyle='#f6d290';g.fillRect(0,GY,W,9);for(let i=0;i<12;i++)ell(g,((i*71-d)%(W+80)+W+80)%(W+80)-40,GY+30+i%3*18,14,3,'#c48a3c');
  for(const o of obs)if(o.b)gull(g,o.x,GY-o.h,1.05,tick*14,'#fff');else for(let i=0;i<o.n;i++){const x=o.x+(i+.5)*o.c;for(let a=-4;a<=4;a++)poly(g,a%2?'#2f6b34':'#3f8a4a',[x-7,GY+2],[x+Math.sin(a*.36)*o.c*.72,GY-8-Math.cos(a*.3)*26],[x+7,GY+2]);circle(g,x,GY-27,4,'#e2367f')}
  ell(g,X,GY+5,18,4,'#7a3f0a50');g.save();g.scale(1,1);person(g,X,GY+y,y<0?1.2:tick*17,undefined,.86);g.restore();hud(g,W,`Steps ${num(steps)}`,`${num(steps*5)} C`);if(!steps)text(g,'Short tap: small jump.  Hold: long jump',W/2,90,22,'#4a2410','center','#fff3cf');if(steps>=360&&steps<430)text(g,'Birds are coming!',W/2,90,28,'#e2364a','center','#fff')}}}

/* ---------- 10 Fox Hunt ---------- */
/* lagoon from above, and one small island */
function lagoon(g,w,h){const c=scenes['sea'+[w,h]]??=make(w,h,g=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#5fcfc6');q.addColorStop(.6,'#35b0b8');q.addColorStop(1,'#2b93ab');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<w*h/3600;i++)ell(g,rnd(0,w),rnd(0,h),rnd(8,26),1.7,i%3?'#ffffff38':'#1f7f9a40')});g.drawImage(c,0,0,w,h)}
function island(g,x,y,r,k,hot){ell(g,x,y+6,r+10,r*.74+10,'#bff0e48a');ell(g,x,y+5,r+1,r*.74+1,'#c98f43');ell(g,x,y,r,r*.74,hot?'#ffe27a':'#f7d795');ell(g,x-r*.1,y-r*.06,r*.66,r*.46,hot?'#b9d86a':'#8cc07a');if(k%3===0)drawPalm(g,x+r*.58,y+2,.24);else if(k%3===1)hibiscus(g,x-r*.68,y+r*.16,7);else ell(g,x+r*.62,y+r*.2,6,4,'#b9a58a')}
function foxGame(){const W=740,H=580;let N,E,nb,D,a,fx,turns,half,P,walk,wt,ft;
 const build=()=>{const C=6,Rw=5,id=(i,j)=>i*Rw+j;do{N=[];E=[];for(let i=0;i<C;i++)for(let j=0;j<Rw;j++)N.push([66+i*121+rnd(-20,20),104+j*104+rnd(-16,16)]);for(let i=0;i<C;i++)for(let j=0;j<Rw;j++){if(i<C-1&&Math.random()<.8)E.push([id(i,j),id(i+1,j)]);if(j<Rw-1&&Math.random()<.74)E.push([id(i,j),id(i,j+1)]);if(i<C-1&&j<Rw-1&&Math.random()<.34)E.push(Math.random()<.5?[id(i,j),id(i+1,j+1)]:[id(i,j+1),id(i+1,j)])}nb=N.map((_,i)=>E.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]));D=N.map((_,s)=>{const d=N.map(()=>99),q=[s];d[s]=0;while(q.length){const i=q.shift();for(const j of nb[i])if(d[j]>90){d[j]=d[i]+1;q.push(j)}}return d})}while(D[0].some(d=>d>90)||nb.some(l=>l.length<2))};
 const moving=()=>wt<walk.length-1||ft<1;
 const api={w:W,h:H,_:()=>({a,fx,D,nb,turns,half,busy:moving()}),
 start(){build();a=2;const far=N.map((_,i)=>i).sort((x,y)=>D[a][y]-D[a][x]+Math.random()*1.5-.75),F=[];for(const i of far)if(F.length<3&&F.every(f=>D[f][i]>1))F.push(i);fx=F.map(i=>({p:i,o:i}));turns=0;half=0;P=[];walk=[a];wt=0;ft=1;ctl(['End turn',()=>this.press()])},
 reach:i=>i!==a&&D[a][i]<=2-half,
 go(i){if(!running||moving()||!fx.length||!this.reach(i))return;const d=D[a][i],mid=nb[a].filter(j=>d===2&&D[j][i]===1),m=mid.find(j=>fx.some(f=>f.p===j))??mid[0];walk=d===2?[a,m,i]:[a,i];wt=0;a=i;half+=d;beep(360,.05)},
 arrive(i){const f=fx.find(f=>f.p===i);if(f){fx=fx.filter(z=>z!==f);burst(P,...N[i],'#ffc62e',18,200);beep(880,.15)}},
 /* Fox Bot: looks at every rope, guesses your best next move and keeps to islands with many ways out */
 foxes(){turns++;half=0;ft=0;for(const f of fx){f.o=f.p;let best=f.p,top=-1e9;for(const i of[f.p,...nb[f.p]]){if(i===a||fx.some(z=>z!==f&&z.p===i))continue;const d=D[a][i],next=Math.max(...[i,...nb[i]].map(j=>D[a][j])),v=(d<=2?-9:0)+Math.min(d,6)*2+next*.9+nb[i].length*.7+Math.random()*1.2;if(v>top){top=v;best=i}}f.p=best}},
 down(x,y){let b=-1,t=46;N.forEach((n,i)=>{const d=Math.hypot(n[0]-x,n[1]-y);if(d<t){t=d;b=i}});if(b>=0)this.go(b)},
 arrow(k){const[i,j]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(moving())return;const c=nb[a].map(n=>{const x=N[n][0]-N[a][0],y=N[n][1]-N[a][1];return[(x*i+y*j)/Math.hypot(x,y),n]}).sort((p,q)=>q[0]-p[0])[0];if(c&&c[0]>.5)this.go(c[1])},
 press(){if(running&&!moving()&&fx.length)this.foxes()},
 update(dt){P=puffs(P,dt);ft=Math.min(1,ft+dt*4);if(wt<walk.length-1){const o=Math.floor(wt);wt=Math.min(walk.length-1,wt+dt*5);for(let i=o+1;i<=Math.floor(wt);i++)this.arrive(walk[i]);if(wt>=walk.length-1){if(!fx.length){const t=turns+1,c=t<=100?100:50;result('All 3 foxes caught!',[['Moves',t],[t<=100?'Within 100 moves':'101 moves or more',c+' C']],c)}else if(half>=2)this.foxes()}}},
 draw(g){lagoon(g,W,H);const can=running&&!moving()&&fx.length;for(const[i,j]of E){const A=N[i],B=N[j],hot=can&&(i===a&&this.reach(j)||j===a&&this.reach(i));stroke(g,'#1f6f8240',9,[A[0],A[1]+7],[B[0],B[1]+7]);stroke(g,'#6b3f1c',hot?10:8,A,B);stroke(g,hot?'#ffe27a':'#d9ab63',hot?6:4.5,A,B);const d=dist(A,B),n=Math.floor(d/11),u=-(B[1]-A[1])/d*4.5,v=(B[0]-A[0])/d*4.5;for(let k=1;k<n;k++){const x=A[0]+(B[0]-A[0])*k/n,y=A[1]+(B[1]-A[1])*k/n;stroke(g,'#6b3f1c',1.6,[x-u,y-v],[x+u,y+v])}}
  N.forEach((n,i)=>island(g,...n,27,i,can&&this.reach(i)));
  const at=(A,B,q)=>[A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q-Math.sin(q*Math.PI)*9];for(const f of fx){const[x,y]=at(N[f.o],N[f.p],ft);ell(g,x,y+13,14,4,'#00000030');critter(g,x,y-5,16,'fox')}
  const i=Math.min(walk.length-2,Math.floor(wt)),[x,y]=walk.length>1?at(N[walk[i]],N[walk[i+1]],wt-i):N[a];ell(g,x,y+9,13,4,'#00000035');person(g,x,y+9,moving()&&wt<walk.length-1?tick*18:0,undefined,.72);drawPuffs(g,P);hud(g,W,`Foxes left ${fx.length}`,`Moves ${turns} / 100`,half?'1 rope left':null)}};return api}

/* ---------- 11 Coin Toss ---------- */
function coinGame(){let bet,pickS,t,side,msg,won;
 const face=(g,s,x,y,r,k)=>{g.save();g.translate(x,y);g.scale(1,Math.max(.06,Math.abs(k)));circle(g,0,7,r,'#a86a00');circle(g,0,0,r,'#ffc62e');circle(g,0,0,r*.86,'#ffdb70');if(s)hibiscus(g,0,0,r*.55);else{ell(g,0,4,r*.42,r*.34,'#3f8a4a');for(const[a,b]of[[-1,-.7],[1,-.7],[-1,.9],[1,.9]])ell(g,a*r*.4,4+b*r*.28,r*.15,r*.1,'#5fa35a',a*b);circle(g,0,-r*.42,r*.14,'#5fa35a');stroke(g,'#2b5f33',3,[-r*.2,0],[0,-r*.16],[r*.2,0],[0,r*.24],[-r*.2,0])}g.restore()};
 return{w:600,h:520,start(){bet??=100;t=-1;side=1;msg='Pick Heads or Tails';won=null;const set=n=>{if(t<0)bet=clamp(n,10,500)},go=s=>{if(t>=0||!running)return;pickS=s;t=0;won=null;side=Math.random()<.5?1:0;msg=`You called ${s?'Heads':'Tails'}`;beep(700,.1)};
   ctl(['−10',()=>set(bet-10)],['+10',()=>set(bet+10)],['−100',()=>set(bet-100)],['+100',()=>set(bet+100)],['Heads',()=>go(1),'btn'],['Tails',()=>go(0),'btn'])},
 update(dt){if(t<0)return;t+=dt;if(t>1.6){t=-1;won=side===pickS;const c=won?bet/2:0;msg=`${side?'Heads':'Tails'}! `+(won?`You win ${c} C`:'0 C this time');if(won)mark(c);else beep(200,.25)}},
 draw(g){beach(g,600,520,.6,.5,.4);drawPalm(g,70,490,1);drawPalm(g,545,500,.8);const q=t<0?0:t/1.6,y=300-Math.sin(q*Math.PI)*190,k=t<0?1:Math.cos(q*Math.PI*9),s=t<0?side:(Math.floor(q*9+.5)%2?1-side:side)^(0);ell(g,300,385,90*(1-.4*Math.sin(q*Math.PI)),13,'#7a3f0a45');face(g,t<0?side:s,300,y,88,k);
  rr(g,170,408,260,54,27,'#1f5130');text(g,`Bet ${bet} C, win ${bet/2} C`,300,436,23,'#fff');text(g,msg,300,40,29,won?'#1f6a35':'#4a2410','center','#fff3cf');text(g,'Heads: hibiscus.  Tails: turtle.  A miss costs nothing.',300,490,18,'#4a2410','center','#fff3cf')}}}

/* ---------- 12 Dice Roll ---------- */
function diceGame(){let c,t,v,msg,good;const pip=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]];
 const die=(g,x,y,s,n,a=0,col='#fffaf0',dot='#e2364a')=>{g.save();g.translate(x,y);g.rotate(a);rr(g,-s/2,-s/2+s*.07,s,s,s*.2,'#c9a36a');rr(g,-s/2,-s/2,s,s,s*.2,col);for(const[i,j]of pip[n])circle(g,i*s*.27,j*s*.27,s*.095,dot);g.restore()};
 return{die,w:600,h:520,start(){t=-1;v??=6;msg='Pick a number to roll';good=null;ctl(...[1,2,3,4,5,6].map(n=>[n,()=>{if(t>=0||!running)return;c=n;t=0;good=null;msg=`You picked ${n}`;v=1+Math.floor(Math.random()*6)},'btn',`Pick ${n}`]))},
 update(dt){if(t<0)return;const k=Math.floor(t*12);t+=dt;if(Math.floor(t*12)>k)beep(240+Math.random()*120,.03,'square',.03);if(t>1.3){t=-1;const d=Math.abs(v-c),p=d===0?100:d===1?50:0;good=p;msg=`Rolled ${v}. `+(d===0?'Exact! +100 C':d===1?'1 away! +50 C':`${d} away, 0 C`);if(p)mark(p);else beep(190,.25)}},
 draw(g){beach(g,600,520,.55,.3,.35);drawPalm(g,540,480,1.05);const q=t<0?1:t/1.3,x=-60+360*(1-(1-q)**2),y=330-Math.abs(Math.sin(q*Math.PI*3))*130*(1-q);ell(g,x,400,66,12,'#7a3f0a45');die(g,x,y,126,t<0?v:1+Math.floor(tick*16)%6,t<0?0:(1-q)*-9);text(g,msg,300,46,32,good?'#1f6a35':'#4a2410','center','#fff3cf');text(g,'Exact 100 C.  1 away 50 C.  2 or more away 0 C.',300,478,20,'#4a2410','center','#fff3cf');if(c){text(g,'Your pick',72,118,18,'#4a2410','center','#fff3cf');die(g,72,172,64,c,0,'#e2364a','#fff')}}}}

/* ---------- 13 Snowball Fight ---------- */
function snowGame(){const W=720,H=500;let rb,balls,stock,t,add,sp,P;const mk=()=>{const d=rnd(0,1);return{x:rnd(80,W-80),d,y:235+d*170,v:rnd(110,210)*(Math.random()<.5?-1:1),w:rnd(.4,1.6),ph:rnd(0,6)}};
 return{w:W,h:H,start(){rb=[mk(),mk(),mk()];balls=[];stock=1;t=0;add=0;sp=0;P=[]},
 down(x,y){if(stock<1||y<150)return;stock--;balls.push({x0:W/2,y0:H+10,x,y,t:0});beep(500,.06)},
 update(dt){t+=dt;add+=dt;sp+=dt;if(add>=1){add-=1;stock=Math.min(30,stock+1)}if(sp>=30){sp-=30;rb.push(mk());toast('Another rabbit hopped in!')}
  for(const r of rb){r.w-=dt;r.ph+=dt*9;if(r.w<0){r.w=rnd(.35,1.5);r.v=Math.random()<.22?0:rnd(110,250)*(Math.random()<.5?-1:1)}r.x+=r.v*dt;if(r.x<50){r.x=50;r.v=Math.abs(r.v)}if(r.x>W-50){r.x=W-50;r.v=-Math.abs(r.v)}}
  for(const b of balls){b.t+=dt/.5;if(b.t>=1){burst(P,b.x,b.y,'#fff',12);const h=rb.find(r=>Math.hypot(r.x-b.x,r.y-22-b.y)<30+r.d*12);if(h){rb=rb.filter(r=>r!==h);burst(P,h.x,h.y-20,'#dff3fb',22,230);beep(820,.16)}else beep(180,.05)}}
  balls=balls.filter(b=>b.t<1);P=puffs(P,dt);if(!rb.length){const c=t<=180?100:50;result('Snow day champion!',[['Time',clock(t)],[t<=180?'Within 3 minutes':'Over 3 minutes',c+' C']],c)}},
 draw(g){snowTop(g,W,H);for(const r of[...rb].sort((a,b)=>a.y-b.y)){const s=.75+r.d*.5,h=r.v?Math.abs(Math.sin(r.ph))*17:0;ell(g,r.x,r.y+6,22*s,5*s,'#9fc4d4');ell(g,r.x,r.y-10*s-h,19*s,17*s,'#f7eee2');critter(g,r.x,r.y-34*s-h,17*s,'rabbit')}
  for(const b of balls){const q=b.t;circle(g,b.x0+(b.x-b.x0)*q,b.y0+(b.y-b.y0)*q-Math.sin(q*Math.PI)*70,17-q*8,'#fff')}drawPuffs(g,P);person(g,W/2,H+6,0,undefined,1.15);
  for(let i=0;i<Math.min(stock,12);i++){circle(g,26+i*24,H-24,10,'#9fc4d4');circle(g,26+i*24,H-26,10,'#fff')}hud(g,W,`Rabbits ${rb.length}`,clock(t),`Snowballs ${stock}`)}}}

/* ---------- 14 Surprise Attack ---------- */
function moleGame(){const W=600,H=540,cm=34,holes=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)holes.push([120+i*180,190+j*130]);let t,at,m,got,seen,P,dec;
 const plan=()=>at=Math.floor(t/30)*30+rnd(1,26.5);
 return{w:W,h:H,start(){t=0;got=0;seen=0;m=null;P=[];dec=null;plan()},
 down(x,y){burst(P,x,y,'#f6d290',5,90);if(m&&!m.hit){const[a,b]=holes[m.h];if(Math.hypot(x-a,y-(b-26))<=32+cm){m.hit=1;m.t=Math.max(m.t,2.6);got++;beep(880,.16);burst(P,a,b-30,'#ffc62e',16,200)}}},
 update(dt){t+=dt;P=puffs(P,dt);if(!m&&at&&t>=at){m={h:Math.floor(Math.random()*9),t:0};seen++;at=0;beep(300,.1,'square',.06)}if(m){m.t+=dt;if(m.t>=3){m=null}}
  if(!m&&!at&&Math.floor(t/30)>=seen&&t<180)plan();if(dec){dec.t+=dt;if(dec.t>1.1)dec=null}else if(Math.random()<dt*.35){dec={h:Math.floor(Math.random()*9),t:0};if(m&&dec.h===m.h)dec=null}
  if(t>=180)result('Time is up!',[['Moles caught',`${got} of ${seen}`],[`${got} × 3`,got*3+' C']],got*3)},
 draw(g){beach(g,W,H,.17,.7,.18);holes.forEach(([x,y],i)=>{ell(g,x,y+4,58,22,'#c48a3c');ell(g,x,y,50,17,'#6b3f1c');g.save();g.beginPath();g.rect(x-90,y-140,180,141);g.ellipse(x,y,50,17,0,0,Math.PI);g.clip();if(m&&m.h===i){const u=Math.min(1,m.t*6,(3-m.t)*6);ell(g,x,y+34-u*36,31,38,'#705549');critter(g,x,y+34-u*62,31,'mole')}else if(dec&&dec.h===i){const u=Math.sin(Math.min(1,dec.t/1.1)*Math.PI);crab(g,x,y+46-u*36,1,tick*10,'#e8503c',null)}g.restore();g.fillStyle='#d99f4f';g.beginPath();g.ellipse(x,y+3,54,20,0,.25,Math.PI-.25);g.ellipse(x,y-1,49,16,0,Math.PI-.25,.25,true);g.fill()});
  drawPuffs(g,P);hud(g,W,`Moles ${got}`,clock(180-t),`${got*3} C`);if(t<4)text(g,'One mole in every 30 seconds. Ignore the crabs!',W/2,H-26,20,'#4a2410','center','#fff3cf');ruler(g,18,58,cm)}}}

/* ---------- 15 Bird Hunt ---------- */
function birdGame(){const W=720,H=540;let N,E,at,nest,st,t,cut,from,an,msg,moves;
 const key=(a,b)=>a<b?a+'-'+b:b+'-'+a,nb=(i,X=E)=>X.filter(e=>!e.cut&&(e.a===i||e.b===i)).map(e=>e.a===i?e.b:e.a);
 const far=(s,X=E)=>{const d={[s]:0},q=[s];while(q.length){const i=q.shift();for(const j of nb(i,X))if(!(j in d)){d[j]=d[i]+1;q.push(j)}}return d};
 const gap=X=>{const d=far(at,X);return Math.min(...nest.map(n=>d[n]??99))};
 const api={w:W,h:H,_s:()=>({at,nest,nb:nb(at),st,gap:gap(E),d:nb(at).map(j=>{const d=far(j);return[j,Math.min(...nest.map(n=>d[n]??99)),nest.filter(n=>n in d).length,nb(j).length]})}),
 start(){do{N=[];E=[];const C=5,R=4;for(let i=0;i<C;i++)for(let j=0;j<R;j++)N.push([86+i*138+rnd(-28,28),108+j*116+rnd(-24,24)]);const id=(i,j)=>i*R+j,add=(a,b)=>{if(!E.some(e=>key(e.a,e.b)===key(a,b)))E.push({a,b})};
   for(let i=0;i<C;i++)for(let j=0;j<R;j++){if(i<C-1&&Math.random()<.93)add(id(i,j),id(i+1,j));if(j<R-1&&Math.random()<.85)add(id(i,j),id(i,j+1));if(i<C-1&&j<R-1){if(Math.random()<.75)add(id(i,j),id(i+1,j+1));if(Math.random()<.75)add(id(i,j+1),id(i+1,j))}}at=id(0,1);nest=[id(4,1),id(4,2)];E=E.filter(e=>key(e.a,e.b)!==key(...nest))}while(gap(E)>5||nb(nest[0]).length<4||nb(nest[1]).length<4);from=at;an=1;st='you';t=0;moves=0;cut=null;msg='Your turn: cross one rope'},
 down(x,y){if(st!=='you')return;const c=nb(at).map(i=>[Math.hypot(N[i][0]-x,N[i][1]-y),i]).sort((a,b)=>a[0]-b[0])[0];if(c&&c[0]<52)this.go(c[1])},
 go(i){from=at;at=i;an=0;moves++;beep(420,.06);if(nest.includes(at)){st='won';t=0;msg='Got one!'}else{st='foe';t=0;msg='The monkey is choosing a rope'}},
 foe(){const live=E.filter(e=>!e.cut);let best=null,top=-1e9;const danger=nest.filter(n=>nb(at).includes(n));if(danger.length)best=live.find(e=>key(e.a,e.b)===key(at,danger[0]));else if(Math.random()<clamp(.4-fairBot.level()*.08,.05,.9))best=live[Math.floor(Math.random()*live.length)];else for(const e of live){e.cut=1;const d=far(at);const v=nest.reduce((s,n)=>s+Math.min(9,d[n]??14),0)*2-nb(at).length*.6-nest.reduce((s,n)=>s+nb(n).length,0)*.9+Math.random()*1.5;e.cut=0;if(v>top){top=v;best=e}}
  best.cut=1;cut={e:best,t:0};beep(180,.12,'sawtooth',.07);if(gap(E)>=99){st='lost';t=0;msg='No way left to the nests'}else{st='you';msg='Your turn: cross one rope'}},
 update(dt){an=Math.min(1,an+dt*4);t+=dt;if(cut)cut.t+=dt;if(st==='foe'&&t>.75)this.foe();if(st==='won'&&t>.9)result('You caught a bird!',[['Ropes crossed',moves],['Win','100 C']],100);if(st==='lost'&&t>1.1)result('Cut off!',[['The monkey cut every way',''],['Ropes crossed',moves]],0)},
 draw(g){beach(g,W,H,.2,.3,.2);g.fillStyle='#8cc07a66';g.fillRect(0,0,W,H);const can=st==='you'?nb(at):[];for(const e of E){const A=N[e.a],B=N[e.b];if(e.cut){if(cut?.e===e&&cut.t<.6){const q=cut.t/.6;g.globalAlpha=1-q;for(const[u,v]of[[A,B],[B,A]])stroke(g,'#e2364a',5,u,[u[0]+(v[0]-u[0])*.45*(1-q),u[1]+(v[1]-u[1])*.45*(1-q)+q*40]);g.globalAlpha=1}continue}const hot=st==='you'&&(e.a===at||e.b===at);stroke(g,'#6b3f1c',hot?8:6,A,B);stroke(g,hot?'#ffe27a':'#c99753',hot?4:3,A,B)}
  N.forEach((n,i)=>{circle(g,...n,can.includes(i)?21:14,can.includes(i)?'#ffc62e':'#7a4a20');circle(g,...n,can.includes(i)?15:9,'#fff3cf')});for(const n of nest){const[x,y]=N[n];ell(g,x,y+8,32,15,'#8a5426');ell(g,x,y+3,26,9,'#5d3415');if(!(st==='won'&&at===n&&t>.45))gull(g,x-2,y-8+Math.sin(tick*4+n)*2,1,tick*5,n===nest[0]?'#ff7f66':'#35b8a6')}
  const a=N[from],b=N[at];person(g,a[0]+(b[0]-a[0])*an,a[1]+(b[1]-a[1])*an+8,an<1?tick*18:0,undefined,.82);critterMonkey(g,W-58,H-44,26);hud(g,W,null,null,msg)}};return api}
function critterMonkey(g,x,y,r){for(const k of[-1,1]){circle(g,x+k*r*.95,y,r*.36,'#8a5a36');circle(g,x+k*r*.95,y,r*.2,'#f0c69a')}circle(g,x,y,r,'#8a5a36');ell(g,x,y+r*.2,r*.72,r*.6,'#f0c69a');for(const k of[-1,1])circle(g,x+k*r*.3,y-r*.05,r*.13,'#2b1710');stroke(g,'#5a2c14',2.5,[x-r*.3,y+r*.42],[x,y+r*.54],[x+r*.3,y+r*.42])}

/* ---------- cards ---------- */
GAMES.push(
{id:'candy',set:'Build and draw',name:'Candy Making',tag:'Draw the biggest swirl',make:candyGame,rules:['Press inside the round mould and draw a spiral lollipop without letting go.','It ends if a part is a straight line, if two lines touch, or if you leave the mould.','Every full circle in your swirl earns 10 C.'],
 art(g){beach(g,320,180,.5,.8,.3);rr(g,155,120,10,70,4,'#fffaf0');circle(g,160,80,66,'#fff3d9');const p=[];for(let a=0;a<TAU*4.2;a+=.15)p.push([160+Math.cos(a)*a*2.3,80+Math.sin(a)*a*2.3]);stroke(g,'#e2364a',9,...p);g.setLineDash([8,10]);stroke(g,'#ffd9de',4,...p);g.setLineDash([])}},
{id:'wall',set:'Build and draw',name:'Wall Building',tag:'Five bricks a row',make:wallGame,rules:['Each brick is 1 cm high and 3 cm wide. Tap to drop it from the crane.','Lay at least 5 bricks in a row before you start the next one. Up to 6 fit.','A brick 1.5 cm or more off the brick below brings the wall down.','You earn the bricks that stood before the fall × 3 in C.'],
 art(g){beach(g,320,180,.7,.3,.4);const w=wallGame();for(let r=0;r<4;r++)for(let i=0;i<3-(r===3);i++)w.brick(g,34+i*84+(r%2)*12,132-r*28,r+i);w.brick(g,214,22,1)}},
{id:'race',set:'Action',name:'Obstacle Race',tag:'Jump the prickly bushes',make:raceGame,rules:['Tap for a short jump over a bush 1 wide. Hold for a long jump over bushes 2 or 3 wide.','After 400 steps, seabirds fly in. Jump over low ones and run under high ones.','Touching a bush or a bird ends the run.','You earn your steps × 5 in C.'],
 art(g){beach(g,320,180,.5,.7,.35);for(const[x,n]of[[188,3],[290,1]])for(let i=0;i<n;i++)for(let a=-4;a<=4;a++)poly(g,a%2?'#2f6b34':'#3f8a4a',[x+i*24-6,160],[x+i*24+Math.sin(a*.36)*22,152-Math.cos(a*.3)*24],[x+i*24+6,160]);person(g,110,122,1.3,undefined,1.1);gull(g,250,50,1,1)}},
{id:'fox',set:'Hunt and battle',name:'Fox Hunt',tag:'Chase them from island to island',make:foxGame,rules:['Three foxes hide on islands joined by ropes. The islands and ropes are new every time.','Each turn you cross up to 2 ropes. Each fox crosses 1.','Tap a glowing island, or use the arrow keys. Press End turn to stop after 1 rope.','Catch all 3 foxes within 100 moves to earn 100 C. From move 101 it is 50 C.'],
 art(g){lagoon(g,320,180);const n=[[56,126],[142,56],[168,138],[246,64],[278,140]];for(const[a,b]of[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4]]){stroke(g,'#6b3f1c',8,n[a],n[b]);stroke(g,'#d9ab63',4.5,n[a],n[b])}n.forEach((q,i)=>island(g,...q,32,i+1));critter(g,142,44,19,'fox');critter(g,246,52,19,'fox');critter(g,278,128,19,'fox');person(g,56,136,1,undefined,1.05)}},
{id:'coin',set:'Luck and wits',name:'Coin Toss',tag:'Heads or tails?',make:coinGame,rules:['Choose a bet from 10 to 500 C in steps of 10, then call Heads or Tails.','A right call earns half of your bet.','A wrong call earns 0 C. Your own coins are never taken.'],
 art(g){beach(g,320,180,.6,.3,.4);circle(g,160,95,60,'#a86a00');circle(g,160,88,60,'#ffc62e');circle(g,160,88,51,'#ffdb70');hibiscus(g,160,90,34);drawPalm(g,280,176,.5)}},
{id:'dice',set:'Luck and wits',name:'Dice Roll',tag:'Guess the number',make:diceGame,rules:['Pick a number from 1 to 6 and the die rolls down the beach.','The exact number earns 100 C. One away earns 50 C.','Two or more away earns 0 C.'],
 art(g){beach(g,320,180,.55,.8,.4);const d=diceGame().die;d(g,118,104,84,5,-.2);d(g,218,112,68,3,.25,'#e2364a','#fff')}},
{id:'snow',set:'Hunt and battle',name:'Snowball Fight',tag:'Snow on Mauna Kea',make:snowGame,rules:['Yes, it snows in Hawaii, on top of Mauna Kea! Three rabbits start the fight.','You get 1 snowball every second. Tap where you want to throw, and aim ahead.','Another rabbit hops in every 30 seconds.','Clear them all within 3 minutes to earn 100 C. Later than that earns 50 C.'],
 art(g){snowTop(g,320,180);critter(g,80,118,23,'rabbit');critter(g,160,138,28,'rabbit');critter(g,244,112,21,'rabbit');for(const[x,y,r]of[[122,62,9],[206,54,11]])circle(g,x,y,r,'#fff')}},
{id:'mole',set:'Action',name:'Surprise Attack',tag:'When will the mole pop up?',make:moleGame,rules:['In every 30 seconds, one mole pops out of a hole. Nobody knows when or where.','Press within 1 cm of it in 3 seconds to catch it. Crabs do not count.','The game lasts 3 minutes. Each mole earns 3 C.'],
 art(g){beach(g,320,180,.25,.7,.25);for(const[x,y]of[[70,150],[250,150]]){ell(g,x,y,42,14,'#6b3f1c')}ell(g,160,140,52,17,'#6b3f1c');ell(g,160,118,30,30,'#705549');critter(g,160,92,31,'mole');ell(g,160,150,54,12,'#d99f4f')}},
{id:'bird',set:'Hunt and battle',name:'Bird Hunt',tag:'Cross the ropes',make:birdGame,rules:['Two nests, a tangle of ropes, and a monkey who wants to stop you.','On your turn, cross one rope. Then the monkey cuts one rope.','Reach either nest to win 100 C.','If no way to a nest is left, you lose.'],
 art(g){beach(g,320,180,.3,.3,.3);const n=[[50,130],[130,50],[140,150],[225,90],[280,40],[285,150]];for(const[a,b]of[[0,1],[0,2],[1,2],[1,3],[2,3],[3,4],[3,5],[1,4],[2,5]])stroke(g,'#8a5426',5,n[a],n[b]);for(const q of n)circle(g,...q,9,'#fff3cf');for(const q of[n[4],n[5]]){ell(g,q[0],q[1]+6,26,11,'#8a5426')}gull(g,278,34,1,1,'#ff7f66');gull(g,283,142,1,2,'#35b8a6');person(g,50,136,0,undefined,1)}});
