/* ================= Les cinématiques du Chapitre V : entrées, fins, passages =================
   Chaque scène reprend celle de la planche des sorts, depuis la pose de combat et jusqu'à la pose de combat.
   Une scène = { id, g, lab, len, p plan de la phase, r son rendu, cam table [[t, zoom, x, y]], nom instant du nom du boss, noir [ouverture, fermeture] en secondes, son [[fichier, instant, volume]] }. */
const NOIR='#08080b',BANDE=42;
const ajoute=(p,o)=>Object.assign(p,o);
/* cadre, dans les limites du décor */
const cadre=(T,t)=>{let a=T[0],b=T[0];for(let i=0;i<T.length;i++)if(T[i][0]<=t){a=T[i];b=T[Math.min(i+1,T.length-1)]}const u=a===b?0:ez(S01(t,a[0],b[0]-a[0])),k=lp(a[1],b[1],u),m=599.5*(1-1/k);return[k,Math.max(480-m,Math.min(480+m,lp(a[2],b[2],u))),Math.max(270/k,Math.min(540-270/k,lp(a[3],b[3],u)))]};

/* ================= Phase I ================= */
/* ---- fin, suite ---- la phase II s'ouvre sur le géant qui porte déjà le vieil homme : ici, il le ramasse. D'abord sa barre dans son dos, puis la lanterne, puis lui */
const TG=11.9,SU={gaine:TG+.75,tend:TG+1.35,lant:TG+1.6,garde:TG+2.2,pas:TG+3.0,donne:TG+3.35,prend:TG+3.65,leve:TG+4.75,tour:TG+5.4,part:TG+5.85};
const pFin1=()=>{const p=pFin(),V=SU,R0={x:700,Y:460,s:.95},q=o=>({...R0,...o}),t2=(o,P,L)=>tient(q(o),Object.assign({},P&&{p:P},L&&{l:L})),
  dosB={gx:-6,gy:-176,ba:-.42,pg:62},faceB=r=>({gx:44,gy:-236,ba:.4+r*.8,pg:62}),
  /* il porte le vieil homme comme il le portera jusqu'au lit, en phase III */bras={na:.5,nf:.45,ne:.6,ns:-1,n1:110,n2:114,fa:.25,ff:.45,fe:.6,f1:110,f2:118,fs:1,fd:0,prise:0,by:6,br:-.06,bx:-8,ax:-10,ay:6,ar:-.1},
  /* le corps du vieil homme, point du bassin */CO=piste([[0,{x:872,y:438,r:0}],[V.prend+.15,{x:872,y:438,r:0}],[V.leve,{x:812,y:334,r:.05}],[V.tour-.3,{x:808,y:328,r:.03}],[V.part-.05,{x:1000,y:318,r:-.04}],[30,{}]],{}),
  tenu=(x,t,o)=>{const z=CO(t);return t2({x,...bras,...faceB(o.rot),...o},[z.x-34,z.y+16],[z.x-108,z.y+18])};
  const K=[[0,q({})],[TG,q({})],[TG+.18,{}],
   /* la barre passe par-dessus l'épaule et redescend dans son dos */[V.gaine-.05,{gx:112,gy:-316,ba:.62,n1:104,n2:98,rot:.05,dy:4,tr:-.16,ty:2,by:-12,br:-.2,fx:-176,fy:-160}],[V.gaine,{bd:1}],[V.gaine+.32,{gx:70,gy:-270,ba:.42,rot:-.04,dy:10,tr:-.24,ty:6}],
   /* il se penche sur la lanterne */[V.tend,t2({x:704,rot:-.36,dy:46,bas:.35,ec:20,tr:-.34,ty:12,tx:-6,...faceB(-.36),prise:0,n1:100,n2:96,nx:120,ny:-150,nf:.4,by:0,br:0,ff:.1,fe:.8,f1:104,f2:112,fa:.2},0,[636,398])],[V.lant,t2({ff:.75,fe:.2,rot:-.37,dy:48,x:704,tr:-.36,ty:12,f1:104,f2:112},0,[638,402])],
   /* il la lève devant lui, puis recule derrière le corps */[V.garde,t2({x:730,rot:-.08,dy:12,bas:.05,tr:-.28,ty:8,ec:4,...faceB(-.08),f1:92,f2:92,nx:112,ny:-160},0,[628,322])],
   [V.pas,t2({x:884,rot:-.2,dy:28,bas:.2,ec:14,tr:-.36,ty:10,...faceB(-.2),f1:100,f2:104,nx:60,ny:-130},0,[784,372])],[V.donne,t2({x:914,rot:-.38,dy:56,bas:.45,ec:24,tr:-.34,ty:14,...faceB(-.38),ff:.3,fe:.7,f1:110,f2:114,nx:-10,ny:-120},0,[800,404])],
   /* il le prend dans ses bras et se redresse, face au Veilleur */[V.prend,tenu(936,V.prend,{rot:-.42,dy:62,bas:.5,ec:26,tr:-.26,ty:14,tx:-6})],[V.prend+.35,tenu(934,V.prend+.35,{rot:-.44,dy:64,tr:-.28,eff:.6})],[V.leve,tenu(896,V.leve,{rot:-.12,dy:16,bas:.05,ec:4,tr:-.3,ty:8,eff:0})],[V.tour-.3,tenu(892,V.tour-.3,{rot:-.08,dy:10,bas:0,ec:0,tr:-.02,ty:0,tx:0})],
   /* puis il lui tourne le dos */[V.tour,{u:.5,x:892,rot:.02,dy:12,gx:10,gy:-206,ba:0,tr:.05,ns:-.4,nx:-36,ny:-150,fx:-60,fy:-140,by:0,br:0,bx:0,ax:0,ay:0,ar:0}],[V.tour+.01,{bd:0}],[V.part-.05,{u:1,x:910,rot:.12,dy:8,...dosB,tr:.14,ty:2,ns:.9,nx:112,ny:-128,fx:206,fy:-134,fa:-.4,na:.3,nf:.45,f1:112,f2:118,n1:112,n2:118}],[V.part+1.6,{x:1120,rot:.16}],[30,{}]];
  const g=GT.marche(pisteG(K,GT.REPOS),19,{}),len=V.part+1.15,dos0=p.dos,mil0=p.mil,deco=p.decor,cr=p.crosse,sec=p.sec.slice();for(const z of g.pas)if(z.t>TG)sec.push([z.t,2.4]);
  /* la grande chaîne tombée à la rage 2 */const ch=NIV==='difficile'?pRage2():null;
  const corps=(c,t,P)=>{const z=CO(t),dx=t>V.part-.05?P.x-910:0,x=z.x+dx,y=z.y;c.save();c.translate(x,y);c.rotate(z.r);AG.couche(c,0,0,1);/* le bâton et la lanterne sur lui */c.save();c.translate(112,-8);c.rotate(-1.5);c.scale(AV.K*.98,AV.K*.98);DZ.pose(c,AG.Q.baton);c.restore();K5.lanterne(c,-22,-20,.98,.1,{a:.5});c.restore()};
  return ajoute(p,{len,sec,crosse(c,t){if(t<V.prend)cr.call(p,c,t)},
   decor(t){const D=deco.call(p,t);if(ch)D.chaine=0;return D},
   sol(c,t){if(ch)ch.chaine(c,20,{},0)},
   mil(c,t,X){if(t<V.lant)mil0.call(p,c,t,X);else{/* sa lanterne, au bout des doigts du géant, puis posée sur lui */const P=g(t),G=GT.geo(P,t+3);if(t<V.donne){const m=G.mainL;K5.lanterne(c,m[0]+1,m[1]+36,lp(1.16,.98,S01(t,V.garde,1)),.1+.25*cloche(t,V.lant,V.garde+.2,V.donne),{t,a:.06*Math.sin(t*3),halo:1,fele:1})}else if(t<V.prend)K5.lanterne(c,812,436,.98,.1,{a:.5})}
    CD.bouffee(c,810,HY+2,t-V.prend+.22,230,96,151,{dur:1.5,n:60});CD.bouffee(c,770,HY+8,t-V.donne,150,30,152,{dur:1.1,n:22})},
   dos(c,t,X){if(t<TG)return dos0.call(p,c,t,X);if(t<V.prend)p.crosse(c,t);const P=g(t);p.sansA=t>=V.prend;GT.draw(c,P,t+3,{pieds:P.pieds,milieu:t>=V.prend?c=>corps(c,t,P):0});for(const z of g.pas){const d=t-z.t;if(z.t>TG&&d>0&&d<1)CD.bouffee(c,z.x-10,HY+9,d,62,20,(z.t*10|0)%90,{dur:.7,n:8})}}})};

