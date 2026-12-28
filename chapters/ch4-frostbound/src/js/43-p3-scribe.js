/* ---------- P3 : le Scribe de givre, son pupitre, sa plume ---------- */
const SC4=(()=>{const {T,neige,brise,poly}=K4,kM=m=>Math.min(LB.dpr,m||1.8);
const pupi=()=>LB.cacheLayer(150,170,c=>{c.translate(-534,-282);const w=v=>T('bois',v);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(600,436,44,6,0,0,TAU);c.fill();poly(c,[[566,436],[628,436],[616,424],[578,424]],w(.42));poly(c,[[566,436],[628,436],[628,442],[566,442]],w(.12));c.fillStyle=w(.8);c.fillRect(566,435.4,62,1.3);
  for(const [y,q] of [[424,9],[404,7],[382,8],[356,7]])poly(c,[[600-q,y],[600+q,y],[600+q*.8,y-20],[600-q*.8,y-20]],w(.3));for(const [y,q] of [[424,9],[404,7],[382,8],[356,7]]){poly(c,[[600-q,y],[600-q*.3,y],[600-q*.24,y-20],[600-q*.8,y-20]],w(.66));c.fillStyle=w(.04);c.fillRect(600-q,y-.6,q*2,1.6)}
  poly(c,[[546,330],[644,296],[662,312],[562,349]],w(.36));poly(c,[[562,349],[662,312],[662,322],[562,359]],w(.16));poly(c,[[546,330],[562,349],[562,359],[546,340]],w(.52));for(let i=1;i<4;i++)brise(c,[[546+i*4,330+i*4.8],[644+i*4.4,296+i*4]],w(.2),1);brise(c,[[546,330],[644,296]],w(.92),1.8);brise(c,[[562,350],[662,313]],w(.72),1.2);
  /* la page du pupitre */
  poly(c,[[560,332],[632,306],[643,318],[572,345]],T('papier',.3));poly(c,[[560,330],[632,304],[643,316],[572,343]],T('papier',.74));poly(c,[[560,330],[596,317],[607,330],[572,343]],T('papier',.92));c.strokeStyle=T('encre',.14,.7);c.lineWidth=1.1;c.beginPath();for(let i=0;i<4;i++){c.moveTo(570+i*2.4,331+i*2.4);c.lineTo(596+i*2.4,321.6+i*2.4);c.moveTo(601+i*2.4,320+i*2.4);c.lineTo((626-((i*5)%3)*5)+i*2.4,310.8+((i*5)%3)*1.8+i*2.4)}c.stroke();
  poly(c,[[646,300],[658,296],[660,306],[648,310]],T('verre',.12));poly(c,[[646,300],[651,298.4],[652,308.6],[648,310]],T('verre',.6));
  neige(c,548,590,334,5,3,-1);for(let i=0;i<9;i++){const x=566+i*11,y=358-(x-562)*.37,l=7+((i*5)%4)*6;poly(c,[[x-2.4,y],[x+2.4,y-.8],[x+.3,y+l]],T('glace',.46));poly(c,[[x,y-.4],[x+2.4,y-.8],[x+.3,y+l]],T('glace',.9))}},{k:kM(1.8)});
const Q=cuve('pupitre',{pup:pupi},['p3','intro','outro']);
/* pli : croissant effilé ; os : phalange à trois tons, plus large à l'articulation */
const pli=(c,a,q,b,w,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(q[0]+w,q[1],b[0],b[1]);c.quadraticCurveTo(q[0]-w,q[1],a[0],a[1]);c.fill()};
const os4=(c,a,b,wa,wb,v)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,m=[(a[0]+b[0])/2,(a[1]+b[1])/2],w=Math.min(wa,wb)*.72,f=(k,o)=>{c.beginPath();c.moveTo(a[0]+nx*wa*k+o,a[1]+ny*wa*k);c.quadraticCurveTo(m[0]+nx*w*k+o,m[1]+ny*w*k,b[0]+nx*wb*k+o,b[1]+ny*wb*k);c.lineTo(b[0]-nx*wb,b[1]-ny*wb);c.quadraticCurveTo(m[0]-nx*w,m[1]-ny*w,a[0]-nx*wa,a[1]-ny*wa);c.closePath();c.fill()};c.fillStyle=T('os',v-.34);f(1,0);c.fillStyle=T('os',v);f(.25,0);c.fillStyle=T('os',Math.min(1,v+.3));f(-.45,0)};
const griffe=(c,a,m,e,v)=>{c.fillStyle=T('peau',.05);for(const q of [a,m]){c.beginPath();c.arc(q[0],q[1],2.9,0,TAU);c.fill()}os4(c,a,m,2.3,2,v);os4(c,m,e,2.1,1.1,v-.06);const u=.45,k=[lp(m[0],e[0],u),lp(m[1],e[1],u)],l=Math.hypot(e[0]-m[0],e[1]-m[1])||1,nx=-(e[1]-m[1])/l,ny=(e[0]-m[0])/l,t=[e[0]+(e[0]-m[0])/l*2.4,e[1]+(e[1]-m[1])/l*2.4];poly(c,[[k[0]+nx*1.9,k[1]+ny*1.9],[k[0]-nx*1.9,k[1]-ny*1.9],t],T('encre',.05))};
return{pli,os4,griffe,Q}})();
const S5=(()=>{const {R,poly,lisse,ligne,brise,forme,neige,glacons,lg}=K4,T=K4.T,kM=m=>Math.min(LB.dpr,m||1.8),rn=K4.rn||((s)=>{let a=s*9301+7;return()=>{a=(a*9301+49297)%233280;return a/233280}});
R.gel=['#080f2b','#122053','#234683','#4680b2','#86bfd8','#caeaee','#f8fdf5'];
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const mel=(a,b,u)=>a.map((p,i)=>[lp(p[0],b[i][0],u),lp(p[1],b[i][1],u)]);
/* rail au rang u (0..1) dans une famille de rails */
const rang=(L,u)=>{const n=L.length-1,i=Math.min(n-1,u*n|0);return mel(L[i],L[i+1],u*n-i)};
/* étoffe à plis : la famille L donne le tombé ; chaque pli a son creux, sa face claire (vers la fenêtre) et son arête ; l'ourlet finit en pointes, gagné par le givre */
function etoffe(c,L,n,o){const r=rn(o.seed),U=[0];for(let i=0;i<n;i++)U.push(U[i]+.6+r());for(let i=0;i<=n;i++)U[i]/=U[n]||1;
  const N=16,bd=(a,b,k0,k1,pt,col)=>{c.beginPath();for(let i=0;i<=N;i++){const q=bz(a,lp(k0,k1,i/N));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}if(pt){const A=bz(a,k1),Z=bz(b,k1);c.quadraticCurveTo(lp(A[0],Z[0],.42)+pt[0]*.2,lp(A[1],Z[1],.42)+pt[1]*.5,lp(A[0],Z[0],.55)+pt[0],lp(A[1],Z[1],.55)+pt[1]);c.quadraticCurveTo(lp(A[0],Z[0],.72)+pt[0]*.3,lp(A[1],Z[1],.72)+pt[1]*.3,Z[0],Z[1])}for(let i=N;i>=0;i--){const q=bz(b,lp(k0,k1,i/N));c.lineTo(q[0],q[1])}c.closePath();c.fillStyle=col;c.fill()};
  for(let i=0;i<n;i++){const a=rang(L,U[i]),b=rang(L,U[i+1]),m=(U[i]+U[i+1])/2,v=o.v(m)+(r()-.5)*.06,A=bz(a,0),Z=bz(a,1),g=(d0,d1,d2)=>lg(c,A[0],A[1],Z[0],Z[1],[[0,T('gel',v+d0)],[.55,T('gel',v+d1)],[1,T('gel',v+d2)]]),ge=o.gel==null?.3:o.gel,pt=o.pt?[(r()-.5)*4+(o.px||0),o.pt*(.5+r()*.8)]:null;
    const F=o.f==null?1:o.f*(1-.75*m);
    bd(a,b,0,1,pt,g(-.13,-.17,-.12+ge*.3));                                          /* creux */
    bd(mel(a,b,.02),mel(a,b,.70),0,1,pt&&[pt[0]*.6,pt[1]*.6],g(-.04,-.02,ge*.62));       /* corps du pli */
    bd(mel(a,b,.03),mel(a,b,.30),.03,1,pt&&[pt[0]*.4,pt[1]*.3],g(.03+.05*F,.04+.08*F,ge+.1*F));   /* face claire */
    if(F>.2){const e=mel(a,b,.035),k0=.03+r()*.2,k1=.5+r()*.45;c.beginPath();for(let j=0;j<=N;j++){const q=bz(e,lp(k0,k1,j/N)),w=1.2*Math.sin(Math.PI*j/N);j?c.lineTo(q[0]-w*.2,q[1]):c.moveTo(q[0],q[1])}for(let j=N;j>=0;j--){const q=bz(e,lp(k0,k1,j/N)),w=(o.ar||1.5)*Math.sin(Math.PI*j/N);c.lineTo(q[0]+w,q[1])}c.fillStyle=T('gel',Math.min(1,v+.2+.26*F),.9);c.fill()}}}
/* plume de glace : lame, tige, barbes entaillées ; (x,y) racine, a angle, l longueur, w demi-largeur, cb courbure */
function plumeG(c,A,w,v,seed){const r=rn(seed),N=26,ax=u=>bz(A,u),nm=u=>{const p=bz(A,Math.min(1,u+.01)),q=bz(A,Math.max(0,u-.01)),l=Math.hypot(p[0]-q[0],p[1]-q[1])||1;return[-(p[1]-q[1])/l,(p[0]-q[0])/l]},
  pr=u=>Math.pow(Math.sin(Math.PI*Math.min(1,.1+u*.9)),.55)*(1-.12*u),at=(u,k)=>{const q=ax(u),n=nm(u),d=w*pr(u)*k;return[q[0]+n[0]*d,q[1]+n[1]*d]},P=[],G=[];
  /* bord d'attaque (lisse, à gauche) et bord de fuite (barbes fendues) */
  for(let i=0;i<=N;i++)G.push(at(i/N,-.42));const F=[7+(r()*3|0),14+(r()*3|0),20+(r()*2|0)];for(let i=0;i<=N;i++){P.push(at(i/N,1));if(F.includes(i)){P.push(at((i-1.8)/N,.34));P.push(at((i+.4)/N,.98))}}
  const M=[...Array(N+1)].map((_,i)=>ax(i/N)),L=lg(c,A[0][0],A[0][1],A[3][0],A[3][1],[[0,T('glace',.1+v,.97)],[.5,T('glace',.3+v,.9)],[.85,T('glace',.6+v,.92)],[1,T('glace',.95,.97)]]),pf=forme([...P,...M.slice().reverse()]);
  c.fillStyle=L;c.fill(pf);c.save();c.clip(pf);for(let i=0;i<9;i++){const u=.08+i*.1+r()*.03,e=.03+r()*.035;poly(c,[ax(u),ax(u+e),at(Math.min(1,u+e+.13),1.1),at(Math.min(1,u+.13),1.1)],T('glace',i%2?.72+v:.16+v,.2+.2*r()))}c.restore();
  poly(c,[...G,...M.slice().reverse()],lg(c,A[0][0],A[0][1],A[3][0],A[3][1],[[0,T('glace',.3+v)],[.5,T('glace',.62+v)],[1,T('glace',1)]]));
  brise(c,G.slice(3),T('glace',1,.95),1.3);brise(c,P.slice(-9),T('glace',.95,.7),1);
  const K=[],Z=[];for(let i=0;i<=N;i++){const u=i/N,n=nm(u),q=ax(u),d=2.1*(1-u);K.push([q[0]-n[0]*d,q[1]-n[1]*d]);Z.push([q[0]+n[0]*d*.6,q[1]+n[1]*d*.6])}poly(c,[...K,...Z.reverse()],T('glace',.99))}
/* l'aile du dos : sept lames, de la plus basse à la plus haute (courbe, demi-largeur, clarté) */
const AILE=[[[[772,312],[820,322],[868,316],[912,290]],15,-.1],[[[774,300],[832,304],[888,280],[928,232]],18,-.06],[[[774,290],[836,282],[892,240],[924,172]],20,-.02],[[[770,280],[826,262],[880,206],[898,122]],21,.02],[[[764,270],[808,242],[852,180],[856,92]],20,.05],[[[756,262],[784,226],[814,168],[806,96]],17,.08],[[[748,256],[762,226],[776,180],[762,128]],13,.1]];
const BX=[566,70,390,390];   /* cadre du calque du corps */
const aile=()=>LB.cacheLayer(BX[2],BX[3],c=>{c.translate(-BX[0],-BX[1]);AILE.forEach((q,i)=>plumeG(c,...q,31+i*7))},{k:kM(1.8)});
/* souvenirs : un visage et une cloche, dessinés d'une lame à l'autre comme sur un vitrail ; calque à part, il respire */
const SX=[788,140,140,180];
const souv=(im,co)=>LB.cacheLayer(SX[2],SX[3],c=>{c.save();c.translate(-SX[0],-SX[1]);const f='rgba(232,250,247,.46)',L='#ffffff',en=(x,y,s,a,g)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);g();c.restore()};
  en(846,196,1.75,.34,()=>{const V=[[3,-17],[-5,-15],[-9,-8],[-8.4,-3],[-13,4],[-9.4,6],[-10,9],[-8,11],[-9,15],[-3,17],[0,23],[12,23],[10,12],[14,0],[11,-13]];lisse(c,V,1);c.fillStyle=f;c.fill();ligne(c,V.slice(0,11),L,1.7);ligne(c,V.slice(11),L,1.2);ligne(c,[[-6.6,-1.4],[-4,-.4],[-1.6,-1.6]],L,1.5);ligne(c,[[-7,-6],[-4,-7.4],[0,-6]],L,1.3)});
  en(858,262,1.5,.8,()=>{const K=[[-14,11],[-9,5],[-7.4,-8],[0,-15],[7.4,-8],[9,5],[14,11]];lisse(c,K);c.closePath();c.fillStyle=f;c.fill();ligne(c,K,L,1.8);brise(c,[[-14,11],[14,11]],L,1.8);ligne(c,[[-9,5],[0,6.6],[9,5]],L,.9);brise(c,[[0,12],[0,16]],L,2.4)});
  c.globalCompositeOperation='destination-in';c.drawImage(im,...BX);c.globalCompositeOperation='destination-out';c.drawImage(co,...BX);c.restore()},{k:kM(1.8)});
