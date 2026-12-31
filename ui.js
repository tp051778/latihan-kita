/* Tampilan v7: menu bawah, catat latihan, Progres, detail gerakan, kalender di Beranda. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,loc=()=>lang==='en'?'en-GB':'id-ID';
const fmt=v=>Math.round(v).toLocaleString(loc());
const $m=q=>main.querySelector(q),el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const mine=w=>Object.values(logs).filter(l=>l&&l.who===w&&l.date>='2000'&&l.date<=today);
const okSets=(l,id)=>(((l||{}).ex||{})[id]||[]).filter(x=>x&&x.ok);
const trained=l=>!!(l&&((l.clock&&l.clock.in)||doneSets(l)));
const nameOf=id=>E[id]?E[id].n:id;
const rm=s=>(+s.kg||0)*(1+(+s.reps||0)/30);
let exId=null,exTab='sum',exMet='rm',back='prog',who2=null,range=4,met='vol',month=today.slice(0,7);
const go=t=>{tab=t;render();scrollTo(0,0)};
const keepY=()=>{const y=scrollY;render();scrollTo(0,y)};
const openEx=id=>{if(!E[id])return;back=tab;exId=id;exTab='sum';who2=back==='prog'?who2:who;go('ex')};

/* ---- catat latihan ---- */
const prev=(id,i)=>{const l=mine(who).filter(l=>l.date<sel&&okSets(l,id).length).sort((a,b)=>b.date.localeCompare(a.date))[0];return l?l.ex[id][i]:null};
const elapsed=c=>!c||!c.in?'–':c.out?mins(c)+T(' mnt',' min'):Math.max(0,Math.floor((Date.now()-c.in)/6e4))+T(' mnt',' min');
function stats(){const b=$m('#wbar');if(!b)return;const l=logs[key()]||{},rows=main.querySelectorAll('.set').length;
 b.querySelector('[data-s="t"]').textContent=elapsed(l.clock);b.querySelector('[data-s="v"]').textContent=fmt(vol(l))+' kg';b.querySelector('[data-s="n"]').textContent=doneSets(l)+'/'+rows}
function workout(){const rows=[...main.querySelectorAll('.set')];if(!rows.length||sel>today)return;
 const l=logs[key()]||{},c=l.clock,live_=sel===today&&!(c&&c.in),done=l.done||(c&&c.out);
 const bar=el(`<div id="wbar"><div><small>${T('Durasi','Time')}</small><b data-s="t"></b></div><div><small>Volume</small><b data-s="v"></b></div><div><small>Set</small><b data-s="n"></b></div><button id="wend">${live_?'Check in':done?T('Ringkasan','Summary'):T('Selesai','Finish')}</button></div>`);
 main.prepend(bar);
 bar.querySelector('#wend').onclick=()=>{if(!ready)return;if(live_){const b=$m('#cin');if(b)b.click();else go('home');return}sheet()};
 const seen=new Set();
 rows.forEach(r=>{const id=r.dataset.ex,i=+r.dataset.i,p=prev(id,i),bar_=!!r.querySelector('[data-f="kg"]');
  const txt=p&&p.ok?(bar_&&p.kg?p.kg+'×':'')+(p.reps||''):'–';
  r.children[0].after(el(`<span class="pv">${esc(txt)}</span>`));
  if(!seen.has(id)){seen.add(id);r.before(el(`<div class="set sh"><span>Set</span><span>${T('Lalu','Last')}</span><span>Kg</span><span>Rep</span><span>✓</span></div>`));
   const h=r.closest('.c').querySelector('.ex h3');if(h&&E[id]){h.innerHTML=`<button class="exl">${esc(nameOf(id))} ›</button>`;h.firstChild.onclick=()=>openEx(id)}}
  const ok=r.querySelector('[data-ok]'),mark=()=>r.classList.toggle('ok',ok.classList.contains('on'));
  mark();ok.addEventListener('click',()=>{mark();stats()});r.querySelectorAll('input').forEach(x=>x.addEventListener('input',stats))});
 /* .sh bukan baris set sungguhan */
 main.querySelectorAll('.set.sh').forEach(h=>h.className='shead');
 stats()}
