/* Lab untuk dua bab baru: P vs Q (pk0) dan Persen & Soal Cerita (pk15) */
(function(){
/* pk0 — Timbangan P vs Q: cari dua nilai x yang memberi hasil berbeda */
LABS.pk0={judul:'Timbangan P vs Q', mount(root){
  const R=[{p:'x²',q:'x',f:x=>x*x,g:x=>x},{p:'2x + 3',q:'3x',f:x=>2*x+3,g:x=>3*x},{p:'x³',q:'x²',f:x=>x**3,g:x=>x*x},{p:'(x+1)²',q:'x² + 1',f:x=>(x+1)**2,g:x=>x*x+1},{p:'x² + 1',q:'2x',f:x=>x*x+1,g:x=>2*x}];
  let n=0, seen=new Set();
  root.innerHTML=`<div class="lab"><div class="seg small"></div><div class="scale"><div class="beam"><div class="pan"></div><div class="pan"></div></div><div class="pivot">▲</div></div><p class="big"></p><div class="pad"></div><p class="muted">Sudah ditemukan: <b class="found">belum ada</b></p></div>`;
  const m=misi(root,'pk0',[{teks:'Untuk **P = x², Q = x**, temukan tiga keadaan berbeda: P>Q, P<Q, dan P=Q.',cek:s=>s.n===0&&s.k===3},{teks:'Pilih pasangan **x² + 1 vs 2x**. Bisakah P lebih kecil? Coba semua angka, temukan P = Q.',cek:s=>s.n===4&&s.eq},{teks:'Pilih **(x+1)² vs x² + 1**: temukan ketiga keadaan.',cek:s=>s.n===3&&s.k===3}]);
  let x=2;
  function draw(){
    const r=R[n], P=r.f(x), Q=r.g(x), rel=P>Q?'>':P<Q?'<':'='; seen.add(rel);
    const pans=$$('.pan',root); pans[0].innerHTML=`<span class="w">P = ${r.p}<br>${fmt(P,3)}</span>`; pans[1].innerHTML=`<span class="w">Q = ${r.q}<br>${fmt(Q,3)}</span>`;
    $('.beam',root).style.transform=`rotate(${rel==='>'?-7:rel==='<'?7:0}deg)`;
    $('.big',root).innerHTML=`x = <b>${fmt(x,2)}</b> → P ${rel} Q`;
    $('.found',root).textContent=[...seen].map(s=>'P '+s+' Q').join(', ')+(seen.size>1?' → tidak dapat ditentukan!':'');
    m.cek({n,k:seen.size,eq:rel==='='});
  }
  R.forEach((r,i)=>{ const b=h(`<button class="${i?'':'on'}">${r.p} vs ${r.q}</button>`); b.onclick=()=>{n=i;seen=new Set();$$('.seg button',root).forEach(y=>y.classList.toggle('on',y===b));draw();}; $('.seg',root).appendChild(b); });
  [-3,-2,-1,-0.5,0,0.5,1,2,3,10].forEach(v=>{ const b=h(`<button>x = ${fmt(v)}</button>`); b.onclick=()=>{x=v;beep('pop');draw();}; $('.pad',root).appendChild(b); });
  draw();
}};
/* pk15 — Mesin persen */
LABS.pk15={judul:'Mesin Naik-Turun Harga', mount(root){
  let a=0,b=0;
  root.innerHTML=`<div class="lab"><p class="ask">Harga awal Rp100.000. Ubah dua kali.</p><div class="sliders"></div><div class="steps-money"></div><p class="big"></p></div>`;
  const m=misi(root,'pk15',[{teks:'Naikkan **20%**, lalu turunkan **20%**. Apakah kembali ke harga awal?',cek:s=>s.a===20&&s.b===-20},{teks:'Buat harga akhir **Rp72.000** dengan dua kali diskon.',cek:s=>s.a<0&&s.b<0&&Math.abs(s.end-72000)<1},{teks:'Sesudah turun **20%**, naikkan berapa persen supaya kembali ke Rp100.000?',cek:s=>s.a===-20&&Math.abs(s.end-100000)<1}]);
  function draw(){
    const mid=100000*(1+a/100), end=mid*(1+b/100), rp=v=>'Rp'+Math.round(v).toLocaleString('id-ID');
    $('.steps-money',root).innerHTML=[['Awal',100000],['Sesudah ubah 1',mid],['Akhir',end]].map(([l,v])=>`<div class="money"><small>${l}</small><div><i style="width:${Math.min(100,v/2000)}%"></i></div><b>${rp(v)}</b></div>`).join('');
    $('.big',root).innerHTML=`Pengali total: ${fmt(1+a/100)} × ${fmt(1+b/100)} = <b>${fmt((1+a/100)*(1+b/100),3)}</b>`;
    m.cek({a,b,end});
  }
  const s1=slider('Ubah 1 (%)',-50,50,5,0,v=>{a=v;draw();}), s2=slider('Ubah 2 (%)',-50,50,5,0,v=>{b=v;draw();});
  $('.sliders',root).append(s1,s2); draw();
}};
})();
