/* Beranda bergaya widget: jam, tombol check in besar, mood, latihan hari ini, ringkasan. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,loc=()=>lang==='en'?'en-GB':'id-ID';
const clockText=()=>new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const go=t=>{tab=t;sel=today;render();scrollTo(0,0)};
function view(){const l=logs[key(today)]||{},c=l.clock,p=planFor(today),items=list(today),parts=kara.groups(items.filter(x=>x.id!=='walk'&&E[x.id]).flatMap(x=>E[x.id].m));
 const days=weekDays(monday(today)),n=days.filter(d=>came(d,who)).length,m=l.meals||[],kcal=Math.round(sum(m,'k')),pro=Math.round(sum(m,'p')),g=game(who),o=game(1-who);
 let h='';
 if(!c)h+=`<button class="h-check" data-h="in"><b>Check in</b><small>${T('Jam dan lokasi tercatat otomatis','Time and location are saved for you')}</small></button>`;
 else if(!c.out)h+=`<button class="h-check on" data-h="out"><b>Check out</b><small>${T('Masuk','In since')} ${hm(c.in)}</small></button>`;
 else h+=`<div class="h-check done"><b>✓ ${T('Selesai','Done')}</b><small>${hm(c.in)} – ${hm(c.out)} · ${mins(c)} ${T('menit','min')}</small></div>`;
 h+=geoLine(c,true);
 if(clockmsg)h+=`<p class="mut" role="status">${esc(clockmsg)}</p>`;
 h+=gallery()+arsip();
 h+=`<button class="h-w h-today" data-h="today"><div><small>${T('Latihan hari ini','Today’s workout')}</small><b>${p?esc(p[0]):T('Istirahat','Rest')}</b><small>${p?items.length+T(' gerakan · lihat ›',' exercises · view ›'):T('Nikmati liburnya','Enjoy the day off')}</small></div>${kara.mascot(who,parts.length>3?parts.filter(x=>x==='leg'||x==='chest'||x==='arm'):parts,104)}</button>`;
 h+=`<div class="h-grid">
 <button class="h-w t1" data-h="today"><small>${T('Minggu ini','This week')}</small><b>${n}×</b><span class="h-dots">${days.map(d=>`<i class="${came(d,who)?'d':''}"></i>`).join('')}</span></button>
 <button class="h-w t2 h-duel" data-h="arena"><small>⚔️ Duel</small><b>${g.week}<em> vs ${o.week}</em></b><small>Level ${g.lv} · 🔥 ${g.streak}</small></button>
 <button class="h-w t3" data-h="meal"><small>${T('Kalori','Calories')}</small><b>${kcal}</b><small>${T('dari','of')} ${DAY[who][0]} · protein ${pro} g</small></button>
 <button class="h-w t4" data-h="meal"><small>${T('Air minum','Water')}</small><b>${l.water||0}<em> / ${CUPS[who]}</em></b><small>${T('gelas','cups')}</small></button></div>`;
 return h}
const fmt=v=>Math.round(v).toLocaleString(loc());
function chart(title,days,vals,unit,color,target){const max=Math.max(1,target||0,...vals),H=110,Y=v=>24+H-v/max*H;
 let s=vals.map((v,i)=>{const x=8+i*46;return `<rect x="${x}" y="24" width="34" height="${H}" rx="12" fill="var(--soft)"/>`+(v?`<rect x="${x}" y="${Math.min(Y(v),24+H-10)}" width="34" height="${Math.max(10,v/max*H)}" rx="12" fill="${color}"/>`:'')+`<text x="${x+17}" y="15" text-anchor="middle" font-size="11" fill="var(--fg)">${v?(v>=10000?Math.round(v/1000)+'rb':Math.round(v)):''}</text><text x="${x+17}" y="152" text-anchor="middle" font-size="12" fill="var(--mut)">${DN[dt(days[i]).getDay()]}</text>`}).join('');
 if(target)s+=`<line x1="4" x2="318" y1="${Y(target)}" y2="${Y(target)}" stroke="var(--fg)" stroke-width="1.5" stroke-dasharray="5 4" opacity=".6"/>`;
 return `<div class="h-w"><b>${title}</b><small>${target?T('Garis putus: target ','Dashed line: target ')+fmt(target)+' '+unit:unit}</small><svg viewBox="0 0 322 160" width="100%" role="img" aria-label="${title}">${s}</svg></div>`}
function week7(){const days=[6,5,4,3,2,1,0].map(i=>add(today,-i)),at=days.map(d=>logs[key(d,who)]||{});
 const min=at.map(l=>mins(l.clock)),set=at.map(doneSets),vo=at.map(vol),kc=at.map(l=>sum(l.meals||[],'k')),pr=at.map(l=>sum(l.meals||[],'p')),wa=at.map(l=>l.water||0);
 const tot=a=>a.reduce((t,v)=>t+v,0),avg=a=>{const f=a.filter(v=>v);return f.length?tot(f)/f.length:0};
 const top={};at.forEach(l=>Object.entries(l.ex||{}).forEach(([id,a])=>{if(id==='walk'||!E[id])return;a.forEach(x=>{if(x&&x.ok&&+x.kg>(top[id]||0))top[id]=+x.kg})}));
 let h=`<h2 class="h-title">${T('7 hari terakhir','Last 7 days')}</h2><div class="h-grid">`+[[T('Hari latihan','Training days'),days.filter(d=>came(d,who)).length,'t1'],[T('Total menit','Total minutes'),fmt(tot(min)),'t2'],[T('Total set','Total sets'),tot(set),'t3'],[T('Volume (kg)','Volume (kg)'),fmt(tot(vo)),'t4'],[T('Rata kalori','Avg calories'),fmt(avg(kc)),'t3'],[T('Rata protein (g)','Avg protein (g)'),fmt(avg(pr)),'t1']].map(([n,v,c])=>`<div class="h-w ${c}"><small>${n}</small><b>${v}</b></div>`).join('')+'</div>';
 h+=chart(T('Durasi latihan','Workout time'),days,min,T('menit','minutes'),'var(--acc)')+chart(T('Set selesai','Sets done'),days,set,'set','#228a74')+chart(T('Volume beban','Lifting volume'),days,vo,'kg','#3d7ea6')+chart(T('Kalori','Calories'),days,kc,'kkal','#d29a22',DAY[who][0])+chart('Protein',days,pr,'g','#228a74',DAY[who][1])+chart(T('Air minum','Water'),days,wa,T('gelas','cups'),'#3d7ea6',CUPS[who]);
 const ids=Object.keys(top);h+=`<div class="h-w"><b>${T('Beban terberat','Heaviest lifts')}</b>${ids.length?ids.map(id=>`<div class="h-li"><span>${esc(E[id].n)}</span><b>${top[id]} kg</b></div>`).join(''):`<small>${T('Belum ada set dicentang.','No sets ticked yet.')}</small>`}</div>`;
 const bd=Object.values(logs).filter(l=>l.who===who&&l.body&&l.date>='2000').sort((a,b)=>a.date<b.date?-1:1);
 const stat=(q,n,u)=>{const a=bd.filter(l=>l.body[q]!=null),z=a[a.length-1],y=a[a.length-2],d=z&&y?r1(z.body[q]-y.body[q]):'';return `<div><b>${z?z.body[q]:'–'}</b><small>${n} (${u})${d!==''?' '+(d>0?'+':'')+d:''}</small></div>`};
 h+=`<button class="h-w" data-h="body"><b>${T('Badan (InBody)','Body (InBody)')}</b><div class="macros">${stat('w',T('Berat','Weight'),'kg')}${stat('smm',T('Otot','Muscle'),'kg')}${stat('pbf',T('Lemak','Fat'),'%')}</div><small>${T('Isi atau lihat grafiknya ›','Add or view the chart ›')}</small></button>`;
 return h}
function extras(){const box=document.createElement('div');box.innerHTML=week7();
 const keep=sRange;sRange=7;const r=kara.radar(who);sRange=keep;box.append(r,kara.calendar(who),kara.year(who));
 const more=document.createElement('button');more.className='h-w h-more';more.dataset.h='sum';more.innerHTML=`<b>${T('Semua data & filter ›','All data & filters ›')}</b><small>${T('30 hari, 90 hari, berdua, dan posting sosmed','30 days, 90 days, both of you, and sharing')}</small>`;box.append(more);main.append(box);
 box.querySelectorAll('[data-mon]').forEach(b=>b.onclick=()=>{kara.month(+b.dataset.mon);const at=scrollY;render();scrollTo(0,at)});
 box.querySelectorAll('[data-cal]').forEach(b=>b.onclick=()=>{sel=b.dataset.cal;tab='today';render();scrollTo(0,0)})}
const hello=()=>{const h=new Date().getHours();return h<11?T('Selamat pagi','Good morning'):h<15?T('Selamat siang','Good afternoon'):h<19?T('Selamat sore','Good evening'):T('Selamat malam','Good night')};
const PK='k_1970-01-03',LIM={walk:[5,90,5],wed:[5,90,5],k:[1200,4000,50],p:[40,250,5],w:[4,20,1]},BASE=DAY.map((d,i)=>[d[0],d[1],CUPS[i]]),NAMES=[...NM];
const pref=w=>(((logs[PK]||{}).pref)||[])[w]||{};
function applyPrefs(){[0,1].forEach(w=>{const q=pref(w);DAY[w][0]=q.k||BASE[w][0];DAY[w][1]=q.p||BASE[w][1];CUPS[w]=q.w||BASE[w][2];NM[w]=q.name||NAMES[w]})}
function autoWalk(wed){const n=week(today),kc=n>=25?[30,60]:n>=13?[25,40]:[10,30];return who?(wed?20:10):kc[wed?1:0]}
const value=n=>pref(who)[n]??(n==='walk'?autoWalk(0):n==='wed'?autoWalk(1):n==='k'?DAY[who][0]:n==='p'?DAY[who][1]:CUPS[who]);
function setPref(n,v){const all=[{...pref(0)},{...pref(1)}];if(n)all[who][n]=v;else Object.keys(LIM).forEach(k=>delete all[who][k]);if(n&&v===0)delete all[who][n];logs[PK]={who:0,date:'1970-01-03',ex:{},swap:{},pref:all};save(PK);applyPrefs();const at=scrollY;render();scrollTo(0,at)}
function restCard(){const d=document.createElement('div');d.className='h-w';const cur=pref(who).rest||0;
 d.innerHTML=`<b>⏱️ ${T('Istirahat bawaan','Default rest')}</b><small>${T('Dalam detik. Dipakai gerakan yang belum kamu atur sendiri di halaman Latihan.','In seconds. Used by exercises you have not set yourself on the Workout page.')}</small><div class="h-rest">${[0,45,60,90,120,180].map(v=>`<button data-rs="${v}" class="${cur===v?'on':''}" aria-pressed="${cur===v}">${v||T('Otomatis','Auto')}</button>`).join('')}</div>${Object.keys(ownRest()).length?`<button class="link" data-rreset>${T('Kembalikan semua gerakan ke bawaan','Reset every exercise to default')}</button>`:''}`;
 const rr=d.querySelector('[data-rreset]');if(rr)rr.onclick=()=>{if(ready&&confirm(T('Hapus lama istirahat yang kamu atur per gerakan?','Clear the rest times you set per exercise?'))){saveRests({});const y=scrollY;render();scrollTo(0,y)}};
 d.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{if(ready)setPref('rest',+b.dataset.rs)});return d}
const minus=document.createElement('button');minus.textContent='−15';minus.setAttribute('aria-label',T('−15 detik','−15 seconds'));minus.onclick=()=>rest(Math.max(1,(end-Date.now())/1000-15));$('plus').before(minus);
function prefCard(){const d=document.createElement('div');const row=(n,label,unit)=>`<div class="h-step"><span>${label}<small>${unit}</small></span><button data-step="${n}" data-d="-1" aria-label="${T('Kurangi','Less')} ${label}">−</button><b>${value(n)}</b><button data-step="${n}" data-d="1" aria-label="${T('Tambah','More')} ${label}">+</button></div>`;
 const me=kara.look(who);
 d.innerHTML=`<div class="h-w"><b>${T('Profil & karakter','Profile & character')}</b><label class="h-lab">${T('Nama','Name')}<input id="h-name" maxlength="14" value="${esc(NM[who])}" autocomplete="off"></label><div class="h-pick">${[['bear',T('Beruang','Bear')],['bunny',T('Kelinci','Bunny')],['cat',T('Kucing','Cat')]].map(([k,t])=>`<button data-ch="${k}" class="${me.kind===k?'on':''}" aria-pressed="${me.kind===k}">${kara.mascot(who,[],64,{kind:k,band:me.band})}<small>${t}</small></button>`).join('')}</div><small>${T('Warna ikat kepala','Headband color')}</small><div class="h-bands">${kara.BANDS.map((c,i)=>`<button data-band="${i}" class="${me.band===c?'on':''}" style="background:${c}" aria-label="${T('Warna','Color')} ${i+1}" aria-pressed="${me.band===c}"></button>`).join('')}</div></div><div class="h-w"><b>${T('Latihan','Workout')} · ${NM[who]}</b>${row('walk',T('Treadmill','Treadmill'),T('menit per sesi','minutes per session'))}${row('wed',T('Treadmill Rabu','Wednesday treadmill'),T('menit','minutes'))}</div><div class="h-w"><b>${T('Target harian','Daily targets')} · ${NM[who]}</b>${row('k',T('Kalori','Calories'),'kkal')}${row('p','Protein',T('gram','grams'))}${row('w',T('Air minum','Water'),T('gelas','cups'))}<button class="link" data-reset>${T('Kembalikan ke bawaan','Reset to default')}</button></div>`;
 d.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{if(!ready)return;const n=b.dataset.step,[lo,hi,st]=LIM[n];setPref(n,Math.max(lo,Math.min(hi,value(n)+st*+b.dataset.d)))});
 d.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{if(ready)setPref('ch',b.dataset.ch)});
 d.querySelectorAll('[data-band]').forEach(b=>b.onclick=()=>{if(ready)setPref('band',+b.dataset.band)});
 d.querySelector('#h-name').onchange=e=>{if(ready)setPref('name',e.target.value.replace(/[<>"'`&]/g,'').trim().slice(0,14))};
 d.querySelector('[data-reset]').onclick=()=>{if(ready&&confirm(T('Kembalikan angka bawaan?','Reset to default values?')))setPref(null)};
 return d}
/* selfie saat check in; foto disimpan 30 hari supaya memori HP tidak penuh */
const KEEP=30;let pruned=false;
function prune(){if(pruned||!ready)return;pruned=true;const limit=add(today,-KEEP);Object.entries(logs).forEach(([k,l])=>{if(l.pic&&l.date<limit&&bolehDok(k)){delete l.pic;save(k)}})}
async function shrink(file){const img=await createImageBitmap(file),s=Math.min(1,320/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);let q=.65,out=c.toDataURL('image/jpeg',q);while(out.length>40000&&q>.25){q-=.1;out=c.toDataURL('image/jpeg',q)}return out}
function selfie(){if(!ready||document.getElementById('selfie'))return;
 const w=who,o=document.createElement('div');o.id='selfie';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML=`${kara.mascot(w,[],150)}<b>${T('Selfie dulu dong','Selfie time')}, ${esc(NM[w])}! 📸</b><p role="status">${T('Buktikan kamu sudah di gym','Show you made it to the gym')}</p><button class="big">📷<span>${T('Ambil selfie','Take a selfie')}</span></button><input type="file" accept="image/*" capture="user" hidden><button class="skip">${T('lewati','skip')}</button><button class="x" aria-label="${T('Batal','Cancel')}">✕</button>`;
 document.body.append(o);const input=o.querySelector('input');
 const run=pic=>{o.remove();who=w;sel=today;const ok=clockIn(),l=logs[key(today,w)];if(ok&&pic){l.pic=pic;save(key(today,w))}go('today');if(ok)openCheck()};
 o.querySelector('.big').onclick=()=>input.click();o.querySelector('.skip').onclick=()=>run();o.querySelector('.x').onclick=()=>o.remove();
 input.onchange=async()=>{const f=input.files[0];if(!f)return;try{run(await shrink(f))}catch(e){o.querySelector('p').textContent=T('Foto gagal dibaca, coba lagi.','Could not read the photo, try again.');input.value=''}}}