const LAN=[694,358];   /* la lanterne éteinte, à la ceinture */
const corps=()=>LB.cacheLayer(BX[2],BX[3],c=>{c.translate(-BX[0],-BX[1]);
  c.fillStyle='rgba(3,9,30,.55)';c.beginPath();c.ellipse(752,438,158,8,0,0,TAU);c.fill();
  /* robe du fond : le côté dans l'ombre, sous le giron */
  etoffe(c,[[[690,300],[700,350],[694,400],[690,438]],[[740,300],[752,350],[752,400],[752,438]],[[770,300],[790,350],[800,400],[812,436]]],4,{seed:3,v:u=>.2,pt:4,gel:.1,f:.2});
  /* cape : un seul arc, de la nuque à la traîne ; elle passe du bleu de nuit à la glace */
  etoffe(c,[[[708,246],[726,296],[716,372],[722,436]],[[720,238],[760,290],[752,380],[778,440]],[[734,232],[794,280],[782,372],[836,440]],[[746,230],[816,266],[808,360],[888,439]],[[746,226],[830,250],[822,352],[940,436]]],6,{seed:15,v:u=>.42-.16*u,pt:9,px:5,gel:.4,ar:2,f:.8});
  /* buste, puis la robe sur les genoux : la fenêtre la frappe de face */
  etoffe(c,[[[672,262],[664,290],[672,320],[672,352]],[[694,254],[692,290],[700,326],[700,356]],[[722,246],[730,290],[734,330],[730,360]]],3,{seed:21,v:u=>.3,gel:0,f:.3});
  etoffe(c,[[[640,346],[610,350],[610,392],[590,438]],[[664,340],[632,350],[636,396],[620,440]],[[694,336],[668,350],[668,396],[654,440]],[[722,338],[706,356],[702,400],[694,440]],[[744,344],[742,372],[734,404],[738,440]]],6,{seed:36,v:u=>.52-.2*u,pt:8,px:-3,gel:.4,ar:2.2,f:1});
  /* cuisses sous l'étoffe : le dessus prend la fenêtre */
  c.fillStyle=lg(c,622,0,724,0,[[0,T('gel',.86)],[.6,T('gel',.56)],[1,T('gel',.34)]]);c.beginPath();c.moveTo(618,364);c.quadraticCurveTo(622,340,650,336);c.quadraticCurveTo(690,328,724,336);c.quadraticCurveTo(690,344,660,348);c.quadraticCurveTo(634,352,618,364);c.fill();
  /* revers de la cape, liseré d'or ancien */
  {const A=[[706,250],[726,296],[716,372],[724,440]],P=[];for(let i=0;i<=18;i++)P.push(bz(A,i/18));brise(c,P.map(q=>[q[0]-3,q[1]]),T('gel',.03,.8),6);ligne(c,P,T('or',.36),3.6);ligne(c,P.map(p=>[p[0]-.8,p[1]]),T('or',.8),1.3)}
  /* ceinture, cordelière, lanterne éteinte */
  ligne(c,[[674,338],[694,345],[718,346]],T('gel',.04),7);ligne(c,[[674,336.6],[694,343.6],[718,344.6]],T('or',.5),3.4);ligne(c,[[674,335.6],[694,342.6],[712,343.6]],T('or',.84),1);
  brise(c,[[LAN[0],344],[LAN[0],LAN[1]-6]],T('or',.12),3.4);brise(c,[[LAN[0]-.6,344],[LAN[0]-.6,LAN[1]-6]],T('or',.62),1.4);
  c.save();c.translate(LAN[0],LAN[1]);const f=v=>T('fer',v);c.strokeStyle=f(.06);c.lineWidth=2.4;c.beginPath();c.arc(0,-2,5,Math.PI,TAU);c.stroke();poly(c,[[-11,3],[-3,-6],[3,-6],[11,3],[9,7],[-9,7]],f(.34));poly(c,[[-11,3],[-3,-6],[0,-6],[-1,7],[-9,7]],f(.7));poly(c,[[-9,7],[9,7],[7,31],[-7,31]],T('glace',.1));poly(c,[[-9,7],[-1,7],[-1,31],[-7,31]],T('glace',.4));poly(c,[[-6.6,9],[-4,9],[-3.8,25],[-5.4,25]],T('glace',.9));for(const x of [-8.6,0,8.6])brise(c,[[x,7],[x*.8,31]],f(.1),2);brise(c,[[-9,7],[-7.2,31]],f(.88),1);poly(c,[[-10,31],[10,31],[6,37],[-6,37]],f(.26));poly(c,[[-10,31],[10,31],[9,33],[-10,33]],f(.8));glacons(c,-7,7,36,13,5,4);c.restore();
  /* givre : la traîne se fige en longues lames couchées */
  for(const [x,y,a,l,w] of [[884,438,1.2,46,6],[862,440,.98,36,5],[902,440,1.38,44,5],[838,441,.74,24,4],[600,441,-1.1,26,4],[612,442,-.7,18,3.2]])K4.cristal(c,x,y,a,l,w,0);
  neige(c,582,650,443,6,21,-1);neige(c,720,800,444,6,23,-1);neige(c,826,930,443,7,29,-1);
},{k:kM(1.8)});
/* tête : capuchon en pointe, visage perdu dans l'ombre (nez et pommette) */
const TX=[610,136,200,150],OV='M654 196Q640 216 646 240Q650 260 672 268Q692 256 694 232Q694 206 678 194Q664 188 654 196Z';
/* ses traits : le vieil homme de son portrait du chapitre VII (nez busqué, œil bleu, lunette de copiste, sourcil blanc). La peau, l'œil, le sourcil et les rides viennent de LB.visage ; tourné vers son pupitre, il n'en montre que le côté proche, et le nez fait la silhouette.
   jour 0 : au combat, il lit sa page, perdu dans l'ombre du capuchon ; seuls le nez, la pommette, le bord de la lunette et un éclat dans l'œil prennent la lumière ; 1 : le visage revenu, yeux clos */
