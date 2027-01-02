/* Hawaii Arcade: home screen, avatar shop and saving. Loaded last. */
const art=()=>GAMES.forEach(q=>repairBot.safe('card',()=>{const c=$('art-'+q.id),g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);q.art(g)}));
const SETS=['Action','Build and draw','Hunt and battle','Luck and wits'];
$('cards').innerHTML=SETS.map(t=>`<section><h2 class="set">${t}</h2><div class="grid">${GAMES.filter(q=>q.set===t).map(q=>`<button class="card" id="card-${q.id}"><canvas id="art-${q.id}" width="640" height="360" aria-hidden="true"></canvas><div><h3>${q.name}</h3><p>${q.tag}</p></div></button>`).join('')}</div></section>`).join('');
GAMES.forEach(q=>$('card-'+q.id).onclick=()=>{repairBot.safe('tap',()=>open(q.id));if(!G?.draw)home()});
/* ---------- avatar shop ---------- */
let tab='c',flt='all',pick=null;
const lockSvg='<svg width="30" height="36" viewBox="0 0 30 36" aria-hidden="true"><path d="M8 16v-6a7 7 0 0 1 14 0v6" fill="none" stroke="#4a2410" stroke-width="4"/><rect x="3" y="15" width="24" height="19" rx="5" fill="#4a2410"/><circle cx="15" cy="24" r="3.4" fill="#ffc62e"/></svg>';
const thumb=(c,it)=>{const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,240,200);if(it.kind==='c')person(g,120,190,0,it,2.45);else airship(g,120,106,it,1.12,false)};
const lazy=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){lazy.unobserve(e.target);thumb(e.target,item(e.target.dataset.i))}}),{rootMargin:'300px'});
const state=it=>save.owned.includes(it.id)?'own':rank()<it.req?'lock':'';
function label(it){const st=state(it);return st==='own'?(save.wear[it.kind]===it.id?(it.kind==='c'?'Wearing':'Flying'):'Owned'):st?`Rank ${num(it.req)}`:num(it.price)+' C'}
function paintCard(e){const it=item(e.dataset.i),st=state(it);e.className='it '+st+(pick===it.id?' sel':'');e.querySelector('b').textContent=label(it);const l=e.querySelector('svg');if(st==='lock'&&!l)e.insertAdjacentHTML('beforeend',lockSvg);if(st!=='lock')l?.remove()}
/* shows ranks up to 299 ahead; long lists are added in pieces while scrolling */
let queue=[];const more=new IntersectionObserver(E=>{if(E.some(e=>e.isIntersecting))grow()},{rootMargin:'500px'});
function grow(){const box=$('items'),end=$('end');if(!end)return;more.unobserve(end);const part=queue.splice(0,8);end.insertAdjacentHTML('beforebegin',part.map(([q,L])=>`${q===-2?'':'<h3>'}${q===-2?'':q<0?'Your items':q?`${q>rank()?'Opens':'Opened'} at rank ${num(q)}`:'Open from the start'}${q===-2?'':'</h3>'}`+L.map(i=>`<button class="it" data-new data-i="${i.id}"><canvas width="240" height="200" data-i="${i.id}"></canvas><span>${i.name}</span><b></b></button>`).join('')).join(''));
 box.querySelectorAll('[data-new]').forEach(e=>{delete e.dataset.new;paintCard(e);lazy.observe(e.firstChild)});if(queue.length)more.observe(end)}
function rack(){const rk=rank(),lim=rk+SEE,groups=[];
 $('tabs').innerHTML=[['c','Clothes'],['s','Airships']].map(([v,l])=>`<button data-t="${v}" aria-pressed="${tab===v}">${l}</button>`).join('')+'<hr>'+[['all','All'],['open',`Open (${num((Math.floor(rk/TIER)+1)*10)})`],['next','Coming next'],['own',`Owned (${save.owned.length})`]].map(([v,l])=>`<button data-f="${v}" aria-pressed="${flt===v}">${l}</button>`).join('');
 if(flt==='own'){const L=save.owned.map(item).filter(i=>i.kind===tab).reverse();for(let i=0;i<L.length;i+=20)groups.push([i?-2:-1,L.slice(i,i+20)])}
 else{for(let q=0;q<lim;q+=TIER)if(flt==='all'||(q<=rk)===(flt==='open'))groups.push([q,rankBot.row(tab,q)]);if(flt==='open')groups.reverse()}
 lazy.disconnect();more.disconnect();queue=groups;$('items').innerHTML=(groups.length?'':'<p id="none">Nothing here yet. Win coins in the games and buy your first item.</p>')+`<p id="end">${flt==='all'||flt==='next'?`Rank Bot never stops making new ranks. Rank ${num(lim)} and above stay hidden until you get closer.`:''}</p>`;grow()}
