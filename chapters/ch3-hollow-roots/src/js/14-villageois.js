/* ---------- villageois et Sonneur du décor, de l'intro et de l'outro (PERSO) ; les égarés qui arrivent et la fin du cerf prennent VI (26-villageois.js) ----------
   Planche validée le 22 déc. 2026 (docs/planches/c3-fonds-cines.html), au rendu de la Voix du C2 : corps articulé, étoffe en plis francs, bougie devant, lune derrière.
   vill(c,x,y,s,t,o) : o.k robe, o.dos de dos, o.gris fondu dans la brume, o.still, o.ph pas, o.out bougie éteinte, o.roots racines qui jaillissent, o.peur, o.tete, o.pli, o.porte gerbe. */
const PERSO=(()=>{
const TAU=Math.PI*2,V=[{r:['#7a3f31','#532a26','#a5624a'],t:'#b59a72'},{r:['#44597a','#2c3c58','#6a83a4'],t:'#a89878'},{r:['#6d6438','#484425','#978c55'],t:'#b8a684'}],PEAU=['#d9a883','#a87456','#f0c8a0'],BOIS=['#4a3222','#2f1f16','#7a5638'];
const el=(c,x,y,a,b,col,r)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r||0,0,TAU);c.fill()};
const f=(c,d,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<d.length;i++){const q=d[i];q.length===2?(i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])):q.length===4?c.quadraticCurveTo(q[0],q[1],q[2],q[3]):c.bezierCurveTo(q[0],q[1],q[2],q[3],q[4],q[5])}c.closePath();c.fill()};
const tr=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<d.length;i++){const q=d[i];q.length===2?(i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])):q.length===4?c.quadraticCurveTo(q[0],q[1],q[2],q[3]):c.bezierCurveTo(q[0],q[1],q[2],q[3],q[4],q[5])}c.stroke()};
const gen=(ax,ay,bx,by,l1,l2,s)=>{const dx=bx-ax,dy=by-ay,d=Math.min(l1+l2-.01,Math.hypot(dx,dy)||.01),a=Math.atan2(dy,dx),k=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));return[ax+Math.cos(a+k*s)*l1,ay+Math.sin(a+k*s)*l1]};
const GR={};const gris=(k,g)=>{const b=DV.pal().wA,id=k+b[0]+g;return GR[id]||(GR[id]=V[k].r.map((q,i)=>DV.mix(q,b[i],g)))};
const RIM=a=>'rgba('+DV.pal().rim+','+a+')';
/* gamme d'une étoffe : creux, ombre, plein, clair, arête (cinq tons francs, comme la robe de la Voix) */
const GAM={},gam=R=>GAM[R.join()]||(GAM[R.join()]=[DV.mix(R[1],'#070c18',.5),R[1],DV.mix(R[1],R[0],.55),R[0],DV.mix(R[0],R[2],.6),R[2],DV.mix(R[2],'#ffe9b8',.34)]),ton=(G,k)=>G[Math.max(0,Math.min(6,Math.round(k*6)))];
/* plis taillés en biseau, du haut [x0,y0,x1,y1] au bas : chaque pli a sa face claire et sa face d'ombre ; de : côté de la bougie, vers : côté de l'ombre ; sw : retard du bas */
const plis=(c,H,Bx,n,G,o)=>{o=o||{};const q=o.sw||0,cy=u=>.5-.5*Math.cos(Math.PI*(.09+.82*u)),n0=cy(0),n1=cy(1),U=i=>(cy(i/n)-n0)/(n1-n0),hx=u=>H[0]+(H[2]-H[0])*u,hy=u=>H[1]+(H[3]-H[1])*u,bx=u=>Bx[0]+(Bx[2]-Bx[0])*u,by=u=>Bx[1]+(Bx[3]-Bx[1])*u+(o.arc||0)*4*u*(1-u),l0=o.de==null?.86:o.de,l1=o.vers==null?.12:o.vers;
  for(let i=0;i<n;i++){const a=U(i),b=U(i+1),m=a+(b-a)*(i%2?.62:.42),k=l0+(l1-l0)*((a+b)/2),mx=u=>(hx(u)+bx(u))/2+(u-.5)*(o.gal||0)+q*.35,my=u=>(hy(u)+by(u))/2,j=((i*37)%7)/7;
    f(c,[[hx(a),hy(a)],[mx(a),my(a),bx(a)+q,by(a)],[bx(m)+q,by(m)+(o.dent||0)],[mx(m),my(m),hx(m),hy(m)]],ton(G,k+.1));f(c,[[hx(m),hy(m)],[mx(m),my(m),bx(m)+q,by(m)+(o.dent||0)],[bx(b)+q,by(b)],[mx(b),my(b),hx(b),hy(b)]],ton(G,k-.2));
    if(k>.3)tr(c,[[hx(m)+(bx(m)-hx(m))*(.12+j*.2)+q*.1,hy(m)+(by(m)-hy(m))*(.12+j*.2)],[mx(m),my(m),bx(m)+q,by(m)+(o.dent||0)-1]],ton(G,k+.32),.7)}};
