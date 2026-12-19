(async()=>{
const $=id=>document.getElementById(id);
/* Everything from data.json is escaped before it reaches the page, and links must be https. */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=v=>Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,(k==='url'||k==='storeUrl')&&typeof x==='string'&&!/^https:\/\//.test(x)?'':clean(x)])):typeof v==='string'?esc(v):v;
let D;
try{const r=await fetch('data.json',{cache:'no-cache'});if(!r.ok)throw new Error('HTTP '+r.status);D=clean(await r.json())}
catch(e){console.error('data.json failed to load',e);document.body.classList.add('nodata');const m=$('dataerr');if(m)m.hidden=false;return}
const S='https://chromewebstore.google.com/detail/';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- drawings ---------- */
const art={
game:`<svg viewBox="0 0 320 180"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2533"/><stop offset="1" stop-color="#2e6f8e"/></linearGradient></defs><rect width="320" height="180" fill="url(#gs)"/><g fill="#fff" opacity=".8"><circle cx="40" cy="30" r="1.5"/><circle cx="270" cy="22" r="1.5"/><circle cx="200" cy="52" r="1"/><circle cx="96" cy="58" r="1"/><circle cx="150" cy="20" r="1.2"/></g><circle cx="250" cy="48" r="18" fill="#cfeefc" opacity=".85"/><circle cx="244" cy="44" r="18" fill="#0b2533" opacity=".5"/><path d="M0 128 C60 104,120 120,180 108 S280 98,320 112 V180 H0z" fill="#0f2632"/><path d="M0 148 C80 136,160 146,240 138 S300 140,320 142 V180 H0z" fill="#09171e"/><g class="p"><g transform="translate(146 84)"><ellipse cx="14" cy="44" rx="18" ry="4" fill="#000" opacity=".4"/><path d="M0 22 L14 0 L28 22 L22 36 H6z" fill="#ff4a3d"/><path d="M14 0 L28 22 L22 36 H14z" fill="#b3170f"/><circle cx="14" cy="19" r="5" fill="#cfeefc"/><rect x="8" y="36" width="12" height="5" fill="#f2c14e"/></g></g><g class="p"><rect x="196" y="96" width="12" height="3" fill="#f2c14e"/><rect x="222" y="90" width="12" height="3" fill="#f2c14e"/><circle cx="272" cy="118" r="10" fill="#5a6b73"/><circle cx="268" cy="114" r="4" fill="#6f828b"/><circle cx="58" cy="110" r="8" fill="#5a6b73"/></g><g class="p"><rect x="12" y="12" width="84" height="14" rx="7" fill="#08161c"/><rect x="14" y="14" width="58" height="10" rx="5" fill="#7ad0f5"/><text x="306" y="24" text-anchor="end" font-family="Sora,sans-serif" font-weight="700" font-size="14" fill="#fff">LVL 3</text></g></svg>`,
ext:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#dfe8ed"/><g class="p"><rect x="14" y="14" width="292" height="166" rx="10" fill="#fff"/><rect x="14" y="14" width="292" height="26" rx="10" fill="#c9d6dc"/><rect x="14" y="30" width="292" height="10" fill="#c9d6dc"/><circle cx="28" cy="27" r="4" fill="#ff4a3d"/><circle cx="40" cy="27" r="4" fill="#f2c14e"/><circle cx="52" cy="27" r="4" fill="#7ad0f5"/><rect x="70" y="20" width="140" height="14" rx="7" fill="#fff"/><rect x="28" y="56" width="110" height="10" rx="3" fill="#10171b"/><rect x="28" y="74" width="150" height="6" rx="3" fill="#d3dee3"/><rect x="28" y="86" width="130" height="6" rx="3" fill="#d3dee3"/><rect x="28" y="104" width="70" height="50" rx="6" fill="#eef3f5"/><rect x="106" y="104" width="70" height="50" rx="6" fill="#eef3f5"/></g><g class="p"><rect x="196" y="40" width="110" height="140" fill="#10171b"/><rect x="206" y="50" width="12" height="12" rx="3" fill="#ff4a3d"/><rect x="224" y="53" width="50" height="6" rx="3" fill="#fff"/></g><g class="p"><rect x="206" y="74" width="80" height="22" rx="8" fill="#2a3338"/><rect x="220" y="102" width="78" height="30" rx="8" fill="#2e6f8e"/><rect x="228" y="110" width="58" height="4" rx="2" fill="#dcebf2"/><rect x="228" y="119" width="44" height="4" rx="2" fill="#dcebf2"/><rect x="206" y="140" width="70" height="22" rx="8" fill="#2a3338"/></g><g class="p"><rect x="250" y="20" width="16" height="16" rx="4" fill="#ff4a3d"/><rect x="272" y="20" width="16" height="16" rx="4" fill="#2e6f8e"/></g></svg>`,
web:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#f2c14e"/><g class="p"><rect x="20" y="14" width="280" height="166" rx="10" fill="#10171b"/><rect x="36" y="28" width="24" height="10" rx="3" fill="#ff4a3d"/><rect x="200" y="30" width="28" height="6" rx="3" fill="#6f828b"/><rect x="236" y="30" width="28" height="6" rx="3" fill="#6f828b"/></g><g class="p"><rect x="36" y="58" width="130" height="16" rx="4" fill="#fff"/><rect x="36" y="80" width="100" height="16" rx="4" fill="#fff"/><rect x="36" y="106" width="120" height="6" rx="3" fill="#6f828b"/><rect x="36" y="118" width="96" height="6" rx="3" fill="#6f828b"/></g><g class="p"><rect x="36" y="136" width="66" height="22" rx="11" fill="#ff4a3d"/><circle cx="234" cy="104" r="46" fill="#2e6f8e"/><path d="M200 132 L230 92 L250 112 L268 96 L276 132z" fill="#7ad0f5"/><circle cx="252" cy="82" r="8" fill="#f2c14e"/></g></svg>`,
auto:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#0b1a21"/><g fill="none" stroke="#22404c" stroke-width="1"><path d="M0 45H320M0 90H320M0 135H320M80 0V180M160 0V180M240 0V180"/></g><g class="p"><path d="M72 90 C100 90,100 60,128 60" stroke="#7ad0f5" stroke-width="3" fill="none"/><path d="M72 90 C100 90,100 120,128 120" stroke="#7ad0f5" stroke-width="3" fill="none"/><rect x="20" y="70" width="52" height="40" rx="10" fill="#ff4a3d"/><path d="M38 84 l8 6 l-8 6z" fill="#fff"/></g><g class="p"><rect x="128" y="42" width="64" height="36" rx="10" fill="#2e6f8e"/><text x="160" y="65" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#fff">Claude</text><rect x="128" y="102" width="64" height="36" rx="10" fill="#2e6f8e"/><text x="160" y="125" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#fff">Sheet</text></g><g class="p"><path d="M192 60 C220 60,220 90,248 90 M192 120 C220 120,220 90,248 90" stroke="#7ad0f5" stroke-width="3" fill="none"/><rect x="248" y="70" width="52" height="40" rx="10" fill="#f2c14e"/><path d="M262 90 l6 6 l12 -12" stroke="#10171b" stroke-width="3" fill="none"/></g><g class="p"><text x="20" y="160" font-family="Inter,sans-serif" font-size="11" fill="#9fb8c4">n8n workflow · runs every 15 min</text></g></svg>`
};

/* ---------- build studio ---------- */
const builds=[
{k:'game',n:'Game',p:'Make a survival shooter for phone and desktop with rigs, loot and leaderboards.'},
{k:'ext',n:'Extension',p:'Build a Chrome side panel that uses on-device AI and takes subscriptions.'},
{k:'web',n:'Website',p:'Design a landing page with a live quote builder for an installation company.'},
{k:'auto',n:'Automation',p:'When a lead arrives, have Claude qualify it, log it to a sheet and reply.'}
];
let bi=0,timers=[],cycle=null;
const clearT=()=>{timers.forEach(clearTimeout);timers=[]};
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const steps=[...$('stSteps').children];
const nExt=D.extensions.length+D.alsoBuiltExtensions.length;
$('hstats').innerHTML=[[nExt,'Chrome extensions built'],[D.stats.gamesLabel,'browser games released'],[D.stats.websitesLabel,'of websites built'],[D.stats.fieldYears,'years of field engineering']].map(([a,b])=>`<div><b>${String(a).replace('+','<i>+</i>')}</b><span>${b}</span></div>`).join('');
$('stTabs').innerHTML=builds.map((b,i)=>`<button type="button" role="tab" id="tab-${b.k}" data-i="${i}">${b.n}</button>`).join('');
const runBuild=i=>{
clearT();bi=i;const b=builds[i];
[...$('stTabs').children].forEach((t,j)=>t.setAttribute('aria-selected',j===i));
$('stPrev').innerHTML=art[b.k];
const parts=[...$('stPrev').querySelectorAll('.p')];
const pr=$('stPrompt');
if(calm){pr.textContent=b.p;steps.forEach(s=>s.classList.add('on'));parts.forEach(p=>p.classList.add('on'));return}
steps.forEach(s=>s.classList.remove('on'));
let c=0;
const build=()=>{steps[0].classList.add('on');parts.forEach((p,j)=>later(()=>{p.classList.add('on');steps[Math.min(2,1+Math.floor(j*2/parts.length))].classList.add('on')},350+j*420));later(()=>steps[3].classList.add('on'),500+parts.length*420)};
const type=()=>{pr.textContent=b.p.slice(0,c);const k=document.createElement('span');k.className='caret';pr.append(k);if(c++<b.p.length)later(type,22);else build()};
type();
};
$('stTabs').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;clearInterval(cycle);runBuild(+t.dataset.i)});
runBuild(0);
if(!calm)cycle=setInterval(()=>runBuild((bi+1)%builds.length),9000);