function sheet(){const l=logs[key()]||{},c=l.clock,open=c&&c.in&&!c.out&&sel===today,note=(l.note||{}).session||'';
 const o=el(`<div id="sheet" role="dialog" aria-modal="true"><div><b class="h">${T('Selesaikan sesi?','Finish the session?')}</b>
 <div class="tiles"><div><small>${T('Set selesai','Sets done')}</small><b>${doneSets(l)}</b></div><div><small>Volume</small><b>${fmt(vol(l))} kg</b></div><div><small>${T('Durasi','Time')}</small><b>${elapsed(c)}</b></div></div>
 <label>${T('Catatan (opsional)','Note (optional)')}<textarea maxlength="200" rows="3">${esc(note)}</textarea></label>
 <button class="go" data-a="save">${open?T('Check out & simpan','Check out & save'):T('Simpan','Save')}</button><button data-a="x" class="ghost">${T('Lanjut latihan','Keep training')}</button></div></div>`);
 document.body.append(o);o.onclick=e=>{if(e.target===o)o.remove()};o.querySelector('[data-a="x"]').onclick=()=>o.remove();
 o.querySelector('[data-a="save"]').onclick=()=>{const[k,d]=dayDoc(sel),v=o.querySelector('textarea').value.replace(/[<>]/g,'').trim().slice(0,200);
  if(v)(d.note=d.note||{}).session=v;else if(d.note)delete d.note.session;o.remove();
  if(open){save(k);finish()}else{d.done=true;save(k);keepY();window.rayakan&&rayakan(sel)}}}
setInterval(()=>{if(tab==='today')stats()},30000);

/* ---- grafik ---- */
/* batang; yang dipilih lebih pekat, bisa diketuk untuk lihat angkanya */
function bars(v,lab,cur){const max=Math.max(1,...v),n=v.length,w=292/n,every=Math.ceil(n/6),pendek=x=>x>=10000?Math.round(x/1000)+'rb':x>=1000?(Math.round(x/100)/10).toLocaleString(loc())+'rb':fmt(x);
 return `<svg viewBox="0 0 320 146" width="100%" role="group" aria-label="${T('Grafik batang','Bar chart')}">`+[1,.5,0].map(f=>`<line x1="0" x2="292" y1="${120-f*104}" y2="${120-f*104}" stroke="var(--soft)"/><text x="320" y="${123-f*104}" text-anchor="end" font-size="9" fill="var(--mut)">${pendek(Math.max(...v,0)*f)}</text>`).join('')+v.map((x,i)=>`<g data-bar="${i}"><rect x="${(i*w).toFixed(1)}" y="0" width="${w.toFixed(1)}" height="124" fill="transparent"/><rect x="${(i*w+w*.18).toFixed(1)}" y="${(120-x/max*104).toFixed(1)}" width="${(w*.64).toFixed(1)}" height="${(x/max*104).toFixed(1)}" rx="${Math.min(4,w*.2).toFixed(1)}" fill="var(--acc)" opacity="${i===cur?1:.45}"/></g>`+((n-1-i)%every?'':`<text x="${(i*w+w/2).toFixed(1)}" y="138" text-anchor="middle" font-size="9" fill="var(--mut)">${lab[i]}</text>`)).join('')+'</svg>'}
const chips=(at,list,cur)=>`<div class="chips">${list.map(([v,t])=>`<button data-${at}="${v}" class="${String(cur)===String(v)?'on':''}" aria-pressed="${String(cur)===String(v)}">${t}</button>`).join('')}</div>`;
const day=s=>dt(s).toLocaleDateString(loc(),{day:'numeric',month:'short'});
const num=v=>(Math.round(v*10)/10).toLocaleString(loc());