const VS={sk:[['#0b2044','#17395f','#2c5f88','#4f88ab','#7fb0c6','#b4d6da','#f2faee'],['#13294c','#2f5076','#557d9b','#86a9b9','#b9cfcf','#dfe8de','#fdf9e8']],hc:['#2b5580','#4c80a8','#7eaac6','#a9cbd9','#d0e6ea','#e8f4f0','#f8fcf1'],
  f:{jo:0,m:-1,k:1,ew:11,et:-.16,bi:-3,bh:-1,be:4,lw:11,lu:-1,lh:.8,os:1.8,sa:.001,bw:3.6,bv:.95,ag:1,iris:['#0f3357','#33688c','#8cc4e0'],lev:['#3d759c','#5f93b3','#17395f']},
  yeux:[{eh:6.2,ep:.42,gx:-.34,gy:.44},{eh:1,ep:1}],ombre:[[[650,222,656.5,224,[[0,'#fff'],[.45,'#6f8fb8'],[1,'#34548c']]],[652,210,650,222,[[0,'#2c4a82'],[1,'#fff']]],[694,240,660,232,[[0,'#1a2c62'],[1,'#fff']]]],[[656,192,660,214,[[0,'#3a5c8c'],[1,'#fff']]],[694,236,668,231,[[0,'#2c4c80'],[1,'#fff']]]]],
  profil:'M656 193Q648 198 646.5 208Q645.6 213 646.4 216Q649.6 219 648.6 222Q645 229 641.4 235Q637.6 241 637.8 244Q640 247.4 647 246.4Q648.4 250 648 262L690 284L702 236L690 190Z'};
