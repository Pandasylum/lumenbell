/* ---------- scène du menu du Chapitre III (planche docs/planches/hub-menus.html), scène commune LB.menuScene (shared/js/34-menu-scene.js) ----------
   Même composition (Veilleur à gauche, lune à droite, ramure devant elle). Lune, forêt, arbres, feuillage et village : les pièces du décor de la phase I (DV.pieces) ;
   la bête : le masque du Bois-Sourd (BN.masque), le même qu'en phase III, à contre-jour.
   Source froide : la lune basse, derrière la ramure ; elle prend le flanc des troncs, la voie dallée et la brume. Source chaude : la lanterne. */
LB.menuScene('mScene',A=>{const {TAU,cl,lp,rn,mk,lg,poly,B,css,ramp}=LB.vol;
const L=[742,184,118],GY3=432,HZ=372,VP=[560,HZ],NEAR=540,FAR=418;
const EC=['#07141a','#0e232b','#1a363c','#33575a','#6b8c7c','#c4d0a8'],FE=['#08171d','#122b2d','#1f4540','#396450','#74936a','#c8d6a0'],DAL=['#0a1a21','#1a343a','#2d4f50','#4c6d64','#86987c','#d2cf9f'];
let ciel,bois=[],ram,sol,avant,br,chaud,vx=150,herbes=[],Mo=[];
const ff=y=>(y-HZ)/(NEAR-HZ),gx=(X,y)=>VP[0]+(X-VP[0])*ff(y);
function branche(c,P,w,R,s){const N=14,q=(k,u)=>{const v=1-u;return v*v*P[0][k]+2*v*u*P[1][k]+u*u*P[2][k]},a=[],b=[];for(let i=0;i<=N;i++){const u=i/N,e=.01,dx=q(0,Math.min(1,u+e))-q(0,Math.max(0,u-e)),dy=q(1,Math.min(1,u+e))-q(1,Math.max(0,u-e)),l=Math.hypot(dx,dy)||1,h=w*(1-u*.86)*(1+.12*Math.sin(i*2.3));a.push([q(0,u)-dy/l*h,q(1,u)+dx/l*h]);b.push([q(0,u)+dy/l*h,q(1,u)-dx/l*h])}poly(c,a.concat(b.slice().reverse()),css(ramp(R,.15)));const lum=a[7][1]>b[7][1]?a:b;c.strokeStyle=css(ramp(R,.7),.8);c.lineWidth=Math.max(.8,w*.2);c.lineCap='round';c.beginPath();lum.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}
/* rangées de dalles de la voie, en fuite vers les ruines */
const RG=[FAR,422,427.5,435,445.5,460,480,508,548];
function dalles(cb){for(let j=0;j<RG.length-1;j++){const n=6;for(let i=-9;i<14;i++){const o=(j%2)*.5,a=(i+o)/n,b=(i+1+o)/n,X=u=>lp(250,650,u);cb([[gx(X(a),RG[j]),RG[j]],[gx(X(b),RG[j]),RG[j]],[gx(X(b),RG[j+1]),RG[j+1]],[gx(X(a),RG[j+1]),RG[j+1]]],a,j,i)}}}
/* l'ombre de la bête : part de peinture qui se devine, puis hauteurs (sous le front) où la brume la prend et où elle disparaît */
const OMB={matiere:.05,brume:[26,74],fond:[36,80]};
const build=()=>DV.pieces(1,peindre);
function peindre(C,D){const E=A.E;const kw=cl(E/120);vx=lp(168,22,kw);L[1]=184-44*kw;bois=[];const x0=-E-20,w=1000+2*E,xe=x0+w;
  ciel=A.calque(c=>{c.fillStyle=lg(c,0,0,0,432,C.sky);c.fillRect(x0,0,w,440);B(c,null,[x0,10,w,130],30,'rgba(120,180,190,.05)',41,-.05,260,16);B(c,null,[x0,130,w,130],34,'rgba('+C.brume+',.05)',43,-.05,240,13);B(c,null,[x0,230,w,110],28,'rgba('+C.rim+',.07)',47,-.03,220,9);
    const r=rn(5);for(let i=0;i<130;i++){const x=x0+r()*w,y=r()*r()*230;if(Math.hypot(x-L[0],y-L[1])<L[2]*1.04)continue;c.fillStyle='rgba(240,242,222,'+(.12+r()*.55)+')';c.fillRect(x,y,r()<.9?1:1.8,1)}
    D.lune(c,...L);
    const bk=(x,y,w,h,s,T)=>LB.da.banc(c,x,y,w,h,s,...T,L);bk(-60,206,260,46,31,C.cl);bk(300,262,330,76,11,C.cl2);bk(560,300,250,60,29,C.cl2);bk(930,300,320,80,23,C.cl2);
    const br=(y0,y1,a)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+','+a+')']]);c.fillRect(x0,y0,w,y1-y0)};
    D.foret(c,346,36,3,C.r1,{pas:15,k:3,lu:.55,x0,x1:xe});br(320,376,.5);D.foret(c,370,44,8,C.r2,{pas:20,k:3.4,lu:.45,x0,x1:xe});br(346,400,.4);
    /* le village, au loin : les maisons du parvis, deux fenêtres allumées */
    [[20,378,18],[56,384,23],[92,374,17],[130,388,24],[172,380,19],[212,392,21]].forEach((q,i)=>{const X=q[0]-E*.45;D.maison(c,[X,q[1],q[2]],i);if(i%2){c.fillStyle='#ffc874';c.fillRect(X-1.6,q[1]-q[2]*.3-2.2,3.2,4.4)}});br(376,424,.45);D.foret(c,406,28,13,C.r3,{pas:24,pin:.35,k:4,lu:.42,x0,x1:xe});br(384,434,.4);
  {const g=c.createRadialGradient(0,0,.28,0,0,1);g.addColorStop(0,'rgba(8,28,40,.5)');g.addColorStop(1,'rgba(8,28,40,0)');c.save();c.translate(480,200);c.scale(300,170);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}   /* nuit douce derrière le titre, comme au Chapitre I */
  },{y0:0,y1:440});
  /* rangs d'arbres dans la brume : les mêmes fûts, fourches et contreforts que dans le combat. [x, largeur, penchant] */
  const plan=(R,base,T,o)=>bois.push(A.calque(c=>{R.forEach(([x,q,l],i)=>D.arbre(c,x,q,base,l,T,{nb:3,pa:i%2,...o}));
    /* même nuit douce sur les fûts, sinon leurs arêtes claires passent dans le titre */
    const g=c.createRadialGradient(0,0,.35,0,0,1);g.addColorStop(0,'rgba(8,28,40,.5)');g.addColorStop(1,'rgba(8,28,40,0)');c.globalCompositeOperation='source-atop';c.translate(480,204);c.scale(270,128);c.fillStyle=g;c.fillRect(-1,-1,2,2)},{y1:440,k:1.25}));
  const T0=[[214,8,-.05],[276,9,.06],[352,6,-.04],[424,8,.04],[508,6,.03],[570,8,-.04],[884,8,.04],[846,6,-.04]],T1=[[238,20,.05],[392,16,-.04],[596,15,-.05],[872,18,.04],[-20,19,.05]];if(E>30){T0.push([-60,8,.05],[1010,8,-.05],[-100,7,-.04]);T1.push([1006,19,.05],[-104,18,-.04])}
  plan(T0,418,C.wA,{rim:.34,vei:4,w:1});plan(T1,432,C.wB,{rim:.5,vei:9,n:[[.52,.2]]});
  /* la bête : le masque du combat réduit à son ombre, bordée de lune ; sous les yeux, la brume a tout pris */
  {const S=A.S,X0=534,W0=420,H0=400,e=mk(W0*S,H0*S),q=e.getContext('2d'),X=L[0],Y=252-44*kw;q.scale(S,S);q.translate(X-X0,Y);q.lineCap=q.lineJoin='round';BN.masque(q);
    const o=A.lisere(e,'#0a1c22','#f4ecc2',1.5*S,-1.2*S,.62),z=o.getContext('2d');z.globalCompositeOperation='source-atop';z.globalAlpha=OMB.matiere;z.drawImage(e,0,0);z.globalAlpha=1;z.setTransform(S,0,0,S,-X0*S,0);
    z.fillStyle=lg(z,0,Y+OMB.brume[0],0,Y+OMB.brume[1],[[0,'rgba(104,138,120,0)'],[1,'rgba(104,138,120,.8)']]);z.fillRect(X0,Y,W0,140);z.globalCompositeOperation='destination-in';z.fillStyle=lg(z,0,Y+OMB.fond[0],0,Y+OMB.fond[1],[[0,'#000'],[1,'rgba(0,0,0,0)']]);z.fillRect(X0,0,W0,H0);
    ram={e:o,x:X0,y:0,w:W0,h:H0,X,Y};
    /* mousse pendue aux andouillers, elle se balance */
    const r=rn(4);Mo=[];for(const s of[-1,1])for(const [f,l] of [[.34,24],[.5,34],[.63,22],[.8,28]]){const u=f,v=1-u;Mo.push([v*v*(X+s*17)+2*v*u*(X+s*135)+u*u*(X+s*95),v*v*(Y-4)+2*v*u*(Y-71)+u*u*(Y-203),l*(.8+r()*.4),r()*6])}}
  /* sol : sous-bois, voie dallée en fuite, murets */
  sol=A.calque(c=>{const r=rn(29);c.fillStyle=lg(c,0,404,0,548,[[0,'#4a6f62'],[.14,'#1f3d3d'],[1,'#07151b']]);c.fillRect(x0,408,w,150);B(c,null,[x0,410,w,130],150,css(FE[3],.32),61,.03,60,5);B(c,null,[x0,414,w,130],130,'rgba(4,10,8,.4)',67,.03,70,7);
    /* murets écroulés, de part et d'autre, face et dessus */
    const mur=(xa,xb,y,h,s)=>{const q=rn(s),n=Math.round((xb-xa)/15);for(let j=0;j<3;j++)for(let i=0;i<n;i++){const X=lp(xa,xb,(i+(j%2)*.5)/n),W1=(xb-xa)/n-1,Y=y-j*h/3,k=1-Math.min(1,Math.abs(X-L[0])/520);if(j===2&&q()<.45||j===1&&q()<.12)continue;c.fillStyle=css(ramp(DAL,.26+.24*k+(q()-.5)*.12));c.beginPath();c.roundRect(X,Y-h/3+.6,W1,h/3-1,2);c.fill();c.fillStyle=css(ramp(DAL,.62+.3*k),.8);c.fillRect(X+1,Y-h/3+.4,W1-2,1.2);if(q()<.3){c.fillStyle=css(FE[3],.8);c.beginPath();c.ellipse(X+W1*.5,Y-h/3+1,W1*.45,2,0,0,TAU);c.fill()}}};
    mur(x0,382,424,21,3);mur(672,xe,424,21,8);
    /* deux piles de porte, au bout de la voie */
    for(const X of [488,604]){poly(c,[[X-15,424],[X-14,376],[X+14,376],[X+15,424]],css(ramp(DAL,.24)));poly(c,[[X+4,424],[X+4,376],[X+14,376],[X+15,424]],css(ramp(DAL,.5)));for(let y=386;y<424;y+=10){c.fillStyle='rgba(6,12,9,.55)';c.fillRect(X-15,y,30,1.1);c.fillRect(X-6+(y*7)%14,y-10,1,10)}poly(c,[[X-19,376],[X-16,369],[X+16,369],[X+19,376]],css(ramp(DAL,.66)));c.fillStyle=css(DAL[5],.7);c.fillRect(X-16,368.6,32,1.4);c.fillStyle=css(FE[3],.9);c.beginPath();c.ellipse(X-6,370,9,2.4,0,0,TAU);c.fill()}
    dalles((p,a,j,i)=>{const hors=a<-.02||a>.98;if(hors&&r()<.62)return;const xm=(p[0][0]+p[2][0])/2,ym=(p[0][1]+p[2][1])/2,ch=lp(L[0]-60,470,ff(ym)),k=1-Math.min(1,Math.abs(xm-ch)/(210+ff(ym)*230)),v=.29+.58*k*k*(1-ff(ym)*.35)+(r()-.5)*.14-(hors?.06:0),q=.6+j*.32,b=1-ff(ym)*.25;
      const u=[[p[0][0]+q,p[0][1]+q*.4],[p[1][0]-q,p[1][1]+q*.4],[p[2][0]-q*1.2,p[2][1]-q*.7],[p[3][0]+q*1.2,p[3][1]-q*.7]];if(r()<.25){const g=r()<.5?0:1;u[g]=[lp(u[g][0],u[1-g][0],.14),lp(u[g][1],u[3-g][1],.12)]}
      poly(c,u.map(z=>[z[0],z[1]+q*1.3]),'rgba(4,9,7,.85)');poly(c,u,css(ramp(DAL,v*b)));c.strokeStyle=css(ramp(DAL,v+.3),.8);c.lineWidth=.8+j*.16;c.beginPath();c.moveTo(...u[0]);c.lineTo(...u[1]);c.stroke();
      const P=new Path2D();u.forEach((z,n)=>n?P.lineTo(...z):P.moveTo(...z));P.closePath();B(c,P,[Math.min(u[0][0],u[3][0]),u[0][1],u[1][0]-u[0][0],u[2][1]-u[0][1]],3,css(ramp(DAL,v+.14),.4),Math.abs(i*31+j*7)+5,.02,14+j*8,1+j*.5);if(r()<.26){c.fillStyle=css(ramp(FE,.42+.2*k),.75);c.beginPath();c.ellipse(lp(u[0][0],u[1][0],r()),lp(u[0][1],u[2][1],r()),6+j*4,1.4+j*.9,0,0,TAU);c.fill()}});
    c.fillStyle=lg(c,0,466,0,548,[[0,'rgba(4,9,7,0)'],[1,'rgba(4,9,7,.7)']]);c.fillRect(x0,460,w,90)},{y0:360,y1:548});
  /* premier plan : gros troncs, racines, houppiers */
  avant=A.calque(c=>{const g=-E*1.22,d=E*1.02;branche(c,[[20+g,168],[120+g,128],[206+g,152]],9,EC,1);branche(c,[[116+g,138],[134+g,122],[158+g,116]],3.6,EC,1);branche(c,[[930+d,136],[840+d,96],[772+d,64]],10,EC,-1);branche(c,[[850+d,102],[830+d,120],[806+d,124]],4,EC,-1);branche(c,[[930+d,222],[868+d,214],[838+d,236]],7,EC,-1);
    D.bois(c,[[20,-20,78],[28,120,70],[20,250,74],[28,380,88],[24,452,120],[18,482,180]].map(q=>[q[0]+g,q[1],q[2]]),24,C.fg,{seed:71,rim:.45,vei:34,w:1.8,s:1});D.noeud(c,28+g,206,8,12,C.fg);
    D.bois(c,[[938,-20,96],[934,90,104],[940,210,102],[942,320,112],[940,400,132],[936,476,196]].map(q=>[q[0]+d,q[1],q[2]]),26,C.fg,{seed:61,rim:.8,vei:44,w:2.2,s:1});D.noeud(c,932+d,214,8,12,C.fg);
    /* racine qui traverse, à droite */
    for(const [P,w1] of [[[[980+d,452],[800+d*.6,462],[690+d*.4,500]],11],[[[980+d,470],[860+d*.6,500],[760+d*.4,536]],13],[[[-20+g,458],[90+g*.6,470],[150+g*.4,500]],10]]){c.save();c.translate(0,5);c.globalAlpha=.6;branche(c,P,w1*1.05,['#030605','#030605','#030605','#030605','#030605','#030605']);c.restore();branche(c,P,w1,EC,1)}
    /* champignons en étagère */
    for(const [x,y,s] of [[44+g,232,1],[45+g,262,.75],[52+g,330,1.1]]){c.fillStyle='#223026';c.beginPath();c.ellipse(x,y+2,15*s,4*s,0,0,TAU);c.fill();c.fillStyle='#9db58a';c.beginPath();c.ellipse(x,y,15*s,3.4*s,0,Math.PI,TAU);c.fill();c.fillStyle='#d6e4b6';c.fillRect(x-13*s,y-1,26*s,1)}
    /* feuillage : la voûte du combat, plus haute pour laisser le ciel au titre */
    const V=[[150+g,-4,130,44],[350,-14,130,38],[600,-24,110,34],[20+g,26,124,64],[836+d,-4,120,42],[944+d,26,130,66]];if(E>30)V.push([-60,-8,130,42],[720,-24,110,28],[900,-8,120,40]);V.forEach((q,i)=>D.touffe(c,...q,900+i*13,i<3?C.lb:C.lf,8,i<3?7:8,{c:.75}))},{y0:0,y1:548,k:1.25});
  {const r=rn(44);herbes=[];for(let i=0;i<46;i++){const u=Math.pow(r(),.8),y=426+u*106,s=r()<.5?-1:1,X=gx(s<0?250:650,y)+s*(r()*r()*340-10*ff(y));if(X<-E-10||X>970+E)continue;herbes.push([X,y,(7+u*20)*(.7+r()*.6),r()*6,r()<.3])}herbes.sort((a,b)=>a[1]-b[1])}
  {const x=vx+54,R=200,C=['rgba(255,208,128,.46)','rgba(240,176,104,.28)','rgba(200,142,88,.15)'];chaud=A.calque(c=>{dalles((p,a)=>{if(a<-.02||a>.98)return;for(let i=0;i<2;i++){const m=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)],u=[m(p[0],p[1],i/2),m(p[0],p[1],(i+1)/2),m(p[3],p[2],(i+1)/2),m(p[3],p[2],i/2)],d=Math.hypot(((u[0][0]+u[2][0])/2-x)/R,((p[0][1]+p[2][1])/2-440)/72);if(d<.95)poly(c,u,d<.36?C[0]:d<.66?C[1]:C[2])}});c.beginPath();c.moveTo(-500,FAR);c.lineTo(gx(250,FAR),FAR);c.lineTo(gx(250,548),548);c.lineTo(-500,548);c.closePath();c.clip();const r=rn(37);for(const [q,k,n] of [[.95,2,34],[.68,2,30],[.42,1,26]]){c.fillStyle=C[k];c.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU,z=q*(.88+r()*.16);c.lineTo(x+Math.cos(a)*R*z*.9,442+Math.sin(a)*42*z)}c.closePath();c.fill()}B(c,null,[x-150,FAR+4,300,56],60,'rgba(255,206,130,.16)',39,.02,34,2.6)},{x0:x-R-10,x1:x+R+10,y0:FAR,y1:540,k:1})}
  br=A.brume('196,212,168',3,420,66,14,.3)}
