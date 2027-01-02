/* Mode latihan satu gerakan per layar, kesalahan umum + video, tombol Gym/Rumah, rencana seminggu, tutor gerakan.
   Catatan set tetap ditulis lewat baris set di halaman Latihan, jadi sinkron dan izin edit tidak berubah. */
(()=>{
const T=(a,b)=>lang==='en'?b:a,loc=()=>lang==='en'?'en-GB':'id-ID';
const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};

/* [3 kesalahan Indonesia], [3 English]; dipisah titik koma */
const SALAH={
goblet:['Tumit terangkat;Lutut masuk ke dalam;Dada jatuh ke depan','Heels lifting;Knees caving in;Chest dropping'],
squat:['Lutut masuk ke dalam;Punggung bawah membulat di bawah;Turun terlalu dangkal','Knees caving in;Lower back rounding at the bottom;Cutting depth short'],
rdl_db:['Punggung membulat;Jadi jongkok karena lutut ditekuk terlalu dalam;Beban menjauh dari kaki','Rounding your back;Squatting it by bending the knees too much;Letting the weight drift forward'],
rdl_bb:['Punggung membulat;Bar menjauh dari paha;Memaksa turun melewati batas lentur','Rounding your back;Bar drifting from your thighs;Forcing past your flexibility'],
legpress:['Pinggul terangkat dari sandaran;Lutut dikunci di atas;Lutut masuk ke dalam','Hips lifting off the pad;Locking your knees;Knees caving in'],
legcurl:['Beban diayun;Pinggul ikut terangkat;Kembali terlalu cepat','Swinging the weight;Hips lifting;Returning too fast'],
calf:['Gerak setengah-setengah;Memantul di bawah;Lutut ikut menekuk','Half range;Bouncing at the bottom;Bending the knees'],
deadbug:['Punggung bawah terangkat dari lantai;Gerak terburu-buru;Menahan napas','Lower back leaving the floor;Rushing;Holding your breath'],
plank:['Pinggul turun;Pantat terlalu tinggi;Menahan napas','Hips sagging;Butt too high;Holding your breath'],
bench_db:['Siku terbuka 90 derajat;Pantat terangkat dari bangku;Dumbel dibenturkan di atas','Elbows flared to 90 degrees;Butt leaving the bench;Clanging the dumbbells'],
bench_bb:['Bar dipantulkan di dada;Siku terbuka lebar;Tanpa pengaman atau spotter','Bouncing off your chest;Flaring your elbows;No spotter or safety pins'],
cablerow:['Badan mengayun ke belakang;Bahu naik ke telinga;Punggung membulat','Swinging your torso;Shrugging;Rounding your back'],
pulldown:['Menarik ke belakang leher;Badan mengayun;Hanya memakai tangan, punggung tidak bekerja','Pulling behind the neck;Swinging;Arms doing all the work'],
press_db:['Punggung melengkung;Siku terlalu ke belakang;Dumbel turun terlalu dangkal','Arching your back;Elbows too far back;Not lowering enough'],
press_bb:['Punggung melengkung;Bar didorong melengkung ke depan;Lutut ikut mendorong','Arching your back;Bar drifting forward;Using your knees'],
lateral:['Beban terlalu berat lalu diayun;Bahu naik ke telinga;Tangan lebih tinggi dari bahu','Too heavy and swinging;Shrugging;Raising above shoulder height'],
facepull:['Siku turun;Badan condong ke belakang;Beban terlalu berat','Elbows dropping;Leaning back;Too heavy'],
pushdown:['Siku maju mundur;Badan menekan dengan berat tubuh;Tidak diluruskan penuh','Elbows moving;Leaning your weight on it;Not locking out'],
hammer:['Badan mengayun;Siku maju;Turun terlalu cepat','Swinging;Elbows drifting forward;Dropping too fast'],
thrust_db:['Punggung melengkung di atas;Kaki terlalu jauh atau terlalu dekat;Pinggul tidak naik penuh','Arching at the top;Feet too far or too close;Not reaching full hip height'],
thrust_bb:['Punggung melengkung di atas;Mendorong pakai ujung kaki;Bar tanpa bantalan','Arching at the top;Pushing through your toes;No bar pad'],
split:['Lutut depan masuk ke dalam;Langkah terlalu pendek;Badan condong jauh','Front knee caving in;Stance too short;Leaning far forward'],
legext:['Menendang beban;Pantat terangkat;Turun dijatuhkan','Kicking the weight;Butt lifting;Dropping the weight'],
backext:['Melengkung berlebihan di atas;Gerak mengayun;Leher mendongak','Over-arching at the top;Swinging;Craning your neck'],
abduct:['Beban dihentak;Badan mengayun;Kembali tanpa ditahan','Jerking the weight;Rocking your torso;No control on the way back'],
adduct:['Beban dihentak;Buka terlalu lebar sampai nyeri;Kembali tanpa ditahan','Jerking the weight;Opening until it hurts;No control on the way back'],
sideplank:['Pinggul turun;Badan berputar ke depan;Bahu tidak di atas siku','Hips sagging;Rolling forward;Shoulder not over elbow'],
row_db:['Badan ikut memutar;Punggung membulat;Dumbel ditarik ke dada, bukan pinggul','Twisting your torso;Rounding your back;Pulling to your chest, not hip'],
row_bb:['Punggung membulat;Badan naik turun;Menarik dengan hentakan','Rounding your back;Bobbing up and down;Jerking the bar'],
incline:['Bangku terlalu tegak;Siku terbuka lebar;Pantat terangkat','Bench too steep;Elbows flared;Butt lifting'],
straight:['Siku ditekuk banyak;Badan ikut mendorong;Bahu naik','Bending the elbows a lot;Using body weight;Shrugging'],
reardelt:['Bahu naik;Beban diayun;Dada lepas dari sandaran','Shrugging;Swinging;Chest leaving the pad'],
curl:['Badan mengayun;Siku maju;Pergelangan menekuk','Swinging;Elbows drifting forward;Bending the wrists'],
triext:['Siku melebar;Punggung melengkung;Gerak setengah-setengah','Elbows flaring;Arching your back;Half range'],
birddog:['Pinggul miring;Punggung melengkung;Gerak terlalu cepat','Hips tilting;Arching your back;Rushing'],
mountain:['Pinggul naik turun;Bahu di belakang tangan;Napas ditahan','Hips bouncing;Shoulders behind hands;Holding your breath'],
superman:['Mengangkat terlalu tinggi;Leher mendongak;Dihentak','Lifting too high;Craning your neck;Jerking up'],
bridge:['Punggung bawah melengkung;Mendorong pakai ujung kaki;Lutut melebar','Arching your lower back;Pushing through toes;Knees splaying'],
bwsquat:['Tumit terangkat;Lutut masuk ke dalam;Punggung membulat','Heels lifting;Knees caving in;Rounding your back'],
pushup:['Pinggul turun;Siku terbuka 90 derajat;Turun setengah saja','Hips sagging;Elbows flared to 90 degrees;Half reps'],
invrow:['Pinggul turun;Meja atau bar tidak kokoh;Leher maju duluan','Hips sagging;Unstable table or bar;Leading with your neck'],
lunge:['Lutut depan masuk ke dalam;Langkah terlalu pendek;Lutut belakang menghantam lantai','Front knee caving in;Step too short;Banging the back knee'],
dips:['Bahu naik ke telinga;Turun terlalu dalam sampai bahu nyeri;Bangku bisa bergeser','Shoulders shrugging;Going too deep for your shoulders;Bench that can slide'],
sumo:['Lutut masuk ke dalam;Tumit terangkat;Dada jatuh ke depan','Knees caving in;Heels lifting;Chest dropping'],
slrdl:['Pinggul terbuka ke samping;Punggung membulat;Terburu-buru sampai goyah','Hips opening to the side;Rounding your back;Rushing and wobbling'],
slbridge:['Pinggul miring;Punggung melengkung;Mendorong pakai ujung kaki','Hips tilting;Arching your back;Pushing through toes'],
calfbw:['Memantul di bawah;Gerak setengah-setengah;Tidak berpegangan','Bouncing;Half range;Not holding on'],
pike:['Pinggul turun jadi push up biasa;Siku melebar;Kepala dihentak ke lantai','Hips dropping into a push up;Elbows flaring;Dropping your head'],
ytw:['Leher mendongak;Dihentak;Bahu naik ke telinga','Craning your neck;Jerking;Shrugging'],
walk:['Pegangan di treadmill;Langsung cepat tanpa pemanasan;Badan membungkuk','Holding the rails;Starting fast;Hunching over']};
const salah=id=>{const s=SALAH[id];return s?`<ul class="salah">${s[lang==='en'?1:0].split(';').map(x=>`<li>${x}</li>`).join('')}</ul>`:''};
/* video peragaan: judul dicocokkan lewat hasil pencarian; belum ditonton satu per satu */
const VID=Object.fromEntries(`goblet JO7D6GJ98wY,squat VCYWKVzbZZk,rdl_db hQgFixeXdZo,rdl_bb u87dwyD3EL0,legpress oB3lpMSis_4,legcurl xeqEeB2MHLQ,calf OMUvfMZOcSA,deadbug bxn9FBrt4-A,plank BQu26ABuVS0,bench_db EPsJ9cH9o_c,bench_bb 5jEF2kIHFVs,cablerow f_r95UajQcg,pulldown AKl1em_pH_c,press_db 8kwDkC8JhdY,press_bb GlyABLsPk-Q,lateral Y29xKcze8Ik,facepull 4CXhdbWOdzQ,pushdown npoEt19F3Mk,hammer CFBZ4jN1CMI,thrust_db nIkB9vckPHU,thrust_bb mvBTGx5zu5I,split 8pDBvazC5fc,legext F1JfmctnmTE,backext 7Z-FQ_yA7uM,abduct tOnkiD59rp0,adduct cdTjlQ_IFqk,sideplank oEs8ZvVDOzI,row_db VLP1J20SPO4,row_bb YcK7pyFXmWk,incline sDPAGS5n9bw,straight o6LIKji8TCk,reardelt p4JYxOddrQk,curl dIAxyJimXnA,triext hzALkeq748Y,birddog ZdAHe9_HeEw,mountain re3dtmzGCOc,superman z6PJMT2y8GQ,bridge n6JiF2jp2Ns,bwsquat RClKKQqsvXA,pushup zF0jbubK_jU,invrow Ckq4AocVupo,lunge 94AXT7D3bKY,dips zSzrmJhVseY,sumo ksmxuw3JDbQ,slrdl g8Md52GzVpQ,slbridge mB8apVKUWr8,calfbw rbvyXV1uHhY,pike XckEEwa1BPI,ytw 8gBSQQSqXTg,walk Ii71nAaRc_8,x_asspull smTsQQ1v8YY,x_assdip 8NDyPgEy84E,x_chest mlXTzUUR9AE,x_shoulder 266eBKCuJ3Q,x_pecdeck JYmszQs-mRs,x_bike MaI2Y9pLDJc,x_elliptical vzYYfLa_Azg,x_rower Hw4pt9oXu_o,x_stairs ST-5lD69XqU,x_armcircle RN40wyH6x9o,x_catcow IPEXJ4FHDXQ,x_hipflex YNGsJ6kA75U,x_hamstring 2s2t3mEYZNo,x_figure4 -yloJOa1x1I,x_chestopen YAtrTy1C2Fs,x_lat D6CAdPeUgQo`.split(',').map(x=>x.split(' ')));
const nama=id=>(E[id]||EXTRA[id]||{}).n||'';
const video=id=>{if(!E[id]&&!EXTRA[id]||id.startsWith('c_'))return'';const cari=`https://www.youtube.com/results?search_query=${encodeURIComponent(nama(id).replace(/\(.*?\)/g,'').trim()+' proper form')}`,a=(u,t,k)=>`<a class="${k}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
 return VID[id]?a('https://www.youtube.com/watch?v='+VID[id],'▶ '+T('Tonton peragaannya (YouTube)','Watch a demo (YouTube)'),'vid')+a(cari,T('Cari video lain','Find other videos'),'lain'):a(cari,'▶ '+T('Cari videonya di YouTube','Find videos on YouTube'),'vid')};

/* ---- tutor: gerakan yang hanya untuk dipelajari (tidak masuk catatan latihan) ---- */
/* [id, nama, jenis, otot, cara id, cara en, salah id, salah en] */
const EXTRA=Object.fromEntries([
['x_asspull','Assisted Pull-Up','mesin','back bi','Pilih beban bantuan (makin besar makin ringan). Berlutut di bantalan, tarik sampai dagu melewati pegangan, turun pelan.','Pick the assistance weight (more is easier). Kneel on the pad, pull until your chin clears the handles, lower slowly.','Badan mengayun;Bahu naik ke telinga;Turun dijatuhkan','Swinging;Shrugging;Dropping down'],
['x_assdip','Assisted Dip','mesin','tri chest','Pilih beban bantuan, berlutut di bantalan. Turunkan sampai siku sekitar 90 derajat, dorong naik.','Pick the assistance weight and kneel on the pad. Lower to about 90 degrees at the elbow, press up.','Turun terlalu dalam;Bahu naik;Siku melebar','Going too deep;Shrugging;Elbows flaring'],
['x_chest','Chest Press (Mesin)','mesin','chest tri','Atur kursi sampai pegangan setinggi dada. Dorong ke depan tanpa mengunci siku, kembali pelan.','Set the seat so the handles are at chest height. Press without locking your elbows, return slowly.','Kursi terlalu rendah atau tinggi;Punggung lepas dari sandaran;Siku dikunci','Seat too low or high;Back leaving the pad;Locking elbows'],
['x_shoulder','Shoulder Press (Mesin)','mesin','sho tri','Atur kursi sampai pegangan setinggi bahu. Dorong ke atas, turunkan pelan.','Set the seat so the handles are at shoulder height. Press up, lower slowly.','Punggung melengkung;Bahu naik;Turun terlalu cepat','Arching your back;Shrugging;Dropping fast'],
['x_pecdeck','Pec Deck (Chest Fly Mesin)','mesin','chest','Punggung menempel, siku sedikit ditekuk. Satukan tangan di depan dada, buka pelan.','Back on the pad, elbows soft. Bring your hands together in front of your chest, open slowly.','Membuka terlalu jauh;Bahu maju;Beban dihentak','Opening too far;Shoulders rolling forward;Jerking the weight'],
['x_bike','Sepeda Statis','kardio','quad ham calf','Tinggi sadel setinggi pinggul saat berdiri di sampingnya. Kayuh santai dulu, lalu atur beban.','Set the saddle at hip height when standing beside it. Start easy, then add resistance.','Sadel terlalu rendah;Bertumpu di tangan;Beban terlalu berat dari awal','Saddle too low;Leaning on your hands;Too much resistance at the start'],
['x_elliptical','Elliptical','kardio','quad glute calf','Naik sambil pegang pegangan diam. Gerakkan kaki halus, badan tegak, baru pakai pegangan gerak.','Step on holding the fixed handles. Move smoothly with a tall torso, then use the moving handles.','Membungkuk;Bertumpu di pegangan;Hanya ujung kaki yang menapak','Hunching;Leaning on the handles;Staying on your toes'],
['x_rower','Rowing Machine','kardio','back quad glute','Urutan tarik: dorong kaki, condongkan badan sedikit ke belakang, baru tarik tangan. Kembali dengan urutan terbalik.','Drive with your legs, lean back slightly, then pull with your arms. Reverse the order on the way back.','Menarik pakai tangan dulu;Punggung membulat;Terburu-buru saat kembali','Pulling with arms first;Rounding your back;Rushing the return'],
['x_stairs','Stair Climber','kardio','quad glute calf','Mulai dari kecepatan rendah, injak penuh, badan tegak. Pegangan hanya untuk keseimbangan.','Start slow, step with your whole foot, stand tall. Use the rails only for balance.','Bertumpu di pegangan;Jinjit;Membungkuk','Leaning on the rails;Tiptoeing;Hunching'],
['x_armcircle','Arm Circles','regang','sho','Tangan lurus ke samping, putar kecil lalu makin besar, ke depan dan ke belakang.','Arms out to the sides, make small then bigger circles, forwards and backwards.','Bahu naik;Putaran terlalu cepat;Punggung melengkung','Shrugging;Circling too fast;Arching your back'],
['x_catcow','Cat-Cow','regang','low back abs','Merangkak, lengkungkan punggung ke atas, lalu turunkan perut perlahan sambil bernapas.','On all fours, round your back up, then let your belly sink, moving with your breath.','Gerak terburu-buru;Leher dipaksa;Menahan napas','Rushing;Forcing your neck;Holding your breath'],
['x_hipflex','Hip Flexor Stretch (berlutut)','regang','quad','Satu lutut di lantai, kaki lain di depan. Dorong pinggul maju sambil menekan bokong, tahan 30 detik.','One knee down, other foot forward. Push your hips forward while squeezing the glute, hold 30 seconds.','Punggung melengkung;Lutut depan jauh melewati kaki;Memantul','Arching your back;Front knee far past the foot;Bouncing'],
['x_hamstring','Hamstring Stretch (berdiri)','regang','ham','Tumit di depan, kaki lurus, condongkan badan dari pinggul sampai terasa tertarik, tahan 30 detik.','Heel forward with a straight leg, hinge from the hips until you feel a stretch, hold 30 seconds.','Punggung membulat;Memantul;Memaksa sampai nyeri','Rounding your back;Bouncing;Pushing into pain'],
['x_figure4','Figure 4 Stretch','regang','glute','Telentang, pergelangan kaki di atas lutut seberang, tarik paha ke dada, tahan 30 detik per sisi.','Lie on your back, ankle over the opposite knee, pull the thigh to your chest, hold 30 seconds per side.','Kepala dan bahu terangkat;Lutut dipaksa;Menahan napas','Head and shoulders lifting;Forcing the knee;Holding your breath'],
['x_chestopen','Chest Stretch (kusen pintu)','regang','chest sho','Lengan bawah di kusen pintu, maju satu langkah sampai dada terasa tertarik, tahan 30 detik.','Forearm on a door frame, step forward until your chest stretches, hold 30 seconds.','Bahu naik;Punggung melengkung;Memaksa sampai nyeri','Shrugging;Arching your back;Pushing into pain'],
['x_lat','Lat Stretch','regang','back','Pegang tiang atau meja, dorong pinggul ke belakang, dada turun, tahan 30 detik.','Hold a post or table, push your hips back and let your chest drop, hold 30 seconds.','Punggung membulat;Bahu tegang;Memantul','Rounding your back;Tense shoulders;Bouncing']
].map(a=>[a[0],{n:a[1],jenis:a[2],m:a[3].split(' ').filter(k=>k!=='back'||a[0]!=='x_catcow'),cara:[a[4],a[5]],salah:[a[6],a[7]]}]));
/* ---- peragaan gerakan tutor (mesin, kardio, peregangan) ---- */
const mesin=(x,y)=>Q(x,y,16,182-y,'#8a93a6'),pegang=J=>C(J.w1,5,'#59647a');
d('x_asspull',{h:[112,112],t:2,f:[84,164],fa:150,m:[122,18]},{h:[112,88],f:[86,140],m:[124,26]},J=>({back:L([[122,14],[160,14],[160,182]],'#8a93a6',6)+Q(J.h[0]-34,J.h[1]+50,40,8),front:L([[110,J.w1[1]],[140,J.w1[1]]],'#59647a',5)}));
d('x_assdip',{h:[112,104],t:10,f:[84,156],fa:150,m:[118,104],eb:1},{h:[112,126],t:16,f:[84,176]},J=>({back:L([[120,106],[164,106],[164,182]],'#8a93a6',6)+Q(J.h[0]-34,J.h[1]+50,40,8),front:L([[102,106],[136,106]],'#59647a',5)}));
d('x_chest',{h:[92,140],t:-6,f:[134,175],m:[108,104],eb:1},{m:[138,96]},J=>({back:seat(92,140)+L([[74,84],[82,140]],'#8a93a6',10),front:pegang(J)+L([J.w1,[178,150]],'#8a93a6',3)}));
d('x_shoulder',{h:[100,140],t:-3,f:[140,175],m:[116,86]},{m:[108,40]},J=>({back:seat(100,140)+L([[82,82],[90,140]],'#8a93a6',10),front:pegang(J)+L([J.w1,[62,150]],'#8a93a6',3)}));
const pec={hy:132,sy:84,f:[136,176],k:[137,140]};
d('x_pecdeck',{...pec,m:[176,82],e:[163,92]},{m:[127,82],e:[150,96]},J=>({back:Q(98,74,44,66,'#8a93a655')+Q(92,136,56,9),front:C(J.w0,5,'#59647a')+C(J.w1,5,'#59647a')}),'front');
const roda=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#8a93a6" stroke-width="5"/>`;
d('x_bike',{h:[92,112],t:38,f:[118,164],g:[142,140],m:[150,104]},{f:[142,140],g:[118,164]},J=>({back:roda(130,152,20)+L([[92,124],[130,152],[152,104]],'#8a93a6',6)+Q(76,118,30,7),front:C(J.w1,5,'#59647a')}));
d('x_elliptical',{h:[112,98],t:10,f:[136,168],g:[90,158],m:[152,74],n:[118,92]},{f:[90,158],g:[136,168],m:[118,92],n:[152,74]},J=>({back:roda(64,160,18)+L([[64,160],[196,170]],'#8a93a6',6)+mesin(172,80),front:L([J.w1,[170,170]],'#59647a',4)}));
d('x_rower',{h:[118,152],t:20,f:[164,158],fa:-70,m:[164,112]},{h:[84,152],t:-16,m:[92,126]},J=>({back:L([[40,168],[196,168]],'#8a93a6',7)+Q(J.h[0]-14,156,28,8),front:cable([204,140],J.w1)}));
d('x_stairs',{h:[112,90],t:12,f:[136,148],g:[100,172],m:[142,100]},{f:[100,172],g:[136,148]},J=>({back:L([[70,184],[100,184],[100,172],[136,172],[136,156],[170,156],[170,140],[196,140]],'#8a93a6',6),front:L([[120,110],[196,70]],'#59647a',4)}));
const pr={hy:96,f:[130,175]};
d('x_armcircle',{...pr,m:[188,40],e:[163,46]},{m:[186,66],e:[163,58]},null,'front');
d('x_catcow',{h:[92,132],t:104,f:[54,174],fa:180,m:[140,174],hd:28},{h:[92,130],t:78,hd:-30});
d('x_hipflex',{h:[104,126],t:-2,f:[146,174],g:[66,172],gb:1,gfa:180,m:[116,122]},{h:[118,130],t:-8,f:[150,174],m:[130,124]});
d('x_hamstring',{h:[104,100],t:10,f:[146,172],fa:-55,g:[104,175],m:[122,110]},{t:60,m:[140,132]});
d('x_figure4',{h:[116,166],t:-90,f:[150,130],g:[160,140],gb:-1,m:[120,150]},{f:[132,112],g:[142,122],m:[136,128]},()=>({back:Q(20,174,190,8)}));
d('x_chestopen',{...S,m:[92,50],eb:1},{h:[122,98],t:6,f:[140,175],g:[100,175],m:[90,52]},()=>({back:Q(74,16,10,168)}));
d('x_lat',{...S,m:[146,90]},{h:[92,106],t:80,m:[166,104]},()=>({back:Q(168,92,8,92)}));
for(const id in EXTRA)XM[id]=EXTRA[id].m;
const JENIS={mesin:['Mesin','Machine'],barbel:['Barbel','Barbell'],dumbel:['Dumbel','Dumbbell'],badan:['Beban badan','Bodyweight'],kardio:['Kardio','Cardio'],regang:['Peregangan','Stretch']};
const GOL={mesin:'legpress legcurl calf cablerow pulldown facepull pushdown legext abduct adduct straight reardelt triext',barbel:'squat rdl_bb bench_bb press_bb thrust_bb row_bb curl',dumbel:'goblet rdl_db bench_db press_db lateral hammer thrust_db split row_db incline',kardio:'walk'};
const jenis=id=>EXTRA[id]?EXTRA[id].jenis:Object.keys(GOL).find(j=>GOL[j].split(' ').includes(id))||'badan';
const OTOT={chest:['Dada','Chest'],sho:['Bahu','Shoulders'],bi:['Bisep','Biceps'],tri:['Trisep','Triceps'],abs:['Perut','Abs'],back:['Punggung','Back'],low:['Pinggang','Lower back'],glute:['Bokong','Glutes'],quad:['Paha depan','Quads'],ham:['Paha belakang','Hamstrings'],add:['Paha dalam','Inner thighs'],calf:['Betis','Calves']};
const otot=id=>((E[id]||EXTRA[id]).m||[]).map(m=>OTOT[m]?T(...OTOT[m]):'').filter(Boolean).join(', ');
const judul=id=>id==='walk'?T('Jalan incline di treadmill','Incline treadmill walk'):nama(id);
const semuaGerak=()=>[...Object.keys(E).filter(i=>!i.startsWith('c_')),...Object.keys(EXTRA)].sort((a,b)=>judul(a).localeCompare(judul(b)));
const gambarKecil=id=>frame(id,0)||`<span>${{mesin:'🏋️',kardio:'🏃',regang:'🧘'}[jenis(id)]||'💪'}</span>`;
let cariT='',saringT='';
const cocok=id=>{if(saringT&&jenis(id)!==saringT)return false;const teks=(judul(id)+' '+nama(id)+' '+T(...JENIS[jenis(id)])+' '+otot(id)).toLowerCase();return cariT.toLowerCase().split(/\s+/).every(k=>teks.includes(k))};
function tutor(){const box=buka(T('Tutor gerakan','Exercise tutor'));
 box.innerHTML=`<div class="atas"><button data-m="x" aria-label="${T('Tutup','Close')}">✕</button><span>📚 ${T('Tutor gerakan','Exercise tutor')}</span></div>
 <input class="txt" id="tcari" type="search" autocomplete="off" placeholder="${T('Cari nama atau otot, mis. dada','Search a name or muscle')}" value="${esc(cariT)}" aria-label="${T('Cari gerakan','Search exercises')}">
 <select id="tsaring" aria-label="${T('Jenis','Type')}"><option value="">${T('Semua jenis','All types')}</option>${Object.entries(JENIS).map(([k,v])=>`<option value="${k}"${saringT===k?' selected':''}>${T(...v)}</option>`).join('')}</select>
 <p class="mut" id="tjml" role="status"></p><div id="tdaftar"></div>`;
 const daftar=()=>{const a=semuaGerak().filter(cocok);box.querySelector('#tjml').textContent=a.length+T(' gerakan',' exercises');
  box.querySelector('#tdaftar').innerHTML=a.length?a.map(id=>`<button class="tr" data-t="${id}"><span class="g">${gambarKecil(id)}</span><span class="n"><b>${esc(judul(id))}</b><small>${T(...JENIS[jenis(id)])}</small></span><span class="v">›</span></button>`).join(''):`<div class="c">${T('Tidak ketemu. Coba kata lain atau pilih Semua jenis.','Nothing found. Try another word or All types.')}</div>`;
  box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const y=box.parentNode.scrollTop;rinci(b.dataset.t,y)})};
 box.querySelector('[data-m="x"]').onclick=tutup;
 box.querySelector('#tcari').oninput=e=>{cariT=e.target.value;daftar()};box.querySelector('#tsaring').onchange=e=>{saringT=e.target.value;daftar()};
 daftar()}