const traits=(c,jour)=>{const V=LB.visage({sk:VS.sk[jour],hc:VS.hc,rn,blanc:'#dcecee',paupiere:'rgba(8,22,54,.5)',cils:'#0a1a3a',levre:'rgba(220,240,244,.2)'}),{sk,al}=V,P=d=>new Path2D(d);
  /* peint à part puis découpé d'un seul coup : un bord net, sans liseré */
  const im=LB.cacheLayer(80,90,c=>{c.translate(-630,-190);c.save();
  c.fillStyle=sk(.72);c.fillRect(620,180,90,110);
  c.save();c.translate(657.5,230.5);c.scale(.62,.71);V.visage(c,{...VS.f,...VS.yeux[jour]});c.restore();
  /* le nez busqué : son flanc, l'arête au jour, l'aile et la narine */
  c.fillStyle=sk(.66);c.fill(P('M640 214Q650 215 653.6 219.6Q652.6 229 654.6 237Q657.4 242 654.6 246.6Q646 250 634 248Z'));c.fillStyle=sk(.5);c.fill(P('M650.4 220Q653.2 219.4 653.6 221Q652.8 230 654.8 237.4Q657.4 242 654.6 246.6Q650 247.4 648.6 244Q652.4 240 649.4 233Q648.6 226 650.4 220Z'));
  c.fillStyle=sk(.97);c.fill(P('M640 216L649.4 220Q648.8 228 645.6 234Q644 240 640.6 243.6L634 244Z'));c.fillStyle=sk(.22);c.fill(P('M638 244.6Q643 244.4 646.4 243.4Q649 242.4 650.4 244.4Q649 247.6 644 247.6Z'));
  /* yeux clos : la paupière bombée, le pli, les cils en arc */
  if(jour){c.fillStyle=sk(.74);c.beginPath();c.ellipse(665.6,226,7.4,6,0,0,TAU);c.fill();c.fillStyle=sk(.94);c.beginPath();c.ellipse(664.6,225.2,5,3,0,0,TAU);c.fill();ligne(c,[[658.6,223.4],[664.6,220.8],[672,223.6]],sk(.4),.9);c.fillStyle=sk(.03);c.fill(P('M658.2 226Q664.4 231.4 673.2 225.2Q665.6 233.6 658.2 226Z'))}
  /* le sourcil, en broussaille, et le poil blanc de la tempe qui rejoint la barbe */
  for(const [L,w,v] of [[[[650,218],[657,213],[667,212.6],[677,218]],2.2,.5],[[[650,216.6],[656,212.4],[664,211.6],[672,214]],1.5,.9],[[[666,213.4],[673,213.4],[679,218.4]],1.2,.72],[[[684,218],[686.4,232],[683,246],[674,262]],2.6,.16],[[[681,222],[682.6,235],[679,248],[670,262]],2.5,.34],[[[678.4,229],[679,239],[675,250],[667,260]],1.9,.56]])V.fil(c,L,w,v);
  /* l'ombre du capuchon, par-dessus les traits */
  c.globalCompositeOperation='multiply';for(const [x0,y0,x1,y1,S] of VS.ombre[jour]){c.fillStyle=lg(c,x0,y0,x1,y1,S);c.fillRect(620,180,90,110)}c.globalCompositeOperation='source-over';
  /* ce que la lumière attrape : la pommette, un éclat dans l'œil */
  if(!jour){c.save();c.translate(663.5,239.6);c.rotate(-.2);c.scale(10.5,4.8);const g=c.createRadialGradient(-.25,-.1,0,0,0,1);for(const [k,v] of [[0,.8],[.35,.62],[.7,.2],[1,0]])g.addColorStop(k,al(sk(.7),v));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();c.fillStyle='#e9f6f6';c.beginPath();c.ellipse(661.8,226.2,1,1.1,0,0,TAU);c.fill()}
  c.restore();c.globalCompositeOperation='destination-in';c.fill(P(VS.profil));c.fill(P('M610 182L652 195L676 195Q688 206 692 218Q695 238 682 256Q672 264 658 270L610 290Z'))},{k:kM(1.8)});
  c.drawImage(im,630,190,80,90);LB.mem.zero(im);
  /* la lunette : cercle mince, plus épais du côté de l'ombre ; la branche file sous le capuchon */
  const L=(d,v,a)=>{c.fillStyle=T('or',v,a);c.fill(P(d),'evenodd')},e=(x,y,a,b)=>`M${x-a} ${y}A${a} ${b} 0 1 0 ${x+a} ${y}A${a} ${b} 0 1 0 ${x-a} ${y}Z`;
  L(e(665.4,226.4,8.4,9.2)+e(664.9,226,7,7.9),jour?.3:.2);L(e(665,226,7.9,8.8)+e(665.4,226.5,7.2,8),jour?.8:.3);if(!jour)L('M665.4 217.4Q656.6 218.4 657 227Q657.6 233.4 662.4 235Q658.8 231.6 658.6 226.4Q658.8 219.8 665.4 217.4Z',.86);
  brise(c,[[673.4,225],[684,221.6]],T('or',.14),1.7);brise(c,[[673.4,224.6],[681,222.2]],T('or',jour?.56:.26),.8)};
