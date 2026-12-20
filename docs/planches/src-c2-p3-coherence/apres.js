/* Planche « P3 cohérence » : les dessins « Après » (dans l'IIFE du chapitre ; rien de ce fichier ne va dans le jeu tel quel).
   Repère de la maquette (sol G = 424, tour TX = 686) : le jeu pose la scène par une seule translation, ces dessins la suivent.
   1. une tentacule fine (la tentacule sombre de la Sans-Fond, en version mate) tient les cloches d'épaule et la lanterne pendue ;
   2. une ceinture (chaînes, deux étais) noue les débris de l'Ancien à la tour, ombre commune au sol ;
   3. forme II : tentacules plus épais et mats, assise (attache sombre et collerette) là où ils sortent ;
   4. dôme et gueule gardés monstrueux, valeur ramenée vers la rouille, un seul liseré clair ;
   5. l'ancre plantée : planches fendues, motte, ombre au sol.
   Coût : pièces cuites une fois (piece()) + quelques tracés par image ; aucun calque plein écran. */
var P3C={fix:true,sf:false,f1:false,f2:false,EP:1.32,DENT:'#e2d3b2'};
(function(){
  const TAU=Math.PI*2;
  const rot=(r,x,y)=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
  const bz=(p,u)=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};
  const MAT='#0a3843',OMB='rgba(1,9,14,.62)',LIS='rgba(190,252,236,.78)',CHAUD='rgba(226,140,86,.3)',VENT='#5c9f9b',BORD='#010a10';
  /* la tentacule mate : masse sombre, face d'ombre, contour sombre, un seul liseré clair côté lumière, ventouses éteintes ; assise = attache sombre et renflée */
  function tent(c,p0,p1,p2,p3,w,a,crocs,assise){if(a<=0)return;const p=[p0,p1,p2,p3],n=18,U=[],D=[],M=[];
    for(let i=0;i<=n;i++){const u=i/n,q=bz(p,u),q2=bz(p,Math.min(1,u+.02)),q1=bz(p,Math.max(0,u-.02));let nx=-(q2[1]-q1[1]),ny=q2[0]-q1[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(ny<0){nx=-nx;ny=-ny}
      const f=assise?1+.55*Math.pow(Math.max(0,1-u/.16),2):1,e=w*(1-u*.88)/2*f;U.push([q[0]-nx*e,q[1]-ny*e]);D.push([q[0]+nx*e,q[1]+ny*e]);M.push([q[0]+nx*e*.15,q[1]+ny*e*.15])}
    const poly=(A,B)=>{c.beginPath();c.moveTo(...A[0]);for(const q of A)c.lineTo(...q);for(let i=B.length-1;i>=0;i--)c.lineTo(...B[i]);c.closePath()};
    c.save();c.globalAlpha*=a;c.lineCap='round';c.lineJoin='round';
    poly(U,D);c.fillStyle=MAT;c.fill();c.strokeStyle=BORD;c.lineWidth=Math.max(1.2,w*.1);c.stroke();
    poly(M,D);c.fillStyle=OMB;c.fill();
    if(assise){const k=Math.max(2,Math.round(n*.2));poly(U.slice(0,k),D.slice(0,k));c.fillStyle='rgba(1,8,12,.55)';c.fill()}
    c.strokeStyle=LIS;c.lineWidth=Math.max(.9,w*.07);c.beginPath();for(let i=1;i<n-1;i++){const q=U[i];i===1?c.moveTo(...q):c.lineTo(...q)}c.stroke();
    if(w>=12){c.strokeStyle=CHAUD;c.lineWidth=w*.09;c.beginPath();for(let i=2;i<n-3;i++){const q=[(U[i][0]*2+M[i][0])/3,(U[i][1]*2+M[i][1])/3];i===2?c.moveTo(...q):c.lineTo(...q)}c.stroke()}
    c.fillStyle=VENT;c.beginPath();for(let i=3;i<n-1;i+=3){const q=[(D[i][0]*2+M[i][0])/3,(D[i][1]*2+M[i][1])/3],r=Math.max(.7,w*.075*(1-i/n));c.moveTo(q[0]+r,q[1]);c.arc(q[0],q[1],r,0,TAU)}c.fill();
    if(crocs){c.beginPath();for(let i=3;i<n-1;i+=3){const o=D[i],dx=o[0]-M[i][0],dy=o[1]-M[i][1];c.moveTo(o[0]-dy*.5,o[1]+dx*.5);c.lineTo(o[0]+dx*1.5,o[1]+dy*1.5+4);c.lineTo(o[0]+dy*.5,o[1]-dx*.5);c.closePath()}c.fillStyle=P3C.DENT;c.fill();c.strokeStyle=BORD;c.lineWidth=1;c.stroke()}
    c.restore()}
  P3C.tent=tent;
  /* tours de tentacule sur une pièce : deux brins arqués devant (repère de la pièce : x,y,r,s ; demi-largeur w, épaisseur e) */
  function tours(c,x,y,r,sx,sy,w,e,n=2,a=1){c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(r);c.scale(sx,sy);c.lineCap='round';
    for(let k=0;k<n;k++){const yy=k*e*1.25,ww=w*(1+k*.12),P=[[-ww,yy-e*.2],[0,yy+e*1.9],[ww,yy-e*.2]];const arc=(o=0)=>{c.beginPath();c.moveTo(P[0][0],P[0][1]+o);c.quadraticCurveTo(P[1][0],P[1][1]+o,P[2][0],P[2][1]+o)};
      for(const s_ of[-1,1]){c.fillStyle='rgba(1,8,12,.8)';c.beginPath();c.ellipse(s_*ww,yy-e*.2,e*.55,e*.62,0,0,TAU);c.fill()}
      arc();c.strokeStyle=BORD;c.lineWidth=e+2;c.stroke();arc();c.strokeStyle=MAT;c.lineWidth=e;c.stroke();
      arc(e*.25);c.strokeStyle='rgba(1,9,14,.6)';c.lineWidth=e*.42;c.stroke();
      arc(-e*.3);c.strokeStyle=LIS;c.lineWidth=.9;c.stroke()}
    c.restore()}
  const anse=(q,d)=>{const[dx,dy]=rot(q.r||0,0,d*(q.sy||1));return[q.x+dx,q.y+dy]};
  /* 1 · forme I : la tentacule part du plateau tournant, monte et s'enroule au col de la cloche (k 0 : corps, derrière ; 1 : tours, devant) */
  P3C.epaule=(c,H,q,k)=>{return;const A=anse(q,-36),z=q.z??0,s=Math.sin(q.al||0),o=[H.TX+46*s,H.G-250+6*z];
    if(!k){tent(c,o,[o[0]+s*10,o[1]-34],[A[0]-s*34,A[1]-46],A,8.5,1,false,true);return}
    tours(c,...anse(q,-24),q.r||0,q.sx||1,q.sy||1,22,5,2)};
  /* la lanterne pendue (forme I) : prise au crochet par une tentacule issue du haut de la tour */
  P3C.lanterne=(c,H,q,k)=>{return;if(!H)return;const A=anse(q,-31);
    if(!k){tent(c,[H.TX+28,H.G-262],[H.TX+50,H.G-300],[A[0]+6,A[1]-34],A,7,1,false,true);return}
    tours(c,A[0],A[1]+2,q.r||0,1,1,6.5,3.6,2)};
  /* 1 + 3 · forme II : les liens partent du bord du dôme (assise) ; cloches et lanterne : la tentacule les tient au col */
  const BORDDOME=(med,q)=>{const dx=q.x-med.x,dy=q.y-med.y,l=Math.hypot(dx,dy)||1;return[med.x+dx/l*med.r*1.02,med.y+dy/l*med.r*.82+med.r*.05]};
  const TENU={epL:-36,epR:-36,veilleuse:-31};
  P3C.lien=(c,H,n,q,med,tent_)=>{const dev=(q.z??-1)>=0,o=dev?BORDDOME(med,q):[med.x,med.y],end=TENU[n]!=null?anse(q,TENU[n]):[q.x,q.y];
    const m=[(o[0]+end[0])/2,(o[1]+end[1])/2];tent(c,o,[lp_(o[0],m[0],.6),o[1]+(dev?28:-50)],[m[0],end[1]+(TENU[n]!=null?-26:20)],end,TENU[n]!=null?9:9.5,Math.min(1,tent_*1.25),false,true)};
  P3C.tient=(c,H,n,q,med,tent_)=>{return;if(TENU[n]==null||!q||tent_<=0)return;const A=anse(q,TENU[n]+6);if(n==='veilleuse')tours(c,A[0],A[1]-2,q.r||0,q.sx||1,q.sy||1,6.5,3.6,2,Math.min(1,tent_*1.25));else tours(c,...anse(q,-24),q.r||0,q.sx||1,q.sy||1,22,5,2,Math.min(1,tent_*1.25))};
  const lp_=(a,b,k)=>a+(b-a)*k;
  /* 2 + 5 · ombre commune : une seule tache plate sous la souche, l'ancre et les étais (aplats, pas de halo) */
  P3C.ombre=(c,H)=>{const{TX,G}=H;c.save();c.fillStyle='rgba(1,8,12,.42)';c.beginPath();c.ellipse(TX+6,G+7,300,14,0,0,TAU);c.fill();
    c.fillStyle='rgba(1,6,10,.5)';c.beginPath();c.ellipse(TX-6,G+5,232,9,0,0,TAU);c.fill();c.beginPath();c.ellipse(TX+214,G+5,74,7,0,0,TAU);c.fill();c.restore()};
  /* 2 · la ceinture : chaîne de la hampe du harpon au fût de l'ancre, nouée à la jambe et à la souche, deux étais de bordage ; une pièce cuite */
  function ceintureD(H,forme){const{pc,tr,riv,lg,chaine,TX,G,RLIT,ARM_}=H;return c=>{
    const etai=(x0,x1,y1,w)=>{const a=Math.atan2(y1-G,x1-x0),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2,d=`M${x0+nx} ${G+6+ny}L${x1+nx} ${y1+ny}L${x1-nx+3} ${y1-ny-2}L${x1-nx} ${y1-ny+4}L${x0-nx} ${G+6-ny}Z`;
      pc(c,d,lg(c,x0,G,x1,y1,[[0,'#2a1d1c'],[1,'#4a3026']]),[[`M${x0+nx} ${G+6+ny}L${x1+nx} ${y1+ny}L${x1+nx*.3} ${y1+ny*.3}L${x0+nx*.3} ${G+6+ny*.3}Z`,RLIT]],8);
      tr(c,`M${lp_(x0,x1,.35)} ${lp_(G+6,y1,.35)}L${lp_(x0,x1,.7)} ${lp_(G+6,y1,.7)}`,'rgba(8,3,6,.7)',1.6);riv(c,[[lp_(x0,x1,.86),lp_(G+6,y1,.86)]],2)};
    const noeud=(x,y,w,h,a)=>{c.save();c.translate(x,y);c.rotate(a);for(let k=0;k<3;k++){const yy=(k-1)*h*.36;pc(c,`M${-w} ${yy-2}Q0 ${yy+4} ${w} ${yy-2}L${w} ${yy+3}Q0 ${yy+9} ${-w} ${yy+3}Z`,'#4e3024',[[`M${-w} ${yy-2}Q0 ${yy+4} ${w} ${yy-2}L${w} ${yy}Q0 ${yy+6} ${-w} ${yy}Z`,'rgba(255,170,118,.35)']],4)}c.restore()};
    if(forme===1)etai(930,864,G-74,12);
    const piton=(x,y)=>{pc(c,`M${x-9} ${y-8}L${x+9} ${y-8}L${x+8} ${y+7}L${x-8} ${y+7}Z`,'#3a2420',[[`M${x-9} ${y-8}L${x+9} ${y-8}L${x+8} ${y-4}L${x-8} ${y-4}Z`,RLIT]],5);riv(c,[[x-4,y-1],[x+4,y-1]],1.8)};
    piton(686,G-26);
    chaine(c,[[500,G-58],[526,G-8],[612,G-4],[683,G-20]],14,5.4,'#6e4636','#e2a07a');
    if(forme===1){chaine(c,[[689,G-20],[752,G-4],[812,G-6],[842,G-62]],13,5.4,'#6e4636','#e2a07a');noeud(842,G-64,8,13,.05)}   // forme I : jusqu'au fût de l'ancre plantée
    else{chaine(c,[[689,G-20],[740,G-4],[790,G-8],[826,G-30]],10,5.4,'#6e4636','#e2a07a');piton(830,G-32)}   // forme II : l'ancre vole avec la ronde, la chaîne s'arrête à la jambe
    noeud(499,G-60,8,13,-.06)}}
  /* 5 · l'assise de l'ancre : le bordage fendu autour de la croisée, une motte sombre, des éclats ; une pièce cuite */
  function assiseD(H){const{pc,tr,lg,G,rnd}=H;return c=>{const r=rnd(77);
    c.fillStyle='#02060a';c.beginPath();c.ellipse(866,G+3,58,7,0,0,Math.PI*2);c.fill();
    pc(c,`M800 ${G+5}Q834 ${G-20} 872 ${G-18}Q912 ${G-22} 946 ${G+5}Z`,lg(c,0,G-22,0,G+5,[[0,'#4a3328'],[.45,'#2a1f1a'],[1,'#120e0c']]),[[`M800 ${G+5}Q834 ${G-20} 872 ${G-18}L870 ${G-13}Q836 ${G-14} 810 ${G+5}Z`,'rgba(206,112,66,.3)']],6);
    const lame=(x0,y0,x1,y1,w,col)=>{const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2;pc(c,`M${x0+nx} ${y0+ny}L${x1+nx} ${y1+ny}L${x1+nx*.2} ${y1-ny*1.6}L${x1-nx} ${y1-ny}L${x0-nx} ${y0-ny}Z`,col,[[`M${x0-nx} ${y0-ny}L${x1-nx} ${y1-ny}L${x1-nx*.4} ${y1-ny*.4}L${x0-nx*.4} ${y0-ny*.4}Z`,'rgba(150,210,196,.3)']],6)};
    lame(958,G+5,894,G-26,17,lg(c,958,G,894,G-26,[[0,'#1d2b31'],[1,'#34484f']]));
    lame(978,G+6,926,G-12,14,lg(c,978,G,926,G-12,[[0,'#18252b'],[1,'#2c3e44']]));
    lame(796,G+6,836,G-18,14,lg(c,796,G,836,G-18,[[0,'#18252b'],[1,'#2e4046']]));
    for(let i=0;i<9;i++){const x=812+r()*140,y=G-2+r()*7,s=2+r()*3.5;pc(c,`M${x-s} ${y+s*.5}L${x-s*.2} ${y-s}L${x+s} ${y+s*.3}Z`,i%3?'#1a1512':'#2b3a40',[],2)}
    tr(c,`M884 ${G-12}L900 ${G-26}M902 ${G-10}L916 ${G-19}M826 ${G-8}L816 ${G-20}`,'rgba(196,232,220,.5)',1.2)}}
  /* cuisson : une fois par fermeture (DA3 forme I, DA4 forme II) */
  P3C.bake=(H,forme)=>{const{piece,G}=H;return Object.assign({},H,{
    ceintureP:piece(ceintureD(H,forme),686,G-40,560,150),
    assiseP:forme===1?piece(assiseD(H),886,G-8,220,60):null})};
  P3C.ceinture=(c,H)=>H.mettre(c,H.ceintureP,{x:686,y:H.G-40,r:0,sx:1,sy:1});
  P3C.assise=(c,H,q)=>{if(!H||!H.assiseP)return;if(Math.abs(q.y-(H.G-104))>30||Math.abs((q.r||0)+.5)>.25)return;H.mettre(c,H.assiseP,{x:886,y:H.G-8,r:0,sx:1,sy:1})};
  /* 4 · dôme : contour sombre, un seul liseré clair côté lumière (haut gauche) ; gueule : lèvre de rouille rivetée */
  P3C.dome=(c,r)=>{c.save();c.strokeStyle=BORD;c.lineWidth=Math.max(1.5,r*.04);c.stroke(new Path2D(`M${-r*1.28} ${r*.2}C${-r*1.34} ${-r*.82} ${-r*.66} ${-r*1.16} 0 ${-r*1.18}C${r*.66} ${-r*1.16} ${r*1.34} ${-r*.82} ${r*1.28} ${r*.2}`));
    c.strokeStyle=LIS;c.lineWidth=Math.max(1,r*.022);c.stroke(new Path2D(`M${-r*1.22} ${r*.12}C${-r*1.28} ${-r*.78} ${-r*.64} ${-r*1.1} ${r*.12} ${-r*1.12}`));c.restore()};
  P3C.levre=(c,r,gy,rx,ry)=>{c.save();c.strokeStyle='#120a0c';c.lineWidth=r*.1;c.beginPath();c.ellipse(0,gy,rx*1.06,ry*1.1,0,0,TAU);c.stroke();
    c.strokeStyle='#6e3a28';c.lineWidth=r*.06;c.stroke();c.strokeStyle='rgba(255,170,118,.5)';c.lineWidth=r*.014;c.beginPath();c.ellipse(0,gy-r*.012,rx*1.06,ry*1.1,0,Math.PI*1.05,Math.PI*1.75);c.stroke();
    const R=[];for(let k=0;k<10;k++){const a=k/10*TAU+.3;R.push([Math.cos(a)*rx*1.06,gy+Math.sin(a)*ry*1.1])}
    c.fillStyle='#0c0709';c.beginPath();for(const[x,y]of R){c.moveTo(x+r*.024,y+r*.006);c.arc(x,y+r*.006,r*.024,0,TAU)}c.fill();
    c.fillStyle='#a8765c';c.beginPath();for(const[x,y]of R){c.moveTo(x+r*.012,y-r*.004);c.arc(x-r*.004,y-r*.004,r*.016,0,TAU)}c.fill();c.restore()};
})();
