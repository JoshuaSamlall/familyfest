/* Kids corner: Bible trivia, colouring pages and a drawing pad. Loaded on demand by index.html. */
(function(){
const F=window.FFF, esc=F.esc, store=F.store, BOOKS=F.BOOKS;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- styles ---------- */
const css=`
.kz{--k1:#ff6b6b;--k2:#ffb627;--k3:#3ec1e0;--k4:#7bd389;--k5:#a77dff;--k6:#ff8fc7}
.khero{position:relative;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#8fe3f5,#d8f6fd);color:#05303f;padding:22px 20px 96px;margin:4px 0 14px}
:root[data-theme=dark] .khero{background:linear-gradient(180deg,#123c52,#1d5670);color:#fff}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .khero{background:linear-gradient(180deg,#123c52,#1d5670);color:#fff}}
.khero h1{margin:0 0 4px;font:800 clamp(32px,8vw,46px)/1.05 Figtree,sans-serif;letter-spacing:-.02em}
.khero p{margin:0;font-weight:600;opacity:.85}
.khero svg.scene{position:absolute;left:0;right:0;bottom:0;width:100%;height:110px}
.cloud{animation:drift 16s linear infinite}
.cloud.c2{animation-duration:23s;animation-delay:-9s}
@keyframes drift{from{transform:translateX(-120px)}to{transform:translateX(520px)}}
.bob{animation:bob 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes bob{50%{transform:translateY(-8px) rotate(-3deg)}}
.twinkle{animation:tw 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes tw{50%{transform:scale(1.35);opacity:.6}}
.kcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}
.kcard{display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;color:#fff;text-decoration:none;font-weight:800;font-size:20px;min-height:104px;box-shadow:0 5px 0 rgba(0,0,0,.16);transition:transform .15s}
.kcard:hover{transform:translateY(-3px) rotate(-.5deg)}
.kcard:active{transform:translateY(2px)}
.kcard small{display:block;font-weight:600;font-size:14px;opacity:.95}
.kcard svg{flex:none}
.kq{background:var(--tint);border:2px solid var(--line);border-radius:22px;padding:20px;margin:10px 0 14px;animation:pop .35s ease}
.kq h2{margin:0;color:var(--ink);font:800 clamp(21px,5vw,27px)/1.3 Figtree,sans-serif}
.kopts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media(max-width:420px){.kopts{grid-template-columns:minmax(0,1fr)}}
.kopt{min-height:64px;border:0;border-radius:18px;color:#fff;font:800 18px/1.25 Figtree,sans-serif;padding:10px 14px;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.18);transition:transform .12s,filter .2s,opacity .2s;text-align:center}
.kopt:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.18)}
.kopt.good{background:#2fb35a!important;animation:yay .5s ease}
.kopt.bad{background:#9aa5ab!important;animation:shake .45s ease}
.kopt.dim{opacity:.45}
@keyframes yay{30%{transform:scale(1.08)}60%{transform:scale(.97)}}
@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
@keyframes pop{from{transform:scale(.9);opacity:0}}
.kbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0}
.dots{display:flex;gap:6px;flex:1}
.dots i{flex:1;height:10px;border-radius:5px;background:var(--line)}
.dots i.ok{background:#2fb35a}.dots i.no{background:#ff6b6b}.dots i.now{background:var(--sky);animation:tw 1.2s infinite}
.stars{font:800 18px Figtree,sans-serif;color:#e09a00;white-space:nowrap;display:flex;align-items:center;gap:4px}
.kmsg{font:800 22px Figtree,sans-serif;min-height:34px;margin:12px 0 4px;color:var(--acc)}
.kref{font-weight:700;color:var(--acc)}
.kend{text-align:center;padding:24px 10px}
.kend .big{font:800 clamp(56px,16vw,90px)/1 Figtree,sans-serif;color:#e09a00;animation:pop .5s ease}
.pal{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.sw{width:44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px var(--line);cursor:pointer;transition:transform .12s}
.sw.on{transform:scale(1.18);box-shadow:0 0 0 3px var(--ink)}
.rainbow{background:conic-gradient(#ff6b6b,#ffb627,#ffe66d,#7bd389,#3ec1e0,#a77dff,#ff8fc7,#ff6b6b)}
.pics{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x mandatory}
.pics button{flex:none;width:84px;height:84px;border-radius:14px;border:2px solid var(--line);background:#fff;padding:4px;cursor:pointer;scroll-snap-align:start}
.pics button.on{border-color:var(--sky);box-shadow:0 0 0 3px var(--sky)}
.pics svg{width:100%;height:100%}
.cpage{background:#fff;border-radius:18px;border:2px solid var(--line);overflow:hidden;touch-action:manipulation}
.cpage svg{display:block;width:100%;height:auto}
.cpage .r{cursor:pointer;stroke:#1d2b31;stroke-width:3;stroke-linejoin:round;transition:fill .25s}
.cpage .ln{fill:none;stroke:#1d2b31;stroke-width:3;stroke-linecap:round;pointer-events:none}
.cpage .r.pop{animation:fillpop .35s ease;transform-box:fill-box;transform-origin:center}
@keyframes fillpop{40%{transform:scale(1.06)}}
.tools{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.tools .btn{min-height:44px}
.pad{position:relative;background:#fff;border-radius:18px;border:2px solid var(--line);overflow:hidden;height:min(62vh,560px);touch-action:none}
.pad canvas{position:absolute;inset:0;width:100%;height:100%}
.size{display:flex;gap:6px;align-items:center}
.dotb{width:44px;height:44px;border-radius:12px;border:2px solid var(--line);background:var(--tint);display:grid;place-items:center;cursor:pointer}
.dotb.on{border-color:var(--sky);box-shadow:0 0 0 2px var(--sky)}
.dotb i{display:block;border-radius:50%;background:var(--ink)}
#confetti{position:fixed;inset:0;pointer-events:none;z-index:50}
@media(prefers-reduced-motion:reduce){.cloud,.bob,.twinkle,.kq,.kopt,.kend .big,.dots i.now,.cpage .r.pop{animation:none!important}}
`;
if(!document.getElementById('kidscss')){const st=document.createElement('style');st.id='kidscss';st.textContent=css;document.head.appendChild(st)}

/* ---------- confetti ---------- */
function confetti(n=90){
  if(reduce)return;
  let c=document.getElementById('confetti');
  if(!c){c=document.createElement('canvas');c.id='confetti';document.body.appendChild(c)}
  const ctx=c.getContext('2d'),W=c.width=innerWidth*devicePixelRatio,H=c.height=innerHeight*devicePixelRatio;
  const cols=['#ff6b6b','#ffb627','#ffe66d','#7bd389','#3ec1e0','#a77dff','#ff8fc7'];
  const ps=Array.from({length:n},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.45,vx:(Math.random()-.5)*W*.022,vy:-Math.random()*H*.028-H*.006,r:(4+Math.random()*6)*devicePixelRatio,a:Math.random()*6,va:(Math.random()-.5)*.4,c:cols[rnd(cols.length)],s:rnd(3)}));
  let t=0;const step=()=>{t++;ctx.clearRect(0,0,W,H);
    for(const p of ps){p.vy+=H*.0009;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;
      if(p.s===0)ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);else if(p.s===1){ctx.beginPath();ctx.arc(0,0,p.r*.7,0,7);ctx.fill()}else{starPath(ctx,p.r);ctx.fill()}ctx.restore()}
    if(t<110)requestAnimationFrame(step);else ctx.clearRect(0,0,W,H)};
  requestAnimationFrame(step);
}
function starPath(ctx,r){ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath()}

