/* ---------- CI : ce que les films partagent (planche docs/planches/c4-cines-da.html) ----------
   Pièces : piece(nom, recette, plans) ; Q.nom cuit la pièce à son premier usage. plan(p) garde les pièces du plan p, rend les autres et cuit celles qui manquent :
   un film n'a jamais en mémoire que le plan montré (LB.mem, ensemble « cine »). prepare(p) en cuit une seule et rend vrai tant qu'il en reste.
   E : les pièces des films sont composées une fois pour toutes sur 1300 unités (960 et deux ailes de 170), quel que soit l'écran ; celles de la terrasse gardent la largeur de l'écran (K4.E).
   Finesse : kM(m, z), jamais plus que l'image du film ne montre (LB.CINE_T.kCoarse sur téléphone), z étant l'agrandissement du plan. */
const CI=(()=>{
const {R,T,V,TAU,cl,ez,lp,rn,lg,poly,lisse,ligne,brise,forme,rangs,neige,glacons,cristal,voile}=K4,E=170,B4=K4.B,D=LB.da,FX=LB.fx;
const papier=['#13294c','#2f5076','#6189a5','#a5c4cd','#dfe8de','#fdf9e8'];
Object.assign(R,{papier,encre:['#03060f','#0c1830','#1d3a63','#4b7196'],cuir3:['#150f1e','#3a2430','#6a4242','#a9786a','#e3c4a8'],verre:['#0d2c58','#1c5488','#3a86b4','#78bcd4','#bfe8ea','#f8fff4'],main:['#132338','#33586f','#6a92a4','#a6c8d0','#e4f2ea'],
  cendre:['#101118','#25262f','#454550','#6f6e78','#a3a2a8','#d5d6d8','#f2f3f1'],suie:['#0b0a0d','#1a171b','#322b2e','#544a4a','#82746e','#b5a89e'],loin5:['#34353f','#50505a','#74727a','#9b979a','#c0bab6','#e6e0d6']});
const kM=(m,z)=>Math.min(m,(LB.coarse?LB.CINE_T.kCoarse:LB.dpr)*(z||1.1)),sg=(t,a,b)=>ez((t-a)/(b-a));
/* cadre : z, x, y sont des pistes (CT4) ; jamais au-delà du dessin (les ailes de l'écran comprises) ; mouvements réduits : le plan entier, immobile */
const cadre=(c,{z:Z,x:X,y:Y},t)=>{let z=Z(t),x=X(t),y=Y(t);const w=480/z,h=270/z;z=LB.motion.reduced()?1:z;D.cam(c,z,z<=1?480:Math.max(w,Math.min(960-w,x)),z<=1?270:Math.max(h,Math.min(540-h,y)))};
/* rafale : la neige du sol file au ras du cadre ; a : force, v : couleur */
const rafale=(c,t,a,y0,h,g)=>{if(a<=.02)return;const r=rn(g||91);for(let j=0;j<2;j++){c.fillStyle=j?'rgba(250,255,250,'+.75*a+')':'rgba(176,212,228,'+.6*a+')';c.beginPath();for(let i=0;i<26;i++){const v=330+r()*420,x=((r()*1500+t*v)%1500)-270,y=y0+r()*h+Math.sin(t*2+i)*5,l=26+r()*70,w=.8+r()*1.8;c.moveTo(x,y);c.quadraticCurveTo(x-l*.4,y-w*2,x-l,y+3);c.quadraticCurveTo(x-l*.4,y+w,x,y)}c.fill()}};
/* bosse : de 0 à 0 depuis a, en d secondes, 1 au milieu */
const bosse4=(t,a,d)=>Math.sin(Math.PI*avancee(t,a,d));
const REC={},Q={};let C={};
const rend=k=>{[].concat(C[k]).forEach(LB.mem.zero);delete C[k]};
LB.mem.set('cine',{uses:['intro','outro'],free(){Object.keys(C).forEach(rend)}});
const piece=(nom,f,plans)=>{REC[nom]={f,plans};Object.defineProperty(Q,nom,{get(){LB.mem.use('cine');return C[nom]||(C[nom]=f())}})};
const prepare=p=>{for(const k in REC)if(!C[k]&&REC[k].plans.includes(p)){void Q[k];return true}return false};
/* la salle des archives et le Scribe viennent de la phase III (P3.SALLE) : gardés le temps des plans qui les montrent */
const plan=p=>{for(const k in C)if(!REC[k].plans.includes(p))rend(k);while(prepare(p));if(p==='i2'||p==='o1')while(P3.SALLE.prepare(p==='o1'));else P3.SALLE.vide()};
/* ---------- la tour IV : la tour des archives prise dans le givre. Pied en 0, 352 de haut ; g : la version toute givrée de l'outro 3 ; z : agrandissement des gros plans ---------- */
function tourIV(g,z){return LB.cacheLayer(200,420,c=>{c.translate(100,392);const base={eye:-60,D:460,side:1,R:R.pierre};let v;
  const lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(Math.sin(a)-.08)/.92),1.25);
  for(const [x,a,l,w,q] of [[-42,-.3,62,9,-.12],[-31,-.14,96,9,-.08],[40,.16,74,9,.02],[50,.42,44,7,.05]])cristal(c,x,8,a,l,w,q);
  V.revol(c,{...base,prof:y=>27+(y+152)/152*6,y0:6,y1:-150,hh:10,sw:14,seed:31,lum:lum(.6,.16)});
  /* coulées de glace, meurtrières */
  for(const [x,l,w] of [[-21,84,5],[-6,52,4],[9,112,6],[21,66,4]]){poly(c,[[x-w,-150],[x+w,-150],[x+w*.5,-150+l*.6],[x,-150+l],[x-w*.6,-150+l*.55]],T('glace',x<0?.3:.56));poly(c,[[x,-150],[x+w,-150],[x+w*.5,-150+l*.6],[x,-150+l]],T('glace',x<0?.5:.86))}
  for(const y of [-58,-104]){c.fillStyle=T('pierre',.02);c.fillRect(-3,y-15,6,15);c.fillStyle=T('pierre',.8);c.fillRect(3,y-15,1.2,15);neige(c,-5,5,y,3,y,1)}
  /* porte : ogive à voussure, battants pris */
  for(const [e,q] of [[5,.5],[2.4,.1],[0,.02]]){const p=new Path2D(`M${-11-e} 4V-30Q${-11-e} ${-43-e*.6} 0 ${-48-e*1.3}Q${11+e} ${-43-e*.6} ${11+e} -30V4Z`);c.fillStyle=T('pierre',q);c.fill(p)}c.fillStyle=T('pierre',.86);c.fillRect(15,-30,1.2,32);c.fillStyle=T('bois',.3);c.fillRect(-10,-30,9.4,34);c.fillRect(.6,-30,9.4,34);for(const y of [-24,-8]){c.fillStyle=T('fer',.5);c.fillRect(-10,y,20,1.6)}glacons(c,-10,10,-40,14,9,3.4);neige(c,-15,15,3,6,11,1);
  /* corniche et terrasse en anneau */
  v=V.revol(c,{...base,prof:y=>27+(-150-y)*.55,y0:-148,y1:-160,hh:6,sw:10,seed:41,lum:lum(.62,.22)});V.arete(c,v,-160,R.pierre,1,1.1,1.3);
  V.revol(c,{...base,prof:()=>31,y0:-160,y1:-173,hh:13,sw:7,j:1.6,seed:43,lum:lum(.62,.2)});v=V.revol(c,{...base,prof:()=>33,y0:-172,y1:-176,hh:4,sw:12,seed:45,lum:lum(.6,.3)});neige(c,-33,33,-176,5,47,1);glacons(c,-32,32,-150,26,49,5);
  /* fût haut, chambre de la cloche */
  V.revol(c,{...base,prof:y=>21+(y+262)/87*4,y0:-177,y1:-262,hh:9,sw:12,seed:51,lum:lum(.64,.17)});
  const b=e=>new Path2D(`M${-12-e} -190V-226Q${-12-e} ${-243-e*.6} 0 ${-250-e*1.2}Q${12+e} ${-243-e*.6} ${12+e} -226V-190Z`);c.fillStyle=T('pierre',.66);c.fill(b(4));c.fillStyle=T('pierre',.05);c.fill(b(1.4));c.save();c.clip(b(0));c.fillStyle='#0a2752';c.fillRect(-14,-252,28,64);
  poly(c,[[-13,-190],[-13,-232],[-4,-240],[5,-236],[13,-226],[13,-190]],T('glace',.24));poly(c,[[2,-190],[5,-236],[13,-226],[13,-190]],T('glace',.5));
  c.fillStyle=T('fer',.3);c.fill(new Path2D('M-2 -232H2V-228Q7 -226 7.4 -212L10 -204H-10L-7.4 -212Q-7 -226 -2 -228Z'));c.fillStyle=T('fer',.66);c.fill(new Path2D('M1 -228Q6 -226 6.4 -212L8.6 -205H2Z'));c.fillStyle=T('fer',.3);c.beginPath();c.arc(0,-202,2.2,0,TAU);c.fill();
  poly(c,[[-9,-190],[-11,-214],[-3,-236],[-5,-190]],T('glace',.86,.45));poly(c,[[4,-190],[8,-222],[11,-216],[9,-190]],T('glace',1,.5));c.restore();c.fillStyle=T('pierre',.9);c.fillRect(12,-226,1.2,36);neige(c,-15,15,-189,4,53,1);glacons(c,-10,10,-243,11,55,3);
  /* collerette, flèche d'ardoises */
  v=V.revol(c,{...base,prof:y=>21+(-262-y)*1.1,y0:-260,y1:-271,hh:5.5,sw:9,seed:61,lum:lum(.62,.22)});V.arete(c,v,-271,R.pierre,1,1.1,1.3);glacons(c,-33,33,-262,34,63,4.6);
  V.revol(c,{...base,prof:y=>{const u=(-271-y)/82;return Math.max(1,30*(1-u)*(1-.2*Math.sin(Math.PI*u)))},y0:-271,y1:-352,hh:6,sw:6.4,j:.5,ecaille:1,seed:71,lum:lum(.6,.13)});
  c.fillStyle=T('neige',.96);c.fill(new Path2D('M1 -354Q6 -326 17 -300Q25 -282 32 -272Q22 -277 17 -270Q13 -280 8 -272Q5 -286 0 -279Q-1 -320 1 -354Z'));c.fillStyle=T('neige',.4);c.fill(new Path2D('M0 -354Q-5 -326 -13 -304Q-9 -308 -5 -292Q-2 -322 0 -354Z'));neige(c,-32,32,-272,6,73,1);
  /* couronne de cristaux à la pointe ; cristaux qui percent la pierre */
  for(const [a,l,w,q] of [[-.62,20,2.6,-.1],[.62,24,2.8,.1],[-.28,28,3,0],[.3,30,3,.1],[0,40,3.6,.06]])cristal(c,a*5,-346,a,l,w,q);
  for(const [x,y,a,l,w] of [[-30,-66,-1.1,28,4.6],[-28,-118,-.86,20,3.6],[31,-92,1.02,26,4],[-23,-232,-1,18,3],[24,-196,1.1,16,2.8],[-32,-166,-1.2,18,3],[33,-168,1.25,15,2.8]])cristal(c,x,y,a,l,w,x<0?-.1:.06);
  for(const [x,a,l,w] of [[-52,-.5,34,6],[-22,-.12,40,6],[28,.1,46,6],[60,.55,26,5]])cristal(c,x,12,a,l,w,.02);neige(c,-66,68,12,14,75,1);
  if(g){/* tout pris : le givre couvre chaque pierre, les arêtes blanchissent */
    c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(196,228,234,.6)';c.fillRect(-100,-392,200,420);c.fillStyle='rgba(60,128,170,.28)';c.fillRect(-100,-392,92,420);const r=rn(12);c.lineCap='round';
    for(let i=0;i<340;i++){const x=(r()-.5)*70,y=10-r()*360,l=5+r()*11,a=-1.57+(r()-.5)*1.5;c.strokeStyle=T('neige',x>-6?1:.62,.35+.5*r());c.lineWidth=.8+r()*1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();if(l>11){c.lineWidth=.8;for(const s of [-.8,.8]){const m=[x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5];c.beginPath();c.moveTo(m[0],m[1]);c.lineTo(m[0]+Math.cos(a+s)*l*.4,m[1]+Math.sin(a+s)*l*.4);c.stroke()}}}c.restore();
    glacons(c,-32,32,-150,44,81,4);glacons(c,-33,33,-262,48,83,4);glacons(c,-14,14,-236,40,85,3);for(const [x,y,w] of [[-24,-120,14],[14,-84,18],[-20,-40,16],[-16,-206,12]])neige(c,x-w/2,x+w/2,y,6,x+90,1);
    for(const [x,y,a,l,w] of [[-31,-40,-.9,34,5],[30,-130,.8,34,5],[-26,-190,-.7,26,4],[25,-240,.7,28,4],[-30,-96,-1.2,26,4],[33,-50,1.1,30,5]])cristal(c,x,y,a,l,w,.12)}
  },{jet:true,k:z>1?kM(2.2,z):kM(1.5)})}
