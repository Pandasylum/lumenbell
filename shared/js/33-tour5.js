/* ---------- LB.vol.tour5 : la tour V vue de près (reprise en volume du 26 déc. 2026, docs/decisions/2026-12-26-c5-tour-volume.md) ----------
   Repère de la tour : pied en 0, 430 de haut. Tout est posé sur le mur rond par p(angle, hauteur, rayon) : rangs, baies, corniches, cendre suivent le même arrondi, vu d'en bas.
   Jour à gauche, ombre propre à droite, un peu de jour renvoyé par la neige au bord. Trois pièces cuites :
   x5t la tour éteinte ; x5l ce que sa lumière ajoute (verre, ébrasements, pierre, dessous du toit, cendre), posé par addition ; x5r la lueur qui part d'elle dans la brume, sans bord net. */
{const {TAU,cl,lp,rn,poly}=LB.vol,lg=LB.da.lg,B=LB.da.brush;
/* ses matières ; le Chapitre V les reprend pour tout son décor (08-matieres.js) */
const R5={cendre:['#151217','#29252b','#454147','#6e696c','#9d9896','#cbc7c2','#f3f0ea'],suie:['#0b0a0e','#18161b','#29262c','#413d43','#625d62','#8b8687'],acier:['#0b090b','#1d191c','#363136','#595357','#8b8584','#c4bfba','#f3f0ea'],
  fer:['#0a0a0d','#1a1a1f','#302f36','#525158','#85848a','#c6c5c8'],pierre:['#0e1119','#1e242f','#323b49','#4f5a67','#79858c','#b0b7b6','#f0eee6'],bois5:['#100e10','#211d1e','#393233','#574d4b','#7f736e','#b0a49b']};
const trace_=(c,P,col,w,doux)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(...P[0]);if(doux&&P.length>2){for(let i=1;i<P.length-1;i++){const q=P[i+1],f=i===P.length-2;c.quadraticCurveTo(...P[i],f?q[0]:(P[i][0]+q[0])/2,f?q[1]:(P[i][1]+q[1])/2)}}else for(const p of P.slice(1))c.lineTo(...p);c.stroke()},ligne=(c,P,col,w)=>trace_(c,P,col,w,1),brise=(c,P,col,w)=>trace_(c,P,col,w);
const T=(r,v,a)=>LB.vol.css(LB.vol.ramp(R5[r],v),a==null?1:a);
const ombre=(c,x,y,rx,ry,a)=>{c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);for(const [u,k] of [[0,1],[.45,.72],[.75,.24],[1,0]])g.addColorStop(u,'rgba(4,5,10,'+a*k+')');c.fillStyle=g;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()};
/* tour5(piece, Q, k) : piece(nom, recette) et Q, les pièces cuites du chapitre ; k finesse. Une seule tour V : fin du Chapitre IV, intro et fin du Chapitre V */
const tour5=(piece,Q,fin)=>{const V=LB.vol,Rp=R5.pierre,H=Math.PI/2;
const OEIL=-90,LOIN=520,BT=[-75,-440,150,480],BL=[-64,-436,128,250];   /* boîtes : [x, y, l, h] */
const p=(a,y,r)=>[Math.sin(a)*r,y+Math.cos(a)*r*(y-OEIL)/LOIN];
/* jour reçu par un mur tourné vers l'angle a */
const jour=a=>{const s=Math.sin(a);return cl(.9-.74*Math.pow(cl((s+.62)/1.42),.8)-(s<-.72?(-.72-s)*.9:0)+(s>.86?(s-.86)*1.3:0))};
const lum=(b,k)=>a=>b+k*jour(a);
/* rayons */const rT=y=>40+(y+52)/58*13,rF=y=>31+(y+232)/175*6,rM=y=>y>-57?rT(y):y>-232?rF(y):38;
const CH=38,DAL=47,AV=48;   /* chambre, dalle de la galerie, avant-toit */
/* ouvertures : [x, demi-largeur, bas, haut, profondeur, arrondi] */
const BAIES=[[-24.5,8.2,-256,38,5,1],[0,9.6,-255,46,5,1],[24.5,8.2,-256,38,5,1]],FEN=[[13,-203],[-15,-187],[17,-166]],VER=[-1,12,-103,60,4.5,1],FE2=[[-20,-84],[16,-62]],SOU=[-20.5,-1];
const fenO=(x,y)=>[x,2,y,14,4,0],SOUO=[SOU[0],7.4,SOU[1],10.5,4,1],PORTE=[4,9.4,3,30,5,1];
/* contour d'une ouverture, agrandi de e, à la profondeur d dans le mur */
const forme=(o,e,d)=>{const [x,w0,y,h,,rond]=o,r=rM(y-h*.4),a0=Math.asin(x/r),w=w0+e,q=new Path2D(),P=[[-w,-e*.6]],n=10;if(rond)for(let i=0;i<=n;i++){const u=-1+2*i/n;P.push([w*u,h+e-w*1.12*(1-Math.pow(1-Math.abs(u),.62))])}else P.push([-w,h+e],[w,h+e]);P.push([w,-e*.6]);
  P.forEach(([a,b],i)=>{const z=p(a0+a/r,y-b,r-(d||0));i?q.lineTo(...z):q.moveTo(...z)});q.closePath();return q};
/* ligne posée sur le mur d'une ouverture, à la profondeur d */
const surO=(o,a,b,d)=>{const r=rM(o[2]-o[3]*.4);return p(Math.asin(o[0]/r)+a/r,o[2]-b,r-(d||0))};
const arc=(y,r,a0,a1,n)=>Array.from({length:(n||24)+1},(_,i)=>p(lp(a0==null?-H:a0,a1==null?H:a1,i/(n||24)),y,r));
const trace=(c,P)=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))};
/* le modelé : posé d'un bloc sur un morceau rond, il couvre les écarts d'une pierre à l'autre */
const modele=(c,S,r,k)=>{c.save();c.clip(S);const g=lg(c,-r,0,r,0,[[0,'rgba(6,10,26,'+.42*k+')'],[.1,'rgba(6,10,26,'+.1*k+')'],[.24,'rgba(6,10,26,0)'],[.46,'rgba(6,10,26,'+.26*k+')'],[.72,'rgba(6,10,26,'+.68*k+')'],[.9,'rgba(6,10,26,'+.8*k+')'],[1,'rgba(20,30,56,'+.46*k+')']]);c.fillStyle=g;c.fillRect(-90,-450,180,480);
  c.globalCompositeOperation='soft-light';c.fillStyle=lg(c,-r,0,r,0,[[.04,'rgba(236,240,244,0)'],[.22,'rgba(236,240,244,'+.62*k+')'],[.44,'rgba(236,240,244,0)']]);c.fillRect(-90,-450,180,480);c.restore()};
