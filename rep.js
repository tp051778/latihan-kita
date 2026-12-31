/* Hitung rep lewat kamera. Gambar diproses di HP ini saja: tidak direkam, disimpan, atau dikirim.
   Hasilnya dicatat lewat tombol centang set yang biasa, jadi sinkron dan izin edit tidak berubah. */
(()=>{
const T=(a,b)=>lang==='en'?b:a;
/* titik MediaPipe [kiri,kanan] */
const BAHU=[11,12],SIKU=[13,14],TANGAN=[15,16],PINGGUL=[23,24],LUTUT=[25,26],KAKI=[27,28];
const lutut=[PINGGUL,LUTUT,KAKI],siku=[BAHU,SIKU,TANGAN],pinggul=[BAHU,PINGGUL,LUTUT];
/* sendi yang diukur, sudut posisi awal, sudut minimal agar dihitung, fase [awal, akhir], saran kalau kurang */
const sq={s:lutut,awal:170,target:100,fase:[['Turun','Down'],['Naik','Up']],kurang:['Turun lebih dalam, paha sampai sejajar lantai','Go deeper, thighs to parallel'],berdiri:true};
const lg={...sq,dua:true,kurang:['Turun lebih dalam, lutut sampai sekitar siku-siku','Go deeper, knee to about a right angle'],catatan:['Kerjakan satu kaki dulu, catat, baru ganti kaki.','Do one leg, log it, then switch.']};
const cl={s:siku,awal:162,target:65,fase:[['Angkat','Lift'],['Turun','Down']],kurang:['Angkat lebih tinggi','Curl a bit higher']};
const rd={s:pinggul,awal:172,target:112,fase:[['Turun','Down'],['Naik','Up']],kurang:['Dorong pinggul lebih ke belakang','Push your hips further back'],berdiri:true};
const br={s:pinggul,awal:132,target:163,fase:[['Naik','Up'],['Turun','Down']],kurang:['Angkat pinggul sampai lurus','Lift your hips until straight']};
const GERAK={squat:sq,goblet:sq,bwsquat:sq,lunge:lg,split:lg,curl:cl,hammer:cl,rdl_db:rd,rdl_bb:rd,bridge:br,thrust_db:br,thrust_bb:br,
 pushup:{s:siku,awal:160,target:98,fase:[['Turun','Down'],['Naik','Up']],kurang:['Turun lebih dalam, siku sampai siku-siku','Go lower, elbows to a right angle'],rebah:true}};

/* ---- hitungan (tanpa DOM, supaya bisa dites) ---- */
const sudut=(a,b,c)=>{const x=[a.x-b.x,a.y-b.y],y=[c.x-b.x,c.y-b.y],d=Math.hypot(...x)*Math.hypot(...y);return d?Math.acos(Math.max(-1,Math.min(1,(x[0]*y[0]+x[1]*y[1])/d)))*180/Math.PI:null};
/* p: 0 = posisi awal, 1 = kedalaman target. t dalam detik */
function penghitung(g){let halus=null,diam=null,rep=null,lalu=null;
 const reset=()=>{halus=diam=rep=lalu=null};
 function isi(sdt,t){if(lalu!==null&&t-lalu>1)reset();lalu=t;
  halus=halus===null?sdt:halus+(sdt-halus)*.5;const p=(halus-g.awal)/(g.target-g.awal);
  if(!rep){if(p<.15)diam=t;else if(p>.3&&diam!==null)rep={mulai:diam,titik:[[t,p]]};return null}
  if(p>=.15){rep.titik.push([t,p]);if(t-rep.mulai>20){rep=null;diam=null}return null}
  const r=rep;rep=null;diam=t;const max=Math.max(...r.titik.map(x=>x[1])),dekat=r.titik.filter(x=>x[1]>=max-.1);
  if(t-r.mulai<.6||max<.5)return null;
  const a=dekat[0][0],b=dekat[dekat.length-1][0];return{ok:max>=.95,awal:a-r.mulai,tahan:b-a,akhir:t-b}}
 return{isi,reset}}
/* lm: 33 titik ternormalisasi; hasil {sudut,pakai} atau {pesan} */
function baca(g,lm,w,h){const P=i=>({x:lm[i].x*w,y:lm[i].y*h,v:lm[i].visibility??1});
 const sisi=[0,1].map(n=>{const t=g.s.map(j=>P(j[n]));return{n,t,v:Math.min(...t.map(x=>x.v))}}).sort((a,b)=>b.v-a.v);
 const s=sisi[0];if(s.v<.5)return{pesan:['Mundur sedikit, badan harus kelihatan semua','Step back so your whole body is visible']};
 const bahu=P(BAHU[s.n]),pg=P(PINGGUL[s.n]),badan=Math.hypot(bahu.x-pg.x,bahu.y-pg.y);
 if(badan&&P(11).v>.5&&P(12).v>.5&&Math.abs(P(11).x-P(12).x)/badan>.6)return{pesan:['Hadap samping ke kamera','Turn sideways to the camera']};
 if(g.rebah&&Math.abs(bahu.y-pg.y)>Math.abs(bahu.x-pg.x))return{pesan:['Ambil posisi push-up, kamera dari samping','Get into push-up position, side on']};
 let sdt=sudut(...s.t),pakai=s;
 if(g.dua&&sisi[1].v>=.5){const b=sudut(...sisi[1].t);if(b<sdt){sdt=b;pakai=sisi[1]}}
 return sdt===null?{pesan:['Posisi belum terbaca','Cannot read your position']}:{sudut:sdt,pakai:pakai.t,n:pakai.n}}
window.repLogika={GERAK,sudut,penghitung,baca};

/* ---- model, dimuat sekali saat pertama dipakai ---- */
const DIR='vendor/mediapipe/';let siap=null;
function model(){return siap||(siap=(async()=>{const url=f=>new URL(DIR+f,document.baseURI).href,m=await import(url('vision_bundle.mjs')),fs=await m.FilesetResolver.forVisionTasks(url('wasm'));
 const buat=delegate=>m.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:url('pose_landmarker_lite.task'),delegate},runningMode:'VIDEO',numPoses:1});
 try{return await buat('GPU')}catch(e){return await buat('CPU')}})().catch(e=>{siap=null;throw e}))}

