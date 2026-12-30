/* GAMBAR SOAL — dipakai kuis & try out. Semua berupa SVG supaya tajam di HP. */
(function(){
const C=['#2B7FFF','#ff5d73','#ffb627','#1fb37f','#8b6cf6','#22b8cf','#ff8a3d'];
const T=(x,y,s,sz=14,a='middle',c='#17244a')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="800" fill="${c}" text-anchor="${a}">${s}</text>`;
const L=(x1,y1,x2,y2,c='#17244a',w=2.5,ex='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
const P=(pts,fill='none',c='#17244a',w=2.5)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const O=(x,y,r,fill='none',c='#17244a',w=2.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const svg=(w,hh,body,alt,max)=>`<figure class="fig"><svg viewBox="0 0 ${w} ${hh}" style="max-width:${max||w}px" role="img" aria-label="${alt}">${body}</svg></figure>`;
const F={};

/* segmen kisi: daftar [x1,y1,x2,y2] dalam satuan */
F.kisi=segs=>{ const W=Math.max(...segs.map(s=>Math.max(s[0],s[2]))), H=Math.max(...segs.map(s=>Math.max(s[1],s[3]))), u=44;
  return svg(W*u+20,H*u+20,segs.map(([a,b,c,d])=>L(10+a*u,10+(H-b)*u,10+c*u,10+(H-d)*u)).join(''),'Gambar kisi garis'); };

F.pie=(judul,data,pusat)=>{ let a=0; const tot=data.reduce((s,d)=>s+d[1],0);
  const body=data.map(([n,v],i)=>{ const a0=a, a1=a+=v/tot*2*Math.PI, p=(t,r)=>[110+r*Math.sin(t),120-r*Math.cos(t)];
    const [x0,y0]=p(a0,90),[x1,y1]=p(a1,90),[tx,ty]=p((a0+a1)/2,62);
    return `<path d="M110 120L${x0} ${y0}A90 90 0 ${a1-a0>Math.PI?1:0} 1 ${x1} ${y1}Z" fill="${C[i%7]}" stroke="#fff" stroke-width="2"/>`+T(tx,ty+5,typeof data[i][2]==='string'?data[i][2]:v+'%',13,'middle','#fff')+`<rect x="220" y="${48+i*24}" width="13" height="13" rx="3" fill="${C[i%7]}"/>`+T(240,59+i*24,n,13,'start'); }).join('');
  return svg(360,220,T(180,16,judul,14)+body+(pusat?T(110,218,pusat,12):''),'Diagram lingkaran '+judul+': '+data.map(d=>d[0]+' '+(d[2]||d[1]+'%')).join(', ')); };

F.garis=(judul,label,seri,max)=>{ const x=i=>50+i*(290/(label.length-1)), y=v=>180-v/max*140;
  const body=[0,1,2,3,4].map(i=>L(40,y(max*i/4),350,y(max*i/4),'#e3eaf5',1)+T(32,y(max*i/4)+4,Math.round(max*i/4),11,'end')).join('')
   +seri.map((s,k)=>`<polyline points="${s[1].map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="${C[k]}" stroke-width="3"/>`+s[1].map((v,i)=>O(x(i),y(v),4,C[k],C[k])+T(x(i),y(v)+(k?17:-9),v,12,'middle',C[k])).join('')+`<rect x="${90+k*130}" y="212" width="12" height="12" rx="3" fill="${C[k]}"/>`+T(108+k*130,223,s[0],12,'start')).join('')
   +label.map((l,i)=>T(x(i),200,l,11)).join('');
  return svg(370,230,T(190,16,judul,14)+body,'Diagram garis '+judul+'. '+seri.map(s=>s[0]+': '+s[1].join(', ')).join('; ')); };

F.batang=(judul,label,val,max)=>{ const w=300/label.length;
  return svg(360,220,T(180,16,judul,14)+[0,1,2,3,4].map(i=>{const y=185-i*35;return L(40,y,350,y,'#e3eaf5',1)+T(32,y+4,max*i/4,11,'end')}).join('')+val.map((v,i)=>`<rect x="${48+i*w}" y="${185-v/max*140}" width="${w-14}" height="${v/max*140}" rx="5" fill="${C[i%7]}"/>`+T(48+i*w+(w-14)/2,178-v/max*140,v,12)+T(48+i*w+(w-14)/2,202,label[i],11)).join(''),'Diagram batang '+judul+': '+label.map((l,i)=>l+' '+val[i]).join(', ')); };

F.tabel=(rows,judul)=>`<figure class="fig"><div class="table-wrap-q"><table class="qt">${judul?`<caption>${judul}</caption>`:''}${rows.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table></div></figure>`;

/* bidang koordinat: titik [[nama,x,y]], ruas [[i,j]] */
F.koordinat=(pts,ruas,rg)=>{ const [x0,x1,y0,y1]=rg, u=Math.min(300/(x1-x0),220/(y1-y0)), X=v=>20+(v-x0)*u, Y=v=>10+(y1-v)*u;
  let b=''; for(let i=x0;i<=x1;i++) b+=L(X(i),Y(y0),X(i),Y(y1),i?'#e3eaf5':'#17244a',i?1:2); for(let i=y0;i<=y1;i++) b+=L(X(x0),Y(i),X(x1),Y(i),i?'#e3eaf5':'#17244a',i?1:2);
  b+=(ruas||[]).map(([i,j])=>L(X(pts[i][1]),Y(pts[i][2]),X(pts[j][1]),Y(pts[j][2]),C[0],3)).join('');
  b+=pts.map(p=>O(X(p[1]),Y(p[2]),5,C[1],C[1])+T(X(p[1]),Y(p[2])-9,`${p[0]}(${p[1]},${p[2]})`,12)).join('');
  return svg((x1-x0)*u+44,(y1-y0)*u+22,b,'Bidang koordinat: '+pts.map(p=>`${p[0]}(${p[1]}, ${p[2]})`).join(', ')); };

F.kurva=(fs,rg,titik)=>{ const [x0,x1,y0,y1]=rg, X=v=>20+(v-x0)/(x1-x0)*300, Y=v=>10+(y1-v)/(y1-y0)*220;
  let b=L(X(x0),Y(0),X(x1),Y(0))+L(X(0),Y(y0),X(0),Y(y1))+T(X(x1)-6,Y(0)-6,'x')+T(X(0)+10,Y(y1)+10,'y');
  b+=fs.map((f,k)=>{ let d=''; for(let i=0;i<=80;i++){const x=x0+(x1-x0)*i/80, y=f(x); if(y>=y0&&y<=y1) d+=(d?'L':'M')+X(x)+' '+Y(y);} return `<path d="${d}" fill="none" stroke="${C[k]}" stroke-width="3"/>`; }).join('');
  b+=(titik||[]).map(([x,y,l])=>O(X(x),Y(y),4.5,'#17244a')+T(X(x)+6,Y(y)-8,l,12,'start')).join('');
  return svg(340,240,b,'Grafik pada bidang koordinat'); };

/* lingkaran sepusat dengan label jari-jari */
F.sepusat=rs=>{ const m=Math.max(...rs.map(r=>r[0])); return svg(260,260,rs.map(([r,l],i)=>O(130,130,r/m*120,i%2?'#e8f1ff':'#fff')).join('')+rs.map(([r,l],i)=>T(130,130-r/m*120+14,l,12)).join('')+O(130,130,3,'#17244a'),'Lingkaran sepusat: '+rs.map(r=>r[1]).join(', ')); };

/* sudut pusat AOB dan sudut keliling ACB */
F.sudutLingkaran=(pusat,keliling)=>svg(240,230,O(120,115,95)+L(120,115,44,172)+L(120,115,196,172)+L(120,20,44,172,C[0])+L(120,20,196,172,C[0])+O(120,115,4,'#17244a')+T(120,105,'O')+T(32,188,'A')+T(208,188,'B')+T(120,14,'C')+T(120,146,pusat,13)+T(120,56,keliling,13,'middle',C[0]),'Lingkaran pusat O dengan sudut pusat AOB dan sudut keliling ACB');

/* kotak operasi 5x5 bingkai, tengah hitam; sel = 16 isi searah jarum jam mulai kiri atas */
F.operasi=cells=>{ const pos=[[0,0],[1,0],[2,0],[3,0],[4,0],[4,1],[4,2],[4,3],[4,4],[3,4],[2,4],[1,4],[0,4],[0,3],[0,2],[0,1]];
  return svg(260,260,`<rect x="55" y="55" width="150" height="150" fill="#17244a"/>`+cells.map((c,i)=>{const [x,y]=pos[i], hole=/^[PQRS]$/.test(c); return `<rect x="${5+x*50}" y="${5+y*50}" width="50" height="50" fill="${hole?'#f1ecff':'#fff'}" stroke="#17244a" stroke-width="2"/>`+T(30+x*50,37+y*50,c,20,'middle',hole?C[4]:'#17244a')}).join(''),'Kotak operasi bingkai: '+cells.join(' '),260); };

F.trapesium=(atas,bawah)=>svg(320,200,P([[95,30],[235,30],[290,170],[30,170]],'#e8f1ff')+L(95,30,290,170)+L(235,30,30,170)+T(165,20,'D — '+atas+' — C')+T(160,192,'A — '+bawah+' — B')+T(176,102,'P',14,'start'),'Trapesium ABCD, alas bawah '+bawah+', alas atas '+atas+', diagonal berpotongan di P');

F.segitigaBersarang=(sisi,n)=>{ let b='', tri=[[20,230],[300,230],[20,20]]; const col=['#e8f1ff','#cfe0ff','#aecbff','#8fb7ff','#6fa2ff'];
  for(let i=0;i<n;i++){ b+=P(tri,col[i]); const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2]; tri=[m(tri[0],tri[1]),m(tri[1],tri[2]),m(tri[2],tri[0])]; }
  return svg(330,255,b+T(160,250,sisi,13)+T(14,130,sisi,13,'middle'),'Segitiga siku-siku bersarang dari titik tengah'); };