function rinci(id,y){const box=buka(judul(id)),x=EXTRA[id],n=lang==='en'?1:0,cara=x?x.cara[n]:(HOW[id]||[])[n],s=x?x.salah[n]:(SALAH[id]||[])[n];
 box.innerHTML=`<div class="atas"><button data-m="b" aria-label="${T('Kembali ke daftar','Back to the list')}">‹</button><span>${T(...JENIS[jenis(id)])}</span></div>
 <h2>${esc(judul(id))}</h2><div class="sasaran">${esc(otot(id))}</div>${frame(id,0)?`<div class="fig">${frame(id,0)}</div><small class="mut">${T('Warna merah = otot yang bekerja.','Red = working muscles.')}</small>`:''}
 <div class="c">${cara?`<b>${T('Cara melakukan','How to do it')}</b><p>${cara}</p>`:''}${s?`<b>${T('Kesalahan umum','Common mistakes')}</b><ul class="salah">${s.split(';').map(v=>`<li>${v}</li>`).join('')}</ul>`:''}${video(id)}</div>`;
 box.querySelector('[data-m="b"]').onclick=()=>{tutor();$('layar').scrollTop=y};
 const f=box.querySelector('.fig');if(f&&!still){const a=ms=>{if(!f.isConnected)return;f.innerHTML=frame(id,(1-Math.cos(ms/3200*2*Math.PI))/2);putar=requestAnimationFrame(a)};putar=requestAnimationFrame(a)}}