/* ---- layar kamera ---- */
let aktif=null,suara=true,arah='user';
try{suara=localStorage.getItem('lkrepsuara')!=='0'}catch(e){}
function bicara(s){if(!suara||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(s));u.lang=lang==='en'?'en-US':'id-ID';speechSynthesis.speak(u)}
const baris=id=>[...main.querySelectorAll('.set')].filter(r=>r.dataset.ex===id);
const kosong=id=>baris(id).find(r=>!r.querySelector('[data-ok]').classList.contains('on'));
function buka(id){const g=GERAK[id];if(!g||aktif||!ready)return;const w=who,s=sel,hitung=penghitung(g);
 let bersih=0,batal=0,stream=null,raf=0,selesai=false,jalan=0,kunci=null;
 const o=document.createElement('div');o.id='repcam';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Hitung rep lewat kamera','Count reps with the camera'));
 o.innerHTML=`<video playsinline muted autoplay></video><canvas></canvas>
 <div class="atas"><button data-a="x" aria-label="${T('Tutup','Close')}">✕</button><div class="nama"><b>${esc(E[id].n)}</b><small></small></div><button data-a="s" aria-label="${T('Suara','Sound')}"></button><button data-a="k" aria-label="${T('Ganti kamera','Switch camera')}">🔄</button></div>
 <div class="angka"><b>0</b><small></small></div>
 <div class="bawah"><p class="pesan" role="status" aria-live="polite"></p><div class="panel"><div class="tempo">${[g.fase[0],['Tahan','Hold'],g.fase[1]].map(f=>`<div><b>–</b><small>${T(...f)}</small></div>`).join('')}</div><p class="rekap"></p><p class="info">${T('Taruh HP berdiri, badan terlihat dari samping. ','Stand the phone up and show your body from the side. ')}${g.catatan?T(...g.catatan)+' ':''}${T('Video tidak direkam atau dikirim.','Video is not recorded or sent.')}</p><div class="tombol"><button data-a="r">↺ ${T('Ulang','Reset')}</button><button data-a="c" class="go"></button></div></div></div>`;
 document.body.append(o);document.body.classList.add('rekam');
 const $o=q=>o.querySelector(q),video=$o('video'),cv=$o('canvas'),cx=cv.getContext('2d');
 const pesan=(teks,jenis='')=>{const p=$o('.pesan');if(p.textContent!==teks)p.textContent=teks;p.className='pesan '+jenis};
 function lukis(){const r=kosong(id),sets=baris(id),ke=r?sets.indexOf(r)+1:sets.length,def=r?r.querySelector('[data-f="reps"]').dataset.def:'';
  $o('.nama small').textContent=r?`Set ${ke} ${T('dari','of')} ${sets.length}`:T('Semua set sudah dicentang','All sets are ticked');
  $o('.angka b').textContent=bersih;$o('.angka small').textContent=def?T('dari ','of ')+def:'';
  $o('.rekap').textContent=`${bersih} ${T('rapi','clean')} · ${batal} ${T('tidak dihitung','not counted')}`;
  const c=$o('[data-a="c"]');c.textContent=T(`Catat ${bersih} rep`,`Log ${bersih} rep${bersih===1?'':'s'}`);c.disabled=!bersih||!r;
  $o('[data-a="s"]').textContent=suara?'🔊':'🔇';$o('[data-a="s"]').setAttribute('aria-pressed',suara)}
 function matikan(){jalan++;cancelAnimationFrame(raf);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;cx.clearRect(0,0,cv.width,cv.height);hitung.reset();if(kunci){kunci.release().catch(()=>{});kunci=null}}
 function tutup(){if(selesai)return;selesai=true;matikan();removeEventListener('pagehide',tutup);document.removeEventListener('visibilitychange',lihat);if(window.speechSynthesis)speechSynthesis.cancel();document.body.classList.remove('rekam');o.remove();aktif=null}
 const lihat=()=>{if(document.hidden)matikan();else mulai()};
 function gambar(lm,hasil){cx.clearRect(0,0,cv.width,cv.height);const u=Math.max(3,cv.width/140);cx.lineCap='round';
  const garis=(a,b,warna)=>{if((lm[a].visibility??1)<.5||(lm[b].visibility??1)<.5)return;cx.strokeStyle=warna;cx.lineWidth=u;cx.beginPath();cx.moveTo(lm[a].x*cv.width,lm[a].y*cv.height);cx.lineTo(lm[b].x*cv.width,lm[b].y*cv.height);cx.stroke()};
  [[11,12],[23,24],[11,23],[12,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28]].forEach(([a,b])=>garis(a,b,'#fff'));
  if(hasil.n!==undefined){const t=g.s.map(j=>j[hasil.n]);garis(t[0],t[1],'#2fd08f');garis(t[1],t[2],'#2fd08f')}
  cx.fillStyle='#fff';[11,12,13,14,15,16,23,24,25,26,27,28].forEach(i=>{if((lm[i].visibility??1)<.5)return;cx.beginPath();cx.arc(lm[i].x*cv.width,lm[i].y*cv.height,u,0,7);cx.fill()})}
 function proses(lm,t){if(!lm){pesan(T('Belum ada orang di kamera','No one in view'));cx.clearRect(0,0,cv.width,cv.height);return}
  const h=baca(g,lm,cv.width,cv.height);gambar(lm,h);if(h.pesan){pesan(T(...h.pesan),'awas');return}
  const rep=hitung.isi(h.sudut,t);if(!rep){if($o('.pesan').classList.contains('awas')||!bersih&&!batal)pesan(T('Siap, mulai gerakannya','Ready, start moving'));return}
  [rep.awal,rep.tahan,rep.akhir].forEach((v,i)=>o.querySelectorAll('.tempo b')[i].textContent=v.toFixed(1)+' s');
  if(rep.ok){bersih++;pesan(T(`Rep ${bersih}: rapi`,`Rep ${bersih}: clean`),'ok');bicara(bersih)}
  else{batal++;pesan(T('Tidak dihitung. ','Not counted. ')+T(...g.kurang),'kurang');bicara(T('Kurang dalam','Not deep enough'))}
  lukis()}
 async function mulai(){matikan();const no=jalan,masih=()=>no===jalan&&!selesai;
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw{name:'Tidak'};
   pesan(T('Membuka kamera…','Opening camera…'));
   const st=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:arah,width:{ideal:720},height:{ideal:1280}}});
   if(!masih()){st.getTracks().forEach(t=>t.stop());return}
   stream=st;video.srcObject=st;o.classList.toggle('cermin',arah==='user');await video.play();if(!masih())return;
   if(navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>{if(masih())kunci=k;else k.release()}).catch(()=>{});
   pesan(T('Menyiapkan pendeteksi (pertama kali perlu unduh ±20 MB)…','Preparing the detector (first time downloads about 20 MB)…'));
   const m=await model();if(!masih())return;pesan(T('Siap, mulai gerakannya','Ready, start moving'));
   let waktu=-1;const putar=()=>{if(!masih())return;raf=requestAnimationFrame(putar);if(video.readyState<2||video.currentTime===waktu)return;waktu=video.currentTime;
    if(!boleh()||who!==w||sel!==s){tutup();return}
    if(cv.width!==video.videoWidth||cv.height!==video.videoHeight){cv.width=video.videoWidth;cv.height=video.videoHeight}
    try{const ms=performance.now();proses(m.detectForVideo(video,ms).landmarks[0],ms/1000)}catch(e){matikan();siap=null;pesan(T('Pendeteksi berhenti. Tutup lalu buka lagi.','The detector stopped. Close and reopen.'),'kurang')}};putar()}
  catch(e){if(!masih())return;matikan();pesan(e&&e.name==='NotAllowedError'?T('Izin kamera ditolak. Aktifkan izin kamera untuk situs ini di pengaturan HP.','Camera permission denied. Allow camera access for this site in your phone settings.')
   :e&&(e.name==='NotFoundError'||e.name==='Tidak')?T('Kamera tidak tersedia di browser ini.','No camera available in this browser.')
   :e&&e.name==='NotReadableError'?T('Kamera sedang dipakai app lain.','Another app is using the camera.')
   :T('Gagal menyiapkan. Cek sinyal, lalu tutup dan coba lagi.','Could not start. Check your signal, then close and try again.'),'kurang')}}
 $o('[data-a="x"]').onclick=tutup;
 $o('[data-a="s"]').onclick=()=>{suara=!suara;try{localStorage.setItem('lkrepsuara',suara?'1':'0')}catch(e){}if(!suara&&window.speechSynthesis)speechSynthesis.cancel();lukis()};
 $o('[data-a="k"]').onclick=()=>{arah=arah==='user'?'environment':'user';mulai()};
 $o('[data-a="r"]').onclick=()=>{bersih=batal=0;hitung.reset();o.querySelectorAll('.tempo b').forEach(b=>b.textContent='–');pesan(T('Siap, mulai gerakannya','Ready, start moving'));lukis()};
 /* isi rep lalu tekan centang set itu, sama seperti mencatat manual */
 $o('[data-a="c"]').onclick=()=>{const r=kosong(id);if(!r||!bersih||who!==w||sel!==s||!boleh()){lukis();return}
  const inp=r.querySelector('[data-f="reps"]'),n=bersih;inp.value=n;inp.dispatchEvent(new Event('input',{bubbles:true}));tutup();r.querySelector('[data-ok]').click()};
 addEventListener('pagehide',tutup);document.addEventListener('visibilitychange',lihat);
 aktif={tutup};lukis();$o('[data-a="x"]').focus();bicara(' ');mulai()}

