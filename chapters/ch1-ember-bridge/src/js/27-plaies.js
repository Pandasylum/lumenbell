/* ===== les plaies de rage du Colosse (planche docs/planches/contres-finaux-suite.html, validée le 25 décembre) : la pièce du corps est retaillée, pas repeinte. Rien ne se referme jusqu'à sa mort, d'une phase à l'autre, scènes et statue comprises.
   0 pont, rage 1 : la mâchoire · 1 pont, dernier contre : le ventre · 2 Clocher, rage 1 : la face · 3 Clocher, rage 2 (Difficile) ou dernier contre (Normal, Facile) : l'épaule · 4, 5, 6 Clocher, dernier contre, un par coup de cloche : la plaque, le côté, le crâne.
   L'état vit dans le combat : S.bl.pl, la liste de celles de la phase (PLAIES.ouvre) ; la Fonderie et le Clocher commencent avec 0 et 1, cuites avec le corps (26-boss-body.js).
   Une plaie neuve : une fonction de plus dans L, avec un yield entre deux pièces ; elle se cuit d'avance toute seule. ===== */
const PLAIES=(()=>{const MA=[[-90,-214],[-70,-207],[-56,-205],[-58,-198],[-47,-194],[-52,-187],[-43,-181],[-48,-172],[-90,-172]],MH=[[-96,-236],[-60,-236],[-59,-203],[-63,-197],[-53,-192],[-57,-186],[-49,-181],[-54,-168],[-96,-168]],
  JO=[[-88,-236],[-75,-232],[-68,-236],[-63,-226],[-67,-220],[-57,-215],[-61,-209],[-55,-203],[-62,-196],[-88,-196]],JH=[[-92,-234],[-80,-231],[-75,-224],[-78,-218],[-69,-213],[-73,-207],[-66,-201],[-70,-194],[-92,-194]],
  PO=[[-34,-214],[-20,-207],[-8,-216],[4,-206],[18,-203],[13,-192],[24,-183],[12,-176],[14,-164],[0,-168],[-9,-158],[-17,-169],[-32,-168],[-27,-180],[-38,-189],[-28,-198]];
 const RIEN=[],BASE_=[0,1];
 const taille=(o,q,L,f)=>{const b=o.cuit(q,q.box,x=>{x.drawImage(q.e,...q.box);f(x)});b.pl=(q.pl||[]).concat(b.pl||[]);return b};
 /* la mâchoire : le menton et la défense de devant partis, l'os fendu jusqu'à la charnière, la joue ouverte au-dessus ; le poitrail enfoncé par la pierre */
 function* machoire(X,o){X.gu=1;X.mac=taille(o,X.mac,MA,x=>o.breche(x,MA,{m:[-52,-191],ce:[-60,-191],ep:4.2,s:9,hal:.3,cotes:[],fentes:[[[[-43,-181],[-36,-186],[-38,-192],[-30,-196]],2.4]],hors:MH}));
  yield;for(const k of['tet','tetB'])X[k]=taille(o,X[k],JO,x=>o.breche(x,JO,{m:[-70,-214],ce:[-74,-214],ep:4,s:17,hal:.2,cotes:[[[[-80,-222],[-70,-222],[-63,-212]],2.4]],fentes:[[[[-63,-226],[-55,-229],[-51,-238],[-43,-242]],2.2],[[[-57,-215],[-49,-219],[-41,-216],[-34,-222]],2]],hors:JH}));
  yield;X.poi=taille(o,X.poi,PO,x=>o.breche(x,PO,{m:[-8,-187],ep:6.5,s:23,hal:.2,cotes:[[[[-38,-198],[-10,-208],[20,-194]],4.4],[[[-34,-184],[-8,-194],[18,-180]],4.2],[[[-26,-170],[-6,-179],[14,-168]],3.6]],fentes:[[[[18,-203],[30,-210],[36,-204],[50,-212]],2.6],[[[-38,-189],[-50,-193],[-56,-186],[-68,-190]],2.6],[[[-9,-158],[-13,-148],[-6,-141],[-10,-132]],2.2]]}));
  for(const k of['poiC','poiR','foy'])if(X[k]&&X[k].e)X[k]=o.sans(X[k],PO)};
 /* 1. l'ultime du pont : le ventre crevé, juste au-dessus de la ceinture */
 const VE=[[-46,-158],[-33,-153],[-22,-159],[-10,-151],[4,-155],[9,-145],[1,-138],[7,-129],[-6,-126],[-15,-119],[-24,-126],[-38,-122],[-36,-133],[-48,-140],[-40,-148]];
 function* ventre(X,o){X.ven=taille(o,X.ven,VE,x=>o.breche(x,VE,{m:[-18,-139],ep:5.5,s:37,hal:.18,cotes:[[[[-46,-147],[-18,-154],[8,-144]],4],[[[-42,-132],[-18,-140],[6,-131]],3.6]],fentes:[[[[9,-145],[20,-149],[27,-143],[38,-147]],2.3],[[[-46,-158],[-54,-164],[-52,-172]],2]]}));if(X.venC&&X.venC.e)X.venC=o.sans(X.venC,VE)};
 /* 2. le Clocher, rage 1 : la tête écrasée dans les dalles ; l'autre défense cassée net, la pommette enfoncée */
 const DE=[[-40,-240],[-34,-215],[-29,-218],[-25,-212],[-20,-216],[-10,-210],[-8,-240]],JP=[[-30,-233],[-20,-238],[-11,-232],[-3,-228],[-9,-220],[-6,-212],[-16,-209],[-21,-215],[-31,-216],[-27,-224]];
 function* face(X,o){X.mac=taille(o,X.mac,DE,x=>{o.ouvreP(x,DE);x.save();x.globalCompositeOperation='source-atop';o.fente(x,[[-26,-213],[-30,-205],[-25,-198],[-29,-190]],2.2);x.restore()});yield;for(const k of['tet','tetB'])X[k]=taille(o,X[k],JP,x=>o.breche(x,JP,{m:[-18,-223],ep:4,s:41,hal:.2,cotes:[[[[-29,-226],[-17,-229],[-6,-219]],2.4]],fentes:[[[[-20,-238],[-17,-247],[-23,-254],[-18,-263]],2.4],[[[-3,-228],[4,-233],[6,-242]],1.9]]}));for(const k of['tetC','tetBC'])if(X[k]&&X[k].e)X[k]=o.sans(X[k],JP)};
 /* 3. le Clocher, rage 2 : l'épaule de devant broyée ; plus de plaque, l'os à nu, le bras ouvert */
 const EP=[[-146,-262],[-58,-262],[-61,-250],[-70,-244],[-63,-234],[-74,-226],[-66,-216],[-78,-206],[-70,-196],[-68,-150],[-150,-150]],BR=[[-34,-40],[-12,-40],[2,-26],[16,-31],[26,-18],[40,-22],[52,-9],[43,3],[55,14],[38,20],[30,31],[14,24],[0,36],[-14,26],[-34,34]],
  CL=[[-100,-246],[-72,-243],[-60,-234],[-64,-224],[-50,-220],[-56,-209],[-68,-207],[-76,-198],[-100,-202]];
 function* epaule(X,o){X.paulL=taille(o,X.paulL,EP,x=>{o.ouvreP(x,EP);o.arrache(x,EP.slice(1,9),[1,.2])});if(X.paulLC&&X.paulLC.e)X.paulLC=o.sans(X.paulLC,EP);
  yield;X.br1=[X.br1[0],taille(o,X.br1[1],BR,x=>o.breche(x,BR,{m:[10,-2],ep:6,s:61,hal:.2,cotes:[[[[-24,-18],[8,-22],[36,-10]],5],[[[-24,0],[10,-4],[46,4]],5],[[[-20,16],[8,14],[34,20]],4.4]],fentes:[[[[52,-9],[62,-12],[70,-5]],2.4]],hors:[[-40,-44],[-16,-44],[-10,-30],[4,-24],[-4,-20],[-40,-22]]}))];
  yield;X.poi=taille(o,X.poi,CL,x=>o.breche(x,CL,{m:[-74,-224],ep:5,s:67,hal:.2,cotes:[[[[-92,-232],[-76,-234],[-60,-222]],3.6],[[[-90,-216],[-74,-218],[-58,-212]],3.4]],fentes:[[[[-60,-234],[-50,-240],[-44,-234],[-34,-240]],2.4]]}))};
 /* le dos de la cage : le bras levé découvre le bout des côtes ; chacune finit à sa longueur, sur la chair sombre, au lieu du bord droit de la pièce */
 const BD=[[118,-240],[98,-226],[86,-219],[92,-210],[70,-207],[66,-200],[84,-195],[80,-187],[59,-186],[55,-178],[72,-173],[68,-164],[49,-164],[46,-156],[60,-152],[56,-144],[42,-142],[40,-124],[118,-110]];
 function* dos(X,o){for(const n of['poi','ven'])X[n]=taille(o,X[n],null,x=>{const T=(l,col)=>{x.strokeStyle=col;x.lineWidth=l;x.lineJoin='round';x.beginPath();BD.slice(1,-1).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()};x.save();x.globalCompositeOperation='source-atop';T(7,'#2b1226');T(2.6,'#8a5260');x.globalCompositeOperation='destination-out';x.beginPath();BD.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.fill();x.restore()});for(const k of['poiC','poiR','foy','venC'])if(X[k]&&X[k].e)X[k]=o.sans(X[k],BD)};
 /* 4, 5, 6 : ce que chaque coup de cloche lui ôte, la plaque d'épaule sur l'épaule nue, le côté de la poitrine ouvert jusqu'aux côtes, le haut du crâne */
 const EB=[[82,-275],[79,-258],[85,-252],[73,-246],[76,-238],[62,-234],[64,-226],[52,-221],[48,-212]],EBX=[...EB,[28,-212],[28,-275]],EBN=[[46,-266],[88,-262],[84,-244],[72,-238],[66,-226],[52,-222],[40,-232],[44,-246]],
 CO_=[[-98,-200],[-72,-204],[-51,-198],[-55,-188],[-36,-183],[-31,-170],[-40,-162],[-24,-153],[-32,-142],[-50,-135],[-98,-136]],COX_=[[-99,-199],[-73,-198],[-61,-189],[-52,-181],[-55,-171],[-44,-164],[-48,-154],[-40,-147],[-48,-134],[-99,-132]],
 CR_=[[-36,-304],[-38,-273],[-29,-263],[-34,-254],[-20,-249],[-11,-256],[-2,-249],[5,-260],[1,-272],[5,-304]],CRX_=[[-36,-304],[-32,-270],[-25,-265],[-16,-261],[-7,-264],[-2,-271],[5,-304]];
 function* plaque(X,o){X.paulRB=o.cuit(X.paulRB,X.paulRB.box,x=>{x.drawImage(X.paulRB.e,...X.paulRB.box);o.ouvreP(x,EBX);o.arrache(x,EB,[.8,.5]);x.save();x.globalCompositeOperation='source-atop';o.fente(x,[[76,-238],[86,-234],[90,-225],[100,-222]],1.9);x.restore()});
  yield;X.poi=o.cuit(X.poi,X.poi.box,x=>{x.drawImage(X.poi.e,...X.poi.box);o.breche(x,EBN,{m:[66,-242],ep:4.5,s:14,hal:.2,cotes:[[[[48,-250],[64,-254],[80,-246]],3],[[[46,-238],[60,-242],[72,-232]],2.8]],fentes:[[[[40,-232],[30,-236],[24,-229],[12,-232]],2.2]]})})}
 function* cote(X,o){for(const k of['poi','ven']){const q=X[k];X[k]=o.cuit(q,q.box,x=>{x.drawImage(q.e,...q.box);o.breche(x,CO_,{m:[-50,-168],ce:[-60,-168],ep:6,s:27,hal:.16,cotes:[[[[-78,-190],[-62,-189],[-48,-176]],4],[[[-70,-176],[-54,-176],[-41,-163]],4],[[[-64,-160],[-48,-160],[-36,-149]],3.6]],fentes:[[[[-31,-170],[-22,-174],[-14,-168],[-2,-172]],2.6],[[[-24,-153],[-16,-149],[-9,-153],[3,-148]],2.4]],hors:COX_})})}}
 function* crane(X,o){for(const k of['tet','tetB']){const q=X[k];X[k]=o.cuit(q,q.box,x=>{x.drawImage(q.e,...q.box);o.breche(x,CR_,{m:[-17,-262],ce:[-17,-264],ep:4.6,s:33,hal:.16,cotes:[[[[-32,-262],[-18,-256],[0,-262]],2.6]],fentes:[[[[-20,-249],[-14,-243],[-17,-234],[-9,-228]],2.1],[[[5,-260],[12,-256],[15,-248]],1.7]],hors:CRX_})})}}
 const L=[machoire,ventre,face,epaule,plaque,cote,crane];
 /* le morceau qui part est celui qui manque : taillé dans la pièce, avec sa tranche */
 const mor=(q,P)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.max(q.box[0],Math.min(...X)),y0=Math.max(q.box[1],Math.min(...Y)),l=Math.min(q.box[0]+q.box[2],Math.max(...X))-x0,h=Math.min(q.box[1]+q.box[3],Math.max(...Y))-y0,mk=()=>{const e=document.createElement('canvas');e.width=(l+10)*3;e.height=(h+12)*3;return e},m=mk(),y=m.getContext('2d');y.scale(3,3);y.translate(-x0,-y0);y.beginPath();P.forEach((p,i)=>i?y.lineTo(...p):y.moveTo(...p));y.clip();y.drawImage(q.e,...q.box);const e=mk(),x=e.getContext('2d');for(const[k,col]of[[5,'#2a0c1a'],[3.4,'#6a4a5e'],[1.6,'#ffb45c']]){const z=mk(),w=z.getContext('2d');w.drawImage(m,0,0);w.globalCompositeOperation='source-in';w.fillStyle=col;w.fillRect(0,0,z.width,z.height);x.drawImage(z,k*1.6,k*3)}x.drawImage(m,0,0);return{e,l:l+10,h:h+12}};
 /* 0 la défense, 1 la joue, 2 l'autre défense, 3 l'épaulière ; gardés avec les pièces du corps, rendus avec elles */
 const MO=[S=>mor(S.mac,MH),S=>mor(S.tetB,JH),S=>mor(S.mac,DE),S=>mor(S.paulL,EP)],morceau=i=>{const S=COLOSSE.outils().SP(),M=S.mor_||(S.mor_=[]);return M[i]||(M[i]=MO[i](S))};
 /* ce que pèse un morceau : son contour, lu une fois ; tenu(r) : penché de r, [ce qui dépasse sous son centre, la hauteur de son poids, son bord gauche, son bord droit] */
 const pese=q=>{if(q.C)return q;const W=Math.ceil(q.l),Z=Math.ceil(q.h),e=document.createElement('canvas');e.width=W;e.height=Z;const x=e.getContext('2d',{willReadFrequently:true});x.drawImage(q.e,0,0,W,Z);const D=x.getImageData(0,0,W,Z).data,C=[];let n=0,X=0,Y=0;
  for(let v=0;v<Z;v++){let a=-1,b=-1;for(let u=0;u<W;u++)if(D[(v*W+u)*4+3]>110){if(a<0)a=u;b=u;n++;X+=u;Y+=v}if(a>=0)C.push([a-q.l/2,v+.5-q.h/2],[b+1-q.l/2,v+.5-q.h/2])}
  e.width=e.height=0;q.C=C;q.m=n?[X/n-q.l/2,Y/n-q.h/2]:[0,0];return q};
 const tenu=(q,r)=>{const o=Math.sin(r),i=Math.cos(r);let b=0,g=0,d=0;for(const[x,y]of q.C){b=Math.max(b,x*o+y*i);const u=x*i-y*o;g=Math.min(g,u);d=Math.max(d,u)}return[b,b-q.m[0]*o-q.m[1]*i,g,d]};
 /* couché : dans le demi-tour qui vient, l'angle où son poids est le plus bas ; jamais debout sur une pointe */
 const couche_=(q,r,w)=>{const s=w<0?-1:1;let m=1e9,a=r;for(let i=-6;i<=38;i++){const v=r+s*i*Math.PI/38,h=tenu(pese(q),v)[1]+Math.abs(i)*.004;if(h<m){m=h;a=v}}return a};
 /* il vole, rebondit une fois, se couche et reste sur les dalles, avec son ombre. p : départ, v : vitesse, w : tours, S : sol */
 const PLAT=.84;   /* couché, on le voit d'un peu plus haut : il suit les dalles */
 const vole=(c,q,p,v,w,S,d,s,g=1150)=>{if(d<0)return;pese(q);const k0=q.repos||(q.repos=new Map()),cle=[p,v,w,S,s,g].join(),R0=k0.get(cle)||(()=>{const y=S-q.h*s*.3,t=(-v[1]+Math.sqrt(v[1]*v[1]+2*g*(y-p[1])))/g,but=couche_(q,w*t,w),T=tenu(q,but),o={t,but,T,y0:S-T[0]*s*PLAT,dy:q.h*s*.3-T[0]*s*PLAT};k0.set(cle,o);return o})(),
  {t:t1,but,T,y0}=R0,vb=(v[1]+g*t1)*.24,t2=2*vb/g,m=Math.min(d,t1),k=Math.max(0,Math.min(d-t1,t2)),u=k/t2,x=p[0]+v[0]*(m+.3*k),y=d<t1?p[1]+v[1]*d+.5*g*d*d:y0-R0.dy*(1-u)-(vb*k-.5*g*k*k),r=d<t1?w*d:w*t1+(but-w*t1)*u*(2-u);
  if(d>=t1){const o=.45+.55*u,L=(T[3]-T[2])*s/2,X=x+(T[3]+T[2])*s/2;for(const[a,l,h]of[[.2,1.12,5.4],[.42,.86,3.2]]){c.fillStyle='rgba(8,4,22,'+a*o+')';c.beginPath();c.ellipse(X-2,S+.5,L*l,h,0,0,7);c.fill()}}
  c.save();c.translate(x,y);c.scale(1,1-(1-PLAT)*u);c.rotate(r);c.drawImage(q.e,-q.l*s/2,-q.h*s/2,q.l*s,q.h*s);c.restore();
  if(d>t1&&d<t1+1)DEF.rouleau(c,S,x,d-t1,.38,Math.round(p[0]),0,.7)};
 /* le corps S avec les plaies de la liste l : une couche par plaie, chacune hérite de la précédente. it : cuisson à finir */
 const couche=(S,l)=>{if(!l.length)return{X:S};const M=Object.prototype.hasOwnProperty.call(S,'pl_')?S.pl_:(S.pl_={}),k=l.join();if(!M[k]){const P=couche(S,l.slice(0,-1)),X=Object.create(P.X);M[k]={X,it:(function*(){yield* cuit(P);yield* ouvre_(X,l[l.length-1])})()}}return M[k]};
 function* cuit(e){while(e.it){if(e.it.next().done)e.it=null;else yield}}
 function* ouvre_(X,i){const o=COLOSSE.outils();yield* L[i](X,o);if(!X.dos_){X.dos_=1;yield;yield* dos(X,o)}}
 const sur=(S,l)=>{const e=couche(S,l);for(const _ of cuit(e));return e.X};
 return{sur,morceau,vole,
  /* la liste des plaies ouvertes pendant la phase ; bl : S.bl */
  de:o=>o.bl&&o.bl.pl||RIEN,ouvre(S,i){const l=S.bl.pl||(S.bl.pl=[]);if(!l.includes(i))l.push(i)},a:(S,i)=>!!(S.bl.pl&&S.bl.pl.includes(i)),
  /* celles des phases d'avant, taillées dans les pièces mêmes ; X : le corps */
  *base(X){for(const i of BASE_){yield;yield* ouvre_(X,i)}},
  /* cuites d'avance, une pièce à la fois (LB.prep) : D(n) : le corps au cran n, 0 pour le corps entre les deux coups du dernier contre du pont */
  *avance(ph,D){const Z=ph===1?[[1,[0]],[2,[0]],[0,[0]],[2,[0,1]]]:ph===3?[2,3,4,5,6].map((_,i,a)=>[4,a.slice(0,i+1)]):[];for(const[n,l]of Z)yield* cuit(couche(D(n),l));for(const i of ph===1?[0,1]:ph===3?[2,3]:[]){yield;morceau(i)}},
  /* la gueule : le creux suit la mâchoire qui reste */
  gueule(c,j){if(j<.5)return;const P=(L,f)=>{c.fillStyle=f;c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill()},b=-196;P([[-66,-210],[-22,-208],[-22,b+j*.75],[-41,b+j*.86],[-45,b-4+j*.62],[-52,b-4+j*.5],[-51,b-7+j*.34],[-60,b-8+j*.2]],'#4a0f10');P([[-54,-203],[-28,-203],[-28,b+j*.7],[-40,b+j*.74],[-44,b-3+j*.46],[-51,b-4+j*.3]],'#a5301a');P([[-46,-199],[-31,-200],[-31,b+j*.66],[-39,b+j*.62],[-42,b-2+j*.34]],'#ff9d34')}}})();
