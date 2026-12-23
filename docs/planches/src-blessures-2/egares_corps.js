/* ================= blessures des Égarés, v2 (dans EG) =================
   Seul le bois casse : écorce, racines, couronne, massue. Dessous reparaît le villageois : sa chemise, sa joue, ses cheveux, sa main. n = 0, 1 ou 2, retard d'un souffle pour ceux qui suivent le meneur. */
const EB=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const FR=['#4a3419','#8f6d3b','#e2c78c'],PEAUV=['#33291f','#74604a','#b3946b','#e2c79a'],LIN=['#2f3231','#66675a','#a59f86','#d8d0b2'],ETO=k=>{const P=DRAP[N9[k].drap];return[P[0],P[2],P[3]]};
const ret=(k,n)=>k===3?0:.3,nb=k=>!window.__AV||!S?0:S.ph===2?2:S.ph===1&&S.ble?S.ble.filter((a,n)=>a!=null&&gt>=a+ret(k,n)).length:0;
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,m=Math.max(1,Math.round(l/pas/2.2));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am*.7:0;R.push([mix(A[0],B[0],v)-(B[1]-A[1])/l*k,mix(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
const sous=(c,B,fn)=>{const m=c.getTransform(),k=Math.hypot(m.a,m.b),e=document.createElement('canvas');e.width=Math.ceil(B[2]*k);e.height=Math.ceil(B[3]*k);const x=e.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,B[0],B[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
/* mord : enlève la matière entre le bord arraché B et le dehors F, peint dessous, puis la tranche fraîche et ses échardes */
const mord=(c,box,B,F,dessous,w,T)=>{T=T||FR;c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,...F],'#000');c.restore();if(dessous)sous(c,box,c=>{dessous(c);c.globalCompositeOperation='source-atop';traj(c,B);c.strokeStyle='rgba(5,4,3,.5)';c.lineWidth=w*5;c.stroke()});
  const O=F.reduce((a,q)=>[a[0]+q[0]/F.length,a[1]+q[1]/F.length],[0,0]),n=B.length,dir=m=>{const x=O[0]-m[0],y=O[1]-m[1],d=Math.hypot(x,y)||1;return[x/d,y/d]};
  const I=B.map((m,i)=>{const d=dir(m),l=i&&i<n-1?w*(.5+2.3*H(i,w+2)*H(i,5)):0;return[m[0]-d[0]*l,m[1]-d[1]*l]});
  c.save();c.globalCompositeOperation='source-atop';c.lineCap=c.lineJoin='round';traj(c,I);c.strokeStyle='rgba(6,4,3,.8)';c.lineWidth=w*.9;c.stroke();pol(c,[...B,...I.slice().reverse()],T[1]);
  for(let i=1;i<n-1;i++){const a=B[i],b=I[i],k=B[i+1];pol(c,[a,b,[mix(b[0],k[0],.5),mix(b[1],k[1],.5)]],T[i%2?0:2])}traj(c,B);c.strokeStyle=T[2];c.globalAlpha=.55;c.lineWidth=.8;c.stroke();c.restore();
  for(let i=2;i<n-1;i+=3){const m=B[i],a=B[i-1],b=B[i+1],d=dir(m),l=w*(1+2.4*H(i,w)),p=[m[0]+d[0]*l,m[1]+d[1]*l];pol(c,[[mix(m[0],a[0],.35),mix(m[1],a[1],.35)],p,[mix(m[0],b[0],.35),mix(m[1],b[1],.35)]],T[1])}};
const rubans=(c,L,P,r)=>{const p=new Path2D();for(const [l,a,b]of L)rubanP(p,cr(l,7),a,b,.06,1);vol(c,p,P||BOIS,{s:4,l:2.2,r:r==null?1.7:r,ra:.7})};
const fente=(c,d,w)=>{trait(c,d,'#080503',w||2.4,.95);c.save();c.translate(-.9,.5);trait(c,d,'#ecd9a4',.8,.55);c.restore()};
/* ---- le buste : l'écorce part du dos, la chemise du villageois reparaît, tenue par des côtes de racines ---- */
const TB=[-90,-150,190,180];
const chemise=(c,x,k)=>{plein(c,'M-20 -112 C0 -118 '+(x-4)+' -108 '+(x+2)+' -92 C'+(x+5)+' -70 '+(x+2)+' -40 '+(x-4)+' -8 L-22 -8Z','#070605');
  vol(c,'M-20 -110 C0 -115 '+(x-7)+' -105 '+(x-2)+' -90 C'+(x+4)+' -70 '+(x+1)+' -40 '+(x-5)+' -8 L-22 -8Z',LIN,{s:12,l:0,r:2,ra:.7,det:c=>{for(const [a,b,w]of[[.25,.1,2.6],[.55,.45,3],[.85,.8,2.4]]){const p=x*a,q=x*b;trait(c,'M'+p+' -104 C'+(p+6)+' -80 '+(q-2)+' -44 '+q+' -8',LIN[1],w,.85);trait(c,'M'+(p-2)+' -104 C'+(p+4)+' -80 '+(q-4)+' -44 '+(q-2)+' -8',LIN[3],1,.7)}
    /* couture d'épaule, reprise d'une pièce */trait(c,'M4 -108 C'+(x*.5)+' -98 '+(x*.8)+' -92 '+x+' -84',LIN[1],1.5,.9)}})};
const T3=[null,c=>{mord(c,TB,dech([[34,-122],[27,-106],[35,-97],[23,-88],[31,-77],[19,-70],[24,-60],[36,-53],[52,-46]],3,5,5),[[92,-46],[92,-122]],c=>{chemise(c,37,3);rubans(c,[[[[14,-101],[34,-110],[46,-98],[48,-84],[40,-60]],9,6],[[[22,-92],[36,-86],[47,-74]],6,3]])},2.7);fente(c,'M12 -108 L16 -98 L11 -90 L17 -80',2)},
 c=>{mord(c,TB,dech([[2,-122],[7,-108],[-2,-98],[9,-88],[-1,-76],[10,-66],[1,-54],[12,-44],[8,-33],[24,-26],[56,-17]],4,6,5),[[92,-17],[92,-126]],c=>{chemise(c,31,3);rubans(c,[[[[-8,-98],[20,-117],[41,-103],[46,-82]],10,4],[[[-4,-84],[16,-90],[34,-80],[40,-62],[32,-44]],8,3],[[[4,-42],[20,-37],[36,-44]],7,3]]);rubans(c,[[[[38,-104],[52,-112],[56,-126]],7,1.4],[[[37,-66],[52,-64],[60,-72]],7,1.4]])},2.9);
  fente(c,'M-16 -100 L-10 -90 L-17 -80 L-9 -70',2.2)}];
const T4=[null,c=>{mord(c,TB,dech([[14,-126],[15,-110],[23,-103],[17,-94],[29,-88],[24,-77],[38,-72],[36,-62],[52,-58],[66,-50]],6,5,5),[[94,-50],[94,-126]],c=>{chemise(c,44,4);rubans(c,[[[[8,-100],[34,-112],[52,-94],[56,-70]],9,5],[[[28,-90],[42,-84],[54,-88]],6,2]])},2.7);fente(c,'M10 -100 L8 -90 L14 -82',2)},
 c=>{mord(c,TB,dech([[-2,-124],[5,-110],[-4,-100],[7,-90],[0,-79],[13,-70],[4,-58],[17,-49],[11,-38],[28,-30],[64,-26]],8,6,5),[[94,-26],[94,-126]],c=>{chemise(c,38,4);rubans(c,[[[[-10,-100],[22,-120],[48,-104],[54,-80],[46,-58]],10,4],[[[0,-88],[20,-94],[42,-82],[50,-62]],7,3],[[[8,-56],[26,-50],[44,-58]],8,3]]);rubans(c,[[[[50,-90],[62,-98],[64,-112]],7,1.4],[[[30,-116],[36,-128],[32,-140]],7,1.4]])},2.9);fente(c,'M-18 -96 L-12 -86 L-18 -76 L-11 -66',2.2)}];
/* la vieille : le châle se déchire par le bas, puis tout le dos cède */
const T5=[null,c=>{mord(c,TB,dech([[6,-26],[10,-44],[4,-54],[17,-62],[12,-72],[27,-76],[34,-88],[50,-86],[70,-94]],5,6,4),[[94,-94],[94,-26]],c=>{chemise(c,42,5);rubans(c,[[[[44,-100],[54,-84],[52,-58],[38,-36]],9,4],[[[10,-62],[30,-56],[50,-62]],7,3]])},2.3,ETO(5).map((z,i)=>i?DRAP.rouille[i+1]:z));
  for(const [x,y,l]of[[8,-46,16],[16,-60,13],[28,-74,15]])trait(c,'M'+x+' '+y+' q3 '+l*.5+' -1 '+l,DRAP.rouille[2],1.6)},
 c=>{mord(c,TB,dech([[-4,-22],[2,-40],[-8,-52],[4,-62],[-5,-74],[7,-84],[-1,-96],[8,-106],[4,-126]],7,7,4),[[94,-126],[94,-22]],c=>{chemise(c,37,5);rubans(c,[[[[-6,-100],[26,-118],[48,-102],[54,-78],[46,-52]],11,4],[[[-6,-86],[18,-92],[42,-80],[50,-60]],8,3],[[[-2,-52],[20,-46],[40,-54]],8,3]]);rubans(c,[[[[50,-92],[64,-96],[70,-108]],7,1.4],[[[46,-60],[60,-56],[66,-64]],7,1.4]])},2.6,[DRAP.rouille[0],DRAP.rouille[2],DRAP.rouille[3]]);
  for(const [x,y,l]of[[-4,-46,20],[0,-66,16],[2,-88,14],[-1,-34,14]])trait(c,'M'+x+' '+y+' q4 '+l*.5+' 0 '+l,DRAP.rouille[2],1.7)}];
const TOR={3:T3,4:T4,5:T5},torse=(k,n)=>n&&TOR[k]?TOR[k][n]:null;
/* ---- la tête : un coin de visage, une oreille, des cheveux sous l'écorce ---- */
const KB=[-70,-100,150,150];
const homme=(c,ch)=>{vol(c,'M-16 -40 C-4 -47 14 -42 18 -28 C21 -14 16 -2 5 5 C-2 8 -12 5 -16 -2Z',PEAUV,{s:4,l:0,r:0,wa:0,t:0,det:c=>{plein(c,'M-18 4 C-8 2 2 0 6 -8 L12 2 L2 10 L-16 10Z',PEAUV[1],.7);plein(c,'M-14 -16 C-8 -20 0 -19 3 -14 C0 -9 -8 -8 -14 -11Z',PEAUV[3],.55)}});
  /* oreille */vol(c,'M2 -21 C7 -26 13 -22 12 -15 C11 -9 7 -5 4 -7 C2 -10 0 -16 2 -21Z',PEAUV,{s:2.4,l:1.8,r:0,t:0,wa:0});trait(c,'M5 -19 C9 -21 10 -16 7 -13 C6 -11 7 -10 6 -9',PEAUV[1],1.3,.9);
  /* cheveux : une seule masse ramenée derrière l'oreille, mèches fines */
  vol(c,'M-18 -38 C-8 -52 16 -48 23 -32 C28 -18 25 -2 19 12 L15 4 L12 10 C13 0 15 -8 13 -17 C12 -25 5 -28 0 -25 C-2 -20 -3 -15 -5 -13 C-8 -20 -12 -30 -18 -38Z',ch,{s:5,l:3,r:1.2,ra:.5,wa:0,t:0,det:c=>{for(let i=0;i<9;i++){const u=i/8,d='M'+mix(-14,14,u)+' '+mix(-38,-46,Math.sin(u*2.6))+' C'+mix(-6,24,u)+' '+mix(-32,-40,u)+' '+mix(8,26,u)+' '+mix(-26,-18,u)+' '+mix(12,22,u)+' '+mix(-2,10,u);trait(c,d,i%2?ch[1]:ch[3],i%2?1.4:.9,.75)}}})};
const CH={3:['#15161a','#2a2927','#443f38','#756a58'],4:['#1d1c1a','#3d3a33','#625b4c','#978c74'],5:['#3a3f42','#6d7475','#a2a7a2','#d3d6cc']};
const JOUE={3:[[30,-34],[15,-33],[7,-29],[10,-21],[1,-16],[5,-9],[-3,-5],[0,6]],4:[[30,-38],[16,-36],[5,-32],[8,-24],[-1,-17],[4,-10],[-4,-4],[2,7]],5:[[8,-58],[4,-46],[10,-38],[1,-31],[7,-22],[0,-15],[5,-8],[-2,-2],[2,8]]};
const joue=(c,k,g)=>mord(c,KB,dech(JOUE[k],g,3,3),k===5?[[60,8],[60,-58]]:[[60,6],[60,-36]],c=>homme(c,CH[k]),2);
const corne=(c,B,F)=>mord(c,KB,B,F,null,2.2);
const H3a=c=>corne(c,[[13,-62],[17,-57],[20,-63],[23,-55],[27,-60],[30,-50]],[[46,-58],[46,-82],[18,-80]]),H3b=c=>{corne(c,[[-26,-60],[-20,-57],[-17,-64],[-14,-56],[-8,-60]],[[-10,-90],[-28,-90]]);corne(c,[[-8,-64],[-3,-60],[0,-67],[4,-61],[9,-64]],[[20,-96],[-6,-96]])},
 H4a=c=>corne(c,[[0,-60],[5,-57],[8,-64],[12,-58],[16,-60]],[[34,-88],[0,-88]]),H4b=c=>corne(c,[[20,-56],[23,-46],[26,-49],[25,-38]],[[56,-34],[56,-58]]);
const TT={3:[null,c=>{H3a(c);fente(c,'M-8 -45 L-4 -37 L-9 -31 L-3 -27',2)},c=>{H3a(c);H3b(c);joue(c,3,2);fente(c,'M-16 -46 L-11 -39 L-17 -33',2)}],
 4:[null,c=>{H4a(c);fente(c,'M8 -34 L3 -28 L7 -20 L2 -13',2)},c=>{H4a(c);H4b(c);joue(c,4,3)}],
 5:[null,c=>{mord(c,KB,dech([[14,-60],[13,-48],[20,-42],[14,-35],[24,-30],[34,-26]],3,4,4),[[60,-26],[60,-60]],c=>homme(c,CH[5]),1.6,[DRAP.ardoise[0],DRAP.ardoise[2],DRAP.ardoise[3]]);fente(c,'M-9 -12 L-4 -7 L-8 -2',1.8)},c=>joue(c,5,4)]};
const tete=(k,n)=>n&&TT[k]?TT[k][n]:null;
/* ---- les racines : [niveau, points gardés, largeur, bout, pend] ; la plus forte brisure en dernier ---- */
const RC={3:{1:[[1,2,18,[26,-74],0]],0:[[2,2,17,[43,-50],0]],2:[[2,2,14,[0,-58],0]]},4:{1:[[1,2,18,[56,-46],1]],0:[[2,2,15,[56,-14],0]],2:[[2,2,14,[33,-50],0]]},5:{0:[[1,3,17,[36,-112],1],[2,2,20,[38,-64],0]]}};
for(const k in RC)for(const i in RC[k])for(const z of RC[k][i]){const R=N9[k].rac[i];z.R={b:R.b,p:R.p.slice(0,z[1]).concat([z[3]]),w:[R.w[0],z[2]],br:(R.br||[]).filter(b=>0),coupe:2,frais:1,v2:1}}
const rx=(k,i,n)=>{const L=RC[k]&&RC[k][i];if(!L)return'';let r='';L.forEach((z,j)=>{if(n>=z[0])r='b'+j});return r},rR=(k,i,x)=>RC[k][i][+x[1]].R;
/* cassure d'une racine : longues échardes inégales, l'écorce pelée d'un côté */
const bout=(c,e,q,w)=>{c.save();c.translate(e[0],e[1]);c.rotate(Math.atan2(e[1]-q[1],e[0]-q[0])+Math.PI/2);const g=Math.round(Math.abs(e[0]*3+e[1])),sd=H(1,g)>.5?1:-1,X=x=>x*sd;
  /* le cœur du bois : une grande écharde d'un côté, le reste s'effiloche */
  const n=9,D=[[X(-w),12]],E=[];for(let i=0;i<n;i++){const v=(i+.5)/n,x=mix(-w*.95,w*.9,v),l=(34*Math.pow(1-v,1.7)+7*H(i,g)+(i%2?0:6*H(i,g+2)))*w/8.5;E.push([x,l]);D.push([X(x-w*.13),-l*.35+3],[X(x+w*(.05-.1*v)),-l])}D.push([X(w),12]);
  pol(c,D.map(p=>[p[0]*1.06+1.1,p[1]+1.4]),'#171009');pol(c,D,FR[1]);c.save();traj(c,D);c.closePath();c.clip();
  for(let i=0;i<14;i++){const x=mix(-w,w,i/13),l=44*w/8.5;c.strokeStyle=['#5f4524',FR[2],'#7a5b30','#a58148','#4f3819'][i%5];c.lineWidth=i%5===1?1:1.7;c.beginPath();c.moveTo(X(x),14);c.quadraticCurveTo(X(x+(H(i,g)-.5)*3),-l*.3,X(x-w*.1),-l);c.stroke()}
  const G2=c.createLinearGradient(0,14,0,-14);G2.addColorStop(0,'rgba(20,12,6,.8)');G2.addColorStop(1,'rgba(20,12,6,0)');c.fillStyle=G2;c.fillRect(-w*2,-14,w*4,30);c.restore();
  /* l'écorce monte en dents inégales sur le bois et rebique d'un côté */
  const K=[[X(-w*1.08),22],[X(-w*1.12),2]];for(let i=0;i<7;i++){const v=i/6,x=mix(-w*1.05,w*1.05,v);K.push([X(x),6+7*Math.sin(v*3.1)+(i%2?-9*H(i,g+5)-2:4*H(i,g+1))])}K.push([X(w*1.7),-3],[X(w*1.3),9],[X(w*1.06),24]);pol(c,K,BOIS[2]);
  c.save();traj(c,K);c.closePath();c.clip();for(let i=0;i<5;i++){const x=mix(-w*.8,w*.9,i/4);c.strokeStyle=BOIS[i%2?1:3];c.lineWidth=1.5;c.beginPath();c.moveTo(x,24);c.lineTo(x+1,-4);c.stroke()}pol(c,[[w*.35,26],[w*.5,-12],[w*2,-12],[w*2,26]],'rgba(12,16,16,.5)');c.restore();traj(c,K.slice(1,-2));c.strokeStyle='#120c07';c.lineWidth=1.3;c.stroke();c.restore()};
/* le morceau tombé : la vraie racine, coupée au même endroit ; cassure en 0 */
const queue=(k,i,j)=>{const z=RC[k][i][j],pr=j?z&&RC[k][i][j-1]:null,e=z[3],R0=N9[k].rac[i],p0=R0.p[z[1]-1];return[[-190,-190,380,380],c=>{c.translate(-e[0],-e[1]);racine(k,i,pr?'b'+(j-1):'')[1](c);c.globalCompositeOperation='destination-out';c.lineCap='butt';c.lineJoin='round';c.strokeStyle='#000';c.lineWidth=R0.w[0]*2.6;traj(c,cr([[0,30]].concat(z.R.p),9));c.stroke();
   c.globalCompositeOperation='source-over';const q=R0.p[z[1]]||[e[0]+(e[0]-p0[0]),e[1]+(e[1]-p0[1])],l=Math.hypot(q[0]-e[0],q[1]-e[1])||1;c.save();c.translate(0,0);bout(c,[e[0]-(q[0]-e[0])/l*2,e[1]-(q[1]-e[1])/l*2],[q[0],q[1]],z[2]*.42);c.restore()}]};
/* morceaux coupés dans le vrai dessin */
const brut=(c,L,ox,oy,fn,w)=>{c.save();c.translate(1.4,2.2);pol(c,L,'rgba(5,3,3,.9)');c.restore();c.save();traj(c,L);c.closePath();c.clip();c.save();c.translate(-ox,-oy);fn(c);c.restore();c.lineJoin='round';traj(c,L.slice(w));c.strokeStyle=FR[1];c.lineWidth=4.4;c.stroke();c.strokeStyle=FR[0];c.lineWidth=1.1;c.stroke();c.restore()};
const PL=k=>c=>{dTronc(k)(c);dPlaque(k,'')(c)},Q1=[[-15,-24],[-3,-27],[9,-20],[15,-6],[12,12],[3,22],[-3,12],[-11,15],[-17,3]],Q2=[[-17,-9],[-5,-14],[6,-10],[18,-12],[20,2],[9,6],[5,13],[-6,8],[-15,11],[-20,2]];
const BIT={p3:c=>brut(c,Q1,32,-80,PL(3),5),q3:c=>brut(c,Q2,20,-96,PL(3),5),p4:c=>brut(c,Q1,34,-80,PL(4),5),q4:c=>brut(c,Q2,24,-96,PL(4),5),
  c3:c=>{const p=new Path2D();rubanP(p,cr([[0,16],[1,0],[7,-18],[18,-34]],6),13,1.4,.04);vol(c,p,BOIS,{s:4,l:2.4,r:1.8});c.save();c.translate(0,16);c.scale(.62,.62);bout(c,[0,0],[1,-12],8);c.restore()},
  j3:c=>brut(c,[[-9,-15],[3,-17],[10,-6],[7,8],[0,15],[-3,6],[-10,4]],4,-16,c=>{dCrane(3)(c);COIF.crete[1](c)},3),
  ma:c=>{const p=new Path2D();for(let i=0;i<5;i++){const a=-1.1+i*.55;rubanP(p,[[0,0],[Math.cos(a)*15,Math.sin(a)*15],[Math.cos(a+.3)*31,Math.sin(a+.3)*31]],15,2)}rubanP(p,[[-22,2],[0,0]],22,24);vol(c,p,BOIS,{s:5,l:3,r:2});bout(c,[-22,2],[-10,1],11)}};
const bit=(c,k)=>{if(k[0]==='R'){const [,a,i,j]=k.split('.'),[b,f]=queue(a,i,+j);pose('eb'+k,b,f)}else pose('eb'+k,[-60,-60,120,120],BIT[k])};
/* racine cassée net qui pend encore à ses fibres : elle retombe le long du dos et balance */
const pend=(c,k,i,n,an,s,t)=>{const L=RC[k]&&RC[k][i];if(!L)return;const z=L[0];if(!z[4]||n!==z[0])return;const e=z[3],Pz=N9[k].rac[i].p.slice(z[1]),q=Pz.length?Pz.reduce((a,p)=>[a[0]+p[0]/Pz.length,a[1]+p[1]/Pz.length],[0,0]):e,v=Math.atan2(q[1]-e[1],q[0]-e[0]),u=S&&S.ph===1&&S.ble?gt-S.ble[n-1]-ret(k):9,f=1-Math.exp(-Math.max(0,u)*4)*Math.cos(Math.max(0,u)*7),b=v+(1.18-an-v)*f+.06*Math.sin(t*1.5+k)+s.a*.006;
  c.save();c.translate(e[0],e[1]);for(const o of[-4,0,5]){trait(c,'M'+o+' 2 Q'+(o+5)+' 6 '+(o*.6+4)+' 10','#7d5d31',1.8);}c.translate(3,5);c.rotate(b-v);bit(c,'R.'+k+'.'+i+'.0');c.restore()};
/* ---- la posture : plus bas, plus courbé, la main au genou ou sur une canne de racine ---- */
const PO={3:[null,{crouch:9,bow:.08,hx:5,nod:.06,mN:[8,8],mF:[14,44],pasF:5},{crouch:25,bow:.17,hx:8,nod:-.05,tw:.35,mN:[30,14],mF:[20,56],pasF:13,pas:-5}],
 4:[null,{crouch:8,bow:-.05,hx:4,nod:-.1,tw:.4,mN:[10,-14]},{crouch:20,bow:.05,hx:6,nod:-.06,tw:.5,mN:[40,-34],mF:[22,8],pasF:12}],
 5:[null,{crouch:7,bow:.05,hx:4,nod:.04,mN:[12,-6],mF:[6,20]},{crouch:15,bow:.1,hx:7,nod:-.12,mN:[8,8],mF:[14,34],pas:-3,pasF:7}]};
const PB=(o,k,t)=>{const n=nb(k);if(!n||!PO[k])return o;const u=S.ph===1&&S.ble?t-S.ble[n-1]-ret(k):9,e=sm((u-.3)/1.1),A=PO[k][n-1]||{},B=PO[k][n],R=Object.assign({},o),occ=1-.6*Math.max(cl((o.raise||0)*2),cl((o.reach||0)*2)),z=u>2?0:Math.exp(-u*3)*Math.sin(u*40);
  for(const q of['crouch','bow','hx','nod','tw','pas','pasF'])R[q]=(o[q]||0)+mix(A[q]||0,B[q]||0,e)*(q[0]==='p'?1:occ);for(const q of['mN','mF']){const a=A[q]||[0,0],b=B[q]||[0,0];R[q]=[mix(a[0],b[0],e)*occ,mix(a[1],b[1],e)*occ]}
  R.hx+=2.4*z;R.nod+=.05*z;R.gon=(o.gon||0)+(n>1?1.1:.5)*Math.sin(t*(n>1?3.4:2.7)+k);R.rac=(o.rac||0)+.05*z;return R};
/* la canne : le bout de sa propre crosse, ramassé */
const canne=(c,k,n,h,an)=>{if(k!==5||n<2)return;const l=Math.min(74,Math.max(44,-h[1]+15));c.save();c.translate(h[0]-3,h[1]);const p=new Path2D();rubanP(p,cr([[9,-15],[1,-17],[-3,-8],[1,l*.35],[-3,l*.7],[-1,l-13]],8),9,5,.09);c.fillStyle=mx(BOIS[2]);c.fill(p);c.lineWidth=1.2;c.strokeStyle=mx(BOIS[0]);c.stroke(p);trait(c,'M-1 -10 C3 '+l*.3+' -4 '+l*.6+' -2 '+(l-16),BOIS[3],1.8,.9);trait(c,'M3 -10 C6 '+l*.3+' 0 '+l*.6+' 1.4 '+(l-16),RIM,1,.5);pol(c,[[5,-18],[10,-22],[12,-15],[16,-14],[10,-10]],FR[1]);c.restore()};
/* ce qui reste du gantelet : un anneau d'écorce éclaté au coude */
const reste=(c,LA)=>{const n=LA.length,a=LA[Math.round(n*.5)],b=LA[Math.round(n*.62)],d=dirM(a,b),R=(x,y)=>[a[0]+d[0]*x-d[1]*y,a[1]+d[1]*x+d[0]*y];pol(c,[R(-5,-9),R(5,-12),R(12,-9),R(8,-4),R(16,-1),R(9,3),R(13,8),R(3,11),R(-5,8)],mx(BOIS[2]));traj(c,[R(12,-9),R(8,-4),R(16,-1),R(9,3),R(13,8)]);c.strokeStyle=mx(FR[1]);c.lineWidth=2.2;c.stroke();traj(c,[R(-3,-10),R(5,-12),R(12,-9)]);c.strokeStyle=mx(BOIS[3]);c.lineWidth=1.3;c.stroke()};
/* goutte de sève */
const goutte=(c,x,y,t,f,h)=>{const u=((t*.5+f)%1),r=u<.45?u/.45:1,yy=y+(u<.45?r*4:4+Math.pow((u-.45)/.55,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.85?(1-u)/.15:1);c.fillStyle='#8fa63c';c.beginPath();c.moveTo(x,yy-5*r);c.quadraticCurveTo(x+2.6*r,yy+1,x,yy+2.6*r);c.quadraticCurveTo(x-2.6*r,yy+1,x,yy-5*r);c.fill();c.globalAlpha=A};
/* ---- le choc : [personne, morceau, départ (repère du buste), vitesse, tour] ---- */
const JET=[[[3,'R.3.1.0',[48,-168],[150,-250],3.4],[3,'p3',[50,-84],[210,-300],-7],[3,'q3',[36,-104],[110,-400],8],[3,'c3',[-10,-190],[-60,-330],-9],[4,'p4',[52,-90],[190,-280],7],[4,'q4',[34,-104],[60,-380],-8],[4,'c3',[-40,-150],[-110,-290],8],[5,'q4',[46,-60],[150,-260],-8]],
 [[3,'R.3.0.0',[70,-120],[210,-260],-3.8],[3,'R.3.2.0',[4,-150],[-150,-330],4.2],[3,'p3',[36,-84],[240,-250],8],[3,'q3',[20,-60],[-120,-300],-9],[3,'q3',[40,-104],[90,-430],7],[3,'c3',[-24,-190],[-170,-290],10],[3,'c3',[-10,-190],[-40,-420],-8],[3,'j3',[-6,-150],[-90,-240],7],
  [4,'R.4.0.0',[84,-90],[190,-240],3.6],[4,'R.4.1.0',[80,-120],[130,-170],2.4],[4,'R.4.2.0',[52,-150],[90,-360],-4],[4,'ma',[-70,-50],[-150,-250],-6],[4,'p4',[44,-84],[230,-280],8],[5,'R.5.0.0',[60,-150],[170,-290],4],[5,'q4',[44,-90],[200,-240],-8],[5,'p4',[40,-70],[90,-360],7]]];
const choc=(t,pos)=>{if(S.ph!==1||!S.ble)return;const g=950,c=X;S.ble.forEach((a0,n)=>{if(a0==null)return;for(const k of[3,4,5]){const u=t-a0-ret(k,n);if(u<0||u>4.6)continue;const [bx,by,s,q]=pos(k,a0+ret(k,n)),sol=by+8;
   eclats(c,bx+30*s,by-150*s,u,n?16:12,[FR[2],FR[1],'#7d5d31','#3f301e','#b9cf5a'],n?300:240,40+k*9+n,sol,700);
   JET[n].forEach(([kk,b,o,v,r2],i)=>{if(kk!==k)return;const w=q.L(o),p=[bx+w[0]*s,by+w[1]*s],pl=b[0]==='R'?6:9,s0=sol+(i*7)%13,h=s0-pl*s-p[1],t1=(-v[1]+Math.sqrt(v[1]*v[1]+2*g*Math.max(1,h)))/g,vb=(v[1]+g*t1)*.26,t2=2*vb/g,al=1-cl((u-3.6)/.9);if(al<=0)return;let x,y,a;
     if(u<t1){x=p[0]+v[0]*u;y=p[1]+v[1]*u+.5*g*u*u;a=r2*u}else{const z=Math.min(u-t1,t2),r=r2*t1,m=b[0]==='R'?(()=>{const [,A,I]=b.split('.'),P=N9[A].rac[I],Z=RC[A][I][0],e=P.p[P.p.length-1];return -Math.atan2(e[1]-Z[3][1],e[0]-Z[3][0])})():b==='c3'?1.25:0,f=m+Math.round((r-m)/Math.PI)*Math.PI+(i%2?.1:-.08);x=p[0]+v[0]*t1+v[0]*.32*z;y=s0-pl*s-(vb*z-.5*g*z*z);a=mix(r,f,sm(z/t2))}
     c.save();c.globalAlpha*=al;if(u>=t1){c.fillStyle='rgba(1,4,6,.5)';c.beginPath();c.ellipse(x,s0+1,26*s,4,0,0,TA);c.fill()}c.translate(x,y);c.rotate(a);c.scale(s*(b[1]==='3'||b[1]==='4'?b[0]==='c'?1:.82:1),s*(b[1]==='3'||b[1]==='4'?b[0]==='c'?1:.82:1));G=c;RES=Math.min(2.6,Math.ceil(ctxMain.canvas.width/W*s*4)/4);bit(c,b);c.restore()})}})};
return{nb,torse,tete,rx,rR,bout,pend,PB,canne,reste,goutte,choc,CH}})();