/* ================= Phase II ================= */
/* la main du géant reste sur l'épaule du vieil homme jusqu'en haut : la marche du vieil homme est refaite ici pour savoir où elle est */
const pFin2b=()=>{const p=pFin2(),S=2.95,f0=GT.marche(pisteG(p.K,GT.REPOS),p.len,{pas:p.pas,sol:p.marches});p.secP=f0.pas.filter(q=>(q.k||1)>=1).map(q=>[q.t,1.5*q.k*q.k]);
  const PM={...PO.garde,la:3.6,lr:62,lant:.8},vb=piste([[8.15,{...PM,x:-772}],[9.3,{...PM,x:-968,la:4.0,lr:78}],[13.8,{...PM,x:-1296,la:4.0,lr:78}],[20,{}]],base0()),epaule=t=>{const X=-vb(t-S).x,G=AV.geo({...base0(),...PM,x:0});return[X-(G.poitrine[0]+14),G.poitrine[1]-34-pente(X)]};
  p.epaule=epaule;
  const f=t=>{const P=f0(t),w=ez(S01(t,8.3+S,.7));if(w<=0)return P;const z=epaule(t),Q=Object.assign({},P),co=Math.cos(P.rot),si=Math.sin(P.rot);for(let i=0;i<6;i++){const m=GT.geo(Q,t+3).mainL,x=(z[0]-m[0])/P.s,y=(z[1]-m[1])/P.s;Q.fx+=x*co+y*si;Q.fy+=-x*si+y*co}
    /* le bras garde de quoi l'atteindre */const G=GT.geo(Q,t+3),d=Math.hypot(G.H2[0]-G.S2[0],G.H2[1]-G.S2[1]),l=Math.max(P.f1+P.f2,d*1.04);Q.f1=P.f1*l/(P.f1+P.f2);Q.f2=P.f2*l/(P.f1+P.f2);return Object.assign(P,{fx:lp(P.fx,Q.fx,w),fy:lp(P.fy,Q.fy,w),f1:lp(P.f1,Q.f1,w),f2:lp(P.f2,Q.f2,w)})};f.pas=f0.pas;
  const sol=p.sol;return ajoute(p,{f,nuit:null,len:15.8,
   /* ce que les rages ont laissé : la dalle arrachée, la cendre des marches */sol(c,t,X){[504,452,...(NIV==='facile'?[]:[470])].forEach((x,i)=>plaie(c,x,1,i>1?46:60));sol.call(p,c,t,X)},
   dev:(d=>function(c,t,X){if(NIV==='difficile'){D5.congere(c,-60,150,HY+18,26,.62,91,1);D5.congere(c,980,1120,HY+20,30,.6,93,1)}d.call(p,c,t,X)})(p.dev)})};

