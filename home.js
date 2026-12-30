/* Beranda bergaya widget: jam, tombol check in besar, mood, latihan hari ini, ringkasan. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,loc=()=>lang==='en'?'en-GB':'id-ID';
const clockText=()=>new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const go=t=>{tab=t;sel=today;render();scrollTo(0,0)};
function view(){const l=logs[key(today)]||{},c=l.clock,p=planFor(today),items=list(today),parts=kara.groups(items.filter(x=>x.id!=='walk'&&E[x.id]).flatMap(x=>E[x.id].m));
 const days=weekDays(monday(today)),n=days.filter(d=>came(d,who)).length,m=l.meals||[],kcal=Math.round(sum(m,'k')),pro=Math.round(sum(m,'p')),g=game(who),o=game(1-who),noGym=!gyms().length;
 let h='';
 if(!c)h+=`<button class="h-check" data-h="in"><b>Check in</b><small>${noGym?T('Pertama kali: simpan dulu lokasi gym','First time: save the gym location'):T('Tekan saat sudah di gym','Tap when you are at the gym')}</small></button>`;
 else if(!c.out)h+=`<button class="h-check on" data-h="out"><b>Check out</b><small>${T('Masuk','In since')} ${hm(c.in)}</small></button>`;
 else h+=`<div class="h-check done"><b>✓ ${T('Selesai','Done')}</b><small>${hm(c.in)} – ${hm(c.out)} · ${mins(c)} ${T('menit','min')}</small></div>`;
 if(clockmsg)h+=`<p class="mut" role="status">${esc(clockmsg)}</p>`;
 h+=l.mood?`<button class="h-w h-moodset" data-h="remood"><span>${MOODS[l.mood-1][0]}</span><div><b>${MOODS[l.mood-1][1]}</b><small>${MOODS[l.mood-1][2]}</small></div></button>`
  :`<div class="h-w"><b>${T('Gimana kondisimu?','How do you feel?')}</b><div class="h-moods">${MOODS.map((x,i)=>`<button data-mood="${i+1}"><span>${x[0]}</span><small>${x[1]}</small></button>`).join('')}</div></div>`;
 h+=`<button class="h-w h-today" data-h="today"><div><small>${T('Latihan hari ini','Today’s workout')}</small><b>${p?esc(p[0]):T('Istirahat','Rest')}</b><small>${p?items.length+T(' gerakan · lihat ›',' exercises · view ›'):T('Nikmati liburnya','Enjoy the day off')}</small></div>${kara.mascot(who,parts.length>3?parts.filter(x=>x==='leg'||x==='chest'||x==='arm'):parts,104)}</button>`;
 h+=`<div class="h-grid">
 <button class="h-w t1" data-h="sum"><small>${T('Minggu ini','This week')}</small><b>${n}×</b><span class="h-dots">${days.map(d=>`<i class="${came(d,who)?'d':''}"></i>`).join('')}</span></button>
 <button class="h-w t2 h-duel" data-h="arena"><small>⚔️ Duel</small><b>${g.week}<em> vs ${o.week}</em></b><small>Level ${g.lv} · 🔥 ${g.streak}</small></button>
 <button class="h-w t3" data-h="meal"><small>${T('Kalori','Calories')}</small><b>${kcal}</b><small>${T('dari','of')} ${DAY[who][0]} · protein ${pro} g</small></button>
 <button class="h-w t4" data-h="meal"><small>${T('Air minum','Water')}</small><b>${l.water||0}<em> / ${CUPS[who]}</em></b><small>${T('gelas','cups')}</small></button></div>`;
 return h}
async function act(a){
 if(a==='in'){if(!gyms().length)return go('set');await clockIn();if(((logs[key(today)]||{}).clock||{}).in)go('today');return}
 if(a==='out'){if(confirm(T('Selesai latihan dan check out?','Finish and check out?'))){sel=today;finish()}return}
 if(a==='remood'){if(!ready)return;const k=key(today);delete logs[k].mood;save(k);render();return}
 go(a)}
const css=document.createElement('style');
css.textContent=`.h-now{margin-top:16px}.h-now .t{font-size:64px;font-weight:800;line-height:1;letter-spacing:-1px}.h-now div:last-child{font-size:18px;margin-top:6px}
button.h-check,div.h-check{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;width:100%;min-height:170px;border:0;border-radius:36px;margin:14px 0;background:var(--acc);color:#fff;box-shadow:0 10px 24px #0003}
.h-check b{font-size:40px;line-height:1.1}.h-check small{color:#fff;font-size:15px}.h-check.on{background:var(--head)}div.h-check.done{background:#228a74}
.h-w{display:block;width:100%;background:var(--card);color:var(--fg);border:0;border-radius:28px;padding:18px;margin:12px 0;text-align:left}
.h-w b{display:block;font-size:20px}.h-w small{color:var(--mut)}
.h-moods{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:12px}.h-moods button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 0;border-radius:20px;min-width:0}.h-moods span{font-size:32px}.h-moods small{font-size:11px;color:var(--fg)}
button.h-moodset{display:flex;gap:14px;align-items:center}.h-moodset>span{font-size:40px}
button.h-today{display:flex;justify-content:space-between;align-items:center;gap:8px}.h-today b{font-size:28px;margin:4px 0}
.h-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.h-grid .h-w{margin:0;min-height:134px;border-radius:28px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
.h-grid b{font-size:36px;line-height:1.1}.h-grid em{font-size:18px;font-style:normal;color:var(--mut)}
.h-grid .t1{background:#d6eee6}.h-grid .t2{background:#fbe3d3}.h-grid .t3{background:#f8ecc4}.h-grid .t4{background:#d8e8f6}
.h-grid .h-w,.h-grid small,.h-grid em{color:#1f2d33}
.h-dots{display:flex;gap:5px}.h-dots i{width:12px;height:12px;border-radius:50%;background:#1f2d3326}.h-dots i.d{background:#228a74}`;
document.head.appendChild(css);
const base=render;
render=function(){base();
 const gear=head.querySelector('[data-gear]');if(gear)gear.onclick=()=>go(tab==='set'?'home':'set');
 const nav=$('nav');
 nav.innerHTML=[['home','🏠',T('Beranda','Home')],['today','🏋️',T('Latihan','Workout')],['meal','🍽️',T('Makan','Meals')],['sum','📊','Summary']].map(([k,i,t])=>`<button data-tab="${k}" class="${tab===k?'on':''}"><i aria-hidden="true">${i}</i>${t}</button>`).join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;changing=null;if(tab==='home')sel=today;render();scrollTo(0,0)});
 if(tab==='today'){main.querySelectorAll('.herocard').forEach(e=>e.remove());const pre=main.querySelector('#pre');if(pre)pre.closest('.c').remove()}
 if(tab!=='home')return;
 const h1=head.querySelector('h1');if(h1)h1.outerHTML=`<div class="h-now"><div class="t" id="know">${clockText()}</div><div>${new Date().toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div>`;
 main.innerHTML=view();wireHome();
 main.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>act(b.dataset.h))};
setInterval(()=>{const e=$('know');if(e)e.textContent=clockText()},5000);
tab='home';render();
})();