/* pied sur le sol pendant l'appui, levé en revenant */
const pas=(ph,A)=>{const u=((ph/TAU)%1+1)%1;return u<.5?[-A+u*4*A,0,0]:[A-(u-.5)*4*A,-Math.sin((u-.5)*TAU)*6,Math.sin((u-.5)*TAU)*.5]};
function jambe(c,hx,fx,fy,rot,devant){const k=gen(hx,-36,fx,fy-7,17,17,1),col=devant?BOIS:[BOIS[1],'#20150f',BOIS[0]];tr(c,[[hx,-36],k,[fx+.5,fy-7]],devant?'#4b4336':'#332d26',8);tr(c,[[k[0]-1.5,k[1]],[fx-1,fy-9]],devant?'#6a5f4b':'#40382e',2);
  c.save();c.translate(fx,fy);c.rotate(-rot);f(c,[[4.5,-13],[5,-1],[5,0],[-9,0],[-11,-3,-7,-5.5],[-3,-7],[-3.6,-13]],col[0]);f(c,[[-3.6,-13],[-3,-7],[-7,-5.4],[-5,-4,0,-5],[0,-13]],col[2]);f(c,[[5,-1.8],[5,.4],[-10,.4],[-10,-1.2]],col[1]);c.restore()}
/* o : k couleur, ph marche, still, out bougie éteinte, a opacité, roots racines du dos (0 à 1), gris (villageois lointains), dos (vu de dos), pli (il se penche, 0 à 1) */
function vill(c,x,y,s,t,o){o=o||{};const k=(o.k||0)%3,R=o.gris?gris(k,o.gris):V[k].r,mv=o.still?0:1,ph=o.ph==null?t*5:o.ph,rt=o.roots||0,br=Math.sin(t*1.9+k*2),pli=o.pli||0,A=mv*10;
  c.save();if(o.a!=null)c.globalAlpha*=o.a;c.translate(x,y);c.scale(s,s);
  if(!o.sansOmbre){el(c,-6,1,26,4.6,'rgba(8,26,34,.4)')}
  const bob=mv?Math.abs(Math.sin(ph))*1.8:br*.35,sw=mv?Math.sin(ph)*2.4:br*.7;
  if(o.dos){dos(c,k,R,ph,mv,bob,sw,t,o,pli);c.restore();return}
  const p1=mv?pas(ph,A):[-5,0,0],p2=mv?pas(ph+Math.PI,A):[7,0,0];
  if(o.P&&o.P.k>.25){const q=o.P.k;jambe(c,6,3+18*q,0,-.9*q,false);jambe(c,-1,-6-6*q,0,0,true)}else{jambe(c,4,p2[0]+3,p2[1],p2[2],false);jambe(c,-1,p1[0]-1,p1[1],p1[2],true)}
  const Z_=o.P,ZL=Z_?Z_.lean||0:0,ZK=Z_?Z_.k||0:0,bas=()=>{  f(c,[[9,-79],[17,-66,19,-46],[22,-24,25-sw*1.6,-11],[14,-8,4,-12],[2,-60]],R[1]);{const Z=gam(R);plis(c,[9,-72,16,-62],[7,-11.4,24.6-sw*1.6,-11.4],3,Z,{de:.3,vers:.06,gal:2})}tr(c,[[16,-60],[19,-36,22-sw*1.4,-14]],RIM(.7),1.3);
  /* robe */
  f(c,[[-8,-78],[-15,-62,-16,-40],[-17,-24,-19+sw,-12],[-8,-8,2,-11],[12,-9,17-sw,-13],[15,-40,12,-70],[8,-80]],R[0]);
  f(c,[[-8,-78],[-15,-62,-16,-40],[-17,-24,-19+sw,-12],[-15,-10.5,-11+sw*.6,-10],[-10,-36,-8,-60]],R[2]);
  f(c,[[5,-74],[13,-68],[15,-40,17-sw,-13],[12,-10,7,-10],[9,-40,3,-62]],R[1]);
  {const Z=gam(R);c.save();c.beginPath();c.moveTo(-8,-78);c.quadraticCurveTo(-15,-62,-16,-40);c.quadraticCurveTo(-17,-24,-19+sw,-12);c.quadraticCurveTo(-8,-8,2,-11);c.quadraticCurveTo(12,-9,17-sw,-13);c.quadraticCurveTo(15,-40,12,-70);c.closePath();c.clip();plis(c,[-9,-74,12,-70],[-16,-39,14.6,-39],4,Z,{de:.72,vers:.16});plis(c,[-16,-39,14.4,-39],[-19.4,-11,17.4,-12],7,Z,{sw:sw*.35,de:.9,vers:.1,arc:1.4});c.restore()}
  f(c,[[-19+sw,-14.4],[-8,-10.4,2,-13.4],[12,-11.4,17-sw,-15.4],[17-sw,-13],[12,-9,2,-11],[-8,-8,-19+sw,-12]],V[k].t);
  /* ceinture de corde */
  f(c,[[-16,-43],[-2,-39,14,-43],[14,-39],[-2,-35,-16.5,-39]],'#8d7248');tr(c,[[-9,-39],[-11,-32,-9+sw*.3,-25]],'#8d7248',2);tr(c,[[-15,-42.4],[-2,-38.6,13,-42.4]],'#c4a670',1);};c.translate(0,-bob);if(Z_){c.save();c.translate(ZK*3,0);c.scale(1+.3*ZK,1-.52*ZK);c.beginPath();c.rect(-90,-41.5,180,60);c.clip();bas();c.restore();c.translate(0,-41+21.3*ZK);c.rotate(-ZL);c.translate(0,41)}else c.rotate(-.045-.1*rt-.35*pli);
  const Zi=g=>{const x=g[0],y=g[1]+41-21.3*ZK,q=Math.cos(ZL),w=Math.sin(ZL);return[x*q-y*w,x*w+y*q-41]},G=Z_&&Z_.g?Zi(Z_.g):[-29+Math.sin(t*2.1+k)*.6-(o.leve||0)*2,-57-br*.6-(o.leve||0)*10];
  /* racines qui crèvent le manteau */
  if(rt>0){const T=['#5a4128','#35251a','#a08455'];[[.32,50,-38],[-.12,66,-46],[-.52,78,-54],[-.9,84,-60],[-1.25,74,-66],[-1.62,56,-72]].forEach(([an,L,y0],i)=>{const u=clp(rt*1.5-i*.1,0,1),e=1-Math.pow(1-u,2.4);if(e<.04)return;const l=L*e,sd=i%2?1:-1,wv=Math.sin(t*2.6+i*1.7)*3.4*e,at=(k,h)=>[11+Math.cos(an)*l*k-Math.sin(an)*h*sd,y0+Math.sin(an)*l*k+Math.cos(an)*h*sd+wv*k*k];
    DV.bois(c,[[...at(0,0),7.6*e+1],[...at(.3,6*e),6.4*e+.6],[...at(.62,-4*e),4.4*e+.4],[...at(.86,5*e),2.6*e],[...at(1,11*e),.8]],11,T,{seed:20+i,rim:.8,vei:2,w:1,s:1});
    if(e>.55){const z=(e-.55)/.45;DV.bois(c,[[...at(.58,-3*e),3.4],[...at(.58+.14*z,-9*z),2.4],[...at(.58+.26*z,-19*z),.7]],7,T,{seed:40+i,rim:.7,vei:0,w:.9,s:1})}})}
  /* pan arrière du manteau, en retard sur le pas */
  if(Z_){c.save();c.beginPath();c.rect(-90,-170,180,136);c.clip();bas();c.restore();
    /* à genoux et penché : la robe suit le dos, s'arrondit aux reins et retombe sur les talons (le buste ne pivote plus d'une pièce sur la jupe) */
    const q=clp(ZK*1.4,0,1)*clp(ZL/.55,0,1);if(q>.04){const m=(a,b)=>Zi([lerp(a[0],b[0],q),lerp(a[1],b[1],q)]),H=[14,-28],A=[17,-59],B1=[21.5,-38],C1=m(H,[32,-20]),D=m(H,[37,-12]),E1=m(H,[35.6,-5.4]),Z=gam(R);f(c,[A,[...B1,...C1],[...D,...E1],m(H,[24,-4.6]),[...m(H,[16,-14]),...m(H,[2,-26])]],R[1]);
      f(c,[A,[...B1,...C1],[...D,...E1],m(H,[31,-5]),[...m(H,[30,-16]),...m(H,[22,-28])],[...m(H,[14,-36]),...A]],Z[3]);for(const[a,b,d]of[[[8,-37],[20,-27],[23,-5.4]],[[13,-37],[26,-26],[28,-5.4]]])tr(c,[m(H,a),[...m(H,b),...m(H,d)]],Z[0],1.1*q);tr(c,[A,[...B1,...C1],[...D,...E1]],RIM(.7),1.3)}}else bas();
  /* bras du fond */
  tr(c,[[-3,-66],[-14,-55],[G[0]+7,G[1]+4]],R[1],8);
  /* bougie dans sa coupelle */
  const on=!o.out;c.save();c.translate(G[0],G[1]);if(Z_)c.rotate(ZL+(Z_.r||0));if(!o.vide){if(on){c.globalAlpha*=.42;c.drawImage(DEC.warm(),-30,-46,60,60);c.globalAlpha/=.42}
  f(c,[[-7,0],[7,0],[4,4],[-4,4]],'#8a6a3c');f(c,[[-7,-1.4],[7,-1.4],[7,.6],[-7,.6]],'#c9a45c');c.fillStyle='#e9dcb6';c.fillRect(-2.6,-13,5.2,12);c.fillStyle='#b9a77f';c.fillRect(.8,-13,1.8,12);c.fillStyle='#3a2a18';c.fillRect(-.5,-15.4,1,2.6);if(on)DV.flamme(c,0,-14,10,t,k*3);else if(o.fume!==0)for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;c.globalAlpha=.35*(1-u);el(c,Math.sin(t*1.4+i)*3*u,-17-u*20,1+u*3,1+u*2,'#c6cdb8');c.globalAlpha=1}}c.restore();
  /* bras de devant : épaule, coude, main */
  const E=gen(-1,-66,G[0]+3,G[1]+4,17,18,-1);tr(c,[[-1,-66],E,[G[0]+7,G[1]+4.5]],R[1],11);tr(c,[[-1,-66.6],[E[0],E[1]-.8],[G[0]+7,G[1]+3.6]],R[0],8.6);tr(c,[[-3,-68],[E[0]-1.4,E[1]-2.6],[G[0]+8,G[1]+1.4]],R[2],2.4);tr(c,[[G[0]+9,G[1]+.6],[G[0]+8,G[1]+8.4]],V[k].t,2.6);
  {const Z=gam(R),ex=E[0],ey=E[1];f(c,[[ex-5.4,ey-1],[ex-.5,ey+1.5,ex+3.6,ey-3.4],[ex+.6,ey+3.6,ex-3.6,ey+3.8]],Z[1]);f(c,[[ex-5.8,ey-6],[ex-1,ey-4,ex+2.2,ey-7.6],[ex-.6,ey-1.6,ex-5,ey-2.4]],Z[2]);f(c,[[ex-8,ey-9],[ex-3,ey-8,ex-.4,ey-11],[ex-3,ey-5.6,ex-7,ey-6]],Z[2]);tr(c,[[ex-4.6,ey-1.6],[ex-.4,ey+.6,ex+3,ey-3.8]],Z[5],.7)}
  f(c,[[G[0]+7.8,G[1]+1],[G[0]+4,G[1]+.2,G[0]-.4,G[1]+1.8],[G[0]-2,G[1]+4,G[0]+.4,G[1]+6.4],[G[0]+4,G[1]+8.4,G[0]+7.8,G[1]+7.6]],PEAU[0]);f(c,[[G[0]+7.8,G[1]+5.6],[G[0]+4,G[1]+6.4,G[0]+.4,G[1]+6.2],[G[0]+4,G[1]+8.6,G[0]+7.8,G[1]+7.6]],PEAU[1]);f(c,[[G[0]+7,G[1]+1],[G[0]+3,G[1]-.6,G[0]+.4,G[1]-.9],[G[0]+1,G[1]+1.4,G[0]+5,G[1]+2.4]],PEAU[2]);for(const d of[3.2,4.6])tr(c,[[G[0]-.8,G[1]+d-.4],[G[0]+1.6,G[1]+d-.2,G[0]+3.8,G[1]+d+.3]],PEAU[1],.7);
  /* pèlerine et capuche */
  f(c,[[-9,-80],[-15,-72,-14,-63],[-4,-57,6,-60],[14,-63,16,-68],[14,-78,8,-82]],R[0]);f(c,[[-9,-80],[-15,-72,-14,-63],[-9,-60,-5,-60],[-9,-70,-3,-80]],R[2]);f(c,[[8,-82],[14,-78,16,-68],[12,-63,6,-61],[9,-72,3,-80]],R[1]);{const Z=gam(R);c.save();c.beginPath();c.moveTo(-9,-80);c.quadraticCurveTo(-15,-72,-14,-63);c.quadraticCurveTo(-4,-57,6,-60);c.quadraticCurveTo(14,-63,16,-68);c.quadraticCurveTo(14,-78,8,-82);c.closePath();c.clip();plis(c,[-7,-80,8,-82],[-14.4,-62,16.4,-66.4],6,Z,{de:.95,vers:.12,arc:3.6});c.restore()}tr(c,[[-14,-63],[-4,-57.4,6,-60.4],[14,-63.4,16,-68]],V[k].t,1.8);
  c.save();c.translate(0,-80);c.rotate((o.tete||0)-.02+br*.012+rt*.2+pli*.25);
  f(c,[[9,3],[17,-5,16,-13],[20,-13,25,-7],[25,-20,9,-28],[-6,-30,-11,-17],[-12,-8,-8,1],[0,5,9,3]],R[0]);f(c,[[9,3],[17,-5,16,-13],[20,-13,25,-7],[19,-17,12,-18],[10,-10,8,-6],[7,-2,9,3]],R[1]);{const Z=gam(R);f(c,[[-3,-26],[6,-27,14,-20],[8,-22,3,-19],[5,-12,4,-4],[1,-14,-3,-26]],Z[4]);f(c,[[9,-24],[17,-22,22,-13],[15,-19,8,-19.6]],Z[2]);f(c,[[6,-15],[11,-8,9,1],[6,-5,4.4,-8]],Z[0]);f(c,[[12,-15],[14.6,-9,12,-3],[11.4,-9,10.6,-13]],Z[0]);tr(c,[[-2,-26],[6,-26,13,-20.4]],Z[6],.8)}
  /* visage */
  f(c,[[-11,-17],[-8,-23,-2,-22],[3,-18,2,-8],[1,-1,-5,.6],[-10,0,-10.6,-4],[-13.6,-7.6,-11.4,-10]],PEAU[0]);f(c,[[-2,-22],[3,-18,2,-8],[1,-1,-5,.6],[-2,-6,-3,-14]],PEAU[1]);f(c,[[-11,-17],[-8,-22,-5,-21.6],[-7,-14,-8,-9],[-10,-8,-11.4,-10]],PEAU[2]);
  if(rt>.3){const q=Math.min(1,(rt-.3)*2.4);c.globalAlpha=q*.5;f(c,[[-11,-17],[-8,-23,-2,-22],[3,-18,2,-8],[1,-1,-5,.6],[-10,0,-10.6,-4],[-13.6,-7.6,-11.4,-10]],'#4d5a34');c.globalAlpha=q;f(c,[[-11,-13],[-7,-18.4,-1.6,-13.4],[-5,-8.4,-11,-13]],'#2c3416');f(c,[[-10.4,-13],[-7,-13-3.6*q,-2.2,-13.4],[-5.4,-13+3.4*q,-10.4,-13]],'#b4d43c');f(c,[[-9,-13],[-6.6,-15.2,-3.8,-13.2],[-6,-11,-9,-13]],'#f2ffb4');c.globalAlpha=1;tr(c,[[-10.6,-17],[-6,-17.4,-1.6,-15.8]],'#3a2a1c',1.3)}
  else if(o.peur>0){el(c,-7.4,-12.2,2,2.4,'#f3e6cf');el(c,-7.9,-12,1.1,1.5,'#2c1a14');tr(c,[[-10,-17],[-7,-19,-4.4,-16.4]],'#5a3a28',1.2)}else{const bl=((t+k*1.3)%4.1)<.13;if(bl||o.yeux===0)tr(c,[[-8.8,-12],[-5.4,-12]],'#4a2a1c',1.1);else{el(c,-7.4,-12.2,1.2,1.7,'#2c1a14')}tr(c,[[-9.4,-15.4],[-7,-16.6,-4.6,-15]],'#5a3a28',1.2)}
  if(rt>.3||o.peur>0)el(c,-7.6,-4,1.7,1.2+1.3*Math.max(o.peur||0,Math.min(1,rt)),'#4a1f1a');else tr(c,[[-9.4,-4],[-7.4,-3.4,-5.4,-4]],'#7a4434',1.1);
  if(k===1)f(c,[[-10.6,-5],[-7.6,-3.8,-4,-5],[-1,-4,1,-8],[1,2,-5,6],[-10,4,-10.6,-5]],'#8b8478');else if(k===0)f(c,[[-10,-21],[-6,-19,-2,-14],[1,-10,.6,-4],[4,-10,2,-20],[-4,-26,-10,-21]],'#4a2c20');
  /* ourlet de la capuche */
  tr(c,[[-9,1.2],[-13.4,-9,-11,-17.6],[-6,-28.6,6,-27]],R[2],3);tr(c,[[-9.6,1],[-14,-9,-11.6,-17.6],[-6.4,-29.4,6,-28]],V[k].t,1.2);tr(c,[[7,-27.6],[24,-20.6,24.6,-8]],RIM(.85),1.3);
  c.restore();
  c.restore()}
