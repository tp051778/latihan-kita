/* Tur keliling aplikasi. Tiap rilis fitur: tambah entri di RELEASES (v naik 1). */
(()=>{
const S=(tab,at,id,en)=>({tab,at,id,en});
const RELEASES=[{v:4,steps:[
 S('home','.h-now',['Selamat datang di tur KaRa Fit 👋','Kita keliling semua halaman sebentar. Bisa dilewati, dan bisa diulang dari Pengaturan.'],['Welcome to the KaRa Fit tour 👋','A quick walk through every page. You can skip it and replay it from Settings.']),
 S('home','.h-check',['1. Check in','Tekan saat sampai di gym, lalu ambil selfie. Selesai latihan, tombol ini jadi Check out.'],['1. Check in','Tap when you reach the gym, then take a selfie. When you finish it becomes Check out.']),
 S('home','.h-moods, .h-moodset',['2. Kondisimu','Pilih sekali ketuk, dan kamu dapat saran latihan untuk hari itu.'],['2. How you feel','One tap, and you get a tip for today.']),
 S('home','.h-today',['3. Latihan hari ini','Maskotmu menunjukkan otot yang dilatih. Ketuk kartunya untuk membuka daftar gerakan.'],['3. Today’s workout','Your mascot shows the muscles trained. Tap the card for the exercises.']),
 S('home','.h-title',['4. Progres kalian','Scroll ke bawah untuk grafik 7 hari, foto selfie, otot, kalender, dan aktivitas setahun.'],['4. Your progress','Scroll down for 7 day charts, selfies, muscles, the calendar and the year grid.']),
 S('today','main .h-w:has(.h-rest)',['5. Halaman Latihan','Pilih lama istirahat di sini. Otomatis mengikuti tiap gerakan.'],['5. Workout page','Pick your rest time here. Auto follows each exercise.']),
 S('today','main .c:has(.set)',['6. Catat set','Isi beban dan rep, lalu ketuk ✓. Timer istirahat langsung jalan.'],['6. Log your sets','Enter weight and reps, then tap ✓. The rest timer starts.']),
 S('meal','main .c',['7. Makan','Pantau kalori dan gizi harian. Makanan bisa dicari, diisi manual, atau difoto.'],['7. Meals','Track calories and nutrients. Search, type in or photograph your food.']),
 S('set','main .h-w:has(#h-name)',['8. Profil & karakter','Ganti nama, hewan maskot, dan warna ikat kepala.'],['8. Profile & character','Change your name, mascot animal and headband color.']),
 S('set','main .h-w:has(.h-step)',['9. Atur sendiri','Menit treadmill dan target harian bisa kalian ubah di sini.'],['9. Your settings','Change treadmill minutes and daily targets here.']),
 S('set','main .c:has(#gadd)',['10. Lokasi gym','Lakukan sekali saat sedang di gym: ketuk "Simpan lokasi saya sekarang". Tanpa ini belum bisa check in.'],['10. Gym location','Do this once at the gym: tap "Save my current location". Check in needs it.']),
 S('home','.h-check',['Siap latihan! 💪','Itu saja. Selamat latihan berdua.'],['Ready to train! 💪','That is all. Enjoy training together.'])
]},{v:5,steps:[
 S('today','#picker',['Atur gerakan sendiri','Tambah gerakan di sini. Untuk menghapus satu gerakan, buka "Cara & atur" di kartunya lalu ketuk Hapus. Bisa dikembalikan.'],['Your own exercises','Add exercises here. To remove one, open its card options and tap delete. You can restore it.'])
]},{v:6,steps:[
 S('today','#cek',['Cek kesiapan 30 detik','Empat pertanyaan sebelum latihan. Hasilnya: lanjut, kurangi 1 set, atau istirahat.'],['30 second readiness check','Four questions before training: go, ease off, or rest.']),
 S('today','#plan',['Selesai sesuai rencana','Sekali ketuk, semua set tercatat dengan beban dan rep saran. Bisa dibatalkan.'],['Done as planned','One tap logs every set with the suggested weight and reps. You can undo it.'])
]},{v:7,steps:[
 S('home','nav [data-tab="today"]',['Menu baru','Tombol besar di tengah membuka latihan hari ini.'],['New menu','The big middle button opens today’s workout.']),
 S('today','#nav [data-tab="today"]',['Catat latihan','Durasi, volume, dan set ada di atas. Kolom "Lalu" berisi angka sesi sebelumnya. Ketuk nama gerakan untuk riwayatnya.'],['Logging','Time, volume and sets stay on top. "Last" shows your previous session. Tap an exercise name for its history.']),
 S('prog','.big',['Progres','Grafik, peta otot, gerakan tersering, dan laporan bulanan.'],['Progress','Charts, muscle map, top exercises and monthly report.'])
]}];
const LATEST=Math.max(...RELEASES.map(r=>r.v));
const get=()=>{try{return +localStorage.getItem('lktour')||0}catch(e){return LATEST}};
const inApp=()=>{try{return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches}catch(e){return false}};
const done=()=>{try{localStorage.setItem('lktour',LATEST);if(inApp())localStorage.setItem('lktourapp','1')}catch(e){}};
/* pertama kali dibuka dari ikon di layar utama: tur penuh, walau sudah pernah di browser */
const firstInApp=()=>{try{return inApp()&&!localStorage.getItem('lktourapp')}catch(e){return false}};
const css=document.createElement('style');
css.textContent='#tour{position:fixed;inset:0;z-index:100}#tour .hole{position:fixed;border-radius:14px;box-shadow:0 0 0 3px #ffd43b,0 0 0 9999px #000a;pointer-events:none}#tour.plain{background:#000a}#tour.plain .hole{display:none}#tour .box{position:fixed;left:12px;right:12px;max-width:520px;margin:0 auto;background:var(--card);color:var(--fg);border-radius:18px;padding:16px;box-shadow:0 14px 40px #0008;max-height:60vh;overflow:auto}#tour h3{margin:0 0 6px;font-size:18px}#tour p{margin:0 0 12px}#tour .row{display:flex;gap:8px;align-items:center}#tour .row small{flex:1;white-space:nowrap}#tour .row button{white-space:nowrap;padding-left:12px;padding-right:12px}#tour .go{background:var(--acc);color:#fff}';
document.head.appendChild(css);
function show(steps){
 if(document.getElementById('tour'))return;
 tab='home';sel=today;render();scrollTo(0,0);
 const T=(a,b)=>lang==='en'?b:a,root=document.createElement('div');let i=0;
 root.id='tour';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
 root.innerHTML='<div class="hole"></div><div class="box"><h3></h3><p></p><div class="row"><small></small><button data-t="skip"></button><button data-t="back"></button><button data-t="next" class="go"></button></div></div>';
 document.body.appendChild(root);
 const q=s=>root.querySelector(s),btn=n=>q('[data-t="'+n+'"]');
 const close=()=>{done();root.remove();removeEventListener('resize',draw);tab='home';sel=today;render();scrollTo(0,0)};
 function draw(){const s=steps[i];if(s.tab&&tab!==s.tab){tab=s.tab;sel=today;render();scrollTo(0,0)}const el=s.at&&document.querySelector(s.at),box=q('.box'),hole=q('.hole'),text=s[lang==='en'?'en':'id'];
  q('h3').textContent=text[0];q('p').textContent=text[1];q('small').textContent=(i+1)+' / '+steps.length;
  btn('skip').textContent=T('Lewati tur','Skip tour');btn('back').textContent=T('Kembali','Back');btn('next').textContent=i===steps.length-1?T('Selesai','Done'):T('Lanjut','Next');
  btn('back').hidden=i===0;btn('skip').hidden=i===steps.length-1;
  root.className=el?'':'plain';box.style.top=box.style.bottom='';
  if(!el){box.style.top='22vh';return}
  el.scrollIntoView({block:el.getBoundingClientRect().height>innerHeight*.45?'start':'center'});const r=el.getBoundingClientRect(),h=Math.min(r.height,innerHeight*.45);
  hole.style.cssText='top:'+(r.top-4)+'px;left:'+(r.left-4)+'px;width:'+(r.width+8)+'px;height:'+(h+8)+'px';
  if(r.top+h/2<innerHeight/2)box.style.bottom='20px';else box.style.top='20px'}
 btn('skip').onclick=close;btn('back').onclick=()=>{i--;draw()};btn('next').onclick=()=>{if(i===steps.length-1)close();else{i++;draw()}};
 addEventListener('resize',draw);draw();btn('next').focus()}
/* tombol "lihat lagi" di Pengaturan */
const base=render;
render=function(){base();if(tab!=='set')return;const d=document.createElement('div');d.className='c';const b=document.createElement('button');
 b.textContent=lang==='en'?'🧭 Take the tour again':'🧭 Ulangi tur';b.onclick=()=>show(RELEASES.flatMap(r=>r.steps));d.appendChild(b);main.appendChild(d)};
const seen=firstInApp()?0:get(),fresh=RELEASES.filter(r=>r.v>seen).flatMap(r=>r.steps);
if(fresh.length)setTimeout(()=>show(fresh),700);
})();
