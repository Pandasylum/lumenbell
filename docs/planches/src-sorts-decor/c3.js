/* Planche « sorts de décor » · C3, phase I (les égarés, le Bois-Sourd). Glissé dans l'IIFE du vrai Chapitre III : Avant = jeu actuel, Après = ces fonctions.
   Kevin, 18 déc. : les sorts faits d'éléments du décor (écorce, épine, liane) se dessinent comme le décor du bois.
   - l'écorce : une plaque d'écorce des égarés (tons BK), sillons, mousse (tons du sol), liseré de lune ; plus de contour noir ni de nervures de sève fluo : une seule fente de sève, qui s'ouvre avec la charge ;
   - l'épine : l'épine pâle des ronces de la phase III (bramble, 48-p3-fx.js), arrachée avec son moignon de tige ; une goutte de sève à la pointe (le signe du danger), sans lueur ;
   - la liane : la tige sombre des ronces du décor, liseré de lune, épines pâles, feuilles mates ; plus de vert fluo ni de contour noir ;
   - traînées : tons de feuillage et liseré pâle ; plus de halo vert pendant la charge de l'écorce.
   Aucune durée, aucune position, aucune fenêtre ne change. Réglages dans VDT. */
const VDT={sous:'#0b0805',mousse:['#2b3d22','#3d5630','#4f6b3a'],os:['#5a5338','#8f8662','#c9bd94','#e8e0bc'],tige:['#14140a','#2b2a14','#3d3a1c'],sec:['#16110a','#33271a','#4a3a24'],
  feuille:['#203427','#34493a','#4f6b3a'],traine:[[34,'#0e1a12'],[22,'#1b2a22'],[10,'#34493a'],[3,'rgba(214,214,160,.55)']],filet:'214,214,160'};
const VD={on:true,garde:true};
VD.TRAINE=VDT.traine;
/* plaque d'écorce : r rayon, gk = charge (la fente de sève s'ouvre) */
VD.ecorce=function(c,x,y,r,rot,gk){const T=VDT;c.save();c.translate(x,y);c.rotate(rot);
  const S=[[-1,-.2],[-.78,-.7],[-.5,-.98],[-.05,-.86],[.3,-1],[.72,-.74],[1,-.3],[.86,.32],[.6,.56],[.22,1],[-.3,.8],[-.72,.86],[-.94,.3]].map(p=>[p[0]*r,p[1]*r*.64]);
  P(c,S.map(p=>[p[0]+r*.05,p[1]+r*.11]),T.sous);P(c,S,BK[1]);
  P(c,[S[0],S[1],S[2],S[3],S[4],S[5],[r*.5,-r*.2],[r*.1,-r*.3],[-r*.3,-r*.12],[-r*.7,-r*.04]],BK[2]);   /* face tournée vers la lune */
  P(c,[S[1],S[2],S[3],[-r*.2,-r*.38],[-r*.6,-r*.3]],BK[3]);P(c,[S[4],S[5],[r*.52,-r*.34],[r*.3,-r*.44]],BK[3]);
  P(c,[S[7],S[8],S[9],[r*.16,r*.3],[r*.6,r*.1]],'rgba(6,4,2,.5)');
  for(let i=0;i<5;i++){const u=-.72+i*.36,w=r*(.03+.02*(i%2));P(c,[[u*r-w,-r*.5],[u*r+w,-r*.46],[u*r+w*2.2+r*.05,r*.1],[u*r+w+r*.02,r*.5],[u*r-w*.6+r*.03,r*.12]],'rgba(8,5,2,.62)')}   /* sillons de l'écorce */
  P(c,[[-r*.82,-r*.36],[-r*.5,-r*.6],[-r*.2,-r*.5],[-r*.34,-r*.3],[-r*.62,-r*.22]],T.mousse[1]);P(c,[[-r*.76,-r*.4],[-r*.5,-r*.56],[-r*.3,-r*.48],[-r*.5,-r*.4]],T.mousse[2]);   /* mousse */
  P(c,[[r*.3,r*.2],[r*.56,r*.12],[r*.6,r*.34],[r*.36,r*.42]],T.mousse[0]);
  c.strokeStyle=DEC.RIM(.55);c.lineWidth=Math.max(1,r*.045);c.lineJoin='round';c.beginPath();for(let i=0;i<=5;i++)i?c.lineTo(S[i][0],S[i][1]):c.moveTo(S[i][0],S[i][1]);c.stroke();   /* liseré de lune */
  if(gk>0){const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,gk);c.lineCap='round';[[r*.075,VE[1]],[r*.04,VE[2]],[r*.014,VE[3]]].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=Math.max(.8,w*(.5+.5*gk));c.beginPath();c.moveTo(-r*.34,r*.02);c.lineTo(-r*.06,r*.12);c.lineTo(r*.14,-r*.12);c.lineTo(r*.4,-r*.04);c.stroke()});c.globalAlpha=o}   /* la fente de sève */
  c.restore()};