/* vu de dos : manteau à grands plis, capuche dont la pointe suit le pas */
function dos(c,k,R,ph,mv,bob,sw,t,o,pli){const p=mv?[pas(ph,3),pas(ph+Math.PI,3)]:[[0,0],[0,0]];for(const [i,sx] of[[0,-6],[1,6]]){const y=p[i][1];f(c,[[sx-5,y-12],[sx+5,y-12],[sx+5.4,y],[sx-5.4,y]],BOIS[i?0:1]);f(c,[[sx-5.6,y-2],[sx+5.6,y-2],[sx+5.6,y+.6],[sx-5.6,y+.6]],BOIS[1])}
  c.translate(sw*.35,-bob);c.rotate(sw*.012);c.translate(0,pli*5);c.scale(1,1-pli*.12);
  if(o.porte>0){c.save();c.globalAlpha*=o.porte;c.translate(15,-52);c.rotate(.42);DV.gerbe(c,0,0,1.25);c.restore()}
  if(!o.out){c.globalAlpha*=.3;c.drawImage(DEC.warm(),-46,-84,46,46);c.globalAlpha/=.3}
  f(c,[[-10,-78],[-20,-64,-20,-44],[-22,-24,-25+sw,-10],[-12,-5,0,-8],[12,-5,25+sw,-10],[22,-26,20,-44],[20,-64,10,-78]],R[0]);
  f(c,[[-10,-78],[-20,-64,-20,-44],[-22,-24,-25+sw,-10],[-20,-8,-14+sw,-7.6],[-14,-34,-9,-62]],R[1]);f(c,[[10,-78],[20,-64,20,-44],[22,-26,25+sw,-10],[21,-8,18+sw,-7.8],[16,-34,11,-62]],R[2]);
  if(!o.gris){const Z=gam(R);c.save();c.beginPath();c.moveTo(-10,-78);c.quadraticCurveTo(-20,-64,-20,-44);c.quadraticCurveTo(-22,-24,-25+sw,-10);c.quadraticCurveTo(-12,-5,0,-8);c.quadraticCurveTo(12,-5,25+sw,-10);c.quadraticCurveTo(22,-26,20,-44);c.quadraticCurveTo(20,-64,10,-78);c.closePath();c.clip();plis(c,[-19,-62,19,-62],[-20,-42,20,-42],6,Z,{de:.16,vers:.8});plis(c,[-20,-42,20,-42],[-25,-9,25,-9],9,Z,{sw:sw*.8,de:.1,vers:.9,arc:1});c.restore()}else [[-6,.8],[2,1],[9,.9]].forEach(([x,q],i)=>tr(c,[[x*.7,-56],[x,-30,x*1.5+sw*q,-10]],R[1],1.8));
  f(c,[[-25+sw,-12.6],[-12,-7.6,0,-10.6],[12,-7.6,25+sw,-12.6],[25+sw,-10],[12,-5,0,-8],[-12,-5,-25+sw,-10]],V[k].t);
  f(c,[[-20,-46],[0,-40,20,-46],[20,-42],[0,-36,-20,-42]],'#8d7248');tr(c,[[4,-39],[6,-30,5+sw*.4,-24]],'#8d7248',2);
  f(c,[[-11,-80],[-20,-72,-19,-62],[0,-54,19,-62],[20,-72,11,-80]],R[0]);f(c,[[4,-80],[14,-76,19,-62],[13,-59,8,-58],[10,-68,4,-80]],R[2]);if(!o.gris){const Z=gam(R);c.save();c.beginPath();c.moveTo(-11,-80);c.quadraticCurveTo(-20,-72,-19,-62);c.quadraticCurveTo(0,-54,19,-62);c.quadraticCurveTo(20,-72,11,-80);c.closePath();c.clip();plis(c,[-9,-80,9,-80],[-19.6,-61,19.6,-61],7,Z,{de:.14,vers:.92,arc:4});c.restore()}tr(c,[[-19,-62],[0,-54.4,19,-62]],V[k].t,1.8);
  tr(c,[[19.4,-62],[21.6,-40,25+sw,-13]],RIM(.6),1.2);
  c.translate(0,-80+pli*4);c.rotate(-sw*.02);f(c,[[-10,4],[-16,-8,-11,-20],[-6,-28,2,-28],[13,-26,14,-12],[14,-2,9,4],[0,8,-10,4]],R[0]);f(c,[[-10,4],[-16,-8,-11,-20],[-7,-26,-3,-27],[-8,-12,-4,5.6]],R[1]);f(c,[[6,-27],[13,-23,14,-12],[14,-2,9,4],[7,-10,6,-27]],R[2]);
  f(c,[[-3,-20],[4,-22,6,-14],[8,-4,3+sw,4],[-2,-4,-3,-20]],R[1]);if(!o.gris){const Z=gam(R);f(c,[[-9,2],[-13,-9,-8,-20],[-9,-8,-6,4]],Z[0]);f(c,[[-4,-26],[3,-28,9,-24],[4,-24,1,-20.6],[-1,-23,-4,-26]],Z[4]);f(c,[[9,-20],[13,-12,10,1],[9.6,-9,8,-17]],Z[6])}tr(c,[[6,-27.4],[14,-23,14.4,-11],[14,-2,9.4,4]],RIM(.75),1.3)}
