/* Fair Bot: looks after two things that are not crashes.
   1. Rules: it knows the prize rules from the handwritten notes. It works out every prize a second time and corrects it when it differs.
   2. Difficulty: it sees how you do and makes the next round a little easier or harder. It only changes how fast and how sharp the
      enemies or moving parts are. Prizes, health, costs and time limits stay as the notes say. */
const fairBot={
 MIN:-6,MAX:4,time:0,sum:0,quit:false,given:false,
 /* what counts as a poor and as a strong round; the optional third value picks the number of a result row instead of C */
 AIM:{stack:[12,100],bridge:[149,1500],wall:[15,150],race:[150,3000],tank:[0,100],defense:[25,150],charge:[15,120,0],air:[12,90],fit:[20,400],snake:[60,500],duel:[0,100],troop:[0,100],naval:[0,100],guard:[0,500],arrow:[2,25,0],bird:[0,100],kart:[0,100],house:[100,1000],cart:[0,700],javelin:[0,300],shoot:[90,225],homer:[60,240],tower:[0,1000],code:[0,100],dunk:[150,1800],maze:[200,700],space:[150,2250],bullet:[150,450],base:[0,500],hill:[15,120,0],spy:[200,2500],tiny:[300,1000],donut:[50,150]},
 /* games with a fixed length in seconds: shortest and longest */
 TIME:{mole:[179,181.5],bell:[179,181.5],dunk:[179,181.5],plow:[179,181.5],homer:[165,181.5]},
 /* prizes that are paid during a game */
 PAYS:{bridge:n=>n>0&&n<=150&&n%10===0,cart:n=>n===100,house:n=>n===100,farm:n=>n>0&&n<=500&&n%50===0,coin:n=>n>=5&&n<=250&&n%5===0,dice:n=>n===50||n===100,quiz:n=>[50,300,500,700].includes(n)},
 /* the prize rules, worked out again from what the result card shows: n(i) is the first number of row i, v(i) its words */
 PRIZE:{
  shape:(n,v,r)=>Math.floor(n(r.length-1)/10),stack:n=>n(0)*2+n(2),merge:n=>n(2)*2,line:(n,v)=>{const s=v(0).split(':').reduce((a,b)=>a*60+Number(b),0);return s<300?1000:s>=1200?10:Math.max(10,Math.floor(1000/2**Math.floor(s/300)))},stop:n=>Math.max(0,100-Math.abs(n(0)-n(1))*5),
  candy:n=>n(1)*10,wall:n=>n(1)*3,race:n=>n(1)*5,fox:n=>n(0)<=100?100:50,snow:(n,v)=>v(0).split(':').reduce((a,b)=>a*60+Number(b),0)<=180?100:50,mole:n=>n(0)*3,bird:(n,v,r)=>r[1][0]==='Win'?100:0,
  animal:(n,v,r)=>[0,0,50,100][r.filter(a=>a[1]==='Win').length],tank:n=>n(0)===5?100:n(0)>2?70:0,defense:n=>n(0),chick:n=>n(0)+n(1)+n(2),bell:n=>n(0)*10,charge:n=>n(0)*3-n(1),air:n=>n(0),fit:n=>n(0)*10,snake:n=>n(0)*5,
  duel:n=>n(1)<=0?100:0,troop:n=>n(1)<=0?100:0,naval:n=>n(1)<=0?100:0,guard:n=>n(0)>=15?500:0,arrow:n=>n(0)*10+n(2)*1000,kart:n=>[100,70,50][n(0)-1]||0,house:(n,v,r)=>n(r[0][0].startsWith('Quakes')?0:1)*100,cart:n=>n(0)*100,
  javelin:(n,v)=>{const[a,b]=v(0).match(/\d+/g).map(Number);return a>b?300:0},shoot:(n,v,r)=>r.slice(0,5).reduce((a,q,i)=>a+n(i),0),burger:(n,v,r)=>{const w=r.slice(0,5).filter(a=>a[1]!=='Right').length;return w===0?300:w<3?150:0},plow:n=>n(0)*3,homer:n=>n(1)*15,
  tower:n=>n(0)>n(1)?1000:0,code:n=>n(0)>n(1)?100:n(0)<n(1)?0:null,dunk:n=>n(0)*50,maze:n=>n(0)*100,farm:n=>n(0)*50,space:n=>n(0)*150,bullet:n=>n(0)*10,base:(n,v,r)=>n(0)>0&&r[1][0]==='Win'?500:0,hill:n=>n(0)*10-n(1),spy:n=>n(0)*100,tiny:n=>n(0)*100,donut:n=>n(0)*50},
 should(id,rows){const f=this.PRIZE[id];if(!f)return null;const v=i=>String(rows[i]?.[1]??''),n=i=>{const m=v(i).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?Number(m[0]):NaN};try{const c=f(n,v,rows);return Number.isFinite(c)?c:null}catch{return null}},
 /* ---- rules ---- */
 begin(){this.time=0;this.sum=0;this.quit=false;this.given=false},
 beat(dt){if(!running)return;this.time+=dt;const t=this.TIME[cur?.id];if(t&&this.time>t[1]+2)repairBot.recover('ran past its time limit')},
 payOk(c){const f=this.PAYS[cur?.id];if(!f||!c||f(c))return c;const good=[1000,700,500,300,250,150,100,50,10,5].filter(f).sort((a,b)=>Math.abs(a-c)-Math.abs(b-c))[0]??0;repairBot.note(`Corrected a prize in ${cur.name} from ${num(c)} to ${num(good)} C`);return good},
 judge(rows,coins,paid){const id=cur.id,d=this.should(id,rows);if(repairBot.test){if(d!=null&&d!==coins)repairBot.found.push(`The prize was ${coins} C, but the rule gives ${d} C`);return coins}
  let c=paid&&this.PAYS[id]?this.sum:d??coins;if(id==='snow'&&Math.abs(this.time-180)>.3)c=this.time<=180?100:50;
  const t=this.TIME[id];if(t&&this.time<t[0]&&!this.quit)repairBot.note(`${cur.name} ended before its time was up`);
  if(c!==coins){repairBot.note(`Corrected the prize of ${cur.name} from ${num(coins)} to ${num(c)} C`);for(let i=rows.length-1;i>=0;i--)if(/ C$/.test(String(rows[i][1]))){rows[i][1]=num(c)+' C';break}}return c},
 /* ---- difficulty ---- */
 level(id=cur?.id){const l=save.fair?.[id]?.l;return this.AIM[id]&&Number.isInteger(l)?clamp(l,this.MIN,this.MAX):0},
 entry(id){save.fair??={};return save.fair[id]??={l:0,p:0,s:0}},
 shift(d,by){const id=cur.id,e=this.entry(id),l=clamp(e.l+d,this.MIN,this.MAX);e.p=e.s=0;if(l===e.l){store();return d<0?'This is already as easy as it gets.':'This is already as hard as it gets.'}e.l=l;store();repairBot.note(`Made ${cur.name} a little ${d<0?'easier':'harder'}${by?', as you asked':''}`);return`The next round will be a little ${d<0?'easier':'harder'}.`},
 learn(rows,coins){const a=this.AIM[cur.id];if(!a)return'';const x=a[2]==null?coins:Number(String(rows[a[2]][1]).replace(/,/g,'').match(/\d+/)?.[0]||0),e=this.entry(cur.id);if(x>=a[1]){e.s++;e.p=0}else if(x<=a[0]){if(!this.quit)e.p++;e.s=0}else e.p=e.s=0;
  if(e.p>=2&&e.l>this.MIN)return this.shift(-1);if(e.s>=3&&e.l<this.MAX)return this.shift(1);store();return''},
 after(rows,coins){const box=document.createElement('div'),p=document.createElement('p');box.className='fair';p.setAttribute('aria-live','polite');p.textContent=this.learn(rows,coins);const btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>repairBot.safe('tap',()=>{p.textContent=f()});box.append(b)};
  if(this.AIM[cur.id]){btn('Too hard',()=>this.shift(-2,1));btn('Too easy',()=>this.shift(2,1))}
  btn('Looks wrong',()=>{const d=this.should(cur.id,rows),say=cur.rules.filter(r=>/\d C\b|in C\b/.test(r)).join(' ');repairBot.note(`You said something looks wrong in ${cur.name}`);repairBot.checked.delete(cur.id);repairBot.auto?.again?.();return`${d==null||d===coins?`I counted again: ${num(coins)} C is right.`:`I counted ${num(d)} C.`} The rule: ${say} I will test this game again when you are on the home screen.`});
  box.append(p);$('panel').append(box)},
 hello(){const l=this.level();if(!l)return;const p=document.createElement('p');p.className='fair';p.textContent=`Fair Bot set this game ${Math.abs(l)>3?'much':'a little'} ${l<0?'easier':'harder'} for you.`;$('panel').insertBefore(p,$('panel').querySelector('.acts'))},
 mend(s){let n=0;if(s.fair==null)return 0;if(typeof s.fair!=='object'||Array.isArray(s.fair)){s.fair={};return 1}for(const k in s.fair){const e=s.fair[k];if(!e||!Number.isInteger(e.l)||e.l<this.MIN||e.l>this.MAX||!Number.isInteger(e.p)||!Number.isInteger(e.s)){delete s.fair[k];n++}}return n}
};
/* the games ask this for their speed: 1 is normal, below 1 is easier, above 1 is harder */
const hard=(k=1)=>1.08**(fairBot.level()*k);
