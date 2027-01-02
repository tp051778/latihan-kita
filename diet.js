/* Diet Journey di dalam KaRa Fit: kartu tambahan di menu yang sudah ada (tidak mengganti apa pun).
   Makanan, air, dan berat badan memakai catatan yang sudah ada (tidak dicatat dua kali).
   Yang baru: profil diet (dokumen k_/a_1970-01-05), kebiasaan (habits), kalori gerak (burn). */
(()=>{
const T=(a,b)=>lang==='en'?b:a,loc=()=>lang==='en'?'en-GB':'id-ID';
const fmt=(n,d=0)=>Number(n).toLocaleString(loc(),{maximumFractionDigits:d});
const KKAL=7700,DOK='1970-01-05';
const hari=(a,b)=>Math.round((dt(b)-dt(a))/864e5);

/* ---- hitungan ---- */
function rencana(p,berat,kini){if(!p||!p.sex||!p.age||!p.h||!berat||!p.pal)return null;
 const m=p.h/100,bmi=berat/(m*m),bmr=10*berat+6.25*p.h-5*p.age+(p.sex==='m'?5:-161),tdee=bmr*p.pal;
 const r={bmi,bmr,tdee,butuh:0,jatah:tdee,status:'jaga',tercapai:null};
 if(p.age<18){r.status='anak';return r}
 if(!p.tw||!p.td){r.status='tanpatarget';return r}
 const kg=berat-p.tw;
 if(kg<=0){r.status='sampai';return r}
 if(p.tw/(m*m)<18.5){r.status='rendah';return r}
 const n=hari(kini,p.td);if(n<=0){r.status='lewat';return r}
 r.butuh=kg*KKAL/n;r.jatah=tdee-r.butuh;r.status='ok';
 if(r.jatah<bmr-.5){r.jatah=bmr;r.status='mentok';if(tdee>bmr)r.tercapai=add(kini,Math.ceil(kg*KKAL/(tdee-bmr)))}
 return r}
/* level Sedang ke atas sudah memperhitungkan olahraga, jadi tidak ditambah lagi */
const tambahGerak=p=>!!p&&(p.addEx==='yes'||(p.addEx!=='no'&&p.pal<=1.375));
window.dietHitung={rencana,tambahGerak};

/* ---- data ---- */
const isi=(s,w=who)=>logs[key(s,w)]||{};
const profil=(w=who)=>isi(DOK,w).diet||null;
const timbang=(w=who)=>Object.values(logs).filter(l=>l.who===w&&l.date>='2000'&&l.date<=today&&l.body&&l.body.w).sort((a,b)=>a.date<b.date?-1:1);
const berat=(w=who)=>{const a=timbang(w);return a.length?a[a.length-1].body.w:null};
const masuk=s=>sum(isi(s).meals||[],'k'),gerak=s=>sum(isi(s).burn||[],'k');
const adaMakan=s=>!!(isi(s).meals||[]).length;
const BIASA=[['water','Minum air (8 gelas / 2 liter)','Drink water (8 cups / 2 L)'],['sleep','Tidur cukup (7 jam+)','Sleep 7+ hours'],['walk','Jalan kaki 30 menit','Walk 30 minutes'],['veg','Makan sayur','Eat vegetables'],['fruit','Makan buah','Eat fruit'],['nosugar','Tanpa minuman manis','No sugary drinks']];
/* air dibaca dari hitungan gelas yang sudah ada di Makan */
const beres=(s,id)=>id==='water'?(isi(s).water||0)>=8:!!(isi(s).habits||{})[id];
const ubah=(s,f)=>{if(!ready||!boleh())return false;const[k,l]=dayDoc(s);f(l);save(k);return true};
const MET=[['Jalan santai','Easy walk',3],['Jalan cepat','Brisk walk',4.3],['Beres-beres rumah','Housework',3.3],['Jogging','Jogging',7],['Lari (±8 km/jam)','Running (~8 km/h)',8.3],['Sepeda santai','Easy cycling',4],['Sepeda statis','Stationary bike',6.8],['Renang santai','Easy swimming',5.8],['Senam aerobik','Aerobics',7.3],['Yoga','Yoga',2.5],['Angkat beban','Weight training',3.5],['Angkat beban berat','Hard weight training',6],['HIIT','HIIT',8],['Lompat tali','Jump rope',11.8],['Badminton','Badminton',5.5],['Futsal','Futsal',7]];
const PAL=[[1.2,'Sangat ringan / kurang gerak','Sedentary','Kebanyakan duduk, hampir tidak olahraga.','Mostly sitting.'],[1.375,'Aktivitas ringan','Light','Olahraga ringan 1–3 hari seminggu.','Light exercise 1–3 days a week.'],[1.55,'Aktivitas sedang','Moderate','Olahraga sedang 3–5 hari seminggu.','Moderate exercise 3–5 days a week.'],[1.725,'Aktivitas berat / sangat aktif','Very active','Olahraga berat 6–7 hari seminggu.','Hard exercise 6–7 days a week.'],[1.9,'Aktivitas ekstrem','Extreme','Latihan sangat berat atau kerja fisik seharian.','Very hard training or physical job.']];

/* ---- tampilan ---- */
let pilih=1,menit=30,pesan='',gerakNama='',gerakKal='';
const kotak=a=>`<div class="dj-kotak">${a.map(([v,n])=>`<div><b>${v}</b><small>${n}</small></div>`).join('')}</div>`;
const catatan=(r,bmr)=>!r?T('Isi profil di bawah supaya BMR, TDEE, dan jatah makanmu bisa dihitung.','Fill in your profile below to get your BMR, TDEE and budget.'):
 r.status==='mentok'?T('Targetmu agak ngebut. Jatahnya aku tahan di BMR ('+fmt(r.bmr)+' kkal) biar aman. ','Your goal is a bit fast, so the budget stays at your BMR ('+fmt(r.bmr)+' kcal). ')+(r.tercapai?T('Dengan jatah ini, target kira-kira tercapai ','At this pace you would get there around ')+dt(r.tercapai).toLocaleDateString(loc(),{day:'numeric',month:'long',year:'numeric'})+'.':''):
 r.status==='anak'?T('Di bawah 18 tahun tidak dipasang defisit. Ngobrol dulu dengan dokter atau ahli gizi ya.','Under 18 no deficit is set. Please talk to a doctor or dietitian.'):
 r.status==='rendah'?T('Target beratmu di bawah batas sehat (BMI 18,5), jadi tidak dipasang defisit.','That goal is below a healthy weight (BMI 18.5), so no deficit is set.'):
 r.status==='lewat'?T('Tanggal target sudah lewat. Pasang tanggal baru ya.','The goal date has passed. Set a new one.'):
 r.status==='sampai'?T('Beratmu sudah di target. Angka ini untuk menjaga berat. 🎉','You are at your goal. This keeps you there. 🎉'):
 r.status==='tanpatarget'?T('Isi target berat dan tanggalnya supaya defisitnya terhitung.','Add a goal weight and date to get a deficit.'):'';
function sorotan(p){const a=timbang(),out=[];
 let n=0,s=adaMakan(today)?today:add(today,-1);while(adaMakan(s)&&n<400){n++;s=add(s,-1)}
 if(n>=3)out.push('🔥 '+T(n+' hari berturut-turut rajin catat makan. Keren!',n+'-day food logging streak. Nice!'));
 if(a.length>1){const turun=a[0].body.w-a[a.length-1].body.w;if(turun>=1)out.push('🎉 '+T('Sudah turun '+fmt(turun,1)+' kg dari catatan pertama.','Down '+fmt(turun,1)+' kg since your first record.'));
  if(p&&p.tw&&a[0].body.w>p.tw&&a[a.length-1].body.w<=p.tw)out.push('🏆 '+T('Target berat tercapai!','Goal weight reached!'))}
 if(BIASA.every(([id])=>beres(sel,id)))out.push('🌟 '+T('Semua kebiasaan sehat beres!','All healthy habits done!'));
 return out}
function angka(){const p=profil(),bb=berat(),r=rencana(p,bb,today),jatah=DAY[who][0],makan=masuk(sel),g=gerak(sel),pakai=tambahGerak(p),keluar=r?r.tdee+(pakai?g:0):null;
 return{p,bb,r,jatah,makan,g,pakai,keluar,def:r&&adaMakan(sel)?keluar-makan:null}}
const jumlahBiasa=s=>BIASA.filter(([id])=>beres(s,id)).length;
const tigaAngka=a=>kotak([[fmt(a.makan),T('kalori masuk','eaten')],[a.keluar===null?'–':fmt(a.keluar),T('kalori keluar','burned')],[a.def===null?'–':fmt(Math.abs(a.def)),a.def!==null&&a.def<0?'surplus':T('defisit','deficit')]]);
const batang=a=>`<div class="dj-bar${a.makan>a.jatah?' lebih':''}" role="progressbar" aria-valuemin="0" aria-valuemax="${a.jatah}" aria-valuenow="${Math.round(a.makan)}"><i style="width:${Math.min(100,a.makan/a.jatah*100)}%"></i></div>
 <p>${a.jatah>=a.makan?T('Sisa '+fmt(a.jatah-a.makan)+' dari target '+fmt(a.jatah)+' kkal',fmt(a.jatah-a.makan)+' of '+fmt(a.jatah)+' kcal left'):T('Lewat '+fmt(a.makan-a.jatah)+' kkal. Santai, besok kita coba lagi 🤗',fmt(a.makan-a.jatah)+' kcal over. Try again tomorrow 🤗')}</p>`;
/* Beranda */
function kartuRingkas(){const a=angka(),so=sorotan(a.p);
 return `<div class="c" id="dj-ringkas"><b>${T('Diet hari ini','Diet today')}</b>${tigaAngka(a)}${batang(a)}<small class="mut">${T('Kebiasaan sehat','Healthy habits')} ${jumlahBiasa(sel)}/${BIASA.length}</small>${so.map(x=>`<p>${x}</p>`).join('')}<button data-ke="meal" class="go">${T('Buka catatan makan','Open food log')}</button></div>`}
/* Makan */
function kartuDefisit(){const a=angka();
 return `<div class="c" id="dj-defisit"><b>${T('Defisit hari ini','Today’s deficit')}</b>${tigaAngka(a)}${a.p?'':`<p class="mut">${T('Isi profil diet supaya kalori keluar dan defisit terhitung.','Fill in the diet profile to get burned calories and deficit.')}</p><button data-ke="set" class="go">${T('Isi profil diet','Set up diet profile')}</button>`}</div>`}
const kartuBiasa=()=>`<div class="c" id="dj-biasa"><b>${T('Kebiasaan sehat','Healthy habits')}</b>${BIASA.map(([id,a,b])=>`<label class="dj-cek"><input type="checkbox" data-biasa="${id}"${beres(sel,id)?' checked':''}${id==='water'?' disabled':''}><span>${T(a,b)}${id==='water'?`<small class="mut"> · ${isi(sel).water||0} ${T('gelas, dari hitungan air','cups, from the water count')}</small>`:''}</span></label>`).join('')}</div>`;
/* Latihan */
function kartuGerak(){const a=angka();
 return `<div class="c" id="dj-gerak"><b>${T('Kalori aktivitas & olahraga','Activity & workout calories')}</b> <small class="mut">${fmt(a.g)} kkal</small>
 ${(isi(sel).burn||[]).map((x,i)=>`<div class="dj-li"><span>${esc(x.n)}</span><b>${fmt(x.k)}</b><button data-hapus="${i}" aria-label="${T('Hapus','Delete')} ${esc(x.n)}">✕</button></div>`).join('')}
 <select id="dj-met" aria-label="${T('Jenis gerak','Activity')}">${MET.map((m,i)=>`<option value="${i}"${i===pilih?' selected':''}>${T(m[0],m[1])} · ${m[2]} MET</option>`).join('')}</select>
 <div class="dj-dua"><label><small>${T('Durasi (menit)','Minutes')}</small><input class="txt" id="dj-min" inputmode="numeric" value="${menit}"></label><button id="dj-hitung"${a.bb?'':' disabled'}>${T('Tambah','Add')} <b id="dj-kkal"></b></button></div>
 <div class="dj-dua"><label><small>${T('Atau isi sendiri','Or enter your own')}</small><input class="txt" id="dj-nama" maxlength="60" placeholder="${T('Nama kegiatan','Activity name')}" value="${esc(gerakNama)}"></label><label class="dj-kal"><small>kkal</small><input class="txt" id="dj-kal" inputmode="numeric" value="${esc(gerakKal)}"></label><button id="dj-sendiri" aria-label="${T('Tambah kegiatan sendiri','Add own activity')}">＋</button></div>
 <small class="mut">${!a.bb?T('Kalkulator butuh berat badan: isi di Atur > Hitungan diet.','The calculator needs your weight: add it in Settings.'):'MET × '+fmt(a.bb,1)+' kg × '+T('jam','hours')+'. '+(!a.p?'':a.pakai?T('Ditambahkan ke kalori keluar.','Added to calories burned.'):T('Tidak ditambahkan ke kalori keluar, karena level aktivitasmu sudah termasuk olahraga.','Not added to calories burned: your activity level already includes exercise.'))}</small></div>`}
/* Progres */
function kartuMinggu(){const jatah=DAY[who][0],senin=add(sel,-((dt(sel).getDay()+6)%7)),mg=[0,1,2,3,4,5,6].map(i=>add(senin,i));
 const tercatat=mg.filter(adaMakan),bank=tercatat.reduce((t,s)=>t+jatah-masuk(s),0),lewat=mg.filter(s=>s<=today);
 const skor=lewat.length?Math.round(lewat.reduce((t,s)=>t+jumlahBiasa(s),0)/(lewat.length*BIASA.length)*100):null,maks=Math.max(jatah,...mg.map(masuk),1);
 return `<div class="c" id="dj-minggu"><b>${T('Makan & kebiasaan minggu ini','Food & habits this week')}</b> <small class="mut">${T('Senin – Minggu','Mon – Sun')}</small>
 ${kotak([[tercatat.length?(bank>=0?'+':'−')+fmt(Math.abs(bank)):'–',T('bank kalori','calorie bank')],[skor===null?'–':skor+'%',T('skor kebiasaan','habit score')],[tercatat.length,T('hari tercatat','days logged')]])}
 <div class="dj-grafik" role="img" aria-label="${mg.map(s=>DN[dt(s).getDay()]+' '+fmt(masuk(s))).join(', ')} kkal"><s style="bottom:${jatah/maks*90+18}px"></s>${mg.map(s=>{const v=masuk(s);return `<div><b>${v?fmt(v):''}</b><i class="${v>jatah?'lebih':''}" style="height:${v/maks*90}px"></i><span>${DN[dt(s).getDay()]}</span></div>`}).join('')}</div>
 <small class="mut">${T('Garis putus-putus = target '+fmt(jatah)+' kkal.','Dashed line = '+fmt(jatah)+' kcal target.')}</small>
 <button data-badan class="go">⚖️ ${T('Catat berat & lingkar pinggang, lihat grafiknya','Log weight & waist, see charts')}</button></div>`}
/* Atur */
function kartuHitung(){const a=angka(),{p,bb,r,jatah}=a,q=p||{},usul=r?Math.max(1200,Math.min(4000,Math.round(r.jatah))):null;
 return `<div class="c" id="dj-hitungan"><b>${T('Hitungan diet','Diet numbers')} ${esc(NM[who])}</b>
 ${r?kotak([[fmt(r.bmi,1),'BMI'],[fmt(r.bmr),'BMR'],[fmt(r.tdee),'TDEE']])+kotak([[r.butuh?fmt(r.butuh):'–',T('defisit perlu / hari','deficit needed / day')],[fmt(r.jatah),T('jatah makan / hari','budget / day')]]):''}
 ${catatan(r)?`<p class="dj-note">${catatan(r)}</p>`:''}
 ${usul&&usul!==jatah?`<button id="dj-pakai" class="go">${T('Jadikan '+fmt(usul)+' kkal target harianku (sekarang '+fmt(jatah)+')','Use '+fmt(usul)+' kcal as my target (now '+fmt(jatah)+')')}</button>`:''}
 <details data-x="_dj" id="dj-profil"${!p||openx._dj?' open':''}><summary>${T('Profil diet','Diet profile')}</summary>
 <div class="dj-isian">
 <label><small>${T('Jenis kelamin','Sex')}</small><select id="dj-sex"><option value="">–</option><option value="m"${q.sex==='m'?' selected':''}>${T('Laki-laki','Male')}</option><option value="f"${q.sex==='f'?' selected':''}>${T('Perempuan','Female')}</option></select></label>
 <label><small>${T('Umur','Age')}</small><input class="txt" id="dj-age" inputmode="numeric" value="${q.age||''}"></label>
 <label><small>${T('Tinggi (cm)','Height (cm)')}</small><input class="txt" id="dj-h" inputmode="decimal" value="${q.h||''}"></label>
 <label><small>${T('Berat sekarang (kg)','Weight (kg)')}</small><input class="txt" id="dj-w" inputmode="decimal" value="${bb||''}"></label>
 <label><small>${T('Target berat (kg)','Goal (kg)')}</small><input class="txt" id="dj-tw" inputmode="decimal" value="${q.tw||''}"></label>
 <label><small>${T('Tanggal target','Goal date')}</small><input class="txt" id="dj-td" type="date" value="${esc(q.td||'')}"></label></div>
 <label><small>${T('Level aktivitas (PAL)','Activity level (PAL)')}</small><select id="dj-pal">${PAL.map(x=>`<option value="${x[0]}"${(q.pal||1.55)===x[0]?' selected':''}>${T(x[1],x[2])} (${x[0]})</option>`).join('')}</select></label>
 <p class="mut">${PAL.map(x=>`<small>${x[0]}: ${T(x[3],x[4])}</small>`).join('<br>')}</p>
 <label><small>${T('Kalori gerak ikut dihitung keluar?','Count logged movement as burned?')}</small><select id="dj-ex">${[['auto',T('Otomatis (disarankan)','Automatic')],['yes',T('Ya','Yes')],['no',T('Tidak','No')]].map(([v,n])=>`<option value="${v}"${(q.addEx||'auto')===v?' selected':''}>${n}</option>`).join('')}</select></label>
 <button id="dj-simpan" class="go on">${T('Simpan profil','Save profile')}</button></details>
 <p role="status"><b>${esc(pesan)}</b></p>
 <button data-badan class="go">⚖️ ${T('Catat berat & lingkar pinggang','Log weight & waist')}</button>
 <p class="mut"><small>${T('BMR Mifflin-St Jeor, 1 kg ≈ 7.700 kkal. Perkiraan, bukan saran medis.','Mifflin-St Jeor BMR, 1 kg ≈ 7,700 kcal. Estimates, not medical advice.')}</small></p></div>`}
const kartuCadangan=()=>`<div class="c" id="dj-cadang"><b>${T('Cadangan data','Backup')}</b><br><small class="mut">${T('Unduh salinan catatan Fit, atau pulihkan dari salinan.','Download a copy of your Fit records, or restore one.')}</small>
 <button id="dj-unduh" class="go">📥 ${T('Unduh cadangan','Download backup')}</button><button id="dj-pulih" class="go">📤 ${T('Pulihkan dari cadangan','Restore backup')}</button><input type="file" id="dj-file" accept="application/json,.json" hidden><p role="status" id="dj-cmsg"></p></div>`;
function unduh(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...logs,[KK]:undefined})],{type:'application/json'}));a.download='latihan-kita-'+today+'.json';a.click()}
async function pulih(f){const m=t=>{const e=document.getElementById('dj-cmsg');if(e)e.textContent=t};
 try{if(!f||f.size>8e6)throw 0;const d=JSON.parse(await f.text());
  if(!d||!Object.entries(d).every(([k,v])=>/^[ak]_\d{4}-\d\d-\d\d$/.test(k)&&v&&v.ex))throw 0;
  const baik=cleanAll(d);for(const k in baik)if(!bolehDok(k))delete baik[k];const n=Object.keys(baik).length;
  if(!n)return m(T('Tidak ada catatanmu di file itu.','No records of yours in that file.'));
  if(!confirm(T('Pulihkan '+n+' catatan? Catatan di tanggal yang sama akan diganti isi cadangan.','Restore '+n+' records? Records on the same date will be replaced.')))return;
  Object.assign(logs,baik);for(const k in baik)dirty[k]=Date.now();keep();sync();render();m(T('Data dipulihkan.','Data restored.'))}
 catch(x){m(T('File tidak bisa dibaca sebagai cadangan.','That file is not a backup.'))}}