const tips=id=>(SALAH[id]?`<b>${T('Kesalahan umum','Common mistakes')}</b>${salah(id)}`:'')+video(id);

const baris=id=>[...main.querySelectorAll('.set')].filter(r=>r.dataset.ex===id);
const urutan=()=>[...new Set([...main.querySelectorAll('.set[data-ex]')].map(r=>r.dataset.ex))];
const tercentang=l=>Object.entries((l||{}).ex||{}).some(([id,a])=>id!=='walk'&&a.some(x=>x&&x.ok));

/* ---- layar penuh ---- */
let mode=null,jam=null,putar=0,lanjut=null;
function tutup(){const o=$('layar');if(o)o.remove();mode=null;clearInterval(jam);clearTimeout(lanjut);cancelAnimationFrame(putar);document.body.classList.remove('penuh')}
function buka(label){tutup();const o=el(`<div id="layar" role="dialog" aria-modal="true" aria-label="${label}"><div class="isi"></div></div>`);document.body.append(o);document.body.classList.add('penuh');return o.firstElementChild}

/* ---- mode latihan ---- */
function mulai(){if(!ready||!boleh())return;const ids=urutan();if(!ids.length)return;
 const belum=ids.findIndex(id=>baris(id).some(r=>!r.querySelector('[data-ok]').classList.contains('on')));
 const box=buka(T('Mode latihan','Workout mode'));mode={ids,i:Math.max(0,belum),w:who,s:sel,box};gambar();
 jam=setInterval(istirahat,250);
 if(!still){const a=ms=>{if(!mode)return;const f=mode.box.querySelector('.fig');if(f)f.innerHTML=frame(f.dataset.id,(1-Math.cos(ms/3200*2*Math.PI))/2);putar=requestAnimationFrame(a)};putar=requestAnimationFrame(a)}}