/* ================= Phase III ================= */
const PS={prend:2.6,porte:3.7,lit:5.7,pose:6.5,pied:7.15,verse:8.0,plein:10.1,leve:15.1,lame:15.9,fin:17.3};
const pPassage=()=>{const N=PS,p=pNais(),B={q:[792,HY+9],a:.1},P0=p.K.filter(k=>k[0]<=NA.pose+.01),
  ge=(x,P,L,o)=>tient(E5({x,rot:-.4,dy:60,ec:26,bas:.5,tr:-.2,tx:-6,ty:14,by:6,br:-.06,bx:-8,ax:-10,ay:6,ar:-.1,prise:0,na:.5,nf:.45,ne:.6,ns:-1,n1:110,n2:114,fa:.25,ff:.45,fe:.6,f1:110,f2:118,fd:0,gx:92,gy:-196,ba:.1,pg:170},o),{p:P,l:L}),
  /* la main sur lui : elle se pose, appuie, attend, recommence */touche=(y,o)=>ge(690,[676,HY-92],[446,y],{rot:-.42,dy:62,tr:-.3,ff:.1,fe:.6,nf:.4,fa:.1,f1:88,f2:92,n1:104,n2:100,...o}),
  lan=piste([[0,{x:600,y:392,a:.1}],[1.9,{}],[2.35,{x:560,y:432,a:0},'vif'],[30,{}]],{});
  const K=[...P0,[N.pose+.25,ge(586,[500,HY-92],[430,336],{rot:-.42,dy:56,tr:-.3,ff:.6,nf:.3})],[N.pied,ge(572,[486,HY-94],[330,398],{rot:-.46,dy:62,tr:-.36,ff:.6,nf:.3,f1:118,f2:124})],[N.pied+.3,ge(576,[486,HY-94],[346,384],{rot:-.44,dy:62,tr:-.32,ff:.2,nf:.3,f1:118,f2:124})],
   [N.verse+.35,ge(676,[640,HY-120],[532,HY-96],{rot:-.28,dy:58,tr:-.34})],[N.verse+1.3,{rot:-.2,dy:56,tr:-.42,nx:-40,ny:-190,fx:-150,fy:-150,eff:.4}],[N.plein-.1,{rot:-.14,dy:58,tr:-.4,eff:.7,nx:-20,ny:-190,fx:-130,fy:-160}],
   /* la lumière est là ; il ne se redresse pas. Il regarde ses mains, puis son ami */[N.plein+.5,{rot:-.12,dy:58,tr:-.42,ty:16,eff:0,nx:-60,ny:-176,na:.2,nf:.15,fx:-150,fy:-176,ff:.15,fe:.6}],[N.plein+1.0,{rot:-.2,dy:60,tr:-.2,ty:10}],
   [N.plein+1.55,touche(334)],[N.plein+1.75,touche(340,{dy:64})],[N.plein+1.98,touche(330,{tr:-.24})],[N.plein+2.2,touche(340,{dy:64,rot:-.42})],[N.plein+2.45,touche(334,{tr:-.2})],[N.plein+3.25,touche(335,{tr:-.12,ty:8})],
   /* rien ne répond : la tête tombe, la main revient se fermer sur la lanterne */[N.plein+3.9,touche(338,{tr:-.5,ty:24,rot:-.44,dy:66})],[N.plein+4.25,ge(690,[668,HY-98],[520,392],{rot:-.36,dy:64,tr:-.5,ty:23,ff:.4,f1:96,f2:98})],[N.plein+4.75,E5(ge(690,[660,HY-104],[446,338],{rot:-.26,dy:62,tr:-.5,ty:22}),{fx:-40,fy:-200,fl:0,ff:.7,fe:.25,fd:1,f1:106,f2:104})],
   [N.leve-.15,{x:694,rot:-.2,dy:46,tr:-.46}],[N.leve+.3,{x:704,rot:-.1,dy:24,bas:.1,tr:-.36,ty:12,tx:0,nx:124,ny:-180,na:0,nf:.4,ne:.5,by:0,br:0,ax:0,ay:0,ar:0,bx:0}],[N.leve+.6,{x:704,rot:-.1,dy:20,bas:0,prise:1,pg:176,n1:106,n2:110,tr:-.3}],[N.lame,{x:700,rot:-.12,dy:20,gx:86,gy:-214,ba:.1,pg:120,eff:.4,tr:-.26,s:.95}],
   /* la barre s'éclaire du poing jusqu'au bout ; il la charge sans l'élever */[N.lame+.9,{x:684,rot:-.06,dy:12,lame:1,gx:78,gy:-222,ba:.4,pg:70,n1:92,n2:70,tr:-.2,ty:6,eff:.1,fd:1,s:.97}],[N.fin,E5(CA3,{fd:0})],[40,{}]];
  const corps=(c,t)=>{c.save();c.translate(436,350);AG.couche(c,0,0,.92);c.restore()},sL=(c,x,y,s,k,a)=>K5.lanterne(c,x,y,s,k,{a:a||0}),m0=p.milieu;
  return ajoute(p,{len:18.6,K,plantes:[[1.5,N.leve+.6,B]],mode:t=>t>N.plein?1:0,ca:t=>t>N.plein?1:0,lameA:N.lame,lameU:t=>S01(t,N.lame,.95),couche:t=>t>=N.pied,sec:[[1.4,5],[2.1,4],[N.plein,4]],nuit:t=>.34*S01(t,N.pose,1)*(1-.35*S01(t,N.plein,1.2))*(1-S01(t,N.lame-.6,1.4)),
   lantG:t=>t<N.verse?0:t<N.plein?.9*Math.pow(S01(t,N.verse,N.plein-N.verse),1.6):1,
   S:[[0,{...SR,a:0}],[N.plein+3.6,{a:0}],[N.leve+.4,{a:.5}],[N.fin-.3,SR]],
   milieu(c,t,X){if(t<=NA.prend+.12||t>N.pose)return;const q=X.G;m0.call(p,c,t,X)},
   dos(c,t,X){if(t>N.pose&&t<N.pied)corps(c,t)},
   mil(c,t,X){/* sa lanterne tombe avec lui, voyage sur lui, puis le géant la pose au pied du lit, où elle restera */
    if(t<=NA.prend+.3){if(t>1.9){const z=lan(t);c.fillStyle='rgba(8,9,14,.4)';c.beginPath();c.ellipse(z.x,447,19,4,0,0,TAU);c.fill();sL(c,z.x,z.y,1,.5*(1-S01(t,2.4,1.4)),z.a)}}
    else if(t<N.pied){const u=ez(S01(t,NA.prend+.3,.6)),v=ez(S01(t,N.pose+.25,N.pied-N.pose-.25)),A=X.Gt(NA.porte),m=X.G.mainP,w=X.G.mainL,b=[(m[0]+w[0])/2+4,(m[1]+w[1])/2-34],q=[lp(lp(560,b[0],u),320,v),lp(lp(432,b[1],u),430,v)];sL(c,q[0],q[1]-22*Math.sin(PI*v)*0,lp(1,.9,v),.2*(1-S01(t,4,2)),.2*u*(1-v))}
    const k=S01(t,N.verse,.9)*(1-S01(t,N.plein,.5));if(k>0)versement(c,t,[352,336],X.G.coeur,k,S01(t,N.verse,N.plein-N.verse))},
   dev(c,t,X){CD.bouffee(c,640,HY+6,t-2.2,120,46,81,{dur:1.3,n:24});CD.bouffee(c,630,HY+4,t-NA.prend,170,96,82,{dur:1.5,n:32});CD.bouffee(c,430,356,t-N.pose,110,26,83,{dur:1.1});CD.bouffee(c,320,HY+2,t-N.pied,50,16,84,{dur:.7,n:8});
    /* la lumière gagne la chambre, puis retombe : ni éclat, ni souffle */const g=X.G.coeur,d=t-N.plein,m=d<0?Math.pow(cl(1+d/.9),2):Math.pow(1-cl(d/1.7),1.5);if(m>0){CA.lueur(c,g[0],g[1],460,m);c.save();c.globalAlpha*=cl(m*1.25-.12);c.fillStyle='#eceff2';c.fillRect(-190,-20,1340,600);c.restore()}
    for(const a of [N.plein+1.75,N.plein+2.2])CD.bouffee(c,436,340,t-a,46,14,86,{dur:.8,n:8});
    /* la cendre retombe sur eux pendant qu'il attend */{const u=ez(S01(t,N.plein+.8,1))*(1-ez(S01(t,N.lame,1.2)));if(u>0){const G=[];for(let i=0;i<90;i++){const w=(H2(i,11)+t*(.09+.07*H2(i,12)))%1;G.push([270+470*H2(i,13)+Math.sin(t+i)*10,70+380*w,(1.5+2.2*H2(i,14))*Math.sin(PI*w),i+t])}c.save();c.globalAlpha*=u;CD.grains(c,G,.86,.85);c.restore()}}
    /* la lumière qui monte dans la barre */{const u=S01(t,N.lame,.95);if(u>0&&u<1){const b=X.G.base,e=X.G.bout,q=[lp(b[0],e[0],u),lp(b[1],e[1],u)];CA.lueur(c,q[0],q[1],90,.8*Math.sin(PI*Math.min(1,u*1.1)))}}}})};
