/* Hawaii Arcade: Repair Bot. Loaded before everything else.
   It watches the games, corrects what it can by itself and keeps a list of what it did.
   1. Drawing: impossible sizes and lost numbers are corrected before they reach the canvas.
   2. Games: a broken frame is skipped. If a game stays broken, its score is saved and the round starts again.
   3. Freezes: a game that stops without a result is woken up.
   4. Saved progress: damaged values are mended, and a backup copy takes over when the save is unreadable.
   5. Files: a file that did not load is fetched once more.
   6. Check-up: plays every game by itself while the home screen is idle, to find problems before you do.
   Small problems count too: it looks four times a second and repairs at the first sign, not after a while. */
const repairBot={
 log:[],seen:{},test:false,missing:[],streak:0,tries:{},stuck:0,quiet:false,
 LOGKEY:'hawaii-arcade-repairs',BACKUP:'hawaii-arcade-backup',
 now(){try{return cur}catch{return null}}, // the page may still be starting up
 note(what,detail=''){const now=Date.now();if(this.test){this.found.push(what+(detail?': '+detail:''));return}const l=this.log[0];if(l&&l.what===what&&now-l.t<60000){l.n=(l.n||1)+1;l.t=now;if(l.n>3&&now-(this.shown||0)<1000)return}else{this.log.unshift({t:now,what,n:1});this.log.length=Math.min(20,this.log.length)}this.shown=now;try{localStorage.setItem(this.LOGKEY,JSON.stringify(this.log))}catch{}if(detail)console.info('Repair Bot:',what,detail);this.show?.()},
 /* ---- 1. drawing ---- */
 mendCanvas(){const p=CanvasRenderingContext2D.prototype,bot=this,ok=a=>a.every(v=>typeof v!=='number'||Number.isFinite(v));
  const wrap=(n,radii)=>{const f=p[n];if(!f)return;p[n]=function(...a){if(!ok(a)){bot.note('Left out a shape with a lost number',n);bot.lostNumber(this);return n.startsWith('create')?f.call(this,...a.map(v=>Number.isFinite(v)?Math.max(0,v):0)):undefined}for(const i of radii)if(a[i]<0){a[i]=0;bot.note('Corrected a shape with a size below zero',n)}return f.apply(this,a)}};
  wrap('arc',[2]);wrap('ellipse',[2,3]);wrap('createRadialGradient',[2,5]);wrap('createLinearGradient',[]);const rr=p.roundRect;if(rr)p.roundRect=function(x,y,w,h,r){if(typeof r==='number'&&!(r>=0)){r=0;bot.note('Corrected a shape with a size below zero','roundRect')}return rr.call(this,x,y,w,h,r)}},
 /* ---- 2. games ---- */
 errs:[],lost:[],
 safe(where,f){try{const v=f();if(where==='move')this.moved=true;if(where==='draw'&&this.moved)this.streak=0;return v}catch(e){this.crash(where,e)}},
 /* one frame: moving and drawing are guarded apart, so the picture stays even when a move fails */
 frame(dt){this.moved=false;this.safe('move',()=>{if(running||G.always)G.update?.(dt)});if(!G)return;this.safe('draw',()=>{ctx.setTransform(cv.width/G.w,0,0,cv.height/G.h,0,0);G.draw(ctx)})},
 cleanPen(){for(let i=0;i<30;i++)ctx.restore();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.globalCompositeOperation='source-over'},
 letGo(){keys.clear();for(const k of['release','up'])try{if(running)G?.[k]?.(-999,-999)}catch{}},
 crash(where,e){const m=String(e?.message||e),name=this.now()?.name||'the page',now=Date.now();if(this.test){this.found.push(m);return}this.errs=this.errs.filter(t=>now-t<5000);this.errs.push(now);
  if(where==='tap'){this.note('Fixed a button or tap in '+name,m);try{keys.clear()}catch{}}else if(where==='hidden')this.note('Caught a hidden error in '+name,m);else if(where==='card')this.note('Skipped a broken card picture',m);else{this.streak++;if(where==='draw')this.cleanPen();this.note((where==='draw'?'Cleaned up the picture in ':'Skipped a broken moment in ')+name,m)}
  if(this.streak>=4||this.errs.length>=8)this.recover('broke')},
 lostNumber(c){if(this.test||!G||c!==ctx)return;const now=Date.now();this.lost=this.lost.filter(t=>now-t<1500);this.lost.push(now);if(this.lost.length>=25&&now-(this.lostFix||0)>60000){this.lostFix=now;this.lost=[];setTimeout(()=>{if(G&&running)this.recover('lost a number')},0)}},
 recover(why){const id=cur?.id,name=cur?.name;this.streak=0;this.stuck=0;this.errs=[];if(id)this.cleanPen();if(!id)return;const now=Date.now(),L=this.tries[id]=(this.tries[id]||[]).filter(t=>now-t<60000);L.push(now);
  if(L.length>3){this.note(`${name} kept failing, so it was closed`);try{home()}catch{location.reload()}toast(`${name} needs a rest. Your coins are safe.`);return}
  const old=G,had=save.earned;if(running&&L.length===1&&typeof G?.end==='function'){try{G.end('Repair Bot saved your score');if(!$('panel').hidden){this.note(`Saved the score of ${name} after it ${why}`);toast('Repair Bot fixed a problem.');return}}catch{}}
  save.earned=Math.max(had,save.earned);running=false;try{G=cur.make();fit();begin();this.note(`Restarted ${name} after it ${why}`);toast('Repair Bot fixed a problem. Here we go again!')}catch(e){G=old;this.note(`${name} could not restart, so it was closed`,String(e));try{home()}catch{}}},
 /* ---- 4. saved progress ---- */
 read(key){let raw=null;try{raw=localStorage.getItem(key);if(raw==null)return null;const d=JSON.parse(raw);if(d&&typeof d==='object'&&!Array.isArray(d))return d}catch{}return raw==null?null:false},
 load(key){let d=this.read(key);const b=this.read(this.BACKUP);if(d===false||d===null&&b){if(b){this.note('Your saved progress was unreadable, so the backup was used');return b}if(d===false)this.note('Your saved progress was unreadable, so a new one was started');return{}}
  if(d&&b&&Number.isFinite(b.earned)&&b.earned>(Number.isFinite(d.earned)?d.earned:Number(d.coins)||0)){this.note('Brought back points from the backup');d.earned=b.earned;d.owned=[...(Array.isArray(d.owned)?d.owned:[]),...(Array.isArray(b.owned)?b.owned:[])]}return d||{}},
 mend(s){let n=0;const int=v=>Number.isFinite(v)&&v>=0,set=(o,k,v)=>{o[k]=v;n++};
  if(!int(s.earned))set(s,'earned',Math.max(0,Math.floor(Number(s.earned)||0)));else if(s.earned%1)set(s,'earned',Math.floor(s.earned));if(s.earned>Number.MAX_SAFE_INTEGER)set(s,'earned',Number.MAX_SAFE_INTEGER);
  if(!Array.isArray(s.owned))set(s,'owned',[]);const good=[...new Set(s.owned)].filter(i=>typeof i==='string'&&item(i));if(good.length!==s.owned.length)set(s,'owned',good);
  if(!s.wear||typeof s.wear!=='object'||Array.isArray(s.wear))set(s,'wear',{});for(const k of Object.keys(s.wear)){const i=s.wear[k];if(!/^[cs]$/.test(k)||typeof i!=='string'||i[0]!==k||!s.owned.includes(i)){delete s.wear[k];n++}}
  if(!s.best||typeof s.best!=='object'||Array.isArray(s.best))set(s,'best',{});for(const k of Object.keys(s.best))if(!int(s.best[k])){delete s.best[k];n++}
  const L=s.line;if(L!=null&&(typeof L!=='object'||!int(L.el)&&L.el!=null||L.path!=null&&!Array.isArray(L.path)||L.seed&&typeof L.seed!=='string'))set(s,'line',null);
  const q=s.quiz;if(q!=null&&(typeof q!=='object'||q.v===2&&(!q.sub||!q.seen||typeof q.sub!=='object'||Object.values(q.sub).some(a=>!a||typeof a.seed!=='string'||!Array.isArray(a.got)))))set(s,'quiz',null);
  if(typeof s.mute!=='boolean')set(s,'mute',!!s.mute);return n},
 /* ---- 3. freezes, and a look at everything four times a second ---- */
 watch(){if(this.test||document.hidden)return;const now=Date.now(),vis=i=>!$(i).hidden;this.beat=(this.beat||0)+1;
  if(vis('play')&&G){if(!running&&$('panel').hidden){this.stuck=this.stuck||now;if(now-this.stuck>2200)this.recover('froze')}else this.stuck=0;if(!G)return;
   if(running&&vis('panel')){$('panel').hidden=true;this.note('Closed a card that covered the game')}
   const s=$('stage'),k=Math.min((s.clientWidth-14)/G.w,(s.clientHeight-14)/G.h);if(s.clientWidth>40&&s.clientHeight>40&&(cv.width<10||Math.abs(cv.clientWidth-G.w*k)>4||Math.abs(cv.width/cv.height-G.w/G.h)>.03)){if(++this.odd>1){fit();this.odd=0;this.note('Put the game picture back to the right size')}}else this.odd=0}else this.stuck=0;
  const open=['home','play','shop'].filter(vis);if(open.length!==1){this.note('Put the right screen back');if(G)view('play');else home()}
  else if(open[0]==='play'&&!G){this.note('An empty game screen was closed');home()}
  const n=this.mend(save),b=n||this.beat%20===0?this.read(this.BACKUP):null;if(n){if(b){this.mend(b);save.earned=Math.max(save.earned,b.earned);save.owned=[...new Set([...save.owned,...b.owned])];for(const k of['c','s'])if(!save.wear[k]&&b.wear[k])save.wear[k]=b.wear[k];for(const k in b.best)save.best[k]=Math.max(save.best[k]||0,b.best[k])}this.note('Mended your saved progress');recount();store();showWallet()}
  else{const c=save.coins,p=save.points;recount();if(c!==save.coins||p!==save.points){this.note('Counted your coins again');store();showWallet()}else if([...document.querySelectorAll('.wallet')].some(e=>e.textContent!==num(save.coins))||[...document.querySelectorAll('.points')].some(e=>e.textContent!==num(save.points))){this.note('Corrected the coins on the screen');showWallet()}
   if(this.beat%20===0)try{if(!b||!(b.earned>save.earned))localStorage.setItem(this.BACKUP,JSON.stringify(save))}catch{}}},
 /* ---- 5. files ---- */
 reload(){if(!this.missing.length){try{sessionStorage.removeItem('hawaii-retry')}catch{}return}let tried=true;try{tried=sessionStorage.getItem('hawaii-retry')==='1';sessionStorage.setItem('hawaii-retry','1')}catch{}this.note(tried?'A game file is missing. The other games still work':'A game file did not load, so the page was opened again',this.missing.join());if(!tried)location.reload()},
 /* ---- 6. check-up: play each game without coins, sound or saving ---- */
 tryGame(q,frames=260){const o=document.createElement('canvas');o.width=o.height=64;const g=o.getContext('2d'),keep=[G,cur,running,tick],later=window.setTimeout,saved=JSON.stringify(save);this.found=[];this.test=true;window.setTimeout=()=>0;
  try{cur=q;running=true;G=q.make();G.start();for(let i=0;i<frames;i++){tick+=1/60;const x=Math.random()*G.w,y=Math.random()*G.h,k=i%7;if(k===0)G.down?.(x,y);if(k===2)G.move?.(x,y);if(k===4)G.up?.(x,y);if(i%11===0)G.press?.();if(i%11===5)G.release?.();if(i%13===0)G.arrow?.(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'][Math.floor(Math.random()*4)]);if(i%40===20&&$('ctl').children.length)$('ctl').children[Math.floor(Math.random()*$('ctl').children.length)].onclick?.({detail:0});G.update?.(1/60);if(i%4===0){g.setTransform(.08,0,0,.08,0,0);G.draw(g)}if(!running){running=true;G.start()}}}
  catch(e){this.found.push(String(e?.message||e))}window.setTimeout=later;[G,cur,running,tick]=keep;save=JSON.parse(saved);keys.clear();this.test=false;$('ctl').replaceChildren();return[...new Set(this.found)]},
 /* the quiet check-up: one short test at a time, only while you are not doing anything on the home screen */
 checked:new Map,
 auto(){let busy=Date.now();for(const e of['pointerdown','pointermove','keydown','wheel','touchstart','scroll'])addEventListener(e,()=>busy=Date.now(),{passive:true,capture:true});
  const next=()=>{const q=GAMES.find(q=>!this.checked.has(q.id));if(!q){this.show();return}if(!this.test&&!this.manual&&!document.hidden&&!G&&!$('home').hidden&&Date.now()-busy>1800){const f=this.tryGame(q,70);this.checked.set(q.id,f);if(f.length)this.note(`Found a problem in ${q.name}. Repair Bot will guard it while you play`,f[0]);if(this.checked.size%5===0||this.checked.size===GAMES.length)this.show()}setTimeout(next,this.checked.size<GAMES.length?350:0)};setTimeout(next,2500)},
 async check(say=()=>{}){this.manual=true;const copy=JSON.stringify(save),bad=[];let fixed=this.mend(save);for(const[i,q]of GAMES.entries()){if(G)break;say(i,GAMES.length,q.name);const before=JSON.stringify(save);let f=this.tryGame(q);if(f.length)f=this.tryGame(q);save=JSON.parse(before);this.checked.set(q.id,f);if(f.length)bad.push([q.name,f[0]]);await new Promise(r=>setTimeout(r,0))}save=JSON.parse(copy);fixed=Math.max(fixed,this.mend(save));recount();local();showWallet();for(const[n,m]of bad)this.note(`Found a problem in ${n}. Repair Bot will guard it while you play`,m);if(fixed)this.note('Mended your saved progress');this.manual=false;return{games:GAMES.length,bad,fixed}},
 face:'<svg viewBox="0 0 90 84" width="76" height="71" aria-hidden="true"><path d="M45 18V9" stroke="#4a2410" stroke-width="4"/><circle cx="45" cy="8" r="6" fill="#ffc62e"/><rect x="12" y="18" width="66" height="46" rx="15" fill="#e2364a"/><rect x="20" y="27" width="50" height="25" rx="10" fill="#fffaf0"/><circle cx="35" cy="39" r="6" fill="#4a2410"/><circle cx="55" cy="39" r="6" fill="#4a2410"/><path d="M70 82 84 62" stroke="#7a8890" stroke-width="7" stroke-linecap="round"/><circle cx="84" cy="60" r="7" fill="none" stroke="#7a8890" stroke-width="5"/><path d="M28 73h34" stroke="#1f5130" stroke-width="8" stroke-linecap="round"/></svg>',
 start(){const box=$('repair');if(!box)return;box.innerHTML=this.face+'<div><h2>Repair Bot</h2><p id="rbs"></p><ul id="rbl"></ul></div><button class="btn alt" id="rbb">Check all games</button>';const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' days ago'};
  const W=()=>this.checked.size>=GAMES.length?`All ${GAMES.length} games tested and fine.`:this.checked.size?`Watching every game. ${this.checked.size} of ${GAMES.length} tested quietly.`:`Watching all ${GAMES.length} games, even for small problems.`;this.show=()=>{$('rbs').textContent=this.log.length?`${W()} Latest repairs:`:`${W()} Nothing needed fixing so far.`;$('rbl').replaceChildren(...this.log.slice(0,4).map(l=>{const e=document.createElement('li');e.textContent=`${l.what}${l.n>1?`, ${l.n} times`:''} (${ago(l.t)})`;return e}))};this.show();
  $('rbb').onclick=async()=>{const b=$('rbb');b.disabled=true;const r=await this.check((i,n,name)=>{$('rbs').textContent=`Testing ${i+1} of ${n}: ${name}`});b.disabled=false;this.show();$('rbs').textContent=r.bad.length?`Checked ${r.games} games. ${r.bad.length} need care, and Repair Bot will guard them while you play.`:`Checked ${r.games} games and your saved progress. Everything works.`};
  setInterval(()=>{try{this.watch()}catch(e){console.info('Repair Bot:',e)}},250);for(const e of['blur','pagehide'])addEventListener(e,()=>this.letGo());document.addEventListener('visibilitychange',()=>{if(document.hidden)this.letGo()});addEventListener('pointerdown',()=>{try{if(ac?.state==='suspended')ac.resume()}catch{}},true);this.auto()}};
try{const l=JSON.parse(localStorage.getItem(repairBot.LOGKEY)||'[]');if(Array.isArray(l))repairBot.log=l.filter(x=>x&&typeof x.what==='string'&&Number.isFinite(x.t)).slice(0,20)}catch{}
repairBot.mendCanvas();
addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT'){repairBot.missing.push(e.target.getAttribute('src'));return}if(e.error)repairBot.crash('hidden',e.error)},true);
addEventListener('unhandledrejection',e=>{repairBot.note('Caught a hidden error',String(e.reason?.message||e.reason));e.preventDefault()});
addEventListener('load',()=>repairBot.reload());