LB.mains.ton('sonneur',{plat:1,ombre:PEAU[1],peau:PEAU[0],jour:PEAU[2]});
/* ---- le Sonneur : assis sur une souche, il chante et agite sa clochette. o.chime : onde de la clochette (0 à 1) ---- */
function sonneur(c,x,y,s,t,o){o=o||{};const ph=t*3.49,ch=.5+.5*Math.sin(ph),ba=Math.sin(ph*.5),R=['#2f4d4c','#1d3438','#5b7f70'],T='#a98f58';c.save();c.translate(x,y);c.scale(s,s);
  el(c,-4,2,34,5,'rgba(8,26,34,.45)');
  /* souche */
  f(c,[[-17,-13],[18,-13],[21,-4,27,1],[-26,1],[-20,-4,-17,-13]],'#4a3524');f(c,[[4,-13],[18,-13],[21,-4,27,1],[10,1]],'#2e2118');el(c,.5,-13.5,17.6,3.6,'#a58a5a');tr(c,[[-8,-13.6],[0,-15.4,8,-13.4]],'#7a6240',1);tr(c,[[-13,-9],[-16,-3,-20,0]],'#6d5236',1.6);
  c.save();c.rotate(ba*.016+(o.lean||0));
  /* jambe du fond, manteau assis, jambe de devant */
  f(c,[[2,-22],[-16,-26,-22,-20],[-24,-10,-23,-3],[-15,-3],[-14,-13],[0,-11]],'#2a2620');
  f(c,[[12,-52],[21,-34,22,-12],[26,-3,31,0],[10,3,-3,0],[-4,-20,-2,-50]],R[1]);tr(c,[[16,-46],[21,-28,22,-12],[25,-4,30,-1]],RIM(.8),1.4);
  f(c,[[10,-54],[14,-36,12,-18],[4,-12,-10,-14],[-24,-16,-25,-22],[-20,-28,-9,-27],[-10,-42,-6,-54]],R[0]);f(c,[[-6,-54],[-10,-42,-9,-27],[-20,-28,-25,-22],[-18,-22,-8,-20],[-2,-34,-1,-52]],R[2]);
  {const Z=gam(R);c.save();c.beginPath();c.moveTo(10,-54);c.quadraticCurveTo(14,-36,12,-18);c.quadraticCurveTo(4,-12,-10,-14);c.quadraticCurveTo(-24,-16,-25,-22);c.quadraticCurveTo(-20,-28,-9,-27);c.quadraticCurveTo(-10,-42,-6,-54);c.closePath();c.clip();plis(c,[-6,-54,10,-54],[-10,-26,13,-20],5,Z,{de:.82,vers:.16});plis(c,[9,-30,12,-15],[-26,-27,-24,-13],5,Z,{de:.92,vers:.1,gal:0});c.restore();plis(c,[12,-50,17,-46],[-1,-.6,29,-.8],6,Z,{de:.42,vers:.06,gal:5})}f(c,[[-25,-22],[-24,-16,-10,-14],[-10,-8,-12,-3],[-22,-3],[-24,-12]],R[0]);f(c,[[-25,-22],[-23,-12,-22,-3],[-18,-3],[-19,-14,-20,-21]],R[2]);tr(c,[[-22,-4.2],[-12,-4.2]],T,2);{const Z=gam(R);plis(c,[-24,-20,-10,-14],[-22,-3,-12,-3],4,Z,{de:.95,vers:.2})}
  f(c,[[-12,-4],[-13,0],[-28,0],[-29,-3,-24,-4.6],[-20,-6]],BOIS[0]);f(c,[[-28,-.8],[-13,-.8],[-13,.6],[-28,.6]],BOIS[1]);tr(c,[[-26,-3.2],[-20,-5]],BOIS[2],1.4);
  /* main posée sur le genou */
  tr(c,[[8,-48],[7,-34],[-7,-29]],R[1],8);tr(c,[[7,-48],[5.6,-35],[-6,-30]],R[0],5.6);c.save();c.translate(-7.4,-29.4);c.scale(.62,.62);LB.mains.libre(c,[0,0],[-.97,.24],.5,{ton:'sonneur',mir:1});c.restore();
  /* pèlerine rapiécée */
  f(c,[[-6,-58],[-13,-50,-12,-41],[0,-36,14,-41],[17,-48,11,-58]],R[0]);f(c,[[-6,-58],[-13,-50,-12,-41],[-8,-38.6,-4,-38.6],[-7,-48,-1,-58]],R[2]);f(c,[[11,-58],[17,-48,14,-41],[10,-39,7,-38.6],[9,-48,6,-58]],R[1]);tr(c,[[-12,-41],[0,-36,14,-41]],T,1.8);{const Z=gam(R);c.save();c.beginPath();c.moveTo(-6,-58);c.quadraticCurveTo(-13,-50,-12,-41);c.quadraticCurveTo(0,-36,14,-41);c.quadraticCurveTo(17,-48,11,-58);c.closePath();c.clip();plis(c,[-5,-58,10,-58],[-12.6,-40.4,14.6,-40.4],6,Z,{de:.95,vers:.14,arc:3});c.restore();tr(c,[[-12,-41],[0,-36,14,-41]],T,1.8)}f(c,[[1,-50],[8,-51],[8.6,-44],[1.6,-43]],'#6d6438');tr(c,[[1,-50],[8,-51],[8.6,-44],[1.6,-43],[1,-50]],'#c9b67c',.8);
  /* tête : barbe grise, bouche qui chante */
  c.save();c.translate(0,-57);c.rotate(.05+ba*.05-ch*.05+(o.tete||0));
  f(c,[[9,2],[16,-5,15,-12],[19,-12,23,-5],[23,-18,8,-26],[-7,-27,-11,-15],[-12,-6,-8,1],[0,5,9,2]],R[0]);f(c,[[9,2],[16,-5,15,-12],[19,-12,23,-5],[18,-15,11,-16],[9,-9,8,-6],[7,-2,9,2]],R[1]);{const Z=gam(R);f(c,[[-3,-24],[6,-25,13,-18],[8,-20,3,-17],[5,-10,4,-3],[1,-12,-3,-24]],Z[4]);f(c,[[8,-22],[16,-20,21,-11],[14,-17,7,-17.6]],Z[2]);f(c,[[6,-13],[11,-7,9,1],[6,-4,4.4,-7]],Z[0]);tr(c,[[-2,-24],[6,-24,12,-18.4]],Z[6],.8)}
  f(c,[[-11,-15],[-8,-21,-2,-20],[4,-16,2,-6],[0,0,-6,0],[-10,-1,-10.4,-5],[-13.8,-7.6,-11.4,-10]],PEAU[0]);f(c,[[-2,-20],[4,-16,2,-6],[0,0,-3,0],[-1,-8,-2,-20]],PEAU[1]);f(c,[[-11,-15],[-9,-19,-6,-19.6],[-8,-12,-8.4,-9],[-10,-8,-11.4,-10]],PEAU[2]);
  tr(c,[[-9.4,-11.6],[-7.4,-12.8,-5.2,-11.4]],'#3a221a',1.2);tr(c,[[-10,-14.4],[-7,-16,-4,-13.8]],'#c9c4b2',1.8);
  const g=1.1+ch*2.4;f(c,[[-10.6,-6],[-7,-7.6,-2,-6.4],[2,-8,3,-11],[5,0,0,8+g],[-5,13+g,-8,9+g],[-12,2,-10.6,-6]],'#a9a492');f(c,[[-10.6,-6],[-8,-7,-5,-6.6],[-7,2,-6,11+g],[-12,2,-10.6,-6]],'#dcd8c2');el(c,-7.4,-2.6,2,g,'#4a1f1a');
  tr(c,[[-8.4,1.2],[-13.4,-7,-11,-15.4],[-6,-26.4,6,-25]],R[2],2.8);tr(c,[[-9,1],[-14,-7,-11.6,-15.4],[-6.4,-27.4,6,-26]],T,1.1);tr(c,[[6,-25.6],[22,-19,22.6,-6]],RIM(.9),1.4);c.restore();
  /* bras à la clochette */
  const a=Math.sin(ph)*.5,H=[-27+(o.leve||0)*5,-47-ch*3-(o.leve||0)*17],E=gen(-3,-50,H[0]+3,H[1]+2,15,16,-1);tr(c,[[-3,-50],E,[H[0]+4,H[1]+2]],R[1],10);tr(c,[[-3,-50.6],[E[0],E[1]-.6],[H[0]+4,H[1]+1.4]],R[0],7.6);tr(c,[[-5,-52],[E[0]-1,E[1]-2.4],[H[0]+5,H[1]-.8]],R[2],2.2);tr(c,[[H[0]+6,H[1]-1.4],[H[0]+5.4,H[1]+5.4]],T,2.2);
  c.save();c.translate(H[0],H[1]);c.rotate(a*.55);c.fillStyle='#6b4a2c';c.beginPath();c.roundRect(-1.5,-4.6,3,12.6,1);c.fill();f(c,[[-3,7],[3,7],[4.4,14,8,19],[-8,19],[-4.4,14,-3,7]],'#b98f42');f(c,[[-3,7],[-.6,7],[-1.6,14,-3,19],[-8,19],[-4.4,14,-3,7]],'#f0d083');f(c,[[1.6,7],[3,7],[4.4,14,8,19],[4,19],[3,13,1.6,7]],'#7c5a26');c.fillStyle='#f0d083';c.fillRect(-8.4,18,16.8,1.8);el(c,-Math.sin(ph-.5)*4,21,1.9,1.9,'#7c5a26');c.restore();
  {c.save();c.translate(H[0]-.6,H[1]+1.4);c.scale(.62,.62);LB.mains.prise(c,[0,0],a*.55-Math.PI/2,[-1,-.1],{ton:'sonneur',mir:1});c.restore()}
  c.restore();
  if(o.chime>0)for(let k=0;k<2;k++){c.strokeStyle='rgba(246,232,180,'+(1-o.chime)*.6+')';c.lineWidth=1.2;c.beginPath();c.arc(H[0],H[1]+14,9+o.chime*22+k*8,0,TAU);c.stroke()}
  c.restore()}