const tete=()=>LB.cacheLayer(TX[2],TX[3],c=>{c.translate(-TX[0],-TX[1]);
  const H=new Path2D('M650 192Q664 172 694 168Q730 166 760 152Q780 146 796 156Q780 160 768 176Q758 192 758 214Q760 238 742 258Q720 278 692 280Q668 280 654 266Q678 268 690 250Q698 230 692 210Q682 192 650 192Z');
  /* envers du capuchon */
  c.fillStyle=T('gel',.02);c.fill(new Path2D(OV));
  c.fillStyle=T('gel',.3);c.fill(H);c.save();c.clip(H);
  poly(c,[[650,188],[700,166],[770,150],[730,176],[704,204],[704,240],[690,262],[696,226],[680,196]],lg(c,650,0,740,0,[[0,T('gel',.72)],[1,T('gel',.42)]]));
  etoffe(c,[[[792,154],[690,170],[712,232],[664,274]],[[794,155],[716,176],[730,240],[680,284]],[[796,156],[742,176],[744,250],[704,290]],[[797,157],[762,176],[770,246],[744,290]]],4,{seed:44,v:u=>.5-.2*u,gel:.04,ar:2.4,f:.8});
  c.restore();
  traits(c,0);
  /* bord du capuchon : galon d'or ancien */
  {const G=[[652,192],[678,192],[694,212],[696,236],[686,258],[658,268]];ligne(c,G,T('gel',.05),8);ligne(c,G,T('or',.4),5);ligne(c,G.map(p=>[p[0]-1.2,p[1]-.6]),T('or',.8),1.7)}
  /* neige sur le capuchon */
  c.fillStyle=T('neige',.48);lisse(c,[[656,190],[672,175],[698,169],[730,166],[752,158],[748,168],[724,176],[700,180],[678,186]],1);c.fill();c.fillStyle=T('neige',.98);lisse(c,[[660,185],[676,173],[700,166],[730,163],[748,157],[728,170],[700,174],[680,179]],1);c.fill();
  glacons(c,774,794,160,16,8,6)},{k:kM(1.8)});
