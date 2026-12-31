/* Catatan pasangan: bisa dilihat, tidak bisa diubah. Tombol isi disembunyikan, isian dikunci. */
(()=>{
const T=(a,b)=>lang==='en'?b:a;
const TULIS=['#cin','#cout','#cundo','[data-h="in"]','[data-h="out"]','[data-pt]','#ptnote','#ptread','#ptsave','[data-prm]','[data-geo]','[data-qopen]','[data-mood]',
 '[data-ok]','[data-swap]','[data-sets]','[data-del]','[data-change]','[data-undo]','[data-hide]','[data-unhide]','[data-c]','[data-card]','#picker','#fin','#wend','[data-rt]',
 '[data-water]','[data-copy]','[data-addto]','[data-mdel]','[data-menu]','#addbox','#addb','[data-bdel]',
 '[data-step]','[data-ch]','[data-band]','[data-reset]','.h-rest','[data-rreset]'].map(s=>'body.lihat main '+s).join(',');
const css=document.createElement('style');css.textContent=TULIS+`{display:none!important}
.pasangan{display:flex;gap:12px;align-items:center;background:var(--card);border:2px dashed var(--acc);border-radius:22px;padding:12px 16px;margin:12px 0}.pasangan span{font-size:26px}.pasangan b,.pasangan small{display:block}.pasangan small{color:var(--mut)}.pasangan a{color:var(--acc)}
body.lihat main input[data-f],body.lihat main input[data-note],body.lihat main #h-name{opacity:.75;pointer-events:none}`;
document.head.appendChild(css);
const base=render;
render=function(){base();const kunci=dimuat&&!boleh();document.body.classList.toggle('lihat',kunci);if(!kunci)return;
 main.querySelectorAll('.ask,.h-rest,.h-bands').forEach(e=>{const k=e.matches('.ask')?e:e.matches('.h-rest')?e.parentElement:e.previousElementSibling;if(k)k.style.display='none'});
 main.querySelectorAll('[data-card],#move').forEach(e=>{const k=e.closest('details,.c');if(k&&!k.querySelector('.set,.ex,input[data-f]'))k.style.display='none'});
 main.querySelectorAll('.c').forEach(k=>{if(!k.innerText.trim()&&!k.querySelector('svg,img,canvas,input'))k.style.display='none'});
 main.querySelectorAll('input[data-f],input[data-note],#h-name,[data-st],[data-more],#move').forEach(e=>e.disabled=true);
 const d=document.createElement('div');d.className='pasangan';d.setAttribute('role','status');const n=esc(NM[who]),c=(logs[key(today)]||{}).clock;
 const masuk=tab!=='home'?'':c&&c.in?`<small>${T('Hari ini masuk ','Checked in today at ')+hm(c.in)+(c.out?T(', selesai ',', out at ')+hm(c.out):'')}</small>`:`<small>${T('Hari ini belum check-in.','Not checked in today.')}</small>`;
 const hi=head.querySelector('.h-hi');if(hi)hi.textContent=NM[who];
 d.innerHTML=aku===null?`<span>🔒</span><div><b>${T('Di sini hanya bisa dilihat','View only here')}</b><small>${T('Catat latihan lewat KaraHomes, setelah login: ','Log your workouts in KaraHomes, after signing in: ')}<a href="https://karahomes.pages.dev/">karahomes.pages.dev</a></small></div>`
  :`<span>👀</span><div><b>${T('Catatan '+n,n+'’s log')}</b><small>${T('Kamu bisa lihat, tapi hanya '+n+' yang bisa mengisi.','You can look, but only '+n+' can edit.')}</small>${masuk}</div>`;
 if(tab!=='sum'&&tab!=='arena'&&tab!=='prog'&&tab!=='ex')main.prepend(d)};
render();
})();