/* ---- peta otot ---- */
const MUS={chest:['Dada','Chest'],sho:['Bahu','Shoulders'],bi:['Bisep','Biceps'],tri:['Trisep','Triceps'],abs:['Perut','Abs'],back:['Punggung','Back'],low:['Pinggang','Lower back'],glute:['Bokong','Glutes'],quad:['Paha depan','Quads'],ham:['Paha belakang','Hamstrings'],add:['Paha dalam','Adductors'],calf:['Betis','Calves']};
function body(n){const max=Math.max(1,...Object.values(n));
 const z=(m,x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${n[m]?'var(--acc)':'var(--body)'}" opacity="${n[m]?(.35+.65*n[m]/max).toFixed(2):.7}"/>`;
 const two=(m,dx,y,rx,ry,c)=>z(m,c-dx,y,rx,ry)+z(m,c+dx,y,rx,ry);
 const base=c=>`<g fill="var(--soft)"><circle cx="${c}" cy="20" r="15"/><rect x="${c-28}" y="38" width="56" height="84" rx="22"/><rect x="${c-46}" y="42" width="17" height="92" rx="8"/><rect x="${c+29}" y="42" width="17" height="92" rx="8"/><rect x="${c-27}" y="112" width="25" height="116" rx="12"/><rect x="${c+2}" y="112" width="25" height="116" rx="12"/></g>`;
 const f=70,b=200;
 return `<svg viewBox="0 0 270 250" width="100%" role="img" aria-label="${T('Peta otot depan dan belakang','Front and back muscle map')}">`+base(f)+two('sho',30,50,11,9,f)+two('chest',12,61,13,11,f)+two('bi',37,73,7,15,f)+[0,1,2].map(i=>two('abs',6,82+i*11,5,4.5,f)).join('')+two('quad',15,148,11,30,f)+two('add',5,135,4,16,f)+two('calf',14,203,8,18,f)
 +base(b)+two('sho',30,50,11,9,b)+two('back',12,68,13,20,b)+two('tri',37,73,7,15,b)+two('low',7,100,6,11,b)+two('glute',12,122,13,13,b)+two('ham',14,160,10,24,b)+two('calf',14,203,9,20,b)+'</svg>'}

/* ---- Progres ---- */
let pick_=null,semua=false;
/* beban terberat tiap sesi per gerakan, dan sesi mana yang memecahkan rekor */
function catatan(w){const best={},out=[];mine(w).sort((a,b)=>a.date.localeCompare(b.date)).forEach(l=>Object.keys(l.ex||{}).forEach(id=>{if(id==='walk'||!E[id])return;const s=okSets(l,id);if(!s.length)return;
  const top=Math.max(...s.map(x=>+x.kg||0)),pr=top>0&&best[id]>0&&top>best[id];best[id]=Math.max(best[id]||0,top);out.push({d:l.date,id,s,top,pr})}));return out}
/* 4 minggu dan 3 bulan per minggu; 1 tahun per bulan */
function potong(){const m0=add(today,-((dt(today).getDay()+6)%7));
 if(range<52)return Array.from({length:range},(_,i)=>{const s=add(m0,-7*(range-1-i));return{s,e:add(s,6),t:day(s)+' – '+day(add(s,6)),lab:day(s)}});
 const[y,m]=today.split('-').map(Number);return Array.from({length:12},(_,i)=>{const a=new Date(y,m-12+i,1),s=iso(a),e=iso(new Date(a.getFullYear(),a.getMonth()+1,0));return{s,e,t:a.toLocaleDateString(loc(),{month:'long',year:'numeric'}),lab:a.toLocaleDateString(loc(),{month:'short'})}})}
const hours=m=>m<60?m+T(' mnt',' min'):Math.floor(m/60)+T(' j ',' h ')+m%60+T(' mnt',' min');
const satuan=v=>met==='min'?hours(v):met==='vol'?fmt(v)+' kg':fmt(v)+(met==='set'?' set':T(' sesi',' sessions'));
function progress(){if(who2===null)who2=who;const w=who2,all=mine(w),ps=potong(),dari=ps[0].s,a=all.filter(l=>l.date>=dari);
 const per=ps.map(p=>{const x=a.filter(l=>l.date>=p.s&&l.date<=p.e);return{...p,min:x.reduce((t,l)=>t+mins(l.clock),0),vol:x.reduce((t,l)=>t+vol(l),0),set:x.reduce((t,l)=>t+doneSets(l),0),ses:x.filter(trained).length}});
 if(pick_===null||pick_>=per.length)pick_=per.length-1;const P=per[pick_];
 const jum=k=>per.reduce((t,x)=>t+x[k],0),sesi=jum('ses'),set=jum('set');
 const cat=catatan(w),kini=cat.filter(c=>c.d>=dari),max={};cat.forEach(c=>c.s.forEach(s=>{if(+s.kg>0&&+s.reps>0)max[c.id]=Math.max(max[c.id]||0,rm(s))}));
 /* rata-rata menit per set hanya dari sesi yang jamnya lengkap */
 const jam=a.filter(l=>mins(l.clock)&&doneSets(l)),detik=jam.length?Math.round(jam.reduce((t,l)=>t+mins(l.clock),0)*60/jam.reduce((t,l)=>t+doneSets(l),0)):0;
 const persen=kini.flatMap(c=>c.s.filter(s=>+s.kg>0&&+s.reps>0&&max[c.id]).map(s=>+s.kg/max[c.id]));
 const ang={};kini.forEach(c=>{const o=ang[c.id]||(ang[c.id]={id:c.id,set:0,kg:0,n:0,top:0,pr:0,rep:0});o.set+=c.s.length;o.pr+=c.pr?1:0;o.top=Math.max(o.top,c.top);c.s.forEach(s=>{if(+s.kg>0){o.kg+=+s.kg;o.n++}o.rep=Math.max(o.rep,+s.reps||0)})});
 const lifts=Object.values(ang).sort((x,y)=>y.set-x.set);
 const awal=a.length?a.reduce((m,l)=>l.date<m?l.date:m,today):today,minggu=Math.max(1,Math.ceil((Math.round((dt(today)-dt(awal))/864e5)+1)/7));
 const otot={};kini.forEach(c=>E[c.id].m.forEach(m=>otot[m]=(otot[m]||0)+c.s.length));
 const urut=Object.entries(otot).map(([m,k])=>[m,k/minggu]).sort((x,y)=>y[1]-x[1]),skala=Math.max(20,...urut.map(x=>x[1]));
 const inM=m=>all.filter(l=>l.date.startsWith(m)&&trained(l)),[y,mo]=month.split('-').map(Number),pm=iso(new Date(y,mo-2,1)).slice(0,7),cur=inM(month),diff=cur.length-inM(pm).length;
 const angka=(v,t)=>`<div><b>${v}</b><small>${t}</small></div>`,nama=range===4?T('4 minggu','4 weeks'):range===13?T('3 bulan','3 months'):T('1 tahun','1 year');
 head.innerHTML='';
 main.innerHTML=`<div class="ptitle"><h1>${T('Progres','Progress')}</h1>${chips('pw',[[0,esc(NM[0])],[1,esc(NM[1])]],w)}</div>
 <div class="c">${chips('rg',[[4,T('4 minggu','4 weeks')],[13,T('3 bulan','3 months')],[52,T('1 tahun','1 year')]],range)}
 <div class="big raksasa">${met==='min'?hours(jum(met)):fmt(jum(met))}</div><b>${{vol:T('kg terangkat','kg lifted'),min:T('waktu latihan','training time'),set:'set',ses:T('sesi latihan','workouts')}[met]}</b><br><small>${sesi} ${T('latihan dalam','workouts in')} ${nama}</small>
 ${bars(per.map(x=>x[met]),per.map(x=>x.lab),pick_)}<p class="pilih" role="status">${P.t}: <b>${satuan(P[met])}</b></p>${chips('mt',[['vol','Volume'],['min',T('Durasi','Time')],['set','Set'],['ses',T('Sesi','Sessions')]],met)}
 <div class="angka">${angka(hours(jum('min')),T('waktu latihan','of training'))}${angka(fmt(set),'set')}${angka(detik?Math.floor(detik/60)+':'+String(detik%60).padStart(2,'0'):'–',T('menit per set, termasuk istirahat','per set, rest included'))}${angka(persen.length?Math.round(persen.reduce((t,v)=>t+v,0)/persen.length*100)+'%':'–',T('rata-rata beban dari perkiraan maksimalmu','of your estimated max, on average'))}${angka(kini.filter(c=>c.pr).length,T('rekor beban','records'))}</div></div>
 <div class="c"><div class="mnav"><b>${T('Angkatan','Lifts')}</b>${lifts.length>5?`<button data-all="1">${semua?T('Ringkas','Less'):T('Semua ','All ')+lifts.length}</button>`:''}</div>${lifts.length?(semua?lifts:lifts.slice(0,5)).map(o=>`<button class="li2" data-ex2="${esc(o.id)}"><span class="mini" aria-hidden="true">${frame(o.id,0)}</span><span><b>${esc(nameOf(o.id))}</b><small>${o.n?num(o.kg/o.n)+' kg '+T('rata-rata','average')+', ':''}${o.set} set</small>${o.pr?`<small class="rek">${o.pr} ${T('rekor','record')}</small>`:''}</span><em><b>${o.top?num(o.top)+' kg':o.rep+(E[o.id].n.includes('(detik')?T(' dtk',' sec'):' rep')}</b><small>${T('set terberat','top set')}</small></em></button>`).join(''):`<p class="mut">${T('Muncul setelah ada set dicentang.','Shows up once you tick sets.')}</p>`}</div>
 <div class="c"><b>${T('Set per minggu tiap otot','Sets a week by muscle')}</b><br><small>${T('Rata-rata. Garis tegak: 10 set, patokan umum.','Average. The tick marks 10 sets, a common target.')}</small>${body(otot)}${urut.length?urut.map(([m,v])=>`<div class="otot"><span>${T(...(MUS[m]||[m,m]))}</span><i><u style="width:${(v/skala*100).toFixed(0)}%"></u><s style="left:${(1000/skala).toFixed(0)}%"></s></i><b>${num(v)}</b></div>`).join(''):`<p class="mut">${T('Belum ada set dicentang di rentang ini.','No sets ticked in this range.')}</p>`}</div>
 <div id="rad"></div>
 <div class="c"><div class="mnav"><button data-mo="-1" aria-label="${T('Bulan sebelumnya','Previous month')}">‹</button><b>${T('Laporan','Report')} ${dt(month+'-01').toLocaleDateString(loc(),{month:'long',year:'numeric'})}</b><button data-mo="1" aria-label="${T('Bulan berikutnya','Next month')}">›</button></div>
 <div class="tiles two"><div><small>${T('Sesi','Sessions')}</small><b>${cur.length}</b><small>${diff>=0?'▲':'▼'} ${Math.abs(diff)} ${T('vs bulan lalu','vs last month')}</small></div><div><small>${T('Durasi','Time')}</small><b>${hours(cur.reduce((t,l)=>t+mins(l.clock),0))}</b></div><div><small>Volume</small><b>${fmt(cur.reduce((t,l)=>t+vol(l),0))} kg</b></div><div><small>Set</small><b>${cur.reduce((t,l)=>t+doneSets(l),0)}</b></div></div></div>
 <button class="h-w" id="allsum"><b>${T('Semua data & filter ›','All data & filters ›')}</b></button>`;
 const keep=sRange;sRange=30;$m('#rad').append(kara.radar(w));sRange=keep;
 const on=(a,f)=>main.querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=()=>{f(b.getAttribute('data-'+a));keepY()});
 on('pw',v=>{who2=+v;pick_=null});on('rg',v=>{range=+v;pick_=null});on('mt',v=>met=v);on('bar',v=>pick_=+v);on('all',()=>semua=!semua);on('mo',v=>month=iso(new Date(y,mo-1+ +v,1)).slice(0,7));
 main.querySelectorAll('[data-ex2]').forEach(b=>b.onclick=()=>openEx(b.dataset.ex2));
 $m('#allsum').onclick=()=>{sWho=w;go('sum')}}

