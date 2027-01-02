/* Tur keliling aplikasi, untuk yang baru pertama kali membuka. */
(()=>{
const S=(tab,at,id,en)=>({tab,at,id,en});
/* satu tur singkat; penutup selalu langkah terakhir. Naikkan LATEST hanya kalau semua orang perlu melihatnya lagi. */
const LATEST=8,STEPS=[
 S('home','.h-check',['Check in','Tekan saat sampai di gym. Ada selfie, tag lokasi otomatis, dan cek kondisi singkat. Semuanya boleh dilewati.'],['Check in','Tap when you reach the gym: a selfie, an automatic location tag and a short condition check. All optional.']),
 S('today','main .c:has(.set)',['Latihan','Isi beban dan rep, lalu ketuk ✓. Timer istirahat gerakan itu langsung jalan, dan lamanya bisa diatur per gerakan.'],['Workout','Enter weight and reps, then tap ✓. That exercise’s rest timer starts, and you can set its length.']),
 S('meal','main .c',['Makan','Cari, ketik, atau foto makananmu untuk memantau kalori dan gizi.'],['Meals','Search, type in or photograph your food to track calories and nutrients.']),
 S('prog','.big',['Progres','Grafik, peta otot, dan laporan bulanan kalian berdua.'],['Progress','Charts, muscle map and monthly reports for both of you.']),
 S('home','.h-check',['Siap latihan! 💪','Itu saja. Selamat latihan berdua.'],['Ready to train! 💪','That is all. Enjoy training together.'])];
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
 b.textContent=lang==='en'?'🧭 Take the tour again':'🧭 Ulangi tur';b.onclick=()=>show(STEPS);d.appendChild(b);main.appendChild(d)};
window.turFit=()=>show(STEPS);
if(location.search.includes('atur'))return;
if(new URLSearchParams(location.search).get('ke')==='tur')setTimeout(()=>show(STEPS),700);
else if(firstInApp()||!get())setTimeout(()=>show(STEPS),700);
})();