function look(){const g=$('pv').getContext('2d'),it=item(pick),c=it?.kind==='c'?it:item(save.wear.c),sh=it?.kind==='s'?it:item(save.wear.s);g.setTransform(2,0,0,2,0,0);beach(g,500,450,.62,.5,.45);const w0=save.wear.c;save.wear.c=c?.id;
 if(sh)airship(g,335,178,sh,1.42);drawPalm(g,460,420,.7);g.fillStyle='#7a3f0a40';g.beginPath();g.ellipse(125,407,54,8,0,0,TAU);g.fill();person(g,125,405,0,c,3.7);save.wear.c=w0;
 const b=$('pb');b.hidden=!it;if(!it){$('pn').textContent='Your avatar';$('ps').textContent='Tap any item to try it on.';return}
 const st=state(it),on=save.wear[it.kind]===it.id;$('pn').textContent=it.name;b.disabled=false;
 if(st==='own'){$('ps').textContent=on?(it.kind==='c'?'You are wearing it':'You are flying it'):'You own it';b.textContent=on?(it.kind==='c'?'Take off':'Park it'):(it.kind==='c'?'Wear':'Fly');b.onclick=()=>{on?delete save.wear[it.kind]:save.wear[it.kind]=it.id;store();refresh()}}
 else if(st==='lock'){$('ps').textContent=`${num(it.price)} C, opens at rank ${num(it.req)}`;b.textContent='Locked';b.disabled=true}
 else{const short=it.price-save.coins;$('ps').textContent=short>0?`${num(short)} C more needed`:`Price ${num(it.price)} C`;b.textContent=short>0?`${num(it.price)} C`:'Buy';b.disabled=short>0;b.onclick=()=>{if(save.coins<it.price||state(it))return;save.owned.push(it.id);save.wear[it.kind]=it.id;recount();store();showWallet();beep(784,.12);setTimeout(()=>beep(1175,.25),110);toast(it.name+' is yours!');refresh()}}}
function refresh(){look();$('items').querySelectorAll('.it').forEach(paintCard);const f=$('tabs').querySelector('[data-f=own]');if(f)f.textContent=`Owned (${save.owned.length})`}
function shop(){G?.leave?.();G=cur=null;running=false;pick=null;view('shop');rack();look()}
$('tabs').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.t)tab=d.t;if(d.f)flt=d.f;rack()};
$('items').onclick=e=>{const b=e.target.closest('.it');if(!b)return;pick=b.dataset.i;refresh()};
$('me').onclick=shop;$('back2').onclick=home;
function drawMe(){const g=$('mecv').getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#ffd257';g.fillRect(0,0,120,120);circle(g,60,56,42,'#fff3b8');person(g,60,200,0,item(save.wear.c),2.45);const s=item(save.wear.s),f=$('fly');f.hidden=!s;if(s){const q=f.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,420,400);airship(q,210,205,s,1.9)}}
/* progress also follows the signed-in player to other devices */
function merge(d){if(!d)return;save.earned=Math.max(save.earned,Number(d.earned)||0);const fresh=!save.owned.length&&!Object.keys(save.wear).length;save.owned=[...save.owned,...(Array.isArray(d.owned)?d.owned:[])];if(fresh)for(const k of['c','s'])if(item(d.wear?.[k]))save.wear[k]=d.wear[k];if(d.fair&&typeof d.fair==='object')save.fair={...d.fair,...save.fair};fairBot.mend(save);for(const q of GAMES)save.best[q.id]=Math.max(save.best[q.id]||0,Number(d.best?.[q.id])||0);
 const okSeed=t=>typeof t==='string'&&/^[a-z0-9]{4,30}$/.test(t),l=d.line,m=save.line;if(l&&okSeed(l.seed)&&cur?.id!=='line'&&(!m?.seed||l.no>m.no||l.no===m.no&&(l.done||!m.done&&l.el>m.el))){let p=[];try{p=JSON.parse(l.path)}catch{}save.line={no:Number(l.no)||1,seed:l.seed,el:Number(l.el)||0,done:!!l.done,path:Array.isArray(p)?p.map(w=>Array.isArray(w)?w.filter(c=>Number.isInteger(c)&&c>=0&&c<121):[]):[]}}
 const z=d.quiz;if(z?.v===2&&z.sub&&cur?.id!=='quiz'){const y=save.quiz?.v===2?save.quiz:{v:2,sub:{},seen:{}};for(const s of SUBJECTS){const a=z.sub[s],b=y.sub[s];if(!a||!okSeed(a.seed)||!Array.isArray(a.got))continue;const n=Number(a.n)||1;if(!b||n>b.n||n===b.n&&a.got.length>b.got.length){y.sub[s]={n,seed:a.seed,got:a.got.filter(v=>[0,50,300,500,700].includes(v)).slice(0,5)};y.seen[s]=(Array.isArray(z.seen?.[s])?z.seen[s]:[]).filter(h=>/^[a-z0-9]{1,8}$/.test(h))}}save.quiz=y}
 recount();local();showWallet();drawMe();if(!$('shop').hidden){rack();look()}}
(async()=>{try{const[db,user]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const ref=db.doc(`data/users/${id}/save`),sn=await ref.get();merge(sn.exists?sn.data():null);if(sn.metadata?.fromCache)return;cloud=ref;push()}catch{}})();
art();document.fonts?.ready.then(art);showWallet();drawMe();sndIcon();repairBot.start();requestAnimationFrame(frame);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({game:$('shop').hidden?cur?.id||null:'shop'}));const boot=d=>{if(d?.game==='shop')return shop();if(d?.game&&GAMES.some(q=>q.id===d.game))open(d.game)};hot?.ready?hot.ready(boot):boot(hot?.data);
