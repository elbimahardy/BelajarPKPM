/* Lab interaktif PM */
(function(){
const lab=(id,judul,mount)=>LABS[id]={judul,mount};
function tabs(root, list){
  root.innerHTML='<div class="seg"></div><div class="pane"></div>';
  const seg=$('.seg',root), pane=$('.pane',root);
  list.forEach(([nama,fn],i)=>{ const b=h(`<button class="${i?'':'on'}">${nama}</button>`);
    b.onclick=()=>{ $$('button',seg).forEach(x=>x.classList.remove('on')); b.classList.add('on'); pane.innerHTML=''; fn(pane); }; seg.appendChild(b); });
  list[0][1](pane);
}
const perms=a=>a.length?a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r])):[[]];
const AV={A:'🦊',B:'🐼',C:'🐸',D:'🐯',E:'🐨',F:'🐰'};

/* PM1a — Meja bundar */
function meja(root){
  let seat=Array(6).fill(null), pick=null;
  const rules={ab:false,c:false,de:false};
  root.innerHTML=`<div class="lab">
   <div class="rules"><span>Syarat aktif:</span>
     <label class="check"><input type="checkbox" data-r="ab"> A & B harus sebelahan</label>
     <label class="check"><input type="checkbox" data-r="c"> C tidak boleh di sebelah A/B</label>
     <label class="check"><input type="checkbox" data-r="de"> D & E berhadapan</label></div>
   <div class="table-wrap"><div class="table">Meja<br>Bundar</div></div>
   <div class="bench"></div>
   <p class="feedback" role="status"></p>
   <div class="stat"><div><b class="n"></b><span>susunan memenuhi syarat (dari 120)</span></div><button class="btn ghost sm">Kosongkan kursi</button></div></div>`;
  const ok=(s,r)=>{ const p=x=>s.indexOf(x), adj=(a,b)=>[1,5].includes((p(a)-p(b)+6)%6);
    return (!r.ab||adj('A','B')) && (!r.c||(!adj('C','A')&&!adj('C','B'))) && (!r.de||(p('D')-p('E')+6)%6===3); };
  const all=perms([...'BCDEF']).map(r=>['A',...r]);
  const count=()=>all.filter(s=>ok(s,rules)).length;
  const m=misi(root,'pm1',[
    {teks:'Dudukkan 6 sahabat (ketuk karakter, lalu ketuk kursi; atau seret).',cek:s=>s.full},
    {teks:'Aktifkan syarat **A & B sebelahan** dan **D & E berhadapan**, lalu isi meja sampai valid.',cek:s=>s.full&&rules.ab&&rules.de&&s.valid},
    {teks:'Aktifkan **ketiga** syarat dan buat susunan yang valid.',cek:s=>s.full&&rules.ab&&rules.c&&rules.de&&s.valid}]);
  const wrap=$('.table-wrap',root), bench=$('.bench',root);
  function place(i,x){ const old=seat.indexOf(x); if(old>=0) seat[old]=seat[i]; seat[i]=x; pick=null; beep('pop'); draw(); }
  function draw(){
    $$('.seat',wrap).forEach(e=>e.remove());
    seat.forEach((x,i)=>{ const a=i*Math.PI/3-Math.PI/2;
      const b=h(`<button class="seat ${x?'full':''}" style="left:${50+40*Math.cos(a)}%;top:${50+40*Math.sin(a)}%" aria-label="Kursi ${i+1}">${x?AV[x]+'<small>'+x+'</small>':i+1}</button>`);
      b.onclick=()=>{ if(pick) place(i,pick); else if(x){ seat[i]=null; draw(); } };
      b.ondragover=e=>e.preventDefault(); b.ondrop=e=>{ e.preventDefault(); const d=e.dataTransfer.getData('text'); if(AV[d]) place(i,d); };
      wrap.appendChild(b); });
    bench.innerHTML='';
    Object.keys(AV).filter(x=>!seat.includes(x)).forEach(x=>{ const b=h(`<button class="token ${pick===x?'on':''}" draggable="true">${AV[x]}<small>${x}</small></button>`);
      b.onclick=()=>{pick=pick===x?null:x; draw();}; b.ondragstart=e=>e.dataTransfer.setData('text',x); bench.appendChild(b); });
    const full=seat.every(Boolean), valid=full&&ok(seat,rules), fb=$('.feedback',root);
    fb.className='feedback '+(full?(valid?'good':'bad'):'');
    fb.textContent=full?(valid?'✅ Susunan valid!':'❌ Ada syarat yang dilanggar. Tukar posisi (ketuk kursi untuk mengosongkan).'):'';
    $('.n',root).textContent=count();
    m.cek({full,valid});
  }
  $$('[data-r]',root).forEach(c=>c.onchange=()=>{rules[c.dataset.r]=c.checked; draw();});
  $('.stat button',root).onclick=()=>{seat=Array(6).fill(null); draw();};
  draw();
}
/* PM1b — Ambil ayam: ruang sampel menyempit */
function ayam(root){
  let B=3,J=3,cond='none';
  root.innerHTML=`<div class="lab"><div class="sliders"></div>
   <div class="seg small"><button data-c="none" class="on">Tanpa syarat</button><button data-c="min1">Diketahui minimal 1 betina</button><button data-c="first">Diketahui ayam pertama betina</button></div>
   <p class="muted">Tiap kotak = satu kemungkinan mengambil 2 ayam. Kuning = dua-duanya betina. Pudar = sudah dicoret oleh syarat.</p>
   <div class="space"></div>
   <p class="big"></p>
   <div class="row"><button class="btn draw">🐔 Ambil 2 ayam acak</button><span class="picked"></span></div></div>`;
  const m=misi(root,'pm1b',[
    {teks:'Ketuk **Diketahui minimal 1 betina** dan lihat ruang sampelnya menyempit.',cek:()=>cond==='min1'},
    {teks:'Atur ayam supaya P(keduanya betina | minimal 1 betina) tepat **1/3**.',cek:s=>cond==='min1'&&s.num*3===s.den},
    {teks:'Ambil ayam acak sampai dapat **dua betina**.',cek:s=>s.got}]);
  const sl=$('.sliders',root);
  sl.append(slider('Ayam betina 🐔',2,6,1,B,v=>{B=v;draw();}), slider('Ayam jantan 🐓',1,6,1,J,v=>{J=v;draw();}));
  const pairs=()=>{ const a=[...Array(B).fill('🐔'),...Array(J).fill('🐓')], out=[];
    for(let i=0;i<a.length;i++) for(let j=0;j<a.length;j++){ if(i===j) continue; if(cond!=='first'&&j<i) continue; out.push([a[i],a[j]]); } return out; };
  function draw(got){
    let num=0,den=0;
    $('.space',root).innerHTML=pairs().map(([x,y])=>{ const bb=x==='🐔'&&y==='🐔';
      const keep=cond==='none'||(cond==='min1'?(x==='🐔'||y==='🐔'):x==='🐔'); if(keep){den++; if(bb)num++;}
      return `<i class="${bb?'bb':''} ${keep?'':'out'}">${x}${y}</i>`; }).join('');
    const g=(a,b)=>b?g(b,a%b):a, f=g(num,den)||1;
    $('.big',root).innerHTML=`Peluang = <b>${num}</b> / <b>${den}</b>${f>1?` = <b>${num/f}/${den/f}</b>`:''}`;
    m.cek({num,den,got});
  }
  $$('[data-c]',root).forEach(b=>b.onclick=()=>{cond=b.dataset.c; $$('[data-c]',root).forEach(x=>x.classList.toggle('on',x===b)); draw();});
  $('.draw',root).onclick=()=>{ const a=shuffle([...Array(B).fill('🐔'),...Array(J).fill('🐓')]).slice(0,2);
    $('.picked',root).innerHTML=`<span class="hop">${a[0]}</span><span class="hop">${a[1]}</span>`; beep('pop'); draw(a[0]==='🐔'&&a[1]==='🐔'); };
  draw();
}
lab('pm1','Meja Bundar & Ambil Ayam',r=>tabs(r,[['🪑 Meja Bundar',meja],['🐔 Peluang Bersyarat',ayam]]));

