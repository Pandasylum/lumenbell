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
    const bk=(x,y,w,h,s,T)=>D.nue(c,x,y,w,h*1.15,s,T);bk(-60,206,260,46,31,C.cl);bk(300,262,330,76,11,C.cl2);bk(560,300,250,60,29,C.cl2);bk(930,300,320,80,23,C.cl2);
    const br=(y0,y1,a)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+','+a+')']]);c.fillRect(x0,y0,w,y1-y0)};
    D.foret(c,346,36,3,C.r1,{pas:15,k:3,lu:.55,x0,x1:xe});br(320,376,.5);D.foret(c,370,44,8,C.r2,{pas:20,k:3.4,lu:.45,x0,x1:xe});br(346,400,.4);
    /* le village, au loin : les maisons du parvis, deux fenêtres allumées */
    {const p=new Path2D(),X=v=>v-E*.45;p.moveTo(x0,450);p.lineTo(x0,372);p.quadraticCurveTo(X(10),362,X(70),366);p.quadraticCurveTo(X(150),370,X(215),380);p.quadraticCurveTo(X(270),390,X(330),412);p.lineTo(X(340),450);p.closePath();c.save();c.fillStyle=D.mix(C.hill[0],C.sol[0],.2);c.fill(p);c.clip(p);c.translate(-2,2.6);c.fillStyle=D.mix(C.r3[2],C.wB[0],.3);c.fill(p);c.translate(-8,16);c.fillStyle=D.mix(C.r3[2],C.wB[0],.5);c.fill(p);const q=rn(77);for(let i=0;i<46;i++){const v=q()*330-10;D.touffeHerbe(c,X(v)+10,362+q()*34-13+Math.max(0,v-140)*.12,.16+.1*q(),i*5,3)}c.restore();
      /* le chemin qui les relie */c.save();c.clip(p);c.strokeStyle=D.mix(C.hill[0],C.sol[0],.5);c.lineCap='round';c.lineWidth=2.6;c.globalAlpha=.75;c.beginPath();c.moveTo(X(6),386);c.quadraticCurveTo(X(70),392,X(118),394);c.quadraticCurveTo(X(190),396,X(262),412);c.stroke();c.restore()}
    [[20,378,18],[56,384,23],[92,374,17],[130,388,24],[172,380,19],[212,392,21]].forEach((q,i)=>{const X=q[0]-E*.45;c.fillStyle=D.mix(C.hill[2],C.wB[1],.45);c.beginPath();c.ellipse(X-q[2]*.1,q[1]+.6,q[2]*.92,2.6,.04,0,TAU);c.fill();D.maison(c,[X,q[1],q[2]],i);for(const k of[-.72,-.3,.34,.7])D.touffeHerbe(c,X+k*q[2],q[1]+1.6,.24,i*9+k*10,4);if(i%2){c.fillStyle='#ffc874';c.fillRect(X-1.6,q[1]-q[2]*.3-2.2,3.2,4.4)}});br(396,428,.4);/* le bois s'arrête au pied du village : on voit la pente et le chemin */D.foret(c,408,26,13,C.r3,{pas:24,pin:.35,k:4,lu:.42,x0:236-E*.45,x1:xe});br(384,434,.4);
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
    const pi=D.pi,mur=(xa,xb,y,h,s)=>{const q=rn(s);poly(c,[[xa,y-1],[xb,y-1],[xb-8,y+7],[xa-14,y+7]],C.omb);for(let j=0;j<3;j++){let X=xa-(j%2)*6;const y0=y-j*h/3,y1=y0-h/3;while(X<xb-5){const l=Math.min(xb-X,11+q()*(j===2?15:10)),k=1-Math.min(1,Math.abs(X-L[0])/520),f=q(),m=q();if(!(j===2&&f<.36||j===1&&f<.08)&&l>5){if(j===2)poly(c,[[X+3,y1-2],[X+l+2,y1-2],[X+l+.6,y1+.6],[X-.6,y1+.6]],D.mix(C.st[2],C.sol[0],.2+.3*k));pi.taille(c,[[X+.3,y0-.3],[X+l-.3,y0-.3],[X+l-.3,y1+.3+q()*.7],[X+.3,y1+.3+q()*.7]],.24+.3*k+(m-.5)*.26+(j===2?.12:0),q,3);if(m<.3&&j)pi.mousse(c,X+l*.5,y1-.6,l*.95,5,Math.round(X*3)+s,.4)}X+=l}}};
    mur(x0,382,424,21,3);mur(672,xe,424,21,8);
    /* deux piles de porte, au bout de la voie */
    for(const X of [488,604]){const u=X-15,v=X+9,w=X+15;poly(c,[[u,424],[w,424],[w-26,440],[u-40,440]],C.omb);
      for(let j=0,q=rn(X);j<5;j++){const a=424-j*9.6,b=a-9.6,k=q(),m=j%2?.36:.62;for(const [f,g] of [[0,m],[m,1]])pi.taille(c,[[lp(u,v,f)+.3,a-.3],[lp(u,v,g)-.3,a-.3],[lp(u,v,g)-.3,b+.3],[lp(u,v,f)+.3,b+.3]],.34+(k-.5)*.12+(q()-.5)*.12,q,3);pi.taille(c,[[v,a-.3],[w,a-1],[w,b-.5],[v,b+.3]],.78+(k-.5)*.14,q,3)}
      poly(c,[[u,376],[w,376],[w,380],[u,381]],'rgba(6,20,26,.5)');const q=rn(X+3);pi.taille(c,[[u-3.5,376],[v+1,376],[v+1,370],[u-3.5,370]],.46,q,3);pi.taille(c,[[v+1,376],[w+4,375.4],[w+4,369.6],[v+1,370]],.9,q,3);
      const pt=[X+1,358];poly(c,[[u-2,370],[v+1,370],pt],pi.ton(.5));poly(c,[[v+1,370],[w+3,369.6],pt],pi.ton(.92));c.strokeStyle='rgba('+C.rim+',.6)';c.lineWidth=1;c.beginPath();c.moveTo(...pt);c.lineTo(w+3,369.6);c.stroke();pi.mousse(c,X-6,369.6,15,6,X,.5);pi.mousse(c,X-8,424,16,6,X+1,0)}
    const mou=[];dalles((p,a,j,i)=>{const hors=a<-.02||a>.98;if(hors&&r()<.62)return;const xm=(p[0][0]+p[2][0])/2,ym=(p[0][1]+p[2][1])/2,ch=lp(L[0]-60,470,ff(ym)),k=1-Math.min(1,Math.abs(xm-ch)/(210+ff(ym)*230)),v=.29+.58*k*k*(1-ff(ym)*.35)+(r()-.5)*.14-(hors?.06:0),q=.6+j*.32,b=1-ff(ym)*.25;
      const u=[[p[0][0]+q,p[0][1]+q*.4],[p[1][0]-q,p[1][1]+q*.4],[p[2][0]-q*1.2,p[2][1]-q*.7],[p[3][0]+q*1.2,p[3][1]-q*.7]];if(r()<.25){const g=r()<.5?0:1;u[g]=[lp(u[g][0],u[1-g][0],.14),lp(u[g][1],u[3-g][1],.12)]}
      poly(c,u.map(z=>[z[0],z[1]+q*1.3]),'rgba(4,9,7,.85)');poly(c,u,css(ramp(DAL,v*b)));c.strokeStyle=css(ramp(DAL,v+.3),.8);c.lineWidth=.8+j*.16;c.beginPath();c.moveTo(...u[0]);c.lineTo(...u[1]);c.stroke();
      const P=new Path2D();u.forEach((z,n)=>n?P.lineTo(...z):P.moveTo(...z));P.closePath();B(c,P,[Math.min(u[0][0],u[3][0]),u[0][1],u[1][0]-u[0][0],u[2][1]-u[0][1]],3,css(ramp(DAL,v+.14),.4),Math.abs(i*31+j*7)+5,.02,14+j*8,1+j*.5);if(r()<.26){const g=r()<.5?0:1,h=r();if(h<.62){const m=(a,b,t)=>[lp(a[0],b[0],t),lp(a[1],b[1],t)],z=.18+h*.95,K=g?[m(u[2],u[1],z*.8),m(u[2],u[1],.12),m(u[2],u[3],.06),m(u[2],u[3],z*.7)]:[m(u[3],u[0],z*.7),m(u[3],u[0],.14),m(u[3],u[2],.08),m(u[3],u[2],z)];mou.push([K.map(p=>[p[0],p[1]+q*.5]),(1.6+j*1.1)*(.55+1.3*h),Math.round(i*37+j*91)+900])}}});
    /* la mousse après toutes les dalles : à plat dans leurs joints et leurs coins cassés */mou.forEach(m=>D.pi.plaque(c,...m));
    c.fillStyle=lg(c,0,466,0,548,[[0,'rgba(4,9,7,0)'],[1,'rgba(4,9,7,.7)']]);c.fillRect(x0,460,w,90)},{y0:360,y1:548});
  /* premier plan : gros troncs, racines, houppiers */
  avant=A.calque(c=>{const g=-E*1.22,d=E*1.02;const br_=(P,w,s,n)=>D.bois(c,[[P[0][0],P[0][1],w*2.1],[lp(lp(P[0][0],P[1][0],.5),lp(P[1][0],P[2][0],.5),.4),lp(lp(P[0][1],P[1][1],.5),lp(P[1][1],P[2][1],.5),.4),w*1.5],[lp(P[1][0],P[2][0],.55),lp(P[1][1],P[2][1],.55),w*.9],[P[2][0],P[2][1],w*.22]],n||14,C.fg,{seed:s,rim:.6,vei:w>6?5:2,w:1.4});
    br_([[20+g,168],[120+g,128],[206+g,152]],9,51);br_([[116+g,140],[134+g,122],[158+g,112]],3.6,52,8);D.pi.rameau(c,206+g,150,17,12,81);D.pi.rameau(c,158+g,110,14,11,82);D.pi.rameau(c,178+g,142,11,8,83);
    br_([[930+d,136],[840+d,96],[772+d,64]],10,53);br_([[850+d,101],[830+d,120],[806+d,124]],4,54,8);br_([[930+d,222],[868+d,214],[838+d,236]],7,55);D.pi.rameau(c,772+d,62,18,13,84);D.pi.rameau(c,806+d,126,15,11,85);D.pi.rameau(c,838+d,238,14,11,86);
    D.bois(c,[[20,-20,78],[28,120,70],[20,250,74],[28,380,88],[24,452,120],[18,482,180]].map(q=>[q[0]+g,q[1],q[2]]),24,C.fg,{seed:71,rim:.45,vei:34,w:1.8,s:1});D.noeud(c,28+g,206,8,12,C.fg);
    D.bois(c,[[938,-20,96],[934,90,104],[940,210,102],[942,320,112],[940,400,132],[936,476,196]].map(q=>[q[0]+d,q[1],q[2]]),26,C.fg,{seed:61,rim:.8,vei:44,w:2.2,s:1});D.noeud(c,932+d,214,8,12,C.fg);
    /* les fûts s'évasent, leurs racines partent sur le parvis */
    D.pi.racines(c,[[[-16+g,344,2],[-20+g,400,16],[-32+g,446,34],[-70+g,476,20],[-140+g,494,3]],[[66+g,340,2],[69+g,396,15],[80+g,440,31],[112+g,468,18],[168+g,486,3]],[[40+g,358,2],[44+g,416,20],[56+g,464,40],[92+g,502,25],[130+g,524,13],[190+g,542,3]],[[8+g,370,2],[8+g,430,20],[4+g,480,38],[-12+g,520,26],[-24+g,562,8]]],C.fg,1450,{rim:.45,w:1.6,nu:1});
    D.pi.racines(c,[[[1004+d,340,2],[1008+d,396,16],[1022+d,440,34],[1062+d,468,20],[1130+d,486,3]],[[880+d,344,2],[876+d,398,15],[862+d,440,30],[822+d,462,18],[748+d,476,3]],[[912+d,360,2],[908+d,416,20],[892+d,462,38],[846+d,496,25],[790+d,514,13],[706+d,532,3]],[[950+d,372,2],[950+d,430,20],[954+d,480,38],[972+d,520,26],[986+d,562,8]]],C.fg,1470,{rim:.7,w:1.8,nu:1});
    /* amadouviers */
    for(const [x,y,w] of [[56+g,234,15],[57+g,264,11],[60+g,332,16]])D.pi.amadou(c,x,y,w,1);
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