const ulang=()=>{const y=scrollY;render();scrollTo(0,y)};
function pasang(){
 const q=s=>main.querySelector(s),each=(s,f)=>main.querySelectorAll(s).forEach(b=>f(b));
 each('[data-biasa]',b=>b.onchange=()=>{ubah(sel,l=>{(l.habits=l.habits||{})[b.dataset.biasa]=b.checked});ulang()});
 each('[data-hapus]',b=>b.onclick=()=>{ubah(sel,l=>{l.burn.splice(+b.dataset.hapus,1)});ulang()});
 each('[data-ke]',b=>b.onclick=()=>{tab=b.dataset.ke;render();scrollTo(0,0)});
 each('[data-badan]',b=>b.onclick=()=>{tab='sum';sSec='badan';sWho=who;bdraft={date:today};render();scrollTo(0,0)});
 const pr=q('#dj-profil');if(pr)pr.ontoggle=()=>openx._dj=pr.open;
 if(q('#dj-unduh')){q('#dj-unduh').onclick=unduh;q('#dj-pulih').onclick=()=>q('#dj-file').click();q('#dj-file').onchange=e=>pulih(e.target.files[0])}
 if(q('#dj-hitung')){
 const kkal=()=>{const bb=berat(),k=bb&&menit>0&&menit<=1440?Math.round(MET[pilih][2]*bb*menit/60):0;q('#dj-kkal').textContent=k?'+'+fmt(k)+' kkal':'';return k};
 q('#dj-met').onchange=e=>{pilih=+e.target.value;kkal()};q('#dj-min').oninput=e=>{menit=Math.round(+e.target.value.replace(',','.'))||0;kkal()};kkal();
 q('#dj-hitung').onclick=()=>{const k=kkal();if(!k)return;ubah(sel,l=>{l.burn=[...(l.burn||[]),{n:T(MET[pilih][0],MET[pilih][1])+' '+menit+T(' mnt',' min'),k}].slice(-30)});ulang()};
 q('#dj-nama').oninput=e=>gerakNama=e.target.value;q('#dj-kal').oninput=e=>gerakKal=e.target.value;
 q('#dj-sendiri').onclick=()=>{const n=gerakNama.trim(),k=Math.round(+gerakKal);if(!n||!(k>0&&k<=5000))return q('#dj-nama').focus();if(ubah(sel,l=>{l.burn=[...(l.burn||[]),{n:n.slice(0,60),k}].slice(-30)})){gerakNama=gerakKal=''}ulang()};
 }
 const pakai=q('#dj-pakai');if(pakai)pakai.onclick=()=>{const r=rencana(profil(),berat(),today);if(!r||!ready||!boleh())return;
  const k='k_1970-01-03',all=[0,1].map(i=>({...((((logs[k]||{}).pref)||[])[i]||{})}));all[who].k=Math.max(1200,Math.min(4000,Math.round(r.jatah)));
  logs[k]={who:0,date:'1970-01-03',ex:{},swap:{},pref:all};save(k);ulang()};
 if(q('#dj-simpan'))q('#dj-simpan').onclick=()=>{if(!ready||!boleh())return;
  const angka=(id,lo,hi)=>{const t=q(id).value.trim().replace(',','.');if(!t)return null;const v=+t;return v>=lo&&v<=hi?v:NaN};
  const v={age:angka('#dj-age',10,100),h:angka('#dj-h',100,250),tw:angka('#dj-tw',25,350)},w=angka('#dj-w',25,350),td=q('#dj-td').value,lama=profil()||{};
  const salah=m=>{pesan=m;main.querySelector('#dj-hitungan [role="status"] b').textContent=m};
  if([v.age,v.h,v.tw,w].some(Number.isNaN))return salah(T('Cek lagi angkanya: umur 10–100, tinggi 100–250 cm, berat 25–350 kg.','Check the numbers: age 10–100, height 100–250 cm, weight 25–350 kg.'));
  if(td&&td!==lama.td&&!(td>today))return salah(T('Tanggal target harus setelah hari ini.','The goal date must be after today.'));
  const p={sex:q('#dj-sex').value||null,age:v.age&&Math.round(v.age),h:v.h,tw:v.tw,td:td||null,pal:+q('#dj-pal').value,addEx:q('#dj-ex').value};
  pesan=T('Profil tersimpan.','Profile saved.');
  ubah(DOK,l=>{l.diet=p});
  if(w&&w!==berat())ubah(today,l=>{l.body={...(l.body||{}),w}});
  ulang()};
}