VD.miettes=function(c,x0,y0,d,seed,al){const r=rndS(seed),T=VDT;for(let i=0;i<4;i++){const vx=(r()-.3)*170,vy=-80-r()*120,tm=Math.min(d,.55),gx=x0+vx*tm,gy=Math.min(HYF+6-i*2,y0+vy*tm+700*tm*tm),rot=r()*6+tm*9*(i%2?1:-1);
  c.save();c.globalAlpha=al;c.translate(gx,gy);c.rotate(rot);const s=14+r()*8,Q=[[-s*.85,-s*.4],[-s*.2,-s*.62],[s*.3,-s*.5],[s*.85,-s*.1],[s*.35,s*.48],[-s*.2,s*.36],[-s*.6,s*.3]];
  P(c,Q.map(p=>[p[0]+1.2,p[1]+2]),T.sous);P(c,Q,BK[1]);P(c,[Q[0],Q[1],Q[2],Q[3],[s*.2,-s*.1],[-s*.5,-s*.05]],BK[2]);P(c,[[-s*.5,-s*.3],[-s*.1,-s*.5],[s*.1,-s*.34],[-s*.3,-s*.2]],T.mousse[1]);
  c.strokeStyle=DEC.RIM(.5);c.lineWidth=1;c.beginPath();c.moveTo(Q[0][0],Q[0][1]);c.lineTo(Q[1][0],Q[1][1]);c.lineTo(Q[2][0],Q[2][1]);c.stroke();c.restore()}};
/* épine de ronce : moignon de tige, corps pâle en crochet, goutte de sève à la pointe ; amber = renvoyée par le contre */
VD.epine=function(c,x,y,ang,s,al,amber){const T=VDT,O=amber?['#c9701c',AMB[1],AMB[2],AMB[3]]:T.os;c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);c.globalAlpha*=al==null?1:al;
  P(c,[[-31,-7],[-25,-12],[-15,-11],[-12,0],[-15,11],[-25,13],[-32,7],[-28,1]],amber?'#8a4a12':T.tige[0]);P(c,[[-30,-7],[-25,-11],[-15,-10],[-13,-2],[-27,-1]],amber?AMB[1]:T.tige[2]);   /* moignon arraché */
  P(c,[[-17,-9.5],[-4,-8.2],[10,-5.6],[22,-2],[34,4],[21,3.4],[8,5.6],[-5,8.6],[-18,10]],O[0]);   /* dessous, dans l'ombre */
  P(c,[[-17,-9.5],[-4,-8.2],[10,-5.6],[22,-2],[34,4],[20,1.2],[7,1.6],[-6,2.6],[-17,3]],O[1]);
  P(c,[[-16,-9],[-4,-7.8],[10,-5.2],[22,-1.7],[31,2.6],[18,-1.6],[5,-3],[-8,-4],[-16,-4.6]],O[2]);
  P(c,[[-12,-8.4],[-2,-7.4],[10,-5],[19,-2.4],[8,-4.4],[-4,-5.8]],O[3]);
  if(amber)P(c,[[24,-.6],[34,4],[23,2.6]],'#fff');
  else{P(c,[[23,-1.4],[34,4],[22,3.2],[25.5,1]],VE[2]);P(c,[[28,1.4],[34,4],[27.6,3.3]],VE[3])}   /* la goutte de sève : le danger */
  c.strokeStyle=amber?'rgba(255,251,234,.8)':DEC.RIM(.5);c.lineWidth=1;c.lineCap='round';c.beginPath();c.moveTo(-29,-7.4);c.lineTo(-25,-11.4);c.lineTo(-16,-10.4);c.stroke();
  c.restore()};
