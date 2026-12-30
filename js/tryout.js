/* Mode Try Out: timer, navigasi nomor, ragu-ragu, skor & pembahasan */
window.TO=(function(){
let tick=0;
const L='ABCDE';
const num=v=>Number(String(v).replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.').replace('−','-'));
const ok=(q,a)=> a!==undefined && a!=='' && (q.bs ? q.bs.every((s,i)=>a[i]===s[1]) : q.isian!==undefined ? num(a)===num(q.isian) : a===q.j);
function lobby(v){
  const run=S.toRun;
  v.innerHTML=`<h1>Try Out 🏁</h1><p class="muted">Pakai timer, seperti ujian asli. Jawaban tersimpan walau halaman di-refresh. Skor = persen jawaban benar.</p>
   <div class="games two">${Object.entries(BANK_TO).map(([k,b])=>{ const best=Math.max(-1,...S.to.filter(t=>t.jalur===k).map(t=>t.skor));
     return `<div class="card"><h2>${b.nama}</h2><p>${b.soal.length} soal · ${b.menit} menit</p>${b.catatan?`<p class="note">${b.catatan}</p>`:''}<p class="muted">${best<0?'Belum pernah dicoba':'Skor terbaik: '+best}</p>
     ${run&&run.jalur===k?'<a class="btn" href="#ujian">Lanjutkan</a>':`<button class="btn" data-k="${k}">Mulai</button>`}</div>`;}).join('')}</div>`;
  $$('[data-k]',v).forEach(btn=>btn.onclick=()=>{
    if(S.toRun && !btn.dataset.sure){ btn.dataset.sure=1; btn.textContent='Buang TO yang berjalan? Ketuk lagi'; return; }
    const k=btn.dataset.k; S.toRun={jalur:k, end:Date.now()+BANK_TO[k].menit*60000, ans:{}, ragu:{}, no:0}; save(); go('#ujian'); });
}
function finish(){
  const r=S.toRun; if(!r) return; clearInterval(tick);
  const soal=BANK_TO[r.jalur].soal, benar=soal.filter((q,i)=>ok(q,r.ans[i])).length, skor=Math.round(benar/soal.length*100);
  S.to.push({jalur:r.jalur, skor, benar, total:soal.length, ans:r.ans, waktu:Date.now()}); S.toRun=null; save();
  if(benar) addXP(benar*5,'Try out selesai');
  go('#hasil/'+(S.to.length-1));
}
function run(v){
  clearInterval(tick);
  const r=S.toRun; if(!r) return go('#tryout');
  const bank=BANK_TO[r.jalur], soal=bank.soal;
  if(Date.now()>=r.end) return finish();
  r.no=Math.min(r.no,soal.length-1);
  v.innerHTML=`<div class="to-head"><b>${bank.nama}</b><span class="timer"></span></div><div class="card quiz to-q"></div>
    <div class="card"><div class="nums"></div><div class="row"><span class="muted">Hijau = terjawab, kuning = ragu.</span><button class="btn submit">Kumpulkan</button></div></div>`;
  const timer=$('.timer',v);
  const t=()=>{ if(!timer.isConnected) return clearInterval(tick); const s=Math.max(0,Math.ceil((r.end-Date.now())/1000)); timer.textContent=`⏱ ${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; timer.classList.toggle('low',s<60); if(!s) finish(); };
  tick=setInterval(t,500); t();
  const nums=()=>{ const n=$('.nums',v); n.innerHTML=''; soal.forEach((_,i)=>{ const b=h(`<button class="${r.ans[i]!==undefined&&r.ans[i]!==''?'ans':''} ${r.ragu[i]?'ragu':''} ${i===r.no?'cur':''}">${i+1}</button>`); b.onclick=()=>{r.no=i;save();show();}; n.appendChild(b); }); };
  function show(){
    const i=r.no, q=soal[i], box=$('.to-q',v);
    box.innerHTML=`<span class="chip">Soal ${i+1} dari ${soal.length}</span><p class="q">${esc(q.t)}</p>${q.g||''}<div class="opts"></div>
      <div class="row"><button class="btn ghost sm prev" ${i?'':'disabled'}>← Sebelumnya</button><label class="check"><input type="checkbox" ${r.ragu[i]?'checked':''}> Ragu-ragu</label><button class="btn ghost sm nxt" ${i<soal.length-1?'':'disabled'}>Berikutnya →</button></div>`;
    if(q.bs){ q.bs.forEach(([s],k)=>{ const row=h(`<div class="bs"><p>${esc(s)}</p><button data-v="1">Benar</button><button data-v="0">Salah</button></div>`);
        $$('button',row).forEach(b=>{ const val=b.dataset.v==='1'; if((r.ans[i]||[])[k]===val) b.classList.add('on'); b.onclick=()=>{ const a=Array.isArray(r.ans[i])?r.ans[i]:q.bs.map(()=>null); a[k]=val; r.ans[i]=a; save(); show(); }; }); $('.opts',box).appendChild(row); }); }
    else if(q.isian!==undefined){ const inp=h(`<input class="isian" inputmode="text" placeholder="Ketik jawaban angka" aria-label="Jawaban" value="${esc(r.ans[i]??'')}">`); inp.oninput=()=>{r.ans[i]=inp.value.trim();save();nums();}; $('.opts',box).appendChild(inp); }
    else q.o.forEach((o,k)=>{ const b=h(`<button class="${r.ans[i]===k?'sel':''}"><span>${L[k]}</span> ${esc(o)}</button>`); b.onclick=()=>{r.ans[i]=k;save();show();}; $('.opts',box).appendChild(b); });
    $('.prev',box).onclick=()=>{r.no--;save();show();}; $('.nxt',box).onclick=()=>{r.no++;save();show();};
    $('.check input',box).onchange=e=>{r.ragu[i]=e.target.checked;save();nums();};
    nums();
  }
  $('.submit',v).onclick=e=>{ const kosong=soal.filter((_,i)=>r.ans[i]===undefined||r.ans[i]==='').length;
    if(!e.target.dataset.sure){ e.target.dataset.sure=1; e.target.textContent=kosong?`Masih ${kosong} kosong. Ketuk lagi untuk kumpulkan`:'Yakin? Ketuk lagi'; return; } finish(); };
  show();
}
function review(v,i){
  const t=S.to[i]; if(!t) return go('#tryout');
  const bank=BANK_TO[t.jalur];
  v.innerHTML=`<a class="back" href="#tryout">← Try Out</a><div class="card center"><div class="score">${t.skor}</div><h2>${t.skor>=80?'Luar biasa! 🏆':t.skor>=60?'Bagus, lanjutkan!':'Pemanasan dulu, nanti naik kok.'}</h2><p>${t.benar} dari ${t.total} benar</p></div>`
   + bank.soal.map((q,k)=>{ const a=t.ans[k], good=ok(q,a), kosong=a===undefined||a==='';
      const bs=v=>v===true?'Benar':v===false?'Salah':'–';
      const mine=kosong?'tidak dijawab':q.bs?q.bs.map((s,n)=>bs(a[n])).join(', '):q.isian!==undefined?a:`${L[a]}. ${q.o[a]}`, key=q.bs?q.bs.map(s=>bs(s[1])).join(', '):q.isian!==undefined?q.isian:`${L[q.j]}. ${q.o[q.j]}`;
      return `<div class="card review ${good?'good':'bad'}"><span class="chip">${good?'✅':'❌'} Soal ${k+1}</span><p class="q">${esc(q.t)}</p>${q.g||''}${q.bs?`<ol class="bslist">${q.bs.map(s=>`<li>${esc(s[0])}</li>`).join('')}</ol>`:''}<p>Jawabanmu: <b>${esc(mine)}</b><br>Kunci: <b>${esc(key)}</b></p><p class="muted">${esc(q.p)}</p></div>`; }).join('');
}
return {lobby,run,review};
})();