/* piton sous la tour, perdu dans la mer de nuages */
const piton4=()=>LB.cacheLayer(300,240,c=>{c.translate(150,14);V.piton(c,{w:66,h:220,y:0,n:10,seed:17,side:1,R:R.pierre,fond:'#86b9cf'});neige(c,-62,64,4,12,19,1)},{jet:true,k:kM(1.2)});
/* le pont de la phase I, vu de côté : tablier de pierre, garde-corps ajouré, gardiens et réverbères ; arches et piles qui plongent. Bout droit (la porte) en x = 0 */
const PL4=640;
const pont4=()=>LB.cacheLayer(PL4+10,300,c=>{c.translate(PL4,70);const W0=-PL4,span=92;
  for(let x=-50;x>W0-span;x-=span){/* pile à deux faces, arche au-dessus */rangs(c,forme([[x-11,14],[x+9,14],[x+7,230],[x-9,230]]),[x-11,14,20,216],10,12,()=>.24,x*-1,{bruit:.08});poly(c,[[x+4,14],[x+9,14],[x+7,230],[x+3,230]],T('pierre',.74));poly(c,[[x-15,20],[x+13,20],[x+9,32],[x-11,32]],T('pierre',.4))}
  const p=new Path2D();p.moveTo(W0,0);p.lineTo(4,0);p.lineTo(4,28);for(let x=-50+4;x>W0-span;x-=span){p.lineTo(Math.min(4,x+span-15),44);const a=Math.min(4,x+span-15),b=x+9;p.quadraticCurveTo((a+b)/2,-6,b,44);p.lineTo(b-24,44)}p.lineTo(W0,44);p.closePath();
  rangs(c,p,[W0,0,PL4+6,46],9,18,(x,y)=>.42-y*.004,61,{bruit:.1});c.save();c.clip(p);c.strokeStyle=T('pierre',.86);c.lineWidth=2;for(let x=-50+4;x>W0-span;x-=span){const a=Math.min(4,x+span-15),b=x+9;c.beginPath();c.moveTo((a+b)/2,19);c.quadraticCurveTo((a+b)/2-(a-b)*.3,20,b+1,44);c.stroke()}c.restore();
  c.fillStyle=T('pierre',.66);c.fillRect(W0,-1,PL4+4,3);glacons(c,W0,2,4,13,63,7);
  /* garde-corps : balustres, main courante, neige */
  for(let x=W0+3;x<0;x+=7){c.fillStyle=T('pierre',.3);c.fillRect(x,-13,3.2,13);c.fillStyle=T('pierre',.76);c.fillRect(x+2.2,-13,1,13)}c.fillStyle=T('pierre',.44);c.fillRect(W0,-16.5,PL4+3,4);c.fillStyle=T('pierre',.1);c.fillRect(W0,-12.6,PL4+3,1);for(let x=W0;x<0;x+=70)neige(c,x,Math.min(2,x+78),-16,4,x,1);
  for(let i=0;i<5;i++){const x=-40-i*122;c.save();c.translate(x-62,-14);c.scale(.36,.36);P1D.garde(c,0,0,i===2,300+i);c.restore();
    brise(c,[[x,0],[x,-62]],T('fer',.14),3);brise(c,[[x+1,0],[x+1,-62]],T('fer',.8),.8);ligne(c,[[x,-60],[x-2,-69],[x-10,-70],[x-14,-64]],T('fer',.16),2.4);poly(c,[[x-17,-62],[x-11,-62],[x-12,-53],[x-16,-53]],T('glace',.5));poly(c,[[x-14,-62],[x-11,-62],[x-12,-53],[x-14,-53]],T('glace',.9));neige(c,x-13,x-1,-70,3,i,1)}
  c.save();c.globalCompositeOperation='source-atop';voile(c,60,230,'#86b9cf',0,1,W0,10);c.restore()},{jet:true,k:kM(1.4)});