/* PM2 — Tangga pertumbuhan */
lab('pm2','Tangga Pertumbuhan',root=>{
  let mode='a', a=2,b=3,r=0.5;
  root.innerHTML=`<div class="lab"><div class="seg small"><button data-m="a" class="on">Aritmetika</button><button data-m="g">Geometri</button><button data-m="t">Pohon (tak hingga)</button></div>
   <div class="sliders"></div><div class="bars"></div><p class="big"></p></div>`;
  const m=misi(root,'pm2',[
    {teks:'Mode Aritmetika: buat **suku ke-8 = 30**.',cek:s=>mode==='a'&&s.u[7]===30},
    {teks:'Mode Geometri: buat jumlah 8 suku tepat **765**.',cek:s=>mode==='g'&&Math.abs(s.sum-765)<1e-6},
    {teks:'Mode Pohon: buat tinggi maksimum pertambahan **S∞ = 24** dengan r = 0,75.',cek:s=>mode==='t'&&r===0.75&&Math.abs(s.inf-24)<1e-6}]);
  const sa=slider('Suku awal a',1,12,1,a,v=>{a=v;draw();}), sb=slider('Beda b',-3,8,1,b,v=>{b=v;draw();}), sr=slider('Rasio r',0.25,3,0.25,r,v=>{r=v;draw();});
  $('.sliders',root).append(sa,sb,sr);
  function draw(){
    sb.style.display=mode==='a'?'':'none'; sr.style.display=mode==='a'?'none':'';
    const u=Array.from({length:8},(_,i)=>mode==='a'?a+i*b:a*r**i), sum=u.reduce((x,y)=>x+y,0), inf=r<1?a/(1-r):Infinity;
    const shown = mode==='t' ? u.map((_,i)=>u.slice(0,i+1).reduce((x,y)=>x+y,0)) : u;
    const max=Math.max(1,...shown.map(Math.abs), mode==='t'&&r<1?inf:0);
    $('.bars',root).innerHTML=(mode==='t'&&r<1?`<div class="limit" style="bottom:${inf/max*85+8}%"><span>batas ${fmt(inf)}</span></div>`:'')+
      shown.map((v,i)=>`<div class="bar ${v<0?'neg':''}"><em>${fmt(v)}</em><i style="height:${Math.abs(v)/max*85}%"></i><span>${mode==='t'?'🌳':'U'+(i+1)}</span></div>`).join('');
    $('.big',root).innerHTML = mode==='a'?`U8 = <b>${fmt(u[7])}</b> · S8 = <b>${fmt(sum)}</b>` : mode==='g'?`S8 = <b>${fmt(sum)}</b>${r<1?` · S∞ = <b>${fmt(inf)}</b>`:' · S∞ tidak ada (r ≥ 1)'}` : r<1?`Tiap tahun tumbuh lagi ${fmt(r*100)}% dari tambahan sebelumnya. Tidak akan lewat <b>${fmt(inf)}</b>.`:'r ≥ 1: pohonnya tumbuh tanpa batas! Turunkan r di bawah 1.';
    m.cek({u,sum,inf});
  }
  $$('[data-m]',root).forEach(x=>x.onclick=()=>{mode=x.dataset.m; $$('[data-m]',root).forEach(y=>y.classList.toggle('on',x===y)); if(mode!=='a'&&mode==='t'&&r>=1){r=.5;sr.set(r);} draw();});
  draw();
});