/* Lingkar pinggang ikut masuk data badan yang sudah ada (form, grafik, riwayat). */
BODY.splice(1,0,['lp','Lingkar pinggang','cm']);
EN['Lingkar pinggang']='Waist';

const css=document.createElement('style');
css.textContent=`#dj-atas{position:fixed;right:14px;bottom:calc(180px + env(safe-area-inset-bottom));width:44px;height:44px;padding:0;border-radius:50%;border:0;background:var(--head);color:var(--hfg);font-size:20px;z-index:15;box-shadow:0 4px 14px #0004;display:none}#dj-atas.tampil{display:block}body:has(#timer:not([hidden])) #dj-atas{display:none}
.dj-dua .dj-kal{flex:0 0 72px}#dj-ringkas button,#dj-defisit button,#dj-minggu button,#dj-cadang button{width:100%;margin-top:10px;min-height:48px}
.dj-kotak{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:8px;margin-top:10px}.dj-kotak>div{background:var(--soft);border-radius:16px;padding:10px 4px;text-align:center;min-width:0}.dj-kotak b{display:block;font-size:20px;overflow-wrap:anywhere}.dj-kotak small{display:block;font-size:11px;color:var(--mut)}
.dj-bar{height:14px;border-radius:99px;background:var(--soft);overflow:hidden;margin-top:12px}.dj-bar i{display:block;height:100%;background:#22a07a}.dj-bar.lebih i{background:var(--acc)}
.dj-cek{display:flex;align-items:center;gap:10px;min-height:44px}.dj-cek input{width:22px;height:22px;flex:none;accent-color:#22a07a}
.dj-li{display:flex;align-items:center;gap:8px;border-top:1px solid var(--soft);padding:4px 0}.dj-li span{flex:1;min-width:0;overflow-wrap:anywhere}
.dj-dua{display:flex;gap:8px;align-items:flex-end;margin:8px 0}.dj-dua label{flex:1;min-width:0}
.dj-isian{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0;align-items:end}
main .dj-isian input,main .dj-isian select,main .dj-dua input,#dj-met,#dj-pal,#dj-ex{width:100%;box-sizing:border-box;min-width:0;min-height:44px;font-size:16px;margin:2px 0}
#dj-met{margin-top:8px}#dj-profil summary{min-height:36px;margin-top:10px;font-weight:700}
#dj-pakai,#dj-simpan,#dj-hitungan [data-badan]{width:100%;margin-top:10px;min-height:48px}
.dj-note{background:var(--soft);border-radius:14px;padding:10px 12px}
.dj-grafik{position:relative;display:flex;gap:6px;align-items:flex-end;height:130px;margin-top:12px}.dj-grafik>div{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}.dj-grafik b{font-size:10px;white-space:nowrap}.dj-grafik i{width:70%;border-radius:8px 8px 0 0;background:#22a07a}.dj-grafik i.lebih{background:var(--acc)}.dj-grafik span{height:18px;font-size:11px;color:var(--mut)}.dj-grafik s{position:absolute;left:0;right:0;border-top:2px dashed var(--fg);opacity:.4}`;
document.head.appendChild(css);