/* la lame prend la barre de proche en proche */
const habit0=habit;habit=(p,t,amb,X,q)=>{const r=habit0(p,t,amb,X,q),u=p.lameU?p.lameU(t):1;if(r.lame&&u<1){const f=r.lame,y=-470*u;r.lame=c=>{c.save();c.beginPath();c.rect(-200,y,400,700);c.clip();f(c);c.restore();c.save();c.beginPath();c.rect(-200,-700,400,700+y);c.clip();DZ.barre(c);c.restore()}}return r};

/* ---- fin ---- deux versions : A, la silhouette se lève une dernière fois (planche des sorts) ; B, il ne reste que son lumen */
const LU={sort:5.5,main:6.7,part:8.1,entre:9.0,meurt:9.9,noir:10.5};
const pFin3b=()=>{const N=FN,p=pFin3(1),pen=(x,P,L,o)=>tient(E5(LM,{x,rot:-.38,dy:62,ec:24,bas:.5,tr:-.24,tx:-6,ty:14,by:6,br:-.06,bx:-8,ax:-10,ay:6,ar:-.1,prise:0,na:-.3,nf:.35,ne:.5,ns:-1,n1:112,n2:116,fa:.6,ff:.3,fe:.5,f1:112,f2:120,fd:1,fs:1,gx:78,gy:-190,ba:.5,pg:62},o),{p:P,l:L}),M=[496,352];
  const K=[...p.K.filter(k=>k[0]<N.leve),
   /* il ouvre la main sous la petite lumière, puis la suit jusqu'à la lanterne */[LU.main,pen(644,M,[398,306],{rot:-.36,dy:61,tr:-.12,ty:8,ff:.05,fe:.7,fa:-.2})],[LU.part-.1,pen(645,M,[398,300],{rot:-.33,dy:60,tr:-.06,ty:6,ff:.05,fe:.7,fa:-.2})],[LU.entre-.1,pen(640,M,[376,356],{rot:-.42,dy:64,tr:-.26,ty:12,ff:.15,fe:.6,fa:.1})],[LU.meurt,pen(638,M,[368,372],{rot:-.44,dy:65,tr:-.3,ty:13,ff:.2,fe:.6,fa:.1})],[LU.noir+.15,pen(638,[494,352],[372,366],{rot:-.47,dy:67,tr:-.46,ty:20,ff:.3,fe:.5,fa:.1})],[N.cede-.2,pen(639,[494,353],[374,362],{rot:-.42,dy:65,tr:-.34,ty:16,ff:.3,fe:.5,fa:.1})],...p.K.filter(k=>k[0]>=N.cede)];
  const cam=piste([[0,{k:1,x:480,y:270}],[N.paume,{}],[LU.main,{k:1.42,x:452,y:318}],[LU.noir+.3,{k:1.46,x:440,y:326}],[N.flanc-.1,{k:1.06,x:492,y:290}],[N.tete+.4,{}],[17,{k:1.3,x:548,y:352}],[40,{}]],{}),
   lum=piste([[0,{x:0,y:0}],[LU.main,{x:362,y:314}],[LU.part,{x:360,y:308}],[LU.part+.4,{x:338,y:344}],[LU.entre,{x:320,y:428}],[40,{}]],{}),lan=t=>S01(t,LU.entre-.1,.4)*(1-ez(S01(t,LU.meurt-.2,.8)))*(t>LU.meurt-.3?.75+.25*Math.sin(t*31)*Math.sin(t*13):1),d0=p.dev;
  return ajoute(p,{K,cam:t=>{const q=cam(t);return[q.k,q.x,q.y]},
   dev(c,t,X){d0.call(p,c,t,X);
    /* la lanterne du vieil homme, un instant */const l=lan(t);if(l>.01){CA.lueur(c,320,430,210,.5*l);K5.lanterne(c,320,430,.9,l,{a:0,halo:1})}
    /* son lumen quitte la poitrine du géant */if(t>LU.sort&&t<LU.entre+.15){const h=X.Gt(LU.sort).coeur,w=ez(S01(t,LU.sort,1.2)),at=s=>{const w=ez(S01(s,LU.sort,1.2)),z=lum(Math.max(s,LU.main));return[lp(h[0],z.x,w)+Math.sin(s*2.1)*4,lp(h[1],z.y,w)-46*Math.sin(PI*w)+Math.sin(s*2.9)*4]},q=at(t),a=S01(t,LU.sort,.35)*(1-S01(t,LU.entre-.1,.25)),b=1+.1*Math.sin(t*4.2);
     const G=[];for(let i=0;i<34;i++){const v=(H2(i,1)+t*.9)%1,z=at(t-.05-v*.9);if(t-.05-v*.9<LU.sort)continue;G.push([z[0]+(H2(i,2)-.5)*16*v,z[1]+(H2(i,3)-.5)*16*v+v*8,(2.6-2*v)*H2(i,4)+.5,i+t])}c.save();c.globalAlpha*=a;CD.grains(c,G,1,.85);CA.lueur(c,q[0],q[1],110*b,.55);CA.lueur(c,q[0],q[1],24*b,1);c.fillStyle='#fff';c.beginPath();c.arc(q[0],q[1],4.2*b,0,TAU);c.fill();c.restore()}
    /* un fil de fumée claire */{const d=t-LU.noir+.35;if(d>0&&d<3){const L=[];for(let i=0;i<=16;i++){const v=i/16*cl(d/1.1);L.push([320+Math.sin(v*7-t*1.6)*12*v,412-v*150])}c.save();c.globalAlpha*=S01(d,0,.3)*(1-S01(d,1.4,1.5));for(const [w,a] of [[11,.1],[5,.2],[1.8,.5]])ligne(c,L,T('argent',.9,a),w);c.restore()}}}})};