/* le visage revenu : les mêmes traits, au jour, yeux clos */
const visage=()=>LB.cacheLayer(80,90,c=>{c.translate(-630,-190);traits(c,1)},{k:kM(1.8)});
/* l'aile et le corps ne font qu'un calque ; les souvenirs, découpés entre les deux, en font un autre : cuits ensemble */
const dos=()=>{const A=aile(),C=corps(),so=souv(A,C),x=A.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(C,0,0);x.restore();LB.mem.zero(C);A.souv=so;return A};
const Q=cuve('scribe',{corps:c=>dos(c),pele:()=>pele(),tete:()=>tete(),visage:()=>visage()},['p3','outro']);
/* mèche : ruban effilé le long d'une courbe, trois tons, d'un seul geste */
function meche(c,p,w,v,g){const N=14,A=[],Z=[],M=[],K=[];for(let i=0;i<=N;i++){const k=i/N,q=bz(p,k),d=bz(p,Math.min(1,k+.02)),e=bz(p,Math.max(0,k-.02)),l=Math.hypot(d[0]-e[0],d[1]-e[1])||1,nx=-(d[1]-e[1])/l,ny=(d[0]-e[0])/l,W=w*Math.pow(Math.sin(Math.PI*(.22+.78*k)),.8);A.push([q[0]+nx*W,q[1]+ny*W]);Z.push([q[0]-nx*W,q[1]-ny*W]);M.push([q[0]-nx*W*.25,q[1]-ny*W*.25]);K.push([q[0]+nx*W*(1-.75*Math.sin(Math.PI*k)),q[1]+ny*W*(1-.75*Math.sin(Math.PI*k))])}
  poly(c,[...Z,...A.slice().reverse()],T(g,v-.34));poly(c,[...Z,...M.slice().reverse()],T(g,v+.0));poly(c,[...Z,...K.map((q,i)=>[lp(Z[i][0],M[i][0],.55*Math.sin(Math.PI*i/N)),lp(Z[i][1],M[i][1],.55*Math.sin(Math.PI*i/N))]).reverse()],T(g,Math.min(1,v+.24)))}
/* barbe : elle sort de l'ombre du capuchon, coule en S sur le bras et le giron, et finit en glace */
const BARBE=[[686,262,704,350,8,.3,1],[652,256,634,338,7,.36,1],[680,264,690,384,10,.46,0],[655,258,644,362,9,.6,0],[674,265,674,408,11,.62,0],[664,262,656,390,10,.76,0]];
function barbe(c,t,sl){BARBE.forEach((q,i)=>{const s=Math.sin(t*.8+i*.7)*2.4-sl*4,l=q[3]-q[1];meche(c,[[q[0],q[1]],[q[0]-13,q[1]+l*.36],[q[2]+17+s*.4,q[1]+l*.62],[q[2]-8+s,q[3]]],q[4],q[5],q[6]?'glace':'neige')})}
/* pèlerine : elle couvre l'épaule, le bras en sort */
const PX=[664,226,150,130];
const pele=()=>LB.cacheLayer(PX[2],PX[3],c=>{c.translate(-PX[0],-PX[1]);const L=[[[684,250],[680,272],[676,292],[676,306]],[[704,246],[708,276],[704,300],[706,326]],[[724,238],[746,268],[742,300],[748,336]],[[744,232],[782,254],[784,288],[794,320]]];
  c.save();c.translate(2,3);c.globalAlpha=.32;c.fillStyle='#040a22';c.beginPath();c.moveTo(684,250);c.quadraticCurveTo(676,280,676,306);c.quadraticCurveTo(712,338,748,336);c.quadraticCurveTo(774,332,794,320);c.quadraticCurveTo(784,262,744,232);c.fill();c.restore();
  etoffe(c,L,5,{seed:52,v:u=>.56-.24*u,pt:15,gel:.3,ar:2.2,f:1});c.fillStyle=T('neige',.5);lisse(c,[[738,232],[760,238],[782,258],[790,284],[778,268],[762,252],[744,244]],1);c.fill();c.fillStyle=T('neige',.98);lisse(c,[[738,230],[762,236],[782,255],[789,276],[774,260],[758,246],[744,239]],1);c.fill()},{k:kM(1.8)});