/* PM3 — Simulasi lampu */
lab('pm3','Lampu & Bayangan',root=>{
  let L=5, t=2, d=5;
  root.innerHTML=`<div class="lab"><div class="sliders"></div><div class="svgbox"></div><p class="big"></p>
    <div class="ratio"></div></div>`;
  const bay=()=>t*d/(L-t);
  const m=misi(root,'pm3',[
    {teks:'Buat panjang bayangan tepat **2 m**.',cek:()=>Math.abs(bay()-2)<1e-6},
    {teks:'Buat perbandingan segitiga besar : kecil **k = 2** (sisi 2×, luas 4×).',cek:()=>Math.abs(L/t-2)<1e-6},
    {teks:'Buat bayangan **dua kali** jarak anak ke tiang (bayangan = 2d).',cek:()=>Math.abs(bay()-2*d)<1e-6}]);
  $('.sliders',root).append(slider('Tinggi lampu (m)',3,8,0.5,L,v=>{L=v;draw();}), slider('Tinggi anak (m)',1,2.5,0.5,t,v=>{t=v;draw();}), slider('Jarak dari tiang d (m)',1,8,0.5,d,v=>{d=v;draw();}));
  function draw(){
    const b=bay(), span=d+b, sc=Math.min(420/Math.max(span,6), 230/L), X=x=>50+x*sc, Y=y=>260-y*sc;
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 520 290" role="img" aria-label="Lampu, anak, dan bayangan">
      <rect x="0" y="260" width="520" height="30" fill="#e4ecf7"/>
      <polygon points="${X(0)},${Y(L)} ${X(0)},${Y(0)} ${X(span)},${Y(0)}" fill="#ffe9a8" opacity=".55"/>
      <line x1="${X(d)}" y1="260" x2="${X(span)}" y2="260" stroke="#3b4668" stroke-width="10" stroke-linecap="round"/>
      <line x1="${X(0)}" y1="260" x2="${X(0)}" y2="${Y(L)}" stroke="#7a89ab" stroke-width="6"/>
      <circle cx="${X(0)}" cy="${Y(L)}" r="13" fill="#ffc533" stroke="#fff" stroke-width="3"/>
      <line x1="${X(0)}" y1="${Y(L)}" x2="${X(span)}" y2="260" stroke="#f5a800" stroke-width="2.5" stroke-dasharray="7 6"/>
      <line x1="${X(d)}" y1="260" x2="${X(d)}" y2="${Y(t)+14}" stroke="#2B7FFF" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${X(d)}" cy="${Y(t)+9}" r="10" fill="#2B7FFF"/>
      <g font-size="13" font-weight="800" fill="#23304f" text-anchor="middle">
        <text x="${X(0)+24}" y="${Y(L/2)}">${fmt(L)} m</text><text x="${X(d)+28}" y="${Y(t/2)}">${fmt(t)} m</text>
        <text x="${X(d/2)}" y="280">d = ${fmt(d)}</text><text x="${X(d+b/2)}" y="280">bayangan ${fmt(b)}</text></g></svg>`;
    $('.big',root).innerHTML=`${fmt(t)} / ${fmt(L)} = bayangan / (d + bayangan) → bayangan = <b>${fmt(b)} m</b>`;
    $('.ratio',root).innerHTML=`<span>Sisi besar : kecil, k = <b>${fmt(L/t)}</b></span><span>Luas besar : kecil = k² = <b>${fmt((L/t)**2)}</b></span>`;
    m.cek();
  }
  draw();
});

/* PM4 — Dashboard stok & pie ganda */
function stok(root){
  const days=['Sen','Sel','Rab','Kam','Jum'], sup=[8,14,9,10,8], sold=[4,12,8,12,8];
  root.innerHTML=`<div class="lab"><div class="svgbox"></div><div class="stok-grid"></div><p class="big"></p></div>`;
  const calc=()=>{let s=0; return sup.map((v,i)=>s+=v-sold[i]);};
  const m=misi(root,'pm4',[
    {teks:'Buat stok **Rabu = 10** (ubah pasokan atau penjualan).',cek:s=>s[2]===10},
    {teks:'Buat gudang **habis pas** di hari Jumat (stok 0, tanpa pernah minus).',cek:s=>s[4]===0&&s.every(v=>v>=0)},
    {teks:'Buat **Kamis** jadi satu-satunya hari dengan stok terbanyak, minimal 12.',cek:s=>s[3]>=12&&s.every((v,i)=>i===3||v<s[3])}]);
  $('.stok-grid',root).innerHTML='<span></span>'+days.map(d=>`<b>${d}</b>`).join('')+['Masuk','Terjual'].map((n,r)=>`<span>${n}</span>`+days.map((d,i)=>`<div class="stepper" data-r="${r}" data-i="${i}"><button aria-label="tambah ${n} ${d}">+</button><output></output><button aria-label="kurangi ${n} ${d}">−</button></div>`).join('')).join('');
  $$('.stepper',root).forEach(st=>{ const arr=+st.dataset.r?sold:sup, i=+st.dataset.i, [up,dn]=$$('button',st);
    up.onclick=()=>{arr[i]=Math.min(30,arr[i]+1);draw();}; dn.onclick=()=>{arr[i]=Math.max(0,arr[i]-1);draw();}; });
  function draw(){
    const s=calc(), lo=Math.min(0,...s), hi=Math.max(12,...s,...sup,...sold), X=i=>60+i*100, Y=v=>190-(v-lo)/(hi-lo)*160;
    const line=(a,c,w)=>`<polyline points="${a.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`+a.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="${w+1}" fill="${c}"/>`).join('');
    $('.svgbox',root).innerHTML=`<svg viewBox="0 0 520 230"><line x1="30" x2="500" y1="${Y(0)}" y2="${Y(0)}" stroke="#c6d3ea"/>
      ${line(sup,'#27c08a',2)}${line(sold,'#ff6b81',2)}${line(s,'#2B7FFF',5)}
      <g font-size="13" font-weight="800" text-anchor="middle">${s.map((v,i)=>`<text x="${X(i)}" y="${Y(v)-12}" fill="${v<0?'#e0364f':'#1d5fd0'}">${v}</text><text x="${X(i)}" y="222" fill="#57658a">${days[i]}</text>`).join('')}</g></svg>
      <div class="legend"><span style="--c:#2B7FFF">Stok kumulatif</span><span style="--c:#27c08a">Masuk</span><span style="--c:#ff6b81">Terjual</span></div>`;
    $$('.stepper',root).forEach(st=>$('output',st).textContent=(+st.dataset.r?sold:sup)[+st.dataset.i]);
    $('.big',root).innerHTML=`Total terjual <b>${sold.reduce((a,b)=>a+b)}</b> · Stok akhir <b>${s[4]}</b>${s.some(v=>v<0)?' · ⚠️ stok minus, tidak mungkin di dunia nyata':''}`;
    m.cek(s);
  }
  draw();
}
function pie(root){
  const TOT=120, P=[{n:'Komposisi',k:['Organik','Plastik','Kertas','Lainnya'],v:[40,20,15,25]},{n:'Pengelolaan',k:['Kompos','Daur ulang','Bakar','TPA'],v:[10,25,15,50]}];
  const col=['#27c08a','#2B7FFF','#ffa62b','#8b6cf6'];
  root.innerHTML=`<div class="lab"><p class="muted">Total sampah 120 ton. Ketuk irisan untuk +5% (diambil dari irisan berikutnya).</p><div class="pies"></div><p class="big"></p></div>`;
  let sel=[0,0];
  const m=misi(root,'pm4b',[
    {teks:'Buat **Plastik = 36 ton**.',cek:()=>P[0].v[1]===30},
    {teks:'Buat **Kompos** tepat **setengah** dari Organik (dalam ton).',cek:()=>P[1].v[0]*2===P[0].v[0]},
    {teks:'Buat **Daur ulang 48 ton** dan **TPA 30 ton**.',cek:()=>P[1].v[1]===40&&P[1].v[3]===25}]);
  function draw(){
    const box=$('.pies',root); box.innerHTML='';
    P.forEach((p,pi)=>{ let acc=0; const arcs=p.v.map((v,i)=>{ const a0=acc/100*2*Math.PI-Math.PI/2; acc+=v; const a1=acc/100*2*Math.PI-Math.PI/2; if(!v) return '';
        const pt=a=>`${100+90*Math.cos(a)},${100+90*Math.sin(a)}`, mid=(a0+a1)/2;
        return `<g data-i="${i}" tabindex="0" role="button" aria-label="${p.k[i]} ${v}%"><path d="M100,100 L${pt(a0)} A90,90 0 ${v>50?1:0} 1 ${pt(a1-.0001)} Z" fill="${col[i]}" stroke="#fff" stroke-width="3"/><text x="${100+58*Math.cos(mid)}" y="${105+58*Math.sin(mid)}" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${v}%</text></g>`; }).join('');
      const el=h(`<div><h4>${p.n}</h4><svg viewBox="0 0 200 200">${arcs}</svg><ul>${p.k.map((k,i)=>`<li style="--c:${col[i]}"><button data-i="${i}">${k}: <b>${fmt(p.v[i]*TOT/100)} ton</b> (${p.v[i]}%)</button></li>`).join('')}</ul></div>`);
      $$('[data-i]',el).forEach(g=>{ const act=()=>{ const i=+g.dataset.i; let j=(i+1)%4; for(let n=0;n<3&&p.v[j]<5;n++) j=(j+1)%4; if(j!==i&&p.v[j]>=5){p.v[j]-=5;p.v[i]+=5;beep('pop');draw();} };
        g.onclick=act; g.onkeydown=e=>{if(e.key==='Enter')act();}; });
      box.appendChild(el); });
    $('.big',root).innerHTML=`Organik yang tidak dikomposkan (jika semua kompos dari organik): <b>${fmt(Math.max(0,P[0].v[0]-P[1].v[0])*TOT/100)} ton</b>`;
    m.cek();
  }
  draw();
}
lab('pm4','Gudang Stok & Pie Chart',r=>tabs(r,[['📈 Gudang Stok',stok],['🥧 Pie Chart Ganda',pie]]));

/* PM5 — Kasir paket: kombinasikan persamaan */
lab('pm5','Kasir Paket',root=>{
  const ITEM=['🪵','🧱','🔩'];
  const R=[
    {teks:'Buat keranjang berisi tepat **1 kayu, 1 tembok, 1 besi**. Berapa harganya?',p:[[[2,3,1],318],[[1,0,2],102]],t:[1,1,1],i:ITEM},
    {teks:'Dari struk yang sama, sisakan **tembok dikurangi besi** (t − b).',p:[[[2,3,1],318],[[1,0,2],102]],t:[0,1,-1],i:ITEM},
    {teks:'Toko abon: sisakan **1 abon ayam** saja.',p:[[[3,2,1],440],[[2,2,1],350]],t:[1,0,0],i:['🐔','🐄','🐟']}];
  let n=0, c=[1,0];
  root.innerHTML=`<div class="lab"><p class="muted">Atur berapa kali tiap struk dipakai. Angka minus artinya struk itu dikurangkan. Boleh dibagi juga.</p>
    <div class="receipts"></div><div class="cart"></div><p class="big"></p></div>`;
  const m=misi(root,'pm5',R.map((r,i)=>({teks:r.teks,cek:()=>n===i&&res().slice(0,3).every((v,k)=>Math.abs(v-r.t[k])<1e-6)})));
  n=Math.min(m.i,R.length-1);
  let div=1;
  const res=()=>{const r=R[n]; return [0,1,2].map(k=>(c[0]*r.p[0][0][k]+c[1]*r.p[1][0][k])/div).concat((c[0]*r.p[0][1]+c[1]*r.p[1][1])/div);};
  const show=(v,i)=>v.map((q,k)=>Math.abs(q)<1e-9?'':`<span class="item ${q<0?'neg':''}">${q<0?'−':''}${fmt(Math.abs(q))}× ${i[k]}</span>`).join('')||'<span class="muted">kosong</span>';
  function draw(){
    const r=R[n], box=$('.receipts',root); box.innerHTML='';
    r.p.forEach(([v,pr],k)=>{ const el=h(`<div class="receipt"><b>Struk ${k+1}</b><div>${show(v,r.i)}</div><em>Rp${pr}.000</em><div class="mult"><button aria-label="kurangi">−</button><span>dipakai ×${c[k]}</span><button aria-label="tambah">+</button></div></div>`);
      const [a,b]=$$('button',el); a.onclick=()=>{c[k]=Math.max(-4,c[k]-1);draw();}; b.onclick=()=>{c[k]=Math.min(4,c[k]+1);draw();}; box.appendChild(el); });
    const v=res();
    $('.cart',root).innerHTML=`<b>🛒 Hasil gabungan</b><div>${show(v.slice(0,3),r.i)}</div><label>lalu dibagi <select>${[1,2,3,4].map(x=>`<option ${x===div?'selected':''}>${x}</option>`).join('')}</select></label>`;
    $('select',root).onchange=e=>{div=+e.target.value;draw();};
    $('.big',root).innerHTML=`Harganya <b>Rp${fmt(v[3],2)}.000</b>`;
    if(m.cek()){ setTimeout(()=>{ n=Math.min(m.i,R.length-1); c=[1,0]; div=1; draw(); },1600); }
  }
  draw();
});

/* PM6a — Balapan */
function balap(root){
  let vx=50,vy=70,jeda=2,anim=0;
  root.innerHTML=`<div class="lab"><div class="sliders"></div>
    <div class="track"><div class="lane"><span class="car x">🚗</span></div><div class="lane"><span class="car y">🏎️</span></div></div>
    <p class="big"></p><button class="btn go">🏁 Mulai balapan</button></div>`;
  const T=()=>vy>vx? vx*jeda/(vy-vx) : Infinity;
  const m=misi(root,'pm6',[
    {teks:'Atur supaya mobil merah (Y) menyusul **2 jam** setelah berangkat, lalu jalankan.',cek:s=>s&&Math.abs(T()-2)<1e-6},
    {teks:'Buat titik temu di **km 300**, lalu jalankan.',cek:s=>s&&Math.abs(vy*T()-300)<1e-6},
    {teks:'X = 50 km/jam, Y berangkat 2 jam kemudian. Cari kecepatan Y agar menyusul setelah **2,5 jam**.',cek:s=>s&&vx===50&&jeda===2&&vy===90}]);
  $('.sliders',root).append(slider('Kecepatan X (km/jam)',20,100,5,vx,v=>{vx=v;reset();}), slider('Kecepatan Y (km/jam)',20,150,5,vy,v=>{vy=v;reset();}), slider('Y berangkat telat (jam)',0.5,4,0.5,jeda,v=>{jeda=v;reset();}));
  const cx=$('.car.x',root), cy=$('.car.y',root);
  function reset(){ cancelAnimationFrame(anim); cx.style.left=cy.style.left='0%'; $('.big',root).innerHTML='Berapa lama sampai Y menyusul? Hitung dulu, baru jalankan.'; }
  $('.go',root).onclick=()=>{
    cancelAnimationFrame(anim);
    const t=T(), total=isFinite(t)?t+jeda:jeda+4, maxS=vx*total*1.15, dur=3500, t0=performance.now();
    const step=now=>{ if(!cx.isConnected) return; const p=Math.min(1,(now-t0)/dur), jam=p*total;
      cx.style.left=(vx*jam/maxS*92)+'%'; cy.style.left=(vy*Math.max(0,jam-jeda)/maxS*92)+'%';
      $('.big',root).innerHTML=`Jam ke-<b>${fmt(jam,1)}</b> · X: ${fmt(vx*jam,0)} km · Y: ${fmt(vy*Math.max(0,jam-jeda),0)} km`;
      if(p<1) anim=requestAnimationFrame(step); else { $('.big',root).innerHTML=isFinite(t)?`🎯 Tersusul! <b>${fmt(t)} jam</b> setelah Y berangkat, di km <b>${fmt(vy*t)}</b>.`:'Y tidak pernah menyusul. Kecepatannya harus lebih besar dari X.'; m.cek(isFinite(t)); } };
    anim=requestAnimationFrame(step);
  };
  reset();
}
function cicil(root){
  let harga=10,disk=20,dp=10,bunga=6,bln=12;
  root.innerHTML=`<div class="lab"><div class="sliders"></div><div class="stack"></div><p class="big"></p></div>`;
  const calc=()=>{const net=harga*1e6*(1-disk/100), um=harga*1e6*dp/100, pokok=Math.max(0,net-um), bg=pokok*bunga/100*bln/12; return {net,um,pokok,bg,ang:(pokok+bg)/bln};};
  const rp=v=>'Rp'+Math.round(v).toLocaleString('id-ID');
  const m=misi(root,'pm6b',[
    {teks:'Buat angsuran tepat **Rp385.000** per bulan untuk HP Rp10 juta diskon 20%.',cek:s=>harga===10&&disk===20&&Math.abs(s.ang-385000)<1},
    {teks:'Masih HP yang sama: tekan angsuran di **bawah Rp300.000**.',cek:s=>harga===10&&disk===20&&s.ang<300000},
    {teks:'Buat total bunga tepat **Rp1.000.000**.',cek:s=>Math.abs(s.bg-1e6)<1}]);
  $('.sliders',root).append(slider('Harga resmi (juta)',2,20,1,harga,v=>{harga=v;draw();}), slider('Diskon (%)',0,50,5,disk,v=>{disk=v;draw();}), slider('DP (% harga resmi)',0,50,5,dp,v=>{dp=v;draw();}), slider('Bunga tunggal (%/tahun)',0,24,1,bunga,v=>{bunga=v;draw();}), slider('Lama (bulan)',2,36,1,bln,v=>{bln=v;draw();}));
  function draw(){ const s=calc(), tot=s.um+s.pokok+s.bg||1;
    $('.stack',root).innerHTML=[['DP',s.um,'#27c08a'],['Pokok utang',s.pokok,'#2B7FFF'],['Bunga',s.bg,'#ff6b81']].map(([n,v,c])=>`<div style="flex:${v/tot};background:${c}" title="${n}"></div>`).join('');
    $('.big',root).innerHTML=`<span class="legend"><span style="--c:#27c08a">DP ${rp(s.um)}</span><span style="--c:#2B7FFF">Pokok ${rp(s.pokok)}</span><span style="--c:#ff6b81">Bunga ${rp(s.bg)}</span></span><br>Angsuran <b>${rp(s.ang)}</b> × ${bln} bulan`;
    m.cek(s);
  }
  draw();
}
lab('pm6','Balapan & Simulator Cicilan',r=>tabs(r,[['🏎️ Susul-menyusul',balap],['📱 Cicilan HP',cicil]]));
window.labTabs=tabs; window.AVATAR=AV; window.PERMS=perms;
})();