const STAR='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="#ffb627" stroke="#e09a00" stroke-width="1.2"/></svg>';
const totalStars=()=>store.get('kstars',0);

/* ---------- hub ---------- */
function hub(app){
  app.innerHTML=`<div class="kz">
  <div class="khero"><h1>Kids Corner</h1><p>Games, colouring and drawing from God's Word</p>
   <svg class="scene" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <g class="cloud"><ellipse cx="40" cy="22" rx="30" ry="11" fill="#fff" opacity=".9"/><ellipse cx="58" cy="15" rx="18" ry="11" fill="#fff" opacity=".9"/></g>
    <g class="cloud c2"><ellipse cx="20" cy="40" rx="24" ry="9" fill="#fff" opacity=".8"/><ellipse cx="34" cy="34" rx="14" ry="9" fill="#fff" opacity=".8"/></g>
    <path class="twinkle" d="M330 14l3 6.5 7 .7-5.2 4.6 1.5 6.9-6.3-3.6-6.3 3.6 1.5-6.9-5.2-4.6 7-.7z" fill="#ffd23f"/>
    <path d="M0 80 Q100 55 200 78 T400 70 V110 H0z" fill="#7bd389"/><path d="M0 95 Q120 75 240 96 T400 90 V110 H0z" fill="#56b96b"/>
    <g class="bob"><ellipse cx="120" cy="74" rx="20" ry="14" fill="#fff" stroke="#05303f" stroke-width="2"/><circle cx="104" cy="66" r="8" fill="#fff" stroke="#05303f" stroke-width="2"/><circle cx="102" cy="65" r="1.5" fill="#05303f"/><path d="M110 86v8M128 86v8" stroke="#05303f" stroke-width="3" stroke-linecap="round"/></g>
    <g class="bob" style="animation-delay:-1.2s"><path d="M260 56c10-10 30-10 40 0-6 10-34 10-40 0z" fill="#fff" stroke="#05303f" stroke-width="2"/><path d="M276 54c4-12 12-16 20-16-4 8-8 14-14 18z" fill="#e8f7fb" stroke="#05303f" stroke-width="2"/><path d="M300 56l8 3-8 2" fill="#ffb627" stroke="#05303f" stroke-width="1.5"/><path d="M306 62c4 4 8 4 12 2" stroke="#56b96b" stroke-width="3" fill="none"/></g>
   </svg></div>
  <div class="kbar"><span class="stars">${STAR} ${totalStars()} stars collected</span></div>
  <div class="kcards">
   <a class="kcard" style="background:linear-gradient(135deg,#ff8a5c,#ff6b6b)" href="#kids-trivia"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.2 9a3 3 0 0 1 5.6 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="18" r=".6" fill="#fff"/></svg><span>Bible Trivia<small>New questions every round</small></span></a>
   <a class="kcard" style="background:linear-gradient(135deg,#3ec1e0,#2a8fd6)" href="#kids-colour"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.6-1-2.6 1-1.4 2-1.4h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.3" fill="#fff"/><circle cx="10" cy="7" r="1.3" fill="#fff"/><circle cx="15" cy="7.5" r="1.3" fill="#fff"/></svg><span>Colouring<small>Noah, Jonah, the little lamb…</small></span></a>
   <a class="kcard" style="background:linear-gradient(135deg,#a77dff,#7a5af8)" href="#kids-draw"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg><span>Drawing Pad<small>Rainbow and sparkle brushes</small></span></a>
  </div></div>`;
}

