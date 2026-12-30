/* ARENA GAME — 6 game petualangan dengan nyawa, waktu, dan level */
(function(){
const HEARTS=3, ROUNDS=8;
const pick=a=>a[rnd(0,a.length-1)];
const opts=(ans,wrong)=>shuffle([ans,...[...new Set(wrong)].filter(x=>x!==ans).slice(0,2)]);
const rp=n=>'Rp'+n.toLocaleString('id-ID');

/* kerangka bersama: ronde(ctx) menggambar 1 tantangan lalu memanggil ctx.selesai(benar, pesan) */
function main(root,id){
  const G=GAMES[id]; S.game=S.game||{};
  let ronde=0, nyawa=HEARTS, skor=0, timer=0;
  const stop=()=>clearInterval(timer);
  function intro(){
    stop(); root.innerHTML=`<div class="arcade center"><div class="big-ico">${G.ikon}</div><h2>${G.judul}</h2><p>${G.cerita}</p><p class="note">${G.cara}</p><p class="muted">${ROUNDS} ronde · ${HEARTS} nyawa · rekor: ${S.game[id]||0}</p><button class="btn big" style="align-self:center">Mulai ▶</button></div>`;
    $('button',root).onclick=()=>{ ronde=0; nyawa=HEARTS; skor=0; next(); };
  }
  function next(){
    stop(); if(!root.isConnected) return;
    if(ronde>=ROUNDS||nyawa<=0) return akhir();
    root.innerHTML=`<div class="arcade"><div class="hud"><span>${'❤️'.repeat(nyawa)}${'🤍'.repeat(HEARTS-nyawa)}</span><span class="chip">Ronde ${ronde+1}/${ROUNDS}</span><span>⭐ <b>${skor}</b></span></div><div class="waktu"><i></i></div><div class="arena-area"></div><p class="feedback" role="status"></p></div>`;
    let done=false, sisa=G.waktu(ronde);
    const total=sisa, bar=$('.waktu i',root);
    const ctx={ area:$('.arena-area',root), ronde,
      selesai(ok,msg,delay){ if(done) return; done=true; stop(); ronde++;
        if(ok){ skor+=10+Math.ceil(sisa/total*10); beep('ok'); } else { nyawa--; beep('no'); }
        const fb=$('.feedback',root); fb.className='feedback '+(ok?'good':'bad'); fb.textContent=(ok?'Mantap! ':'Yah! ')+msg;
        $$('.arena-area button,.arena-area input',root).forEach(x=>x.disabled=true);
        const b=h(`<button class="btn">${ronde>=ROUNDS||nyawa<=0?'Lihat hasil':'Ronde berikutnya'} →</button>`); b.onclick=next; fb.appendChild(b);
      }, aktif:()=>!done };
    G.ronde(ctx);
    timer=setInterval(()=>{ if(!bar.isConnected) return stop(); sisa-=.25; bar.style.width=Math.max(0,sisa/total*100)+'%'; bar.className=sisa<total*.25?'low':''; if(sisa<=0) ctx.selesai(false,'Waktu habis.'); },250);
  }
  function akhir(){
    const menang=nyawa>0, rekor=S.game[id]||0;
    if(skor>rekor){ S.game[id]=skor; save(); }
    if(skor) addXP(Math.round(skor/4),G.judul);
    if(menang){ confetti(); beep('win'); }
    root.innerHTML=`<div class="arcade center"><div class="big-ico">${menang?'🏆':'💪'}</div><h2>${menang?'Kamu menang!':'Nyawa habis'}</h2><div class="score">${skor}</div><p>${skor>rekor?'Rekor baru!':'Rekor: '+rekor}</p><button class="btn big" style="align-self:center">Main lagi</button></div>`;
    $('button',root).onclick=()=>{ ronde=0; nyawa=HEARTS; skor=0; next(); };
  }
  intro();
}
function pilihan(ctx,list,ans,label,why){
  const box=h('<div class="pad choices"></div>'); ctx.area.appendChild(box);
  list.forEach(o=>{ const b=h(`<button>${label(o)}</button>`); b.onclick=()=>{ b.classList.add('on'); ctx.selesai(o===ans,why); }; box.appendChild(b); });
}

const GAMES={
gerbang:{judul:'Penjaga Gerbang',ikon:'🏰',topik:'Faktor prima',warna:'ungu',
  cerita:'Monster bernomor menyerbu gerbang! Satu-satunya senjata: panah bilangan prima.',
  cara:'Tembak dengan prima yang membagi habis angkanya sampai monster tersisa 1. Panah yang salah membuat monster maju.',
  waktu:r=>30-r,
  ronde(c){
    const P=[2,3,5,7,11]; let n=1; for(let i=0;i<3+Math.floor(c.ronde/2);i++) n*=pick(c.ronde<3?[2,3,5]:P);
    const asal=n, used=[]; let pos=0;
    c.area.innerHTML=`<div class="field"><span class="castle">🏰</span><div class="monster" style="left:82%"><span>👾</span><b>${n}</b></div></div><p class="big used">Panahmu: —</p><div class="pad"></div>`;
    const m=$('.monster',c.area);
    P.forEach(p=>{ const b=h(`<button>🏹 ${p}</button>`); b.onclick=()=>{ if(!c.aktif()) return;
      if(n%p){ pos++; beep('no'); m.style.left=(82-pos*24)+'%'; if(pos>=3) c.selesai(false,`Monster sampai gerbang. ${asal} punya faktor lain.`); else toast(`${n} tidak habis dibagi ${p}`); return; }
      n/=p; used.push(p); beep('pop'); $('b',m).textContent=n; $('.used',c.area).textContent='Panahmu: '+used.join(' × ');
      if(n===1) c.selesai(true,`${asal} = ${[...used].sort((a,b)=>a-b).join(' × ')}`); }; $('.pad',c.area).appendChild(b); });
  }},
bayang:{judul:'Pemburu Bayangan',ikon:'🔦',topik:'Segitiga sebangun',warna:'kuning',
  cerita:'Ada koin di lantai. Koin hanya bisa diambil kalau ujung bayangan temanmu tepat menyentuhnya.',
  cara:'Geser posisi temanmu (jarak dari tiang lampu), lalu tekan Nyalakan. Hitung dulu: h/H = bayangan/(jarak + bayangan).',
  waktu:()=>60,
  ronde(c){
    const [H,hh]=pick([[4,1],[6,2],[5,1],[6,1.5],[4,2],[8,2]]);
    let d=pick([2,3,4,5,6,8,9]); const b=d*hh/(H-hh), coin=d+b; const Lx=coin;
    let jarak=1;
    c.area.innerHTML=`<p class="ask">Lampu ${fmt(H)} m · temanmu ${fmt(hh)} m · koin ${fmt(coin)} m dari tiang.</p><div class="svgbox"></div><label class="slider"><span>Jarak teman dari tiang <output>1 m</output></span><input type="range" min="0.5" max="${Math.ceil(coin)}" step="0.5" value="1"></label><button class="btn go">Nyalakan 💡</button>`;
    const draw=on=>{ const sx=x=>40+x*(320/Math.max(coin,jarak*H/(H-hh))), top=30, gy=200, sy=v=>gy-v/H*(gy-top), end=jarak*H/(H-hh);
      $('.svgbox',c.area).innerHTML=`<svg viewBox="0 0 400 230"><line x1="10" y1="200" x2="395" y2="200" stroke="#17244a" stroke-width="3"/><line x1="40" y1="200" x2="40" y2="30" stroke="#7a89ab" stroke-width="6"/><circle cx="40" cy="30" r="13" fill="#ffc533"/>
      <text x="${sx(coin)}" y="208" font-size="22" text-anchor="middle">🪙</text><line x1="${sx(jarak)}" y1="200" x2="${sx(jarak)}" y2="${sy(hh)}" stroke="#2B7FFF" stroke-width="9" stroke-linecap="round"/><circle cx="${sx(jarak)}" cy="${sy(hh)}" r="8" fill="#2B7FFF"/>
      ${on?`<line x1="40" y1="30" x2="${sx(end)}" y2="200" stroke="#ffb627" stroke-width="3" stroke-dasharray="8 5"/><line x1="${sx(jarak)}" y1="214" x2="${sx(end)}" y2="214" stroke="#8b6cf6" stroke-width="7"/>`:''}</svg>`; };
    const i=$('input',c.area); i.oninput=()=>{ jarak=+i.value; $('output',c.area).textContent=fmt(jarak)+' m'; draw(false); };
    $('.go',c.area).onclick=()=>{ if(!c.aktif()) return; draw(true); c.selesai(Math.abs(jarak*H/(H-hh)-coin)<.05,`Jarak yang pas ${fmt(d)} m: bayangan ${fmt(b)} m.`); };
    draw(false);
  }},
maling:{judul:'Kejar Maling',ikon:'🚓',topik:'Kecepatan & susul',warna:'koral',
  cerita:'Maling kabur duluan. Kamu polisinya, dan jalan punya jembatan tempat dia bisa lolos.',
  cara:'Pilih kecepatan PALING PELAN yang tetap membuatmu menyusul tepat di jembatan.',
  waktu:()=>45,
  ronde(c){
    let v,lead,t,u,D;
    do{ v=pick([30,40,45,50,60]); lead=pick([1,2,.5,1.5]); t=pick([1,2,2.5,3,1.5]); D=v*(lead+t); u=D/t; }while(u%5||u>200||D%1);
    c.area.innerHTML=`<p class="ask">Maling ${v} km/jam, berangkat ${fmt(lead)} jam lebih dulu. Jembatan ${D} km dari sini.</p><div class="track"><div class="lane"><span class="car a">🏃</span></div><div class="lane"><span class="car b">🚓</span></div></div>`;
    const ans=u;
    pilihan(c,opts(ans,[ans-10,ans-20,v+10,ans+15].filter(x=>x>v)),ans,o=>`${o} km/jam`,`Maling tiba di jembatan setelah ${fmt(lead+t)} jam. Waktumu ${fmt(t)} jam: ${D} ÷ ${fmt(t)} = ${ans}.`);
    $$('.choices button',c.area).forEach(b=>b.addEventListener('click',()=>{ const me=parseFloat(b.textContent); const dur=D/v;
      for(const [el,x] of [[$('.a',c.area),1],[$('.b',c.area),Math.min(1,me*t/D)]]){ el.style.transition='left 1.6s linear'; el.style.left=(x*88)+'%'; } }));
  }},
katak:{judul:'Lompat Katak',ikon:'🐸',topik:'Pola barisan',warna:'mint',
  cerita:'Katak harus menyeberangi kolam. Daun yang benar hanya yang melanjutkan polanya.',
  cara:'Cari bedanya, rasionya, atau beda bertingkatnya, lalu lompat ke daun yang benar.',
  waktu:r=>30-r,
  ronde(c){
    const t=c.ronde<2?0:c.ronde<4?1:pick([1,2,3,4]); let a=[];
    if(t===0){const s=rnd(2,9),d=rnd(3,9); a=[0,1,2,3,4].map(i=>s+i*d);}
    else if(t===1){const s=rnd(1,4),r=pick([2,3,-2]); a=[0,1,2,3,4].map(i=>s*r**i);}
    else if(t===2){let x=rnd(2,9),d=rnd(2,5); const e=rnd(1,4); for(let i=0;i<5;i++){a.push(x);x+=d;d+=e;}}
    else if(t===3){let x=rnd(20,40),d=pick([16,32]); for(let i=0;i<5;i++){a.push(x);x-=d;d/=2;}}
    else {let x=rnd(1,4),y=rnd(2,6); for(let i=0;i<5;i++){a.push(x);[x,y]=[y,x+y];}}
    const ans=a[4], show=a.slice(0,4);
    c.area.innerHTML=`<div class="pond">${show.map((x,i)=>`<div class="pad-leaf ${x<0?'neg':''}">${fmt(x)}${i===3?'<span class="frog">🐸</span>':''}</div>`).join('')}<div class="pad-leaf next">?</div></div>`;
    const d=a[4]-a[3];
    pilihan(c,opts(ans,[ans+(Math.abs(d)>1?1:3),a[3]+(a[3]-a[2]),ans-2,-ans,ans+4]),ans,o=>'🪷 '+fmt(o),`${show.map(x=>fmt(x)).join(', ')}, ${fmt(ans)}. ${['Beda tetap.','Rasio tetap.','Bedanya naik teratur.','Bedanya dibagi dua.','Jumlah dua suku sebelumnya.'][t]}`);
  }},
pizza:{judul:'Pizzeria Juring',ikon:'🍕',topik:'Lingkaran',warna:'oranye',
  cerita:'Pelanggan memesan pizza pakai bahasa matematika. Potong sesuai pesanan!',
  cara:'Atur sudut potongan, lalu sajikan. Luas juring = sudut/360 × πr². Busur = sudut/360 × 2πr.',
  waktu:()=>50,
  ronde(c){
    const r=pick([4,6,9,12]), sud=pick([30,45,60,90,120,135,150,180,210,270,40,80].filter(s=>(s*r*r)%360===0||(s*r*2)%360===0));
    const pakaiLuas=(sud*r*r)%360===0 && ((sud*r*2)%360!==0 || Math.random()<.5);
    const nilai=pakaiLuas?sud*r*r/360:sud*r*2/360;
    let a=10;
    c.area.innerHTML=`<p class="ask">🧑 "Pizza jari-jari <b>${r}</b> cm, potongan dengan ${pakaiLuas?`luas <b>${nilai}π</b> cm²`:`panjang busur <b>${nilai}π</b> cm`}, ya!"</p><div class="svgbox"></div><label class="slider"><span>Sudut potongan <output>10°</output></span><input type="range" min="10" max="350" step="5" value="10"></label><button class="btn go">Sajikan 🍽️</button>`;
    const draw=()=>{ const p=[100+85*Math.sin(a*Math.PI/180),100-85*Math.cos(a*Math.PI/180)];
      $('.svgbox',c.area).innerHTML=`<svg viewBox="0 0 200 200" style="max-width:230px"><circle cx="100" cy="100" r="92" fill="#e8b76a"/><circle cx="100" cy="100" r="85" fill="#ffe3a3"/><path d="M100 100V15A85 85 0 ${a>180?1:0} 1 ${p[0]} ${p[1]}Z" fill="#ff8a5c" stroke="#fff" stroke-width="3"/>${[[70,60],[130,70],[140,130],[80,140],[100,45],[55,105]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#d9483b" opacity=".75"/>`).join('')}</svg>`; };
    const i=$('input',c.area); i.oninput=()=>{a=+i.value;$('output',c.area).textContent=a+'°';draw();};
    $('.go',c.area).onclick=()=>{ if(c.aktif()) c.selesai(a===sud,`Sudut yang pas ${sud}° = ${sud}/360 bagian.`); };
    draw();
  }},
kasir:{judul:'Kasir Kilat',ikon:'🛒',topik:'Persen & perbandingan',warna:'biru',
  cerita:'Antrean toko panjang dan mesin kasir rusak. Kamu harus menghitung sendiri, cepat!',
  cara:'Baca pesanan, pilih total yang benar sebelum pelanggan kehilangan sabar.',
  waktu:r=>40-r*2,
  ronde(c){
    const t=c.ronde<2?0:pick([0,1,2,3,4]); let q,ans,wr,why;
    if(t===0){ const h0=pick([80,120,150,200,250,400])*1000, d=pick([10,20,25,30]); ans=h0*(100-d)/100; q=`Sepatu ${rp(h0)}, diskon ${d}%. Bayar?`; wr=[h0*d/100,h0-d*1000,ans+h0/10]; why=`${100-d}% × ${rp(h0)} = ${rp(ans)}.`; }
    else if(t===1){ const h0=pick([100,200,300,500])*1000; ans=h0*.8*.9; q=`Jaket ${rp(h0)}, diskon 20% lalu diskon lagi 10%. Bayar?`; wr=[h0*.7,h0*.72+h0/10,h0*.75]; why=`Kali 0,8 lalu kali 0,9 = 0,72.`; }
    else if(t===2){ const u=pick([5,8,10,12])*1000; const [a,b,cc]=pick([[7,5,4],[2,3,5],[3,4,5]]); const tot=(a+b+cc)*u; ans=a*u; q=`Uang ${rp(tot)} dibagi untuk Ani : Budi : Cici = ${a} : ${b} : ${cc}. Bagian Ani?`; wr=[b*u,cc*u,tot/3|0,ans+u]; why=`Satu kotak = ${rp(u)}, Ani ${a} kotak.`; }
    else if(t===3){ const P=pick([2,4,5,8])*1000000, n=pick([10,12,20]), r=pick([6,12]); ans=Math.round((P+P*r/100/12*n)/n); q=`Utang ${rp(P)}, bunga tunggal ${r}% per tahun, dicicil ${n} bulan. Cicilan per bulan?`; wr=[Math.round(P/n),Math.round(P*(1+r/100)/n),ans+10000]; why=`Bunga sebulan ${rp(P*r/100/12)}, ditambah pokok ${rp(Math.round(P/n))}.`; }
    else { const h0=pick([40,50,80,100])*1000, u=pick([20,25,50]); ans=h0; const j=h0*(100+u)/100; q=`Barang dijual ${rp(j)} dan untung ${u}% dari modal. Modalnya?`; wr=[j*(100-u)/100,j-u*1000,h0+5000]; why=`Modal × ${1+u/100} = ${rp(j)}, jadi modal ${rp(h0)}.`; }
    c.area.innerHTML=`<div class="customer">${pick(['🧕','👨‍🦱','👵','🧑‍🎓','👩‍🍳'])}<p>${q}</p></div>`;
    pilihan(c,opts(ans,wr),ans,rp,why);
  }}
};
window.PETUALANGAN={GAMES,main};
})();
