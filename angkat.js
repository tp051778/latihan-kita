/* Total beban yang diangkat diibaratkan benda, plus gambar Story 9:16 untuk dibagikan.
   Gambar Story hanya berisi ringkasan latihan: tanpa lokasi, foto, mood, makan, atau catatan. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,loc=()=>lang==='en'?'en-GB':'id-ID';
const O='stroke="#3b2a26" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const r=(x,y,w,h,f,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${O}/>`;
const c=(x,y,a,f)=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${O}/>`;
const e=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${O}/>`;
const p=(d,f='none')=>`<path d="${d}" fill="${f}" ${O}/>`;
const dot=(x,y,a=4)=>`<circle cx="${x}" cy="${y}" r="${a}" fill="#3b2a26"/>`;
const legs=(xs,y,h,f)=>xs.map(x=>r(x,y,20,h,f,7)).join('');
/* [kg kira-kira, Indonesia, English, gambar] urut dari ringan */
const BENDA=[
[4,'kucing','cat',p('M140 130q42 2 30-44')+e(102,116,44,30,'#f2b266')+p('M54 58L52 22L78 44ZM106 44L132 22L130 58Z','#f2b266')+c(92,70,38,'#f2b266')+dot(78,66)+dot(106,66)+p('M84 84q8 7 16 0')+p('M56 76H34M58 86l-20 6M128 76h22M126 86l20 6')],
[19,'galon air','water gallons',r(84,8,32,22,'#3d7ea6',5)+p('M72 30h56q20 8 20 30v72q0 16-16 16H68q-16 0-16-16V60q0-22 20-30Z','#a9d8f2')+p('M52 82h96M52 108h96')],
[100,'panda','pandas',c(62,42,18,'#33302f')+c(138,42,18,'#33302f')+e(100,122,48,30,'#fff')+e(62,138,20,14,'#33302f')+e(138,138,20,14,'#33302f')+c(100,70,46,'#fff')+e(80,68,12,15,'#33302f')+e(120,68,12,15,'#33302f')+'<circle cx="82" cy="65" r="4" fill="#fff"/><circle cx="118" cy="65" r="4" fill="#fff"/>'+dot(100,86,6)+p('M90 96q10 8 20 0')],
[600,'sapi','cows',legs([52,80,112,140],108,38,'#fff')+r(42,62,128,62,'#fff',30)+e(96,84,18,14,'#3b2a26')+e(146,96,12,10,'#3b2a26')+p('M26 40q-14-6-12-20M62 40q14-6 12-20')+c(44,62,30,'#fff')+e(44,78,22,15,'#f8c4c4')+dot(34,54)+dot(56,54)+dot(37,78,3)+dot(51,78,3)],
[1000,'mobil','cars',p('M52 82l22-36h56l26 36Z','#a9d8f2')+p('M100 46v36')+r(18,80,164,42,'#e4573d',18)+c(58,122,22,'#4a4f55')+c(142,122,22,'#4a4f55')+c(58,122,8,'#dfe3ea')+c(142,122,8,'#dfe3ea')],
[2000,'badak','rhinos',legs([62,90,124,152],106,40,'#9aa5b1')+r(54,58,128,66,'#9aa5b1',30)+p('M24 66L20 26l24 32Z','#f3ddc2')+p('M46 56l4-18 10 18Z','#f3ddc2')+r(16,56,68,54,'#9aa5b1',26)+p('M66 58l8-24 14 26Z','#9aa5b1')+dot(52,76)],
[5000,'gajah','elephants',legs([74,100,132,156],104,42,'#aab4c0')+r(64,44,122,80,'#aab4c0',38)+p('M36 86q-2 34-14 44-8 10 8 14 24-2 28-54Z','#aab4c0')+c(58,68,36,'#aab4c0')+e(88,70,22,32,'#c3ccd6')+dot(46,62)+p('M42 96q-4 14-16 14')],
[8000,'truk','trucks',r(72,36,118,80,'#f8ecc4')+p('M72 58H36L14 88v28h58Z','#1f8a70')+p('M40 66h22v24H26Z','#a9d8f2')+c(44,122,18,'#4a4f55')+c(120,122,18,'#4a4f55')+c(162,122,18,'#4a4f55')+c(44,122,6,'#dfe3ea')+c(120,122,6,'#dfe3ea')+c(162,122,6,'#dfe3ea')],
[40000,'pesawat','airplanes',p('M150 70l22-48h18l-10 56Z','#e4573d')+r(16,66,170,40,'#fff',20)+p('M80 96l46 46h24l-24-46Z','#c3ccd6')+[62,86,110,134].map(x=>c(x,82,7,'#a9d8f2')).join('')+p('M24 80q8-10 20-10')],
[100000,'paus biru','blue whales',p('M148 92q18-4 22-30 8 14 22 10-6 24-26 22-6 30-18 6Z','#3d7ea6')+p('M14 98q4-52 74-50 60 2 76 46-24 44-86 40Q20 130 14 98Z','#3d7ea6')+p('M18 108q58 18 120-2-30 30-64 28-44-4-56-26Z','#d8e8f6')+dot(48,86,5)+p('M60 46q-4-20-20-24M62 46q6-20 24-22')]];
const gambar=(b,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" ${extra}>${b[3]}</svg>`;
const angka=n=>(Math.floor(n*10)/10).toLocaleString(loc());
function banding(kg){let i=-1;BENDA.forEach((b,j)=>{if(kg>=b[0])i=j});const next=BENDA[i+1];
 return{b:BENDA[i],teks:i<0?'':angka(kg/BENDA[i][0])+' '+T(BENDA[i][1],BENDA[i][2]),
  lagi:next?T('Tinggal ','')+Math.ceil(next[0]-kg).toLocaleString(loc())+T(' kg lagi setara 1 ',' kg to go for 1 ')+T(next[1],next[2].replace(/s$/,'')):''}}
/* jarak lari/jalan: angka km yang diisi dari layar treadmill; kalau kosong, dikira dari menit x 3 km/jam */
const menit=l=>(((l||{}).ex||{}).walk||[]).filter(x=>x&&x.ok).reduce((t,x)=>t+(+x.reps||0),0);
const kmHari=l=>+(l||{}).km>0?+l.km:menit(l)/60*3;
const totalKm=(w,s)=>Object.values(logs).filter(l=>l&&l.who===w&&l.date>='2000'&&l.date<=s).reduce((t,l)=>t+kmHari(l),0);
/* jarak jalan darat dari Jakarta, dibulatkan */
const RUTE=[[25,'Tangerang'],[60,'Bogor'],[150,'Bandung'],[220,'Cirebon'],[440,'Semarang'],[780,'Surabaya']];
const satu=n=>(Math.round(n*10)/10).toLocaleString(loc());
function jarak(km){let i=-1;RUTE.forEach((r,j)=>{if(km>=r[0])i=j});const next=RUTE[i+1],r=RUTE[i];
 const teks=r?T('sejauh Jakarta–','as far as Jakarta–')+r[1]+(km>=r[0]*2&&!next?' ×'+Math.floor(km/r[0]):''):'';
 return{total:satu(km)+' km',teks,lagi:next?satu(next[0]-km)+T(' km lagi sampai sejauh Jakarta–',' km to go for Jakarta–')+next[1]+' (±'+next[0]+' km)':''}}
function data(s,w=who){const l=logs[key(s,w)]||{},ex=Object.entries(l.ex||{}).map(([id,a])=>{const ok=a.filter(x=>x&&x.ok);return id!=='walk'&&E[id]&&ok.length?{n:E[id].n,set:ok.length,kg:Math.max(...ok.map(x=>+x.kg||0))}:null}).filter(Boolean);
 return{s,w,ex,km:kmHari(l),semua:totalKm(w,s),kg:Math.round(vol(l)),set:ex.reduce((t,x)=>t+x.set,0),min:mins(l.clock)}}

/* ---- gambar Story 1080x1920 ---- */
const muat=svg=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
async function story(d){const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d'),B=d.kg?banding(d.kg):{};
 const f=(px,wt=600)=>g.font=`${wt} ${px}px Sora, system-ui, sans-serif`,t=(s,x,y,col='#f2fbf6',max=1080-2*80)=>{g.fillStyle=col;g.fillText(s,x,y,max)};
 const box=(x,y,w,h,col,rad=36)=>{g.fillStyle=col;g.beginPath();g.moveTo(x+rad,y);g.arcTo(x+w,y,x+w,y+h,rad);g.arcTo(x+w,y+h,x,y+h,rad);g.arcTo(x,y+h,x,y,rad);g.arcTo(x,y,x+w,y,rad);g.fill()};
 const bg=g.createLinearGradient(0,0,0,1920);bg.addColorStop(0,'#14463a');bg.addColorStop(1,'#0b231d');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 f(40,800);t('KaRa Fit',80,190,'#ffc2a8');
 const p_=planFor(d.s,d.w),judul=(logs[key(d.s,d.w)]||{}).clock?.pt?T('Sesi PT','PT session'):p_?(lang==='en'?tr1(p_[0]):p_[0]):T('Latihan','Workout');
 f(84,800);t(judul,80,296);f(36,400);t(NM[d.w]+' · '+dt(d.s).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}),80,356,'#bcd6ca');
 const stat=[[d.min?d.min+T(' mnt',' min'):'–',T('Durasi','Time')],[d.kg.toLocaleString(loc())+' kg','Volume'],[d.set,'Set']];
 stat.forEach(([v,n],i)=>{const x=80+[0,270,700][i],max=[240,400,220][i];f(32,400);t(n,x,446,'#bcd6ca',max);f(60,800);t(String(v),x,520,'#f2fbf6',max)});
 box(60,570,960,570,'#fdf1e7',48);
 if(B.b){const im=await muat(gambar(B.b,'width="600" height="480"'));g.textAlign='center';f(36,600);t(T('Total yang diangkat setara','Total lifted equals'),540,640,'#5d7068',880);g.drawImage(im,260,660,560,448-58);f(76,800);t(B.teks+'!',540,1108,'#14463a',880);g.textAlign='left'}
 else{const im=await muat(window.kara.mascot(d.w,[],300).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));g.drawImage(im,390,600,300,402);g.textAlign='center';f(56,800);t(d.set?d.set+T(' set selesai!',' sets done!'):satu(d.km)+' km!',540,1085,'#14463a',880);g.textAlign='left'}
 const list=d.ex.slice(0,d.semua?5:6);list.forEach((x,i)=>{const y=1190+i*82;box(60,y,960,70,'#ffffff14',22);f(34,600);t(x.set+' × '+x.n,90,y+47,'#f2fbf6',680);g.textAlign='right';f(34,800);t(x.kg?x.kg+' kg':T('tanpa beban','bodyweight'),990,y+47,'#ffc2a8',210);g.textAlign='left'});
 if(d.ex.length>list.length){f(30,400);t('+'+(d.ex.length-list.length)+T(' gerakan lagi',' more exercises'),90,1630,'#bcd6ca')}
 if(d.semua){const J=jarak(d.semua);box(60,1655,960,130,'#e4573d',30);f(38,800);t('🏃 '+T('Total jalan/lari ','Total walk/run ')+J.total,90,1710,'#fff',900);f(30,600);t(J.teks?J.teks+'!':J.lagi,90,1755,'#fff',900)}
 return cv}