/* ombre portée d'un débord sur le mur qui est dessous ; elle descend plus bas à droite, le jour vient de gauche */
const portee=(c,S,y,r,h,a)=>{c.save();c.clip(S);for(let i=0;i<14;i++){const u=i/14,P=arc(y,r);const Q=arc(y+h*(1-u),r).map((q,j)=>[q[0]+1.5,q[1]+h*(1-u)*.45*j/24]);c.fillStyle='rgba(4,7,18,'+a/8+')';trace(c,P.concat(Q.reverse()));c.fill()}c.restore()};
/* bourrelet de cendre posé sur un rebord rond : dessus clair, ventre à l'ombre, le bord goutte un peu */
const cendre=(c,y,r,h,s,sec)=>{const n=40,A=-H,Z=H,f=rn(s)()*9,ep=u=>h*(.62+.24*Math.sin(u*11+f)+.2*Math.sin(u*23+f*2))*Math.pow(Math.sin(Math.PI*(.06+.88*u)),.35);
  const haut=k=>Array.from({length:n+1},(_,i)=>{const u=i/n,z=p(lp(A,Z,u),y,r+.8);return[z[0],z[1]-ep(u)*k]}),bas=k=>Array.from({length:n+1},(_,i)=>{const u=i/n,z=p(lp(A,Z,u),y,r+1.4);return[z[0],z[1]+k*(1+1.5*Math.pow(Math.max(0,Math.sin(u*31+f)),3))]});
  if(sec)return haut(1);const plein=(U,D,v0,v1)=>{c.fillStyle=lg(c,-r,0,r,0,[[0,T('cendre',v0-.06)],[.22,T('cendre',v0)],[.55,T('cendre',lp(v0,v1,.5))],[.85,T('cendre',v1)],[1,T('cendre',v1+.05)]]);trace(c,U.concat(D.slice().reverse()));c.fill()};
  plein(haut(1),bas(1.1),.5,.2);plein(haut(1),haut(.34),.94,.46);plein(haut(1),haut(.72),1,.58)};
