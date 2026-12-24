  /* ==== corps libre (fin du chapitre) : les mêmes pièces peintes, montées en chaîne. Le bassin porte le ventre, qui porte la poitrine, qui porte la tête et les épaules ;
     mains, chevilles et genoux ont leur place à eux : un appui reste où il est posé pendant que le corps bouge au-dessus. Repère de pose habituel, sol à 0.
     p : hx, hy bassin ; b, v, a angles du bassin, du ventre, de la poitrine (chacun par rapport au précédent) ; el largeur du tronc (couché, il se présente de profil) ;
     te tête ; ja mâchoire ; F, P chevilles [x, y, angle du pied] lointaine et proche ; kf, kn genou posé [x, y, part] ;
     H, N mains lointaine et proche [x, y] ; ha, na angle de la main sur le sol (sinon elle suit l'avant-bras) ; hg, ng poing ; ho, no doigts ouverts ; pl, pr épaulières ; hs, ns côté du coude, de -1 à 1 : il passe d'un côté à l'autre en tournant, jamais d'un coup ; nDev bras proche devant ;
     q queue (3 points, à plat) ; feu couronne ; foy foyer ; ca, ra, rl fissures ; yeux, clos ; ham marteau tenu {x, y, a} ==== */
  const mm=(M,N)=>[M[0]*N[0]+M[2]*N[1],M[1]*N[0]+M[3]*N[1],M[0]*N[2]+M[2]*N[3],M[1]*N[2]+M[3]*N[3],M[0]*N[4]+M[2]*N[5]+M[4],M[1]*N[4]+M[3]*N[5]+M[5]],
    ro=(a,x,y,s)=>{const C=Math.cos(a),S=Math.sin(a),k=s||1;return[k*C,k*S,-S,C,x-k*C*x+S*y,y-k*S*x-C*y]},ap=(M,x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],norm=a=>a-TAU*Math.round(a/TAU);
  function monte(p){const E=p.el||1,B=mm([1,0,0,1,p.hx,p.hy],ro(p.b,0,-112)),V=mm(B,ro(p.v,0,-122)),A=mm(V,ro(p.a,0,-128)),e=M=>mm(M,[E,0,0,1,0,0]);
    const h=mm(A,[1,0,0,1,-36*E,0]);return{B:e(B),V:e(V),A:e(A),T:mm(mm(h,ro(p.te,0,-206)),[1.08,0,0,1.08,36+46*.08,230*.08]),ang:p.b+p.v+p.a}}
  function vif(c,p){accord();if(!SP)build();else LB.mem.use('c1-colosse');tic(p.t||0,c);const deux=(x,M)=>{const y=LIS.px(x);y.save();y.translate(LIS.d[0],LIS.d[1]);vifCore(y,p,M,true);y.restore();return vifCore(x,p,M,false)},M=monte(p),fl=p.flash||0,fr=p.froid||0;
    if(p.dos)p.dos(c,M);
    if(!(fl>.01||fr>.01))return deux(c,M);
    const cv=c.canvas,T=c.getTransform(),lw=LB.ailes.rw(cv),dx=(lw-cv.width)/2;if(!LAY)LAY=document.createElement('canvas');if(LAY.width!==lw||LAY.height!==cv.height){LAY.width=lw;LAY.height=cv.height}
    const x=LAY.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,LAY.width,LAY.height);x.setTransform(T.a,T.b,T.c,T.d,T.e+dx,T.f);const g=deux(x,M);
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';if(fr>.01){x.fillStyle='rgba(30,22,48,'+.5*Math.min(1,fr)+')';x.fillRect(0,0,LAY.width,LAY.height)}if(fl>.01){x.fillStyle='rgba(255,246,214,'+Math.min(1,fl)+')';x.fillRect(0,0,LAY.width,LAY.height)}
    x.globalCompositeOperation='source-over';c.save();LB.ailes.raw(c);c.drawImage(LAY,0,0);c.restore();return g}
  /* les mêmes points sans rien dessiner : la scène y accroche le Veilleur, les éclats, les ombres */
  function os(p){const M=monte(p),E=p.el||1,B=M.B,A=M.A,k=(f,H,q,kn,s)=>{const G=ik(H,q,1,LT*s,LS*s)[0];return kn&&kn[2]>0?[lp(G[0],kn[0],kn[2]),lp(G[1],kn[1],kn[2])]:G};
    return{A:(x,y)=>ap(A,x,y),B:(x,y)=>ap(B,x,y),T:(x,y)=>ap(M.T,x,y),coeur:ap(A,-20,-185),tete:ap(M.T,-45,-262),far:ap(A,-70,-215),near:ap(A,70,-215),genF:k(1,ap(B,HF[0],HF[1]),p.F,p.kf,.95),genN:k(0,ap(B,HN[0],HN[1]),p.P,p.kn,1.06),ang:M.ang}}
  function vifCore(c,p,M,sil){BLO=p.bl||null;const t=p.t||0,app=m=>c.transform(m[0],m[1],m[2],m[3],m[4],m[5]),B=M.B,V=M.V,A=M.A,an=M.ang,E=p.el||1;
    const ca=p.ca||0,ra=p.ra||0,rl=p.rl||0,feuK=p.feu||0,foy=p.foy||0,sf=(p.sou==null?1:p.sou)*Math.sin(t*2.2),pul=foy*(.7+.3*Math.sin(t*(p.pouls||2.2)-.6));
    const vx=MV.vx,tas=res('vtas',an*.35-vx*.0016,8,.28),ven=Math.max(-40,Math.min(40,res('vven',-vx*.12-(an+p.te)*18,9,.6))),cha=res('vcha',an*16+vx*.03,8,.22),cro=res('vcro',-an*.2-vx*.0022,6.5,.16);
    const far=ap(A,-70+(p.dF||0)/E,-215),near=ap(A,70+(p.dN||0)/E,-215);
    c.save();
    {const q=p.q,r0=ap(B,8,-128),l=res('vq',an,5,.5),k=(an-l)*60;queue(c,[r0,[q[0],q[1]],[q[2]+k*.5,q[3]],[q[4]+k,q[5]]],{t},p.vieQ==null?.7:p.vieQ)}
    /* la masse : rangée dans le dos (dosM), ou encore derrière lui pendant qu'il la tire (hamDer) */
    if(p.dosM&&!sil){const q=ap(A,94,-256);c.save();c.translate(q[0],q[1]);c.rotate(-62*D+an);c.translate(50,0);img(c,SP.ham);c.restore()}
    const masse_=()=>{if(sil)return;c.save();c.translate(p.ham.x,p.ham.y);c.rotate(p.ham.a);img(c,SP.ham);c.restore()};if(p.ham&&p.hamDer)masse_();
    /* jambes */
    {const lay=(s,f,x,y,a,k)=>{if(s[f].muet&&c===LIS.P)return;c.save();c.translate(x,y);c.rotate(a);c.scale(k,s===SP.cui?k*.94:s===SP.tib?k*.95:k);img(c,s===SP.gen?piece('gen',f):s[f]);const C=s===SP.cui?SP.cuiC:s===SP.tib?SP.tibC:s===SP.pie?SP.pieC:null;if(C&&rl>0)voile(c,C[f],rl);c.restore()};
      [[1,ap(B,HF[0],HF[1]),p.F,p.kf,.95],[0,ap(B,HN[0],HN[1]),p.P,p.kn,1.06]].forEach(([f,H,q,kn,k])=>{const [G,Z]=ik(H,q,1,LT*k,LS*k);if(kn&&kn[2]>0){G[0]=lp(G[0],kn[0],kn[2]);G[1]=lp(G[1],kn[1],kn[2]);Z[0]=lp(Z[0],q[0],kn[2]);Z[1]=lp(Z[1],q[1],kn[2])}
        const a1=Math.atan2(G[1]-H[1],G[0]-H[0])-Math.PI/2,a2=Math.atan2(Z[1]-G[1],Z[0]-G[0])-Math.PI/2,r=q[2]||0,m=a1+norm(a2-a1)/2;p['_g'+f]=G;
        lay(SP.cui,f,H[0],H[1],a1,k);lay(SP.tib,f,G[0],G[1],a2,k);lay(SP.pie,f,Z[0],Z[1],r,k);lay(SP.chv,f,Z[0],Z[1],a2*.62+r*.38,k);lay(SP.gen,f,G[0],G[1],m,k)})}
    c.save();app(V);img(c,SP.ven);voile(c,SP.venC,ca);c.restore();
    c.save();app(B);img(c,SP.han);const g=p.b;seg(c,SP.pag,-7,-116,-tas-g*.8);seg(c,piece('tasF'),-35,-123,.24-tas-g*.7);seg(c,piece('tasN'),29,-122,-.2-tas-g*.55);img(c,SP.bas);c.restore();
    c.save();app(A);halo(c,-24,-205,90,.3*foy);c.translate(0,-180);c.scale(1+.012*sf,1+.017*sf);c.translate(0,180);img(c,SP.poi);voile(c,SP.poiC,ca);voile(c,SP.poiR,ra);voile(c,SP.foy,.12+.88*Math.min(1,pul*1.25));c.restore();
    halo(c,...ap(A,-24,-200),44,.42*pul);
    /* mains : posées à plat, l'angle est celui du sol ; en l'air, elles prolongent l'avant-bras */
    const main_=(S,H,g,o,w,ph,s,kw)=>{const cote=s==null?-1:s,e=ik(S,H,cote),f=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]);return{cote,g:g||0,f:Math.max(0,Math.min(1,(o==null?.42:o)+.08*Math.sin(t*1.7+ph))),k:p.gr||0,po:lp(.12+.06*Math.sin(t*1.7+ph),w==null?0:Math.max(-1.7,Math.min(1.7,norm(w-f))),w==null?0:kw==null?1:kw)}};
    const br=(f,S,H,m)=>bras(c,S,H,f,ra,m);
    const dev=p.nDev;let na=null;const proche=()=>{na=br(0,near,p.N,main_(near,p.N,p.ng,p.no,p.na,0,p.ns,p.nak))};if(!dev)proche();
    c.save();app(M.T);img(c,SP.corL);c.restore();
    const plq=(s,C,x,a)=>{c.save();app(A);c.translate(x,-215-1.6*sf);c.rotate(a||0);c.translate(-x,215);img(c,s);voile(c,C,s===SP.paulRB?0:Math.min(ra,ca));c.restore()};
    const plP=()=>plq(p.enclume?SP.paulRB:SP.paulR,SP.paulRC,70+(p.dN||0),p.pr);if(!dev)plP();
    const fa=br(1,far,p.H,main_(far,p.H,p.hg,p.ho,p.ha,1,p.hs,p.hak));
    if(p.ham&&!p.hamDer&&!sil){masse_();if(p.hg>.5)seg(c,SP.poi_[1],fa.W[0],fa.W[1],fa.an);if(p.ng>.5&&na)seg(c,SP.poi_[0],na.W[0],na.W[1],na.an)}
    plq(SP.paulL,SP.paulLC,-70+(p.dF||0),p.pl);
    /* bandoulière et boule : elles pendent droit, puis se posent sur les dalles */
    if(!sil){const a=ap(A,58,-226),m1=ap(A,40+cha*.5,-186),m2=ap(V,cha,-140),sl=ap(B,-46,-121),lib=sl[1]+49,bas=p.bas==null?-20:p.bas,bo=p.bo||0,x=Math.max(0,lib-bas),b=[sl[0]-x*.7+cro*30,Math.min(lib,bas)];chaine(c,[a,m1,m2,sl],11,.92);if(bo>0){/* boule au poing : la chaîne pend de la main ; lâchée, elle revient à la hanche */const f=q=>[lp(sl[0],fa.W[0],bo),lp(sl[1],fa.W[1],bo)][q],h=[f(0),f(1)],e=[lp(b[0],p.bt[0],bo),lp(b[1],p.bt[1],bo)],g=(p.bs==null?30:p.bs)*bo;chaine(c,[h,[(h[0]*2+e[0])/3,(h[1]*2+e[1])/3+g],[(h[0]+e[0]*2)/3,(h[1]+e[1]*2)/3+g],e],Math.max(4,Math.round(Math.hypot(e[0]-h[0],e[1]-h[1])/14)),.92);b[0]=e[0];b[1]=e[1]}else chaine(c,[sl,[sl[0],sl[1]+8],[b[0],b[1]-24],[b[0],b[1]-15]],Math.max(1,Math.round(Math.hypot(b[0]-sl[0],b[1]-15-sl[1])/13)),.8);c.save();c.translate(b[0],b[1]);boulet(c,cro*2-x*.05,.8);c.restore();p._b=b}
    /* tête ; le feu monte toujours vers le ciel, même quand elle se couche */
    c.save();app(M.T);const an2=an+p.te;halo(c,-34,-280,58,.42*feuK);
    if(!sil&&feuK>.03){c.save();c.translate(-45,-258);c.rotate(-an2*.9);c.translate(45,258);couronne(c,t*1.02,1,feuK,ven);c.restore()}
    img(c,piece(p.brise===0?'tet':'tetB'));voile(c,p.brise===0?SP.tetC:SP.tetBC,ca);const j=(p.ja||0)*.95,h=.25+.75*Math.min(1,feuK+foy*.8);
    if(!sil&&j>.5){const G=(L,col)=>{c.fillStyle=col;c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};G([[-76,-204],[-22,-206],[-23,-196+j*.75],[-74,-194+j*1.1]],'#4a0f10');c.save();c.globalAlpha*=h;G([[-70,-199],[-29,-201],[-31,-197+j*.7],[-52,-191+j*.55],[-68,-195+j]],'#ff9d34');G([[-62,-198],[-38,-199],[-50,-196+j*.55]],'#ffe2a0');c.restore()}
    c.save();c.translate(-18,-210);c.rotate(-j*.0085);c.translate(18,210+j*.55);img(c,SP.mac);c.restore();
    if(!sil){const ey=p.yeux||0,cs=p.clos||0;if(ey>.02){halo(c,-40,-237,20+24*ey,.7*ey);halo(c,-68,-237,14+18*ey,.6*ey);c.save();c.globalAlpha*=Math.min(1,ey);c.fillStyle='#fff7d4';c.fill(P(YG));c.fill(P(YP));c.restore()}
      if(cs>.01){c.save();c.beginPath();c.clip(P('M-81 -249L-60 -235L-53 -233L-22 -256L-23 -238L-43 -223L-56 -223L-79 -234Z'));c.fillStyle=tn(TP.n[2]);c.fillRect(-84,-258,64,2+35*cs);c.fillStyle='rgba(8,0,18,.45)';c.fill(P('M-84 -256L-60 -241L-53 -239L-20 -262V-250L-52 -227L-60 -229L-84 -243Z'));c.restore()}}
    c.restore();if(dev){proche();plP()}   /* couché, le bras proche est devant tout le reste */
    c.restore();if(sil)return null;
    const T_=(x,y)=>ap(M.T,x,y);return{A:(x,y)=>ap(A,x,y),B:(x,y)=>ap(B,x,y),T:T_,coeur:ap(A,-20,-185),tete:T_(-45,-262),gueule:T_(-56,-200),loin:fa.W,proche:na.W,far,near,genF:p._g1,genN:p._g0,boule:p._b,ang:an}}