/* tombol balik ke atas */
const atas=document.createElement('button');atas.id='dj-atas';atas.textContent='↑';atas.setAttribute('aria-label',T('Balik ke atas','Back to top'));
atas.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(atas);
addEventListener('scroll',()=>atas.classList.toggle('tampil',scrollY>600),{passive:true});

/* Kartu ditambahkan sesudah isi halaman yang sudah ada; isi lama tidak diganti.
   Punya pasangan tidak diberi kartu apa pun (jaga.js menampilkan ringkasannya). */
function tempelDiet(){
 const tambah=(h,sesudah)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;if(sesudah)sesudah.after(e);else main.appendChild(e)};
 if(tab==='home')tambah(kartuRingkas(),main.querySelector('.h-grid'));
 else if(tab==='meal'){tambah(kartuDefisit(),main.querySelector('.c'));tambah(kartuBiasa())}
 else if(tab==='today')tambah(kartuGerak());
 else if(tab==='prog'){const o=main.querySelector('[data-pw].on');if(!o||+o.dataset.pw===who)tambah(kartuMinggu())}
 else if(tab==='set'){tambah(kartuHitung(),main.firstElementChild);tambah(kartuCadangan())}
 else return;
 pasang()}
const base=render;
render=function(){base();if(tab!=='set')pesan='';if(dimuat&&boleh())tempelDiet()};
})();
