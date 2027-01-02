/* Catatan pasangan: bisa dilihat, tidak bisa diubah. Tombol isi disembunyikan, isian dikunci. */
(()=>{
const T=(a,b)=>lang==='en'?b:a;
const TULIS=['#cin','#cout','#cundo','[data-h="in"]','[data-h="out"]','[data-pt]','#ptnote','#ptread','#ptsave','[data-prm]','[data-geo]','[data-qopen]','[data-mood]',
 '[data-rep]','[data-ok]','[data-swap]','[data-sets]','[data-del]','[data-change]','[data-undo]','[data-hide]','[data-unhide]','[data-c]','[data-card]','#picker','#fin','#wend','[data-rt]',
 '[data-water]','[data-copy]','[data-addto]','[data-mdel]','[data-menu]','#addbox','#addb','[data-bdel]',
 '[data-step]','[data-ch]','[data-acc]','#h-bot','[data-band]','[data-reset]','.h-rest','[data-rreset]','#tempat','#mulaimode'].map(s=>'body.lihat main '+s).join(',');
const css=document.createElement('style');css.textContent=TULIS+`{display:none!important}
.pasangan{display:flex;gap:12px;align-items:center;background:var(--card);border:2px dashed var(--acc);border-radius:22px;padding:12px 16px;margin:12px 0}.pasangan span{font-size:26px}.pasangan b,.pasangan small{display:block}.pasangan small{color:var(--mut)}.pasangan a{color:var(--acc)}
body.lihat main input[data-f],body.lihat main input[data-note],body.lihat main #h-name{opacity:.75;pointer-events:none}`;
document.head.appendChild(css);
/* Punya pasangan cukup ringkasan: hari yang dipilih dan minggunya, tanpa daftar rincian. */
function ringkas(){const s=tab==='home'?today:sel,l=logs[key(s)]||{},c=l.clock||{},m=l.meals||[],p=planFor(s),sen=add(s,-((dt(s).getDay()+6)%7));
 const set=x=>Object.entries(x.ex||{}).reduce((t,[id,a])=>t+(id==='walk'?0:a.filter(v=>v&&v.ok).length),0),fmt=n=>Math.round(n).toLocaleString(loc());
 const minggu=[0,1,2,3,4,5,6].map(i=>logs[key(add(sen,i))]||{}),kotak=a=>`<div class="macros" style="display:grid;grid-template-columns:repeat(${a.length%3?4:3},1fr);gap:12px 8px;margin-top:10px">${a.map(([v,n])=>`<div><b>${v}</b><small>${n}</small></div>`).join('')}</div>`;
 return `<div class="c"><b>${s===today?T('Hari ini','Today'):dt(s).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'short'})}</b><br><small>${p?esc(p[0]):T('Istirahat','Rest')} · ${c.in?T('masuk ','in ')+hm(c.in)+(c.out?T(', selesai ',', out ')+hm(c.out):''):T('belum check-in','not checked in')}</small>
 ${kotak([[set(l),'set'],[fmt(vol(l))+' kg','volume'],[mins(c),T('menit','minutes')],[fmt(sum(m,'k')),'kkal'],[fmt(sum(m,'p'))+' g','protein'],[l.water||0,T('gelas air','cups of water')]])}</div>
 <div class="c"><b>${T('Minggu ini','This week')}</b>${kotak([[minggu.filter(x=>x.clock&&x.clock.in).length,T('hari latihan','training days')],[minggu.reduce((t,x)=>t+mins(x.clock),0),T('menit','minutes')],[minggu.reduce((t,x)=>t+set(x),0),'set'],[fmt(minggu.reduce((t,x)=>t+vol(x),0))+' kg','volume']])}</div>`}
const base=render;
render=function(){base();
 // Progres punya pemilih orang sendiri (who2): milik pasangan tanpa daftar gerakan.
 const o=main.querySelector('[data-pw].on');
 if(dimuat&&tab==='prog'&&!boleh(o?+o.dataset.pw:who))main.querySelectorAll('[data-ex2]').forEach(e=>e.closest('.c').style.display='none');
 const kunci=dimuat&&!boleh();document.body.classList.toggle('lihat',kunci);if(!kunci)return;
 if(tab==='home'||tab==='today'||tab==='meal')main.innerHTML=ringkas();
 // Pengaturan: sembunyikan profil, target, dan program milik pasangan. Pengaturan HP ini tetap ada.
 if(tab==='set'){main.querySelectorAll('[data-step]').forEach(e=>{const k=e.closest('.h-w').parentElement;k.style.display='none'});
  main.querySelectorAll('.c.ex,details').forEach(e=>{const k=e.closest('.c');k.style.display='none';if(k.matches('.ex')&&k.nextElementSibling&&!k.nextElementSibling.matches('.ex')&&!k.nextElementSibling.querySelector('input,button'))k.nextElementSibling.style.display='none'})}
 main.querySelectorAll('input[data-f],input[data-note],#h-name,[data-st],[data-more],#move').forEach(e=>e.disabled=true);
 const d=document.createElement('div');d.className='pasangan';d.setAttribute('role','status');const n=esc(NM[who]);
 const hi=head.querySelector('.h-hi');if(hi)hi.textContent=NM[who];
 d.innerHTML=aku===null?`<span>🔒</span><div><b>${T('Di sini hanya bisa dilihat','View only here')}</b><small>${T('Catat latihan lewat KaraHomes, setelah login: ','Log your workouts in KaraHomes, after signing in: ')}<a href="https://karahomes.pages.dev/">karahomes.pages.dev</a></small></div>`
  :`<span>👀</span><div><b>${T('Ringkasan '+n,n+'’s summary')}</b><small>${T('Kamu bisa lihat, tapi hanya '+n+' yang bisa mengisi.','You can look, but only '+n+' can edit.')}</small></div>`;
 if(tab!=='sum'&&tab!=='arena'&&tab!=='prog'&&tab!=='ex')main.prepend(d)};
render();
})();