/* ---------- skills + featured ---------- */
const icon=c=>`<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="${c}"/><circle cx="13" cy="13" r="4" fill="#fff"/></svg>`;
const skills=D.skills.map(x=>({t:x.group,c:x.color,s:x.items}));
const th={
craft:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#8fc46a"/><rect y="120" width="320" height="60" fill="#7a5233"/><rect y="120" width="320" height="10" fill="#5e9a3d"/><g transform="translate(46 30)"><g fill="#fff" stroke="#c9d6dc"><rect width="28" height="28"/><rect x="30" width="28" height="28"/><rect x="60" width="28" height="28"/><rect y="30" width="28" height="28"/><rect x="30" y="30" width="28" height="28"/><rect x="60" y="30" width="28" height="28"/><rect y="60" width="28" height="28"/><rect x="30" y="60" width="28" height="28"/><rect x="60" y="60" width="28" height="28"/></g><rect x="36" y="36" width="16" height="16" fill="#8a5a2b"/><rect x="36" y="66" width="16" height="16" fill="#8a5a2b"/><rect x="6" y="6" width="16" height="16" fill="#9aa6ad"/><rect x="36" y="6" width="16" height="16" fill="#9aa6ad"/><rect x="66" y="6" width="16" height="16" fill="#9aa6ad"/></g><path d="M156 74 h34 m-9 -9 l9 9 l-9 9" stroke="#10171b" stroke-width="5" fill="none"/><rect x="206" y="44" width="64" height="64" fill="#fff" stroke="#c9d6dc"/><path d="M220 96 L252 64" stroke="#8a5a2b" stroke-width="7"/><path d="M238 56 l22 0 l0 22 z" fill="#9aa6ad"/></svg>`,
cable:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#10171b"/><rect x="22" y="22" width="276" height="136" rx="10" fill="#1b2226"/><rect x="38" y="38" width="100" height="10" rx="3" fill="#fff"/><rect x="38" y="54" width="70" height="6" rx="3" fill="#6f828b"/><g fill="#2e6f8e"><rect x="40" y="110" width="20" height="32" rx="2"/><rect x="66" y="92" width="20" height="50" rx="2"/><rect x="92" y="78" width="20" height="64" rx="2" fill="#ff4a3d"/><rect x="118" y="100" width="20" height="42" rx="2"/></g><rect x="168" y="38" width="114" height="24" rx="6" fill="#2a3338"/><rect x="176" y="47" width="60" height="6" rx="3" fill="#9fb8c4"/><rect x="168" y="68" width="114" height="24" rx="6" fill="#2a3338"/><rect x="176" y="77" width="74" height="6" rx="3" fill="#9fb8c4"/><rect x="168" y="104" width="114" height="38" rx="6" fill="#ff4a3d"/><text x="225" y="129" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="14" fill="#fff">Job estimate</text></svg>`,
resume:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#f2c14e"/><rect x="66" y="20" width="118" height="160" rx="6" fill="#fff"/><rect x="82" y="38" width="64" height="10" rx="3" fill="#10171b"/><g fill="#d3dee3"><rect x="82" y="58" width="86" height="5" rx="2"/><rect x="82" y="68" width="76" height="5" rx="2"/><rect x="82" y="86" width="86" height="5" rx="2"/><rect x="82" y="96" width="62" height="5" rx="2"/></g><rect x="82" y="114" width="58" height="5" rx="2" fill="#2e6f8e"/><circle cx="230" cy="88" r="40" fill="#10171b"/><circle cx="230" cy="88" r="32" fill="none" stroke="#2a3338" stroke-width="8"/><path d="M230 56 A32 32 0 1 1 203 105" fill="none" stroke="#3ddc84" stroke-width="8" stroke-linecap="round"/><text x="230" y="95" text-anchor="middle" font-family="Sora,sans-serif" font-weight="800" font-size="16" fill="#fff">Match</text></svg>`,
flash:`<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#2e6f8e"/><rect x="100" y="44" width="140" height="92" rx="12" fill="#1f5670" transform="rotate(-8 170 90)"/><rect x="94" y="40" width="140" height="92" rx="12" fill="#dcebf2" transform="rotate(-3 164 86)"/><rect x="88" y="36" width="140" height="92" rx="12" fill="#fff"/><rect x="106" y="56" width="100" height="10" rx="3" fill="#10171b"/><rect x="106" y="74" width="80" height="6" rx="3" fill="#d3dee3"/><rect x="106" y="100" width="46" height="18" rx="9" fill="#ff4a3d"/><rect x="158" y="100" width="46" height="18" rx="9" fill="#eef3f5"/><text x="270" y="158" text-anchor="middle" font-family="Sora,sans-serif" font-weight="800" font-size="13" fill="#fff">7-day plan</text></svg>`,
tarot:`<svg viewBox="0 0 320 180"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1030"/><stop offset="1" stop-color="#3a1f4d"/></linearGradient></defs><rect width="320" height="180" fill="url(#tg)"/><g fill="#f2c14e" opacity=".8"><circle cx="40" cy="30" r="1.5"/><circle cx="280" cy="40" r="1.5"/><circle cx="60" cy="150" r="1"/><circle cx="270" cy="150" r="1.2"/></g><g transform="rotate(-10 110 96)"><rect x="80" y="40" width="64" height="104" rx="8" fill="#2a1840" stroke="#f2c14e" stroke-width="2"/><circle cx="112" cy="92" r="14" fill="none" stroke="#f2c14e" stroke-width="2"/></g><rect x="128" y="34" width="64" height="104" rx="8" fill="#fff8e6" stroke="#f2c14e" stroke-width="2"/><circle cx="160" cy="76" r="16" fill="#f2c14e"/><circle cx="166" cy="72" r="14" fill="#fff8e6"/><path d="M146 110 h28" stroke="#2a1840" stroke-width="3"/><g transform="rotate(10 210 96)"><rect x="176" y="40" width="64" height="104" rx="8" fill="#2a1840" stroke="#f2c14e" stroke-width="2"/><path d="M208 74 l8 16 l-16 0z" fill="#f2c14e"/></g></svg>`
};
th.rift='<img class="th" src="img/rs-banner.jpg" alt="Riftspinner banner: play free at riftspinner.com">';
const featured=D.featured.map(f=>({n:f.name,k:f.kind,d:f.desc,u:f.url,l:f.linkText,t:f.thumb,g:f.tags}));
const used=new Set(featured.flatMap(f=>f.g));
let skillSel=null;
const drawSkills=()=>{$('skillList').innerHTML=skills.map(s=>`<div class="skill"><h3>${icon(s.c)}${s.t}</h3><div class="chips">${s.s.map(c=>used.has(c)?`<button type="button" class="chip" data-s="${c}" aria-pressed="${c===skillSel}">${c}</button>`:`<span class="chip">${c}</span>`).join('')}</div></div>`).join('')};
const drawFeatured=()=>{
$('featured').innerHTML=featured.map(f=>`<article class="card${skillSel&&!f.g.includes(skillSel)?' dim':''}">${th[f.t].startsWith('<img')?th[f.t]:th[f.t].replace('<svg ','<svg class="th" aria-hidden="true" ')}<div class="body"><span class="kind">${f.k}</span><h3>${f.n}</h3><p>${f.d}</p><div class="tags">${f.g.map(x=>`<span>${x}</span>`).join('')}</div>${f.u?`<a class="go" href="${f.u}">${f.l} →</a>`:''}</div></article>`).join('');
$('fbar').hidden=!skillSel;
if(skillSel)$('ftext').innerHTML=`Highlighting work that uses ${skillSel}`;
};
$('skillList').addEventListener('click',e=>{const b=e.target.closest('button.chip');if(!b)return;const v=esc(b.dataset.s);skillSel=skillSel===v?null:v;drawSkills();drawFeatured();if(skillSel)$('work').scrollIntoView({behavior:calm?'auto':'smooth'})});
$('fclear').addEventListener('click',()=>{skillSel=null;drawSkills();drawFeatured()});
drawSkills();drawFeatured();