/* tombol di kartu gerakan yang didukung */
function pasang(){if(tab!=='today'||sel>today||!ready||!boleh())return;
 main.querySelectorAll('.rt[data-rt]').forEach(r=>{const id=r.dataset.rt;if(!GERAK[id])return;const b=document.createElement('button');b.className='repbtn';b.dataset.rep=id;b.textContent='📷 '+T('Hitung rep pakai kamera','Count reps with camera');b.onclick=()=>buka(id);r.after(b)})}

const css=document.createElement('style');
css.textContent=`.repbtn{display:block;width:100%;min-height:44px;margin-top:8px}body.rekam{overflow:hidden}
#repcam{position:fixed;inset:0;z-index:90;background:#000;color:#fff;overflow:hidden}#repcam video,#repcam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}#repcam.cermin video,#repcam.cermin canvas{transform:scaleX(-1)}
#repcam button{background:#000a;color:#fff;min-height:44px}#repcam button.go{background:var(--acc);font-weight:700}#repcam button:disabled{opacity:.55}
#repcam .atas{position:absolute;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top));display:flex;gap:8px;align-items:center}#repcam .atas>button{width:44px;padding:0;flex:none;border-radius:50%}#repcam .nama{flex:1;min-width:0;text-align:center;background:#000a;border-radius:16px;padding:4px 8px}#repcam .nama b,#repcam .nama small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#repcam small{color:#dfe8e3}
#repcam .angka{position:absolute;right:12px;top:calc(68px + env(safe-area-inset-top));min-width:84px;text-align:center;background:#000a;border-radius:18px;padding:6px 10px}#repcam .angka b{display:block;font:800 52px/1.05 Sora,system-ui,sans-serif}
#repcam .bawah{position:absolute;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));max-width:596px;margin:auto}#repcam p{margin:0}#repcam .pesan{background:#000c;border-radius:14px;padding:10px 12px;margin-bottom:8px;font-weight:700}#repcam .pesan:empty{display:none}#repcam .pesan.ok{background:#1f8a70}#repcam .pesan.kurang{background:#8a5a00}
#repcam .panel{background:#000a;border-radius:20px;padding:10px}#repcam .tempo,#repcam .tombol{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}#repcam .tempo>div{background:#ffffff1c;border-radius:12px;padding:6px 2px}#repcam .tempo b{display:block;font-size:17px}#repcam .rekap{text-align:right;font-size:13px;margin:6px 2px}#repcam .info{font-size:12px;color:#dfe8e3;margin:0 2px 8px}#repcam .tombol{grid-template-columns:1fr 1.4fr}
@media(max-height:560px){#repcam .info,#repcam .tempo{display:none}}`;
document.head.appendChild(css);
const base=render;
render=function(){base();pasang()};
render();
})();