/* ---------- la falaise de la route, en vraie perspective : le bord part de la tête du pont et vient vers nous ; sous lui la paroi tombe d'aplomb dans les nuages ---------- */
const BORD5=(()=>{/* trois avancées, arrondies par la neige, plus grandes près de nous */const G=[[220,337],[217,343],[207,350],[201,358],[204,368],[206,378],[199,389],[187,399],[184,410],[189,422],[186,436],[170,449],[158,462],[158,477],[164,492],[158,510],[138,526],[124,542],[120,560],[112,584]],L=[G[0]];for(let i=1;i<G.length-1;i++){const a=i>1?[(G[i-1][0]+G[i][0])/2,(G[i-1][1]+G[i][1])/2]:G[0],z=[(G[i][0]+G[i+1][0])/2,(G[i][1]+G[i+1][1])/2];for(const u of [.5,1])L.push([(1-u)*(1-u)*a[0]+2*u*(1-u)*G[i][0]+u*u*z[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*G[i][1]+u*u*z[1]])}return L})();
const falaise5=()=>LB.cacheLayer(440,250,c=>{c.translate(E,-314);const r=rn(23),B=BORD5;
  /* paroi : un pan par segment qui vient vers la gauche, du plus loin au plus près ; un pan qui rentre ne se voit pas */
  const bas=620;for(let i=0;i<B.length-1;i++){const a=B[i],b=B[i+1];if(b[0]>=a[0]-.05)continue;const s=lp(.45,1.6,(a[1]-337)/245),g=(b[1]-a[1])/(a[0]-b[0]),v=.2+.4*cl(.95-g*.42)+.07*((i*5)%3-1);/* un pan qui nous fait face est clair, un pan qui file est sombre */
    poly(c,[[b[0]-.6,b[1]],[a[0]+.4,a[1]],[a[0]+.4,bas],[b[0]-.6,bas]],T('pierre',v))}
  /* éboulis de facettes, arêtes brisées, ressauts couverts de neige : larges près de nous, serrés au loin */
  for(const [xa,xb,yh,s] of [[201,219,362,.55],[184,206,404,.85],[158,188,462,1.2],[118,160,540,1.7]]){const w=xb-xa;c.save();c.beginPath();c.moveTo(xa-1,bas);const Q0=B.filter(p=>p[0]>=xa-1&&p[0]<=xb+1);c.lineTo(xa-1,yh);for(const p of Q0.slice().sort((p,q)=>p[0]-q[0]))c.lineTo(p[0],p[1]);c.lineTo(xb+.4,bas);c.clip();
    for(let k=0;k<11;k++){const y=yh+(k*15+r()*9)*s,x=xa+w*(.05+.75*r()),l=w*(.25+.3*r()),h=(12+16*r())*s;poly(c,[[x,y],[x+l,y-4*s],[x+l*.86,y+h],[x+l*.2,y+h*1.15]],T('pierre',k%2?.2:.66,.85));brise(c,[[x,y],[x+l*.2,y+h*1.15]],T('pierre',.06),1.1*s);if(k%3===1){poly(c,[[x-2*s,y+1.6*s],[x+l*.4,y-4.2*s],[x+l+2*s,y-4*s],[x+l*.7,y+.6*s]],T('neige',.97));poly(c,[[x-2*s,y+1.6*s],[x+l*.7,y+.6*s],[x+l+2*s,y-4*s],[x+l*.6,y+3*s]],T('neige',.4))}}
    let x=xa+w*.5,y=yh-20*s;const L=[[x,y]];while(y<bas){x=Math.max(xa+w*.2,Math.min(xb-w*.12,x+(r()-.5)*w*.5));y+=(14+16*r())*s;L.push([x,y])}brise(c,L,T('pierre',.05),1.7*s);brise(c,L.map(q=>[q[0]+1.2*s,q[1]]),T('pierre',.9),.9*s);
    c.fillStyle=lg(c,0,yh+30*s,0,yh+150*s,[[0,'rgba(120,176,204,0)'],[1,'rgba(120,176,204,.6)']]);c.fillRect(xa-2,yh,w+4,300);c.restore();brise(c,[[xa,yh+2],[xa,bas]],T('pierre',.04,.7),1.4*s)}
  const s=new Path2D('M-180 352C-90 338 20 342 110 336Q170 332 220 337'+B.slice(1).map(p=>'L'+p[0]+' '+p[1]).join('')+'H-180Z');c.fillStyle=lg(c,0,336,0,540,[[0,T('neige',.7)],[.5,T('neige',.5)],[1,T('neige',.26)]]);c.fill(s);c.save();c.clip(s);
  B4(c,null,[-180,340,400,230],60,T('neige',.95,.2),25,-.12,70,7);B4(c,null,[-180,360,400,210],60,T('neige',.05,.16),27,-.2,64,8);
  /* la route : elle sort du pont et s'élargit vers nous */
  c.fillStyle=T('neige',.3,.55);c.fill(new Path2D('M-190 566C-120 470 10 390 198 342L208 347C120 392 30 460 -4 566Z'));c.fillStyle=T('neige',.62,.8);c.fill(new Path2D('M-128 566C-72 476 50 396 201 344C104 398 20 470 -42 566Z'));
  for(const P of [[[-190,566],[-110,458],[30,384],[198,342]],[[-4,566],[24,468],[104,396],[208,347]]]){ligne(c,P.map(p=>[p[0]+4,p[1]+4]),T('neige',.22,.6),6);ligne(c,P,T('neige',1,.85),3)}
  for(const [x,y,w] of [[66,470,46],[128,410,34],[92,512,44],[-60,400,60]]){lisse(c,[[x-w,y],[x-w*.4,y-w*.16],[x+w*.3,y-w*.13],[x+w,y+2],[x+w*.2,y+w*.05]],1);c.fillStyle=T('neige',.92,.7);c.fill();lisse(c,[[x-w,y+2],[x-w*.2,y+w*.04],[x+w,y+3],[x+w*.2,y+w*.16]],1);c.fillStyle=T('neige',.14,.4);c.fill()}
  /* le long du bord, la neige s'arrondit avant de tomber : un pli d'ombre douce, de plus en plus large vers nous */
  for(const [d,v,a] of [[1,.98,.8],[.45,.55,.5]]){c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=B.length-1;i>=0;i--){const p=B[i],w=(p[1]-332)*.085*d*(1+.35*Math.sin(i*.9));c.lineTo(p[0]-w,p[1]+w*.2)}c.closePath();c.fillStyle=T('neige',v,a);c.fill()}c.restore();
  /* corniche : épaisse près de nous, mince au loin ; glaçons dessous, là où la paroi nous fait face */
  for(let i=0;i<B.length-1;i++){const a=B[i],b=B[i+1],z=lp(.5,1.9,(a[1]-337)/245);if(b[0]<a[0]-.8)for(let k=0;k<2;k++){const u=(k+.2+.6*r())/2,x=lp(a[0],b[0],u),y=lp(a[1],b[1],u)+1.5*z,l=(3+r()*r()*13)*z,w=1.3*z;poly(c,[[x-w,y],[x+w,y],[x+.2,y+l]],T('glace',.62));poly(c,[[x,y],[x+w,y],[x+.2,y+l]],T('glace',.94))}brise(c,[[a[0],a[1]+1.6*z],[b[0],b[1]+1.6*z]],T('neige',.46),3*z);brise(c,[a,b],T('neige',1),1.9*z)}
  brise(c,[[40,340.5],[110,336],[170,334.6],[220,337]],T('neige',1),1.6);
  for(const [x,y,z] of [[213,341,1],[199,349,1.18]]){c.save();c.translate(x,y);c.scale(z,z);rangs(c,forme([[-7,3],[-7,-30],[7,-30],[7,3]]),[-7,-30,14,33],8,12,()=>.3,x);poly(c,[[3,3],[3,-30],[7,-30],[7,3]],T('pierre',.8));poly(c,[[-9,-30],[9,-30],[7,-35],[-7,-35]],T('pierre',.6));neige(c,-9,9,-34,7,x,1);neige(c,-11,9,4,5,x+1,1);glacons(c,-8,8,-30,8,x,4);c.restore()}
  for(let i=0;i<5;i++){const u=i/4,q=Math.pow(1-u,1.5);borne4(c,lp(190,-92,q),lp(343,470,q),lp(.42,1.7,q),i);if(i<4)borne4(c,lp(196,58,q)+3,lp(350,506,q),lp(.42,1.7,q),i+9)}},{jet:true,k:kM(2.2,2.2)});