/* ---- detail gerakan ---- */
function detail(){const id=exId,w=who2===null?who:who2,e=E[id];if(!e)return go('prog');
 const hist=mine(w).filter(l=>okSets(l,id).length).sort((a,b)=>a.date.localeCompare(b.date)),all=hist.flatMap(l=>okSets(l,id)),loaded=all.some(s=>+s.kg>0);
 const val={kg:l=>Math.max(...okSets(l,id).map(s=>loaded?+s.kg||0:+s.reps||0)),rm:l=>Math.round(Math.max(...okSets(l,id).map(rm))),vol:l=>okSets(l,id).reduce((t,s)=>t+(+s.kg||0)*(+s.reps||0),0)};
 const met_=loaded?exMet:'kg',best=Math.max(0,...all.map(s=>loaded?rm(s):+s.reps||0));let gave=false;
 const unit=loaded?'kg':'rep',last=hist.slice(-12),berat=all.reduce((a,s)=>!a||(loaded?+s.kg-+a.kg||+s.reps-+a.reps:+s.reps-+a.reps)>0?s:a,null);
 const rek=catatan(w).filter(c=>c.id===id&&c.pr).reverse().slice(0,5);
 head.innerHTML='';
 let h=`<div class="ptitle"><button id="bk" aria-label="${T('Kembali','Back')}">‹</button><h2>${esc(e.n)}</h2></div>${chips('xt',[['sum',T('Ringkasan','Summary')],['his',T('Riwayat','History')],['how',T('Panduan','Guide')]],exTab)}`;
 if(exTab==='sum')h+=`<div class="c"><div class="fig" data-fig="${esc(id)}">${frame(id,0)}</div><small>${esc(e.m.map(m=>T(...(MUS[m]||[m,m]))).join(', '))} · ${esc(NM[w])}</small><div class="big raksasa">${hist.length?fmt(best):'–'}</div><small>${loaded?T('kg, perkiraan maksimal untuk 1 rep','kg, estimated one rep max'):T('rep terbanyak','most reps')}</small>${hist.length?bars(last.map(val[loaded?met_:'kg']),last.map(l=>day(l.date)),last.length-1):`<p class="mut">${T('Belum ada data. Centang set dulu.','No data yet. Tick a set first.')}</p>`}${loaded?chips('xm',[['rm',T('Perkiraan 1RM','Est. 1RM')],['kg',T('Beban terberat','Heaviest')],['vol',T('Volume sesi','Session volume')]],exMet):''}
 ${berat?`<div class="angka"><div><b>${loaded?num(+berat.kg)+' kg':fmt(+berat.reps)+' rep'}</b><small>${loaded?T('terberat, ','heaviest, for ')+esc(berat.reps)+' rep':T('terbanyak dalam satu set','best set')}</small></div><div><b>${all.length}</b><small>${T('set dalam ','sets in ')}${hist.length} ${T('sesi','sessions')}</small></div></div>`:''}</div>
 <div class="c"><b>${T('Rekor','Records')}</b>${rek.length?`<div class="tbl">${rek.map(c=>`<div><span>${day(c.d)}</span><b>${num(c.top)} kg 🏆</b></div>`).join('')}</div>`:`<p class="mut">${T('Rekor muncul saat bebanmu melewati angka sebelumnya.','A record appears when you lift more than before.')}</p>`}</div>`;
 else if(exTab==='his')h+=hist.length?[...hist].reverse().map(l=>`<div class="c"><b>${dt(l.date).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b>${(l.note||{})[id]?`<p class="mut">${esc(l.note[id])}</p>`:''}<div class="tbl">${okSets(l,id).map((s,i)=>{const top=!gave&&best>0&&(loaded?rm(s):+s.reps||0)===best;if(top)gave=true;return `<div><span>${i+1}</span><b>${+s.kg>0?esc(s.kg)+' kg × ':''}${esc(s.reps)} rep${top?' 🏆':''}</b></div>`}).join('')}</div></div>`).join(''):`<div class="c"><p class="mut">${T('Belum ada riwayat.','No history yet.')}</p></div>`;
 else h+=`<div class="c"><div class="fig" data-fig="${esc(id)}">${frame(id,0)}</div>${HOW[id]?`<p>${HOW[id][lang==='en'?1:0]}</p>`:`<p class="mut">${T('Gerakan buatan sendiri, belum ada panduan.','Custom exercise, no guide yet.')}</p>`}</div>`;
 main.innerHTML=h;live=[...main.querySelectorAll('[data-fig]')];
 $m('#bk').onclick=()=>go(back);
 main.querySelectorAll('[data-xt]').forEach(b=>b.onclick=()=>{exTab=b.dataset.xt;keepY()});
 main.querySelectorAll('[data-xm]').forEach(b=>b.onclick=()=>{exMet=b.dataset.xm;keepY()})}