/* arsip selfie: dibagikan ke OneDrive lewat menu Bagikan HP, sebelum terhapus di hari ke-30. Tidak menghapus apa pun. */
const tersimpan=()=>{try{return new Set(JSON.parse(localStorage.getItem('lkarsip'))||[])}catch(e){return new Set()}};
function belumArsip(){const sudah=tersimpan();return Object.keys(logs).sort().filter(k=>/^[ka]_\d{4}-\d\d-\d\d$/.test(k)&&!sudah.has(k)&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(logs[k].pic||''))}
const berkasSelfie=k=>{const b=atob(logs[k].pic.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new File([u],k.slice(2)+' '+NM[k[0]==='a'?1:0].replace(/[^\w -]/g,'')+'.jpg',{type:'image/jpeg'})};
function tandai(l){try{localStorage.setItem('lkarsip',JSON.stringify([...tersimpan(),...l].slice(-500)))}catch(e){}}
async function arsipkan(){const l=belumArsip().slice(0,30);if(!l.length)return;const files=l.map(berkasSelfie);
 try{if(navigator.canShare&&navigator.canShare({files}))await navigator.share({files});
  else files.forEach(f=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)});
  tandai(l);render()}catch(e){if(e.name!=='AbortError')alert(T('Belum berhasil, coba lagi.','That did not work, try again.'))}}