const sah=()=>mode&&ready&&who===mode.w&&sel===mode.s&&boleh()&&baris(mode.ids[mode.i]).length;
function istirahat(){if(!mode)return;const r=mode.box.querySelector('.jeda');if(!r)return;const s=Math.ceil((end-Date.now())/1000);r.hidden=!(s>0);if(s>0)r.querySelector('b').textContent=mmss(s)}
function gambar(){if(!mode)return;if(!sah())return tutup();const{ids,i,box}=mode,id=ids[i],e=E[id],rows=baris(id);if(!e||!rows.length)return tutup();
 const kg=rows[0].querySelector('[data-f="kg"]'),rep=rows[0].querySelector('[data-f="reps"]'),akhir=i===ids.length-1;
 box.innerHTML=`<div class="atas"><button data-m="x" aria-label="${T('Tutup','Close')}">✕</button><span>${T('Gerakan','Exercise')} ${i+1} ${T('dari','of')} ${ids.length}</span></div>
 <div class="ruas" aria-hidden="true">${ids.map((x,n)=>`<i class="${baris(x).every(r=>r.querySelector('[data-ok]').classList.contains('on'))?'d':''}${n===i?' k':''}"></i>`).join('')}</div>
 <h2>${esc(e.n)}</h2><div class="sasaran">${rows.length} × ${esc(rep.dataset.def)}${kg&&rep.dataset.kg?` · <b>${esc(rep.dataset.kg)} kg</b>`:''}</div>
 ${frame(id,0)?`<div class="fig" data-id="${esc(id)}">${frame(id,0)}</div>`:''}
 <div class="jeda" hidden role="timer"><span>${T('Istirahat','Rest')}</span><b></b><button data-m="+">+15</button><button data-m="skip">${T('Lewati','Skip')}</button></div>
 <div class="sets">${rows.map((r,n)=>{const k=r.querySelector('[data-f="kg"]'),p=r.querySelector('[data-f="reps"]'),on=r.querySelector('[data-ok]').classList.contains('on');
  return `<div class="baris${on?' on':''}"><span>${n+1}</span>${k?`<label><input data-n="${n}" data-g="kg" inputmode="decimal" value="${esc(k.value)}" placeholder="${esc(rep.dataset.kg||'')}"><small>kg</small></label>`:`<em>${T('tanpa beban','bodyweight')}</em>`}<label><input data-n="${n}" data-g="reps" inputmode="numeric" value="${esc(p.value)}" placeholder="${esc(p.dataset.def)}"><small>${id==='walk'?T('menit','min'):'rep'}</small></label><button data-ok2="${n}" aria-pressed="${on}" aria-label="${T('Selesai set','Finish set')} ${n+1}">✓</button></div>`}).join('')}</div>
 <div class="c">${HOW[id]?`<p>${HOW[id][lang==='en'?1:0]}</p>`:''}${tips(id)}</div>
 <div class="bawah"><button data-m="p" ${i?'':'disabled'}>‹ ${T('Sebelumnya','Back')}</button><button data-m="n" class="on">${akhir?T('Selesai','Finish'):T('Berikutnya','Next')+' ›'}</button></div>`;
 istirahat();
 box.querySelectorAll('[data-g]').forEach(inp=>inp.oninput=()=>{if(!sah())return tutup();const r=baris(id)[+inp.dataset.n].querySelector(`[data-f="${inp.dataset.g}"]`);r.value=inp.value;r.dispatchEvent(new Event('input'))});
 box.querySelectorAll('[data-ok2]').forEach(b=>b.onclick=()=>{if(!sah())return tutup();clearTimeout(lanjut);baris(id)[+b.dataset.ok2].querySelector('[data-ok]').click();const y=box.parentNode.scrollTop;gambar();box.parentNode.scrollTop=y;
  if(!akhir&&baris(id).every(r=>r.querySelector('[data-ok]').classList.contains('on')))lanjut=setTimeout(()=>{if(mode&&mode.i===i)pindah(1)},900)});
 const m=a=>box.querySelector(`[data-m="${a}"]`);
 m('x').onclick=()=>{tutup();segar()};
 m('+').onclick=()=>{rest(Math.max(0,(end-Date.now())/1000)+15);istirahat()};m('skip').onclick=()=>{stopRest();istirahat()};
 m('p').onclick=()=>pindah(-1);
 m('n').onclick=()=>{if(!akhir)return pindah(1);tutup();segar();const l=logs[key()]||{},w=$('wend');if(w&&l.clock&&l.clock.in)w.click()}}