/* encadrement, ébrasement, fond : on voit l'épaisseur du mur du côté d'où l'œil ne regarde pas, et le dessous de l'arc */
const ouvre=(c,o,fond)=>{const d=o[4],a=Math.asin(o[0]/rM(o[2]-o[3]*.4)),v=jour(a),fin=o[1]<4;c.save();c.translate(fin?.5:.9,fin?.5:1.2);c.fillStyle='rgba(4,7,18,.5)';c.fill(forme(o,fin?2.1:3.6));c.restore();
  c.fillStyle=T('pierre',.26+.5*v);c.fill(forme(o,fin?1.8:3.2));c.strokeStyle=T('pierre',.42+.56*v,.8);c.lineWidth=.7;c.stroke(forme(o,fin?1.8:3.2));
  /* claveaux et pierres d'angle */if(!fin){c.strokeStyle='rgba(6,10,24,.5)';c.lineWidth=.5;const [,w,,h]=o;for(let i=1;i<6;i++){const b=h*(i/6)*.66;for(const s of [-1,1]){c.beginPath();c.moveTo(...surO(o,s*w,b));c.lineTo(...surO(o,s*(w+3.2),b));c.stroke()}}for(let i=0;i<7;i++){const u=-.86+i*.286,b=h-w*1.12*(1-Math.pow(1-Math.abs(u),.62));c.beginPath();c.moveTo(...surO(o,w*u,b));c.lineTo(...surO(o,(w+3.2)*u,b+3));c.stroke()}}
  const S=forme(o,0);c.fillStyle=T('pierre',.08+.3*cl(1-v));c.fill(S);c.save();c.clip(S);c.fillStyle=lg(c,0,o[2]-o[3]-14,0,o[2]-4,[[0,'rgba(3,5,14,.75)'],[.5,'rgba(3,5,14,.1)']]);c.fillRect(-60,o[2]-o[3]-30,120,o[3]+40);const F=forme(o,-.5,d);c.save();c.clip(F);fond(c);c.restore();c.strokeStyle='rgba(3,5,14,.8)';c.lineWidth=.7;c.stroke(F);c.restore();
  /* appui */if(!fin&&fond.appui){const w=o[1]+4.4,A=surO(o,-w,0),Z=surO(o,w,0),M=surO(o,0,0);for(const [e,b,k] of [[2.6,0,.1],[1.9,-1.9,.5]]){c.strokeStyle=T('pierre',k+.4*v);c.lineWidth=e;c.beginPath();c.moveTo(A[0],A[1]+1.6+b*.4);c.quadraticCurveTo(M[0],2*M[1]-(A[1]+Z[1])/2+1.6+b*.4,Z[0],Z[1]+1.6+b*.4);c.stroke()}}};
/* verre à croisillons : e éteint, sinon allumé */
const verre=(c,o,k)=>{const [x,w,y,h,d]=o,[X,Y]=surO(o,0,0,d);if(k){const g=c.createRadialGradient(X,Y-h*.42,1,X,Y-h*.42,h*.72);g.addColorStop(0,'rgba(255,255,252,1)');g.addColorStop(.45,'rgba(238,242,246,.92)');g.addColorStop(1,'rgba(176,188,202,.72)');c.fillStyle=g}else c.fillStyle=lg(c,X-w,Y-h,X+w,Y,[[0,T('acier',.42)],[.35,T('acier',.2)],[.6,T('acier',.12)],[1,T('acier',.24)]]);c.fill(forme(o,0,d));
  const n=Math.round(h/9);c.strokeStyle=k?'rgba(26,30,42,.72)':T('fer',.06);c.lineWidth=.9;c.beginPath();c.moveTo(...surO(o,0,0,d));c.lineTo(...surO(o,0,h,d));c.stroke();c.lineWidth=.55;for(let j=1;j<n;j++){c.beginPath();c.moveTo(...surO(o,-w,j*h/n,d));c.lineTo(...surO(o,0,j*h/n,d));c.lineTo(...surO(o,w,j*h/n,d));c.stroke()}for(const s of [-.5,.5]){c.beginPath();c.moveTo(...surO(o,s*w,0,d));c.lineTo(...surO(o,s*w,h,d));c.stroke()}};