/* ================= la liste ================= */
const NO={e1:"L'Argenté",e2:'Le Désenchaîné',e3:"L'Argenté et le Désenchaîné",pas:'Cendre-Argent'};
const LISTE=[
 {id:'e1',g:'Phase I',lab:'Entrée',f:pEntree,r:rendre,noir:[.7,0],nom:[5.2,'Phase I'],cam:[[0,1.5,730,330],[2.3,1.42,716,326],[4.4,1,480,270]],son:[['p1',1.9,1]]},
 {id:'f1',g:'Phase I',lab:'Fin',f:pFin1,r:rendre,noir:[0,.9],lien:1,cam:[[0,1,480,270],[2.2,1,480,270],[3.9,1.3,740,340],[4.6,1.3,740,340],[6.1,1,480,270],[TG+.9,1,480,270],[TG+1.7,1.22,650,320],[TG+3.6,1.26,730,330],[SU.leve+.1,1.12,700,290],[SU.part+1.2,1.08,660,280]],son:[]},
 {id:'e2',g:'Phase II',lab:'Entrée',f:pEntree2,r:rendre2,noir:[.8,0],nom:[5.4,'Phase II'],cam:[[0,1.28,800,300],[3.2,1.24,800,300],[5.2,1,480,270]],son:[['p2',3.1,1]]},
 {id:'f2',g:'Phase II',lab:'Fin',f:pFin2b,r:rendre2,noir:[0,1.3],lien:1,cam:[[0,1,480,270],[4.6,1,480,270],[6.6,1.22,720,330],[9.8,1.22,740,320],[11.7,1,480,270]],son:[]},
 {id:'e3',g:'Phase III',lab:'Entrée',f:pEntree3,r:rendre3,noir:[.8,0],nom:[5.0,'Phase III'],cam:[[0,1.32,620,330],[2.4,1.28,620,320],[4.7,1,480,270]],son:[['p3a',3.4,1]]},
 {id:'pas',g:'Phase III',lab:'Passage vers Cendre-Argent',f:pPassage,r:rendre3,noir:[0,0],nom:[15.9,'Phase III'],cam:[[0,1,480,270],[2.2,1.06,520,290],[4.6,1.12,500,300],[7.2,1.3,440,330],[PS.plein,1.32,520,310],[PS.plein+1.6,1.42,520,320],[PS.leve-.3,1.36,540,310],[PS.lame+.5,1,480,270]],son:[['passage',2.2,1],['p3b',15.4,1]]},
 {id:'f3',g:'Phase III',lab:'Fin · Il ne reste que son lumen',f:pFin3b,r:rendre3,noir:[0,1.4],son:[['outro',3.2,1]]},
 {id:'f3s',g:'Phase III',lab:'Fin · La silhouette revient',f:()=>pFin3(),r:rendre3,noir:[0,1.4],son:[['outro',3.2,1]]}];
