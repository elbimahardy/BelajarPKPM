/* ARENA KOORDINAT — tembak musuh dengan persamaan garis / kurva buatanmu */
(function(){
/* p = posisi pemain, musuh = daftar titik, batu = [x, y, lebar, tinggi] (pojok kiri bawah) */
const LEVELS = [
 {nama:'Pemanasan', tipe:'garis', p:[-6,-3], musuh:[[4,2]], batu:[[-2,2,2,2],[2,-4,2,2]], hint:'Gradien m = (y musuh − y kamu) / (x musuh − x kamu). Lalu c = y − m·x.'},
 {nama:'Turunan', tipe:'garis', p:[-5,5], musuh:[[5,-5]], batu:[[2,2,2,3],[-5,-3,3,2]], hint:'Garisnya turun, jadi m negatif.'},
 {nama:'Dua sekaligus', tipe:'garis', p:[-7,-5], musuh:[[-1,-2],[7,2]], batu:[[-4,1,2,3],[2,-5,3,3]], hint:'Satu garis bisa kena dua musuh kalau keduanya segaris denganmu.'},
 {nama:'Dari kanan', tipe:'garis', p:[6,-4], musuh:[[-3,2]], batu:[[0,3,3,2],[-2,-4,2,2]], hint:'Pecahan boleh! Contoh: y = -2/3x + 1.'},
 {nama:'Parabola pertama', tipe:'kurva', p:[-4,0], musuh:[[4,0]], batu:[[-1.5,-1,3,4]], hint:'Akar di x = −4 dan 4: y = a(x + 4)(x − 4) dengan a negatif, atau tulis y = ax² + c.'},
 {nama:'Lembah', tipe:'kurva', p:[-5,4], musuh:[[3,4]], batu:[[-2,1,2,5]], hint:'Titik yang y-nya sama → sumbu simetri di tengah: x = −1. Kurvanya terbuka ke atas.'},
 {nama:'Puncak miring', tipe:'kurva', p:[-6,-4], musuh:[[2,4],[6,-4]], batu:[[-2,-3,4,4]], hint:'Simetris: (−6, −4) dan (6, −4). Jadi b = 0 dan puncaknya di x = 0.'}
];
const W=10, H=7; // setengah lebar/tinggi bidang

/* Baca "y = -2/3x + 1", "0,5x^2 - x + 3" menjadi [a,b,c] */
function parse(str){
  let s=String(str).toLowerCase().replace(/\s+/g,'').replace(/,/g,'.').replace(/−/g,'-').replace(/²/g,'^2').replace(/\*/g,'').replace(/^(y|f\(x\))=/,'');
  if(!s) return null;
  if(!/^[+-]/.test(s)) s='+'+s;
  const re=/([+-])(\d*\.?\d+(?:\/\d*\.?\d+)?|\((-?\d*\.?\d+(?:\/\d*\.?\d+)?)\))?(x(?:\^2)?)?(?:\/(\d*\.?\d+))?/y;
  const out=[0,0,0]; let pos=0;
  const num=t=>{const [n,d]=t.split('/'); return d===undefined? +n : n/d;};
  while(pos<s.length){
    re.lastIndex=pos; const m=re.exec(s);
    if(!m || (!m[2] && !m[4])) return null;
    let v = m[2]!==undefined ? num(m[3]!==undefined?m[3]:m[2]) : 1;
    if(m[5]) v/=+m[5];
    if(m[1]==='-') v=-v;
    if(!isFinite(v)) return null;
    out[m[4]==='x^2'?0:m[4]==='x'?1:2]+=v;
    pos=re.lastIndex;
  }
  return out;
}
const f=(k,x)=>k[0]*x*x+k[1]*x+k[2];
function toStr([a,b,c]){
  const t=[], n=v=>Number(v.toFixed(2)).toString();
  const add=(v,x)=>{ if(Math.abs(v)<1e-9) return; const m=Math.abs(v); const body=(x&&Math.abs(m-1)<1e-9?'':n(m))+x;
    t.push(t.length? (v<0?' − ':' + ')+body : (v<0?'−':'')+body); };
  add(a,'x²'); add(b,'x'); add(c,'');
  return 'y = '+(t.join('')||'0');
}
/* Lintasan dari pemain ke satu arah: apa yang kena sebelum nabrak batu? */
function simulate(L,k,dir){
  const pts=[], kena=new Set(); let stop='tepi';
  for(let x=L.p[0]; x>=-W-1e-9 && x<=W+1e-9; x+=dir*0.02){
    const y=f(k,x); if(Math.abs(y)>H+0.01) break;
    pts.push([x,y]);
    L.musuh.forEach((e,i)=>{ if(Math.hypot(x-e[0],y-e[1])<0.35) kena.add(i); });
    if(L.batu.some(([bx,by,bw,bh])=>x>bx&&x<bx+bw&&y>by&&y<by+bh)){ stop='batu'; break; }
  }
  return {pts,kena,stop};
}
function shoot(L,k){
  if(Math.abs(f(k,L.p[0])-L.p[1])>0.2) return {lewat:false, sims:[], kena:new Set()};
  const sims=[1,-1].map(d=>simulate(L,k,d));
  const kena=new Set(sims.flatMap(s=>[...s.kena]));
  return {lewat:true, sims, kena};
}
function acak(){
  for(let t=0;t<500;t++){
    const p=[rnd(-8,-3),rnd(-5,5)], m=[-2,-1.5,-1,-0.5,0.5,1,1.5,2][rnd(0,7)], x=rnd(2,8), e=[x,m*(x-p[0])+p[1]];
    if(Math.abs(e[1])>6 || !Number.isInteger(e[1])) continue;
    const batu=[]; 
    for(let i=0;i<60&&batu.length<4;i++){ const b=[rnd(-8,6),rnd(-6,4),2,2];
      const L={p,musuh:[e],batu:[b]};
      if(shoot(L,[0,m,p[1]-m*p[0]]).kena.size===1 && !(p[0]>b[0]-1&&p[0]<b[0]+3&&p[1]>b[1]-1&&p[1]<b[1]+3) && !(e[0]>b[0]-1&&e[0]<b[0]+3&&e[1]>b[1]-1&&e[1]<b[1]+3)) batu.push(b); }
    return {nama:'Arena acak', tipe:'garis', p, musuh:[e], batu, hint:'m = Δy / Δx, lalu substitusi posisimu untuk mencari c.', acak:true};
  }
  return LEVELS[0];
}

function mount(root){
  let idx=Math.max(0, LEVELS.findIndex((_,i)=>!S.arena[i])), L=LEVELS[idx], k=[0,0,0], tries=0, anim=0, shot=null, preview=true;
  root.innerHTML=`<div class="arena">
    <div class="levels"></div>
    <div class="arena-grid">
      <div class="board"><canvas width="1000" height="700" aria-label="Bidang kartesius permainan"></canvas><div class="coord">Arahkan kursor / sentuh untuk baca koordinat</div></div>
      <div class="controls">
        <p class="goal-text"></p>
        <label class="eq-label">Persamaanmu
          <div class="eq"><input class="eq-in" autocomplete="off" spellcheck="false"><button class="btn fire">Tembak 🚀</button></div>
        </label>
        <div class="keys"></div>
        <div class="sliders"></div>
        <p class="feedback" role="status"></p>
        <div class="row"><button class="btn ghost sm hint">💡 Petunjuk</button>
          <label class="check"><input type="checkbox" class="prev" checked> Garis bayangan (tanpa bintang 3)</label></div>
      </div>
    </div></div>`;
  const cv=$('canvas',root), g=cv.getContext('2d'), inp=$('.eq-in',root), fb=$('.feedback',root);
  const X=x=>(x+W)*50, Y=y=>(H-y)*50;
  const sl=[slider('a (lengkung)',-2,2,0.05,0,v=>setK(0,v)), slider('b / m (gradien)',-5,5,0.25,0,v=>setK(1,v)), slider('c (geser naik-turun)',-10,10,0.25,0,v=>setK(2,v))];
  sl.forEach(s=>$('.sliders',root).appendChild(s));
  function setK(i,v){ k[i]=v; inp.value=toStr(k); shot=null; draw(); }
  ['x','x²','+','−','/','(',')'].forEach(ch=>{ const b=h(`<button type="button">${ch}</button>`);
    b.onclick=()=>{ const a=inp.selectionStart??inp.value.length, z=inp.selectionEnd??a; inp.value=inp.value.slice(0,a)+ch+inp.value.slice(z); inp.focus(); inp.setSelectionRange(a+ch.length,a+ch.length); typed(); };
    $('.keys',root).appendChild(b); });
  function typed(){ const p=parse(inp.value); shot=null; if(p){ k=p; sl.forEach((s,i)=>s.set(k[i])); fb.textContent=''; } draw(); }
  inp.addEventListener('input',typed);
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter') fire(); });
  $('.fire',root).onclick=fire;
  $('.prev',root).onchange=e=>{ preview=e.target.checked; draw(); };
  $('.hint',root).onclick=()=>{ fb.className='feedback'; fb.textContent=L.hint; };

  function levels(){
    const box=$('.levels',root); box.innerHTML='';
    LEVELS.forEach((l,i)=>{ const st=S.arena[i]||0;
      const b=h(`<button class="lv ${i===idx&&!L.acak?'on':''}">${i+1}<small>${st?'★'.repeat(st):'○'}</small></button>`);
      b.title=l.nama; b.onclick=()=>load(i); box.appendChild(b); });
    const r=h(`<button class="lv acak ${L.acak?'on':''}">🎲<small>acak</small></button>`); r.onclick=()=>load(-1); box.appendChild(r);
  }
  function load(i){
    cancelAnimationFrame(anim); idx=i; L=i<0?acak():LEVELS[i]; tries=0; shot=null; k=[0,0,0];
    sl[0].style.display=L.tipe==='kurva'?'':'none';
    sl.forEach(s=>s.set(0)); inp.value=''; fb.textContent='';
    inp.placeholder=L.tipe==='kurva'?'contoh: y = -0.5x² + 3':'contoh: y = 2x + 1';
    $('.goal-text',root).innerHTML=`<b>${L.acak?'Arena acak':'Level '+(i+1)+': '+L.nama}</b><br>Kamu di <span class="pt me">(${L.p[0]}, ${L.p[1]})</span>. Tembak musuh di ${L.musuh.map(e=>`<span class="pt foe">(${e[0]}, ${e[1]})</span>`).join(' dan ')} tanpa kena balok.`;
    levels(); draw();
  }
  function fire(){
    const p=parse(inp.value);
    if(!p){ fb.className='feedback bad'; fb.textContent='Persamaannya belum terbaca. Tulis seperti y = 2x + 1.'; return; }
    if(L.tipe==='garis' && Math.abs(p[0])>1e-9){ fb.className='feedback bad'; fb.textContent='Level ini khusus garis lurus (tanpa x²).'; return; }
    k=p; tries++; const res=shoot(L,k);
    if(!res.lewat){ beep('no'); fb.className='feedback bad';
      fb.textContent=`Tembakanmu tidak berangkat dari kamu. Saat x = ${L.p[0]}, nilai y-mu ${fmt(f(k,L.p[0]))}, padahal harus ${L.p[1]}.`; shot={ghost:true}; draw(); return; }
    beep('pop'); fb.className='feedback'; fb.textContent='Meluncur…';
    const n=Math.max(...res.sims.map(s=>s.pts.length)); let t=0;
    const step=()=>{ if(!cv.isConnected) return; t+=matchMedia('(prefers-reduced-motion: reduce)').matches?n:9;
      shot={sims:res.sims,t,kena:res.kena}; draw();
      if(t<n) anim=requestAnimationFrame(step); else selesai(res); };
    cancelAnimationFrame(anim); step();
  }
  function selesai(res){
    if(res.kena.size===L.musuh.length){
      const stars = preview ? Math.min(2, tries===1?2:1) : (tries===1?3:tries<=3?2:1);
      fb.className='feedback good'; fb.innerHTML=`Kena semua! 🎯 ${toStr(k)} ${'★'.repeat(stars)}`;
      beep('win'); confetti();
      if(L.acak) addXP(10,'Arena acak');
      else { const old=S.arena[idx]||0; if(stars>old){ S.arena[idx]=stars; addXP(old?5:25, old?'Bintang naik!':'Level arena selesai'); } save(); levels(); }
      const nx=h(`<button class="btn sm next">${L.acak||idx===LEVELS.length-1?'Arena acak':'Level berikutnya'} →</button>`);
      nx.onclick=()=>load(L.acak||idx===LEVELS.length-1?-1:idx+1); fb.appendChild(nx);
    } else {
      beep('no'); fb.className='feedback bad';
      fb.textContent = res.sims.some(s=>s.stop==='batu') && !res.kena.size ? 'Duar! Mentok balok. Cek lagi kemiringan atau lengkungannya.' : res.kena.size ? `Kena ${res.kena.size} dari ${L.musuh.length}. Sedikit lagi!` : 'Meleset. Coba hitung ulang lewat titik musuh.';
    }
  }
  function draw(){
    const z=cv.clientWidth&&cv.clientWidth<600?1.7:1;
    g.clearRect(0,0,1000,700); g.fillStyle='#e3eefc'; g.fillRect(0,0,1000,700);
    for(let x=-W;x<=W;x+=.5){ g.strokeStyle=x%1?'#d5e5f9':'#c2d8f4'; g.lineWidth=x%1?1:1.5; g.beginPath(); g.moveTo(X(x),0); g.lineTo(X(x),700); g.stroke(); }
    for(let y=-H;y<=H;y+=.5){ g.strokeStyle=y%1?'#d5e5f9':'#c2d8f4'; g.lineWidth=y%1?1:1.5; g.beginPath(); g.moveTo(0,Y(y)); g.lineTo(1000,Y(y)); g.stroke(); }
    g.strokeStyle='#1c2b52'; g.lineWidth=4; g.beginPath(); g.moveTo(X(0),0); g.lineTo(X(0),700); g.moveTo(0,Y(0)); g.lineTo(1000,Y(0)); g.stroke();
    g.fillStyle='#4a5a80'; g.font=`700 ${18*z}px Nunito, sans-serif`; g.textAlign='center';
    for(let x=-W+1;x<W;x++) if(x) g.fillText(x,X(x),Y(0)+22);
    for(let y=-H+1;y<H;y++) if(y) g.fillText(y,X(0)-18,Y(y)+6);
    g.fillText('x',984,Y(0)-10); g.fillText('y',X(0)+16,20);
    L.batu.forEach(([x,y,w,hh],i)=>{ const c=i%2?['#86a7f0','#5b7fd1','#a9c1f6']:['#e39aa3','#b9707c','#efbac1'];
      g.fillStyle=c[1]; g.beginPath(); g.roundRect(X(x)+5,Y(y+hh)+6,w*50,hh*50,10); g.fill();
      g.fillStyle=c[0]; g.beginPath(); g.roundRect(X(x),Y(y+hh),w*50,hh*50,10); g.fill();
      g.fillStyle=c[2]; for(let a=.5;a<w;a++) for(let b=.5;b<hh;b++){ g.beginPath(); g.arc(X(x+a),Y(y+b),7,0,7); g.fill(); } });
    const path=(pts,col,wd,dash)=>{ g.strokeStyle=col; g.lineWidth=wd; g.setLineDash(dash||[]); g.beginPath(); pts.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y))); g.stroke(); g.setLineDash([]); };
    if(preview && inp.value && parse(inp.value) && !(shot&&shot.sims)){
      const pts=[]; for(let x=-W;x<=W;x+=.05) pts.push([x,f(k,x)]); path(pts,'rgba(43,127,255,.55)',3,[10,9]); }
    if(shot&&shot.sims) shot.sims.forEach(s=>{ const pts=s.pts.slice(0,shot.t); if(!pts.length) return; path(pts,'#f5a800',6);
      const [x,y]=pts[pts.length-1]; g.fillStyle='rgba(255,190,40,.35)'; g.beginPath(); g.arc(X(x),Y(y),22,0,7); g.fill(); g.fillStyle='#ff9d00'; g.beginPath(); g.arc(X(x),Y(y),9,0,7); g.fill(); });
    const hitNow=i=>shot&&shot.sims&&shot.sims.some(s=>s.pts.slice(0,shot.t).some(([x,y])=>Math.hypot(x-L.musuh[i][0],y-L.musuh[i][1])<.35));
    face(X(L.p[0]),Y(L.p[1]),'#2B7FFF','KAMU',false);
    L.musuh.forEach((e,i)=>face(X(e[0]),Y(e[1]),'#ff5d73',L.musuh.length>1?'MUSUH '+(i+1):'MUSUH',hitNow(i)));
  }
  function face(x,y,col,label,ko){
    const z=cv.clientWidth&&cv.clientWidth<600?1.6:1;
    g.save(); g.translate(x,y); g.scale(z,z); g.translate(-x,-y);
    g.fillStyle='rgba(20,40,80,.18)'; g.beginPath(); g.ellipse(x,y+22,18,6,0,0,7); g.fill();
    g.fillStyle=ko?'#9aa6bd':col; g.strokeStyle='#fff'; g.lineWidth=4; g.beginPath(); g.arc(x,y,20,0,7); g.fill(); g.stroke();
    g.strokeStyle='#14213d'; g.fillStyle='#14213d'; g.lineWidth=2.5;
    if(ko){ for(const dx of [-7,7]){ g.beginPath(); g.moveTo(x+dx-3,y-7); g.lineTo(x+dx+3,y-1); g.moveTo(x+dx+3,y-7); g.lineTo(x+dx-3,y-1); g.stroke(); } }
    else { for(const dx of [-7,7]){ g.beginPath(); g.arc(x+dx,y-4,3,0,7); g.fill(); } }
    g.beginPath(); g.arc(x,y+(ko?10:3),7,ko?Math.PI:0.2,ko?2*Math.PI:Math.PI-.2); g.stroke();
    g.font='900 17px Nunito, sans-serif'; g.textAlign='center'; g.lineWidth=5; g.strokeStyle='#fff'; g.strokeText(label,x,y-30); g.fillStyle=col; g.fillText(label,x,y-30);
    g.restore();
  }
  cv.addEventListener('pointermove',coord); cv.addEventListener('pointerdown',coord);
  function coord(e){ const r=cv.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width*20-W, y=H-(e.clientY-r.top)/r.height*14;
    $('.coord',root).textContent=`Titik: (${Math.round(x*2)/2}, ${Math.round(y*2)/2})`; }
  load(idx);
  document.fonts && document.fonts.ready.then(()=>cv.isConnected&&draw());
}
window.ARENA={mount,parse,shoot,LEVELS,acak};
LABS.pk6={judul:'Arena Koordinat', mount};
})();