/* solide de pierres, puis son modelé */
const fut=(c,r0,y0,y1,o)=>{const v=V.revol(c,{eye:OEIL,D:LOIN,side:-1,R:o.R||Rp,prof:r0,y0,y1,hh:o.hh,sw:o.sw,seed:o.s,bruit:o.bruit==null?.1:o.bruit,j:o.j,ecaille:o.ec,lum:o.lum||lum(.2,.5)});modele(c,v.S,Math.max(r0(y0),r0(y1)),o.k==null?.8:o.k);return v};
/* anneau de pierre qui dépasse : dessous à l'ombre, chant, arête claire */
const anneau=(c,y,r0,r1,h,s)=>{const D=arc(y,r0).concat(arc(y,r1).reverse());c.fillStyle='#070b18';trace(c,D);c.fill();const v=fut(c,()=>r1,y,y-h,{hh:h,sw:11,s,lum:lum(.26,.56)});for(let i=0;i<24;i++){const a=-H+Math.PI*i/24,b=a+Math.PI/24;c.strokeStyle=T('pierre',.3+.7*jour((a+b)/2),.9);c.lineWidth=1;c.beginPath();c.moveTo(...p(a,y-h,r1));c.lineTo(...p(b,y-h,r1));c.stroke()}return v};
const toitR=y=>{const u=cl((-329-y)/97);return Math.max(.8,(AV-1)*Math.pow(1-u,1.12)*(1-.13*Math.sin(Math.PI*u))+1.2*(1-u))};
const TROU=[[.3,-352],[.42,-364],[.36,-374],[.62,-380],[.78,-369],[.95,-363],[.88,-353],[.62,-348]];
const trou=d=>TROU.map(([a,y])=>p(a,y,toitR(y)-(d||0)));
function eteinte(c){const r=rn(77);
  /* talus, cordon, fût */fut(c,rT,6,-52,{hh:9.5,sw:16,s:31});anneau(c,-51,40,43,5,33);const f=fut(c,rF,-56,-232,{hh:8.4,sw:13,s:41});
  /* pierres en saillie et joints creusés : le mur a été repris mille fois */for(let i=0;i<20;i++){const a=-1.2+2.3*r(),y=-66-158*r(),w=(6+6*r())/rF(y),h=5+2*r(),k=rF(y)+.6,P=[p(a,y,k),p(a+w,y,k),p(a+w,y-h,k),p(a,y-h,k)],v=.17+.4*jour(a+w/2);poly(c,P.map(q=>[q[0]+.7,q[1]+.9]),'rgba(4,7,18,.42)');poly(c,P,T('pierre',v));ligne(c,[P[3],P[2]],T('pierre',v+.16),.6);ligne(c,[P[0],P[3]],T('pierre',v+.1),.4)}
  portee(c,f.S,-231,31,22,.75);
  /* contreforts : une face au jour, une face à l'ombre, un glacis */for(const [x,s] of [[-39,1],[37,-1]]){const v=s>0?.6:.12;ombre(c,x+5,5,(12)*1.25,(3)*1.5,0.63);poly(c,[[x-7,5],[x-1,6],[x,-86],[x-4,-90]],T('pierre',v+.2));poly(c,[[x-1,6],[x+8,4],[x+5,-84],[x,-86]],T('pierre',v*.42));poly(c,[[x-4,-90],[x,-86],[x+5,-84],[x+2,-104]],T('pierre',v+.06));for(let j=1;j<10;j++){ligne(c,[[x-7+j*.3,5-j*9.4],[x-1,6-j*9.2],[x+8-j*.3,4-j*8.9]],'rgba(5,8,20,.6)',.6);ligne(c,[[x-7+j*.3,5.8-j*9.4],[x-1,6.8-j*9.2]],T('pierre',v+.34,.5),.5)}
    poly(c,[[x-6,-88],[x-3,-96],[x+1,-106],[x+4,-98],[x+7,-84],[x+1,-85],[x-2,-88]],T('cendre',s>0?.66:.28));poly(c,[[x-6,-88],[x-3,-96],[x+1,-106],[x+1.500,-96],[x,-88]],T('cendre',s>0?.96:.44))}
  /* ouvertures du fût */const noir=q=>{q.fillStyle='#04060d';q.fillRect(-80,-440,160,460)};noir.appui=0;for(const [x,y] of [...FEN,...FE2]){ouvre(c,fenO(x,y),noir);const [X,Y]=surO(fenO(x,y),0,0);poly(c,[[X-4.200,Y+1.2],[X-3.4,Y-.8],[X-1,Y-1.9],[X+2.6,Y-1.3],[X+4,Y+1]],T('cendre',.36+.56*jour(Math.asin(x/rF(y)))))}
  const vv=q=>verre(q,VER,0);vv.appui=1;ouvre(c,VER,vv);const pt=q=>{noir(q);q.fillStyle=T('bois5',.2);q.fill(forme(PORTE,-.8,5));for(const a of [-6,-3,0,3,6])ligne(q,[surO(PORTE,a,0,5),surO(PORTE,a,27,5)],T('bois5',.03),.8);for(const b of [7,18])ligne(q,[surO(PORTE,-8.6,b,5),surO(PORTE,8.6,b,5)],T('fer',.42),1.7)};pt.appui=0;ouvre(c,PORTE,pt);ouvre(c,SOUO,noir);
  /* galerie : corbeaux, chacun deux faces, le creux entre eux dans le noir */const enc=fut(c,y=>31+(-228-y)*.72,-227,-243,{hh:5.4,sw:9,s:43,lum:lum(.1,.24)});
  for(let i=0;i<11;i++){const a=-1.42+i*.284,w=.075,v=jour(a),A=(da,y,q)=>p(a+da,y,q);c.fillStyle='rgba(3,5,14,.6)';poly(c,[A(-w+.05,-224,33),A(w+.1,-224,33),A(w+.09,-243,46),A(-w,-243,46)],'rgba(3,5,14,.55)');const cote=a>0?-1:1;poly(c,[A(cote*w,-223,32),A(cote*w,-229,33),A(cote*w,-243,33),A(cote*w,-243,46),A(cote*w,-236,45),A(cote*w,-229,38)],T('pierre',a>0?.1+.5*v:.1+.16*v));
    poly(c,[A(-w,-223,32),A(w,-223,32),A(w,-229,38),A(-w,-229,38)],T('pierre',.1+.3*v));poly(c,[A(-w,-229,38),A(w,-229,38),A(w,-236,45),A(-w,-236,45)],T('pierre',.18+.44*v));poly(c,[A(-w,-236,45),A(w,-236,45),A(w,-243,46),A(-w,-243,46)],T('pierre',.3+.6*v))}
  /* chambre : le mur, derrière la dalle */const m=fut(c,()=>CH,-246,-323,{hh:7.6,sw:11,s:51,lum:lum(.2,.54)});portee(c,m.S,-322,CH,26,.85);
  /* bandeau à la naissance des arcs, puis colonnettes entre les baies */for(const [y,h] of [[-283,2.6]]){for(let i=0;i<30;i++){const a=-H+Math.PI*i/30,b=a+Math.PI/30,v=jour((a+b)/2);poly(c,[p(a,y,CH+1.6),p(b,y,CH+1.6),p(b,y-h,CH+1.6),p(a,y-h,CH+1.6)],T('pierre',.2+.62*v));ligne(c,[p(a,y-h,CH+1.6),p(b,y-h,CH+1.6)],T('pierre',.36+.64*v),.6);ligne(c,[p(a,y+1,CH),p(b,y+1,CH)],'rgba(4,7,18,.5)',1.4)}}
  const va=q=>{for(const o of BAIES)verre(q,o,0)};va.appui=1;for(const o of [BAIES[0],BAIES[2],BAIES[1]])ouvre(c,o,va);
  for(const a of [-1.2,-.355,.355,1.2]){const v=jour(a),q=2.5*Math.max(.55,Math.cos(a)),b=p(a,-253,CH+2.6),h=p(a,-303,CH+2.6),g=lg(c,b[0]-q,0,b[0]+q,0,[[0,T('pierre',.2+.5*v)],[.28,T('pierre',.36+.62*v)],[.62,T('pierre',.16+.4*v)],[1,T('pierre',.05+.12*v)]]);c.fillStyle='rgba(4,7,18,.45)';c.fillRect(b[0]+q*.6,h[1],q*1.1,b[1]-h[1]);c.fillStyle=g;c.fillRect(b[0]-q,h[1],2*q,b[1]-h[1]);for(const [Y,k,e] of [[b[1],1.5,4],[h[1]+3,1.4,3.4],[lp(h[1],b[1],.45),1.2,2]]){c.fillRect(b[0]-q*k,Y-e,2*q*k,e);ligne(c,[[b[0]-q*k,Y-e],[b[0]+q*k,Y-e]],T('pierre',.4+.6*v),.6);ligne(c,[[b[0]-q*k,Y+.3],[b[0]+q*k,Y+.3]],'rgba(4,7,18,.6)',.7)}}
  /* dalle et sa cendre */anneau(c,-243,40,DAL,8,45);cendre(c,-251,DAL,7.5,61);
  /* avant-toit : le dessous d'abord, chevrons, puis le chant */trace(c,arc(-323,CH).concat(arc(-325,AV).reverse()));c.fillStyle='#060a16';c.fill();for(let i=0;i<19;i++){const a=-1.5+i/6,v=jour(a);ligne(c,[p(a,-322,CH-.5),p(a,-325,AV-1)],T('bois5',.16+.44*v),2.2);ligne(c,[p(a-.02,-322,CH-.5),p(a-.02,-325,AV-1)],T('bois5',.3+.6*v,.8),.6)}
  /* toit */const tt=V.revol(c,{eye:OEIL,D:LOIN,side:-1,R:R5.suie.concat(['#aeb2b6']),prof:toitR,y0:-329,y1:-425,hh:5.6,sw:6.6,j:.45,bruit:.12,ecaille:1,seed:57,lum:lum(.2,.44)});
  /* arêtes des rangs : chaque ardoise couvre la suivante */c.save();c.clip(tt.S);for(let y=-334;y>-420;y-=5.5){const P=arc(y,toitR(y)+.3);trace(c,P);c.strokeStyle='rgba(5,7,16,.4)';c.lineWidth=1;c.stroke()}
  /* cône : l'ombre va du bord jusqu'à la pointe */for(let i=0;i<30;i++){const a=-H+Math.PI*i/30,b=a+Math.PI/30+.02,s=(i+.5)/30,k=.86*cl((s-.36)/.4)*(1-.35*cl((s-.88)/.12))+.3*cl((.08-s)/.08),L=[],R=[];for(let j=0;j<=6;j++){const y=lp(-329,-425,j/6);L.push(p(a,y,toitR(y)));R.unshift(p(b,y,toitR(y)))}poly(c,L.concat(R),'rgba(5,8,20,'+.72*k+')')}c.restore();
  /* brèche : le bord des ardoises a une épaisseur, la charpente est derrière */{const P=trou(),I=trou(3.2);poly(c,P,T('suie',.4));c.save();trace(c,P);c.closePath();c.clip();poly(c,I.map(q=>[q[0]-1.2,q[1]+1.8]),'#04060d');for(const [a,b] of [[[.34,-346],[.52,-386]],[[.56,-344],[.66,-388]],[[.82,-344],[.78,-384]]])for(const [w,v,dx] of [[2.4,.1,.5],[1.5,.4,0]])ligne(c,[p(a[0],a[1],toitR(a[1])-6),p(b[0],b[1],toitR(b[1])-5)].map(q=>[q[0]+dx,q[1]]),T('bois5',v),w);for(const y of [-358,-369])ligne(c,[p(.2,y,toitR(y)-6),p(1.1,y,toitR(y)-6)],T('bois5',.24),1.4);c.restore();c.strokeStyle='rgba(4,6,14,.8)';c.lineWidth=.6;trace(c,P.concat([P[0]]));c.stroke();brise(c,[P[7],P[0],P[1],P[2]],T('suie',.8),.8)}
  anneau(c,-325,AV-2,AV,4,53);
  /* la cendre au vent : une couche épaisse à gauche, son bord tombe en ombre sur l'ardoise */{const bord=u=>-.12-.34*u+.2*Math.sin(u*9)+.12*Math.sin(u*21+1),C=(d,e)=>{const P=[];for(let j=0;j<=20;j++){const y=lp(-329,-424,j/20);P.push(p(-H,y,toitR(y)+e))}for(let j=20;j>=0;j--){const u=j/20,y=lp(-329,-424,u);P.push(p(Math.max(-1.45,bord(u)+d),y,toitR(y)+e*.6))}for(let j=1;j<14;j++)P.push(p(lp(bord(0)+d,-H,j/14),-329,toitR(-329)+e));return P};
    poly(c,C(.1,0).map(q=>[q[0]+.8,q[1]+1.6]),'rgba(4,6,16,.55)');poly(c,C(0,1.6),T('cendre',.42));poly(c,C(-.09,2.2),lg(c,-AV,0,-4,0,[[0,T('cendre',.72)],[.3,T('cendre',.94)],[.7,T('cendre',.84)],[1,T('cendre',.62)]]));poly(c,C(-.42,2.4),T('cendre',1,.4));
    c.save();trace(c,C(-.06,2));c.clip();B(c,null,[-50,-425,60,100],40,T('cendre',.5,.16),7,1.15,20,2.4);B(c,null,[-50,-425,60,100],26,T('cendre',1,.3),9,1.15,14,1.6);c.restore();
    /* restes accrochés aux rangs de droite */for(let i=0;i<22;i++){const y=-335-5.5*Math.floor(13*r()),a=lp(0,1.35,r()),w=(3+6*r())/toitR(y);if(a+w>.24&&a<1&&y<-344&&y>-384)continue;const A=arc(y,toitR(y)+.5,a,Math.min(1.5,a+w),6),D=A.map((q,j)=>[q[0],q[1]-1.8*Math.sin(Math.PI*(j+.4)/7)]);trace(c,A.concat(D.reverse()));c.fillStyle=T('cendre',.3+.5*jour(a));c.fill()}}
  cendre(c,-329,AV,6.5,63);
  /* épi : boule et pointe */{ligne(c,[[0,-422],[0,-439]],T('fer',.16),2);ligne(c,[[-.5,-422],[-.5,-438]],T('fer',.7),.7);const g=c.createRadialGradient(-1,-428,.3,0,-427,3);g.addColorStop(0,T('fer',.9));g.addColorStop(1,T('fer',.12));c.fillStyle=g;c.beginPath();c.arc(0,-427,2.7,0,TAU);c.fill();c.fillStyle=T('cendre',.95);c.beginPath();c.ellipse(-.3,-429.3,2.2,1.100,0,Math.PI,TAU);c.fill()}
}
/* sa lumière : le dessin de la tour, éclairé là où elle touche ; à poser par addition */
function lumiere(c){const [bx,by,bw,bh]=BL,s=Q.x5t,k=s.width/BT[2],centre=o=>surO(o,0,o[3]*.45);
  c.drawImage(s,(bx-BT[0])*k,Math.max(0,(by-BT[1])*k),bw*k,bh*k,bx,by,bw,bh);
  /* où elle touche */const m=LB.cacheLayer(bw,bh,q=>{q.translate(-bx,-by);const tache=(x,y,rx,ry,a)=>{q.save();q.translate(x,y);q.scale(1,ry/rx);const g=q.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(.4,'rgba(0,0,0,'+.5*a+')');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(-rx,-rx,2*rx,2*rx);q.restore()};
    for(const o of BAIES){const [x,y]=centre(o);tache(x,y,21,34,.8);const b=surO(o,0,0);tache(b[0],b[1]+2,20,9,.95)}tache(0,-345,46,15,.85);tache(24,-365,13,13,.4);
    /* la galerie et le fût ne la reçoivent que par le bord */tache(0,-262,54,9,.7)},{k:1});c.globalCompositeOperation='destination-in';c.drawImage(m,bx,by,bw,bh);LB.mem.zero(m);
  c.globalCompositeOperation='source-atop';c.fillStyle='rgba(214,222,232,.2)';c.fillRect(bx,by,bw,bh);c.globalCompositeOperation='source-over';
  c.save();trace(c,cendre(c,-251,DAL,7.5,61,1).concat([[80,-330],[-80,-330]]));c.closePath();c.clip();for(const o of BAIES){const S=forme(o,0),g=lg(c,0,centre(o)[1]-24,0,centre(o)[1]+22,[[0,'rgb(74,84,104)'],[.5,'rgb(128,140,158)'],[1,'rgb(176,186,198)']]);c.fillStyle=g;c.fill(S);c.save();c.clip(S);c.fillStyle='#10141f';c.fill(forme(o,-.3,o[4]));verre(c,o,1);c.restore();c.strokeStyle='rgba(240,244,248,.7)';c.lineWidth=.7;c.stroke(S)}c.restore()}
