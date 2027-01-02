/* Serasi dengan KaraHomes: warna, huruf, terang/gelap, satu pintu pulang, satu menu Atur (di KaraHomes),
   pintasan dari Beranda (?ke=), dan catat makan di tanggal yang sudah lewat. */
(()=>{
const T=(a,b)=>lang==='en'?b:a;
const diKH=location.pathname.startsWith('/fit');
const baca=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
/* bahasa dan tema mengikuti pengaturan KaraHomes */
if(diKH){const b=baca('bahasa');if(b==='id'||b==='en')lang=b;const t=baca('tema');theme=t==='gelap'?'dark':t==='terang'?'light':'';
 if(theme)document.documentElement.dataset.theme=theme;else delete document.documentElement.dataset.theme}
/* dibuka di dalam menu Atur KaraHomes: hanya isi pengaturannya */
const bingkai=diKH&&new URLSearchParams(location.search).has('atur')&&window.parent!==window;
const gelap=':root:root:root[data-theme="dark"]',terang=`--bg:#f6f5fb;--card:#fff;--fg:#1d1d2b;--mut:#66667a;--head:#0f6e58;--hfg:#fff;--acc:#d6452a;--soft:#eeecf7;--body:#dbd8ea;--di-acc:#fff;color-scheme:light`,
 malam=`--bg:#101016;--card:#1b1b24;--fg:#f3f2f8;--mut:#a6a4b8;--head:#17735d;--hfg:#fff;--acc:#ff7a5f;--soft:#2a2937;--body:#3e3c50;--di-acc:#111113;color-scheme:dark`;
const css=document.createElement('style');
css.textContent=`@font-face{font-family:Geist;src:url(vendor/geist.woff2) format('woff2');font-weight:100 900;font-display:swap}
:root:root:root{${terang}}
@media(prefers-color-scheme:dark){:root:root:root:not([data-theme="light"]){${malam}}}
${gelap}{${malam}}
body,button,input,select,textarea,h1,h2,h3,.big{font-family:Geist,system-ui,sans-serif}
.c,.h-w{border-radius:20px;box-shadow:none}button{border-radius:14px}button.on{color:var(--di-acc)}
.h-grid .h-w,.h-grid small,.h-grid em{color:inherit}
header{background:var(--bg);color:var(--fg);border-radius:0;padding:6px 16px 8px}header button{background:var(--soft);color:var(--fg)}header button.on{background:var(--acc);color:var(--di-acc)}header .big,.hero .big{color:var(--acc)}
.h-now .t{display:none}.h-now{margin-top:0}
button.h-check,div.h-check{min-height:130px;border-radius:22px;box-shadow:none;background:var(--head);color:var(--hfg)}.h-check small{color:var(--hfg)}.h-check.on{background:var(--acc);color:var(--di-acc)}.h-check.on small{color:var(--di-acc)}
.herocard.p0,.herocard.p1{background:linear-gradient(135deg,#0d5f73,#11795a)}
.ptitle{padding-top:4px}
:root:root #nav{left:12px;right:12px;max-width:460px;background:var(--card);border-radius:24px;padding:6px;gap:0;box-shadow:0 8px 26px #0003}
:root:root #nav button{color:var(--mut);background:none;border-radius:16px;border:0;width:auto;height:auto;margin:0;padding:6px 0;flex:1}
:root:root #nav button.on{color:var(--acc);background:var(--soft)}
#kh{display:inline-flex;align-items:center;gap:4px;margin:calc(env(safe-area-inset-top) + 10px) 12px 2px;padding:9px 14px;border-radius:30px;background:var(--card);color:var(--fg);text-decoration:none;font-weight:700;font-size:14px;box-shadow:0 2px 8px #0002}
#kh~header{padding-top:4px}a[aria-label="KaraHomes"]:not(#kh){display:none!important}
.mk-tgl{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap}.mk-tgl input{font-size:16px;padding:8px;border-radius:12px;border:1px solid var(--body);background:var(--bg);color:var(--fg);min-height:44px}
body.lihat main .mk-polos{display:none!important}
body.bingkai{padding:0;background:transparent}body.bingkai>header,body.bingkai>#nav,body.bingkai>#kh,body.bingkai>#timer,body.bingkai>#dj-atas,body.bingkai #st{display:none!important}
body.bingkai input:not([type=range]):not([type=checkbox]){border:1px solid var(--body);background:var(--bg);color:var(--fg)}
body.bingkai main{padding:0 14px 8px;max-width:620px}body.bingkai main>*:first-child{margin-top:0}body.bingkai .tampilan-fit{display:none}`;
document.head.appendChild(css);
if(diKH){const a=document.createElement('a');a.id='kh';a.href='/?rumah';a.textContent='‹ KaraHomes';document.body.prepend(a)}

/* makan: pilih tanggal lampau, dan catat tanpa angka */
function makan(){
 const atas=document.createElement('div');atas.className='c mk-tgl';
 atas.innerHTML=`<label for="mk-tgl"><b>${T('Tanggal','Date')}</b></label><input type="date" id="mk-tgl" max="${today}" value="${sel}">`;
 const st=$('st');if(st)st.after(atas);else main.prepend(atas);
 atas.querySelector('input').onchange=e=>{const v=e.target.value;if(/^\d{4}-\d\d-\d\d$/.test(v)&&v<=today&&v>='2000-01-01'){sel=v;draft=null;render()}};
 const q=$('q');if(!q||!boleh())return;
 const b=document.createElement('button');b.className='go mk-polos';b.hidden=true;b.style.marginTop='8px';$('res').before(b);
 const cek=()=>{const n=q.value.trim();b.hidden=!n;b.textContent=T('＋ Catat “','＋ Log “')+n.slice(0,60)+T('” (tanpa kalori)','” (no calories)')};
 q.addEventListener('input',cek);
 b.onclick=()=>{const n=q.value.trim().slice(0,60);if(!ready||!n)return;addMeals([{n,k:0,p:0}]);const y=scrollY;render();scrollTo(0,y)}}

const base=render;
render=function(){
 /* pengaturan hanya satu, di KaraHomes */
 if(bingkai){tab='set';if(aku!==null)who=aku}
 else if(diKH&&tab==='set'){tab='home';location.assign('/?atur');return}
 base();if(tab==='meal')makan();
 if(bingkai){const c=main.querySelector('[data-theme-btn]');if(c)c.closest('.c').classList.add('tampilan-fit');
  const u=[...main.querySelectorAll('button')].find(b=>/Ulangi tur|Take the tour/.test(b.textContent));if(u)u.onclick=()=>window.parent.location.assign('/fit/?ke=tur')}};

/* pintasan dari Beranda KaraHomes */
if(bingkai){document.body.classList.add('bingkai');
 const tinggi=()=>window.parent.postMessage({fitTinggi:Math.ceil(main.getBoundingClientRect().bottom)+12},location.origin);
 new ResizeObserver(tinggi).observe(main);new MutationObserver(tinggi).observe(main,{childList:true,subtree:true,attributes:true})}
const ke=new URLSearchParams(location.search).get('ke');
if(['today','meal','prog','tutor','home'].includes(ke)){/* alamat dibiarkan: di app ini nama "history" dipakai fungsi riwayat beban */sel=today;
 if(ke==='tutor'){tab='home';render();const b=$('tutor');if(b)b.click()}else{tab=ke;if(ke==='prog')sWho=who;render()}}
else render();
})();