/* les nuages lèchent le pied de la paroi, jamais le plateau : découpe à droite du bord */
const brume5=(c,t)=>{c.save();c.beginPath();c.moveTo(1150,337);for(const p of BORD5)c.lineTo(p[0]+(p[1]-337)*.02,p[1]+(p[1]-337)*.12+6);c.lineTo(1150,590);c.clip();c.drawImage(Q.m1,-E-220+Math.sin(t*.09)*26,446,1560,150);c.restore()};
/* borne de la route : fût de pierre taillé, chapeau de neige, bourrelet au pied */
function borne4(c,x,y,s,i){c.save();c.translate(x,y);c.scale(s,s);c.rotate([-.05,.06,.02][i%3]);c.fillStyle=T('neige',.1,.4);c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-26,8,-40,18);c.quadraticCurveTo(-16,14,5,2);c.fill();
  poly(c,[[-5,2],[-4.4,-27],[0,-31],[4.4,-27],[5,2]],T('pierre',.24));poly(c,[[.8,2],[.6,-30],[4.4,-27],[5,2]],T('pierre',.72));c.fillStyle=T('pierre',.05);c.fillRect(-2.6,-22,3,8);brise(c,[[4.4,-27],[5,2]],T('neige',1),.8);neige(c,-5.4,5.6,-28,6,i,1);neige(c,-13,14,2,7,i+5,1);c.restore()}