/* la lueur dans la brume : une clarté qui s'étire dans quelques directions, somme de cloches larges ; aucun rayon n'a de bord */
const RAI=[[-2.86,.2,.8],[-2.2,.26,.55],[-1.57,.3,.4],[-.92,.24,.6],[-.24,.2,.85],[.5,.3,.45],[1.35,.4,.25],[2.6,.3,.5]];
function lueur(c){const n=240,R=250;for(let i=0;i<n;i++){const a=i*TAU/n;let v=.2;for(const [b,w,k] of RAI){let d=Math.abs(a-(b+TAU)%TAU);d=Math.min(d,TAU-d);v+=k*Math.exp(-d*d/(2*w*w))}const g=c.createRadialGradient(0,0,8,0,0,R);for(let j=0;j<=6;j++){const u=j/6;g.addColorStop(u,'rgba(226,232,238,'+(.62*v*Math.pow(1-u,1.9)).toFixed(4)+')')}c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,R,a-TAU/n*.5,a+TAU/n*.5);c.fill()}}
piece('x5t',()=>LB.cacheLayer(BT[2],BT[3],c=>{c.translate(-BT[0],-BT[1]);eteinte(c)},{jet:true,k:fin}));
piece('x5l',()=>LB.cacheLayer(BL[2],BL[3],c=>{c.translate(-BL[0],-BL[1]);lumiere(c)},{jet:true,k:fin}));
piece('x5r',()=>LB.cacheLayer(500,500,c=>{c.translate(250,250);lueur(c)},{jet:true,k:.6}));
return{FEN,FE2,SOU,VER,forme,fenO,SOUO,surO,
  /* la tour éteinte, jusqu'à la hauteur bas */pose(c,bas){const e=Q.x5t,h=Math.min(BT[3],(bas==null?99:bas)-BT[1]);c.drawImage(e,0,0,e.width,e.height*h/BT[3],BT[0],BT[1],BT[2],h)},
  /* derrière elle, dans la brume : k clarté, e éclat */derriere(c,k,e,t){if(k+e<=.01)return;const g=c.createRadialGradient(0,-290,6,0,-290,190);g.addColorStop(0,'rgba(222,228,234,'+.6*Math.min(1,k+e)+')');g.addColorStop(.35,'rgba(206,214,224,'+.2*Math.min(1,k+e)+')');g.addColorStop(1,'rgba(200,208,218,0)');c.fillStyle=g;c.fillRect(-190,-480,380,380);
    if(e>.01){c.save();c.translate(0,-290);for(const [r,s,a] of [[.03*Math.sin(t*.7),1.25,.95],[.5-.04*Math.sin(t*.5),1.6,.5]]){c.save();c.rotate(r);c.scale(s,s);c.globalAlpha*=Math.min(1,a*e);c.drawImage(Q.x5r,-250,-250,500,500);c.restore()}c.restore()}},
  /* sur elle : k clarté des baies, e éclat en plus */devant(c,k,e){if(k<=.01)return;c.save();c.globalCompositeOperation='lighter';const A=c.globalAlpha;c.globalAlpha=A*Math.min(1,k);c.drawImage(Q.x5l,...BL);if(e>.01){c.globalAlpha=A*.22*Math.min(1,e);c.drawImage(Q.x5l,...BL)}c.globalAlpha=A;
    for(const o of BAIES){const [x,y]=surO(o,0,o[3]*.45),R=30+44*e,g=c.createRadialGradient(x,y,2,x,y,R);g.addColorStop(0,'rgba(226,232,238,'+(.16*k+.12*e)+')');g.addColorStop(.4,'rgba(214,221,230,'+(.05*k+.05*e)+')');g.addColorStop(1,'rgba(206,214,224,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)}c.restore()}}};
Object.assign(LB.vol,{R5,tour5,ombre5:ombre})}