/* liane : tige sombre des ronces, liseré de lune, épines pâles et feuilles mates */
VD.liane=function(c,pts,al,dry){const T=VDT,G=dry?T.sec:T.tige;c.save();c.globalAlpha=al==null?1:al;strk(c,pts,[[7.5,G[0]],[5,G[1]],[2.2,G[2]]]);
  strk(c,pts.map(p=>[p[0]-.6,p[1]-2]),[[1.1,DEC.RIM(dry?.22:.5)]]);
  let acc=0,n=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=L;if(acc>20){acc=0;n++;const an=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=n%2?1:-1,nx=-Math.sin(an)*sd,ny=Math.cos(an)*sd,cx=Math.cos(an),cy=Math.sin(an);
    if(n%3===0){P(c,[[b[0]-cx*2,b[1]-cy*2],[b[0]+nx*11+cx*5,b[1]+ny*11+cy*5],[b[0]+nx*12+cx*13,b[1]+ny*12+cy*13],[b[0]+nx*3+cx*11,b[1]+ny*3+cy*11]],dry?'#3a2c18':T.feuille[0]);
      P(c,[[b[0],b[1]],[b[0]+nx*8+cx*6,b[1]+ny*8+cy*6],[b[0]+nx*10+cx*12,b[1]+ny*10+cy*12]],dry?'#5a4426':T.feuille[sd>0?1:2])}
    else P(c,[[b[0]-cx*3.2,b[1]-cy*3.2],[b[0]+nx*10+cx*3,b[1]+ny*10+cy*3],[b[0]+cx*3.2,b[1]+cy*3.2]],dry?'#8a7c5c':T.os[2])}}
  c.restore()};
