/* Halaman & navigasi */
(function(){
const M = window.MATERI;
const ORDER = {PM:M.filter(c=>c.jalur==='PM'), PK:M.filter(c=>c.jalur==='PK')};
const STEPS = ['Materi','Lab Interaktif','Contoh Soal','Kuis'];
const ICON = {
 home:'<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10"/>', learn:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14"/>',
 practice:'<path d="M7 8h10a5 5 0 0 1 5 5 4 4 0 0 1-7 3h-6a4 4 0 0 1-7-3 5 5 0 0 1 5-5Zm0 3v4m-2-2h4m7-1h.01M18 14h.01"/>',
 try:'<path d="M7 4h10v4a5 5 0 0 1-10 0V4Zm0 2H4c0 3 1 4 3 4m10-4h3c0 3-1 4-3 4m-5 3v4m-4 3h8"/>',
 progress:'<path d="M4 20V12m6 8V5m6 15v-6m4 6H3"/>', lib:'<path d="M5 4h6v16H5zM13 4h6v16h-6z"/>'};
const NAV = [['beranda','Beranda','home'],['peta','Peta Belajar','learn'],['arena','Arena Game','practice'],['latihan','Lab Bab','learn'],['tryout','Try Out','try'],['progres','Progres','progress'],['materi','Bank Materi','lib']];
const svg = n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

const st = id => S.step[id] || [];
const done = id => !!(S.quiz[id] && S.quiz[id].lulus);
const pct = id => Math.round(([0,1,2].filter(i=>st(id).includes(i)).length + (done(id)?1:0))/4*100);
const unlocked = c => { const l=ORDER[c.jalur], i=l.indexOf(c); return S.bebas || i===0 || done(l[i-1].id); };
const nextCh = () => { const last=M.find(c=>c.id===S.last); if(last && !done(last.id)) return last;
  return (last && ORDER[last.jalur].find(c=>!done(c.id))) || M.find(c=>c.jalur==='PK'&&!done(c.id)) || M.find(c=>!done(c.id)) || M[0]; };
const mark = (id,i) => { if(!st(id).includes(i)){ S.step[id]=[...st(id),i]; save(); addXP(10, STEPS[i]+' selesai'); } };
const go = hash => { if(location.hash===hash) route(); else location.hash=hash; };

/* Maskot: Mochi si kucing */
const MOCHI = `<svg viewBox="0 0 200 200" class="mochi" aria-label="Mochi si kucing">
 <ellipse cx="100" cy="186" rx="56" ry="9" fill="#2B7FFF" opacity=".15"/>
 <path d="M148 150c34 4 40-30 24-42" fill="none" stroke="#ffb14a" stroke-width="16" stroke-linecap="round"/>
 <path d="M55 180c-8-50 10-76 45-76s53 26 45 76Z" fill="#ffb14a"/><ellipse cx="100" cy="155" rx="25" ry="27" fill="#fff3dd"/>
 <path d="M48 62 54 18l34 26ZM152 62l-6-44-34 26Z" fill="#ffb14a"/><path d="M58 48l2-18 14 11ZM142 48l-2-18-14 11Z" fill="#ff8fa0"/>
 <ellipse cx="100" cy="78" rx="58" ry="48" fill="#ffc266"/>
 <path d="M44 66c20-20 92-20 112 0" fill="none" stroke="#2B7FFF" stroke-width="11" stroke-linecap="round"/><circle cx="100" cy="52" r="9" fill="#fff"/><path d="m100 46 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#ffc533"/>
 <ellipse cx="79" cy="82" rx="8" ry="10" fill="#23304f"/><ellipse cx="121" cy="82" rx="8" ry="10" fill="#23304f"/><circle cx="82" cy="78" r="3" fill="#fff"/><circle cx="124" cy="78" r="3" fill="#fff"/>
 <circle cx="62" cy="98" r="9" fill="#ff8fa0" opacity=".6"/><circle cx="138" cy="98" r="9" fill="#ff8fa0" opacity=".6"/>
 <path d="M94 95h12l-6 6Z" fill="#e0567a"/><path d="M86 105q7 8 14-1 7 9 14 1" fill="none" stroke="#23304f" stroke-width="3" stroke-linecap="round"/>
 <path d="M70 180q4-14 18 0M112 180q14-14 18 0" fill="#ffc266"/></svg>`;

window.refreshChrome = function(){
  const k=dayKey(), today=S.days[k]||0, p=Math.min(1,today/S.goal), sk=streak();
  $('#top-stats').innerHTML=`<span title="Streak hari beruntun">🔥 <b>${sk}</b></span><span title="Total XP">💎 <b>${S.xp}</b></span><span class="lvl">Lv ${level()}</span>`;
  const mon=new Date(); mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
  const week=['Sen','Sel','Rab','Kam','Jum'].map((n,i)=>{const d=new Date(mon); d.setDate(mon.getDate()+i); const on=S.days[dayKey(d)]; return `<div class="${on?'on':''} ${dayKey(d)===k?'today':''}"><i>${on?'✓':''}</i>${n}</div>`;}).join('');
  $('#rail').innerHTML=`
   <section class="card"><h3>Target Hari Ini</h3><div class="goal">
     <div class="ring" style="--p:${p*360}deg"><div><span>🔥</span><b>${today}</b><small>/ ${S.goal} XP</small></div></div>
     <p><b>${p>=1?'Mantap!':today?'Ayo dikit lagi!':'Yuk mulai!'}</b><br>${sk?sk+' hari beruntun.':'Satu misi saja sudah menyalakan api.'}</p></div>
     <div class="week">${week}</div></section>
   <section class="card"><h3>Lencana</h3><div class="badges">${badges().map(b=>`<div class="badge ${b.ok?'ok':''}" title="${b.d}"><span style="--c:${b.c}">${b.i}</span><small>${b.n}</small></div>`).join('')}</div></section>
   <section class="card gift"><span>🎁</span><div><b>Selesaikan 5 misi game</b><div class="bar-line"><i style="width:${Math.min(100,misiCount()*20)}%"></i></div><small>${Math.min(5,misiCount())}/5 → lencana Jago Main</small></div></section>`;
};
const misiCount=()=>Object.values(S.missions).reduce((a,b)=>a+b,0);
const badges=()=>[
  {i:'🐣',n:'Langkah Awal',d:'Kumpulkan XP pertamamu',c:'#e7f0ff',ok:S.xp>0},
  {i:'🔥',n:'3 Hari',d:'Belajar 3 hari beruntun',c:'#fff0d9',ok:streak()>=3},
  {i:'🎮',n:'Jago Main',d:'5 misi game',c:'#efe9ff',ok:misiCount()>=5},
  {i:'🎯',n:'Penembak Jitu',d:'Selesaikan semua level arena',c:'#ffe8ec',ok:Object.keys(S.arena).length>=ARENA.LEVELS.length},
  {i:'📚',n:'Tamat 5 Bab',d:'Lulus kuis 5 bab',c:'#e2f8ee',ok:M.filter(c=>done(c.id)).length>=5},
  {i:'🏆',n:'Skor 80+',d:'Nilai try out 80 ke atas',c:'#fff6cc',ok:S.to.some(t=>t.skor>=80)}];

const chapterRow = c => `<a class="cont ${c.warna}" href="#bab/${c.id}"><div class="thumb">${c.ikon}</div><div class="grow"><b>${c.judul}</b><small>${c.jalur} · ${STEPS[[0,1,2].find(i=>!st(c.id).includes(i))??3]}</small><div class="bar-line"><i style="width:${pct(c.id)}%"></i></div></div><em>${pct(c.id)}%</em><span class="btn">▶ Mulai</span></a>`;

const PAGES = {
 beranda(v){
  const jam=new Date().getHours(), sapa=jam<11?'Selamat pagi':jam<15?'Selamat siang':jam<18?'Selamat sore':'Selamat malam';
  const c=nextCh();
  v.innerHTML=`<label class="search">🔍 <input placeholder="Cari materi atau rumus, mis. juring"></label><div class="results"></div>
   <div class="hero"><div class="hero-text"><h1>${sapa},<br><span>${esc(S.nama||'Jagoan')}!</span> 👋</h1><p>Satu misi lagi, satu langkah lebih dekat ke kampus impian.</p>
     <a class="btn big" href="#bab/${c.id}">Lanjut Belajar →</a> <button class="link name">${S.nama?'Ganti nama':'Isi namamu'}</button></div><div class="hero-art">${MOCHI}</div></div>
   <div class="head"><h2>Lanjutkan Belajar</h2><a href="#peta">Lihat semua</a></div>${chapterRow(c)}
   <a class="feature" href="#arena"><span>🎯</span><div><b>Arena Game</b><small>7 petualangan: tembak musuh, jaga gerbang, kejar maling, dan lainnya.</small></div><span class="btn">Main</span></a>
   <div class="head"><h2>Asah Kemampuanmu</h2><a href="#latihan">Semua game</a></div>
   <div class="skills">${['pk13','pm3','pm6','pk10','pm2','pk4','pm4','pk14'].map(id=>{const x=M.find(m=>m.id===id); return `<a class="skill ${x.warna}" href="#main/${id}"><span>${x.ikon}</span><div><b>${LABS[id].judul}</b><small>${x.judul}</small></div></a>`;}).join('')}</div>`;
  $('.name',v).onclick=e=>{ const f=h(`<form class="nameform"><input maxlength="20" placeholder="Nama panggilanmu" value="${esc(S.nama)}" aria-label="Nama panggilan"><button class="btn sm">Simpan</button></form>`);
    f.onsubmit=ev=>{ev.preventDefault(); S.nama=$('input',f).value.trim(); save(); route();}; e.target.replaceWith(f); $('input',f).focus(); };
  $('.search input',v).oninput=e=>{ const q=e.target.value.toLowerCase().trim(); const hit=q.length<2?[]:M.filter(c=>JSON.stringify(c).toLowerCase().includes(q)).slice(0,5);
    $('.results',v).innerHTML=hit.map(c=>`<a href="#baca/${c.id}">${c.ikon} <b>${c.judul}</b> <small>${c.jalur}</small></a>`).join('') || (q.length>1?'<p class="muted">Belum ada yang cocok.</p>':''); };
 },
 peta(v,jalur){
  jalur = jalur==='PM'?'PM':'PK';
  v.innerHTML=`<h1>Peta Belajar 🗺️</h1><p class="muted">Lulus kuis satu bab untuk membuka bab berikutnya. ${S.bebas?'(Mode bebas aktif.)':''}</p>
   <div class="seg"><button data-j="PK" class="${jalur==='PK'?'on':''}">Pengetahuan Kuantitatif</button><button data-j="PM" class="${jalur==='PM'?'on':''}">Penalaran Matematika</button></div>
   <ol class="path">${ORDER[jalur].map((c,i)=>{const u=unlocked(c); return `<li class="${c.warna} ${u?'':'lock'} ${done(c.id)?'done':''}" style="--x:${[0,1,2,1][i%4]}">
     <${u?`a href="#bab/${c.id}"`:'div'} class="stop"><span class="bubble">${done(c.id)?'⭐':u?c.ikon:'🔒'}</span><div><b>${i+1}. ${c.judul}</b><small>${c.ringkas}</small>
     <span class="stages">${STEPS.map((s,k)=>`<i class="${(k<3?st(c.id).includes(k):done(c.id))?'on':''}">${s}</i>`).join('')}</span></div></${u?'a':'div'}></li>`;}).join('')}</ol>
   <a class="btn big" href="#tryout">🏁 Ujung peta: Try Out ${jalur}</a>`;
  $$('[data-j]',v).forEach(b=>b.onclick=()=>go('#peta/'+b.dataset.j));
 },
 bab(v,id,tab){
  const c=M.find(x=>x.id===id); if(!c) return go('#peta');
  if(!unlocked(c)){ v.innerHTML=`<div class="card center"><h1>🔒 Masih terkunci</h1><p>Lulus kuis bab sebelumnya dulu, atau nyalakan Mode Bebas di halaman Progres.</p><a class="btn" href="#peta/${c.jalur}">Kembali ke peta</a></div>`; return; }
  S.last=id; save();
  tab = tab===undefined ? ([0,1,2].find(i=>!st(id).includes(i))??3) : +tab;
  v.innerHTML=`<a class="back" href="#peta/${c.jalur}">← Peta ${c.jalur}</a><div class="title ${c.warna}"><span>${c.ikon}</span><div><h1>${c.judul}</h1><small>${c.ringkas}</small></div></div>
   <div class="steps">${STEPS.map((s,i)=>`<a href="#bab/${id}/${i}" class="${i===tab?'on':''}"><i>${(i<3?st(id).includes(i):done(id))?'✓':i+1}</i>${s}</a>`).join('')}</div><div class="stage"></div>`;
  const s=$('.stage',v), next=(i,label)=>{ const b=h(`<button class="btn big next-step">${label} →</button>`); b.onclick=()=>{mark(id,i); go(`#bab/${id}/${i+1}`);}; s.appendChild(b); };
  if(tab===0){ materiView(s,c); next(0,'Paham, main game-nya'); }
  else if(tab===1){ const d=h('<div class="card"></div>'); s.appendChild(d); d.innerHTML=`<h2>${LABS[id].judul}</h2><div class="labhost"></div>`; LABS[id].mount($('.labhost',d)); next(1,'Lanjut ke contoh soal'); }
  else if(tab===2){ contohView(s,c); next(2,'Aku siap kuis'); }
  else kuisView(s,c);
 },
 baca(v,id){ const c=M.find(x=>x.id===id); v.innerHTML=`<a class="back" href="#materi">← Bank Materi</a><h1>${c.ikon} ${c.judul}</h1><div class="stage"></div>`; materiView($('.stage',v),c); contohView($('.stage',v),c); },
 latihan(v){
  v.innerHTML=`<h1>Latihan & Game 🎮</h1><p class="muted">Semua game terbuka. Main bebas, XP tetap masuk.</p>
   <a class="feature" href="#arena/koordinat"><span>🎯</span><div><b>Arena Koordinat</b><small>Game utama: bidik musuh dengan persamaan garis dan parabola.</small></div><span class="btn">Main</span></a>
   ${['PK','PM'].map(j=>`<h2>${j==='PK'?'Pengetahuan Kuantitatif':'Penalaran Matematika'}</h2><div class="games">${ORDER[j].map(c=>`<a class="game ${c.warna}" href="#main/${c.id}"><span>${c.ikon}</span><b>${LABS[c.id].judul}</b><small>${c.judul}</small></a>`).join('')}</div>`).join('')}`;
 },
 main(v,id){ const c=M.find(x=>x.id===id); v.innerHTML=`<a class="back" href="#latihan">← Semua game</a><div class="title ${c.warna}"><span>${c.ikon}</span><div><h1>${LABS[id].judul}</h1><small>${c.judul} · <a href="#bab/${id}/0">baca materinya</a></small></div></div><div class="card"><div class="labhost"></div></div>`; LABS[id].mount($('.labhost',v)); },
 arena(v,id){
  const G=PETUALANGAN.GAMES;
  if(!id){ v.innerHTML=`<h1>Arena Game 🕹️</h1><p class="muted">Tujuh petualangan. Kumpulkan skor, jaga nyawamu.</p><div class="games two"><a class="game biru" href="#arena/koordinat"><span>🎯</span><b>Arena Koordinat</b><small>Persamaan garis & parabola · ${Object.keys(S.arena).length}/${ARENA.LEVELS.length} level</small></a>${Object.entries(G).map(([k,g])=>`<a class="game ${g.warna}" href="#arena/${k}"><span>${g.ikon}</span><b>${g.judul}</b><small>${g.topik} · rekor ${(S.game||{})[k]||0}</small></a>`).join('')}</div>`; return; }
  const koor=id==='koordinat'||!G[id];
  v.innerHTML=`<a class="back" href="#arena">← Arena Game</a><h1>${koor?'Arena Koordinat 🎯':G[id].judul+' '+G[id].ikon}</h1><div class="card"><div class="labhost"></div></div>`;
  koor?ARENA.mount($('.labhost',v)):PETUALANGAN.main($('.labhost',v),id);
 },
 tryout(v){ TO.lobby(v); },
 ujian(v){ TO.run(v); },
 hasil(v,i){ TO.review(v,+i); },
 progres(v){
  const lulus=M.filter(c=>done(c.id)).length;
  v.innerHTML=`<h1>Progres 📊</h1>
   <div class="tiles"><div><b>${S.xp}</b><small>XP total</small></div><div><b>${level()}</b><small>Level</small></div><div><b>${streak()}</b><small>Hari beruntun</small></div><div><b>${lulus}/${M.length}</b><small>Bab lulus</small></div></div>
   <div class="card"><h3>Per bab</h3>${M.map(c=>`<a class="prow" href="#bab/${c.id}"><span>${c.ikon} ${c.judul} <small>${c.jalur}</small></span><div class="bar-line"><i style="width:${pct(c.id)}%"></i></div><em>${S.quiz[c.id]?'Kuis '+S.quiz[c.id].skor+'%':pct(c.id)+'%'}</em></a>`).join('')}</div>
   <div class="card"><h3>Riwayat Try Out</h3>${S.to.length?S.to.map((t,i)=>`<a class="prow" href="#hasil/${i}"><span>${BANK_TO[t.jalur].nama}<small> ${new Date(t.waktu).toLocaleDateString('id-ID')}</small></span><em><b>${t.skor}</b></em></a>`).reverse().join(''):'<p class="muted">Belum ada. Coba satu kalau sudah siap.</p>'}</div>
   <div class="card settings"><h3>Pengaturan</h3>
     <label class="check"><input type="checkbox" id="bebas" ${S.bebas?'checked':''}> Mode bebas (semua bab terbuka)</label>
     <label class="check"><input type="checkbox" id="suara" ${S.suara?'checked':''}> Efek suara</label>
     <label>Target harian <select id="goal">${[50,100,150,200].map(g=>`<option ${g===S.goal?'selected':''}>${g}</option>`).join('')}</select> XP</label>
     <button class="btn ghost sm" id="reset">Hapus semua progres</button></div>`;
  $('#bebas').onchange=e=>{S.bebas=e.target.checked;save();};
  $('#suara').onchange=e=>{S.suara=e.target.checked;save();};
  $('#goal').onchange=e=>{S.goal=+e.target.value;save();refreshChrome();};
  $('#reset').onclick=e=>{ if(e.target.dataset.sure){ try{localStorage.removeItem(KEY);}catch(x){} location.hash='#beranda'; location.reload(); } else { e.target.dataset.sure=1; e.target.textContent='Yakin? Ketuk sekali lagi'; } };
 },
 materi(v){
  v.innerHTML=`<h1>Bank Materi 📚</h1><p class="muted">Ringkasan semua bab, buat dibaca ulang sebelum ujian.</p>
   <div class="games">${M.map(c=>`<a class="game ${c.warna}" href="#baca/${c.id}"><span>${c.ikon}</span><b>${c.judul}</b><small>${c.jalur} · ${c.rumus.length} rumus · ${c.contoh.length} contoh</small></a>`).join('')}</div>`;
 }
};

function materiView(s,c){
  const D=window.DALAM[c.id]||[];
  s.appendChild(h(`<nav class="card toc"><h2>Isi materi</h2><ol>${D.map((d,i)=>`<li><button data-i="${i}">${esc(d.h)}${d.anim?' 🎬':''}</button></li>`).join('')}</ol></nav>`));
  $$('.toc button',s).forEach(b=>b.onclick=()=>$('#bag'+b.dataset.i).scrollIntoView({behavior:'smooth'}));
  D.forEach((d,i)=>{
    const el=h(`<section class="card lesson" id="bag${i}"><span class="chip">Bagian ${i+1} dari ${D.length}</span><h2>${esc(d.h)}</h2>${d.p.map(p=>`<p>${md(p)}</p>`).join('')}<div class="vid"></div><div class="worked"><b>✏️ Contoh pelan-pelan</b>${d.cth.map(x=>`<p>${md(x)}</p>`).join('')}</div>${d.awas?`<div class="awas"><b>⚠️ Awas</b><p>${md(d.awas)}</p></div>`:''}</section>`);
    s.appendChild(el); if(d.anim) pemutar($('.vid',el),d.anim);
  });
  s.appendChild(h(`<div class="card"><h2>Rangkuman</h2><ul class="points">${c.poin.map(p=>`<li>${md(p)}</li>`).join('')}</ul></div>`));
  s.appendChild(h(`<div class="card"><h2>Rumus inti</h2><div class="formulas">${c.rumus.map(r=>`<code>${esc(r)}</code>`).join('')}</div></div>`));
  s.appendChild(h(`<div class="trick"><span>💡</span><p><b>Trik cepat</b><br>${md(c.trik)}</p></div>`));
}
function contohView(s,c){
  s.appendChild(h(`<p class="muted">Coba kerjakan dulu di kertas, baru buka langkahnya satu per satu.</p>`));
  c.contoh.forEach((q,i)=>{
    const el=h(`<div class="card example"><span class="chip">Contoh ${i+1} · ${q.src}</span><p class="q">${esc(q.s)}</p><ol></ol><p class="answer" hidden>Jawaban: <b>${esc(q.a)}</b></p>${q.cat?`<p class="note" hidden>📝 ${esc(q.cat)}</p>`:''}<button class="btn ghost sm">Buka langkah 1</button></div>`);
    let n=0; const b=$('button',el); if(q.g) $('.q',el).insertAdjacentHTML('afterend', FIG.kisi(KISI[q.g]));
    b.onclick=()=>{ if(n<q.l.length){ $('ol',el).appendChild(h(`<li>${esc(q.l[n])}</li>`)); n++; b.textContent=n<q.l.length?'Buka langkah '+(n+1):'Lihat jawaban'; }
      else if($('.answer',el).hidden){ $$('.answer,.note',el).forEach(x=>x.hidden=false); b.textContent='Sembunyikan'; }
      else { n=0; $('ol',el).innerHTML=''; $$('.answer,.note',el).forEach(x=>x.hidden=true); b.textContent='Buka langkah 1'; } };
    s.appendChild(el);
  });
}
function kuisView(s,c){
  let i=0, benar=0;
  const qs=c.kuis.map(q=>{ const opts=q.o.map((t,k)=>({t,ok:k===(q.j||0)})); return {...q, opts:q.j===undefined?shuffle(opts):opts}; });
  const box=h('<div class="card quiz"></div>'); s.appendChild(box);
  function show(){
    const q=qs[i];
    box.innerHTML=`<div class="misi-top"><span class="chip">Soal ${i+1} dari ${qs.length}</span><span class="dots">${qs.map((_,k)=>`<i class="${k<i?'on':''}"></i>`).join('')}</span></div><p class="q">${esc(q.t)}</p>${q.g||''}<div class="opts"></div><p class="feedback" role="status"></p>`;
    q.opts.forEach(o=>{ const b=h(`<button>${esc(o.t)}</button>`); b.onclick=()=>{
      $$('.opts button',box).forEach((x,k)=>{x.disabled=true; if(q.opts[k].ok) x.classList.add('good');});
      const fb=$('.feedback',box);
      if(o.ok){ benar++; beep('ok'); fb.className='feedback good'; fb.textContent='Benar! '+q.p; if(!done(c.id)) addXP(10,'Jawaban benar'); }
      else { b.classList.add('bad'); beep('no'); fb.className='feedback bad'; fb.textContent='Belum tepat. '+q.p; }
      const n=h(`<button class="btn">${i<qs.length-1?'Soal berikutnya':'Lihat hasil'} →</button>`); n.onclick=()=>{ i++; i<qs.length?show():end(); }; box.appendChild(n);
    }; $('.opts',box).appendChild(b); });
  }
  function end(){
    const skor=Math.round(benar/qs.length*100), pass=skor>=60, was=done(c.id), old=S.quiz[c.id];
    S.quiz[c.id]={skor:Math.max(skor,old?old.skor:0), lulus:pass||was}; save();
    if(pass&&!was){ addXP(30,'Bab selesai!'); confetti(); beep('win'); }
    const l=ORDER[c.jalur], nx=l[l.indexOf(c)+1];
    box.innerHTML=`<div class="center"><div class="score">${skor}</div><h2>${pass?'Lulus! Kamu keren 🎉':'Dikit lagi!'}</h2><p>${benar} dari ${qs.length} benar. ${pass?'':'Butuh minimal 60 untuk membuka bab berikutnya.'}</p>
      <div class="row center">${done(c.id)?(nx?`<a class="btn big" href="#bab/${nx.id}">Lanjut ke Materi Berikutnya →</a>`:`<a class="btn big" href="#tryout">Jalur ${c.jalur} tamat! Ke Try Out →</a>`):`<button class="btn big" disabled>Lanjut ke Materi Berikutnya</button>`}<button class="btn ghost retry">Ulangi kuis</button></div></div>`;
    $('.retry',box).onclick=()=>{ i=0; benar=0; show(); };
  }
  show();
}

function route(){
  const [p,a,b]=(location.hash.slice(1)||'beranda').split('/'), page=PAGES[p]?p:'beranda';
  const v=$('#view'); v.innerHTML='';
  const active={bab:'peta',main:'latihan',ujian:'tryout',hasil:'tryout',baca:'materi'}[page]||page;
  $$('#nav a').forEach(x=>x.classList.toggle('on',x.dataset.p===active));
  document.body.className='p-'+page;
  PAGES[page](v,a,b);
  refreshChrome(); window.scrollTo(0,0);
}
$('#nav').innerHTML=NAV.map(([p,n,i])=>`<a href="#${p}" data-p="${p}">${svg(i)}<span>${n}</span></a>`).join('');
window.addEventListener('hashchange',route);
window.go=go;
route();
})();