function arsip(){const n=belumArsip().length;return n?`<div class="h-w"><small>${T(`Selfie dihapus dari app sesudah 30 hari. ${n} belum disimpan.`,`Selfies are deleted after 30 days. ${n} not saved yet.`)}</small><button id="arsipsf" style="display:block;margin-top:10px">${T('Simpan ke OneDrive','Save to OneDrive')}</button></div>`:''}
function gallery(){const rows=[];for(let i=0;i<7;i++){const d=add(today,-i);[0,1].forEach(w=>{const l=logs[key(d,w)];if(l&&l.pic)rows.push(`<figure><img src="${l.pic}" alt="Selfie ${esc(NM[w])}"><figcaption>${esc(NM[w])} · ${DN[dt(d).getDay()]}</figcaption></figure>`)})}
 return rows.length?`<div class="h-w"><b>📸 ${T('Selfie di gym','Gym selfies')}</b><small>${T('7 hari terakhir. Foto dihapus otomatis setelah 30 hari.','Last 7 days. Photos are deleted after 30 days.')}</small><div class="h-pics">${rows.join('')}</div></div>`:''}
async function act(a){
 if(a==='in')return selfie();
 if(a==='out'){if(confirm(T('Selesai latihan dan check out?','Finish and check out?'))){sel=today;finish()}return}
 if(a==='body'){sSec='badan';sWho=who;return go('sum')}
 if(a==='sum')sWho=who;
 go(a)}
