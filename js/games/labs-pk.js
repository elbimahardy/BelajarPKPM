/* Lab interaktif PK (pk6 = Arena ada di arena.js) */
(function(){
const lab=(id,judul,mount)=>LABS[id]={judul,mount};

/* PK1 — Pabrik digit */
lab('pk1','Pabrik Digit',root=>{
  const R=[['1415_161',9],['315_201',3],['53_4',4],['42_7135',9],['7_16',8]];
  let n=0;
  root.innerHTML=`<div class="lab"><p class="ask"></p><div class="digits"></div><div class="pad"></div><p class="big"></p><div class="lamp">●</div></div>`;
  const m=misi(root,'pk1',R.map(([s,p],i)=>({teks:`Lengkapi **${s.replace('_','?')}** supaya habis dibagi **${p}**.`,cek:v=>n===i&&v%p===0})));
  n=Math.min(m.i,R.length-1);
  function draw(d){
    const [s,p]=R[n], full=d===undefined?null:s.replace('_',d);
    $('.ask',root).innerHTML=`Pilih digit untuk <b>?</b> lalu lihat mesin memeriksanya (pembagi ${p}).`;
    $('.digits',root).innerHTML=[...s].map((c,i)=>`<span class="${c==='_'?'hole':''} fly" style="animation-delay:${i*.07}s">${c==='_'?(d??'?'):c}</span>`).join('');
    let why='', ok=false;
    if(full){ ok=+full%p===0;
      if(p===3||p===9){ const sum=[...full].reduce((a,c)=>a+ +c,0); why=`${[...full].join(' + ')} = <b>${sum}</b> → ${sum%p?'bukan':''} kelipatan ${p}`; }
      else { const last=full.slice(p===4?-2:-3); why=`Cek ${p===4?2:3} digit terakhir: <b>${last}</b> ÷ ${p} ${+last%p?'bersisa '+(+last%p):'= '+(+last/p)}`; } }
    $('.big',root).innerHTML=why; $('.lamp',root).className='lamp '+(full?(ok?'green':'red'):'');
    if(full){ beep(ok?'ok':'no'); if(ok&&m.cek(+full)) setTimeout(()=>{n=Math.min(m.i,R.length-1);draw();},1700); }
  }
  for(let d=0;d<10;d++){ const b=h(`<button>${d}</button>`); b.onclick=()=>draw(d); $('.pad',root).appendChild(b); }
  draw();
});

/* PK2 — Pohon faktor */
lab('pk2','Pohon Faktor',root=>{
  const R=[[2090,182],[60,72],[84,126]];
  let n=0, trees;
  root.innerHTML=`<div class="lab"><p class="muted">Ketuk angka bergaris putus, lalu pilih bilangan prima pembaginya.</p><div class="trees"></div><div class="pad"></div><p class="big"></p></div>`;
  const m=misi(root,'pk2',R.map(([a,b],i)=>({teks:`Pecah **${a}** dan **${b}** sampai semua daunnya prima.`,cek:s=>n===i&&s})));
  n=Math.min(m.i,R.length-1);
  const PR=[2,3,5,7,11,13,17,19], prime=x=>x>1&&![...Array(Math.floor(Math.sqrt(x))-1)].some((_,i)=>x%(i+2)===0);
  let sel;
  const reset=()=>{trees=R[n].map(v=>({v})); sel=trees[0];};
  const leaves=t=>t.kids?t.kids.flatMap(leaves):[t];
  const render=t=>{ const li=h(`<li></li>`), b=h(`<button class="node ${prime(t.v)?'prime':t.kids?'':'open'} ${t===sel?'sel':''}">${t.v}</button>`);
    if(!t.kids&&!prime(t.v)) b.onclick=()=>{sel=t;draw();};
    li.appendChild(b); if(t.kids){const u=h('<ul></ul>'); t.kids.forEach(k=>u.appendChild(render(k))); li.appendChild(u);} return li; };
  function draw(){
    const box=$('.trees',root); box.innerHTML='';
    trees.forEach(t=>{const u=h('<ul class="tree"></ul>'); u.appendChild(render(t)); box.appendChild(u);});
    const open=trees.flatMap(leaves).filter(l=>!prime(l.v));
    if(!open.includes(sel)) sel=open[0];
    $$('.node',box).forEach(b=>b.classList.remove('sel')); 
    if(sel){ box.innerHTML=''; trees.forEach(t=>{const u=h('<ul class="tree"></ul>'); u.appendChild(render(t)); box.appendChild(u);}); }
    if(!open.length){
      const f=trees.map(t=>leaves(t).map(l=>l.v).sort((a,b)=>a-b)), rest=[...f[1]], com=[];
      f[0].forEach(p=>{const i=rest.indexOf(p); if(i>=0){com.push(p);rest.splice(i,1);}});
      const fpb=com.reduce((a,b)=>a*b,1), kpk=R[n][0]*R[n][1]/fpb;
      $('.big',root).innerHTML=`${R[n][0]} = ${f[0].join(' × ')}<br>${R[n][1]} = ${f[1].join(' × ')}<br>FPB = <b>${fpb}</b> · KPK = <b>${kpk.toLocaleString('id-ID')}</b>`;
      if(m.cek(true)) setTimeout(()=>{n=Math.min(m.i,R.length-1);reset();draw();},3500);
    } else $('.big',root).innerHTML=`Sedang memecah <b>${sel.v}</b>`;
  }
  PR.forEach(p=>{ const b=h(`<button>÷${p}</button>`); b.onclick=()=>{ if(!sel) return; if(sel.v%p){beep('no');toast(`${sel.v} tidak habis dibagi ${p}`);return;} beep('pop'); sel.kids=[{v:p},{v:sel.v/p}]; sel=sel.kids[1]; draw(); }; $('.pad',root).appendChild(b); });
  reset(); draw();
});

/* PK3 — Detektif baris */
lab('pk3','Detektif Baris',root=>{
  const R=[
   {q:'Sederhanakan (3¹⁰ × 10¹²) ÷ (√(16⁶) × 15¹⁰)',l:['(3¹⁰ × (2×5)¹²) ÷ (√((4²)⁶) × (3×5)¹⁰)','(3¹⁰ × 2¹² × 5¹²) ÷ (4³ × 3¹⁰ × 5¹⁰)','(2¹² ÷ 2⁶) × 5²','2⁶ × 25 = 1.600'],w:1,why:'√((4²)⁶) = 4⁶, bukan 4³.'},
   {q:'Hitung (2⁵ × 2³) ÷ 4²',l:['2⁵ × 2³ = 2⁸','4² = 2⁴','2⁸ ÷ 2⁴ = 2²','2² = 4'],w:2,why:'Pembagian: pangkat dikurang. 2⁸ ÷ 2⁴ = 2⁴ = 16.'},
   {q:'Hitung √(9⁴) + (5²)³ ÷ 5⁵',l:['√(9⁴) = 9² = 81','(5²)³ = 5⁵','5⁵ ÷ 5⁵ = 1','81 + 1 = 82'],w:1,why:'(5²)³ = 5⁶: pangkat bertingkat dikali.'},
   {q:'Hitung (6⁴ × 2²) ÷ (3⁴ × 2⁵)',l:['6⁴ = 2⁴ × 3⁴','Pembilang = 2⁶ × 3⁴','2⁶ × 3⁴ ÷ (3⁴ × 2⁵) = 2¹','Hasil = 1'],w:3,why:'2¹ = 2, bukan 1.'}];
  let n=0;
  root.innerHTML=`<div class="lab case"></div>`;
  const m=misi(root,'pk3',R.map((r,i)=>({teks:`🕵️ Kasus ${i+1}: ketuk **baris pertama** yang salah.`,cek:s=>s===i})));
  n=Math.min(m.i,R.length-1);
  function draw(){
    const r=R[n], box=$('.case',root);
    box.innerHTML=`<p class="ask">${r.q}</p><div class="lines"></div><p class="feedback"></p><div class="row"><button class="btn ghost sm">Kasus lain →</button></div>`;
    r.l.forEach((t,i)=>{ const b=h(`<button><span>(${i+1})</span> ${t}</button>`);
      b.onclick=()=>{ const ok=i===r.w, fb=$('.feedback',box); b.classList.add(ok?'good':'bad'); fb.className='feedback '+(ok?'good':'bad');
        fb.textContent=ok?'Ketemu! '+r.why:(i<r.w?'Baris ini masih benar.':'Baris ini memang ikut kacau, tapi salahnya mulai lebih awal.'); beep(ok?'ok':'no'); if(ok) m.cek(n); };
      $('.lines',box).appendChild(b); });
    $('.row button',box).onclick=()=>{n=(n+1)%R.length;draw();};
  }
  draw();
});

/* PK4 — Grid operator */
lab('pk4','Grid Operator',root=>{
  const OPS={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b};
  /* baris: a ? b = c ; kolom: angka kolom 1 ? = hasil */
  const R=[{v:[[8,2],[4,2]],r:[16,6],c:[2,4]},{v:[[9,3],[6,2]],r:[3,12],c:[15,1]},{v:[[12,4],[3,5]],r:[8,15],c:[4,20]}];
  let n=0, ans=[null,null,null,null], hold=null;
  root.innerHTML=`<div class="lab"><p class="muted">Seret operator ke lingkaran (atau ketuk operator lalu lingkarannya). Semua baris dan kolom harus benar.</p><div class="opgrid"></div><div class="pad chips"></div></div>`;
  const m=misi(root,'pk4',R.map((_,i)=>({teks:`Selesaikan **grid ${i+1}**.`,cek:s=>n===i&&s})));
  n=Math.min(m.i,R.length-1);
  function draw(){
    const g=R[n], v=g.v, test=(o,a,b,t)=>o?OPS[o](a,b)===t:null;
    const res=[test(ans[0],v[0][0],v[0][1],g.r[0]), test(ans[1],v[1][0],v[1][1],g.r[1]), test(ans[2],v[0][0],v[1][0],g.c[0]), test(ans[3],v[0][1],v[1][1],g.c[1])];
    const all=res.every(x=>x===true);
    const num=x=>`<div class="num">${x}</div>`, eq=(x)=>`<div class="eqs">=</div>`, hole=i=>`<button class="hole ${res[i]===true?'good':res[i]===false?'bad':''}" data-i="${i}">${ans[i]||'?'}</button>`, e='<div></div>';
    $('.opgrid',root).className='opgrid '+(all?'gold':'');
    $('.opgrid',root).innerHTML=[num(v[0][0]),hole(0),num(v[0][1]),eq(),num(g.r[0]), hole(2),e,hole(3),e,e, num(v[1][0]),hole(1),num(v[1][1]),eq(),num(g.r[1]), eq(),e,eq(),e,e, num(g.c[0]),e,num(g.c[1]),e,e].join('');
    $$('.hole',root).forEach(el=>{ const i=+el.dataset.i, set=o=>{ans[i]=o;beep('pop');draw();};
      el.onclick=()=>set(hold||null); el.ondragover=ev=>ev.preventDefault(); el.ondrop=ev=>{ev.preventDefault(); const o=ev.dataTransfer.getData('text'); if(OPS[o]) set(o);}; });
    if(all&&m.cek(true)) setTimeout(()=>{n=Math.min(m.i,R.length-1);ans=[null,null,null,null];draw();},1800);
  }
  Object.keys(OPS).forEach(o=>{ const b=h(`<button draggable="true">${o}</button>`); b.onclick=()=>{hold=o; $$('.chips button',root).forEach(x=>x.classList.toggle('on',x===b));}; b.ondragstart=e=>e.dataTransfer.setData('text',o); $('.chips',root).appendChild(b); });
  draw();
});

/* PK5 — Mesin fungsi */
lab('pk5','Conveyor Mesin Fungsi',root=>{
  const F=[
   {n:'f(x) = x² − 3x', br:[['semua x','x² − 3x',x=>true,x=>x*x-3*x]]},
   {n:'[x] bercabang', br:[['x < 0','x² + 5',x=>x<0,x=>x*x+5],['x ≥ 0','2x − 1',x=>x>=0,x=>2*x-1]]},
   {n:'h(x) = 2x + 3', br:[['semua x','2x + 3',x=>true,x=>2*x+3]]}];
  let fi=0,x=2,steps=3,timer=0;
  root.innerHTML=`<div class="lab"><div class="seg small">${F.map((f,i)=>`<button data-f="${i}" class="${i?'':'on'}">${f.n}</button>`).join('')}</div>
   <div class="sliders"></div><div class="belt"></div><p class="big"></p><button class="btn">▶ Jalankan conveyor</button></div>`;
  const m=misi(root,'pk5',[
    {teks:'Pakai f(x) = x² − 3x, input **2**, 3 mesin. Jalankan!',cek:s=>fi===0&&s.x===2&&s.n===3},
    {teks:'Pakai mesin bercabang, **1 mesin**: cari input **negatif** yang outputnya **9**.',cek:s=>fi===1&&s.n===1&&s.x<0&&s.out===9},
    {teks:'Pakai h(x) = 2x + 3, **2 mesin**: cari input yang outputnya **21** (itu artinya invers!).',cek:s=>fi===2&&s.n===2&&s.out===21}]);
  const sx=slider('Input x',-6,8,1,x,v=>{x=v;idle();}), sn=slider('Banyak mesin berantai',1,3,1,steps,v=>{steps=v;idle();});
  $('.sliders',root).append(sx,sn);
  function idle(){ clearTimeout(timer);
    $('.belt',root).innerHTML=`<div class="ball">${x}</div>`+Array.from({length:steps},()=>`<div class="machine">${F[fi].br.map(b=>`<div class="path"><small>${b[0]}</small>${b[1]}</div>`).join('')}</div><div class="ball empty">?</div>`).join('');
    $('.big',root).textContent='Tebak dulu hasil akhirnya…'; }
  $('.lab>.btn',root).onclick=()=>{ idle(); let v=x,i=0; const balls=$$('.ball',root), ms=$$('.machine',root);
    const go=()=>{ if(!balls[0].isConnected) return; const bi=F[fi].br.findIndex(b=>b[2](v)); const out=F[fi].br[bi][3](v);
      $$('.path',ms[i]).forEach((p,k)=>p.classList.add(k===bi?'lit':'locked')); v=out; balls[i+1].textContent=out; balls[i+1].classList.remove('empty'); beep('pop'); i++;
      if(i<steps) timer=setTimeout(go,800); else { $('.big',root).innerHTML=`Output akhir: <b>${v}</b>`; m.cek({x,n:steps,out:v}); } };
    timer=setTimeout(go,300); };
  $$('[data-f]',root).forEach(b=>b.onclick=()=>{fi=+b.dataset.f; $$('[data-f]',root).forEach(y=>y.classList.toggle('on',y===b)); idle();});
  idle();
});

/* PK7 — Timbangan aljabar */
lab('pk7','Timbangan Aljabar',root=>{
  const R=[{a:[3,2],b:[0,14]},{a:[5,3],b:[2,15]},{a:[4,1],b:[1,19]}]; // [kotak, beban]
  let n=0,L,Rr,div=false;
  root.innerHTML=`<div class="lab"><p class="muted">Lakukan hal yang sama di dua sisi supaya tetap seimbang. Tujuan: tinggal <b>1 kotak</b> di satu sisi.</p>
    <div class="scale"><div class="beam"><div class="pan l"></div><div class="pan r"></div></div><div class="pivot">▲</div></div><p class="big"></p><div class="pad ops"></div></div>`;
  const m=misi(root,'pk7',R.map((_,i)=>({teks:`Timbangan ${i+1}: berapa isi satu kotak 📦?`,cek:s=>n===i&&s})));
  n=Math.min(m.i,R.length-1);
  const reset=()=>{L=[...R[n].a];Rr=[...R[n].b];};
  const x=()=>(R[n].b[1]-R[n].a[1])/(R[n].a[0]-R[n].b[0]);
  const items=([k,w])=>'📦'.repeat(k)+(w?`<span class="w">${'<i></i>'.repeat(0)}${w} kg</span>`:'');
  function draw(){
    const diff=(L[0]*x()+L[1])-(Rr[0]*x()+Rr[1]);
    $('.beam',root).style.transform=`rotate(${Math.max(-8,Math.min(8,-diff))}deg)`;
    $('.pan.l',root).innerHTML=items(L); $('.pan.r',root).innerHTML=items(Rr);
    $('.big',root).innerHTML=`${L[0]}x${L[1]?' + '+L[1]:''} = ${Rr[0]?Rr[0]+'x + ':''}${Rr[1]}`;
    const done=L[0]===1&&L[1]===0&&Rr[0]===0;
    if(done){ $('.big',root).innerHTML=`x = <b>${Rr[1]}</b> 🎉`; if(m.cek(true)) setTimeout(()=>{n=Math.min(m.i,R.length-1);reset();draw();},2000); }
  }
  const act=(label,fn)=>{const b=h(`<button>${label}</button>`); b.onclick=()=>{ if(fn()===false){beep('no');toast('Langkah itu belum bisa dilakukan');} else {beep('pop');draw();} }; $('.ops',root).appendChild(b);};
  act('Ambil 1 📦 dari dua sisi',()=>{ if(!L[0]||!Rr[0]) return false; L[0]--;Rr[0]--; });
  act('Ambil 1 kg dari dua sisi',()=>{ if(!L[1]||!Rr[1]) return false; L[1]--;Rr[1]--; });
  [2,3].forEach(d=>act(`Bagi dua sisi ÷${d}`,()=>{ const all=[...L,...Rr]; if(all.some(v=>v%d)) return false; L=L.map(v=>v/d); Rr=Rr.map(v=>v/d); }));
  act('↺ Ulang',()=>{reset();});
  reset(); draw();
});

/* PK8 — Segitiga trigonometri */
lab('pk8','Laboratorium Segitiga',root=>{
  let s=4,d=3;
  root.innerHTML=`<div class="lab"><div class="sliders"></div><div class="svgbox"></div><div class="ratio"></div></div>`;
  const m=misi(root,'pk8',[
    {teks:'Bentuk segitiga dengan **tan α = 5/12**.',cek:()=>d*12===s*5},
    {teks:'Bentuk segitiga dengan sisi miring tepat **10**.',cek:()=>d*d+s*s===100},
    {teks:'Buat **sin α = cos α** (sudut berapa ini?).',cek:()=>d===s}]);
  $('.sliders',root).append(slider('Sisi samping',1,12,1,s,v=>{s=v;draw();}), slider('Sisi depan',1,12,1,d,v=>{d=v;draw();}));
  function draw(){
    const k=Math.min(300/s,190/d), x=60+s*k, y=220-d*k, mr=Math.hypot(s,d), al=Math.atan(d/s);
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 440 260"><polygon points="60,220 ${x},220 ${x},${y}" fill="#efe9ff" stroke="#8b6cf6" stroke-width="4" stroke-linejoin="round"/>
     <path d="M${x-16},220 v-16 h16" fill="none" stroke="#8b6cf6" stroke-width="2"/><path d="M95,220 A35,35 0 0 0 ${60+35*Math.cos(al)},${220-35*Math.sin(al)}" fill="none" stroke="#ff6b81" stroke-width="3"/>
     <g font-size="14" font-weight="900" fill="#23304f"><text x="100" y="212">α</text><text x="${(60+x)/2}" y="244" text-anchor="middle">samping ${s}</text><text x="${x+10}" y="${(220+y)/2}">depan ${d}</text><text x="${(60+x)/2-14}" y="${(220+y)/2-10}" text-anchor="end">miring ${fmt(mr)}</text></g></svg>`;
    const f=(a,b,h2)=>`<b>${a}/${h2?fmt(b):b}</b> ≈ ${fmt(a/b,3)}`;
    $('.ratio',root).innerHTML=`<span>sin α = ${f(d,mr,1)}</span><span>cos α = ${f(s,mr,1)}</span><span>tan α = ${f(d,s)}</span><span>α ≈ ${fmt(al*180/Math.PI,1)}°</span>`;
    m.cek();
  }
  draw();
});

/* PK9 — Geser titik E + hitung persegi */
function geser(root){
  let t=50;
  root.innerHTML=`<div class="lab"><div class="sliders"></div><div class="svgbox"></div><p class="big"></p></div>`;
  const m=misi(root,'pk9',[
    {teks:'Geser E sampai rasio luas **lebih kecil** dari 1/3.',cek:()=>t<100/3},
    {teks:'Sekarang buat rasionya **lebih besar** dari 1/3. Jadi, P vs Q?',cek:()=>t>40},
    {teks:'Letakkan E sampai rasio tepat **0,75**.',cek:()=>t===75}]);
  $('.sliders',root).append(slider('Posisi E di garis CD (% dari D)',0,100,1,t,v=>{t=v;draw();}));
  function draw(){ const ey=250-t/100*208;
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 320 280"><polygon points="40,250 280,250 160,42" fill="#e6f8f0" stroke="#27c08a" stroke-width="3"/>
     <polygon points="40,250 280,250 160,${ey}" fill="#27c08a" opacity=".45"/><line x1="160" y1="42" x2="160" y2="250" stroke="#23304f" stroke-dasharray="6 5"/>
     <circle cx="160" cy="${ey}" r="8" fill="#ff6b81" stroke="#fff" stroke-width="2"/><g font-size="14" font-weight="900" fill="#23304f"><text x="24" y="266">A</text><text x="286" y="266">B</text><text x="155" y="32">C</text><text x="155" y="270">D</text><text x="172" y="${ey+4}">E</text></g></svg>`;
    $('.big',root).innerHTML=`P = luas ABE / luas ABC = DE/CD = <b>${fmt(t/100)}</b> ${t/100>1/3?'>':'<'} 1/3`; m.cek(); }
  draw();
}
function persegi(root){
  /* kisi soal asli 2025: satuan, y ke atas */
  let size=1; const found=new Set(), H=new Set(), V=new Set();
  KISI.KISI25.forEach(([a,b,c,d])=>{ if(b===d) for(let x=a;x<c;x++) H.add(x+','+b); else for(let y=b;y<d;y++) V.add(a+','+y); });
  const ada=(x,y,n)=>{ for(let i=0;i<n;i++) if(!H.has((x+i)+','+y)||!H.has((x+i)+','+(y+n))||!V.has(x+','+(y+i))||!V.has((x+n)+','+(y+i))) return false; return true; };
  const all=[]; [1,2,3,4].forEach(n=>{ for(let x=0;x<4;x++) for(let y=0;y<4;y++) if(ada(x,y,n)) all.push(n+':'+x+','+y); });
  root.innerHTML=`<div class="lab"><p class="muted">Pilih ukuran, lalu ketuk titik <b>pojok kiri bawah</b> tiap persegi yang kamu temukan. Keempat sisinya harus benar-benar tergaris.</p><div class="seg small"><button data-s="1" class="on">1×1</button><button data-s="2">2×2</button><button data-s="3">3×3</button></div><div class="svgbox"></div><p class="big"></p></div>`;
  const m=misi(root,'pk9b',[{teks:'Temukan **semua** persegi pada gambar soal ini.',cek:s=>s}]);
  const X=x=>30+x*70, Y=y=>310-y*70;
  function draw(flash){
    let g=[...found].map(k=>{const [n,c]=k.split(':'), [x,y]=c.split(',').map(Number); return `<rect x="${X(x)+5}" y="${Y(y+ +n)+5}" width="${n*70-10}" height="${n*70-10}" rx="8" fill="#1fb37f" opacity=".18"/>`;}).join('');
    if(flash) g+=`<rect x="${X(flash[0])}" y="${Y(flash[1]+size)}" width="${size*70}" height="${size*70}" fill="#ffd34d" opacity=".55"/>`;
    g+=KISI.KISI25.map(([a,b,c,d])=>`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="#17244a" stroke-width="4" stroke-linecap="round"/>`).join('');
    const pts=new Set(); KISI.KISI25.forEach(([a,b,c,d])=>{ for(let x=a;x<=c;x++) for(let y=b;y<=d;y++) pts.add(x+','+y); });
    g+=[...pts].map(k=>{const [x,y]=k.split(',').map(Number); return `<g data-p="${k}" style="cursor:pointer"><circle cx="${X(x)}" cy="${Y(y)}" r="22" fill="transparent"/><circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="#2B7FFF"/></g>`;}).join('');
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 340 340" style="max-width:340px">${g}</svg>`;
    $$('[data-p]',root).forEach(el=>el.onclick=()=>{ const [x,y]=el.dataset.p.split(',').map(Number), k=size+':'+x+','+y;
      if(all.includes(k)){found.add(k);beep('ok');draw([x,y]);} else {beep('no');toast(`Tidak ada persegi ${size}×${size} dari titik itu`);} });
    $('.big',root).innerHTML=`Ditemukan <b>${found.size}</b> dari ${all.length} persegi`; m.cek(found.size===all.length);
  }
  $$('[data-s]',root).forEach(b=>b.onclick=()=>{size=+b.dataset.s; $$('[data-s]',root).forEach(y=>y.classList.toggle('on',y===b)); draw();});
  draw();
}
lab('pk9','Geser Titik & Hitung Persegi',r=>labTabs(r,[['🔺 Geser Titik E',geser],['🟩 Hitung Persegi',persegi]]));

/* PK10 — Pizza */
lab('pk10','Potong Pizza',root=>{
  let r=3,a=90;
  root.innerHTML=`<div class="lab"><div class="sliders"></div><div class="svgbox"></div><div class="ratio"></div></div>`;
  const m=misi(root,'pk10',[
    {teks:'Potong juring dengan luas **2π** dari pizza berjari-jari 4.',cek:()=>r===4&&a===45},
    {teks:'Pizza luas 9π: buat panjang busur tepat **π**.',cek:()=>r===3&&a===60},
    {teks:'Buat juring luas **20π** dengan sudut 72°.',cek:()=>a===72&&r===10}]);
  $('.sliders',root).append(slider('Jari-jari r',1,10,1,r,v=>{r=v;draw();}), slider('Sudut pusat (°)',3,357,3,a,v=>{a=v;draw();}));
  const gc=(x,y)=>y?gc(y,x%y):x, frac=(n,d,u='')=>{const g=gc(n,d); n/=g;d/=g; return d===1?`${n}${u}`:`${n===1&&u?'':n}${u}/${d}`;};
  function draw(){ const R=45+r*7, th=a*Math.PI/180, p=[130+R*Math.sin(th),130-R*Math.cos(th)];
    let top=''; for(let i=0;i<9;i++){const an=i*2.4, rr=R*.25+R*.55*((i*37)%10)/10; top+=`<circle cx="${130+rr*Math.cos(an)}" cy="${130+rr*Math.sin(an)}" r="6" fill="#e2574c"/>`;}
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 260 260" style="max-width:300px"><circle cx="130" cy="130" r="${R}" fill="#ffd978" stroke="#e8a44c" stroke-width="9"/>${top}
      <path d="M130,130 L130,${130-R} A${R},${R} 0 ${a>180?1:0} 1 ${p} Z" fill="#2B7FFF" opacity=".55" stroke="#1d5fd0" stroke-width="3"/><circle cx="130" cy="130" r="4" fill="#23304f"/></svg>`;
    $('.ratio',root).innerHTML=`<span>Bagian = <b>${frac(a,360)}</b></span><span>Luas lingkaran = <b>${r*r}π</b></span><span>Luas juring = <b>${frac(a*r*r,360,'π')}</b></span><span>Busur = <b>${frac(a*2*r,360,'π')}</b></span><span>Sudut keliling = <b>${fmt(a/2)}°</b></span>`;
    m.cek(); }
  draw();
});

/* PK11 — Kubus 3D */
lab('pk11','Kubus 3D',root=>{
  let rot=0.6, k=1/4, drag=null;
  const s=4, V={A:[0,0,0],B:[s,0,0],C:[s,s,0],D:[0,s,0],E:[0,0,s],F:[s,0,s],G:[s,s,s],H:[0,s,s]}, L=[0,s/2,s];
  root.innerHTML=`<div class="lab"><p class="muted">Kubus rusuk 4. Seret gambarnya untuk memutar. L = tengah EH, K bergerak di diagonal AG.</p><div class="sliders"></div><div class="svgbox spin"></div><p class="big"></p></div>`;
  const m=misi(root,'pk11',[
    {teks:'Putar kubusnya dan lihat posisi K dari sisi lain.',cek:s=>s.rotated},
    {teks:'Letakkan K dengan **AK : KG = 1 : 3**. Panjang KL = ?',cek:()=>k===0.25},
    {teks:'Cari posisi K yang membuat **KL paling pendek**.',cek:()=>k===0.5}]);
  const sk=slider('Posisi K di AG (0 = A, 1 = G)',0,1,0.025,k,v=>{k=Math.round(v*1000)/1000;draw();});
  const sr=slider('Putar',0,6.3,0.05,rot,v=>{rot=v;draw(true);});
  $('.sliders',root).append(sk,sr);
  const P=([x,y,z])=>{const cx=x-s/2, cy=y-s/2, c=Math.cos(rot), n=Math.sin(rot), X=cx*c-cy*n, Y=cx*n+cy*c; return [180+X*48, 165-(z-s/2)*44+Y*20];};
  function draw(rotated){
    const K=[s*k,s*k,s*k], d=Math.hypot(K[0]-L[0],K[1]-L[1],K[2]-L[2]);
    const line=(a,b,c,w,dash)=>{const p=P(a),q=P(b); return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="6 5"':''} stroke-linecap="round"/>`;};
    const dot=(a,n,c,r=4)=>{const p=P(a); return `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/><text x="${p[0]+9}" y="${p[1]-7}" font-size="14" font-weight="900" fill="${c}">${n}</text>`;};
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 360 330">${['AB','BC','CD','DA','EF','FG','GH','HE','AE','BF','CG','DH'].map(e=>line(V[e[0]],V[e[1]],'#8fa6d0',3,e.includes('D'))).join('')}
      ${line(V.A,V.G,'#8b6cf6',2.5,true)}${line(K,L,'#ff6b81',5)}${Object.entries(V).map(([n,p])=>dot(p,n,'#23304f')).join('')}${dot(L,'L','#e0364f',7)}${dot(K,'K','#1d5fd0',7)}</svg>`;
    const sq=d*d; $('.big',root).innerHTML=`K = (${fmt(K[0])}, ${fmt(K[1])}, ${fmt(K[2])}) · KL = <b>√${fmt(sq)}</b> ≈ ${fmt(d,3)}`;
    m.cek({rotated});
  }
  const box=$('.svgbox',root);
  box.onpointerdown=e=>{drag=e.clientX; box.setPointerCapture(e.pointerId);};
  box.onpointermove=e=>{ if(drag===null) return; rot=(rot+(e.clientX-drag)*.012+Math.PI*2)%(Math.PI*2); drag=e.clientX; sr.set(rot); draw(true); };
  box.onpointerup=box.onpointercancel=()=>drag=null;
  draw();
});

/* PK12 — Katak lompat */
lab('pk12','Katak Lompat',root=>{
  let mode='a',a=3,b=-3,r=-2,i=0,score=0;
  root.innerHTML=`<div class="lab"><div class="seg small"><button data-m="a" class="on">Aritmetika (ganjil/genap)</button><button data-m="g">Geometri (tanda)</button></div>
   <div class="sliders"></div><div class="pond"></div><p class="ask"></p><div class="pad guess"></div><p class="big"></p></div>`;
  const m=misi(root,'pk12',[
    {teks:'Tebak **5 lompatan berturut-turut** dengan benar (mode apa saja).',cek:s=>s>=5},
    {teks:'Mode Geometri dengan r negatif: tebak benar **6 berturut-turut**.',cek:s=>mode==='g'&&r<0&&s>=6},
    {teks:'Pakai beda **genap**, tebak 4 berturut-turut. Perhatikan polanya!',cek:s=>mode==='a'&&b%2===0&&s>=4}]);
  const sa=slider('Suku awal a',-5,9,1,a,v=>{a=v||1;reset();}), sb=slider('Beda b',-5,5,1,b,v=>{b=v;reset();}), sr=slider('Rasio r',-3,3,1,r,v=>{r=v||-1;sr.set(r);reset();});
  $('.sliders',root).append(sa,sb,sr);
  const u=n=>mode==='a'?a+n*b:a*r**n;
  const par=v=>Math.abs(v%2)?'Ganjil':'Genap', sign=v=>v>0?'Positif':v<0?'Negatif':'Nol';
  function reset(){ i=0;score=0;draw(); }
  function draw(msg){
    sb.style.display=mode==='a'?'':'none'; sr.style.display=mode==='a'?'none':'';
    const from=Math.max(0,i-4);
    $('.pond',root).innerHTML=Array.from({length:i-from+2},(_,k)=>{const n=from+k, hidden=n===i+1; return `<div class="pad-leaf ${hidden?'next':u(n)<0?'neg':''}">${n===i?'<span class="frog">🐸</span>':''}<b>${hidden?'?':u(n)}</b><small>U${n+1}</small></div>`;}).join('');
    $('.ask',root).innerHTML=`Lompatan berikutnya, <b>U${i+2}</b> itu ${mode==='a'?'ganjil atau genap':'positif atau negatif'}?`;
    const g=$('.guess',root); g.innerHTML='';
    (mode==='a'?['Ganjil','Genap']:['Positif','Negatif']).forEach(o=>{const bt=h(`<button>${o}</button>`); bt.onclick=()=>{ const v=u(i+1), ok=(mode==='a'?par(v):sign(v))===o; score=ok?score+1:0; beep(ok?'ok':'no'); i++; if(i>9){i=0;} draw(ok?`✅ Benar, ${v}`:`❌ Ternyata ${v}`); m.cek(score); }; g.appendChild(bt);});
    $('.big',root).innerHTML=`${msg?msg+' · ':''}Beruntun: <b>${score}</b>`;
  }
  $$('[data-m]',root).forEach(x=>x.onclick=()=>{mode=x.dataset.m; $$('[data-m]',root).forEach(y=>y.classList.toggle('on',x===y)); reset();});
  draw();
});

/* PK13 — Antrean ikat & sisip */
lab('pk13','Antrean Ikat & Sisip',root=>{
  let q=[], rule='ikat';
  const ppl=[...'ABCDE'], vok=['A','E']; // A & E = vokal / "genap"
  root.innerHTML=`<div class="lab"><div class="seg small"><button data-r="ikat" class="on">🔗 A & E harus nempel</button><button data-r="sisip">↔️ A & E tidak boleh nempel</button></div>
    <div class="queue"></div><div class="bench"></div><p class="feedback"></p><p class="big"></p><div class="row"><button class="btn ghost sm">Kosongkan</button></div></div>`;
  const m=misi(root,'pk13',[
    {teks:'Susun antrean yang **valid** untuk aturan "harus nempel".',cek:s=>rule==='ikat'&&s},
    {teks:'Ganti aturan: susun antrean valid "**tidak boleh** nempel".',cek:s=>rule==='sisip'&&s},
    {teks:'Aturan sisip: valid, dengan **A di paling depan** dan **E di paling belakang**.',cek:s=>rule==='sisip'&&s&&q[0]==='A'&&q[4]==='E'}]);
  function draw(){
    $('.queue',root).innerHTML=Array.from({length:5},(_,i)=>`<button class="slot ${q[i]&&vok.includes(q[i])?'hot':''}" data-i="${i}">${q[i]?AVATAR[q[i]]+'<small>'+q[i]+'</small>':i+1}</button>`).join('');
    $$('.slot',root).forEach(b=>b.onclick=()=>{q.splice(+b.dataset.i,1);draw();});
    const bn=$('.bench',root); bn.innerHTML='';
    ppl.filter(p=>!q.includes(p)).forEach(p=>{const b=h(`<button class="token ${vok.includes(p)?'hot':''}">${AVATAR[p]}<small>${p}</small></button>`); b.onclick=()=>{q.push(p);beep('pop');draw();}; bn.appendChild(b);});
    const full=q.length===5, adj=Math.abs(q.indexOf('A')-q.indexOf('E'))===1, ok=full&&(rule==='ikat'?adj:!adj), fb=$('.feedback',root);
    fb.className='feedback '+(full?(ok?'good':'bad'):''); fb.textContent=full?(ok?'✅ Valid!':'❌ Melanggar aturan. Ketuk orang di antrean untuk mengeluarkannya.'):'';
    const n=PERMS(ppl).filter(p=>(Math.abs(p.indexOf('A')-p.indexOf('E'))===1)===(rule==='ikat')).length;
    $('.big',root).innerHTML=rule==='ikat'?`Trik ikat: 4! × 2! = <b>${n}</b> antrean`:`Trik celah: 3! × P(4,2) = <b>${n}</b> antrean`;
    m.cek(ok);
  }
  $$('[data-r]',root).forEach(b=>b.onclick=()=>{rule=b.dataset.r; q=[]; $$('[data-r]',root).forEach(y=>y.classList.toggle('on',y===b)); draw();});
  $('.row button',root).onclick=()=>{q=[];draw();};
  draw();
});

/* PK14 — Titik data */
lab('pk14','Geser Titik Data',root=>{
  let d=[2,4,5,7,9], sel=0, dragging=false;
  root.innerHTML=`<div class="lab"><p class="muted">Seret bola data di garis bilangan (atau pilih lalu tekan ← →).</p><div class="svgbox drag"></div><div class="ratio"></div></div>`;
  const stat=()=>{const s=[...d].sort((a,b)=>a-b), f={}; s.forEach(v=>f[v]=(f[v]||0)+1); const top=Math.max(...Object.values(f)), mo=Object.keys(f).filter(k=>f[k]===top);
    return {mean:s.reduce((a,b)=>a+b)/s.length, med:s[2], mode:top>1?mo.map(Number):[], range:s[4]-s[0]};};
  const m=misi(root,'pk14',[
    {teks:'Buat **rata-rata 8**.',cek:s=>s.mean===8},
    {teks:'Buat **median 4** dan **modus tunggal 7**.',cek:s=>s.med===4&&s.mode.length===1&&s.mode[0]===7},
    {teks:'Buat mean = median = modus = **6** dengan jangkauan **8**.',cek:s=>s.mean===6&&s.med===6&&s.mode.join()==='6'&&s.range===8}]);
  const box=$('.svgbox',root);
  box.innerHTML='<svg viewBox="0 0 520 190" tabindex="0"></svg>';
  const svg=$('svg',box), X=v=>30+v*30.6;
  function draw(){
    const st=stat(), cnt={};
    svg.innerHTML=`<line x1="30" x2="490" y1="150" y2="150" stroke="#8fa6d0" stroke-width="4" stroke-linecap="round"/>`+
      Array.from({length:16},(_,v)=>`<text x="${X(v)}" y="175" text-anchor="middle" font-size="12" font-weight="800" fill="#57658a">${v}</text>`).join('')+
      `<path d="M${X(st.mean)},154 l-9,-0 9,-14 9,14z" fill="#ff6b81"/>`+
      d.map((v,i)=>{cnt[v]=(cnt[v]||0)+1; const y=152-cnt[v]*27+7; return `<g data-i="${i}" style="cursor:grab"><circle cx="${X(v)}" cy="${y}" r="13" fill="${i===sel?'#8b6cf6':'#2B7FFF'}" stroke="#fff" stroke-width="3"/><text x="${X(v)}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${v}</text></g>`;}).join('');
    $('.ratio',root).innerHTML=`<span>Mean <b>${fmt(st.mean)}</b></span><span>Median <b>${st.med}</b></span><span>Modus <b>${st.mode.join(', ')||'tidak ada'}</b></span><span>Jangkauan <b>${st.range}</b></span>`;
    m.cek(st);
  }
  const at=e=>{const r=svg.getBoundingClientRect(); return Math.max(0,Math.min(15,Math.round(((e.clientX-r.left)/r.width*520-30)/30.6)));};
  svg.onpointerdown=e=>{const g=e.target.closest('g'); if(!g) return; sel=+g.dataset.i; dragging=true; svg.setPointerCapture(e.pointerId); draw();};
  svg.onpointermove=e=>{ if(dragging){const v=at(e); if(v!==d[sel]){d[sel]=v;draw();}} };
  svg.onpointerup=svg.onpointercancel=()=>dragging=false;
  svg.onkeydown=e=>{ const k={ArrowLeft:-1,ArrowRight:1}[e.key]; if(k){d[sel]=Math.max(0,Math.min(15,d[sel]+k));draw();e.preventDefault();} if(e.key==='ArrowUp'){sel=(sel+1)%5;draw();e.preventDefault();} };
  const nav=h(`<div class="pad"><button>Pilih bola lain</button><button aria-label="geser kiri">←</button><button aria-label="geser kanan">→</button></div>`);
  const [p,l,rr]=$$('button',nav); p.onclick=()=>{sel=(sel+1)%5;draw();}; l.onclick=()=>{d[sel]=Math.max(0,d[sel]-1);draw();}; rr.onclick=()=>{d[sel]=Math.min(15,d[sel]+1);draw();};
  box.after(nav);
  draw();
});
})();
