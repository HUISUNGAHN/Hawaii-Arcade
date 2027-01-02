/* Hawaii Arcade: wallet, ranks, drawing and the game shell. Loaded first. */
const $=i=>document.getElementById(i),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),deg=180/Math.PI;
const F=(s,w=900)=>`${w} ${s}px Nunito,"Trebuchet MS",sans-serif`;

/* ---------- wallet, sound ---------- */
const KEY='hawaii-arcade';
const num=n=>n.toLocaleString('en-US'),PER=1000,TIER=10,SEE=300; // start at rank 1, then 1 rank per 1,000 P, no limit; 10 new items every 10 ranks; ranks 300 or more ahead stay hidden
/* clothes are c0, c1, ... and airships s0, s1, ... without end; every price is above 100 C */
const CLOTHES=['Aloha Shirt','Hula Skirt','Surf Suit','Sundress','Beach Hoodie','Captain Coat','Explorer Vest','Royal Cape','Space Suit','Ninja Suit'],
 SHIPS=['Balloon','Blimp','Flying Canoe','Pineapple Ship','Whale Ship','Turtle Ship','Sky Galleon','Saucer','Coconut Copter','Rocket'],
 STYLES=[['Sunset','#f4574f','#ffd257'],['Lagoon','#1f8fa3','#c9f2e4'],['Hibiscus','#e2367f','#ffe07a'],['Pineapple','#f2a900','#2f6b34'],['Coconut','#7a4a20','#fff3dc'],['Palm','#2f6b34','#ffc62e'],['Coral','#ff7f66','#fff6e6'],['Moonlight','#33457e','#f6f0c8'],['Plumeria','#fff1d0','#ff9d2e'],['Mango','#ff9d2e','#c2202f'],['Orchid','#8e4fb8','#ffd3ee'],['Volcano','#43282a','#ff5a2e'],['Dolphin','#5b8fc4','#eef8ff'],['Guava','#f58aa0','#3f8a4a'],['Sea Turtle','#4f9a72','#f5e29a'],['Papaya','#ff8248','#37261a'],['Tide','#2b6fc0','#ffffff'],['Pearl','#efe6e2','#b58ad0'],['Firefly','#2c3b2a','#e9f35a'],['Reef','#12b5a5','#ff6b58'],['Kiwi','#94bf3a','#5a3a1a'],['Storm','#5a6472','#ffe14d'],['Lava','#c2202f','#ffb01e'],['Berry','#6a2350','#ff9fc4'],['Golden','#e8b21a','#fffbe0']];
/* Rank Bot: makes the items of any rank on request, always the same ones for the same rank.
   The first 250 of each kind use the 25 styles above; after that it invents new colours, patterns and names forever. */
const rankBot={made:new Map,
 words:['Neon','Misty','Royal','Wild','Frosty','Electric','Velvet','Cosmic','Tropical','Midnight','Sparkling','Dreamy','Turbo','Ancient','Candy','Mystic','Breezy','Crystal','Heroic','Legendary'],
 dice(n){let h=Math.imul(n+7,2654435761);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},
 get(id){if(!/^[cs]\d{1,9}$/.test(id))return;let i=this.made.get(id);if(!i)this.made.set(id,i=this.make(id[0],+id.slice(1)));return i},
 make(kind,n){const k=n%250,round=Math.floor(n/250),t=Math.floor(n/5),j=n%5,type=k%10,q=(((k/10|0)+type*7)%25+(kind==='s'?12:0))%25,low=Math.min(t,49),extra=Math.round(20*Math.sqrt(t-low));
  let[name,a,b]=STYLES[q],m=q%5;if(round){const R=this.dice(n*2+(kind==='s'?1:0)),h=R()*360|0,dark=R()<.55;a=`hsl(${h} ${55+R()*35|0}% ${dark?28+R()*18|0:56+R()*14|0}%)`;b=`hsl(${(h+90+R()*180|0)%360} ${70+R()*28|0}% ${dark?74+R()*18|0:18+R()*14|0}%)`;m=R()*5|0;name=this.words[(round-1)%20]+' '+name}
  const no=Math.floor((round-1)/20)+1;return{id:kind+n,kind,type,m,sty:[name,a,b],req:t*TIER,price:kind==='c'?120+low*18+j*30+extra:180+low*24+j*45+extra,name:name+' '+(kind==='c'?CLOTHES:SHIPS)[type]+(no>1?` No. ${no}`:'')}},
 row:(kind,req)=>[0,1,2,3,4].map(j=>rankBot.get(kind+(req/TIER*5+j)))};
