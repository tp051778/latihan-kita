/* Maskot KaRa (Ken beruang, Audy kelinci), tema imut, segi enam otot, kalender, aktivitas setahun, kartu latihan. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,O='#3b2a26',HOT='#ff6a2b';
const GRP=[['chest','Dada','Chest',['chest']],['arm','Lengan','Arms',['bi','tri']],['back','Punggung','Back',['back','low']],['leg','Kaki','Legs',['quad','glute','ham','calf','add']],['core','Perut','Core',['abs']],['sho','Bahu','Shoulders',['sho']]];
const groups=ms=>GRP.filter(g=>g[3].some(m=>ms.includes(m))).map(g=>g[0]);
const BANDS=['#e4573d','#1f8a70','#3d7ea6','#d29a22','#7a5cc0','#33434a'];
const look=w=>{const q=(((logs['k_1970-01-03']||{}).pref)||[])[w]||{};return{kind:['bear','bunny','cat'].includes(q.ch)?q.ch:w?'bunny':'bear',band:BANDS[q.band]||BANDS[w?1:0]}};
function mascot(w,parts=[],size=64,as){const{kind,band}=as||look(w),fur={bear:'#b9825a',bunny:'#fdf1ea',cat:'#f2b266'}[kind],belly={bear:'#f3ddc2',bunny:'#fff',cat:'#fff3df'}[kind],P=new Set(parts),back=P.size===1&&P.has('back'),c=x=>`stroke="${O}" stroke-width="6" stroke-linejoin="round" fill="${x}"`,hot=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${HOT}"/>`;
 let g=kind==='bunny'?[[72,-12],[128,12]].map(([x,r])=>`<g transform="rotate(${r} ${x} 50)"><ellipse cx="${x}" cy="28" rx="17" ry="44" ${c(fur)}/><ellipse cx="${x}" cy="28" rx="7" ry="28" fill="#f8c4c4"/></g>`).join(''):kind==='cat'?[['M36 80L44 6L94 40Z','M48 58L51 26L76 42Z'],['M164 80L156 6L106 40Z','M152 58L149 26L124 42Z']].map(([a,b])=>`<path d="${a}" ${c(fur)}/><path d="${b}" fill="#f8c4c4"/>`).join(''):[55,145].map(x=>`<circle cx="${x}" cy="48" r="24" ${c(fur)}/><circle cx="${x}" cy="48" r="10" fill="#f3b9a5"/>`).join('');
 g+=[76,124].map(x=>`<ellipse cx="${x}" cy="228" rx="22" ry="14" ${c(fur)}/>`).join('');
 g+=[[52,28],[148,-28]].map(([x,r])=>`<ellipse cx="${x}" cy="165" rx="17" ry="33" transform="rotate(${r} ${x} 165)" ${c(P.has('arm')?HOT:fur)}/>`).join('');
 g+=`<ellipse cx="100" cy="180" rx="48" ry="48" ${c(fur)}/>`+(back?'':`<ellipse cx="100" cy="186" rx="30" ry="32" fill="${belly}"/>`);
 if(P.has('chest'))g+=hot(85,168,16,11)+hot(115,168,16,11);
 if(P.has('back'))g+=back?hot(82,180,13,22)+hot(118,180,13,22):hot(62,186,8,18)+hot(138,186,8,18);
 if(P.has('core'))g+=[0,1,2].map(i=>hot(91,183+i*12,7,5)+hot(109,183+i*12,7,5)).join('');
 if(P.has('leg'))g+=hot(78,216,16,13)+hot(122,216,16,13);
 g+=`<ellipse cx="100" cy="95" rx="72" ry="62" ${c(fur)}/>`;
 if(P.has('sho'))g+=hot(55,154,15,12)+hot(145,154,15,12);
 g+=`<path d="M31 77Q100 46 169 77" fill="none" stroke="${band}" stroke-width="15" stroke-linecap="round"/>`;
 if(!back){g+=`<ellipse cx="100" cy="115" rx="32" ry="23" fill="${belly}"/>`+[72,128].map(x=>`<ellipse cx="${x}" cy="97" rx="9" ry="12" fill="${O}"/><circle cx="${x+3}" cy="93" r="4" fill="#fff"/>`).join('')+[55,145].map(x=>`<ellipse cx="${x}" cy="119" rx="12" ry="8" fill="#ff9d9d" opacity=".7"/>`).join('')+`<ellipse cx="100" cy="107" rx="7" ry="5" fill="${O}"/><path d="M88 119q6 8 12-1q6 9 12 1" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`}
 return `<svg viewBox="0 -20 200 268" width="${size}" height="${Math.round(size*1.34)}" role="img" aria-label="${NM[w]}: ${[...P].map(p=>T(...GRP.find(g=>g[0]===p).slice(1,3))).join(', ')}">${g}</svg>`}

const sets=l=>Object.entries((l&&l.ex)||{}).reduce((n,[id,a])=>n+(id==='walk'?0:a.filter(x=>x&&x.ok).length),0);
function partsOf(l){const m=new Set((l&&l.pm)||[]);Object.entries((l&&l.ex)||{}).forEach(([id,a])=>{if(id!=='walk'&&E[id]&&a.some(x=>x&&x.ok))E[id].m.forEach(k=>m.add(k))});return groups([...m])}
const card=h=>{const d=document.createElement('div');d.className='c';d.innerHTML=h;return d};

function radar(w){const from=sRange?add(today,1-sRange):'2000',n=Object.fromEntries(GRP.map(g=>[g[0],0]));
 Object.values(logs).filter(l=>l.who===w&&l.date>=from&&l.date<=today).forEach(l=>Object.entries(l.ex||{}).forEach(([id,a])=>{if(id==='walk'||!E[id])return;const k=a.filter(x=>x&&x.ok).length;groups(E[id].m).forEach(g=>n[g]+=k)}));
 const max=Math.max(1,...Object.values(n)),pt=(i,r)=>{const a=Math.PI/3*i-Math.PI/2;return[(160+r*Math.cos(a)).toFixed(1),(150+r*Math.sin(a)).toFixed(1)]},poly=f=>GRP.map((g,i)=>pt(i,f(g)).join(',')).join(' ');
 let s=[1,.66,.33].map(f=>`<polygon points="${poly(()=>92*f)}" fill="none" stroke="var(--mut)" stroke-opacity=".35" stroke-dasharray="4 4"/>`).join('')+`<polygon points="${poly(g=>8+84*n[g[0]]/max)}" fill="var(--acc)" fill-opacity=".3" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>`;
 s+=GRP.map((g,i)=>{const[x,y]=pt(i,127);return `<g transform="translate(${x-18} ${y-30})">${mascot(w,[g[0]],36)}</g><text x="${x}" y="${+y+29}" text-anchor="middle" font-size="11" fill="var(--fg)">${T(g[1],g[2])} · ${n[g[0]]}</text>`}).join('');
 return card(`<b>${T('Otot yang dilatih','Muscles trained')} · ${NM[w]}</b><br><small>${T('Jumlah set dicentang','Ticked sets')}${sRange?' · '+sRange+T(' hari',' days'):''}</small><svg viewBox="-5 -10 330 330" width="100%">${s}</svg>`)}

let mon=today.slice(0,7);
function calendar(w){const[y,m]=mon.split('-').map(Number),first=(new Date(y,m-1,1).getDay()+6)%7,len=new Date(y,m,0).getDate();
 let h=`<div class="row" style="justify-content:space-between"><button data-mon="-1" aria-label="${T('Bulan sebelumnya','Previous month')}">‹</button><b>${new Date(y,m-1,1).toLocaleDateString(lang==='en'?'en-GB':'id-ID',{month:'long',year:'numeric'})} · ${NM[w]}</b><button data-mon="1" aria-label="${T('Bulan berikutnya','Next month')}">›</button></div><div class="kcal">`;
 h+=[1,2,3,4,5,6,0].map(i=>`<small>${DN[i]}</small>`).join('')+'<span></span>'.repeat(first);
 for(let d=1;d<=len;d++){const s=mon+'-'+String(d).padStart(2,'0'),l=logs[key(s,w)],p=partsOf(l),went=p.length||(l&&l.clock&&l.clock.in);
  h+=`<button data-cal="${s}" class="${s===today?'now':''}"><small>${d}</small>${went?mascot(w,p,30):''}</button>`}
 return card(h+'</div>')}
function year(w){const y=today.slice(0,4),start=dt(y+'-01-01'),mondayFirst=add(y+'-01-01',-((start.getDay()+6)%7));let h='',total=0;
 for(let q=0;q<4;q++){h+='<div class="kyear">';for(let c=0;c<13;c++)for(let r=0;r<7;r++){const s=add(mondayFirst,(q*13+c)*7+r),l=logs[key(s,w)],n=s.startsWith(y)?sets(l):0,went=s.startsWith(y)&&(n||(l&&l.clock&&l.clock.in));if(went)total++;
   h+=`<i class="${!s.startsWith(y)?'out':went?(n>=12?'a2':'a1'):''}"></i>`}h+='</div>'}
 return card(`<b>${T('Aktivitas','Activity')} ${y} · ${NM[w]}</b><br><small>${total} ${T('hari latihan. Kotak pekat: 12 set atau lebih.','training days. Darker: 12 sets or more.')}</small>${h}`)}

const TINT=['#dcefd6','#d6e8f5','#fbe5d0','#dfe3f4','#f8ecc4','#d5eeea','#e8e6da'];
function cards(){const l=logs[key()]||{};let h='';
 [1,2,3,4,5,6,0].forEach(i=>{const p=PLAN[who][i];if(!p)return;const ids=p[1].split(' ').filter(id=>E[id]),m=groups(ids.flatMap(id=>E[id].m)),top=ids.length?groups(E[ids[0]].m):m;
  h+=`<button data-card="${i}" class="kcard${planDay(sel)===i?' on':''}" style="background:${TINT[i]}">${mascot(who,top,58)}<b>${esc(p[0])}</b><small>${ids.length} ${T('gerakan','exercises')}</small><small>${ids.slice(0,3).map(id=>esc(E[id].n.split(' (')[0])).join('<br>')}</small></button>`});
 const d=card(`<b>${T('Kartu latihan','Workout cards')}</b><br><small>${sets(l)?T('Sudah ada set tercentang, jadwal tidak bisa diganti.','Sets already ticked, the session is locked.'):T('Geser, lalu ketuk kartu untuk memakainya di hari ini.','Swipe and tap a card to use it on this day.')}</small><div class="kcards">${h}</div>`);return d}

const css=document.createElement('style');
css.textContent=`:root:root{--bg:#f6f3ec;--card:#fff;--fg:#1f2d33;--mut:#617279;--head:#1f4650;--hfg:#f4fbfa;--acc:#e06a3b;--soft:#e6ebe6;--body:#c5d3d2}
@media(prefers-color-scheme:dark){:root:root:not([data-theme="light"]){--bg:#10181b;--card:#1a2529;--fg:#e8f0f0;--mut:#98abb0;--head:#17353d;--hfg:#f0fbfa;--acc:#ff8a57;--soft:#26363b;--body:#43585e}}
:root:root[data-theme="dark"]{--bg:#10181b;--card:#1a2529;--fg:#e8f0f0;--mut:#98abb0;--head:#17353d;--hfg:#f0fbfa;--acc:#ff8a57;--soft:#26363b;--body:#43585e}
body,button,input,select,textarea{font-family:ui-rounded,"SF Pro Rounded",Nunito,-apple-system,system-ui,sans-serif}
.c,.herocard{border-radius:26px}button{border-radius:999px}header{border-radius:0 0 34px 34px}nav{border-radius:30px}
button:active{transform:scale(.95)}
.herocard.p0{background:linear-gradient(135deg,#e8753d,#b9522b)}.herocard.p1{background:linear-gradient(135deg,#228a74,#24566b)}
.kcal{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:10px;text-align:center}
.kcal button{min-height:58px;padding:2px 0;border-radius:12px;background:var(--soft);display:flex;flex-direction:column;align-items:center;min-width:0;color:var(--fg)}.kcal button.now{outline:2px solid var(--acc)}
.kyear{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,1fr);grid-template-columns:repeat(13,1fr);gap:4px;margin-top:12px}
.kyear i{aspect-ratio:1;border-radius:5px;background:var(--soft)}.kyear i.a1{background:var(--acc);opacity:.55}.kyear i.a2{background:var(--acc)}.kyear i.out{visibility:hidden}
.kcards{display:flex;gap:10px;overflow-x:auto;padding:10px 2px 4px}
.kcards .kcard{flex:0 0 150px;display:flex;flex-direction:column;align-items:center;gap:4px;border-radius:24px;padding:12px 8px;color:#1f2d33;text-align:center;border:3px solid transparent}
.kcards .kcard.on{border-color:var(--acc)}.kcards .kcard small{color:#3f5258}`;
document.head.appendChild(css);

window.kara={mascot,look,BANDS,groups,radar,calendar,year,month:n=>{const[y,m]=mon.split('-').map(Number);mon=iso(new Date(y,m-1+n,1)).slice(0,7)}};
const base=render;
render=function(){base();
 if(tab==='today'){const hero=head.querySelector('.hero'),it=list(sel);
  if(hero){const l=logs[key()],done=partsOf(l),parts=done.length?done:groups(it.filter(x=>x.id!=='walk'&&E[x.id]).flatMap(x=>E[x.id].m));
   const fig=[...hero.children].slice(1);fig.forEach(e=>e.remove());const d=document.createElement('div');d.innerHTML=mascot(who,parts.length>3?parts.filter(p=>p==='leg'||p==='chest'||p==='arm'):parts,118);hero.appendChild(d)}
  if(sel!=='2027-07-17'&&!(((logs[key()]||{}).clock||{}).pt)){const c=cards();main.appendChild(c);
   c.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{if(!ready||sets(logs[key()]))return;const[k,d]=dayDoc(sel);d.plan=+b.dataset.card;d.auto=false;save(k);render();scrollTo(0,0)})}}
 if(tab==='sum'){const ws=sWho===2?[0,1]:[sWho===null?who:sWho];
  ws.forEach(w=>main.append(radar(w),calendar(w),year(w)));
  main.querySelectorAll('[data-mon]').forEach(b=>b.onclick=()=>{const[y,m]=mon.split('-').map(Number);mon=iso(new Date(y,m-1+ +b.dataset.mon,1)).slice(0,7);const at=scrollY;render();scrollTo(0,at)});
  main.querySelectorAll('[data-cal]').forEach(b=>b.onclick=()=>{sel=b.dataset.cal;const c=b.closest('.c');if(sWho===0||sWho===1)who=sWho;tab='today';render();scrollTo(0,0)})}};
render();
})();