F.kubus=(titik)=>{ const p={A:[50,200],B:[190,200],C:[250,150],D:[110,150],E:[50,70],F:[190,70],G:[250,20],H:[110,20]};
  const e=['AB','BC','BF','AE','EF','FG','GH','HE','CG'], d=['AD','DC','DH'];
  return svg(300,225,e.map(s=>L(...p[s[0]],...p[s[1]])).join('')+d.map(s=>L(...p[s[0]],...p[s[1]],'#17244a',1.8,'stroke-dasharray="6 5"')).join('')+Object.entries(p).map(([n,[x,y]])=>T(x+('AEDH'.includes(n)?-11:11),y+('ABCD'.includes(n)?16:-4),n)).join('')+(titik||[]).map(([n,a,b])=>{const x=(p[a][0]+p[b][0])/2,y=(p[a][1]+p[b][1])/2;return O(x,y,5,C[1],C[1])+T(x+10,y-6,n,14,'start',C[1])}).join(''),'Kubus ABCD.EFGH'+(titik?' dengan titik '+titik.map(t=>t[0]+' di tengah '+t[1]+t[2]).join(', '):''),300); };

F.lampu=(H,hh,jarak,lampuLbl,org,jr)=>svg(360,210,L(10,180,350,180)+L(60,180,60,30,'#7a89ab',5)+O(60,30,11,'#ffc533','#ffc533')+L(170,180,170,115,C[0],9)+O(170,108,8,C[0],C[0])+L(60,30,240,180,'#ffb627',2,'stroke-dasharray="7 5"')+L(170,192,240,192,C[4],6)+T(48,110,H,13,'end')+T(184,145,hh,13,'start')+T(115,196,jr,13)+T(205,209,'bayangan',12),'Lampu setinggi '+H+', benda '+hh+' berjarak '+jr);

F.meja=(label)=>svg(220,220,O(110,110,55,'#ffe0b0')+label.map((l,i)=>{const a=i/label.length*2*Math.PI,x=110+85*Math.sin(a),y=110-85*Math.cos(a);return O(x,y,20,'#fff',C[0])+T(x,y+5,l,13)}).join(''),'Meja bundar dengan '+label.length+' kursi');

F.tabung=(r,t)=>svg(220,200,`<path d="M40 40v120a70 22 0 0 0 140 0V40" fill="#e8f1ff" stroke="#17244a" stroke-width="2.5"/><ellipse cx="110" cy="40" rx="70" ry="22" fill="#cfe0ff" stroke="#17244a" stroke-width="2.5"/>`+L(110,40,180,40,C[1])+T(145,32,r,13)+T(194,105,t,13,'start'),'Tabung dengan jari-jari '+r+' dan tinggi '+t);

window.FIG=F;
})();