/* ---- Beranda: kalender naik ke atas, minggu beruntun ---- */
function streak(w){let m=add(today,-((dt(today).getDay()+6)%7)),n=0;const has=s=>[0,1,2,3,4,5,6].some(i=>trained(logs[key(add(s,i),w)]));
 if(has(m))n++;for(let i=0;i<104;i++){m=add(m,-7);if(!has(m))break;n++}return n}
function home(){const cal=[...main.querySelectorAll('.c')].find(c=>c.querySelector('[data-cal]')),at=$m('.h-today');if(!cal||!at)return;
 const m=today.slice(0,7),n=mine(who).filter(l=>l.date.startsWith(m)&&trained(l)).length;
 cal.prepend(el(`<div class="strk"><span>🔥 <b>${streak(who)}</b> ${T('minggu beruntun','week streak')}</span><span>💪 <b>${n}</b> ${T('latihan bulan ini','this month')}</span></div>`));at.after(cal)}

/* ---- menu bawah ---- */
function nav(){const on={sum:'prog',ex:'prog',arena:'home',body:'prog'}[tab]||tab;
 $('nav').innerHTML=[['home','🏠',T('Beranda','Home')],['meal','🍽️',T('Makan','Food')],['today','▶',T('Latihan','Train')],['prog','📈',T('Progres','Progress')],['set','⚙️',T('Atur','Settings')]].map(([k,i,n])=>`<button data-tab="${k}" class="${on===k?'on':''}${k==='today'?' play':''}" aria-current="${on===k}"><i aria-hidden="true">${i}</i>${n}</button>`).join('');
 $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=b.dataset.tab;if(t==='today'||t==='home')sel=today;if(t==='prog')who2=who;go(t)})}