function pindah(n){clearTimeout(lanjut);if(!mode)return;mode.i=Math.max(0,Math.min(mode.ids.length-1,mode.i+n));gambar();if(mode)mode.box.parentNode.scrollTop=0}
const segar=()=>{const y=scrollY;render();scrollTo(0,y)};

/* ---- rencana seminggu ---- */
function minggu(geser){const senin=add(monday(today),7*geser),box=buka(T('Rencana seminggu','Week plan')),tgl=s=>dt(s).toLocaleDateString(loc(),{day:'numeric',month:'short'});
 const w=week(senin);
 box.innerHTML=`<div class="atas"><button data-m="x" aria-label="${T('Tutup','Close')}">✕</button><span>${T('Rencana','Plan')} ${esc(NM[who])}</span></div>
 <div class="pilihm"><button data-m="p" aria-label="${T('Minggu sebelumnya','Previous week')}">‹</button><b>${tgl(senin)} – ${tgl(add(senin,6))}<small>${w>0?T('pekan ','week ')+w:T('percobaan','trial')}</small></b><button data-m="n" aria-label="${T('Minggu berikutnya','Next week')}">›</button></div>
 ${weekDays(senin).map(s=>{const p=planFor(s),it=list(s).filter(x=>E[x.id]),l=logs[key(s)]||{},pt=(PTW[week(s)]||[]).includes(dt(s).getDay()),sudah=l.done||(l.clock&&l.clock.in);
  const ringan=week(s)>0&&week(s)%12===0,set=it.reduce((t,x)=>{const e=E[x.id];return t+((l.sets||{})[x.id]||Math.max(1,e.s-(ringan&&e.s>1?1:0)-(l.check==='y'&&e.kg&&e.s>1?1:0))+((l.more||{}).set&&e.kg?1:0))},0);
  return `<button class="hari${s===today?' kini':''}" data-h="${s}"><span class="t">${DN[dt(s).getDay()]}<b>${dt(s).getDate()}</b></span><span class="n"><b>${p?esc(p[0]):it.length?T('Latihan tambahan','Extra training'):T('Istirahat','Rest')}</b><small>${it.length?it.length+T(' gerakan · ',' exercises · ')+set+' set':T('jalan santai boleh','an easy walk is fine')}${pt?' · PT':''}${l.home?' · 🏠':''}</small></span><span class="v">${sudah?'✓':'›'}</span></button>`}).join('')}`;
 box.querySelector('[data-m="x"]').onclick=tutup;
 box.querySelector('[data-m="p"]').onclick=()=>minggu(geser-1);box.querySelector('[data-m="n"]').onclick=()=>minggu(geser+1);
 box.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{tutup();sel=b.dataset.h;tab='today';draft=null;changing=null;render();scrollTo(0,0)})}