const JEUX={};let AUX=null,niveau='normal';
/* un plan par difficulté, fabriqué à la demande */
const film=i=>{const L=JEUX[niveau]||(JEUX[niveau]=[]);if(!L[i]){NIV=niveau;const p=LISTE[i].f();p.beats=[];p.ouv=null;p.sec=(p.sec||[]).filter(s=>present(s[0]));L[i]=p}return L[i]};
const noirDe=(S,p,t)=>{const [a,b]=S.noir;return Math.max(a?1-S01(t,.1,a):0,b?S01(t,p.len-b-.15,b):0)};
function dessine(c,i,t,o){o=o||{};const S=LISTE[i],p=film(i);NIV=niveau;c.save();c.beginPath();c.rect(-120,0,1200,540);c.clip();c.save();if(S.cam){const [k,x,y]=cadre(S.cam,t);if(k>1.001){c.translate(480,270);c.scale(k,k);c.translate(-x,-y)}}S.r(c,p,t,t+3);c.restore();
 /* le nom du boss, au composant du jeu */if(S.nom&&!o.nu){const u=t-S.nom[0],f=ez(S01(p.len-.15-t,0,.5));if(u>0&&f>0){c.save();c.globalAlpha=f*ez(S01(u,0,.35));const g=c.createLinearGradient(0,90,0,280);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-120,90,1200,190);c.globalAlpha=f;LB.nomPhase(c,u,S.nom[1],NO[S.id],LB.CH_COL[5]);c.restore()}}
 const n=ez(noirDe(S,p,t));if(n>0){c.globalAlpha=n;c.fillStyle=NOIR;c.fillRect(-120,0,1200,540);c.globalAlpha=1}
 /* bandes : elles viennent en .35 s et se retirent avant le combat */const b=BANDE*(S.noir[0]?1:ez(S01(t,0,.35)))*(S.noir[1]?1:ez(S01(p.len-.05-t,0,.4)));if(b>0&&!o.nu){c.fillStyle='#000';c.fillRect(-120,0,1200,b);c.fillRect(-120,540-b,1200,b)}c.restore()}
return{init(){DZ.init();AG.init();CA.init();AV.init();DV.init();GT.init();S1.init();S2.init();S3.init();AV.porte(2)},liste:LISTE,len:i=>film(i).len,film,get niveau(){return niveau},set niveau(n){niveau=n},draw:dessine};