/* ---------- trivia ---------- */
let bank=null;
const loadBank=()=>bank?Promise.resolve(bank):fetch('kids-trivia.json').then(r=>r.json()).then(j=>bank=j);
const NTI=39;
function genQ(){
  const t=rnd(4);
  if(t===0){const i=rnd(65);const opts=shuffle([BOOKS[i+1][0],...shuffle(BOOKS.filter((_,k)=>k!==i+1&&k!==i).map(b=>b[0])).slice(0,3)]);
    return {key:'n'+i,q:`Which book comes right after ${BOOKS[i][0]}?`,a:BOOKS[i+1][0],o:opts}}
  if(t===1){const i=rnd(66);return {key:'t'+i,q:`Is the book of ${BOOKS[i][0]} in the Old or New Testament?`,a:i<NTI?'Old Testament':'New Testament',o:['Old Testament','New Testament']}}
  if(t===2){let i=rnd(66),j=rnd(66);while(j===i)j=rnd(66);const a=Math.min(i,j);return {key:'f'+Math.min(i,j)+'-'+Math.max(i,j),q:`Which book comes first in the Bible?`,a:BOOKS[a][0],o:shuffle([BOOKS[i][0],BOOKS[j][0]])}}
  const v=F.VERSES[rnd(F.VERSES.length)];return {key:'v'+v.join('-'),verse:v};
}
async function fillVerseQ(g){
  const d=await F.loadBook(g.verse[0]);const t=d.c[g.verse[1]-1][g.verse[2]-1];
  const words=t.match(/[A-Za-z]{5,}/g)||[];const pick=words.filter(w=>!/^(which|their|there|shall|unto|these|those|before)$/i.test(w));
  const w=(pick.length?pick:words)[rnd((pick.length?pick:words).length)];
  const pool=['mercy','grace','heaven','spirit','light','shepherd','faith','strength','glory','peace','kingdom','righteousness','salvation','father','world','children','blessed','power','truth','wisdom','mountains','rejoice','comfort','waters','morning','everlasting','prayer','hearts','angels','commandments'].filter(x=>x.toLowerCase()!==w.toLowerCase());
  const o=shuffle([w,...shuffle(pool).slice(0,3)]);
  const blank=t.replace(new RegExp('\\b'+w+'\\b'),'_____');
  return {key:g.key,q:`Fill in the missing word: “${blank}”`,a:w,o,ref:`${BOOKS[g.verse[0]][0]} ${g.verse[1]}:${g.verse[2]}`,href:`#b-${g.verse[0]+1}-${g.verse[1]}-${g.verse[2]}`}
}
function pickRound(){
  let seen=store.get('kseen',[]);let free=bank.map((_,i)=>i).filter(i=>!seen.includes(i));
  if(free.length<7){seen=seen.slice(-40);free=bank.map((_,i)=>i).filter(i=>!seen.includes(i))}
  const take=shuffle(free).slice(0,7);store.set('kseen',seen.concat(take));
  const recent=store.get('kgen',[]);const gens=[];let tries=0;
  while(gens.length<3&&tries<60){tries++;const g=genQ();if(recent.includes(g.key)||gens.some(x=>x.key===g.key))continue;gens.push(g)}
  store.set('kgen',recent.concat(gens.map(g=>g.key)).slice(-150));
  const items=take.map(i=>{const b=bank[i];return {q:b[0],a:b[1],o:shuffle(b.slice(1,5)),ref:b[5]||'',href:refHref(b[5])}});
  return shuffle(items.concat(gens));
}
function refHref(r){if(!r)return '';const m=r.match(/^(.+) (\d+)(?::(\d+))?/);if(!m)return '';const i=BOOKS.findIndex(b=>b[0]===m[1]);return i<0?'':`#b-${i+1}-${m[2]}${m[3]?'-'+m[3]:''}`}
const OPTC=['#ff6b6b','#ffa630','#3ec1e0','#a77dff'];
async function trivia(app){
  app.innerHTML=`<div class="kz"><div class="crumb"><a href="#kids">Kids Corner</a></div><h1>Bible Trivia</h1><p class="sub">Loading questions…</p></div>`;
  try{await loadBank()}catch(e){app.querySelector('.sub').textContent='Could not load the questions. Check your connection.';return}
  const round=pickRound();let n=0,score=0;const res=[];
  const show=async()=>{
    if(location.hash!=='#kids-trivia')return;
    if(n>=round.length){return end()}
    let it=round[n];if(it.verse){try{it=round[n]=await fillVerseQ(it)}catch(e){n++;return show()}}
    if(location.hash!=='#kids-trivia')return;
    app.innerHTML=`<div class="kz"><div class="crumb"><a href="#kids">Kids Corner</a></div>
    <div class="kbar"><div class="dots">${round.map((_,i)=>`<i class="${i<n?(res[i]?'ok':'no'):i===n?'now':''}"></i>`).join('')}</div><span class="stars">${STAR} ${score}</span></div>
    <div class="kq"><div class="sub" style="margin:0 0 6px">Question ${n+1} of ${round.length}</div><h2>${esc(it.q)}</h2></div>
    <div class="kopts">${it.o.map((o,i)=>`<button class="kopt" data-i="${i}" style="background:${OPTC[i%4]}">${esc(o)}</button>`).join('')}</div>
    <div class="kmsg" id="kmsg" aria-live="polite"></div><div id="kref"></div></div>`;
    app.querySelectorAll('.kopt').forEach(b=>b.onclick=()=>{
      if(app.querySelector('.kopt.good,.kopt.bad'))return;
      const ok=it.o[+b.dataset.i]===it.a;res[n]=ok;
      app.querySelectorAll('.kopt').forEach(x=>{if(it.o[+x.dataset.i]===it.a)x.classList.add('good');else if(x===b)x.classList.add('bad');else x.classList.add('dim')});
      const msg=document.getElementById('kmsg');
      if(ok){score++;msg.textContent=['Well done!','Amen, that\'s right!','Super!','You got it!','Excellent!'][rnd(5)];confetti(60)}
      else msg.textContent='Good try! The answer is '+it.a+'.';
      if(it.ref)document.getElementById('kref').innerHTML=`<p class="sub">Read it: <a class="kref" href="${it.href}">${esc(it.ref)}</a></p>`;
      setTimeout(()=>{n++;show()},ok?1400:2600);
    });
    window.scrollTo(0,0);
  };
  const end=()=>{store.set('kstars',totalStars()+score);confetti(160);
    const word=score>=9?'Amazing!':score>=6?'Great job!':score>=3?'Nice work!':'Keep learning!';
    app.innerHTML=`<div class="kz"><div class="crumb"><a href="#kids">Kids Corner</a></div><div class="kend">
    <div class="big">${score}/${round.length}</div><h1>${word}</h1><p class="sub">You earned ${score} star${score===1?'':'s'}. You have ${totalStars()} stars in all.</p>
    <div class="tools" style="justify-content:center"><button class="btn" id="again">Play again</button><a class="btn ghost" style="display:flex;align-items:center;text-decoration:none" href="#kids">Back to Kids Corner</a></div></div></div>`;
    document.getElementById('again').onclick=()=>trivia(app)};
  show();
}