/* ---- tempel ke halaman ---- */
const tombolTutor=()=>{const b=el(`<button id="tutor" class="go">📚 ${T('Tutor gerakan','Exercise tutor')}</button>`);b.onclick=tutor;return b};
const tombolMinggu=()=>{const b=el(`<button id="rencana" class="go">🗓️ ${T('Rencana seminggu','Week plan')}</button>`);b.onclick=()=>minggu(Math.round((dt(monday(sel))-dt(monday(today)))/6048e5));return b};
function tempel(){
 if(tab==='home'){const a=main.querySelector('.h-today');if(a)a.after(tombolMinggu(),tombolTutor())}
 if(tab==='today'){const l=logs[key()]||{},pt=l.clock&&l.clock.pt,awal=main.querySelector('.set[data-ex]');
  const atas=[];
  if(!pt&&(planFor(sel)||awal)){const kunci=tercentang(l),t=el(`<div id="tempat" class="c"><div class="dua"><button data-r="0" class="${l.home?'':'on'}" aria-pressed="${!l.home}">🏋️ Gym</button><button data-r="1" class="${l.home?'on':''}" aria-pressed="${!!l.home}">🏠 ${T('Rumah','Home')}</button></div>${kunci?`<small>${T('Sudah ada set dicentang. Lepas centangnya dulu kalau mau ganti tempat.','A set is already ticked. Untick it to switch.')}</small>`:l.home?`<small>${T('Gerakan diganti versi tanpa alat gym. Untuk Inverted Row pakai meja yang kokoh.','Swapped to no-equipment moves. Use a sturdy table for Inverted Row.')}</small>`:''}</div>`);
   t.querySelectorAll('[data-r]').forEach(b=>{b.disabled=kunci;b.onclick=()=>{if(!ready||!boleh()||tercentang(logs[key()]))return;const[k,d]=dayDoc(sel);if(b.dataset.r==='1')d.home=true;else delete d.home;save(k);segar()}});atas.push(t)}
  if(awal&&sel<=today){const b=el(`<button id="mulaimode" class="go on">▶ ${T('Mode latihan (satu per satu)','Workout mode (one at a time)')}</button>`);b.onclick=mulai;atas.push(b)}
  atas.push(tombolMinggu(),tombolTutor());
  const st=$('st');if(st)st.after(...atas);else main.prepend(...atas);
  main.querySelectorAll('details[data-x]').forEach(d=>{const id=d.dataset.x;if(E[id]&&!d.querySelector('.salah,.vid')){const x=el(`<div class="tips">${tips(id)}</div>`),c=d.querySelector('.chips');if(x)c?c.before(x):d.append(x)}})}
 // halaman detail gerakan, tab cara melakukan
 if(tab==='ex'&&!main.querySelector('.raksasa')){const f=main.querySelector('.c [data-fig]');if(f&&E[f.dataset.fig])f.parentNode.append(el(`<div class="tips">${tips(f.dataset.fig)}</div>`))}}