const css=document.createElement('style');
css.textContent=`.h-now{margin-top:16px}.h-now .t{font-size:64px;font-weight:800;line-height:1;letter-spacing:-1px}.h-now .h-hi{font-size:24px;font-weight:700;margin-bottom:10px}.h-now div:last-child{font-size:18px;margin-top:6px}
button.h-check,div.h-check{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;width:100%;min-height:170px;border:0;border-radius:36px;margin:14px 0;background:var(--acc);color:#fff;box-shadow:0 10px 24px #0003}
.h-check b{font-size:40px;line-height:1.1}.h-check small{color:#fff;font-size:15px}.h-check.on{background:var(--head)}div.h-check.done{background:#228a74}
.h-w{display:block;width:100%;background:var(--card);color:var(--fg);border:0;border-radius:28px;padding:18px;margin:12px 0;text-align:left}
.h-w b{display:block;font-size:20px}.h-w small{color:var(--mut)}
button.h-today{display:flex;justify-content:space-between;align-items:center;gap:8px}.h-today b{font-size:28px;margin:4px 0}
.h-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.h-grid .h-w{margin:0;min-height:134px;border-radius:28px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
.h-grid b{font-size:36px;line-height:1.1}.h-grid em{font-size:18px;font-style:normal;color:var(--mut)}
.h-grid .t1{background:#d6eee6}.h-grid .t2{background:#fbe3d3}.h-grid .t3{background:#f8ecc4}.h-grid .t4{background:#d8e8f6}
.h-grid .h-w,.h-grid small,.h-grid em{color:#1f2d33}
.h-step{display:flex;align-items:center;gap:10px;margin-top:14px}.h-step span{flex:1;font-size:17px}.h-step span small{display:block}.h-step button{width:52px;height:52px;font-size:26px;padding:0;flex:none}.h-step b{min-width:58px;text-align:center;font-size:22px}
.h-lab{display:block;margin:12px 0}.h-lab input{display:block;width:100%;box-sizing:border-box;margin-top:6px;font-size:20px;padding:14px;border-radius:18px}
.h-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}.h-pick button{display:flex;flex-direction:column;align-items:center;padding:10px 0;border-radius:22px;border:3px solid transparent}.h-pick button.on{border-color:var(--acc);background:var(--soft);color:var(--fg)}.h-pick small{color:var(--fg)}
.h-bands{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}.h-bands button{width:44px;height:44px;padding:0;border:4px solid var(--card)}.h-bands button.on{outline:3px solid var(--fg)}
.h-rest{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.h-rest button{min-height:48px;font-size:17px}
#selfie{position:fixed;inset:0;z-index:90;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center}#selfie>b{font-size:28px}#selfie .big{width:100%;max-width:360px;min-height:190px;border-radius:40px;background:var(--acc);color:#fff;font-size:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;margin-top:10px}#selfie .big span{font-size:30px;font-weight:800}
#selfie .skip{background:none;border:0;color:var(--mut);opacity:.55;font-size:12px;text-decoration:underline;margin-top:34px;padding:8px}#selfie .x{position:absolute;top:calc(env(safe-area-inset-top) + 16px);right:16px;width:44px;height:44px;padding:0}
.h-pics{display:flex;gap:10px;overflow-x:auto;margin-top:10px}.h-pics figure{margin:0;flex:0 0 130px;text-align:center;font-size:12px}.h-pics img{width:130px;height:160px;object-fit:cover;border-radius:20px}
.h-title{margin:26px 4px 12px;font-size:24px}.h-li{display:flex;justify-content:space-between;gap:10px;margin-top:8px}.h-li b{font-size:16px;white-space:nowrap}.h-grid div.h-w{min-height:96px}
.h-dots{display:flex;gap:5px}.h-dots i{width:12px;height:12px;border-radius:50%;background:#1f2d3326}.h-dots i.d{background:#228a74}`;
document.head.appendChild(css);
const base=render;
render=function(){applyPrefs();prune();base();
 const gear=head.querySelector('[data-gear]');if(gear)gear.remove();
 const nav=$('nav');
 nav.innerHTML=[['home','🏠',T('Beranda','Home')],['today','🏋️',T('Latihan','Workout')],['meal','🍽️',T('Makan','Meals')],['set','⚙️',T('Pengaturan','Settings')]].map(([k,i,t])=>`<button data-tab="${k}" class="${tab===k?'on':''}"><i aria-hidden="true">${i}</i>${t}</button>`).join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;changing=null;if(tab==='home')sel=today;render();scrollTo(0,0)});
 if(tab==='today'){main.querySelectorAll('.herocard').forEach(e=>e.remove());}
 if(tab==='set'){const c=prefCard();c.append(restCard());main.prepend(c)}
 const cin=main.querySelector('#cin');if(cin)cin.onclick=()=>selfie();
 if(tab!=='home')return;
 const h1=head.querySelector('h1');if(h1)h1.outerHTML=`<div class="h-now"><div class="h-hi">${hello()}, ${esc(NM[who])} 👋</div><div class="t" id="know">${clockText()}</div><div>${new Date().toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div>`;
 main.innerHTML=view();wireHome();extras();const sf=main.querySelector('#arsipsf');if(sf)sf.onclick=arsipkan;
 main.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>act(b.dataset.h))};
setInterval(()=>{const e=$('know');if(e)e.textContent=clockText()},5000);
tab='home';render();
})();