const css=document.createElement('style');
css.textContent=`header[hidden]{display:none}main{padding-bottom:190px}#timer{bottom:calc(108px + env(safe-area-inset-bottom))}body:has(>a[aria-label="KaraHomes"]) #timer{bottom:calc(140px + env(safe-area-inset-bottom))}
#nav{align-items:center}#nav button{min-width:0;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:2px}#nav button i{font-style:normal;font-size:19px}
#nav button.play{flex:none;width:68px;height:68px;margin-top:-30px;border-radius:50%;background:var(--acc);color:#fff;border:4px solid var(--bg);justify-content:center}#nav button.play i{font-size:22px}
#wbar{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:8px;background:var(--card);border-bottom:3px solid var(--acc);padding:calc(8px + env(safe-area-inset-top)) 12px 8px;margin:0 -16px}
#wbar div{flex:1;min-width:0}#wbar small{display:block;font-size:11px}#wbar b{font-size:17px;white-space:nowrap}#wend{background:var(--acc);color:#fff;padding:10px 14px;flex:none}
.set,.shead{display:grid;grid-template-columns:22px minmax(0,1fr) minmax(0,1.1fr) minmax(0,1fr) 46px;gap:5px;align-items:center;padding:3px;border-radius:12px}
.shead{margin-top:10px;font-size:11px;color:var(--mut);text-align:center}.pv{font-size:12px;color:var(--mut);text-align:center;white-space:nowrap;overflow:hidden}
.set.ok{background:#22a07a26}.set.ok [data-ok]{background:#1f8a70;color:#fff}
.exl{background:none;padding:0;border:0;font:inherit;color:inherit;text-align:left;border-radius:0}
#sheet{position:fixed;inset:0;z-index:80;background:#0008;display:flex;align-items:flex-end}#sheet>div{background:var(--card);color:var(--fg);width:100%;max-width:620px;margin:auto auto 0;border-radius:30px 30px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box}
#sheet .h{font-size:22px}#sheet .go{background:var(--acc);color:#fff;font-weight:700}#sheet textarea{display:block;width:100%;box-sizing:border-box;margin:6px 0 12px;border-radius:16px;padding:12px;font-size:16px;border:1px solid var(--body);background:var(--bg);color:var(--fg)}#sheet .ghost{width:100%;background:none;margin-top:6px;color:var(--fg)}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.tiles.two{grid-template-columns:1fr 1fr}.tiles>div{background:var(--soft);border-radius:18px;padding:12px;min-width:0}.tiles small{display:block}.tiles b{font-size:22px}
.ptitle{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:calc(16px + env(safe-area-inset-top))}.ptitle h1{margin:0;font-size:32px}.ptitle h2{margin:0;flex:1;font-size:20px}#bk{width:44px;height:44px;padding:0;font-size:24px}
.big{font-size:40px;font-weight:800;line-height:1.1;margin-top:6px}
.strip{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:10px 0}.strip span{display:flex;flex-direction:column;align-items:center;background:var(--soft);border-radius:14px;padding:6px 0}.strip span.on{background:var(--acc);color:#fff}.strip span.on small{color:#fff}
.tbl>div{display:flex;justify-content:space-between;padding:8px 2px;border-top:1px solid var(--soft)}
.li2{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;border-top:1px solid var(--soft);border-radius:0;padding:10px 0;text-align:left;color:var(--fg)}.li2 i{font-style:normal;width:40px;height:40px;border-radius:50%;background:var(--soft);display:flex;align-items:center;justify-content:center;font-weight:800;flex:none}.li2 span{flex:1;min-width:0}.li2 span b,.li2 span small{display:block;overflow-wrap:anywhere}.li2 em{font-style:normal}
.mnav{display:flex;align-items:center;justify-content:space-between;gap:8px}.strk{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}`;
css.textContent+=`.raksasa{font-size:58px;color:var(--acc);overflow-wrap:anywhere}.pilih{margin:2px 0 0;font-size:13px}svg [data-bar]{cursor:pointer}
.angka>div{display:flex;align-items:baseline;gap:10px;margin-top:10px}.angka b{font-size:28px;white-space:nowrap}.angka small{color:var(--mut)}
.li2 .mini{flex:none;width:56px;background:#fdf1e7;border-radius:12px}.li2 .mini svg{display:block;width:100%}.li2 em{text-align:right;flex:none}.li2 em b,.li2 em small{display:block}.li2 .rek{color:var(--acc);font-weight:700}
.otot{display:grid;grid-template-columns:104px 1fr 36px;gap:10px;align-items:center;margin-top:10px;font-size:14px}.otot i{position:relative;height:6px;border-radius:3px;background:var(--soft)}.otot u{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--acc)}.otot s{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--fg);opacity:.5}.otot b{text-align:right}`;
document.head.appendChild(css);
const base=render;
render=function(){base();document.querySelector('header').hidden=tab==='prog'||tab==='ex';if(tab==='today')workout();else if(tab==='prog')progress();else if(tab==='ex')detail();else if(tab==='home')home();nav()};
render();
})();