/* la main qui écrit : longue, osseuse ; pouce et index pincent la hampe, les autres doigts se replient. Repère : poignet à droite, plume en (-7,4) */
const doigt=(c,P,w,v)=>{for(let i=0;i<P.length-1;i++){c.strokeStyle='#050b22';c.lineWidth=w*2+1.1;c.lineCap='round';c.beginPath();c.moveTo(P[i][0],P[i][1]);c.lineTo(P[i+1][0],P[i+1][1]);c.stroke()}
  for(let i=0;i<P.length-1;i++)SC4.os4(c,P[i],P[i+1],w*(1-.16*i),w*(.86-.22*i),v);const a=P[P.length-2],b=P[P.length-1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;poly(c,[[b[0]-x*4-y*w*.7,b[1]-y*4+x*w*.7],[b[0]-x*4+y*w*.7,b[1]-y*4-x*w*.7],[b[0]+x*5,b[1]+y*5]],T('encre',.04))};
function paume(c){c.fillStyle='#050b22';lisse(c,[[18,-6],[6,-9],[-1,-5],[0,4],[7,8],[18,6]],1);c.fill();c.fillStyle=T('os',.42);lisse(c,[[17,-4.6],[6,-7.6],[.6,-4],[1.4,3],[7,6.4],[17,4.4]],1);c.fill();c.fillStyle=T('os',.8);lisse(c,[[16,-4.4],[6,-7.2],[1,-4],[4,-2.4],[10,-2]],1);c.fill()}
function mainDos(c){doigt(c,[[7,5],[0,14],[6,22]],1.9,.36);doigt(c,[[4,4],[-6,13],[-2,23]],2.1,.5)}
function mainDev(c){paume(c);doigt(c,[[2,2],[-10,8],[-9,18]],2.2,.62);doigt(c,[[1,-3],[-12,-7],[-17,5]],2.4,.8)}
return{mainDos,mainDev,LAN,barbe,meche,etoffe,bz,mel,BX,SX,TX,PX,Q}})();
const scribe=function(c,t,o){const T=K4.T,Q=S5.Q,sl=o.slump||0,warm=o.warm==null?1:o.warm,vein=o.vein==null?1:o.vein,br=Math.sin(t*1.1)*.9,g0=c.globalAlpha,B=S5.BX,X=S5.TX;
  c.drawImage(Q.corps,B[0],B[1],B[2],B[3]);c.globalAlpha=g0*(.82+.18*Math.sin(t*.9));c.drawImage(Q.corps.souv,...S5.SX);c.globalAlpha=g0;
  /* main lointaine, posée sur le bord du pupitre */
if(!GE3.loin(c)){K4.poly(c,[[622,300],[668,292],[672,330],[630,326]],T('gel',.16));K4.poly(c,[[622,300],[668,292],[668,300],[624,308]],T('gel',.5));K4.brise(c,[[622,300],[629,326]],T('or',.6),2.2);SC4.os4(c,[628,310],[618,307],4,3.6,.4);
  for(let i=3;i>=0;i--){const x=600+i*5.4,y=308-i*1.9;SC4.griffe(c,[x+13,y-3],[x+4,y-4],[x-1,y+6],.5+.06*i)}}
  const H=o.hand||[lp(580,618,o.w||0),lp(334,320,o.w||0)+Math.sin((o.w||0)*TAU*6)*1.2],rc=ez(cl((H[0]-612)/40))*ez(cl((304-H[1])/50));   /* la tête recule quand la main monte devant elle */
  const tt=f=>{c.save();c.translate(700+14*rc,250);c.rotate(-.16*sl+.13*rc+(o.tete||0));c.translate(-700,-250+sl*10+br);f();c.restore()};
  tt(()=>S5.barbe(c,t,sl));   /* la barbe coule derrière la manche et ressort sur le giron */
  /* bras qui écrit : épaule, coude bas, longue manche qui tombe en pointe */
  const qa=o.qa==null?-1.9:o.qa,sh=[722,272+br*.4],el=[lp(sh[0],H[0],.38)+16,lp(sh[1],H[1],.5)+34],ux=H[0]-el[0],uy=H[1]-el[1],ul=Math.hypot(ux,uy)||1,wr=[H[0]-ux/ul*21,H[1]-uy/ul*21],pd=48+Math.sin(t*.9)*3,sw=Math.sin(t*.9+.6)*3,m=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)];
  const haut=[[sh[0]-10,sh[1]-20],[el[0]-26,el[1]-34],[lp(el[0],wr[0],.5),lp(el[1],wr[1],.5)-15],[wr[0]+1,wr[1]-9]],bas=[[sh[0]+26,sh[1]+6],[el[0]+30,el[1]+16],[lp(el[0],wr[0],.35)+8,lp(el[1],wr[1],.35)+pd*.7],[wr[0]+26+sw,wr[1]+pd]];
  /* manche : fond sombre, trois grands plis, arête froide */
  const fil=(a,b)=>{c.beginPath();c.moveTo(a[0][0],a[0][1]);c.bezierCurveTo(a[1][0],a[1][1],a[2][0],a[2][1],a[3][0],a[3][1]);c.lineTo(b[3][0],b[3][1]);c.bezierCurveTo(b[2][0],b[2][1],b[1][0],b[1][1],b[0][0],b[0][1]);c.closePath()};
  const manche=()=>{c.save();c.translate(2,4);fil(haut,bas);c.fillStyle='rgba(4,10,34,.38)';c.fill();c.restore();
  fil(haut,bas);c.fillStyle=T('gel',.2);c.fill();
  [[0,.2,.76],[.2,.42,.6],[.42,.62,.48],[.62,.84,.36]].forEach(([a,b,v],i)=>{const A=S5.mel(haut,bas,a),Z=S5.mel(haut,bas,b),M=S5.mel(haut,bas,lp(a,b,.72));Z[3]=[Z[3][0]-2,Z[3][1]+3];fil(A,M);c.fillStyle=T('gel',v);c.fill();const E=S5.mel(haut,bas,a+.012),F=S5.mel(haut,bas,a+.06);F[0]=E[0];F[3]=E[3];fil(E,F);c.fillStyle=T('gel',Math.min(1,v+.3));c.fill()});
  /* ouverture de la manche : doublure noire d'encre, galon, pointe givrée */
  {const a=haut[3],b=bas[3],q=[lp(a[0],b[0],.5)-11,lp(a[1],b[1],.5)+2],p=[lp(a[0],b[0],.5)+9,lp(a[1],b[1],.5)-3];c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(q[0],q[1],b[0],b[1]);c.quadraticCurveTo(p[0],p[1],a[0],a[1]);c.fillStyle='#050b22';c.fill();
    SC4.os4(c,[wr[0]+8,wr[1]+4],[H[0]+4,H[1]],4.4,3.4,.6);
    c.lineCap='round';for(const [col,W,d] of [[T('or',.36),4,0],[T('or',.8),1.4,-1]]){c.strokeStyle=col;c.lineWidth=W;c.beginPath();c.moveTo(a[0]+d+3,a[1]+1);c.quadraticCurveTo(p[0]+d,p[1],b[0]+d,b[1]-1);c.stroke()}
    for(let i=0;i<4;i++){const e=S5.bz(bas,1-i*.075);K4.poly(c,[[e[0]-2.4,e[1]-1.5],[e[0]+2.4,e[1]-1.5],[e[0]+.4,e[1]+14-i*2.6]],T('glace',.86))}}
  /* l'encre remonte de la plume vers le cœur ; des grains pâles redescendent */
  if(vein>0){c.globalAlpha=g0*vein;for(let k=0;k<3;k++){const A=S5.mel(haut,bas,.14+k*.16);K4.ligne(c,[[H[0]+5,H[1]-3+k*2.6],A[3],S5.bz(A,.72),S5.bz(A,.45-.06*k),S5.bz(A,.24+.05*k)],T('encre',.02),2.3-k*.45)}const K=BOSS_T.vein,A=S5.mel(haut,bas,.22);for(let i=0;i<K.n;i++){const u=(t*K.v+i/K.n)%1,p=u<.3?m([S5.LAN[0],S5.LAN[1]],A[0],u/.3):u<.86?S5.bz(A,(u-.3)/.56):m(A[3],H,(u-.86)/.14);c.fillStyle='#e8f8f2';c.beginPath();c.arc(p[0],p[1],1.5,0,TAU);c.fill()}c.globalAlpha=g0}
  };manche();{const p=S5.PX;c.drawImage(Q.pele,p[0],p[1],p[2],p[3])}
  /* tête : elle respire à peine, sl la laisse tomber ; la barbe la suit */
  tt(()=>{c.drawImage(Q.tete,X[0],X[1],X[2],X[3]);if(o.face>0){c.globalAlpha=g0*o.face;c.drawImage(Q.visage,630,190,80,90);c.globalAlpha=g0}
    if(warm>0)K4.brise(c,[[638,244],[649,245.6],[656,250]],'rgba(255,196,124,'+.75*warm+')',1.6);
    /* le haut de la barbe passe devant le galon : moustache courte, mèches du menton */
    const s=Math.sin(t*.8)*1.2;S5.meche(c,[[684,262],[688,274],[684+s,290],[674+s,304]],5,.42,'neige');S5.meche(c,[[672,255],[680,266],[680+s,286],[666+s,310]],6.4,.62,'neige');S5.meche(c,[[652,252],[643,262],[644+s,282],[634+s,300]],5,.6,'neige');S5.meche(c,[[660,250],[660,266],[664+s,290],[648+s,316]],8,.84,'neige');
    S5.meche(c,[[666,252],[652,246],[643,252],[637,264]],3,.98,'neige')})
  /* main et plume : toujours devant */
  if(o.tete!=null){const k=ez(cl((306-H[1])/34));if(k>0){c.save();c.beginPath();c.moveTo(540,120);c.lineTo(694,120);c.lineTo(692,246);c.quadraticCurveTo(680,280,680,312);c.lineTo(684,460);c.lineTo(540,460);c.clip();c.globalAlpha=g0*k;manche();c.globalAlpha=g0;c.restore()}}const an=Math.atan2(-uy,-ux)*.55;c.save();c.translate(H[0]+4,H[1]-1);c.rotate(an);c.scale(1.12,1.12);S5.mainDos(c);c.restore();if(o.quill!==false)quill(c,H[0]-4,H[1]+3,qa,1,{eye:o.eye});c.save();c.translate(H[0]+4,H[1]-1);c.rotate(an);c.scale(1.12,1.12);S5.mainDev(c);c.restore();
  if(o.w!=null&&!o.hand)K4.brise(c,[[580,337],[H[0]-4,H[1]+4]],T('encre',.05),1.6)};