const css=document.createElement('style');
css.textContent=`#rencana,#mulaimode{margin:6px 0;font-weight:700;border-radius:18px;min-height:48px}#rencana,#tutor{background:var(--card)}#tutor{margin:6px 0;font-weight:700;border-radius:18px;min-height:48px}
.lain{display:block;font-size:13px;color:var(--mut);padding:6px 0}#tsaring{margin-top:8px}
.tr{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border-radius:18px;padding:8px 12px;margin-top:8px}.tr .g{width:64px;height:54px;flex:none;background:#fdf1e7;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px}.tr .g svg{width:100%;height:100%}.tr .n{flex:1;min-width:0}.tr .n b,.tr .n small{display:block}.tr .v{flex:none;font-size:20px;color:var(--acc)}#mulaimode{background:var(--acc);color:#fff}
.dua{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dua button{min-height:44px}#tempat small{display:block;margin-top:8px}#tempat button:disabled{opacity:.55}
.salah{margin:6px 0;padding-left:20px}.vid{display:inline-block;margin:6px 0;color:var(--acc);font-weight:700;padding:6px 0}.tips{margin-top:8px}
body.penuh{overflow:hidden}#layar{position:fixed;inset:0;z-index:70;background:var(--bg);color:var(--fg);overflow-y:auto;overscroll-behavior:contain}
#layar .isi{max-width:620px;margin:auto;padding:calc(12px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom))}
#layar .atas{display:flex;align-items:center;gap:12px}#layar .atas button{width:44px;height:44px;padding:0;border-radius:50%;flex:none}#layar h2{font-size:24px;margin:12px 0 2px}
.ruas{display:flex;gap:4px;margin-top:12px}.ruas i{flex:1;height:6px;border-radius:3px;background:var(--body)}.ruas i.d{background:#228a74}.ruas i.k{background:var(--acc)}
#layar .sasaran{color:var(--mut)}#layar .sasaran b{color:var(--acc)}#layar .fig{max-width:300px;margin:10px auto}
.jeda{display:flex;align-items:center;gap:8px;border:2px solid var(--acc);border-radius:18px;padding:8px 12px;margin:10px 0;background:var(--card)}.jeda[hidden]{display:none}.jeda span{flex:1}.jeda b{font-size:26px;font-variant-numeric:tabular-nums}.jeda button{min-height:44px}
.baris{display:flex;align-items:center;gap:8px;margin-top:8px;background:var(--card);border-radius:16px;padding:8px 10px}.baris.on{background:#22a07a33}.baris>span{width:18px;flex:none;font-weight:700}
.baris label{flex:1;display:flex;align-items:center;gap:4px;min-width:0}.baris em{flex:1;font-style:normal;color:var(--mut);text-align:center}.baris input{width:100%;min-width:0;font-size:20px;text-align:center;padding:8px 2px;border-radius:10px;border:1px solid var(--body);background:var(--bg)}
.baris button{width:52px;height:48px;flex:none;font-size:20px}.baris.on button{background:#1f8a70;color:#fff}
#layar .bawah{position:sticky;bottom:0;display:grid;grid-template-columns:1fr 1.4fr;gap:8px;background:var(--bg);padding:10px 0 calc(6px + env(safe-area-inset-bottom))}#layar .bawah button{min-height:52px;font-weight:700}#layar .bawah button:disabled{opacity:.4}
.pilihm{display:flex;align-items:center;gap:8px;margin:14px 0;text-align:center}.pilihm b{flex:1;font-size:18px}.pilihm small{display:block;font-weight:400}.pilihm button{width:44px;height:44px;padding:0;font-size:22px}
.hari{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border:2px solid transparent;border-radius:18px;padding:10px 12px;margin-top:8px}.hari.kini{border-color:var(--acc)}.hari .t{width:38px;flex:none;text-align:center;font-size:12px;color:var(--mut)}.hari .t b{display:block;font-size:20px;color:var(--fg)}.hari .n{flex:1;min-width:0}.hari .n b,.hari .n small{display:block}.hari .v{flex:none;font-size:20px;color:var(--acc)}`;
document.head.appendChild(css);
const base=render;
render=function(){base();tempel()};
render();
})();