/* tige de la ronce en colimaçon (rage 1) : même tracé que le jeu, rendue comme les ronces du décor : tige sombre sans contour noir, liseré de lune côté éclairé, épines pâles ; brins de l'arrière plus sombres et sans liseré ; la brûlure du contre est gardée */
VD.tige=function(P0,w0,w1,front,burn,thorn){const T=VDT,n=P0.length;if(n<2)return;const A=[],B=[];
  for(let i=0;i<n;i++){const o=P0[Math.max(0,i-1)],q=P0[Math.min(n-1,i+1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2;A.push([P0[i][0]-dy/l*w,P0[i][1]+dx/l*w]);B.push([P0[i][0]+dy/l*w,P0[i][1]-dx/l*w])}
  const b1=front?T.tige[1]:T.tige[0],b2=front?T.tige[2]:T.tige[1];
  P(X,A.concat(B.slice().reverse()),burn?lerpC(b1,'#ffae2a',burn):b1);P(X,B.concat(P0.slice().reverse()),burn?lerpC(b2,'#ffe08a',burn):b2);
  if(front&&!burn)for(let i=1;i<n-1;i+=3){const p=P0[i],q=P0[i+1],w=(w0+(w1-w0)*i/(n-1))*.2;P(X,[[lerp(p[0],A[i][0],.5),lerp(p[1],A[i][1],.5)],[lerp(q[0],A[i+1][0],.35),lerp(q[1],A[i+1][1],.35)],[lerp(q[0],A[i+1][0],.35)+w,lerp(q[1],A[i+1][1],.35)+w*.4]],'rgba(6,5,2,.5)')}   /* touches d'écorce */
  strk(X,B,[[front?1.6:1,burn?'rgba(255,240,200,'+(.5+.5*burn)+')':DEC.RIM(front?.6:.16)]]);
  if(thorn)for(let i=1;i<n-1;i+=2){const p=P0[i],q=P0[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%4<2?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,w=(w0+(w1-w0)*i/(n-1))*.5,L=w+9,cx=Math.cos(an),cy=Math.sin(an),tp=[p[0]+nx*L+cx*6,p[1]+ny*L+cy*6];
    P(X,[[p[0]+cx*4,p[1]+cy*4],tp,[p[0]-cx*4,p[1]-cy*4]],burn?'#ffd25e':T.os[1]);P(X,[[p[0]+cx*4,p[1]+cy*4],tp,[p[0]+cx*.5,p[1]+cy*.5]],burn?'#fffbea':T.os[2])}};
/* phase II : brin de ronce de la masse (ceintures, racines de la masse, jet de ronce, fouet, boule) rendu comme les ronces du décor : tige sombre, face tournée vers la lune plus claire, liseré de lune, épines pâles.
   Plus de brun chaud ni de filet vert permanent : la sève ne court que pendant la rage (o.sap). o.back : brin de l'arrière (plus sombre, liseré discret) ; o.thorn : épines le long du brin */
VD.brin=function(Q,w0,w1,o){o=o||{};const T=VDT,L=Q.length;if(L<2)return;const A=[],B=[];let sa=0,sb=0;
  for(let i=0;i<L;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(L-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L-1))/2;A.push([Q[i][0]-dy/l*w,Q[i][1]+dx/l*w]);B.push([Q[i][0]+dy/l*w,Q[i][1]-dx/l*w]);sa+=A[i][1];sb+=B[i][1]}
  const U=sb<sa?B:A;
  P(X,A.concat(B.slice().reverse()),o.back?T.tige[0]:T.tige[1]);P(X,U.concat(Q.slice().reverse()),o.back?T.tige[1]:T.tige[2]);
  if(!o.back)for(let i=1;i<L-2;i+=3){const p=Q[i],q=Q[i+2];strk(X,[[p[0],p[1]+1],[q[0],q[1]+1.5]],[[1,'rgba(6,5,2,.45)']])}   /* touches d'écorce */
  strk(X,U,[[o.back?1:1.5,DEC.RIM(o.back?.16:.5)]]);
  if(o.sap>0)strk(X,Q,[[1.3,'rgba(185,207,90,'+Math.min(1,o.sap)+')']]);
  if(o.thorn)for(let j=2;j<L-1;j+=3){const p=Q[j],q=Q[j+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),cx=Math.cos(an),cy=Math.sin(an),u=U[j],nx=u[0]-p[0],ny=u[1]-p[1],nl=Math.hypot(nx,ny)||1,tp=[u[0]+nx/nl*10+cx*4,u[1]+ny/nl*10+cy*4];
    P(X,[[u[0]-cx*3.5,u[1]-cy*3.5],tp,[u[0]+cx*3.5,u[1]+cy*3.5]],T.os[1]);P(X,[[u[0]-cx*3.5,u[1]-cy*3.5],tp,[u[0],u[1]]],T.os[2])}};
window.__vd=VD;
/* comparateur (planche seule) : sorts forcés par plan(), phase par sort */
{const f=(n,o)=>()=>plan([n],gt,o);
VD.cfg={titre:'C3',phases:{1:'Phase I · les égarés',2:'Phase II · la masse'},
  pret:p=>S.mode==='play'&&S.ph===p&&!S.paused,
  pas:p=>{if(S.mode==='menu')startRun('normal',true);else if(S.ph!==p)enterPhase(p,{first:true});else if(S.mode==='intro')endIntro();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false},
  calme:()=>!S.ser&&!S.cnt&&!S.roar,
  soin:()=>{S.hp=S.hpMax;S.bossHp=S.bossMax},
  tenir:()=>{S.nextAt=gt+99},reprise:()=>{S.nextAt=gt+1.2},
  sorts:[['ecorce','Écorce',f('ecorce'),,1],['roses','Roses · épines',f('roses'),,1],['liane','Liane',f('liane'),,1],['sentier','Rage · sentier de ronces',f('sentier',{rage:1}),,1],
    ['masse','La masse (ceintures)',()=>{},,2],['racine','Ronce jetée',f('racine'),,2],['fouet','Fouet',f('fouet'),,2],['boule','Boule',f('boule'),,2]]}}