const item=id=>rankBot.get(id||'');
let save={coins:0,earned:null,owned:[],wear:{},line:null,quiz:null,best:{},mute:false};
save={...save,...repairBot.load(KEY)};
save.earned??=save.coins;if(repairBot.mend(save))repairBot.note('Mended your saved progress');
const recount=()=>{/* points only ever grow and set the rank; coins pay for avatars. Every coin won gives 1 point too */save.points=save.earned;save.owned=[...new Set(save.owned)].filter(i=>item(i));save.coins=Math.max(0,save.earned-save.owned.reduce((a,i)=>a+item(i).price,0))};recount();
const rank=()=>1+Math.floor(save.earned/PER);
let cloud=null,cloudT=0;
const local=()=>{if(repairBot.test)return;try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
const push=()=>{if(repairBot.test)return;clearTimeout(cloudT);if(cloud)cloudT=setTimeout(()=>cloud.set(JSON.parse(JSON.stringify({earned:save.earned,owned:save.owned,wear:save.wear,line:save.line&&{...save.line,path:JSON.stringify(save.line.path||[])},quiz:save.quiz,best:save.best,fair:save.fair||{}}))).catch(()=>{}),1500)};
const store=()=>{local();push()};
const showWallet=()=>{if(repairBot.test)return;document.querySelectorAll('.wallet').forEach(e=>e.textContent=num(save.coins));document.querySelectorAll('.points').forEach(e=>e.textContent=num(save.points));const left=PER-save.earned%PER;document.querySelectorAll('.rk').forEach(e=>e.textContent=`Rank ${num(rank())}, next in ${num(left)} P`);document.querySelector('.rs').textContent=`Rank ${num(rank())}`;document.querySelectorAll('.rkb').forEach(e=>e.style.width=save.earned%PER/PER*100+'%')};
let toastT;const toast=t=>{if(repairBot.test)return;$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,2600)};
const pay=n=>{if(repairBot.test)return;if(!Number.isFinite(n)){repairBot.note('Stopped a reward with a lost number');return}n=fairBot.payOk(Math.floor(n));if(n>0){fairBot.sum+=n;const r0=rank();save.earned+=n;recount();store();showWallet();if(rank()>r0){const nw=Math.floor(rank()/TIER)>Math.floor(r0/TIER);toast(`Rank ${num(rank())} reached!`+(nw?' 10 new avatar items are open.':''));setTimeout(()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*90)),260)}beep(880,.09);setTimeout(()=>beep(1320,.16),90)}};
let ac;
function beep(f,d=.08,type='triangle',v=.12){if(save.mute||repairBot.test)return;try{ac??=new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}}
const sndIcon=()=>['snd1','snd2'].forEach(i=>{$(i).innerHTML=`<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M4 10h4l6-5v16l-6-5H4z"/>${save.mute?'<path d="m18 10 5 6m0-6-5 6"/>':'<path d="M18 9c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>'}</svg>`;$(i).setAttribute('aria-pressed',!save.mute);$(i).onclick=()=>{save.mute=!save.mute;store();sndIcon();beep(660)}});

