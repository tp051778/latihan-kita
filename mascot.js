/* Maskot KaRa (Ken beruang, Audy kelinci), tema imut, segi enam otot, kalender, aktivitas setahun, kartu latihan. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,O='#3b2a26',HOT='#ff6a2b';
const GRP=[['chest','Dada','Chest',['chest']],['arm','Lengan','Arms',['bi','tri']],['back','Punggung','Back',['back','low']],['leg','Kaki','Legs',['quad','glute','ham','calf','add']],['core','Perut','Core',['abs']],['sho','Bahu','Shoulders',['sho']]];
const groups=ms=>GRP.filter(g=>g[3].some(m=>ms.includes(m))).map(g=>g[0]);
const sets=l=>Object.entries((l&&l.ex)||{}).reduce((n,[id,a])=>n+(id==='walk'?0:a.filter(x=>x&&x.ok).length),0);
function partsOf(l){const m=new Set((l&&l.pm)||[]);Object.entries((l&&l.ex)||{}).forEach(([id,a])=>{if(id!=='walk'&&E[id]&&a.some(x=>x&&x.ok))E[id].m.forEach(k=>m.add(k))});return groups([...m])}
const card=h=>{const d=document.createElement('div');d.className='c';d.innerHTML=h;return d};

function radar(w){const from=sRange?add(today,1-sRange):'2000',n=Object.fromEntries(GRP.map(g=>[g[0],0]));
 Object.values(logs).filter(l=>l.who===w&&l.date>=from&&l.date<=today).forEach(l=>Object.entries(l.ex||{}).forEach(([id,a])=>{if(id==='walk'||!E[id])return;const k=a.filter(x=>x&&x.ok).length;groups(E[id].m).forEach(g=>n[g]+=k)}));
 const max=Math.max(1,...Object.values(n)),pt=(i,r)=>{const a=Math.PI/3*i-Math.PI/2;return[(160+r*Math.cos(a)).toFixed(1),(150+r*Math.sin(a)).toFixed(1)]},poly=f=>GRP.map((g,i)=>pt(i,f(g)).join(',')).join(' ');
 let s=[1,.66,.33].map(f=>`<polygon points="${poly(()=>92*f)}" fill="none" stroke="var(--mut)" stroke-opacity=".35" stroke-dasharray="4 4"/>`).join('')+`<polygon points="${poly(g=>8+84*n[g[0]]/max)}" fill="var(--acc)" fill-opacity=".3" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>`;
 s+=GRP.map((g,i)=>{const[x,y]=pt(i,127);return `<text x="${x}" y="${+y+4}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--fg)">${T(g[1],g[2])} · ${n[g[0]]}</text>`}).join('');
 return card(`<b>${T('Otot yang dilatih','Muscles trained')} · ${NM[w]}</b><br><small>${T('Jumlah set dicentang','Ticked sets')}${sRange?' · '+sRange+T(' hari',' days'):''}</small><svg viewBox="-5 -10 330 330" width="100%">${s}</svg>`)}

let mon=today.slice(0,7);
function calendar(w){const[y,m]=mon.split('-').map(Number),first=(new Date(y,m-1,1).getDay()+6)%7,len=new Date(y,m,0).getDate();
 let h=`<div class="row" style="justify-content:space-between"><button data-mon="-1" aria-label="${T('Bulan sebelumnya','Previous month')}">‹</button><b>${new Date(y,m-1,1).toLocaleDateString(lang==='en'?'en-GB':'id-ID',{month:'long',year:'numeric'})} · ${NM[w]}</b><button data-mon="1" aria-label="${T('Bulan berikutnya','Next month')}">›</button></div><div class="kcal">`;
 h+=[1,2,3,4,5,6,0].map(i=>`<small>${DN[i]}</small>`).join('')+'<span></span>'.repeat(first);
 for(let d=1;d<=len;d++){const s=mon+'-'+String(d).padStart(2,'0'),l=logs[key(s,w)],p=partsOf(l),went=p.length||(l&&l.clock&&l.clock.in);
  h+=`<button data-cal="${s}" class="${s===today?'now':''}"><small>${d}</small>${went?'<i class="kdot"></i>':''}</button>`}
 return card(h+'</div>')}
function year(w){const y=today.slice(0,4),start=dt(y+'-01-01'),mondayFirst=add(y+'-01-01',-((start.getDay()+6)%7));let h='',total=0;
 for(let q=0;q<4;q++){h+='<div class="kyear">';for(let c=0;c<13;c++)for(let r=0;r<7;r++){const s=add(mondayFirst,(q*13+c)*7+r),l=logs[key(s,w)],n=s.startsWith(y)?sets(l):0,went=s.startsWith(y)&&(n||(l&&l.clock&&l.clock.in));if(went)total++;
   h+=`<i class="${!s.startsWith(y)?'out':went?(n>=12?'a2':'a1'):''}"></i>`}h+='</div>'}
 return card(`<b>${T('Aktivitas','Activity')} ${y} · ${NM[w]}</b><br><small>${total} ${T('hari latihan. Kotak pekat: 12 set atau lebih.','training days. Darker: 12 sets or more.')}</small>${h}`)}

const TINT=['#dcefd6','#d6e8f5','#fbe5d0','#dfe3f4','#f8ecc4','#d5eeea','#e8e6da'];
function cards(){const l=logs[key()]||{};let h='';
 [1,2,3,4,5,6,0].forEach(i=>{const p=PLAN[who][i];if(!p)return;const ids=p[1].split(' ').filter(id=>E[id]),m=groups(ids.flatMap(id=>E[id].m)),top=ids.length?groups(E[ids[0]].m):m;
  h+=`<button data-card="${i}" class="kcard${planDay(sel)===i?' on':''}" style="background:${TINT[i]}"><span class="kfig">${frame(ids[0],0)}</span><b>${esc(p[0])}</b><small>${ids.length} ${T('gerakan','exercises')}</small><small>${ids.slice(0,3).map(id=>esc(E[id].n.split(' (')[0])).join('<br>')}</small></button>`});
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
.kcards .kfig{width:104px;background:#fdf1e7;border-radius:14px}.kfig svg{display:block;width:100%}.kdot{width:12px;height:12px;border-radius:50%;background:var(--acc);margin-top:6px}
.kcards .kcard.on{border-color:var(--acc)}.kcards .kcard small{color:#3f5258}`;
document.head.appendChild(css);

window.kara={groups,radar,calendar,year,month:n=>{const[y,m]=mon.split('-').map(Number);mon=iso(new Date(y,m-1+n,1)).slice(0,7)}};
const base=render;
render=function(){base();
 if(tab==='today'){const it=list(sel);
  if(sel!=='2027-07-17'&&!(((logs[key()]||{}).clock||{}).pt)){const c=cards();main.appendChild(c);
   c.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{if(!ready||sets(logs[key()]))return;const[k,d]=dayDoc(sel);d.plan=+b.dataset.card;d.auto=false;save(k);render();scrollTo(0,0)})}}
 if(tab==='sum'){const ws=sWho===2?[0,1]:[sWho===null?who:sWho];
  ws.forEach(w=>main.append(radar(w),calendar(w),year(w)));
  main.querySelectorAll('[data-mon]').forEach(b=>b.onclick=()=>{const[y,m]=mon.split('-').map(Number);mon=iso(new Date(y,m-1+ +b.dataset.mon,1)).slice(0,7);const at=scrollY;render();scrollTo(0,at)});
  main.querySelectorAll('[data-cal]').forEach(b=>b.onclick=()=>{sel=b.dataset.cal;const c=b.closest('.c');if(sWho===0||sWho===1)who=sWho;tab='today';render();scrollTo(0,0)})}};
render();
})();