const berkas=async d=>{const cv=await story(d);return new Promise((ok,no)=>cv.toBlob(b=>b?ok(new File([b],'karafit-'+d.s+'.png',{type:'image/png'})):no(new Error('blob')),'image/png'))};
function unduh(file){const a=document.createElement('a'),u=URL.createObjectURL(file);a.href=u;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000)}

/* ---- layar perayaan ---- */
function buka(s){const d=data(s);if(!(d.set||d.km)||document.getElementById('angkat'))return;const B=d.kg?banding(d.kg):{};
 const o=document.createElement('div');o.id='angkat';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Ringkasan angkatan','Lifting summary'));
 o.innerHTML=`<div><button class="x" aria-label="${T('Tutup','Close')}">✕</button><h2>${T('Mantap, ','Nice, ')}${esc(NM[d.w])}! 💪</h2>${B.b?`<p>${T('Kamu mengangkat total','You lifted a total of')} <b>${d.kg.toLocaleString(loc())} kg</b></p>${gambar(B.b,'class="pic" aria-hidden="true"')}<p class="big">${T('Setara ','That is ')}${esc(B.teks)}!</p><small>${esc(B.lagi)}${B.lagi?' · ':''}${T('berat benda kira-kira','object weights are approximate')}</small>`:`<p class="big">${d.set?d.set+' '+T('set selesai','sets done'):satu(d.km)+' km'}</p>${d.kg?`<small>${d.kg.toLocaleString(loc())} kg</small>`:''}`}${d.semua?(J=>`<div class="lari"><b>🏃 ${d.km?T('Hari ini ','Today ')+satu(d.km)+' km · ':''}total ${J.total}</b>${J.teks?`<p>${J.teks}!</p>`:''}<small>${J.lagi}</small></div>`)(jarak(d.semua)):''}
 <button class="go" disabled>${T('Menyiapkan gambar…','Preparing image…')}</button><small class="st" role="status"></small></div>`;
 document.body.append(o);const tutup=()=>o.remove(),go=o.querySelector('.go');o.onclick=ev=>{if(ev.target===o)tutup()};o.querySelector('.x').onclick=tutup;o.querySelector('.x').focus();
 /* gambar disiapkan dulu: menu bagikan di HP harus dibuka langsung dari ketukan */
 berkas(d).then(file=>{go.disabled=false;go.textContent=T('📤 Bagikan ke Story','📤 Share to Story');go.onclick=()=>{const simpan=()=>{unduh(file);o.querySelector('.st').textContent=T('Gambar diunduh. Unggah ke Story dari galeri.','Image downloaded. Post it to your Story from your gallery.')};
   if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(x=>{if(x.name!=='AbortError')simpan()});else simpan()}}).catch(()=>{go.textContent=T('Gambar gagal dibuat','Could not create the image')})}
