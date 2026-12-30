/* VIDEO ANIMASI PENJELAS — tiap video = beberapa adegan (teks + gambar SVG bergerak) */
(function(){
const BLUE='#2B7FFF',RED='#ff5d73',GREEN='#1fb37f',YEL='#ffb627',PUR='#8b6cf6',INK='#17244a',GREY='#c9d4ea';
const T=(x,y,s,sz=16,c=INK,a='middle')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" font-weight="800" text-anchor="${a}">${s}</text>`;
const R=(x,y,w,hh,c,r=6,ex='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,hh)}" rx="${r}" fill="${c}" ${ex}/>`;
const O=(x,y,r,c,ex='')=>`<circle cx="${x}" cy="${y}" r="${Math.max(0,r)}" fill="${c}" ${ex}/>`;
const Ln=(x1,y1,x2,y2,c=INK,w=3,ex='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
const P=(d,c,fill='none',w=3,ex='')=>`<path d="${d}" stroke="${c}" fill="${fill}" stroke-width="${w}" stroke-linejoin="round" ${ex}/>`;
const lerp=(a,b,t)=>a+(b-a)*t;
const k=(t,i,n)=>Math.max(0,Math.min(1,t*n-i)); /* bagian ke-i dari n */
const range=n=>[...Array(n).keys()];
const dots=(n,fx,fy,c,t,r=11)=>range(n).map(i=>O(fx(i),fy(i),r*k(t,i,n),c)).join('');

/* sektor lingkaran */
const sector=(cx,cy,r,a0,a1,c)=>{ if(a1-a0>=359.9) return O(cx,cy,r,c); const p=a=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
  const [x0,y0]=p(a0),[x1,y1]=p(a1); return `<path d="M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}Z" fill="${c}" stroke="#fff" stroke-width="2"/>`; };

const A={};
const def=(id,judul,frames)=>A[id]={judul,frames};

def('ds','Cukup atau tidak cukup?',[
 ['Soal kecukupan data itu seperti detektif. Pertanyaannya: petunjuk ini cukup untuk satu jawaban pasti?',t=>T(200,80,'🕵️',60)+T(200,150,'Apakah x > 0?',26)+T(200,190,'Jangan jawab dulu. Nilai petunjuknya.',15,'#66749a')],
 ['Petunjuk (1): x² = 9. Ada dua tersangka: 3 dan −3. Jawabannya bisa ya, bisa tidak. TIDAK CUKUP.',t=>T(200,50,'(1) x² = 9',22,PUR)+O(130,130,38*t,GREEN)+T(130,138,'3',26,'#fff')+O(270,130,38*t,RED)+T(270,138,'−3',26,'#fff')+T(200,210,'2 jawaban berbeda ✗',18,RED)],
 ['Petunjuk (2): x³ = 27. Tersangkanya cuma satu: 3. Jawaban pasti. CUKUP.',t=>T(200,50,'(2) x³ = 27',22,PUR)+O(200,130,45*t,GREEN)+T(200,140,'3',30,'#fff')+T(200,210,'1 jawaban pasti ✓',18,GREEN)],
 ['Kesimpulan: (2) saja cukup. Ingat, jawaban "pasti tidak" juga termasuk cukup.',t=>range(2).map(i=>R(60+i*160,60,120,90,i?'#e4f8ef':'#ffecef')+T(120+i*160,100,'('+(i+1)+')',24)+T(120+i*160,135,i?'✓ cukup':'✗ kurang',16,i?GREEN:RED)).join('')+T(200,200,'Jawaban: (2) saja',20,BLUE)]
]);
def('sisa','Pembagian bersisa',[
 ['Ada 17 permen. Kita mau membagikannya ke 5 anak.',t=>dots(17,i=>40+(i%9)*40,i=>80+Math.floor(i/9)*50,RED,t)+T(200,200,'17 permen',20)],
 ['Putaran demi putaran, tiap anak dapat satu permen.',t=>range(5).map(c=>T(60+c*70,40,'🧒',30)+range(3).map(r=>O(60+c*70,80+r*32,12*k(t,r*5+c,15),RED)).join('')).join('')+T(200,215,'5 × 3 = 15 permen terpakai',18)],
 ['Sisa 2 permen tidak cukup untuk 5 anak. Jadi 17 = 5 × 3 + 2.',t=>range(5).map(c=>T(60+c*70,40,'🧒',30)+range(3).map(r=>O(60+c*70,80+r*32,12,RED)).join('')).join('')+O(175,190,12,YEL)+O(215,190,12*t+0.1,YEL)+T(300,196,'← sisa 2',16,'#c2650a')]
]);
const venn=(t,show)=>O(150,115,90,'rgba(43,127,255,.18)')+O(250,115,90,'rgba(255,93,115,.18)')+T(110,30,'12 = 2·2·3',16,BLUE)+T(290,30,'18 = 2·3·3',16,RED)+(show>0?T(105,125,'2',28*(show===1?t:1),BLUE)+T(295,125,'3',28*(show===1?t:1),RED):'')+(show>0?T(200,100,'2',28,PUR)+T(200,150,'3',28,PUR):'');
def('venn','FPB dan KPK dengan diagram',[
 ['Bongkar 12 dan 18 jadi bilangan prima.',t=>venn(t,0)],
 ['Faktor yang sama-sama dimiliki (satu 2 dan satu 3) masuk ke tengah. Sisanya di pinggir.',t=>venn(t,1)],
 ['FPB = yang di tengah saja: 2 × 3 = 6.',t=>venn(1,2)+O(200,125,48+4*Math.sin(t*6),'none',`stroke="${PUR}" stroke-width="4"`)+T(200,225,'FPB = 6',22,PUR)],
 ['KPK = kalikan semua isi gambar: 2 × 2 × 3 × 3 = 36.',t=>venn(1,2)+T(200,225,'KPK = 36',22,GREEN)]
]);
def('pangkat','Kenapa pangkat dijumlah',[
 ['2³ artinya tiga buah angka 2 yang dikalikan.',t=>range(3).map(i=>R(110+i*65,80,55,55,BLUE,12,`opacity="${k(t,i,3)}"`)+T(137+i*65,116,'2',26,'#fff')).join('')+T(200,180,'2³ = 8',24)],
 ['Kalikan dengan 2² (dua angka 2). Tinggal gabungkan barisannya.',t=>range(5).map(i=>{const x=i<3?40+i*55:lerp(300,205,t)+(i-3)*55;return R(x,80,48,55,i<3?BLUE:RED,12)+T(x+24,116,'2',26,'#fff')}).join('')+T(200,180,'2³ × 2² = 2⁵',24)],
 ['Kalau dibagi, angka 2 di atas dan di bawah saling coret. Jadi pangkatnya dikurang.',t=>range(5).map(i=>R(70+i*55,50,48,48,BLUE,10)+T(94+i*55,82,'2',22,'#fff')).join('')+Ln(60,115,340,115)+range(2).map(i=>R(125+i*55,132,48,48,RED,10)+T(149+i*55,164,'2',22,'#fff')+Ln(74+i*55,94,lerp(74+i*55,116+i*55,t),lerp(94,54,t),INK,4)+Ln(129+i*55,176,lerp(129+i*55,171+i*55,t),lerp(176,136,t),INK,4)).join('')+T(200,218,'2⁵ ÷ 2² = 2³',22)]
]);
const box=(f)=>R(130,70,140,100,PUR,18)+T(200,115,'MESIN f',18,'#fff')+T(200,145,f,18,'#fff');
def('mesin','Fungsi adalah mesin',[
 ['Ini mesin dengan aturan: kalikan 2, lalu tambah 3.',t=>box('2x + 3')],
 ['Masukkan 5. Tunggu mesinnya bekerja…',t=>box('2x + 3')+O(lerp(30,150,t),120,22,YEL)+T(lerp(30,150,t),127,'5',20)],
 ['Keluar 13! Itu yang ditulis f(5) = 13.',t=>box('2x + 3')+O(lerp(250,350,t),120,26,GREEN)+T(lerp(250,350,t),127,'13',20,'#fff')+T(200,210,'f(5) = 13',24)],
 ['Komposisi: keluaran satu mesin langsung masuk ke mesin berikutnya. Kerjakan dari yang dalam.',t=>R(70,80,100,70,PUR,14)+T(120,122,'g: x²',17,'#fff')+R(230,80,100,70,BLUE,14)+T(280,122,'f: 2x+3',16,'#fff')+O(lerp(30,370,t),185,22,YEL)+T(lerp(30,370,t),192,t<.3?'2':t<.7?'4':'11',18)+T(200,40,'f(g(2)) = 11',22)]
]);
const grid=()=>range(9).map(i=>Ln(60+i*35,20,60+i*35,230,'#e3eaf5',1)).join('')+range(7).map(i=>Ln(60,20+i*35,340,20+i*35,'#e3eaf5',1)).join('');
def('gradien','Gradien itu tanjakan',[
 ['Kita punya dua titik: A(1,1) dan B(4,7). Sumbu x ke kanan, sumbu y ke atas.',t=>grid()+O(95,215,8*t,BLUE)+T(75,210,'A',16,BLUE)+O(200,35,8*t,RED)+T(222,40,'B',16,RED)],
 ['Jalan ke kanan dulu: dari x = 1 ke x = 4, artinya maju 3.',t=>grid()+O(95,215,8,BLUE)+O(200,35,8,RED)+Ln(95,215,lerp(95,200,t),215,GREEN,6)+T(148,235,'maju 3',15,GREEN)],
 ['Lalu naik: dari y = 1 ke y = 7, artinya naik 6.',t=>grid()+O(95,215,8,BLUE)+O(200,35,8,RED)+Ln(95,215,200,215,GREEN,6)+Ln(200,215,200,lerp(215,35,t),YEL,6)+T(245,130,'naik 6',15,'#c2650a')+T(148,235,'maju 3',15,GREEN)],
 ['Gradien = naik ÷ maju = 6 ÷ 3 = 2. Tiap maju 1, naik 2.',t=>grid()+Ln(95,215,lerp(95,200,t),lerp(215,35,t),BLUE,5)+O(95,215,8,BLUE)+O(200,35,8,RED)+T(300,100,'m = 2',28,PUR)]
]);
const para=(n,f)=>'M'+range(n).map(i=>{const x=-4+i*8/40;return `${200+x*40} ${f(x)}`}).join('L');
def('parabola','Parabola dan titik puncak',[
 ['Lempar bola! Lintasannya membentuk parabola.',t=>{const x=-4+8*t,y=x=>50+x*x*10;return Ln(20,210,380,210,GREY)+P(para(Math.max(2,Math.round(41*t)),y),BLUE,'none',4)+O(200+x*40,y(x),12,YEL)}],
 ['Parabola itu simetris. Dua titik setinggi punya sumbu simetri di tengahnya.',t=>{const y=x=>50+x*x*10;return P(para(41,y),BLUE)+Ln(80,140,320,140,RED,2,'stroke-dasharray="6 6"')+O(80,140,8,RED)+O(320,140,8,RED)+Ln(200,20,200,lerp(20,220,t),PUR,3,'stroke-dasharray="8 6"')+T(245,35,'sumbu simetri',14,PUR)}],
 ['Puncaknya ada tepat di sumbu itu. Di situlah nilai tertinggi atau terendah.',t=>{const y=x=>50+x*x*10;return P(para(41,y),BLUE)+O(200,50,8+6*Math.abs(Math.sin(t*5)),GREEN)+T(200,30,'puncak',16,GREEN)}]
]);
def('pythagoras','Kenapa a² + b² = c²',[
 ['Segitiga siku-siku dengan sisi 3, 4, dan 5.',t=>P('M150 150 L150 90 L230 150 Z',INK,'#e8f1ff')+T(135,125,'3')+T(190,170,'4')+T(205,110,'5')],
 ['Buat persegi di sisi 3 dan sisi 4. Isinya 9 ubin dan 16 ubin.',t=>P('M150 150 L150 90 L230 150 Z',INK,'#e8f1ff')+range(9).map(i=>R(90+(i%3)*20,90+Math.floor(i/3)*20,18,18,BLUE,3,`opacity="${k(t,i,9)}"`)).join('')+range(16).map(i=>R(150+(i%4)*20,152+Math.floor(i/4)*20,18,18,RED,3,`opacity="${k(t,i,16)}"`)).join('')],
 ['Semua ubin itu pas memenuhi persegi di sisi miring: 9 + 16 = 25 = 5².',t=>range(25).map(i=>R(140+(i%5)*24,40+Math.floor(i/5)*24,22,22,i<9?BLUE:RED,3,`opacity="${k(t,i,25)}"`)).join('')+T(200,200,'9 + 16 = 25',24)]
]);
def('juring','Luas juring = pecahan pizza',[
 ['Satu pizza utuh itu 360 derajat.',t=>sector(200,115,90,0,360*Math.max(.02,t),YEL)+T(200,230,'360°',18)],
 ['Potongan 90° adalah 90/360 = seperempat pizza.',t=>O(200,115,90,'#fff0d9')+sector(200+20*t,115-20*t,90,0,90,YEL)+T(200,230,'90/360 = 1/4',18)],
 ['Potongan 60° adalah seperenam. Luas juring = 1/6 luas lingkaran, busurnya juga 1/6 keliling.',t=>range(6).map(i=>sector(200,115,90,i*60,i*60+60,i?'#fff0d9':YEL)).join('')+sector(200+25*t,115-42*t,90,0,60,YEL)+T(200,230,'60/360 = 1/6',18)]
]);
def('pohon','Aturan perkalian pakai pohon',[
 ['Punya 2 baju. Ada 2 cabang.',t=>O(50,115,10,INK)+range(2).map(i=>Ln(50,115,lerp(50,160,t),lerp(115,65+i*100,t),BLUE)+T(175,72+i*100,t>.9?'👕':'',26)).join('')],
 ['Tiap baju bisa dipasangkan dengan 3 celana.',t=>O(50,115,10,INK)+range(2).map(i=>Ln(50,115,160,65+i*100,BLUE)+T(175,72+i*100,'👕',26)+range(3).map(j=>Ln(195,65+i*100,lerp(195,300,t),lerp(65+i*100,30+i*100+j*35,t),RED)+T(318,36+i*100+j*35,t>.9?'👖':'',20)).join('')).join('')],
 ['Total ujung cabang = 2 × 3 = 6 gaya. "Dan" berarti dikali.',t=>range(6).map(i=>R(40+(i%3)*115,50+Math.floor(i/3)*85,90,65,'#e8f1ff',12,`opacity="${k(t,i,6)}"`)+T(85+(i%3)*115,93+Math.floor(i/3)*85,k(t,i,6)>.5?'👕👖':'',22)).join('')+T(200,230,'2 × 3 = 6',22)]
]);
def('permkom','Urutan penting atau tidak?',[
 ['Dari A, B, C pilih ketua dan wakil. AB berbeda dengan BA.',t=>['AB','BA','AC','CA','BC','CB'].map((s,i)=>R(30+i*58,90,50,50,i%2?RED:BLUE,10,`opacity="${k(t,i,6)}"`)+T(55+i*58,122,s,18,'#fff')).join('')+T(200,190,'Permutasi: 6 cara',20)],
 ['Kalau cuma pilih 2 orang piket, AB dan BA itu pasangan yang sama. Gabungkan!',t=>['AB','BA','AC','CA','BC','CB'].map((s,i)=>{const j=Math.floor(i/2);const x=lerp(30+i*58,70+j*110,t);return R(x,90,50,50,[BLUE,GREEN,PUR][j],10)+T(x+25,122,t>.9?[...'AB AC BC'.split(' ')][j]:s,18,'#fff')}).join('')+T(200,190,'Kombinasi: 6 ÷ 2 = 3 cara',20)]
]);
def('sempit','Ruang sampel yang menyusut',[
 ['Keluarga dengan 2 anak. Ada 4 kemungkinan yang sama besar.',t=>['👧👧','👧👦','👦👧','👦👦'].map((s,i)=>R(20+i*95,80,85,70,'#e8f1ff',12,`opacity="${k(t,i,4)}"`)+T(62+i*95,125,s,24)).join('')],
 ['Diketahui minimal ada satu perempuan. Maka 👦👦 dicoret.',t=>['👧👧','👧👦','👦👧','👦👦'].map((s,i)=>R(20+i*95,80,85,70,i<3?'#e8f1ff':'#eee',12,`opacity="${i<3?1:1-.7*t}"`)+T(62+i*95,125,s,24)).join('')+Ln(310,85,lerp(310,385,t),lerp(85,145,t),RED,6)],
 ['Sekarang hanya ada 3 kemungkinan. Peluang dua-duanya perempuan = 1/3.',t=>['👧👧','👧👦','👦👧'].map((s,i)=>R(60+i*95,80,85,70,i?'#e8f1ff':'#bff0da',12)+T(102+i*95,125,s,24)).join('')+T(200,200,'P = 1/3',28,GREEN)]
]);
def('takhingga','Deret tak hingga yang punya ujung',[
 ['Satu cokelat utuh. Makan setengahnya.',t=>R(40,80,320,80,'#f3e3d0')+R(40,80,160*t,80,'#9a5b2b')+T(120,127,'1/2',22,'#fff')],
 ['Makan lagi setengah dari sisanya, lalu setengah dari sisanya lagi…',t=>{let x=40,w=160,s=R(40,80,320,80,'#f3e3d0');for(let i=0;i<6;i++){s+=R(x,80,w*k(t,i,6),80,i%2?'#b9773f':'#9a5b2b',2);x+=w;w/=2}return s+T(120,127,'1/2',22,'#fff')+T(240,127,'1/4',18,'#fff')+T(300,127,'1/8',14,'#fff')}],
 ['Tidak akan pernah lewat dari 1 cokelat. Jumlahnya a ÷ (1 − r) = ½ ÷ ½ = 1.',t=>R(40,80,320,80,'#9a5b2b')+T(200,127,'1/2 + 1/4 + 1/8 + … = 1',20,'#fff')]
]);
const lamp=(d,label)=>{const gy=200,lx=60,ly=40,px=lx+d,py=120,sx=lx+(px-lx)*(gy-ly)/(py-ly);
 return Ln(20,gy,390,gy,INK)+Ln(lx,gy,lx,ly,'#7a89ab',6)+O(lx,ly,14,YEL)+Ln(px,gy,px,py,BLUE,10)+O(px,py,9,BLUE)+Ln(px,gy+8,sx,gy+8,PUR,8)+(label?Ln(lx,ly,sx,gy,YEL,3,'stroke-dasharray="8 6"'):'')+T((px+sx)/2,gy+30,'bayangan',13,PUR)};
def('bayangan','Lampu dan bayangan',[
 ['Lampu tinggi, anak berdiri di dekatnya. Cahaya lurus menuju ujung kepala.',t=>lamp(70,t>.3)],
 ['Saat anak menjauh dari lampu, bayangannya ikut memanjang.',t=>lamp(lerp(70,160,t),true)],
 ['Ada dua segitiga sebangun: tinggi anak ÷ tinggi lampu = bayangan ÷ (jarak + bayangan).',t=>lamp(130,true)+T(250,40,'h / H = b / (d + b)',18,PUR)]
]);
def('stok','Stok itu celengan',[
 ['Hari Senin masuk 8 kuintal, terjual 4. Sisa di gudang 4.',t=>[[8,4]].map(()=>R(60,190-8*14*t,50,8*14*t,BLUE)+R(115,190-4*14*t,50,4*14*t,RED)+R(260,190-4*14*t,70,4*14*t,GREEN)).join('')+T(112,215,'masuk 8 / jual 4',14)+T(295,215,'sisa 4',16,GREEN)],
 ['Selasa masuk 14, terjual 12. Sisa lama TIDAK hilang: 4 + 14 − 12 = 6.',t=>R(60,190-14*11*t,50,14*11*t,BLUE)+R(115,190-12*11*t,50,12*11*t,RED)+R(260,190-4*14-2*14*t,70,4*14+2*14*t,GREEN)+T(112,215,'masuk 14 / jual 12',14)+T(295,215,'sisa 6',16,GREEN)],
 ['Jadi stok = sisa kemarin + masuk − keluar, hari demi hari.',t=>[4,6,7,5,5,1,0].map((v,i)=>R(30+i*50,190-v*18*k(t,i,7),36,v*18*k(t,i,7),GREEN)+T(48+i*50,210,['Sen','Sel','Rab','Kam','Jum','Sab','Min'][i],13)+T(48+i*50,182-v*18*k(t,i,7),v,14)).join('')]
]);
def('persen','Persen = per seratus',[
 ['100 kotak kecil ini adalah 100%, yaitu keseluruhan.',t=>range(100).map(i=>R(115+(i%10)*17,20+Math.floor(i/10)*17,15,15,'#dbe6fa',3,`opacity="${k(t,i,100)}"`)).join('')+T(200,215,'100%',20)],
 ['25% artinya 25 dari 100 kotak. Pas seperempat bagian.',t=>range(100).map(i=>R(115+(i%10)*17,20+Math.floor(i/10)*17,15,15,i<25*t?BLUE:'#dbe6fa',3)).join('')+T(200,215,'25% = 1/4',20)],
 ['Diskon 20% berarti kamu cuma bayar 80%. Harga × 0,8.',t=>range(100).map(i=>R(115+(i%10)*17,20+Math.floor(i/10)*17,15,15,i>=100-20*t?RED:GREEN,3)).join('')+T(60,100,'bayar 80%',14,GREEN)+T(345,180,'diskon 20%',14,RED)]
]);
def('susul','Susul-menyusul',[
 ['Si merah berangkat duluan dengan kecepatan 50 km/jam.',t=>road(t*100,0,'jam 0 → 2')],
 ['Setelah 2 jam ia sudah unggul 100 km. Baru si biru berangkat, 90 km/jam.',t=>road(100,0,'unggul 100 km')],
 ['Tiap jam si biru mendekat 90 − 50 = 40 km. 100 ÷ 40 = 2,5 jam.',t=>road(100+125*t,225*t,(2.5*t).toFixed(1).replace('.',',')+' jam')],
 ['Tersusul! Di titik itu jarak keduanya sama: 225 km.',t=>road(225,225,'sama-sama 225 km')]
]);
function road(a,b,l){ return R(20,90,370,90,'#56627e',12)+Ln(30,135,380,135,'#fff',2,'stroke-dasharray="14 10"')+T(30+a*1.35+10,122,'🚗',30)+T(30+b*1.35+10,170,'🚙',30)+T(200,60,l,22); }

window.ANIM=A;
window.pemutar=function(host,id){
  const a=A[id]; if(!a) return;
  const el=h(`<div class="video"><div class="video-head"><span>🎬</span><b>${a.judul}</b><small></small></div><div class="layar"></div><p class="caption" aria-live="polite"></p><div class="video-bar"><button class="vb" data-a="prev" aria-label="Adegan sebelumnya">⏮</button><button class="vb play" data-a="play" aria-label="Putar">▶</button><button class="vb" data-a="next" aria-label="Adegan berikutnya">⏭</button><div class="bar-line"><i></i></div></div></div>`);
  host.appendChild(el);
  let i=0, on=false, start=0, raf=0, t=1;
  const N=a.frames.length, DUR=id=>Math.max(3800, a.frames[id][0].length*62);
  const draw=()=>{ $('.layar',el).innerHTML=`<svg viewBox="0 0 400 240" role="img" aria-label="${esc(a.frames[i][0])}">${a.frames[i][1](t)}</svg>`; $('.video-bar .bar-line i',el).style.width=((i+(on?Math.min(1,(performance.now()-start)/DUR(i)):1))/N*100)+'%'; };
  const show=()=>{ $('.caption',el).textContent=a.frames[i][0]; $('small',el).textContent=`${i+1}/${N}`; start=performance.now(); t=0; cancelAnimationFrame(raf); loop(); };
  const loop=()=>{ if(!el.isConnected) return; const e=performance.now()-start; t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,e/1800); draw();
    if(on && e>DUR(i)){ if(i<N-1){ i++; return show(); } on=false; btn(); draw(); return; }
    if(on||t<1) raf=requestAnimationFrame(loop); };
  const btn=()=>{ $('.play',el).textContent=on?'⏸':'▶'; $('.play',el).setAttribute('aria-label',on?'Jeda':'Putar'); };
  $$('.vb',el).forEach(b=>b.onclick=()=>{ const c=b.dataset.a;
    if(c==='play'){ on=!on; btn(); if(on){ if(i===N-1) i=0; show(); } else draw(); return; }
    i=Math.max(0,Math.min(N-1,i+(c==='next'?1:-1))); show(); });
  $('.caption',el).textContent=a.frames[0][0]; $('small',el).textContent=`1/${N}`; draw();
};
})();