function notes(c,x,y,t,k){for(let n=0;n<5;n++){const u=((t/1.8)+n*.2)%1,nx=x+Math.sin(u*6+n)*19*k-u*16*k,ny=y-u*95*k,q=n%2;c.save();c.translate(nx,ny);c.scale(k,k);c.rotate(Math.sin(u*5+n)*.22);c.globalAlpha*=Math.min(1,u*6)*(1-u)*.9;/* une note : tête ronde, hampe qui s'affine, crochet ou barre à la plume ; le dessous à l'ombre, un éclat de lune dessus */
  const corps=()=>{c.beginPath();for(const X of q?[0,10]:[0]){const Y=X?-1.6:0;c.moveTo(X+4.4,Y-1.2);c.bezierCurveTo(X+4.9,Y+1.8,X+.6,Y+4,X-2.4,Y+3);c.bezierCurveTo(X-6,Y+1.8,X-4.6,Y-2,X-1,Y-3);c.bezierCurveTo(X+1,Y-3.5,X+2.4,Y-3.2,X+3.2,Y-2.4);c.lineTo(X+3.5,Y-15);c.lineTo(X+4.7,Y-15.2);c.closePath()}if(q){c.moveTo(3.3,-15.6);c.quadraticCurveTo(9,-15.4,14.9,-17.4);c.lineTo(14.6,-13.6);c.quadraticCurveTo(9,-12,3.4,-12.2);c.closePath()}else{c.moveTo(3.5,-15.6);c.bezierCurveTo(5,-11.4,11.4,-10.4,8.6,-3.6);c.bezierCurveTo(9.4,-7.8,6.4,-8.8,4.4,-9.6);c.closePath()}c.fill()};
  c.fillStyle='rgba(58,72,44,.5)';c.save();c.translate(.7,.9);corps();c.restore();c.fillStyle='#d9d49a';corps();c.fillStyle='#fffbe2';for(const X of q?[0,10]:[0]){c.beginPath();c.ellipse(X-.9,(X?-1.6:0)-1,2.4,1.05,-.45,0,TAU);c.fill()}c.restore()}}
return{vill,sonneur,notes,RIM,f,tr,el}})();