/* ---------- riftspinner ---------- */
$('rigs').innerHTML=['warden','needler','glass','bulwark','harrow','gyre','jumper','brute'].map(n=>`<figure><img src="img/${n}.jpg" alt="${n}" loading="lazy" decoding="async"><figcaption>${n}</figcaption></figure>`).join('');
$('rfacts').innerHTML=[['13','rigs to choose'],['2','maps'],['Free','to play']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')+'';
const games=D.games.map(g=>[g.slug,g.name,g.desc,g.genre,g.comingSoon]);
const gcat={all:'All',action:'Action & survival',rogue:'Roguelike',strategy:'Strategy & story',idle:'Tycoon & management'};
let gf='all';
$('gTabs').innerHTML=Object.entries(gcat).map(([k,v])=>`<button type="button" class="pill" id="g-${k}" data-k="${k}">${v}</button>`).join('');
const drawGames=()=>{$('gameList').innerHTML=games.filter(g=>gf==='all'||g[3]===gf).map(([sl,n,d,c,soon])=>`<a class="gc" href="https://cozycornergames.com/games/${sl}/"><div class="im"><img src="img/g-${sl}.jpg" alt="${n} screenshot" loading="lazy" decoding="async"></div>${soon?'<em class="soon">Coming soon</em>':`<em>${gcat[c]}</em>`}<div class="t"><strong>${n}</strong><span>${d}</span></div></a>`).join('')+(gf==='all'?'<a class="gc more" href="https://cozycornergames.com/games/"><strong>More games</strong><span>Play everything at cozycornergames.com →</span></a>':'');[...$('gTabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===gf))};
$('gTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf=b.dataset.k;drawGames()});
drawGames();

/* ---------- sites ---------- */
const sites=D.websites.map(w=>[w.domain,w.desc,w.image]);
$('siteList').innerHTML=sites.map(([u,d,i])=>`<a class="site" href="https://${u}"><img src="img/${i}.jpg" alt="Screenshot of ${u}" loading="lazy" decoding="async"><div><strong>${u}</strong><span>${d}</span></div></a>`).join('');

/* ---------- asset packs ---------- */
const P='https://payhip.com/b/';
const prods=D.products.map(x=>[x.kind==='digital'?'digital':'game',x.name,x.desc,x.image,x.payhipId]);
const kc=k=>D.products.filter(x=>x.kind===k).length;
$('astats').innerHTML=[[kc('pack'),'pixel art pack'],[kc('template'),'game template'],[kc('digital'),'digital product'],[D.store.totalListings,'store listing']].map(([a,b])=>`<div><b>${a}</b><span>${a===1?b:b+'s'}</span></div>`).join('');
let pf='all';
const pcats={all:'All',game:'Game assets',digital:'Wallpapers & planners'};
$('aTabs').innerHTML=Object.entries(pcats).map(([k,v])=>`<button type="button" class="pill" id="a-${k}" data-k="${k}">${v}</button>`).join('');
const drawProds=()=>{$('aList').innerHTML=prods.filter(x=>pf==='all'||x[0]===pf).map(([c,n,d,img,id])=>`<a class="ap" href="${P+id}"><div class="im"><img src="img/${img}.jpg" alt="${n} cover" loading="lazy" decoding="async"></div><div class="t"><strong>${n}</strong><span>${d}</span></div></a>`).join('');[...$('aTabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===pf))};
$('aTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pf=b.dataset.k;drawProds()});
drawProds();

/* ---------- extensions (ProspectPane deliberately last) ---------- */
const cats={ai:'AI & productivity',life:'Lifestyle',game:'Gaming',career:'Career & sales'};
const col={ai:'#2e6f8e',career:'#ff4a3d',life:'#b7791f',game:'#10171b'};
const ext=D.extensions.map(e=>[e.name,e.desc,e.category,e.storeUrl.replace(S,'')]);
let cat='all';
$('filters').innerHTML=[['all','All '+ext.length],...Object.entries(cats)].map(([k,v])=>`<button type="button" class="pill" id="f-${k}" data-k="${k}">${v}</button>`).join('');
const drawExt=()=>{const q=$('q').value.trim().toLowerCase();
const list=ext.filter(e=>(cat==='all'||e[2]===cat)&&(!q||(e[0]+' '+e[1]).toLowerCase().includes(q)));
$('extList').innerHTML=list.length?list.map(([n,d,c,u])=>`<a href="${S+u}"><span class="ic" style="background:${col[c]}">${n[0]}</span><span><strong>${n}</strong><small>${d}</small></span></a>`).join(''):'<p class="empty">No extension matches that search.</p>';
[...$('filters').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===cat))};
$('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.k;drawExt()});
$('q').addEventListener('input',drawExt);
{const a=D.alsoBuiltExtensions;$('alsoBuilt').innerHTML=a.length?'Also built: '+(a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0])+'.':''}
drawExt();

/* ---------- journey ---------- */
const Y0=2016,Y1=2027,X=y=>((y-Y0)/(Y1-Y0)*100);
const field=[['Data Engineer',2016,2019.9,'#2e6f8e'],['Security Systems Engineer',2019.9,2023,'#1f5670'],['Security Engineer',2023,2025.7,'#2e6f8e'],['Data & Security',2025.7,2027,'#1f5670']];
const soft=[['Shipping products with AI',2024,2027,'#ff4a3d']];
const lane=(t,arr)=>`<div class="track"><span>${t}</span><div class="lane">${arr.map(([n,a,b,c])=>`<i style="left:${X(a)}%;width:${X(b)-X(a)}%;background:${c}" title="${n}">${n}</i>`).join('')}<u class="mark"></u></div></div>`;
$('tracks').innerHTML=lane('Field work',field)+lane('Software',soft);
const DF='Data and fibre optic projects across commercial, residential and infrastructure sites';
const yrs={
2016:{f:['Data Engineer',DF,'Single-mode and multi-mode fibre splicing']},
2017:{f:['Data Engineer',DF,'Large-scale structured cabling installations']},
2018:{f:['Data Engineer','Key projects in this period: Tottenham Hotspur Stadium, BP Headquarters, Ark Data Centres and GlobalSwitch']},
2019:{f:['Data Engineer, then Security Systems Engineer','140+ data and fibre projects completed to full sign-off','From December: security systems for healthcare facilities']},
2020:{f:['Security Systems Engineer','Emergency response and security support','Mastered the in-house security systems']},
2021:{f:['Security Systems Engineer','Started supervising on-site teams','Supporting more than 80 sites across the network']},
2022:{f:['Security Systems Engineer','Servicing, repairs, upgrades and system sales','80+ sites supported']},
2023:{f:['Security Engineer','CCTV across commercial and residential sites','Access control: Came BPT, Galaxy and Lenel']},
2024:{f:['Security Engineer','Fault finding, repairs, upgrades and client support'],s:['First commercial products: ResumeForge AI and ResumeTailor Pro','Started CableIQ, a desktop app for cabling contractors']},
2025:{f:['Data & Security Engineer from September','Security and data systems across client sites','Structured cabling and network infrastructure'],s:['Kept shipping Chrome extensions, games and websites','Subscription and one-time billing through ExtPay']},
2026:{f:['Data & Security Engineer','Supervising on-site works and coordinating the team'],s:['25 Chrome extensions, 20+ games and hundreds of websites','BestCraft AI 1.4.0 and MysticTap 1.4.2 in December','Claude Academy: Claude 101, Claude Code 101 and Claude Platform 101']}
};
let yr=2026;
$('yrs').innerHTML=Object.keys(yrs).map(y=>`<button type="button" id="y-${y}" data-y="${y}">${y}</button>`).join('');
const drawYear=()=>{const d=yrs[yr];
[...$('yrs').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.y===yr));
document.querySelectorAll('.mark').forEach(m=>m.style.left=`calc(${X(yr+.5)}% - 1px)`);
const [ft,...fl]=d.f;
$('yrCard').innerHTML=`<div><span class="k">Field work · ${yr}</span><h3>${ft}</h3><ul>${fl.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><span class="k">Software · ${yr}</span>${d.s?`<h3>Building with AI</h3><ul>${d.s.map(x=>`<li>${x}</li>`).join('')}</ul>`:`<h3>Coding on the side</h3><p class="none">Writing code since age 11. Products started shipping in 2024.</p>`}</div>`};
$('yrs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;yr=+b.dataset.y;drawYear()});
$('yrs').addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;const n=yr+(e.key==='ArrowRight'?1:-1);if(yrs[n]){yr=n;drawYear();$('y-'+yr).focus();e.preventDefault()}});
drawYear();

/* ---------- learning ---------- */
const badge=c=>`<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><path d="M26 3 L46 14 V38 L26 49 L6 38 V14z" fill="${c}"/><path d="M26 3 L46 14 V38 L26 49z" fill="#000" opacity=".15"/><path d="M17 26 l6 6 l12 -13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
$('badges').innerHTML=[['Claude 101','#ff4a3d'],['Claude Code 101','#2e6f8e'],['Claude Platform 101','#10171b']].map(([a,c])=>`<div class="badge">${badge(c)}<div><b>${a}</b><small>Claude Academy badge, 2026</small></div></div>`).join('');
const cg={'Building with Claude':['Building with the Claude API','Tool use with the Messages API','Introduction to evals','Model Context Protocol, intro and advanced'],'Claude and agents':['Claude Code in action','Agent skills','Subagents','The AI-native SDLC playbook','Claude Cowork'],'Cloud and enterprise':['Claude with Amazon Bedrock','Claude on Google Cloud','Deploying Claude Enterprise'],'AI Fluency and safety':['Framework and foundations','Building effective human-agent teams','AI Fluency for builders and small businesses','SSSTS site supervisor safety (CITB)']};
$('courses').innerHTML=Object.entries(cg).map(([h,l])=>`<div class="cg"><h3>${h}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');

/* ---------- hobbies ---------- */
const hobbies=[
['Horse riding','<rect width="64" height="64" rx="16" fill="#b7791f"/><path d="M20 50 V30 a12 12 0 0 1 24 0 V50" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><g fill="#b7791f"><circle cx="20" cy="40" r="1.8"/><circle cx="44" cy="40" r="1.8"/><circle cx="22" cy="30" r="1.8"/><circle cx="42" cy="30" r="1.8"/><circle cx="27" cy="21" r="1.8"/><circle cx="37" cy="21" r="1.8"/></g>'],
['Long-range marksmanship','<rect width="64" height="64" rx="16" fill="#10171b"/><circle cx="32" cy="32" r="18" fill="none" stroke="#fff" stroke-width="3"/><path d="M32 10 V24 M32 40 V54 M10 32 H24 M40 32 H54" stroke="#fff" stroke-width="3"/><circle cx="32" cy="32" r="3" fill="#ff4a3d"/>'],
['Archery','<rect width="64" height="64" rx="16" fill="#ff4a3d"/><circle cx="34" cy="34" r="18" fill="#fff"/><circle cx="34" cy="34" r="12" fill="#ff4a3d"/><circle cx="34" cy="34" r="6" fill="#fff"/><path d="M34 34 L12 12" stroke="#10171b" stroke-width="3" stroke-linecap="round"/><path d="M12 12 l6 1 M12 12 l1 6" stroke="#10171b" stroke-width="3" stroke-linecap="round"/>'],
['Gaming','<rect width="64" height="64" rx="16" fill="#2e6f8e"/><path d="M14 26 a8 8 0 0 1 8 -6 h20 a8 8 0 0 1 8 6 l3 14 a5 5 0 0 1 -9 4 l-4 -6 h-16 l-4 6 a5 5 0 0 1 -9 -4z" fill="#fff"/><path d="M22 26 v8 M18 30 h8" stroke="#2e6f8e" stroke-width="3"/><circle cx="41" cy="28" r="2.5" fill="#ff4a3d"/><circle cx="46" cy="33" r="2.5" fill="#f2c14e"/>'],
['Coding and agentic coding','<rect width="64" height="64" rx="16" fill="#7ad0f5"/><path d="M24 22 L14 32 L24 42 M40 22 L50 32 L40 42" fill="none" stroke="#10171b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 18 L29 46" stroke="#ff4a3d" stroke-width="4" stroke-linecap="round"/>']
];
$('hobbies').innerHTML=hobbies.map(([n,svg])=>`<div class="hob"><svg viewBox="0 0 64 64" aria-hidden="true">${svg}</svg><b>${n}</b></div>`).join('');

/* ---------- brief builder ---------- */
const kinds=['Hire for a role','Automate my business admin','Build a Chrome extension','Build a website or web app','Make a game'];
let kind=kinds[0];
$('kinds').innerHTML=kinds.map((k,i)=>`<button type="button" class="pill" id="k-${i}" data-k="${i}">${k}</button>`).join('');
const mailTo='julianoosthuizen@hotmail.com';
const brief=()=>{const n=$('bname').value.trim(),m=$('bmsg').value.trim();return{subj:kind+(n?' · '+n:''),body:`Hi Julian,\n\nI'd like to ${kind.toLowerCase()}.\n\n${m||'Details to follow.'}${n?'\n\n'+n:''}`}};
const drawBrief=()=>{[...$('kinds').children].forEach(b=>b.setAttribute('aria-pressed',kinds[b.dataset.k]===kind));const b=brief();$('bout').textContent='';const s=document.createElement('b');s.textContent='Subject: '+b.subj;$('bout').append(s,'\n\n'+b.body)};
$('kinds').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kind=kinds[b.dataset.k];drawBrief()});
['bname','bmsg'].forEach(i=>$(i).addEventListener('input',drawBrief));
$('brief').addEventListener('submit',e=>{e.preventDefault();const b=brief();const a=document.createElement('a');a.href=`mailto:${mailTo}?subject=${encodeURIComponent(b.subj)}&body=${encodeURIComponent(b.body)}`;document.body.append(a);a.click();a.remove();$('bnote').textContent='Your email app should open with the brief filled in. If it didn\'t, copy the brief and send it to '+mailTo+'.'});
$('bcopy').addEventListener('click',async()=>{const b=brief();try{await navigator.clipboard.writeText(`To: ${mailTo}\nSubject: ${b.subj}\n\n${b.body}`);$('bcopy').textContent='Copied'}catch(_){$('bcopy').textContent='Select the text above'}setTimeout(()=>$('bcopy').textContent='Copy brief',2500)});
drawBrief();
})();