window.rayakan=buka;

/* ---- kartu kecil di Latihan dan Beranda ---- */
function kartu(){const lama=document.getElementById('kangkat');const s=tab==='today'?sel:tab==='home'?today:null,d=s&&data(s);
 if(!d||!(d.set||d.km)||document.body.classList.contains('lihat')||(typeof boleh==='function'&&dimuat&&!boleh())){if(lama)lama.remove();return}
 const B=d.kg?banding(d.kg):{},k=document.createElement('button');k.id='kangkat';k.className=tab==='home'?'h-w':'c';
 k.innerHTML=(B.b?gambar(B.b,'aria-hidden="true"'):'<span aria-hidden="true">📤</span>')+`<span><b>${B.b?d.kg.toLocaleString(loc())+' kg = '+esc(B.teks):d.set?d.set+T(' set selesai',' sets done'):satu(d.km)+' km'}</b>${d.semua?`<small>🏃 total ${jarak(d.semua).total}${jarak(d.semua).teks?' = '+jarak(d.semua).teks:''}</small>`:''}<small>${T('Lihat dan bagikan ke Story','View and share to Story')} ›</small></span>`;
 k.onclick=()=>buka(s);if(lama){lama.replaceWith(k);return}
 const di=tab==='today'?main.querySelector('#picker'):main.querySelector('.h-check');if(!di)main.append(k);else if(tab==='today')di.before(k);else di.after(k)}
