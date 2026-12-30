/* Tutorial "Yang baru". Setiap rilis fitur: tambah satu entri di RELEASES (v naik 1), naikkan cache di sw.js. */
(()=>{
const RELEASES=[{v:1,steps:[
 {id:['Selamat datang di KaRa Fit','Ada tampilan baru: 4 menu di bawah, duel XP, dan halaman Summary. Ini panduan singkatnya. Bisa dilewati, dan bisa dibuka lagi dari ⚙️.'],
  en:['Welcome to KaRa Fit','A new look: 4 menus at the bottom, an XP duel and a Summary page. Here is a short guide. You can skip it and reopen it from ⚙️.']},
 {at:'[data-tab="set"]',id:['1. Simpan lokasi gym','Lakukan sekali saja saat sedang di gym: ketuk Pengaturan, lalu "Simpan lokasi saya sekarang", dan izinkan lokasi. Tanpa ini, check in belum bisa dipakai.'],
  en:['1. Save the gym location','Do this once while at the gym: tap Settings, then "Save my current location", and allow location. Check in needs it.']},
 {at:'.h-check',id:['2. Check in dan check out','Tekan Check in saat mulai, Check out saat selesai. Setelah check in kamu ditanya apakah hari ini sama PT. Kalau ya, ketik latihan dari PT, satu baris per gerakan (contoh: leg press 3x10 80kg), tekan Baca latihan, cek, lalu simpan. Hari tanpa clock in dihitung rest.'],
  en:['2. Check in and out','Tap Check in when you start and Check out when you finish. After checking in you are asked whether a PT is with you. If so, type what the PT did, one exercise per line (e.g. leg press 3x10 80kg), tap Read workout, check, then save. A day without clock in counts as rest.']},
 {at:'.h-today',id:['Saran jadwal pintar','App melihat riwayat latihanmu, lalu menyarankan sesi yang ototnya paling sudah pulih. Kalau kamu bolong atau habis PT, urutannya menyesuaikan sendiri. Jadwal asli tetap bisa dipakai lewat satu ketukan.'],
  en:['Smart schedule','The app looks at your history and suggests the session whose muscles have recovered most. After a missed day or a PT session it adjusts by itself. One tap brings back the original.']},
 {at:'.h-duel',id:['3. Level dan XP','Sesi minimal 20 menit dapat XP. Set yang dicentang, rekor beban, catatan makan, target protein, dan air menambah XP. Sesi berhadiah maksimal 5 per minggu, jadi istirahat tidak bikin rugi.'],
  en:['3. Level and XP','A session of at least 20 minutes earns XP. Checked sets, weight records, logged meals, protein and water add more. At most 5 sessions a week are rewarded, so resting costs nothing.']},
 {at:'.h-duel',id:['4. Arena','Duel mingguan Kenneth vs Audy, misi latihan bareng, dan koleksi badge. Skor duel mulai dari nol tiap Senin.'],
  en:['4. Arena','The weekly Kenneth vs Audy duel, the train-together quest and badges. The duel restarts every Monday.']},
 {at:'[data-tab="meal"]',id:['5. Makan','Catat makanan per waktu makan, lewat pencarian, isi manual, atau foto. Angka dari foto adalah perkiraan, jadi cek dulu sebelum disimpan.'],
  en:['5. Meals','Log food by meal time through search, manual entry or a photo. Photo numbers are estimates, so check them before saving.']},
 {at:'.h-more',id:['6. Ringkasan','Grafik kehadiran, beban, makan, dan hasil InBody. Scroll Beranda untuk 7 hari terakhir, atau ketuk ini lalu pakai filter untuk memilih data, rentang waktu, dan orangnya.'],
  en:['6. Ringkasan','Charts for attendance, lifting, meals and InBody results. Scroll Home for the last 7 days, or tap this and use the filters to pick the data, time range and person.']}
]},
{v:2,steps:[
 {at:'.h-today',id:['Kenalan sama maskot kalian 🐻🐰','Kenneth si beruang, Audy si kelinci. Bagian oranye menunjukkan otot yang dilatih. Di bawah halaman ini ada kartu latihan yang bisa dipilih.'],
  en:['Meet your mascots 🐻🐰','Kenneth is the bear, Audy is the bunny. Orange shows the muscles trained. Workout cards are at the bottom of this page.']},
 {at:'.h-more',id:['Ada yang baru di ringkasan','Segi enam otot, kalender bermaskot, dan kotak aktivitas setahun.'],
  en:['New in your summary','A muscle hexagon, a mascot calendar and a year activity grid.']}
]},
{v:3,steps:[
 {at:'.h-check',id:['Beranda baru','Halaman depan sekarang ringkasan: jam, tombol Check in besar, kondisimu, latihan hari ini, dan kotak ringkasan. Scroll ke bawah untuk grafik seminggu. Target dan menit treadmill bisa kalian ubah sendiri di Pengaturan.'],
  en:['New home page','The front page is now a summary: time, a big Check in button, how you feel, today’s workout and summary tiles. Scroll down for the weekly charts. Targets and treadmill minutes can be changed in Settings.']}
]}];
const LATEST=Math.max(...RELEASES.map(r=>r.v));
const get=()=>{try{return +localStorage.getItem('lktour')||0}catch(e){return LATEST}};
const done=()=>{try{localStorage.setItem('lktour',LATEST)}catch(e){}};
const css=document.createElement('style');
css.textContent='#tour{position:fixed;inset:0;z-index:100}#tour .hole{position:fixed;border-radius:14px;box-shadow:0 0 0 3px #ffd43b,0 0 0 9999px #000a;pointer-events:none}#tour.plain{background:#000a}#tour.plain .hole{display:none}#tour .box{position:fixed;left:12px;right:12px;max-width:520px;margin:0 auto;background:var(--card);color:var(--fg);border-radius:18px;padding:16px;box-shadow:0 14px 40px #0008;max-height:60vh;overflow:auto}#tour h3{margin:0 0 6px;font-size:18px}#tour p{margin:0 0 12px}#tour .row{display:flex;gap:8px;align-items:center}#tour .row small{flex:1}#tour .go{background:var(--acc);color:#fff}';
document.head.appendChild(css);
function show(steps){
 if(document.getElementById('tour'))return;
 tab='home';sel=today;render();scrollTo(0,0);
 const T=(a,b)=>lang==='en'?b:a,root=document.createElement('div');let i=0;
 root.id='tour';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
 root.innerHTML='<div class="hole"></div><div class="box"><h3></h3><p></p><div class="row"><small></small><button data-t="skip"></button><button data-t="back"></button><button data-t="next" class="go"></button></div></div>';
 document.body.appendChild(root);
 const q=s=>root.querySelector(s),btn=n=>q('[data-t="'+n+'"]');
 const close=()=>{done();root.remove();removeEventListener('resize',draw);scrollTo(0,0)};
 function draw(){const s=steps[i],el=s.at&&document.querySelector(s.at),box=q('.box'),hole=q('.hole'),text=s[lang==='en'?'en':'id'];
  q('h3').textContent=text[0];q('p').textContent=text[1];q('small').textContent=(i+1)+' / '+steps.length;
  btn('skip').textContent=T('Lewati','Skip');btn('back').textContent=T('Kembali','Back');btn('next').textContent=i===steps.length-1?T('Selesai','Done'):T('Lanjut','Next');
  btn('back').hidden=i===0;btn('skip').hidden=i===steps.length-1;
  root.className=el?'':'plain';box.style.top=box.style.bottom='';
  if(!el){box.style.top='22vh';return}
  el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect(),h=Math.min(r.height,innerHeight*.45);
  hole.style.cssText='top:'+(r.top-4)+'px;left:'+(r.left-4)+'px;width:'+(r.width+8)+'px;height:'+(h+8)+'px';
  if(r.top+h/2<innerHeight/2)box.style.bottom='20px';else box.style.top='20px'}
 btn('skip').onclick=close;btn('back').onclick=()=>{i--;draw()};btn('next').onclick=()=>{if(i===steps.length-1)close();else{i++;draw()}};
 addEventListener('resize',draw);draw();btn('next').focus()}
/* tombol "lihat lagi" di Pengaturan */
const base=render;
render=function(){base();if(tab!=='set')return;const d=document.createElement('div');d.className='c';const b=document.createElement('button');
 b.textContent=lang==='en'?'📖 Show the tutorial again':'📖 Lihat tutorial lagi';b.onclick=()=>show(RELEASES.flatMap(r=>r.steps));d.appendChild(b);main.appendChild(d)};
const seen=get(),fresh=RELEASES.filter(r=>r.v>seen).flatMap(r=>r.steps);
if(fresh.length)setTimeout(()=>show(fresh),700);
})();
