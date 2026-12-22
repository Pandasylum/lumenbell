  /* ==== demi-tour du Colosse (coup de queue), 2.5D dessinée : il passe face à nous. a = -1 (trois quarts gauche, le dessin du jeu), 0 (de face), 1 (trois quarts droit) ;
     chaque pièce a sa place et sa largeur dans les trois vues, les poses entre deux sont peintes (TE.pas) puis glissées. Tête, buste, bassin et pieds ont chacun leur a : la tête mène, la queue finit.
     Ce qui n'est pas pareil des deux côtés (enclume et corne brisées, marteau, bandoulière, boule) reste du même côté du corps. ==== */
  const TE={pas:[.25,.5,.75,1],k:.82},
    /* largeur : trois quarts -> face, l'arête du nez, le sternum et le nombril passent au milieu */
    LTE=[[-96,-54],[-83,-44],[-76,-35],[-68,-19],[-57,0],[-52,6],[-27,31],[-12,37],[3,41],[15,53],[30,66]],LBU=[[-104,-98],[-90,-86],[-72,-68],[-25,-1],[-19,4],[47,64],[62,75],[95,86],[106,96]],LVE=[[-68,-60],[-62,-54],[-21,0],[22,34],[48,46],[72,60],[82,68]];
  const lin=(L,x)=>{let i=1;while(i<L.length-1&&L[i][0]<x)i++;const a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])},larg=(L,m)=>x=>x+(lin(L,x)-x)*m;
  const T3=(l,f,r,a)=>a<0?f+(l-f)*-a:f+(r-f)*a,V3=(l,f,r,a)=>[T3(l[0],f[0],r[0],a),T3(l[1],f[1],r[1],a)],mir=p=>[-p[0],p[1]];
  const HP0=COR_P,HPF=[[16,-258],[52,-263],[88,-276],[80,-332]],mixL=(A,B,m)=>A.map((p,i)=>mixP(p,B[i],m)),coN=m=>mixL(HP0,HPF,m),coF=m=>mixL(COR_L,HPF.map(mir),m);
  const BECT='M116 -276L112 -260L122 -248L110 -236L122 -222L116 -196L190 -196L190 -280Z',CAT='M116 -268L112 -260L122 -248L110 -236L122 -222L118 -204';
  const coupe=(x,z)=>{x.save();x.scale(z,z);x.globalCompositeOperation='destination-out';x.fill(P(BECT));x.restore();x.save();x.globalCompositeOperation='source-atop';x.fillStyle='#1c0a16';x.fill(P('M117 -270L108 -262L117 -249L104 -237L116 -223L112 -203L124 -200L128 -270Z'));x.fillStyle='#7c1f16';x.fill(P('M118 -270L111 -261L120 -248L107.6 -236.6L119 -222.6L115 -203L124 -200L128 -270Z'));x.restore();feu(x,CAT,2.8,1);feu(x,'M112 -249L101 -245L95 -251L84 -247M110 -236L99 -231L96 -222M104 -228L92 -219',1.9,1)};
  /* pied de face : cou-de-pied, étrier, trois orteils vers nous */
  function piedF(c){const T=TP.n;pc(c,'M-12 -3C-12 -17 12 -17 12 -3C14 4 22 10 26 18L27 30L-27 30L-26 18C-22 10 -14 4 -12 -3Z',T[1],[['M-12 -12C-14 4 -24 10 -27 22L-14 24C-8 14 -4 0 -4 -12Z',T[2]],['M12 -12C14 4 24 10 27 22L14 24C8 14 6 0 6 -12Z',T[0]]],{ao:7});
    cuir(c,'M-17 7C-8 13 8 13 17 7L22 14C10 21 -10 21 -22 14Z',CU.n,[],{ao:4,e:1});
    [[-17,.94,2],[17,.94,1],[0,1.1,2]].forEach(([x,k,t])=>{const q=(a,b)=>(x+a*k).toFixed(1)+' '+(31+(b-31)*k).toFixed(1);pc(c,`M${q(-10,31)}C${q(-12,20)} ${q(-7,13)} ${q(0,13)}C${q(7,13)} ${q(12,20)} ${q(10,31)}Z`,T[t],[[`M${q(-10,31)}C${q(-12,20)} ${q(-7,13)} ${q(0,13)}C${q(-4,18)} ${q(-6,24)} ${q(-6,31)}Z`,T[3]]],{ao:4,e:1.1});
      pc(c,`M${q(-6,22)}C${q(-3,18)} ${q(3,18)} ${q(6,22)}C${q(6,28)} ${q(3,34)} ${q(0,36)}C${q(-3,34)} ${q(-6,28)} ${q(-6,22)}Z`,CO[1],[[`M${q(-6,22)}C${q(-3,18)} ${q(0,18)} ${q(1,20)}L${q(0,36)}C${q(-3,34)} ${q(-6,28)} ${q(-6,22)}Z`,CO[3]]],{ao:3,mat:0,e:.8})})}
  /* genou de face : la pointe vient vers nous */
  function genouF(c){fer(c,'M-17 -9C-12 -19 12 -19 17 -9L15 9C8 16 -8 16 -15 9Z',FE.n,[['M-17 -9C-12 -19 -3 -18 -1 -14L-3 14L-15 9Z',FE.n[2]]],{ao:7});pc(c,'M-9 -5L0 -12L9 -5L7 6L0 13L-7 6Z',CO[1],[['M-9 -5L0 -12L1 0L0 13L-7 6Z',CO[2]],['M0 -12L9 -5L1 0Z',CO[3]]],{ao:4,mat:0,e:1});rivet(c,-12,-5,1.6);rivet(c,12,-5,1.6)}
  /* de face, les deux moitiés se répondent : la moitié proche fait foi */
  function deuxMoities(b){const q=mk(b.e.width,b.e.height),x=q.getContext('2d'),w=q.width,k=w/b.box[2],X=-b.box[0]*k;x.save();x.beginPath();x.rect(X-.5,0,w,q.height);x.clip();x.drawImage(b.e,0,0);x.restore();x.save();x.translate(2*X,0);x.scale(-1,1);x.beginPath();x.rect(X,0,w,q.height);x.clip();x.drawImage(b.e,0,0);x.restore();b.e.width=1;return{e:q,box:b.box}}
  const lave=b=>{const N=ACC[PH].nap,c=b.e.getContext('2d'),w=b.e.width,h=b.e.height;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';const a=c.createLinearGradient(0,0,0,h);a.addColorStop(0,N[0]);a.addColorStop(.42,N[0].replace(/[\d.]+\)$/,'0)'));a.addColorStop(.5,N[1].replace(/[\d.]+\)$/,'0)'));a.addColorStop(1,N[1]);DF.set.call(c,a);c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';return b};
  const tache=(b,x,y,rx,ry,a)=>{const c=b.e.getContext('2d'),k=b.e.width/b.box[2];c.setTransform(k*rx,0,0,k*ry,(x-b.box[0])*k,(y-b.box[1])*k);c.globalCompositeOperation='source-atop';const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(14,4,34,'+a+')');g.addColorStop(.55,'rgba(14,4,34,'+a*.72+')');g.addColorStop(1,'rgba(14,4,34,0)');DF.set.call(c,g);c.fillRect(-1,-1,2,2);c.globalCompositeOperation='source-over';return b};
  /* une étape de cuisson par appel : quatre vues entre le trois quarts et la face, puis les pièces à part */
  function cuireTour(i){if(!SP){accord();build()}const Q=SP.T||(SP.T={v:[],n:0}),L0=LUX;if(i==null)i=Q.n;if(i<Q.n)return Q.n<=TE.pas.length;const K1=TE.k;Q.n=i+1;
    if(i<TE.pas.length){const m=TE.pas[i],F=m===1,v={m},w=(L,box,fn,sym)=>{WX=larg(L,m);let b=bake(box,fn,K1);WX=null;if(F&&sym)b=deuxMoities(b);return b};LUX=[-.72*(1-m),-.7-.3*m];SANSC=true;
      const bx=lp(-94,-60,m),mx=lp(-92,-52,m);v.tet=lave(w(LTE,[bx,-292,lp(116,120,m),104],x=>tete(x),1));v.mac=w(LTE,[mx,-232,lp(84,104,m),60],machoire,1);
      v.poi=w(LBU,[-100,-270,200,122],x=>{poitrine(x);cou(x)},1);lave(v.poi);tache(v.poi,-44*(1-m),-212,74,46,.72);tache(v.poi,lp(62,78,m),-232,lp(58,40,m),30,.5);if(m>.3)tache(v.poi,-78,-232,40,30,.5*m);
      v.ven=tache(lave(w(LVE,[-72,-196,150,82],ventre,1)),0,-190,80,34,.7);v.foy=w(LBU,[-76,-254,120,104],foyer);
      const f=(L,b,d,z)=>{WX=larg(L,m);const r=bake(b,x=>feu(x,d,z||2.8,1),.55);WX=null;return r};
      v.poiC=f(LBU,[-98,-252,190,96],'M-31 -228L-52 -232L-66 -224L-86 -230M-15 -216L12 -228L34 -222L50 -236M-22 -186L4 -180L26 -188L48 -176M-32 -200L-52 -192L-66 -178M50 -236L66 -220L60 -204L84 -190M-66 -224L-76 -206L-70 -190M8 -180L14 -166');
      v.venC=f(LVE,[-56,-182,120,56],'M-26 -174L-34 -160L-24 -150L-32 -136M-24 -166L4 -160L12 -146M30 -174L40 -160L34 -146');v.tetC=f(LTE,[-60,-276,110,68],'M-48 -268L-44 -256L-52 -250L-46 -242M-70 -236L-68 -226L-74 -218M-30 -262L-22 -258L-14 -262',2.1);
      SANSC=false;const co=(A,w0,n,cs)=>{const X=A.map(p=>p[0]),x0=Math.min(...X)-20,x1=Math.max(...X)+20;return bake([x0,-340,x1-x0,100],x=>corne(x,A,w0,n,cs),K1)};v.cN=[0,.3].map(z=>co(coN(m),17.5,8,z));v.cF=[0,.3].map(z=>co(coF(m),lp(13,17.5,m),m>.5?8:7,z));Q.v[i]=v}
    else if(i===TE.pas.length){SANSC=true;Q.tet0=lave(bake([-94,-292,116,104],x=>tete(x)));SANSC=false;Q.cF0=[0,.3].map(z=>z?bake([-124,-326,84,84],x=>corne(x,COR_L,13,7,z)):SP.corL);Q.cN0=[0,.3].map(z=>bake([-34,-336,106,104],x=>corne(x,COR_P,17.5,8,z)));
      /* l'enclume de l'autre épaule : entière ou brisée, lumière du même côté */
      LUX=[.72,-.7];Q.pm=[0,1].map(z=>lave(bake([-174,-272,142,86],x=>{x.scale(-1,1);paulR(x);if(z)coupe(x,1)},K1)));LUX=L0;
      Q.plB=lave(bake([-146,-262,110,72],x=>{paulL(x);x.save();x.translate(-0,0);x.scale(-1,1);x.save();x.globalCompositeOperation='destination-out';x.fill(P('M98 -276L94 -254L103 -244L93 -234L103 -222L98 -190L160 -190L160 -280Z'));x.restore();x.save();x.globalCompositeOperation='source-atop';x.fillStyle='#7c1f16';x.fill(P('M99 -270L91 -254L100 -244L90 -234L100 -221L97 -196L106 -196L110 -270Z'));x.restore();feu(x,'M98 -266L94 -254L103 -244L93 -234L103 -222L99 -206',2.4,1);feu(x,'M94 -246L84 -242L76 -247M93 -234L82 -229',1.6,1);x.restore()}));
      LUX=[0,-1];Q.pie=lave(bake([-32,-20,64,60],piedF,K1));Q.gen=lave(bake([-24,-24,48,44],genouF,K1))}
    LUX=L0;return Q.n<=TE.pas.length}
  /* la vue la plus proche, glissée jusqu'à la bonne pose */
  function vue(m){const V=SP.T.v;let b=null,d=m;for(const v of V)if(Math.abs(v.m-m)<d){d=Math.abs(v.m-m);b=v}return b}
  const glisse=(c,cx,m,v)=>{const m0=v?v.m:0;c.translate(-cx*(m-m0),0)};
  function membre(c,A,E,W,a0,b0,f,vn,sil,m){const u=Math.hypot(E[0]-A[0],E[1]-A[1])/L1,w=Math.hypot(W[0]-E[0],W[1]-E[1])/L2,a1=Math.atan2(E[1]-A[1],E[0]-A[0]),a2=Math.atan2(W[1]-E[1],W[0]-E[0]);
    seg(c,SP.br1[f],A[0],A[1],a1,Math.max(.55,u),1);if(vn>.01&&!sil){c.save();c.globalAlpha*=vn;seg(c,SP.br1C[f],A[0],A[1],a1,Math.max(.55,u),1);c.restore()}main(c,W,a2,f,m);seg(c,SP.br2[f],E[0],E[1],a2,Math.max(.6,w),1);if(vn>.01&&!sil){c.save();c.globalAlpha*=vn;seg(c,SP.br2C[f],E[0],E[1],a2,Math.max(.6,w),1);c.restore()}
    const ux=2*E[0]-A[0]-W[0],uy=2*E[1]-A[1]-W[1];seg(c,SP.cou[f],E[0],E[1],Math.hypot(ux,uy)<4?a1-1.57:Math.atan2(uy,ux),.92)}
  const lisseU=u=>u*u*(3-2*u);
  function tourCore(c,o,g0,sil){const R=o.tour,at=R.b,ah=R.h,ab=R.s,t=o.t||0,mt=1-Math.abs(at),mh=1-Math.abs(ah),mb=1-Math.abs(ab),st_=at<=0?1:-1,sh=ah<=0?1:-1,Q=SP.T;
    /* l'inclinaison change de côté avec lui */
    const O={lean:-at*o.lean,drop:o.drop+7*mt,plie:o.plie,sx:o.sx},g=frame(O),A=g.A,pt=g.pt,B=rep(O,g.dr,.22,-112),V=rep(O,g.dr,.6,-122),app=M=>c.transform(M[0],M[1],M[2],M[3],M[4],M[5]);
    const rg=o.rage||0,ca=Math.min(1,Math.max(o.fissure||0,rg)*1.5),ra=Math.min(1,Math.max(0,(rg-.35)*3)),rl=Math.min(1,Math.max(0,(rg-.7)*4)),warm=o.warm||1,fl=.85+.15*Math.sin(t*9),pul=.72+.28*Math.sin(t*2.2-.6),sf=Math.sin(t*2.2);
    const vx=MV.vx,tour=R.v||0,tas=res('tas',O.lean*.5-vx*.0016+tour*.05,8,.28),ven=Math.max(-40,Math.min(40,res('ven',-vx*.1-O.lean*40-tour*5,9,.6))),cha=res('cha',O.lean*18+vx*.03-tour*3,8,.22),cro=res('cro',-O.lean*.2-vx*.0022-tour*.05,6.5,.16);
    c.save();
    /* queue : ses points sont donnés à l'écran, la racine tient au bassin */
    {const P0=R.q.map(q=>q.slice()),r0=B.pt(T3(8,0,-8,ab),-128),d=B.pt(P0[0][0],P0[0][1]);P0[1][0]+=d[0]-P0[0][0];P0[1][1]+=d[1]-P0[0][1];P0[0]=r0;queue(c,P0,o,0)}
    /* marteau dans le dos, sur son épaule gauche : elle passe derrière lui */
    const hp=pt(T3(94,80,46,at),-256),ha=T3(-62,-70,-80,at)*D+O.lean;if(!sil){c.save();c.translate(hp[0]+50*Math.cos(ha),hp[1]+50*Math.sin(ha));c.rotate(ha);img(c,SP.ham);c.restore()}
    /* jambes : chaque pied se replace à son tour ; le genou suit la pointe du pied */
    const jambe=(gauche,L)=>{const j=gauche?1:-1,ph=L.a,near=gauche?ph<.4:ph>-.4,h=B.pt(j*T3(gauche?32:33,33,gauche?33:32,ab),-106),C=gauche?V3(CN,[63,-29],mir(CF),ph):V3(CF,[-63,-29],mir(CN),ph),k=gauche?T3(1.06,1.02,.95,ph):T3(.95,1.02,1.06,ph),an=[C[0]+L.x,C[1]-L.y*.8],f=near?0:1;
      const lim=(LT+LS)*k-1.5,dx=an[0]-h[0],mm=Math.sqrt(Math.max(400,lim*lim-dx*dx));if(an[1]-h[1]>mm)h[1]=an[1]-mm;
      const [G1,Z]=ik(h,an,1,LT*k,LS*k),[G2]=ik(h,an,-1,LT*k,LS*k),q=lisseU((ph+1)/2),G=mixP(G1,G2,q),mi=ph>0,e=Math.abs(ph),U=mi?mir:p=>p,H=U(h),N=U(G),W=U(Z);
      c.save();if(mi)c.scale(-1,1);const a1=Math.atan2(N[1]-H[1],N[0]-H[0])-Math.PI/2,a2=Math.atan2(W[1]-N[1],W[0]-N[0])-Math.PI/2,l1=Math.hypot(N[0]-H[0],N[1]-H[1])/(LT*k),l2=Math.hypot(W[0]-N[0],W[1]-N[1])/(LS*k),p=-Math.min(.5,L.y*.011)*e;
      const lay=(s,x,y,a,sx,sy,C)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k*(sx||1),k*(sy||1));img(c,Array.isArray(s)?s[f]:s);if(C&&rl>0)voile(c,C[f],rl);c.restore()};
      lay(SP.cui,H[0],H[1],a1,1,.94*Math.max(.8,l1),SP.cuiC);lay(SP.tib,N[0],N[1],a2,1,.95*Math.max(.85,l2),SP.tibC);
      if(e>.42)lay(SP.pie,W[0],W[1],p,lp(.62,1,cl((e-.42)/.58)),1,SP.pieC);else lay(Q.pie,W[0]-e*9,W[1],0,1+e*.12,1);
      lay(SP.chv,W[0],W[1],a2*.62,lp(.94,1,e));if(e>.42)lay(SP.gen,N[0],N[1],(a1+a2)/2,lp(.7,1,cl((e-.42)/.58)));else lay(Q.gen,N[0]-e*5,N[1],(a1+a2)/2);c.restore()};
    if(ab<0){jambe(0,R.fr);jambe(1,R.fl)}else{jambe(1,R.fl);jambe(0,R.fr)}
    /* ventre, bassin */
    const vt=vue(mt);
    c.save();app(V.A);c.scale(st_,1);glisse(c,-21,mt,vt);img(c,vt?vt.ven:SP.ven);voile(c,vt?vt.venC:SP.venC,ca);c.restore();
    c.save();app(B.A);{const s=ab<=0?1:-1;c.scale(s,1);img(c,SP.han);const w=-tas*s;seg(c,SP.pag,-7*(1-mb),-116,w*.9);if(mb>.5){c.save();c.scale(-1,1);seg(c,SP.tasN,33,-122.5,-.22-w*.9,.96);c.restore()}else seg(c,SP.tasF,-35,-123,.24+w,lp(1,1.14,mb*2));seg(c,SP.tasN,lp(29,33,mb),-122,-.2+w*.85,lp(1,.96,mb));c.translate(5*mb,0);img(c,SP.bas)}c.restore();
    /* poitrine */
    c.save();app(A);halo(c,T3(-24,0,24,at),-205,90,.3*warm*fl);c.scale(st_,1);c.translate(0,-180);c.scale(1+.01*sf,1+.014*sf);c.translate(0,180);glisse(c,-21,mt,vt);img(c,vt?vt.poi:SP.poi);if(vt)voile(c,vt.poiC,ca);else{voile(c,SP.poiC,ca);voile(c,SP.poiR,ra)}voile(c,vt?vt.foy:SP.foy,.78+.22*pul+warm*.05);c.restore();
    halo(c,...pt(T3(-24,0,24,at),-200),44,.38*pul*warm);
    /* repère de la tête */
    const hd=(o.dF+o.dN)/2,HX=T3(hd,0,-hd,ah),lk=-ah*((o.look||0)+(o.tete||0)),PVx=T3(-36,0,36,ah),bas=9*mh,vh=vue(mh),
      headM=()=>{app(A);c.translate(HX+PVx,-206+bas);c.rotate(lk);c.translate(-PVx,206);c.scale(sh,1);const z=1.08+.05*mh;c.translate(-46*(1-mh),-230);c.scale(z,z);c.translate(46*(1-mh),230)},cg=!!o.brise;   /* la corne brisée est la gauche : proche au départ, lointaine à l'arrivée */
    const cor=(L,L0,b)=>{c.save();headM();glisse(c,-34,mh,vh);img(c,vh?vh[L][b]:Q[L0][b]);c.restore()};
    const pointe=(x,y)=>{const m=larg(LTE,mh)(x),z=1.08+.05*mh,x1=((m+46*(1-mh))*z-46*(1-mh))*sh-PVx,y1=(y+230)*z-230+206,a=Math.cos(lk),b=Math.sin(lk);return pt(HX+PVx+x1*a-y1*b,-206+bas+x1*b+y1*a)};
    cor('cF','cF0',cg&&sh<0?1:0);
    /* bras et enclumes, du plus loin au plus proche */
    const no=o.nn||[0,0],versN=[42-o.lean*70+no[0],113+o.lean*20+no[1]],versF=o.off,face=[58,82-18*Math.sin(Math.PI*mt)*0];
    const bras3=gauche=>{const j=gauche?1:-1,near=gauche?at<.4:at>-.4,S=pt(gauche?T3(70+o.dN,71,70-o.dF,at):T3(-70+o.dF,-71,-70-o.dN,at),-215),v=gauche?V3(versN,face,mir(versF),at):V3(versF,mir(face),mir(versN),at),Ht=[S[0]+v[0],S[1]+v[1]],[E1,W]=ik(S,Ht,-1),[E2]=ik(S,Ht,1);
      /* le coude passe d'un côté à l'autre en pointant vers nous */
      const q=lisseU(cl(gauche?(at<0?0:at):(at<0?1+at:1))),E=mixP(E1,E2,q),mi=q>.5,f=near?0:1,m={g:0,f:.4+.12*Math.sin(t*1.7)+.4*mt,k:Math.max(o.griffe||0,.55*mt),po:.12*(1-mt)};c.save();if(mi){c.scale(-1,1);membre(c,mir(S),mir(E),mir(W),0,0,f,ra,sil,m)}else membre(c,S,E,W,0,0,f,ra,sil,m);c.restore();return W};
    const enclume=gauche=>{const near=gauche?at<=0:at>0,b=gauche&&o.enclume;c.save();app(A);c.scale(st_,1);const y=-1.6*sf;
      if(near){const z=lp(1,.92,mt);c.translate(38+o.dN*(1-mt)+1*mt,-230+y);c.scale(z,z);c.translate(-38,230);img(c,b?SP.paulRB:SP.paulR);voile(c,SP.paulRC,b?0:Math.min(ra,ca))}
      else if(mt<.42){const z=1+.2*mt;c.translate(-42+o.dF*(1-mt),-230+y);c.scale(z,z);c.translate(42,230);img(c,b?Q.plB:SP.paulL);voile(c,SP.paulLC,b?0:Math.min(ra,ca))}
      else{const z=lp(.76,.92,mt);c.translate(-39,-230+y);c.scale(z,z);c.translate(38,230);img(c,Q.pm[b?1:0]);if(!b){c.scale(-1,1);voile(c,SP.paulRC,Math.min(ra,ca))}}c.restore()};
    const pG=at<=0;const Wn=bras3(pG);enclume(pG);const Wf=bras3(!pG);enclume(!pG);
    /* bandoulière : de l'épaule gauche à la hanche droite, où pend la boule */
    if(!sil){const sl=B.pt(T3(-46,-50,-60,ab),-121),a=pt(T3(58+o.dN*.4,56,48,at),T3(-226,-224,-222,at)),b=pt(T3(40,26,12,at)+cha*.5,-186),d=V.pt(T3(0,-14,-26,at)+cha,-140);chaine(c,[a,b,d,sl],11,.92);c.save();c.translate(sl[0],sl[1]);c.rotate(cro);chaine(c,[[0,0],[0,6],[0,10],[0,16]],1,.8);c.translate(0,33);boulet(c,cro*2,.8);c.restore()}
    /* tête : elle mène */
    cor('cN','cN0',cg&&sh>0?1:0);
    c.save();headM();const wx=larg(LTE,mh);halo(c,wx(-34),-280,58,.42*warm*fl);
    if(!sil){c.save();c.translate(42*mh,0);couronne(c,t*1.02,warm,1,ven*sh);c.restore()}
    c.save();glisse(c,-46,mh,vh);img(c,vh?vh.tet:Q.tet0);voile(c,vh?vh.tetC:SP.tetC,ca);c.restore();const j=(Math.max(o.jaw||0,11*Math.sin(Math.PI*mh*.5)))*.95,pg=L=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(wx(p[0]),p[1]):c.moveTo(wx(p[0]),p[1]));c.closePath();c.fill()};
    if(!sil&&j>.5){c.fillStyle='#5a120e';pg([[-76,-204],[-22,-206],[-23,-196+j*.75],[-74,-194+j*lp(1.1,.75,mh)]]);c.fillStyle='#ff9d34';pg([[-70,-199],[-29,-201],[-31,-197+j*.7],[-52,-191+j*.55],[-68,-195+j*lp(1,.7,mh)]]);c.fillStyle='#ffe2a0';pg([[-62,-198],[-38,-199],[-50,-196+j*.55]])}
    c.save();c.translate(-18*(1-mh),-210);c.rotate(-j*.0085*(1-mh));c.translate(18*(1-mh),210+j*.55);glisse(c,-46,mh,vh);img(c,vh?vh.mac:SP.mac);c.restore();
    if(!sil){const ey=Math.max(o.eyes||0,mh*.9);halo(c,wx(-40),-237,20+24*ey,.7*ey);halo(c,wx(-68),-237,14+18*ey,.6*ey);c.save();c.globalAlpha*=Math.min(1,ey);c.fillStyle='#fff7d4';
      for(const L of [[[-76,-242],[-60,-231.6],[-63.6,-229],[-73.6,-234.6]],[[-52,-229.6],[-27,-247],[-31.4,-236],[-45,-227.4]]])pg(L);c.restore()}
    c.restore();c.restore();if(sil)return null;
    return{pt,far:pt(-70,-215),near:pt(70,-215),fa:{W:Wf},na:{W:Wn},head:pointe(-40,-260),mouth:pointe(-50,-200),gueule:pointe(-58,-207),coeur:pt(T3(-20,0,20,at),-185)}}