/* ---------- beach art, shared by every game ---------- */
function make(w,h,f){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);f(g);return c}
function circle(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function rr(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
const scenes={};
function beach(g,w,h,hz,sx=.62,shore=.62){
 const c=scenes[[w,h,hz,sx,shore]]??=make(w,h,g=>{
  const y=h*hz,s=y+(h-y)*shore;let q=g.createLinearGradient(0,0,0,y);q.addColorStop(0,'#ffc531');q.addColorStop(1,'#ffe48c');g.fillStyle=q;g.fillRect(0,0,w,h);
  const X=w*sx,Y=y-h*.13,R=Math.min(w,h)*.1;q=g.createRadialGradient(X,Y,R,X,Y,R*5);q.addColorStop(0,'#fffbd8');q.addColorStop(1,'#fff3a000');g.fillStyle=q;g.fillRect(0,0,w,y);circle(g,X,Y,R,'#fffef0');
  g.fillStyle='#f6cf80';g.beginPath();g.moveTo(w*.35,y);g.quadraticCurveTo(w*.7,y-h*.1,w,y-h*.13);g.lineTo(w,y);g.fill();
  g.fillStyle='#e0a24a';g.beginPath();g.moveTo(w*.62,y);g.quadraticCurveTo(w*.74,y-h*.03,w*.78,y-h*.11);g.quadraticCurveTo(w*.8,y-h*.14,w*.84,y-h*.11);g.lineTo(w,y-h*.075);g.lineTo(w,y);g.fill();
  q=g.createLinearGradient(0,y,0,s);q.addColorStop(0,'#ffd673');q.addColorStop(.6,'#efb757');q.addColorStop(1,'#bcd3a6');g.fillStyle=q;g.fillRect(0,y,w,s-y+14);
  for(let i=0;i<70;i++){const t=Math.random(),yy=y+t*(s-y),near=i<46;g.fillStyle=near?'#fff6cfd0':'#7fae8a88';g.beginPath();g.ellipse(near?X+rnd(-1,1)*w*(.05+t*.11):rnd(0,w),yy,rnd(8,26)*(.5+t),1.6,0,0,TAU);g.fill()}
  g.beginPath();g.moveTo(0,s+4);g.bezierCurveTo(w*.3,s+12,w*.4,s-14,w,s+6);g.lineTo(w,h);g.lineTo(0,h);q=g.createLinearGradient(0,s,0,h);q.addColorStop(0,'#f5cc84');q.addColorStop(1,'#dfa04b');g.fillStyle=q;g.fill();g.strokeStyle='#fffdf0';g.lineWidth=7;g.beginPath();g.moveTo(-5,s+4);g.bezierCurveTo(w*.3,s+12,w*.4,s-14,w+5,s+6);g.stroke();
  for(let i=0;i<w*(h-s)/420;i++)circle(g,rnd(0,w),rnd(s+12,h),1,i%2?'#ffe3a8':'#b97c34')});
 g.drawImage(c,0,0,w,h)}
function frond(g,len,a,droop){const ex=Math.cos(a)*len,ey=Math.sin(a)*len+droop,cx=Math.cos(a)*len*.55,cy=Math.sin(a)*len*.85-len*.22,P=t=>[2*(1-t)*t*cx+t*t*ex,2*(1-t)*t*cy+t*t*ey];
 for(let i=2;i<=26;i++){const t=i/26,[x,y]=P(t),[x0,y0]=P(t-.04),d=Math.atan2(y-y0,x-x0),l=len*.36*Math.sin(Math.PI*(.12+t*.8));
  for(const s of[-1,1]){const b=d+s*.95,tx=x+Math.cos(b)*l,ty=y+Math.sin(b)*l+l*.28;g.fillStyle=(i+(s>0))%3?'#2f6b34':'#1f4f2c';if(i%4==0)g.fillStyle='#4a8a3a';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x+tx)/2+2,(y+ty)/2-3,tx,ty);g.quadraticCurveTo((x+tx)/2,(y+ty)/2+3,x,y+1);g.fill()}}
 g.strokeStyle='#b79a3c';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke()}
/* palm sprite: 240 x 260, foot of the trunk at (120,256) */
const palm=make(240,260,g=>{for(let i=0;i<=40;i++){const t=i/40,x=120+Math.sin(t*1.5)*-12+t*18,y=256-t*166,w=11-t*4;g.fillStyle=i%4?'#7a4a20':'#50290f';g.beginPath();g.ellipse(x,y,w,4,0,0,TAU);g.fill()}
 g.translate(126,88);for(const[a,l,d]of[[-1.9,72,14],[-1.2,72,14],[-2.6,88,32],[-.5,88,32],[-3.05,92,58],[-.1,92,58],[2.85,70,66],[.3,70,66]])frond(g,l,a,d);for(const[x,y]of[[-8,5],[7,5],[0,11]]){circle(g,x,y,7,'#6d3f17');circle(g,x-2,y-2,2,'#b47a3c')}});