function kolomKm(){if(tab!=='today')return;const row=main.querySelector('.set[data-ex="walk"]');if(!row)return;const kosong=row.querySelector('span.mut:not(.pv)');if(!kosong)return;
 const i=document.createElement('input');i.id='walk-km';i.inputMode='decimal';i.placeholder='km';i.maxLength=5;i.setAttribute('aria-label',T('Jarak dalam km','Distance in km'));i.value=(logs[key()]||{}).km||'';i.disabled=!ready||sel>today;
 i.oninput=()=>{const[k,l]=dayDoc(sel),v=parseFloat(i.value.replace(',','.'));if(v>0&&v<=100)l.km=Math.round(v*100)/100;else delete l.km;save(k);kartu()};
 kosong.replaceWith(i);const kepala=row.parentNode.querySelector('.shead');if(kepala&&kepala.children[2])kepala.children[2].textContent='Km'}
main.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('[data-ok]'))setTimeout(kartu,0)});
const selesai=finish;
finish=function(){const w=who;selesai();if(((logs[key(today,w)]||{}).clock||{}).out)buka(today)};

const css=document.createElement('style');
css.textContent=`#angkat{position:fixed;inset:0;z-index:95;background:#000a;display:flex;align-items:center;justify-content:center;padding:14px}#angkat>div{position:relative;background:var(--card);color:var(--fg);width:100%;max-width:420px;max-height:92vh;overflow:auto;border-radius:30px;padding:24px 18px 18px;text-align:center}#angkat h2{margin:0 36px;font-size:24px}#angkat p{margin:10px 0 0}#angkat .pic{display:block;width:100%;max-width:240px;margin:12px auto 0;background:#fdf1e7;border-radius:24px;padding:8px}#angkat .big{font-size:26px;font-weight:800}#angkat small{display:block;color:var(--mut)}#angkat .go{background:var(--acc);color:#fff;font-weight:700;margin-top:16px}#angkat .go:disabled{opacity:.6}#angkat .x{position:absolute;top:12px;right:12px;width:44px;height:44px;padding:0}
button#kangkat{display:flex;align-items:center;gap:12px;width:100%;text-align:left;color:var(--fg);border:0}#kangkat svg{width:72px;flex:none;background:#fdf1e7;border-radius:14px}#kangkat>span:first-child{font-size:30px}#kangkat b,#kangkat small{display:block}#kangkat b{font-size:17px}#kangkat small{color:var(--mut)}button.c#kangkat{background:var(--card)}button.h-w#kangkat{display:flex}`;
document.head.appendChild(css);
const base=render;
render=function(){base();kolomKm();kartu()};
render();
})();