const YB=[[322,384,.5],[452,396,.42],[540,388,.45],[650,396,.5],[806,390,.5],[150,382,.4]];
function regard(c,x,y,s,e,d){if(e<=.01)return;for(const g of[-1,1]){c.save();c.translate(x+g*(d||14)*s,y);c.scale(g*s,s*(.25+.75*e));c.rotate(.16);c.globalAlpha=Math.min(1,e*1.2);for(const [k,col] of [[1.35,'#4b6a2a'],[1,'#b9cf5a'],[.55,'#f6ffce']]){c.fillStyle=col;c.beginPath();c.moveTo(-9*k,2*k);c.quadraticCurveTo(0,-7.4*k,10*k,-3*k);c.quadraticCurveTo(2*k,5*k,-9*k,2*k);c.fill()}c.restore()}c.globalAlpha=1}
function draw(c,t,R){const E=A.E,o=R?0:Math.sin(t*.13)*5,p=A.pose,e=R?1:A.oeil(t+1.5);
  p(ciel,o*.1);if(!R)DK3(c,t);p(bois[0],o*.28);A.file(br,t,316,6,3,.5,11);
  /* la bête : elle respire, tourne à peine la tête */
  {const a=R?0:Math.sin(t*.31)*.014+Math.sin(t*.11+1)*.01,re=R?0:Math.sin(t*.8)*1.5;c.save();c.translate(ram.X+o*.36,ram.Y+70);c.rotate(a);c.translate(-ram.X,-ram.Y-70+re);
    c.drawImage(ram.e,ram.x,ram.y,ram.w,ram.h);
    c.lineCap='round';for(const [x,y,l,f] of Mo){const b=R?0:Math.sin(t*.9+f)*3.4;for(const [d,w,col] of [[0,2.2,'#0f2326'],[1.6,1.1,'#4a6a4c']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x+d,y);c.quadraticCurveTo(x+d+b*.3,y+l*.5,x+d+b,y+l*(d?.8:1));c.stroke()}}
    regard(c,ram.X,ram.Y+27,1,e,17);c.restore()}
  A.file(br,t,308,-8,3,.62,17);p(bois[1],o*.45);
  YB.forEach((y,i)=>regard(c,y[0]+o*.4,y[1],y[2],.85*(R?1:A.oeil(t*.9+i*3.1+1.4))));
  A.file(br,t,352,10,4,.6,23);c.save();c.translate(o*.8,0);p(sol);
  c.globalAlpha=R?1:.93+.07*Math.sin(t*5.1)*Math.sin(t*3.3+1);p(chaud);c.globalAlpha=1;
  const brin=(q)=>{const [x,y,h,f,fl]=q,b=R?0:Math.sin(t*1.3+f+x*.012)*h*.16;for(let i=-2;i<=2;i++){const X=x+i*h*.17,H1=h*(1-Math.abs(i)*.16),d=i*h*.2+b;c.fillStyle=i>0?'#4d7142':i<0?'#182b1e':'#2c4a30';c.beginPath();c.moveTo(X-h*.06,y);c.quadraticCurveTo(X+d*.2,y-H1*.6,X+d,y-H1);c.quadraticCurveTo(X+d*.4+h*.05,y-H1*.5,X+h*.07,y);c.fill()}if(fl){c.fillStyle='#dfe9b8';c.beginPath();c.arc(x+b,y-h-1,h*.05+.7,0,TAU);c.fill()}};
  let i=0;for(;i<herbes.length&&herbes[i][1]<GY3+4;i++)brin(herbes[i]);
  c.fillStyle='rgba(3,9,7,.5)';c.beginPath();c.moveTo(vx-24,GY3);c.quadraticCurveTo(vx,GY3-5,vx+22,GY3);c.lineTo(vx-24,GY3+32);c.lineTo(vx-100,GY3+32);c.closePath();c.fill();c.beginPath();c.ellipse(vx-2,GY3+1,32,4.6,0,0,TAU);c.fill();
  LB.drawWatcher(c,vx,GY3,'idle',t,{glow:.45,breath:!R});for(;i<herbes.length;i++)brin(herbes[i]);c.restore();
  A.file(br,t,424,13,3,.34,37);p(avant,o*1.35);
  /* feuilles qui tombent, lucioles */
  if(!R){const r=rn(63);for(let j=0;j<9;j++){const v=((t/(11+r()*6)+r())%1),x=-E+r()*(960+2*E)+Math.sin(t*.8+j*2)*26+v*60,y=30+v*430,z=3.2+r()*2.6;c.save();c.translate(x,y);c.rotate(Math.sin(t*1.1+j)*1.1+j);c.scale(1,.35+.65*Math.abs(Math.sin(t*1.7+j*1.3)));c.globalAlpha=Math.min(1,v*8,(1-v)*6);c.fillStyle=j%3?'#5f7f45':'#a7a45a';c.beginPath();c.moveTo(-z*1.5,0);c.quadraticCurveTo(0,-z,z*1.5,0);c.quadraticCurveTo(0,z,-z*1.5,0);c.fill();c.restore()}
    for(let j=0;j<11;j++){const f=.3+r()*.5,x=-E+r()*(960+2*E)+Math.sin(t*f+j*3)*34,y=330+r()*170+Math.sin(t*f*1.4+j)*16,a=Math.max(0,Math.sin(t*(.6+f)+j*2.3));if(a<.02)continue;c.globalAlpha=a*.3;c.fillStyle='#c9df7a';c.beginPath();c.arc(x,y,4.4,0,TAU);c.fill();c.globalAlpha=a;c.fillStyle='#f2ffc0';c.beginPath();c.arc(x,y,1.5,0,TAU);c.fill()}c.globalAlpha=1}}
/* quelques oiseaux devant la lune, de temps en temps */
function DK3(c,t){const u=(t%23)/12;if(u>1)return;for(let i=0;i<5;i++){const x=lp(480,960,u)-i*14-(i%2)*6,y=140-Math.sin(u*Math.PI)*26+((i*7)%11-5)*1.6,z=4.6+(i%3)*.8,a=.55*Math.sin(t*8+i*1.7);c.fillStyle='rgba(12,24,20,.85)';c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.35,x,y);c.quadraticCurveTo(x+z*.4,y-z*.35,x+z,y-z*a);c.quadraticCurveTo(x+z*.35,y+z*.05,x,y+z*.32);c.quadraticCurveTo(x-z*.35,y+z*.05,x-z,y-z*a);c.fill()}}
const libere=()=>{ciel=ram=sol=avant=br=chaud=null;bois=[]};
return{build,libere,draw}});