const drawPalm=(g,x,y,s)=>g.drawImage(palm,x-120*s,y-256*s,240*s,260*s);
function hibiscus(g,x,y,r){for(let i=0;i<5;i++){const a=i*TAU/5-1.2;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=i%2?'#f4574f':'#ff6b58';g.beginPath();g.ellipse(r*.55,0,r*.5,r*.4,0,0,TAU);g.fill();g.restore()}circle(g,x,y,r*.18,'#7d0d2a');g.strokeStyle='#ffd9a0';g.lineWidth=r*.08;g.beginPath();g.moveTo(x,y);g.lineTo(x+r*.35,y-r*.5);g.stroke();circle(g,x+r*.35,y-r*.5,r*.11,'#ffc62e')}
function text(g,s,x,y,size,c='#4a2410',al='center',halo){g.font=F(size);g.textAlign=al;g.textBaseline='middle';if(halo){g.lineJoin='round';g.lineWidth=size*.24;g.strokeStyle=halo;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
function ruler(g,x,y,cm){g.strokeStyle='#4a2410';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y-5);g.lineTo(x,y+5);g.moveTo(x,y);g.lineTo(x+cm,y);g.moveTo(x+cm,y-5);g.lineTo(x+cm,y+5);g.stroke();text(g,'1 cm',x+cm+8,y,15,'#4a2410','left','#fff3cf')}
function sandBlock(g,x,y,w,h,i=0){if(w<=0)return;const top=['#f7d695','#f3cd87','#efc47a'][i%3];rr(g,x,y,w,h,Math.min(5,w/2),'#c98f43');rr(g,x,y,w,h-5,Math.min(5,w/2),top);g.fillStyle='#d9a257';for(let k=0;k<w/13;k++){const q=(k*37+i*53)%97/97,r=(k*61+i*29)%89/89;g.fillRect(x+3+q*Math.max(0,w-7),y+4+r*(h-15),2,2)}g.fillStyle='#fff0c6';g.fillRect(x+3,y+2,Math.max(0,w-6),2)}
function log(g,len,th){rr(g,0,-th,len,th,4,'#7d4c22');g.fillStyle='#51290f';for(let i=12;i<len;i+=14)g.fillRect(i,-th,3,th);g.fillStyle='#a86d36';g.fillRect(0,-th+2,len,2)}
function motif(g,x,y,w,h,m,c){g.fillStyle=g.strokeStyle=c;g.lineWidth=h*.09;const u=Math.max(5,w/4.2);
 if(m===1){for(let i=y+h*.2;i<y+h;i+=h*.3)g.fillRect(x,i,w,h*.12);return}
 if(m===3){for(let j=y+h*.25;j<y+h;j+=h*.34){g.beginPath();for(let i=0;i<=w;i+=2)g.lineTo(x+i,j+Math.sin(i/w*TAU*2)*h*.07);g.stroke()}return}
 for(let j=0;j*u*1.05<h;j++)for(let i=0;i*u*1.5<w+u;i++){const X=x+(i*1.5+(j%2)*.75)*u,Y=y+(j*1.05+.5)*u;if(m===0){circle(g,X,Y,u*.24,c)}else if(m===2){for(let k=0;k<5;k++)circle(g,X+Math.cos(k*1.257)*u*.24,Y+Math.sin(k*1.257)*u*.24,u*.17,c)}else{g.beginPath();for(let k=0;k<10;k++)g.lineTo(X+Math.sin(k*Math.PI/5)*u*(k%2?.16:.38),Y-Math.cos(k*Math.PI/5)*u*(k%2?.16:.38));g.fill()}}}
function shape(g,P,c,m,mc){g.save();g.beginPath();P();g.fillStyle=c;g.fill();if(m!=null){g.clip();const b=m.b;motif(g,b[0],b[1],b[2],b[3],m.k,mc)}g.restore()}
/* avatar: feet at (x,y), 71 units tall at scale 1 */
function person(g,x,y,ph=0,it=item(save.wear.c),sc=1){const[,a,b]=it?it.sty:['','#fffdf4','#5fa8c4'],m=it?it.m:null,t=it?it.type:-1,s=Math.sin(ph)*9,skin='#c98556',limb='#b87549';g.save();g.translate(x,y);g.scale(sc,sc);g.lineCap='round';g.lineJoin='round';
 const P=(...p)=>()=>{p.forEach(q=>g.lineTo(...q));g.closePath()},box=(X,Y,w,h,r=5)=>()=>g.roundRect(X,Y,w,h,r),M=(X,Y,w,h)=>({k:m,b:[X,Y,w,h]});
 if(t===7){shape(g,P([-9,-46],[9,-46],[21,-6],[-21,-6]),a,M(-21,-46,42,40),b)}
 g.lineWidth=7;g.strokeStyle=t===2||t===8||t===9?a:t===5?'#33302e':t===6?'#8a6a3c':limb;for(const k of[-1,1]){g.beginPath();g.moveTo(k*3,-20);g.lineTo(k*4+s*k,-3);g.stroke();if(t===8||t===5||t===6||t===9){g.save();g.strokeStyle=t===8?b:'#3b2517';g.beginPath();g.moveTo(k*4+s*k,-5);g.lineTo(k*4+s*k+3,-3);g.stroke();g.restore()}}
 const arm=c=>{g.strokeStyle=c;g.lineWidth=t===8?7:5.5;for(const k of[-1,1]){g.beginPath();g.moveTo(k*9,-41);g.lineTo(k*15,-29+(k>0?-s*.4:s*.4));g.stroke();circle(g,k*15,-28+(k>0?-s*.4:s*.4),3,t===8?b:skin)}};
 const T=M(-11,-46,22,24);
 if(t<0){arm(a);rr(g,-9,-27,18,11,3,b);shape(g,box(-10,-46,20,23,6),a)}
 else if(t===0){arm(a);rr(g,-9,-27,18,12,3,'#1f5130');shape(g,box(-11,-46,22,24),a,T,b);g.strokeStyle=skin;g.lineWidth=3;g.beginPath();g.moveTo(-3,-46);g.lineTo(0,-40);g.lineTo(3,-46);g.stroke()}
 else if(t===1){arm(skin);shape(g,box(-9,-46,18,22),skin);rr(g,-10,-41,20,9,4,a);for(let i=-7;i<=7;i++){g.strokeStyle=i%2?b:a;g.lineWidth=2.6;g.beginPath();g.moveTo(i*1.35,-27);g.lineTo(i*2.2+s*.25,-8+(i%3));g.stroke()}rr(g,-11,-29,22,4,2,b);for(let i=0;i<9;i++){const q=Math.PI*i/8;circle(g,Math.cos(q)*9,-46+Math.sin(q)*9,2.4,i%2?'#ff6b58':'#fff')}}
 else if(t===2){arm(a);shape(g,box(-10,-46,20,28),a);shape(g,P([-10,-40],[10,-34],[10,-26],[-10,-32]),b);g.fillStyle=b;g.fillRect(-1,-46,2,9)}
 else if(t===3){arm(skin);shape(g,P([-7,-46],[7,-46],[8,-33],[17,-10],[-17,-10],[-8,-33]),a,M(-17,-46,34,36),b);rr(g,-9,-35,18,4,2,b)}
 else if(t===4){arm(a);rr(g,-9,-27,18,12,3,'#5b6d86');circle(g,0,-54,13.5,a);shape(g,box(-12,-46,24,26,7),a);shape(g,box(-7,-33,14,9,3),b);g.strokeStyle=b;g.lineWidth=1.6;g.beginPath();g.moveTo(-3,-44);g.lineTo(-3,-37);g.moveTo(3,-44);g.lineTo(3,-37);g.stroke()}
 else if(t===5){arm(a);shape(g,P([-11,-46],[11,-46],[14,-13],[-14,-13]),a);shape(g,P([-4,-46],[4,-46],[0,-34]),'#fff');for(const k of[-1,1]){for(let i=0;i<3;i++)circle(g,k*4.5,-32+i*6,1.6,b);rr(g,k*11-4,-47,8,4,2,b)}}
 else if(t===6){arm('#f1dfb8');rr(g,-9,-28,18,12,3,'#8a6a3c');shape(g,box(-10,-46,20,22),'#f1dfb8');for(const k of[-1,1])shape(g,box(k<0?-11:4,-46,7,23,3),a);shape(g,P([-7,-46],[7,-46],[0,-37]),b);rr(g,-11,-27,22,4,1,'#5a3519')}
 else if(t===7){arm(b);rr(g,-9,-27,18,12,3,'#5a3a78');shape(g,box(-10,-46,20,26,5),b);rr(g,-10,-29,20,4,1,'#e8b21a');circle(g,0,-44,3,'#e8b21a')}
 else if(t===8){arm(a);shape(g,box(-12,-46,24,28,7),a);shape(g,box(-7,-40,14,10,3),b);circle(g,-3,-35,1.8,'#e2364a');circle(g,3,-35,1.8,'#2f8f5b')}
 else{arm(a);shape(g,box(-10,-46,20,28,5),a);g.strokeStyle='#ffffff55';g.lineWidth=2;g.beginPath();g.moveTo(-6,-46);g.lineTo(4,-31);g.moveTo(6,-46);g.lineTo(-4,-31);g.stroke();rr(g,-11,-31,22,5,1,b);rr(g,6,-29,4,11,1,b)}
 circle(g,0,-55,10,skin);const face=()=>{circle(g,1,-55.5,1.6,'#3a1c0c');circle(g,7,-55.5,1.6,'#3a1c0c');g.strokeStyle='#7d2f1c';g.lineWidth=1.4;g.beginPath();g.arc(4,-52,2.6,.3,2.8);g.stroke()};
 if(t===9){shape(g,()=>g.arc(0,-55,11.5,0,TAU),a);rr(g,-7,-59,17,7,3,skin);circle(g,1,-55.5,1.5,'#3a1c0c');circle(g,7,-55.5,1.5,'#3a1c0c');g.strokeStyle=b;g.lineWidth=3;g.beginPath();g.moveTo(-10,-60);g.lineTo(-19,-64);g.moveTo(-10,-59);g.lineTo(-18,-56);g.stroke()}
 else if(t===8){face();g.fillStyle='#bfe8f255';g.strokeStyle=b;g.lineWidth=3;g.beginPath();g.arc(0,-56,14.5,0,TAU);g.fill();g.stroke()}
 else{face();const hair='#3a2114';
  if(t===1||t===3){g.fillStyle=hair;g.beginPath();g.arc(0,-56,11,Math.PI*.95,TAU*.97);g.lineTo(6,-60);g.lineTo(-6,-57);g.lineTo(-9,-45);g.lineTo(-13,-46);g.fill();for(let k=0;k<5;k++)circle(g,-8+Math.cos(k*1.257)*3,-62+Math.sin(k*1.257)*3,2.4,t===1?b:'#ff6b58');circle(g,-8,-62,1.8,'#ffe07a')}
  else if(t===4){g.strokeStyle=a;g.lineWidth=5;g.beginPath();g.arc(0,-55,11.5,Math.PI*.8,TAU*.93);g.stroke()}
  else if(t===5){rr(g,-10,-68,20,8,3,'#fff');rr(g,-10,-62,20,4,1,a);rr(g,2,-60,13,3,1.5,'#222');circle(g,2,-65,2,b)}
  else if(t===7){shape(g,P([-9,-61],[-11,-73],[-5,-67],[0,-75],[5,-67],[11,-73],[9,-61]),'#f2bd1d');circle(g,0,-65,2,'#e2364a')}
  else if(t===2){g.fillStyle=hair;g.beginPath();g.arc(0,-57,10.6,Math.PI*.9,TAU*1.02);g.lineTo(5,-62);g.fill()}
  else{const h=t===6?'#d9c08a':'#f3d083';g.fillStyle=h;g.beginPath();g.ellipse(0,-61,17,4,0,0,TAU);g.fill();rr(g,-9,-71,18,10,5,h);g.fillStyle=t<0?'#5fa8c4':t===6?a:b;g.fillRect(-9,-64,18,3)}}
 g.restore()}
/* airship: centred on (x,y), about 200 x 180 units; the avatar rides in it */
function airship(g,x,y,it,sc=1,ride=true){const[,a,b]=it.sty,m=it.m,t=it.type;g.save();g.translate(x,y);g.scale(sc,sc);g.lineCap=g.lineJoin='round';
 const P=(...p)=>()=>{p.forEach(q=>g.lineTo(...q));g.closePath()},E=(X,Y,rx,ry)=>()=>g.ellipse(X,Y,rx,ry,0,0,TAU),M=(X,Y,w,h)=>({k:m,b:[X,Y,w,h]}),ln=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()},R=(X,Y,k)=>ride&&person(g,X,Y,0,item(save.wear.c),k),wood='#8a5426',basket=()=>{rr(g,-23,46,46,28,6,'#b57935');for(let i=0;i<3;i++)rr(g,-23,52+i*8,46,2.5,1,'#8a5426');rr(g,-26,43,52,6,3,'#7a4417')};
 if(t===0){ln(wood,2,[-34,5],[-20,46]);ln(wood,2,[34,5],[20,46]);shape(g,()=>{g.moveTo(-20,24);g.bezierCurveTo(-90,-40,-50,-94,0,-94);g.bezierCurveTo(50,-94,90,-40,20,24)},a,M(-62,-94,124,112),b);rr(g,-21,19,42,7,3,b);R(0,72,.66);basket()}
 if(t===1){for(const k of[-1,1])shape(g,P([-70,-35],[-99,-35+k*36],[-82,-35+k*38],[-52,-35+k*16]),b);shape(g,E(4,-35,90,39),a,M(-86,-74,180,78),b);circle(g,92,-35,4,b);ln(wood,3,[-24,2],[-24,46]);ln(wood,3,[24,2],[24,46]);R(0,68,.66);basket()}
 if(t===2){for(const k of[-52,52]){ln(wood,2,[k,-30],[k*.8,36]);shape(g,E(k,-52,30,34),a,M(k-30,-86,60,68),b)}R(0,54,.95);shape(g,()=>{g.moveTo(-94,18);g.quadraticCurveTo(-70,40,0,40);g.quadraticCurveTo(70,40,94,18);g.quadraticCurveTo(78,72,0,72);g.quadraticCurveTo(-78,72,-94,18)},a);ln(b,5,[-66,50],[0,55],[66,50])}
 if(t===3){for(const q of[-1.1,-.65,-.2,.2,.65,1.1])shape(g,P([Math.sin(q)*4-7,-62],[Math.sin(q)*42,-62-Math.cos(q)*34],[Math.sin(q)*4+7,-62]),'#2f6b34');ln(wood,2,[-28,18],[-18,46]);ln(wood,2,[28,18],[18,46]);g.save();g.beginPath();g.ellipse(0,-22,46,46,0,0,TAU);g.fillStyle=a;g.fill();g.clip();g.strokeStyle=b;g.lineWidth=2.5;g.beginPath();for(let i=-9;i<9;i++){g.moveTo(i*15-50,-70);g.lineTo(i*15+50,30);g.moveTo(i*15+50,-70);g.lineTo(i*15-50,30)}g.stroke();g.restore();R(0,72,.66);basket()}
 if(t===4){R(4,2,1);shape(g,()=>{g.moveTo(-58,20);g.quadraticCurveTo(-92,8,-98,-28);g.quadraticCurveTo(-82,-20,-74,-10);g.quadraticCurveTo(-72,-28,-54,-34);g.quadraticCurveTo(-56,-6,-36,6)},a);shape(g,E(14,30,80,42),a);shape(g,()=>g.ellipse(24,46,66,24,0,0,TAU),b);circle(g,66,18,5,'#fff');circle(g,67,18,3,'#222');ln('#0004',3,[60,38],[76,40],[90,34]);shape(g,P([0,48],[-18,78],[24,58]),a);rr(g,-22,-14,52,8,4,'#e8b21a')}
 if(t===5){R(-6,-6,.95);for(const q of[[P([40,40],[70,76],[20,56])],[P([-40,40],[-78,70],[-20,56])]])shape(g,q[0],b);shape(g,E(80,24,20,16),b);circle(g,86,19,3,'#222');shape(g,()=>g.roundRect(-72,30,146,20,10),b);shape(g,()=>{g.arc(0,40,70,Math.PI,0);g.closePath()},a);g.save();g.beginPath();g.arc(0,40,70,Math.PI,0);g.clip();ln(b,4,[-30,-30],[-16,8],[-44,40]);ln(b,4,[30,-30],[16,8],[44,40]);ln(b,4,[-16,8],[16,8]);g.restore()}
 if(t===6){ln(wood,6,[-30,30],[-30,-84]);ln(wood,6,[34,30],[34,-92]);for(const[X,h]of[[-30,1],[34,1.08]]){shape(g,()=>{g.moveTo(X-26,-72*h);g.lineTo(X+22,-72*h);g.quadraticCurveTo(X+44,-40,X+22,-10);g.lineTo(X-26,-10);g.quadraticCurveTo(X-8,-40,X-26,-72*h)},b,M(X-28,-78,70,70),a)}shape(g,P([34,-94],[56,-88],[34,-82]),a);R(2,56,.85);shape(g,P([-92,8],[-62,20],[62,20],[98,6],[72,72],[-64,72]),a);ln(b,5,[-76,38],[82,38]);for(const X of[-44,-8,28,60])circle(g,X,54,6,b)}
 if(t===7){R(0,34,.95);g.fillStyle='#c9f1f666';g.strokeStyle='#ffffffcc';g.lineWidth=3;g.beginPath();g.ellipse(0,26,46,66,0,Math.PI,0);g.fill();g.stroke();shape(g,E(0,40,94,24),a);shape(g,E(0,32,60,11),b);for(let i=-3;i<=3;i++)circle(g,i*24,48-Math.abs(i)*2,5,i%2?b:'#fff6c0');shape(g,P([-22,62],[22,62],[40,86],[-40,86]),'#fff6a066')}
 if(t===8){ln(wood,5,[-40,30],[-40,-62],[40,-62],[40,30]);ln(wood,5,[0,-62],[0,-78]);shape(g,E(-46,-80,46,7),b);shape(g,E(46,-80,46,7),b);circle(g,0,-80,7,'#7a4417');R(0,44,.95);shape(g,()=>{g.arc(0,16,58,0,Math.PI);g.closePath()},'#7a4a20');shape(g,()=>g.roundRect(-62,10,124,14,7),a,M(-62,10,124,14),b);shape(g,P([-54,34],[-94,20],[-94,46]),a)}
 if(t===9){R(-6,10,.95);shape(g,P([-74,12],[-100,22],[-84,30],[-104,38],[-74,48]),'#ffb01e');shape(g,P([-30,8],[-72,-22],[-76,12]),b);shape(g,P([-30,52],[-72,82],[-76,48]),b);shape(g,()=>{g.moveTo(-76,6);g.lineTo(40,6);g.quadraticCurveTo(80,10,98,30);g.quadraticCurveTo(80,50,40,54);g.lineTo(-76,54);g.closePath()},a);shape(g,()=>{g.moveTo(52,7);g.quadraticCurveTo(82,12,98,30);g.quadraticCurveTo(82,48,52,53);g.closePath()},b);circle(g,28,30,11,b);circle(g,28,30,7,'#c9f1f6');for(const X of[-48,-20])circle(g,X,30,5,b)}
 g.restore()}