/* ---------- colouring ---------- */
const S=(d,cls='r')=>`<path class="${cls}" d="${d}" fill="#fff"/>`;
const C=(x,y,r)=>`<circle class="r" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
const E=(x,y,rx,ry,tr='')=>`<ellipse class="r" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff"${tr?` transform="${tr}"`:''}/>`;
const band=(R,w)=>`M${150-R} 200A${R} ${R} 0 0 1 ${150+R} 200L${150+R-w} 200A${R-w} ${R-w} 0 0 0 ${150-R+w} 200Z`;
const star=(cx,cy,R,r)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r:R;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return d+'Z'};
const flower=(x,y)=>{let d='';for(let i=0;i<5;i++){const a=i*Math.PI*2/5;d+=`<circle class="r" cx="${(x+Math.cos(a)*9).toFixed(1)}" cy="${(y+Math.sin(a)*9).toFixed(1)}" r="7" fill="#fff"/>`}return d+C(x,y,6)};
const PICS=[
 {name:"Noah's ark",svg:`<rect class="r" x="0" y="0" width="300" height="300" fill="#fff"/>${[140,126,112,98,84].map(R=>S(band(R,14))).join('')}${C(262,40,20)}${S('M0 212Q25 202 50 212T100 212T150 212T200 212T250 212T300 212V300H0Z')}${S('M45 188L255 188L228 244L72 244Z')}${S('M95 140H205V188H95Z')}${S('M82 143L150 104L218 143Z')}${S('M108 152H132V172H108Z')}${S('M168 152H192V172H168Z')}${S('M139 160H161V188H139Z')}${S('M240 188V150Q240 138 248 136L252 128 256 136Q262 140 260 150V188Z')}${C(66,178,10)}<path class="ln" d="M0 262Q25 252 50 262T100 262T150 262T200 262T250 262T300 262"/>`},
 {name:'Dove of peace',svg:`<rect class="r" x="0" y="0" width="300" height="300" fill="#fff"/>${E(70,255,52,20)}${E(235,60,46,17)}${S('M78 160L28 138L34 176L28 206L84 176Z')}${S('M70 160C90 120 170 110 210 130C232 140 236 162 220 174C190 196 110 200 70 160Z')}${S('M118 150C118 92 160 60 202 54C186 96 172 130 150 156Z')}${C(222,124,22)}${S('M242 120L266 129L242 137Z')}${C(229,119,4)}${S('M262 133L287 172L282 175L257 136Z')}${S('M268 147Q281 134 292 143Q281 156 268 147Z')}${S('M276 162Q262 154 258 167Q268 175 276 162Z')}${S('M283 171Q296 162 300 174Q290 182 283 171Z')}`},
 {name:'Little lamb',svg:`<rect class="r" x="0" y="0" width="300" height="190" fill="#fff"/>${C(48,48,24)}${S('M0 195Q150 135 300 195V300H0Z')}${S('M110 205H122V252H110Z')}${S('M135 210H147V254H135Z')}${S('M175 210H187V254H175Z')}${S('M198 205H210V252H198Z')}${S('M95 178q-15-25 10-40q5-25 35-22q15-20 40-8q25-10 38 12q25 5 20 32q15 20-5 35q-5 22-30 18q-15 15-40 5q-25 10-40-8q-25-5-28-24Z')}${S('M205 132q-25-5-28 10q15 8 30 0Z')}${S('M238 130q22-8 28 6q-14 10-30 2Z')}${E(222,152,23,29)}${C(214,148,4)}${C(231,148,4)}${S('M216 166Q222 172 228 166Q222 176 216 166Z')}${flower(40,255)}${flower(262,248)}${flower(85,282)}`},
 {name:'Star over Bethlehem',svg:`<rect class="r" x="0" y="0" width="300" height="300" fill="#fff"/>${S(star(150,58,30,12))}${S(star(50,40,11,4.5))}${S(star(255,95,10,4))}${S(star(240,30,8,3.2))}${S(star(70,115,8,3.2))}${S('M0 232Q80 190 160 226T300 214V300H0Z')}${S('M80 170H220V262H80Z')}${S('M64 176L150 120L236 176Z')}${S('M120 204H180V262H120Z')}${S('M126 240Q150 226 174 240Z')}${S('M128 240H172L165 258H135Z')}${E(154,234,15,7)}${C(138,231,6)}<path class="ln" d="M150 88V120"/>`},
 {name:'Loaves and fishes',svg:`<rect class="r" x="0" y="0" width="300" height="300" fill="#fff"/>${E(85,162,26,16)}${E(127,150,26,16)}${E(170,152,26,16)}${E(212,162,26,16)}${E(148,132,26,16)}${S('M168 104l20-15v30z')}${S('M86 104q42-32 84 0q-42 32-84 0Z')}${C(104,100,4)}${S('M130 88l-20-15v30z')}${S('M130 88q42-30 84 0q-42 30-84 0Z')}${C(196,85,4)}${S('M52 172H248L228 262H72Z')}${S('M40 160H260Q268 160 268 170Q268 180 260 180H40Q32 180 32 170Q32 160 40 160Z')}<path class="ln" d="M70 200H232M76 226H226M82 248H220M110 180L104 262M150 180V262M190 180L196 262"/>`},
 {name:'Jonah and the big fish',svg:`<rect class="r" x="0" y="0" width="300" height="300" fill="#fff"/>${C(252,46,20)}${E(80,48,40,14)}${S('M0 120Q30 108 60 120T120 120T180 120T240 120T300 120V300H0Z')}${S('M222 180L286 140L274 192L290 244Z')}${S('M40 190C60 130 190 122 230 170C242 186 236 206 220 216C170 250 70 245 40 190Z')}${S('M60 206C110 236 180 236 220 213C180 246 90 246 60 206Z')}${S('M118 150L150 118L166 156Z')}${C(80,176,9)}${C(83,176,3.5)}${S('M150 110q-8-30 -2-42q6 12 2 42Z')}${S('M150 110q-24-18 -32-30q16 4 32 30Z')}${S('M150 110q24-18 32-30q-16 4 -32 30Z')}<path class="ln" d="M44 196Q60 204 74 200"/>`}
];
const COLS=['#ff4d4d','#ff9f1c','#ffe14d','#7bd389','#2fb35a','#3ec1e0','#2a6fdb','#a77dff','#ff8fc7','#a0522d','#f5d0a9','#8a8f98','#1d2b31','#ffffff'];
function colour(app){
  let pi=store.get('kpic',0)%PICS.length,col=COLS[5],rainbow=false;const hist=[];
  const draw=()=>{
    app.innerHTML=`<div class="kz"><div class="crumb"><a href="#kids">Kids Corner</a></div><h1>Colouring</h1><p class="sub">Pick a colour, then tap a shape to fill it.</p>
    <div class="pics">${PICS.map((p,i)=>`<button data-p="${i}" class="${i===pi?'on':''}" aria-label="${esc(p.name)}"><svg viewBox="0 0 300 300">${p.svg.replace(/class="r"/g,'fill="#fff" stroke="#1d2b31" stroke-width="5"').replace(/class="ln"/g,'fill="none" stroke="#1d2b31" stroke-width="5"')}</svg></button>`).join('')}</div>
    <div class="pal">${COLS.map(c=>`<button class="sw${!rainbow&&c===col?' on':''}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}<button class="sw rainbow${rainbow?' on':''}" id="rb" aria-label="Rainbow colours"></button></div>
    <div class="cpage" id="cp"><svg viewBox="0 0 300 300">${PICS[pi].svg}</svg></div>
    <div class="tools"><button class="btn ghost" id="undo">Undo</button><button class="btn ghost" id="clr">Start again</button><button class="btn" id="save">Save picture</button></div><p class="sub" id="cmsg"></p></div>`;
    const saved=store.get('kfill'+pi,null);const rs=[...app.querySelectorAll('#cp .r')];
    if(saved)rs.forEach((r,i)=>{if(saved[i])r.setAttribute('fill',saved[i])});
    const persist=()=>store.set('kfill'+pi,rs.map(r=>r.getAttribute('fill')));
    rs.forEach(r=>r.addEventListener('click',()=>{
      const c=rainbow?['#ff4d4d','#ff9f1c','#ffe14d','#7bd389','#3ec1e0','#2a6fdb','#a77dff','#ff8fc7'][rnd(8)]:col;
      hist.push([r,r.getAttribute('fill')]);r.setAttribute('fill',c);r.classList.remove('pop');void r.getBBox();r.classList.add('pop');persist();
      if(rs.every(x=>x.getAttribute('fill')!=='#fff')&&!r.dataset.done){confetti(120);document.getElementById('cmsg').textContent='Beautiful! You coloured the whole picture.'}
    }));
    app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pi=+b.dataset.p;store.set('kpic',pi);hist.length=0;draw()});
    app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;rainbow=false;app.querySelectorAll('.sw').forEach(x=>x.classList.toggle('on',x===b))});
    document.getElementById('rb').onclick=e=>{rainbow=true;app.querySelectorAll('.sw').forEach(x=>x.classList.toggle('on',x===e.currentTarget))};
    document.getElementById('undo').onclick=()=>{const h=hist.pop();if(h){h[0].setAttribute('fill',h[1]);persist()}};
    document.getElementById('clr').onclick=()=>{rs.forEach(r=>r.setAttribute('fill','#fff'));hist.length=0;persist()};
    document.getElementById('save').onclick=()=>{const svg=app.querySelector('#cp svg').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width','900');svg.setAttribute('height','900');
      svg.querySelectorAll('.r').forEach(r=>{r.setAttribute('stroke','#1d2b31');r.setAttribute('stroke-width','3');r.setAttribute('stroke-linejoin','round')});svg.querySelectorAll('.ln').forEach(r=>{r.setAttribute('fill','none');r.setAttribute('stroke','#1d2b31');r.setAttribute('stroke-width','3')});
      const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=900;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,900,900);x.drawImage(img,0,0);dl(c,'colouring.png')};
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))};
  };
  draw();
}
function dl(canvas,name){canvas.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)})}

/* ---------- drawing pad ---------- */
function drawPad(app){
  let col='#2a6fdb',size=10,mode='pen';
  app.innerHTML=`<div class="kz"><div class="crumb"><a href="#kids">Kids Corner</a></div><h1>Drawing Pad</h1><p class="sub">Draw your favourite Bible story!</p>
  <div class="pal">${COLS.slice(0,13).map(c=>`<button class="sw${c===col?' on':''}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}<button class="sw rainbow" data-m="rainbow" aria-label="Rainbow brush"></button></div>
  <div class="tools"><div class="size">${[4,10,20].map(s=>`<button class="dotb${s===size?' on':''}" data-s="${s}" aria-label="Brush size ${s}"><i style="width:${s/1.4+4}px;height:${s/1.4+4}px"></i></button>`).join('')}</div>
   <button class="btn ghost" data-m="sparkle">Sparkle brush</button><button class="btn ghost" data-m="eraser">Eraser</button><button class="btn ghost" id="undo">Undo</button><button class="btn ghost" id="clr">Clear</button><button class="btn" id="save">Save picture</button></div>
  <div class="pad" id="pad"><canvas id="cv"></canvas></div></div>`;
  const pad=document.getElementById('pad'),cv=document.getElementById('cv'),ctx=cv.getContext('2d');const dpr=devicePixelRatio||1;const undo=[];
  const fit=()=>{const old=cv.width?ctx.getImageData(0,0,cv.width,cv.height):null;cv.width=pad.clientWidth*dpr;cv.height=pad.clientHeight*dpr;ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);if(old)ctx.putImageData(old,0,0)};
  fit();const ro=new ResizeObserver(()=>{if(Math.abs(cv.width-pad.clientWidth*dpr)>2)fit()});ro.observe(pad);
  let last=null,hue=0;
  const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr]};
  const line=(a,b)=>{ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=size*dpr*(mode==='eraser'?2:1);
    if(mode==='sparkle'){for(let i=0;i<3;i++){ctx.fillStyle=`hsl(${rnd(360)},90%,60%)`;ctx.save();ctx.translate(b[0]+(Math.random()-.5)*size*3*dpr,b[1]+(Math.random()-.5)*size*3*dpr);starPath(ctx,(2+Math.random()*size/2)*dpr);ctx.fill();ctx.restore()}return}
    ctx.strokeStyle=mode==='eraser'?'#fff':mode==='rainbow'?`hsl(${hue=(hue+6)%360},90%,55%)`:col;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);undo.push(ctx.getImageData(0,0,cv.width,cv.height));if(undo.length>15)undo.shift();last=pt(e);line(last,[last[0]+.1,last[1]+.1])});
  cv.addEventListener('pointermove',e=>{if(!last)return;const p=pt(e);line(last,p);last=p});
  const up=()=>last=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;mode='pen';sel(b)});
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;sel(b)});
  const sel=b=>{app.querySelectorAll('.sw,[data-m]').forEach(x=>x.classList.toggle('on',x===b));app.querySelectorAll('.btn[data-m]').forEach(x=>{x.classList.toggle('ghost',x!==b)})};
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{size=+b.dataset.s;app.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x===b))});
  document.getElementById('undo').onclick=()=>{const u=undo.pop();if(u)ctx.putImageData(u,0,0)};
  document.getElementById('clr').onclick=()=>{undo.push(ctx.getImageData(0,0,cv.width,cv.height));ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height)};
  document.getElementById('save').onclick=()=>dl(cv,'my-drawing.png');
}

window.FFFKids={hub,trivia,colour,drawPad};
})();