/* mer de nuages : deux rangs en volume */
const mer4=(s,z,b)=>LB.cacheLayer(1560,200,c=>V.nuee(c,{w:1560,h:200,z,R:['#2f689b','#4d8bb4','#7bb2cb','#aed6dc','#dff0e4','#fbfcee'],seed:s,lx:860,larg:760,b,dos:3}),{jet:true,k:kM(1)});
/* ciel, cimes et nuages de la phase I, sans les tours basses */
function dehors(c,t,o){o=o||{};const q=P1D.Q;{const X=K4.E+24;c.drawImage(q.ciel,-X,0,960+2*X,400)}   /* un peu plus large que l'écran : la caméra glisse de 20 */
  ;{const r=rn(77);c.fillStyle='#f4fbf0';for(let i=0;i<16;i++){const x=-E+r()*1300,y=r()*r()*150,f=.5+r()*1.3;c.globalAlpha=.15+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
  [[84,330,5,0],[250,430,3.4,1]].forEach(([y,w,v,k],i)=>{const h=w*.32,span=1300+w*1.2,x=1130-((i*span*.36+span*.62+t*v)%span);c.drawImage(q.nu[k],x,y-h*.6,w,h)});
  c.drawImage(q.cimes,-E-(o.dx||0),170+(o.dy||0),q.cimes.width/(q.cimes.height/220),220);c.drawImage(q.nua,-E-((t*2.2)%370),296+(o.dy||0),1500,120)}
/* VG.tu : la nuit du plan (LUX.nuit) porte déjà la vignette */
const VG={tu:false},vig4=c=>{if(!VG.tu)c.drawImage(P1D.Q.vig,-K4.E,0,960+2*K4.E,540)};
/* le pont, de la porte jusqu'à lg unités de là */
function pontVers(c,tx,tby,ts,lg_){const im=Q.pont,k=im.width/(PL4+10),x0=PL4-lg_;c.drawImage(im,x0*k,0,(lg_+10)*k,im.height,tx-(lg_+24)*ts,tby-69*ts,(lg_+10)*ts,300*ts)}
/* le plan de la tour (intro 1, outro 3) ; rime : givre qui monte, de 0 à 1 */
function planTour(c,t,rime){const [tx,tby,ts]=CT4.i1.tw,q=Q;dehors(c,t,{dy:-8});c.drawImage(q.m1,-E-40-((t*3)%60),tby+18,1560,150);
  c.drawImage(q.pit,tx-150*ts,tby-14*ts,300*ts,240*ts);pontVers(c,tx,tby,ts,300);
  const im=I=>c.drawImage(I,tx-100*ts,tby-392*ts,200*ts,420*ts);im(q.t4z);
  if(rime>0){const y=lp(tby+22,tby-392*ts,rime),F=[];for(let i=0;i<=14;i++){const u=i/14*2-1;F.push([tx+u*66,y+(i%2?-9-((i*7)%5)*3.4:7)+Math.abs(u)*16])}c.save();c.beginPath();c.moveTo(tx-90,tby+30);c.lineTo(tx-90,F[0][1]);F.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(tx+90,F[14][1]);c.lineTo(tx+90,tby+30);c.clip();im(q.t4g);c.restore();
    /* le front : pointes de givre qui poussent, poudre qui tombe */
    if(rime<.985){const w=rime<.42?27:rime<.72?21:lp(24,3,(rime-.72)/.28);for(let i=0;i<7;i++){const u=i/6*2-1,g=.5+.5*Math.sin(t*5+i*2.3);cristal(c,tx+u*w*.94,y+4+Math.abs(u)*5,u*.8+Math.sin(i*5)*.2,(9+9*g)*(1-.3*Math.abs(u)),2.4,.1)}const r=rn(5);c.fillStyle=T('neige',1,.85);c.beginPath();for(let i=0;i<14;i++){const k=(t*.8+r())%1,x=tx+(r()-.5)*w*2.4,yy=y+k*46,z=1.5*(1-k);c.moveTo(x+z,yy);c.arc(x,yy,z,0,TAU)}c.fill()}}
  c.drawImage(q.m2,-E-90+Math.sin(t*.06)*40,tby+58,1560,190);c.drawImage(q.fal,-E,314,440,250);brume5(c,t)}
piece('t4',()=>tourIV(0),['i4']);piece('t4z',()=>tourIV(0,2.3),['i1','o3']);piece('t4g',()=>tourIV(1,2.3),['o3']);piece('pit',piton4,['i1','i4','o3']);piece('pont',pont4,['i1','i4','o3']);piece('fal',falaise5,['i1','o3']);piece('m1',()=>mer4(12,26,.26),['i1','i4','o3']);piece('m2',()=>mer4(31,40,.34),['i1','o3']);
/* ---------- papier et écriture ---------- */
const PT=v=>T('papier',v),EN=v=>T('encre',v);
/* écriture : mots en vagues, jambages ; aucun signe lisible, la même graine donne la même page */
function ecrit(c,x,y,w,n,ih,col,seed,until,lw){const r=rn(seed);c.strokeStyle=col;c.lineWidth=lw||1.5;c.lineCap='round';c.lineJoin='round';c.beginPath();let bout=[x,y];
  for(let i=0;i<n;i++){const lim=until==null?1:cl(until*n-i),yy=y+i*ih,W1=w*(i===n-1&&until==null?.62:.9+.1*r());let xx=x+(i===0?ih*1.4:0);const X=x+W1*lim;
    while(xx<x+W1-6){const m=10+r()*30,e=Math.min(xx+m,x+W1),h=ih*.24;let q=xx;const on=lim>0&&q<X;if(on)c.moveTo(q,yy);while(q<e){const st=3+r()*3.4,z=r(),up=z<.16?h*2.3:h*(.7+.5*r()),dn=z>.86?h*1.5:0;if(lim>0&&q+st<=X){c.quadraticCurveTo(q+st*.3,yy-up,q+st*.62,yy-up*.3);c.quadraticCurveTo(q+st*.7,yy+dn,q+st,yy);bout=[q+st,yy]}q+=st}xx=e+5+r()*5}}
  c.stroke();return bout}
/* lanterne éteinte, prise dans la glace : fer, quatre vitres dont deux vues, mèche morte ; ch : reflet chaud d'une lanterne voisine */
const fanal=(flamme)=>LB.cacheLayer(96,150,c=>{c.translate(48,34);const f=v=>T('fer',v);
  c.strokeStyle=f(.12);c.lineWidth=5;c.beginPath();c.arc(0,-18,9,0,TAU);c.stroke();c.strokeStyle=f(.7);c.lineWidth=1.6;c.beginPath();c.arc(0,-18,10,-2.4,.6);c.stroke();
  poly(c,[[-30,14],[-6,-8],[6,-8],[30,14]],f(.18));poly(c,[[2,-8],[6,-8],[30,14],[9,14]],f(.6));poly(c,[[-30,14],[-6,-8],[-2,-8],[-13,14]],f(.36));poly(c,[[-33,14],[33,14],[31,20],[-31,20]],f(.24));c.fillStyle=f(.92);c.fillRect(-33,13,66,1.8);
  poly(c,[[-27,20],[27,20],[23,88],[-23,88]],T('glace',.12));poly(c,[[-27,20],[-2,20],[-2,88],[-23,88]],T('glace',.3));poly(c,[[2,20],[27,20],[23,88],[2,88]],T('glace',.52));
  if(flamme){/* la flamme prise dans la glace : pâle, figée */c.fillStyle=T('glace',.62);c.fill(new Path2D('M0 80Q-17 60 -6 44Q-3 38 1 28Q3 42 10 50Q17 64 0 80Z'));c.fillStyle=T('glace',.86);c.fill(new Path2D('M1 78Q-9 64 -2 52Q1 46 3 38Q4 48 8 54Q12 66 1 78Z'));c.fillStyle=T('glace',1);c.fill(new Path2D('M2 74Q-3 66 2 56Q7 64 2 74Z'));brise(c,[[0,88],[0,78]],f(.05),3)}
  else{brise(c,[[0,88],[0,74],[3,68]],f(.03),3);poly(c,[[-7,88],[7,88],[5,79],[-5,79]],PT(.45))}
  for(const [P,v] of [[[[-24,24],[-14,24],[-20,60],[-23,58]],.72],[[[8,24],[24,24],[21,52],[12,40]],.92],[[[12,60],[21,58],[20,84],[8,84]],.78],[[[-20,66],[-10,58],[-8,84],[-21,84]],.5]])poly(c,P,T('glace',v,.62));brise(c,[[-24,40],[-12,52],[-18,70],[-6,84]],T('glace',1,.75),1.1);brise(c,[[24,30],[12,46],[18,62],[8,82]],T('glace',1,.85),1.1);
  for(const [a,b] of [[-27,-23],[0,0],[27,23]]){brise(c,[[a,20],[b,88]],f(.12),4.4);brise(c,[[a+1.4,20],[b+1.4,88]],f(a<0?.5:.86),1.1)}poly(c,[[-30,88],[30,88],[25,99],[-25,99]],f(.2));poly(c,[[4,88],[30,88],[25,99],[4,99]],f(.5));c.fillStyle=f(.9);c.fillRect(-30,87,60,1.8);neige(c,-28,28,13,8,5,1);glacons(c,-26,26,99,15,7,6);glacons(c,-31,31,20,17,9,7)},{jet:true,k:kM(1.6)});
piece('fmort',()=>fanal(0),['o1']);
return{cadre,rafale,bosse4,fanal,E,Q,piece,prepare,plan,kM,sg,PT,EN,ecrit,dehors,vig4,VG,planTour,pontVers,B4,FX,D}})();