const BALL=['#f4574f','#ff9d2e','#2f8f5b','#1f8fa3','#e2367f','#8a5a2b','#7a4fb0','#c2202f','#0f6b63','#3d63b8'];
function ball(g,x,y,r,n){const c=BALL[(n-1)%10];circle(g,x,y,r,c);g.strokeStyle='#0002';g.lineWidth=3;g.beginPath();g.arc(x,y,r-1.5,0,TAU);g.stroke();g.fillStyle='#ffffff66';g.beginPath();g.ellipse(x-r*.35,y-r*.5,r*.32,r*.17,-.6,0,TAU);g.fill();text(g,n,x,y+1,r*1.05,'#fff')}

/* ---------- shell ---------- */
const GAMES=[]; // each games file adds its own
const cv=$('cv'),ctx=cv.getContext('2d');let G=null,cur=null,dpr=1,last=0,running=false,tick=0;
const ctl=(...b)=>{$('ctl').replaceChildren(...b.map(([t,f,c='btn alt',lab])=>{const e=document.createElement('button');e.textContent=t;e.className=c;e.onclick=v=>{repairBot.safe('tap',f);if(v.detail)e.blur()};if(lab)e.setAttribute('aria-label',lab);return e}));fit()};
function fit(){if(!G||repairBot.test)return;const s=$('stage'),k=Math.min((s.clientWidth-14)/G.w,(s.clientHeight-14)/G.h);dpr=Math.min(2,devicePixelRatio||1);cv.style.width=G.w*k+'px';cv.style.height=G.h*k+'px';cv.width=G.w*k*dpr;cv.height=G.h*k*dpr}
const fitObs=new ResizeObserver(fit);fitObs.observe($('stage'));
function panel(html,acts,res){if(repairBot.test)return;const p=$('panel');p.className=res?'res':'';p.innerHTML=html+'<div class="acts"></div>';acts.forEach(([t,f],i)=>{const b=document.createElement('button');b.className='btn'+(i?' alt':'');b.textContent=t;b.onclick=()=>{p.hidden=true;repairBot.safe('tap',f)};p.lastChild.append(b)});p.hidden=false;p.querySelector('.btn').focus({preventScroll:true})}
const calc=r=>`<ul class="calc">${r.map(([a,b])=>`<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>`;
function result(title,rows,coins,acts,paid){if(repairBot.test){fairBot.judge(rows,coins,paid);running=false;return}if(fairBot.given&&!running){repairBot.note('Stopped a prize from being paid twice');return}fairBot.given=true;if(!Number.isFinite(coins)){repairBot.note('Corrected a score with a lost number');coins=0}coins=fairBot.judge(rows,coins,paid);if(!paid)pay(coins);const b=save.best[cur.id]||0;if(coins>b){save.best[cur.id]=coins;store()}running=false;
 panel(`<h3>${title}</h3>${calc(rows)}<div class="big"><span><i>C</i>+${num(coins)}</span><span><i class="p">P</i>+${num(coins)}</span></div>`,acts||[['Play again',begin],['All games',home]],true);fairBot.after(rows,coins)}
function begin(){$('panel').hidden=true;fairBot.begin();running=true;G.start();fit()}
const view=v=>{for(const i of['home','play','shop'])$(i).hidden=i!==v;scrollTo(0,0)};
function home(){G?.leave?.();G=cur=null;running=false;view('home');drawMe();art()}
function open(id){cur=GAMES.find(x=>x.id===id);G=cur.make();view('play');$('gt').textContent=cur.name;ctl();running=false;G.start();fit();if(G.intro?.())return;panel(`<h3>${cur.name}</h3>${G.lead||''}<ul>${cur.rules.map(r=>`<li>${r}</li>`).join('')}</ul>`,[['Play',begin]]);fairBot.hello()}
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.033,(t-last)/1000||0);last=t;tick=t/1000;if(G)repairBot.frame(dt)}
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*G.w/r.width,(e.clientY-r.top)*G.h/r.height]};
cv.onpointerdown=e=>{if(!running)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}repairBot.safe('tap',()=>G.down?.(...pos(e)))};
cv.onpointermove=e=>{if(running)repairBot.safe('tap',()=>G.move?.(...pos(e)))};
cv.onpointerup=cv.onpointercancel=e=>{if(running)repairBot.safe('tap',()=>G.up?.(...pos(e)))};
addEventListener('keydown',e=>{if(!G||!running||e.target.closest?.('button'))return;if(e.code==='Space'){e.preventDefault();if(!e.repeat)repairBot.safe('tap',()=>G.press?.())}if(e.code.startsWith('Arrow')){e.preventDefault();repairBot.safe('tap',()=>G.arrow?.(e.code))}});
const keys=new Set;addEventListener('keydown',e=>{if(e.code.startsWith('Arrow'))keys.add(e.code)});addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
addEventListener('keyup',e=>{if(G&&running&&e.code==='Space')G.release?.()});
$('back').onclick=home;

