/* Util, penyimpanan progres, XP, streak */
window.LABS = {};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
function h(html){ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];} return a; };
const fmt = (n,d=2) => Number(n.toFixed(d)).toLocaleString('id-ID',{maximumFractionDigits:d});
const C = (n,r) => { if(r<0||r>n) return 0; let x=1; for(let i=1;i<=r;i++) x=x*(n-r+i)/i; return Math.round(x); };

const KEY = 'petaAngka.v1';
const dayKey = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fresh = () => ({ nama:'', xp:0, days:{}, step:{}, quiz:{}, missions:{}, arena:{}, game:{}, to:[], toRun:null, last:null, bebas:false, suara:true, goal:100 });
let S = fresh();
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e){}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };

function streak(){
  let n=0; const d=new Date();
  if(!S.days[dayKey(d)]) d.setDate(d.getDate()-1);
  while(S.days[dayKey(d)]){ n++; d.setDate(d.getDate()-1); }
  return n;
}
const level = () => Math.floor(S.xp/250)+1;

let audio;
function beep(kind){
  if(!S.suara) return;
  try{
    audio = audio || new (window.AudioContext||window.webkitAudioContext)();
    const notes = {ok:[660,880], no:[220,180], win:[523,659,784,1047], pop:[520]}[kind] || [440];
    notes.forEach((f,i)=>{ const o=audio.createOscillator(), g=audio.createGain(), t=audio.currentTime+i*.09;
      o.type='triangle'; o.frequency.value=f; g.gain.setValueAtTime(.09,t); g.gain.exponentialRampToValueAtTime(.001,t+.16);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t+.18); });
  }catch(e){}
}
function toast(msg){
  const t=h(`<div class="toast">${msg}</div>`); $('#toasts').appendChild(t);
  setTimeout(()=>t.remove(), 2600);
}
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols=['#2B7FFF','#8B6CF6','#FF6B81','#27C08A','#FFA62B'];
  for(let i=0;i<50;i++){
    const p=h(`<i class="confetti" style="left:${rnd(5,95)}vw;background:${cols[i%5]};animation-delay:${Math.random()*.3}s"></i>`);
    document.body.appendChild(p); setTimeout(()=>p.remove(),1900);
  }
}
function addXP(n, why){
  const before=level(), k=dayKey(), had=S.days[k]||0;
  S.xp+=n; S.days[k]=had+n; save();
  toast(`<b>+${n} XP</b> ${why||''}`);
  if(had<S.goal && S.days[k]>=S.goal){ setTimeout(()=>{toast('🔥 Target harian tercapai!'); confetti(); beep('win');},500); }
  if(level()>before){ setTimeout(()=>toast(`🎉 Naik ke Level ${level()}!`),900); }
  window.refreshChrome && refreshChrome();
}

/* Kartu misi dipakai semua lab: list = [{teks, cek:(state)=>bool}] */
function misi(host, id, list){
  const box=h(`<div class="misi"></div>`); host.prepend(box);
  let i = Math.min(S.missions[id]||0, list.length);
  const draw=()=>{
    const done=i>=list.length;
    box.innerHTML = `<div class="misi-top"><span class="chip">${done?'Semua misi selesai':'Misi '+(i+1)+' dari '+list.length}</span>
      <span class="dots">${list.map((_,k)=>`<i class="${k<i?'on':''}"></i>`).join('')}</span></div>
      <p>${done?'Keren! 🌟 Sekarang bebas bereksperimen.':md(list[i].teks)}</p>
      ${done?'<button class="btn ghost sm">Ulangi misi</button>':''}`;
    if(done) $('button',box).onclick=()=>{i=0;draw();};
  };
  draw();
  return {
    get i(){return i;},
    cek(state){
      if(i>=list.length || !list[i].cek(state)) return false;
      const first = i >= (S.missions[id]||0);
      i++; if(first){ S.missions[id]=i; addXP(20,'Misi selesai!'); } else toast('✅ Misi beres!');
      save(); beep('win'); confetti(); draw(); list[i] && list[i].mulai && list[i].mulai(); return true;
    }
  };
}
/* slider berlabel */
function slider(label, min, max, step, val, on){
  const el=h(`<label class="slider"><span>${label} <output></output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`);
  const inp=$('input',el), out=$('output',el);
  const upd=()=>{out.textContent=fmt(+inp.value);};
  inp.addEventListener('input',()=>{upd(); on(+inp.value);}); upd();
  el.set=v=>{inp.value=v;upd();}; el.get=()=>+inp.value;
  return el;
}
