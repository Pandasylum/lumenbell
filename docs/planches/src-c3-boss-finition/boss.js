/* Planche « boss du C3 » (lot 8 de la refonte VFX) : finition des boss, silhouettes, gestes et durées inchangés.
   Dans l'IIFE du chapitre. FIN.on = Après. Recette du Colosse (26-boss-body.js) appliquée au bois :
   - chaque pièce a trois tons : ombre, aplat, plan éclairé étroit côté lune (la lune est derrière, en haut à droite) ;
   - liseré de lune pâle sur l'arête tournée vers la lune, jamais de contour vert sur toute la forme ;
   - une seule lumière chaude : la lanterne, en touche fine sur les plans qui regardent le Veilleur ;
   - la sève (teinte de la menace) reste rare et nette : yeux taillés, veines à cœur clair en rage. Aucun halo en fusion ('screen'). */
const FIN=(()=>{
  let on=true;
  const LX=.5,LY=-.86;
  const RIMc=a=>'rgba(214,214,160,'+a+')',WRM=a=>'rgba(255,190,110,'+a+')',SAP=a=>'rgba(185,207,90,'+a+')',SAPH=a=>'rgba(236,255,170,'+a+')';
  const BK=['#120d08','#241a11','#43351f'],BKF=['#0a0705','#140e09','#231a10'],BKL=['#17110a','#2d2215','#4f3f27'];
  const CLO=[['#221910','#3a2d1f','#57452f'],['#1d1724','#30273a','#4a3d55'],['#13211e','#223732','#355048'],['#27170f','#41291e','#60402e'],['#202114','#353623','#505137']];
  const SKN=[['#353023','#5a523c','#8b805f'],['#2f3628','#505b45','#7d896a'],['#383325','#61573f','#92866a']];
  const THN='#6f6d4c',BONEc='#c4c198';
  const poly=(p,f)=>qp(p,f);
  const disc=(p,r,f)=>dt(p[0],p[1],r,f);
  /* membre en volume : aplat, moitié d'ombre à l'opposé de la lune, plan éclairé étroit, liseré */
  function vl(a,c,b,w0,w1,pal,o){o=o||{};const N=o.n||9,P=[],Q=[];let sd=0;
    for(let i=0;i<=N;i++){const u=i/N,p=bz(a,c,b,u),n=nr(a,c,b,u),w=(w0+(w1-w0)*u)/2;P.push([p[0]+n[0]*w,p[1]+n[1]*w]);Q.push([p[0]-n[0]*w,p[1]-n[1]*w]);sd+=n[0]*LX+n[1]*LY}
    if(w0>=8)disc(a,w0/2*.98,pal[1]);if(w1>=8)disc(b,w1/2*.98,pal[1]);
    return band(P,Q,sd,pal,o,w0)}
  /* même volume le long d'une ligne brisée (merrains, bâtons) */
  function vr(L,w0,w1,pal,o){o=o||{};const n=L.length,P=[],Q=[];let sd=0;
    for(let i=0;i<n;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2,nx=-dy/l,ny=dx/l;P.push([L[i][0]+nx*w,L[i][1]+ny*w]);Q.push([L[i][0]-nx*w,L[i][1]-ny*w]);sd+=nx*LX+ny*LY}
    return band(P,Q,sd,pal,o,w0)}
  function band(P,Q,sd,pal,o,w0){
    if(o.flip)sd=-sd;const A=sd>=0?P:Q,B=sd>=0?Q:P,mixp=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u];
    poly(P.concat(Q.slice().reverse()),pal[1]);
    const ks=o.sh==null?.4:o.sh,kl=o.li==null?.3:o.li;
    if(ks>0)poly(B.concat(B.map((q,i)=>mixp(q,A[i],ks)).reverse()),pal[0]);
    if(kl>0)poly(A.concat(A.map((q,i)=>mixp(q,B[i],kl)).reverse()),pal[2]);
    if(o.rim)line(A,RIMc(o.rim),o.rw||Math.max(1,w0/11));
    if(o.warm)line(B.slice(1,-1),WRM(o.warm),1.1);
    return{A,B}}
  /* veine de sève : trait sombre, sève, cœur clair. Nette, sans flou. */
  function vein(P,a,w){if(a<=.02)return;line(P,'rgba(20,36,10,'+Math.min(1,a*1.2)+')',w+2);line(P,SAP(a),w);if(a>.35)line(P,SAPH((a-.35)*1.2),w*.4)}
  /* œil taillé : orbite creuse, feuille de sève, cœur pâle ; la lueur est un petit disque, jamais une fusion */
  function eyeLeaf(x,y,rx,ry,a,rg){if(a<=.02)return;const g=X.createRadialGradient(x,y,0,x,y,rx*2.6+rg*4);g.addColorStop(0,SAP(.42*a));g.addColorStop(1,SAP(0));X.fillStyle=g;X.beginPath();X.arc(x,y,rx*2.6+rg*4,0,TAU);X.fill();
    X.globalAlpha=Math.min(1,a);poly([[x-rx,y+ry*.5],[x-rx*.2,y-ry],[x+rx,y-ry*.45],[x+rx*.25,y+ry]],EYE);poly([[x-rx*.45,y+ry*.2],[x,y-ry*.5],[x+rx*.5,y-ry*.2],[x+.1*rx,y+ry*.45]],'#f6ffd2');X.globalAlpha=1}
  function hand(h,dir,len,pal,sc,rim){const a0=Math.atan2(dir[1],dir[0]);
    for(let j=0;j<5;j++){const a=a0+(j-2)*.3,l=len*sc*(j===0||j===4?.78:1),e=[h[0]+Math.cos(a)*l*1.4,h[1]+Math.sin(a)*l*1.4],c=[h[0]+Math.cos(a)*l*.6,h[1]+Math.sin(a)*l*.6+5];
      vl(h,c,e,7.5*sc,1.2,pal,{n:6,rim:j<3?rim:0,sh:.45,li:.26,rw:.9})}
    disc(h,4.6*sc,pal[1])}

  /* ================= P1 : un égaré ================= */
  function egare(o){
    const t=o.t,k=o.k,b=o.beat,sw=Math.sin(t*1.1+k*1.7),rg=o.rage||0,rs=o.raise||0,rc=o.reach||0,spk=(o.spk==null?1:o.spk)*(1+.45*rg),lie=o.lie||0;
    const lean=.17+RN(k+3)*.1+rc*.18-rs*.1+(o.bow||0),nod=b*(.05+.03*rg)+(o.nod||0),CL=CLO[k%5],SK=SKN[k%3];
    /* jambes : chausses sombres, genou noué, pieds en racines qui mordent le sol */
    vl([10,-80],[18,-46],[20,-3],24,16,BKF,{sh:0,li:.22});
    vl([-8,-80],[-19,-46],[-15,-3],26,17,BK,{rim:.28,li:.3});
    poly([[-24,-52],[-13,-56],[-8,-44],[-16,-36],[-25,-42]],BKL[1]);line([[-24,-52],[-13,-56],[-8,-44]],RIMc(.3),1.2);
    for(let f=0;f<2;f++){const fx=f?20:-15;for(let j=0;j<3;j++)vl([fx,-4],[fx-12-j*6,2+j],[fx-28-j*8-(f?0:6),3+j*2],9-j,1.2,f?BKF:BK,{n:6,rim:f?0:.3,sh:.3})}
    X.save();X.translate(0,-80);X.rotate(-lean+sw*.012);
    /* bras de l'arrière, dans l'ombre du corps */
    const hFar=[lerp(-56,-40,rs)-rc*70,lerp(-64,-176,rs)+sw*3+rc*8],eFar=[lerp(-8,-56,rs)-rc*30,lerp(-30,-112,rs)];
    vl([14,-80],[eFar[0]+10,eFar[1]-6],hFar,17,11,BKF,{sh:0,li:.25});hand(hFar,[-1,.35+rs*-.5],17,[SK[0],SK[0],SK[1]],.8,0);
    /* racines-bois du dos : la silhouette qui menace, découpée sur la lune (liseré de lune franc) */
    for(let i=0;i<4;i++){const u=i/3,a=[14-u*6,-38-u*40],
        e=[26+i*17*spk+Math.sin(t*1.5+i+k)*5*(1+rg),-100-(96+30*Math.sin(i*1.9+1))*spk],c=[a[0]+28+i*6,a[1]-70*spk+10],pal=i%2?BK:BKL;
      const f1=bz(a,c,e,.55),f2=bz(a,c,e,.78);
      vl(f2,[f2[0]+12,f2[1]-18*spk],[f2[0]+30*spk,f2[1]-44*spk],8,1.4,BK,{n:6,rim:.5,rw:1});
      vl(a,c,e,24-i*2,2,pal,{n:12,rim:.55,rw:1.5,sh:.42,li:.28});
      vl(f1,[f1[0]-6,f1[1]-26*spk],[f1[0]-22*spk,f1[1]-56*spk],10,1.4,pal,{n:7,rim:.45,rw:1.1});
      /* nœuds et épines pâles */
      for(let q=1;q<=3;q++){const uu=q/4+.04,p=bz(a,c,e,uu),n=nr(a,c,e,uu),s=q%2?1:-1,L=9*spk+3;poly([[p[0]-2,p[1]+2],[p[0]+n[0]*s*L,p[1]+n[1]*s*L-L*.35],[p[0]+3,p[1]-2]],THN)}
      if(rg>.05){const V=[];for(let q=1;q<=7;q++)V.push(bz(a,c,e,q/8));vein(V,rg*.8*(.6+.4*b),1.4)}
      disc(e,1.5+2.6*rg,SAPH(.3+.6*rg))}
    /* tunique : dessous déchiré plus sombre, aplat, flanc du dos dans l'ombre, plan clair étroit sur le devant */
    const hem=[];for(let i=0;i<=7;i++)hem.push([-28+i*8.6,4+(i%2?10+RN(k+i)*8:-2)]);
    poly([[-24,-20],[36,-24]].concat(hem.map((p,i)=>[p[0]+3,p[1]+5+(i%2?0:5)]).reverse()),CL[0]);
    poly([[-26,-88],[-6,-100],[14,-98],[34,-86],[38,-40]].concat(hem.slice().reverse()),CL[1]);
    poly([[16,-98],[34,-86],[38,-40],[32,4],[18,2],[21,-42]],CL[0]);
    poly([[-26,-88],[-15,-95],[-13,-52],[-19,-10],[-28,-6],[-24,-50]],CL[2]);
    line([[-26,-88],[-24,-50],[-28,-6]],WRM(.22),1.3);
    line([[34,-86],[38,-40],[32,4]],RIMc(.5),1.8);
    /* plis qui tombent de la ceinture, ombre portée de la tête sur la poitrine */
    for(let i=0;i<4;i++){const x=-18+i*11;poly([[x,-10],[x+3,-10],[x+2+RN(k+i+20)*3,2+(i%2?6:0)]],'rgba(0,0,0,.32)')}
    el(-12,-90,16,7,'rgba(0,0,0,.4)',-.2);
    /* la déchirure de la poitrine : côtes d'écorce, la sève au fond */
    poly([[-17,-76],[-5,-82],[5,-64],[1,-40],[-11,-31],[-20,-52]],'#0a0705');
    for(let i=0;i<4;i++){const y=-72+i*10;line([[-17+i*.8,y+4-i],[-10+RN(k+i)*3,y+1],[2-i*.9,y+7-i*.6]],'rgba(150,146,108,'+(.48-i*.08)+')',2.4-i*.25)}
    line([[-17,-76],[-5,-82],[5,-64]],'rgba(0,0,0,.55)',1.4);
    vein([[-12,-44],[-8,-39],[-9,-33]],.2+.7*rg*(.6+.4*b),1.2);
    /* ceinture de corde */
    line([[-28,-8],[34,-12]],'#0e0906',5.5);line([[-27,-9.8],[33,-13.6]],'#5a4a30',1.2);line([[-22,-6],[-21,8],[-24,13]],'#2a1d10',2.6);
    /* écorce qui gagne : épaulière du dos à trois facettes, plaque des reins, épaule de devant */
    poly([[6,-102],[34,-94],[46,-62],[26,-50],[4,-72]],BK[1]);poly([[6,-102],[34,-94],[40,-78],[14,-86]],BKL[2]);poly([[4,-72],[14,-86],[40,-78],[46,-62],[26,-50]],BK[0]);
    line([[6,-102],[34,-94],[46,-62]],RIMc(.6),2);line([[14,-86],[40,-78]],'rgba(0,0,0,.5)',1.3);
    for(let q=0;q<3;q++)line([[13+q*8,-99+q*2.4],[16+q*8,-88+q*3]],'rgba(0,0,0,.4)',1.3);
    poly([[18,-56],[38,-48],[36,-18],[18,-14],[12,-38]],BK[0]);poly([[18,-56],[38,-48],[37,-40],[17,-47]],BKL[1]);line([[18,-56],[38,-48],[36,-18]],RIMc(.42),1.5);
    poly([[-26,-90],[-8,-102],[2,-92],[-10,-80]],BKL[1]);poly([[-26,-90],[-8,-102],[-6,-96],[-20,-87]],BKL[2]);line([[-26,-90],[-8,-102],[2,-92]],RIMc(.32),1.4);
    /* cou décharné */
    vl([-2,-96],[-12,-104],[-22,-108],22,16,SK,{sh:.5,li:.2});line([[-6,-90],[-14,-100],[-22,-103]],'rgba(0,0,0,.35)',1.6);
    /* ----- tête, penchée en avant : crâne maigre, arcade lourde, orbites creuses, mâchoire qui tombe (elle fredonne) ----- */
    X.save();X.translate(-22,-108);X.scale(1.22,1.22);X.rotate(-.34-nod);
    const mo=.25+.75*o.mouth,j=mo*7;
    /* chevelure d'écorce, mèches à la nuque */
    for(let i=0;i<3;i++)vl([14+i*3,-2],[18+i*3+sw,8],[15+i*4+sw*1.5,16+i*4],5,1,BKF,{n:5,sh:0,li:0});
    poly([[-14,-33],[-6,-39],[4,-42],[14,-38],[21,-30],[25,-17],[22,-2],[14,8],[5,3],[7,-19],[-3,-29]],'#15100a');
    poly([[-14,-33],[-6,-39],[4,-42],[14,-38],[11,-33],[1,-36],[-9,-30]],'#2a2116');
    line([[4,-42],[14,-38],[21,-30],[25,-17],[22,-2]],RIMc(.5),1.5);
    if(k%3===0){vl([6,-36],[10,-46],[16,-58],6,1,BKL,{n:5,rim:.5,rw:1});vl([0,-37],[0,-50],[-4,-60],5,1,BKL,{n:5,rim:.45,rw:1})}
    /* face : aplat, côté de la tête dans l'ombre, plan du front et de la pommette vers la lanterne */
    poly([[-13,-31],[-18,-21],[-19,-12],[-21,-8],[-18,-5],[-16,3+j*.7],[-12,9+j],[-3,8+j*.7],[7,1],[8,-19],[-3,-30]],SK[1]);
    poly([[-3,-30],[8,-19],[7,1],[-3,8+j*.7],[-5,-3],[-1,-17]],SK[0]);
    poly([[-13,-31],[-18,-21],[-19,-12],[-13,-9],[-8,-22]],SK[2]);
    poly([[-12,-7],[-3,-9],[-5,2+j*.5],[-10,0]],'rgba(0,0,0,.34)');
    line([[-13,-31],[-18,-21],[-19,-12],[-21,-8]],WRM(.38),1.2);
    /* gueule : cavité noire, dents d'en haut, mâchoire */
    poly([[-18,-5],[-10,-6],[-3,-4],[-4,3+j],[-11,6+j],[-16,2+j*.7]],'#070403');
    for(let i=0;i<4;i++){const x=-16.2+i*3.2;poly([[x,-5.4+i*.15],[x+1.7,-5.6+i*.15],[x+.9,-3.2+i*.15-(i%2)*.6]],'#a8a47c')}
    for(let i=0;i<3;i++){const x=-14.2+i*3.2;poly([[x,3.6+j*.86],[x+1.6,4.1+j*.9],[x+.8,2+j*.84]],'#7d7a58')}
    line([[-16,3+j*.7],[-12,9+j],[-3,8+j*.7]],'rgba(0,0,0,.4)',1.2);
    /* orbites et arcade : un V lourd qui écrase le regard */
    poly([[-18,-17],[-10,-18],[-9,-11],[-15,-9]],'#060403');poly([[-6,-18],[6,-18],[7,-10],[-3,-8]],'#060403');
    poly([[-20,-21],[-10,-26],[2,-25],[10,-20],[9,-15],[1,-19],[-8,-17],[-18,-14]],'#19120a');poly([[-20,-21],[-10,-26],[2,-25],[1,-22],[-10,-23]],'#33281a');
    line([[-20,-21],[-10,-26],[2,-25],[10,-20]],RIMc(.3),1.1);
    line([[-10,-17],[-11,-9]],'rgba(0,0,0,.5)',1.4);
    /* fissures d'écorce qui descendent sur la joue */
    line([[4,-24],[2,-14],[5,-6]],'rgba(0,0,0,.45)',1.1);line([[-2,-27],[-4,-21]],'rgba(0,0,0,.4)',1);
    const eg=(.6+.4*rg)*(o.eyes==null?1:o.eyes);
    eyeLeaf(-13.4,-13.2,2.5,1.7,eg*.9,rg);eyeLeaf(.6,-13.4,3.7,2.4,eg,rg);
    X.restore();
    /* bras de devant : manche déchirée, avant-bras nu pris dans l'écorce, longue main de racines */
    const hN=[lerp(-62,-44,rs)-rc*128,lerp(-28,-180,rs)+sw*4+rc*(-4)],eN=[lerp(-30,-70,rs)-rc*60,lerp(-46,-122,rs)+rc*(10)];
    vl([-20,-86],[eN[0]-8,eN[1]-14],eN,23,14,CL,{rim:.22,warm:.16,sh:.46,li:.22});
    const mid=[lerp(eN[0],hN[0],.5),lerp(eN[1],hN[1],.5)+(rs?0:10)];
    vl(eN,mid,hN,15,10,SK,{rim:.3,warm:.25,sh:.42});
    {const q=bz(eN,mid,hN,.5),qc=bz(eN,mid,hN,.25);vl(eN,qc,q,17,11,BKL,{n:6,rim:.4,rw:1.1});const n=nr(eN,mid,hN,.5);poly([[q[0]+n[0]*5,q[1]+n[1]*5],[q[0]-n[0]*5,q[1]-n[1]*5],bz(eN,mid,hN,.64)],BKL[1])}
    {const d=nr(eN,mid,hN,.1),tx=bz(eN,mid,hN,.2),ux=[tx[0]-eN[0],tx[1]-eN[1]];for(let i=-1;i<=1;i++)poly([[eN[0]+d[0]*(i*5-3),eN[1]+d[1]*(i*5-3)],[eN[0]+d[0]*(i*5+3),eN[1]+d[1]*(i*5+3)],[eN[0]+d[0]*i*5+ux[0]*(1.1+.5*(i&1)),eN[1]+d[1]*i*5+ux[1]*(1.1+.5*(i&1))]],CL[i?1:0])}
    hand(hN,[-1,.2+rs*-.6+rc*-.1],21,SK,1.1,.4);
    if(rg>.05)vein([eN,mid,hN],rg*.6*(.6+.4*b),1.2);
    X.restore()}

  /* ================= P2 : le chef aux ramures ================= */
  const ANT=['#2c2619','#5b553e','#a59d76'],ANTF=['#1b1c15','#33362a','#5a5f4d'],FC=['#2a2519','#565040','#8f876a'],MS=['#1a2614','#28391f','#3a522c'];
  function antlerF(B,t,ph,rg,brk,front,I){const sw=Math.sin(t*.9+ph)*.03;X.save();X.translate(B.base[0],B.base[1]);X.rotate(.2+sw);X.scale(.9,.9);X.translate(-B.base[0],-B.base[1]);
    const P=I.smooth([B.base].concat(B.pts),5),N=P.length-1,at=u=>P[Math.round(u*N)],pal=front?ANT:ANTF,bb=.6+.4*beat(t);
    /* mousse pendue, derrière le bois */
    [[.3,46],[.55,34],[.7,26],[.88,20]].forEach(([u,len],n)=>{const a=at(u),s=Math.sin(t*1.3+n+ph)*4*(1+rg*2),pts=[];for(let q=0;q<=6;q++){const v=q/6;pts.push([a[0]+s*v*v+Math.sin(v*5+n)*1.5,a[1]+v*len*(1-rg*.35)])}
      line(pts,front?MS[1]:MS[0],3.4-n*.4);line(pts.slice(0,4),front?MS[2]:MS[1],1.2)});
    B.tines.forEach(([u,ang,len,w],n)=>{if(front&&brk&&n===2)return;const a=at(u),e=[a[0]+Math.cos(ang)*len,a[1]+Math.sin(ang)*len],c=[a[0]+Math.cos(ang+.3)*len*.55,a[1]+Math.sin(ang+.3)*len*.55];
      vl(a,c,e,w*1.4,1.4,pal,{n:7,rim:front?.6:.3,rw:1.1,sh:.45,li:.3});if(rg>.02)vein([bz(a,c,e,.25),bz(a,c,e,.6),bz(a,c,e,.9)],rg*.7*bb,1.1);disc(e,1.3+1.8*rg,SAPH(.25+.6*rg*bb))});
    vr(P,B.w[0]*1.35,B.w[1]*1.3,pal,{rim:front?.65:.32,rw:1.4,sh:.45,li:.3});
    /* meule : la couronne noueuse à la base du merrain */
    const b0=P[0],b1=P[2];poly([[b0[0]-10,b0[1]+4],[b0[0]-12,b0[1]-6],[b1[0]-6,b1[1]-8],[b1[0]+10,b1[1]],[b0[0]+12,b0[1]+6]],pal[0]);line([[b0[0]-12,b0[1]-6],[b1[0]-6,b1[1]-8]],RIMc(front?.4:.2),1.2);
    for(let i=2;i<N-2;i+=3){const q=P[i],r=P[i+1];line([[q[0]+2,q[1]+1],[r[0]+2,r[1]+1]],'rgba(0,0,0,.28)',1.1)}
    if(rg>.02)vein(P.filter((q,i)=>i%2===0),rg*.7*bb,1.5);
    disc(P[N],1.3+1.8*rg,SAPH(.25+.6*rg*bb));
    X.restore()}
  function chefHead(o,t,I){const jaw=o.jaw||0,rg=o.rg||0,eyes=o.eyes==null?1:o.eyes,jy=jaw*14;
    antlerF(I.BF,t,1.3,rg,0,false,I);antlerF(I.BN,t,0,rg,o.brk,true,I);
    /* capuche d'écorce derrière le masque */
    poly([[-8,-33],[14,-39],[30,-20],[32,4],[24,20],[12,24],[8,10],[16,-8],[11,-27]],'#120c08');poly([[-8,-33],[14,-39],[30,-20],[24,-18],[12,-32],[-4,-29]],'#2a2015');
    line([[14,-39],[30,-20],[32,4],[24,20]],RIMc(.5),1.8);
    /* barbe de mousse et de radicelles */
    for(let i=0;i<7;i++){const x0=-18+i*5,len=34+RN(i+20)*30+jaw*10,s=Math.sin(t*1.2+i)*3*(1+rg*2),pts=[];for(let q=0;q<=6;q++){const v=q/6;pts.push([x0+s*v*v-v*8,26+jaw*10+v*len])}
      line(pts,i%2?MS[0]:'#1a130c',4.4-i*.3);if(i%2===0)line(pts.slice(1,5),MS[2],1.1)}
    /* masque d'écorce pâle : aplat, côté dans l'ombre, plan du front vers la lanterne */
    poly([[-26,-18],[-19,-31],[-4,-35],[11,-27],[16,-8],[11,10],[0,16],[-14,14],[-27,6],[-31,-4]],FC[1]);
    poly([[-4,-35],[11,-27],[16,-8],[11,10],[0,16],[2,-6],[-1,-20]],FC[0]);
    poly([[-26,-18],[-19,-31],[-8,-33],[-12,-20],[-24,-6],[-31,-4]],FC[2]);
    poly([[-14,-4],[-2,-6],[-1,9],[-12,11]],'rgba(0,0,0,.32)');
    poly([[-29,-2],[-24,-5],[-22,1],[-27,4]],'#0b0705');
    line([[-26,-18],[-31,-4],[-27,6]],WRM(.4),1.5);
    /* mâchoire */
    poly([[-25,5],[-13,11+jy*.4],[3,13],[7,21+jy],[-6,36+jy],[-19,32+jy],[-27,17+jy*.6]],FC[1]);
    poly([[3,13],[7,21+jy],[-6,36+jy],[-4,23+jy]],FC[0]);poly([[-25,5],[-27,17+jy*.6],[-19,32+jy],[-20,18+jy*.6]],FC[2]);
    X.fillStyle='#060302';X.beginPath();X.moveTo(-26,6);X.quadraticCurveTo(-14,10+jy*.6,-2,10);X.quadraticCurveTo(-12,16+jy*1.1,-26,12+jy*.7);X.closePath();X.fill();
    for(let i=0;i<4;i++){const x=-23+i*5;poly([[x,7+i*.5],[x+2,7+i*.5],[x+1,9.6+jy*.2-(i%2)]],'#9d9973');poly([[x+1,12+jy*.7],[x+2.8,12+jy*.7],[x+2,10+jy*.55]],'#6f6c4e')}
    line([[-27,17+jy*.6],[-19,32+jy],[-6,36+jy]],'rgba(0,0,0,.4)',1.3);
    /* orbites creuses sous une arcade lourde */
    poly([[-28,-14],[-17,-15],[-16,-5],[-25,-4]],'#050302');poly([[-11,-16],[4,-16],[6,-4],[-8,-3]],'#050302');
    poly([[-32,-16],[-17,-23],[-1,-22],[11,-17],[10,-11],[-2,-16],[-16,-15],[-30,-9]],'#1c150d');poly([[-32,-16],[-17,-23],[-1,-22],[-2,-19],[-17,-20]],'#3a2e1d');
    line([[-32,-16],[-17,-23],[-1,-22],[11,-17]],RIMc(.4),1.4);line([[-14,-15],[-13,-4]],'rgba(0,0,0,.5)',1.6);
    line([[-8,-31],[-10,-24]],'rgba(0,0,0,.4)',1.2);line([[5,-24],[3,-17]],'rgba(0,0,0,.4)',1.1);line([[-22,18+jy*.6],[-17,28+jy]],'rgba(0,0,0,.35)',1.1);line([[8,-2],[5,6]],'rgba(0,0,0,.35)',1.1);
    const eg=(.6+.4*rg)*eyes;eyeLeaf(-21.5,-9.5,3.2,2.1,eg*.9,rg);eyeLeaf(-2.5,-10,4.8,3,eg,rg)}
  function chef(c,o,I){X=c;HZ=0;const t=o.t,rg=o.rg||0,lean=o.lean,hip=o.hip,B=beat(t),br=Math.sin(t*1.6)*1.6*(1-(o.kneel||0)*.7);
    const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)],toG=p=>{const r=rot(p,-lean);return[hip[0]+r[0],hip[1]+br+r[1]]},L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
    const sg=(a,b,w0,w1,pal,oo,bend)=>{const m=L2(a,b,.5),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,k=bend||0;return vl(a,[m[0]-dy/l*k,m[1]+dx/l*k],b,w0,w1,pal,oo)};
    el(-6,2,120,13,'rgba(0,0,0,.5)');
    /* manteau de chef : écorce et mousse, plis, liseré de lune sur le bord du dos */
    X.save();X.translate(hip[0],hip[1]+br);X.rotate(-lean);
    const hem=[];for(let i=0;i<=9;i++){const x=58-i*8.4,sw=Math.sin(t*1.1+i*.8)*3+(o.cape||0)*i*2;hem.push([x+sw,96+(i%2?16+RN(i+40)*14:-2)+Math.abs(sw)])}
    poly([[30,-118],[50,-96],[64,-30],[70,40]].concat(hem).concat([[-14,40],[-4,-60],[6,-118]]),'#18210f');
    poly([[30,-118],[50,-96],[64,-30],[70,40],[58,98],[40,60],[34,-40]],'#0e0a06');
    for(let i=0;i<5;i++)poly([[18+i*9,-60+i*6],[23+i*9,-58+i*6],[25+i*10,34+i*9],[21+i*10,36+i*9]],i%2?'rgba(0,0,0,.4)':'rgba(70,96,52,.35)');
    line([[50,-96],[64,-30],[70,40],[60,96]],RIMc(.5),2.2);
    X.restore();
    /* jambes : bois noueux, pieds en racines qui mordent le sol */
    const kn=o.kneel||0;
    [[[16,0],o.kF,o.fF,BKF,BKF],[[-16,4],o.kN,o.fN,BK,BKL]].forEach(([j,k,f,p0,p1],n)=>{const hj=toG(j);sg(hj,k,42,32,p0,{rim:n?.25:0,sh:n?.42:0},n?6:-4);sg(k,f,32,22,p1,{rim:n?.3:0,sh:n?.42:0},n?-5:4);
      poly([[k[0]-17,k[1]-6],[k[0]-4,k[1]-17],[k[0]+15,k[1]-8],[k[0]+13,k[1]+10],[k[0]-8,k[1]+15]],p1[1]);poly([[k[0]-17,k[1]-6],[k[0]-4,k[1]-17],[k[0]+15,k[1]-8],[k[0]+2,k[1]-5]],p1[2]);if(n)line([[k[0]-17,k[1]-6],[k[0]-4,k[1]-17],[k[0]+15,k[1]-8]],RIMc(.3),1.3);
      for(let r=0;r<4;r++){const s=r%2?1:-1,len=(26+r*9)*(1-kn*.5);vl([f[0],f[1]-4],[f[0]+s*(10+r*4),f[1]+1],[f[0]+s*len-(n?10:0),f[1]+3+r*1.5],11-r*1.6,1.2,n?BKL:BK,{n:6,rim:n?.3:0})}
      if(rg>.02)vein([L2(hj,k,.2),k,L2(k,f,.85)],rg*(.4+.5*B),1.5)});
    /* torse : plastron d'écorce à deux plaques, ventre ceint de racines */
    X.save();X.translate(hip[0],hip[1]+br);X.rotate(-lean);
    const tun=[];for(let i=0;i<=8;i++)tun.push([-42+i*10.75,44+(i%2?14+RN(i+9)*10:0)]);
    poly([[-36,20],[40,14]].concat(tun.map((p,i)=>[p[0]+3,p[1]+7+(i%2?0:6)]).reverse()),'#0e0a06');
    poly([[-34,-108],[-48,-74],[-34,-24],[-40,10]].concat(tun).concat([[38,-16],[48,-72],[32,-114],[6,-124],[-16,-120]]),'#261e14');
    poly([[12,-120],[32,-114],[48,-72],[38,-16],[44,30],[40,56],[18,46],[16,-40]],'#130e09');
    poly([[-34,-108],[-48,-74],[-34,-24],[-42,40],[-31,46],[-23,-20],[-27,-74]],'#43372a');
    line([[-48,-74],[-34,-24],[-42,40]],WRM(.3),1.6);line([[48,-72],[38,-16],[44,30]],RIMc(.5),2);
    for(let i=0;i<5;i++){const x=-30+i*14;poly([[x,22],[x+4,22],[x+3+RN(i+60)*4,44+(i%2?10:0)]],'rgba(0,0,0,.35)')}
    poly([[-30,-106],[-3,-112],[0,-78],[-14,-66],[-35,-75]],'#352a1b');poly([[-30,-106],[-3,-112],[-2,-99],[-29,-94]],'#514229');
    poly([[3,-112],[27,-106],[31,-78],[15,-66],[3,-78]],'#211910');poly([[3,-112],[27,-106],[26,-97],[4,-100]],'#33281a');
    line([[-35,-75],[-14,-66],[0,-78],[15,-66],[31,-78]],'rgba(0,0,0,.65)',2.6);line([[0,-112],[1,-70]],'rgba(0,0,0,.6)',2.4);
    line([[-30,-106],[-3,-112]],RIMc(.25),1.2);
    line([[-26,-88],[-20,-80]],'rgba(0,0,0,.4)',1.3);line([[18,-92],[22,-82]],'rgba(0,0,0,.4)',1.3);
    for(let i=0;i<3;i++){const y=-56+i*17;vl([-36+i*1.5,y+2],[-2,y+9],[38-i*1.5,y-4],13,11,i%2?BK:BKL,{n:6,rim:0,sh:.5,li:.2,flip:1});line([[-34+i*1.5,y-4],[-2,y+3]],'rgba(255,190,110,.12)',1)}
    el(-10,-104,30,9,'rgba(0,0,0,.38)',-.12);
    if(rg>.02){const v=rg*(.5+.5*B);vein([[0,-108],[1,-88],[0,-70]],v,1.8);vein([[1,-88],[14,-80],[20,-70]],v*.8,1.2);vein([[0,-96],[-14,-86],[-22,-76]],v*.8,1.2)}
    /* ceinture de corde, bourse */
    line([[-40,6],[44,0]],'#0e0906',6.5);line([[-40,3.6],[44,-2.4]],'#5a4a30',1.4);
    poly([[-30,8],[-16,8],[-14,26],[-28,28]],'#33261a');poly([[-30,8],[-25,8],[-24,27],[-28,28]],'#4d3b26');line([[-30,14],[-15,13]],'rgba(0,0,0,.5)',1.4);
    X.restore();
    /* bras de derrière, dans l'ombre */
    const sF=toG([24,-110]),eF=toG(o.eF),hF=toG(o.hF);
    sg(sF,eF,34,26,BKF,{sh:0,li:.2},-6);sg(eF,hF,26,19,BK,{rim:.3},5);
    hand(hF,o.dF||[-.3,1],22,BK,1.25,.3);
    /* bras de devant */
    const sN=toG([-30,-104]),eN=toG(o.eN),hN=toG(o.hN);
    sg(sN,eN,38,28,BKL,{rim:.3,warm:.2,sh:.44},6);sg(eN,hN,28,20,BKL,{rim:.32,warm:.25,sh:.44},-5);
    poly([[eN[0]-14,eN[1]-8],[eN[0]-2,eN[1]-16],[eN[0]+14,eN[1]-6],[eN[0]+10,eN[1]+12],[eN[0]-9,eN[1]+13]],BKL[1]);poly([[eN[0]-14,eN[1]-8],[eN[0]-2,eN[1]-16],[eN[0]+14,eN[1]-6],[eN[0]+1,eN[1]-4]],BKL[2]);
    {const q1=L2(eN,hN,.45),q2=L2(eN,hN,.62),dx=hN[0]-eN[0],dy=hN[1]-eN[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;for(const q of[q1,q2])line([[q[0]+nx*11,q[1]+ny*11],[q[0]-nx*11,q[1]-ny*11]],'rgba(0,0,0,.45)',2.2)}
    if(rg>.02)vein([sN,eN,hN],rg*(.4+.5*B),1.4);
    X.save();X.translate(hip[0],hip[1]+br);X.rotate(-lean);
    /* collet du manteau : trois plaques d'écorce, frange de mousse */
    poly([[-36,-112],[-20,-130],[8,-134],[36,-122],[56,-98],[40,-86],[14,-104],[-14,-100],[-34,-94]],BKL[1]);
    poly([[8,-134],[36,-122],[56,-98],[40,-86],[20,-110]],BK[0]);
    poly([[-36,-112],[-20,-130],[8,-134],[36,-122],[30,-116],[7,-126],[-18,-122],[-32,-108]],BKL[2]);
    line([[-20,-130],[8,-134],[36,-122],[56,-98]],RIMc(.6),2.2);line([[-10,-128],[-12,-101]],'rgba(0,0,0,.5)',1.6);line([[14,-130],[14,-104]],'rgba(0,0,0,.5)',1.6);
    line([[-36,-112],[-34,-94]],WRM(.3),1.4);
    for(let i=0;i<6;i++){const x=-28+i*13,len=12+RN(i+3)*16,s=Math.sin(t*1.4+i)*2;line([[x,-103+i*1.5],[x-2+s,-103+len]],MS[1-(i%2)],3.4);line([[x-.6,-103+i*1.5],[x-2+s*.6,-103+len*.6]],MS[2],1.1)}
    /* cou et tête */
    vl([-6,-118],[-18,-134],[-30,-146],30,22,BK,{sh:.5,li:.18});
    X.save();X.translate(-34,-156);X.rotate(-.22-(o.hd||0)+Math.sin(t*.8)*.02-B*.015);X.scale(1.12,1.12);chefHead(o,t,I);X.restore();
    X.restore();
    const St=o.staff;let top=null;
    if(St){const d=[Math.cos(St.a),Math.sin(St.a)],hp=St.free||hN,dn=St.dn==null?150:St.dn;top=[hp[0]+d[0]*St.up,hp[1]+d[1]*St.up];
      I.staff([hp[0]-d[0]*dn,hp[1]-d[1]*dn],top,t,rg,St.swing||0);
      const Lk=o.lash;if(Lk&&Lk.k>.02){const tip=L2([top[0]-30,top[1]+70],Lk.tgt,Lk.k);I.lash(top,{tip,mid:[(top[0]+tip[0])/2,Math.min(top[1],tip[1])-70*(1-Lk.k)-10],amp:4+10*(1-Lk.k),ph:Lk.ph||0},t,rg)}}
    if(St&&!St.free){/* la main serre le bâton : nœud et doigts refermés */
      el(hN[0],hN[1],13,12,BKL[1]);poly([[hN[0]-12,hN[1]-3],[hN[0]-4,hN[1]-11],[hN[0]+8,hN[1]-9],[hN[0]+2,hN[1]-3]],BKL[2]);
      for(let i=0;i<3;i++)line([[hN[0]-11+i*1.5,hN[1]-1+i*4.4],[hN[0]+9-i,hN[1]+1+i*4]],'rgba(0,0,0,.5)',1.5);line([[hN[0]-12,hN[1]-3],[hN[0]-4,hN[1]-11]],WRM(.32),1.3)}
    else hand(hN,o.dN||[-.4,1],20,BKL,1.1,.35);
    return{hN,hF,top}}

  /* ================= P3 : la souche, puis le cerf de bois =================
     Les sprites du jeu sont reconstruits avec une écorce plus contrastée (ombre, aplat, plan clair), puis retouchés DANS leur silhouette
     (source-atop : rien ne dépasse) : grand plan d'ombre, plan de lune sur l'échine, épaule et cuisse à facettes, arcade lourde, touche de lanterne. */
  const I3=B3.__i,OLD={BARK:Object.assign({},B3.BARK),BONE:Object.assign({},B3.BONE)},
    NEW={BARK:{sh:'#0a0b06',base:'#1f2118',lit:'#514e33',tch:'rgba(84,84,56,.3)',dk:'rgba(0,0,0,.4)'},BONE:{sh:'#3c3727',base:'#7f7557',lit:'#d8cda2',tch:'rgba(214,204,164,.28)',dk:'rgba(36,30,18,.4)'}};
  const P3N=['#0c0d07','#22241a','#4c4a31'],P3F=['#111a15','#19251e','#2b3a30'];
  let s1=null,s2=null,inB=0;
  const pal3=b=>{Object.assign(B3.BARK,b?NEW.BARK:OLD.BARK);Object.assign(B3.BONE,b?NEW.BONE:OLD.BONE)};
  function over(sp,fn){const c=sp.e.getContext('2d'),k=sp.e.width/sp.w;c.save();c.setTransform(k,0,0,k,-sp.x0*k,-sp.y0*k);c.globalCompositeOperation='source-atop';c.lineCap='round';c.lineJoin='round';fn(c);c.restore()}
  const gv=(c,y0,y1,a0,a1)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(3,4,2,'+a0+')');g.addColorStop(1,'rgba(3,4,2,'+a1+')');return g};
  const fp=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
  const ln=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
  function decorate(s){
    s.torso=torso2(false);s.torsoOpen=torso2(true);
    over(s.neck,c=>{fp(c,[[-106,-80],[-80,-50],[-58,-20],[-42,12],[0,16],[10,40],[-120,40]],'rgba(3,4,2,.42)');
      fp(c,[[36,-14],[22,-40],[-8,-80],[-46,-108],[-70,-116],[-60,-104],[-22,-74],[6,-38],[22,-10]],'rgba(132,128,86,.34)');
      ln(c,[[40,-12],[24,-40],[-8,-80],[-46,-108],[-72,-118]],RIMc(.55),2.4);ln(c,[[-104,-84],[-80,-52],[-60,-24]],WRM(.28),2.4)});
    over(s.head,c=>{
      /* arcade lourde au-dessus de l'orbite, joue creusée, chanfrein à arête franche */
      fp(c,[[-54,2],[-40,-4],[-24,6],[-22,14],[-30,7],[-42,6],[-52,12]],'#1a1a11');ln(c,[[-54,2],[-40,-4],[-24,6]],RIMc(.5),1.3);
      fp(c,[[-46,24],[-26,22],[-14,30],[-40,46],[-62,54]],'rgba(3,4,2,.4)');
      ln(c,[[-24,-17],[-42,-8],[-60,11],[-78,33],[-89,49]],RIMc(.5),1.5);
      fp(c,[[-90,50],[-84,46],[-80,52],[-86,56]],'#050603');
      ln(c,[[-88,57],[-81,63],[-64,60]],WRM(.3),1.6)});
    s.stump=stump2(s.stumpPts);
    {const f=s.stump,e=I3.mk(f.e.width,f.e.height),x=e.getContext('2d');x.drawImage(f.e,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(30,48,40,.55)';x.fillRect(0,0,e.width,e.height);s.stumpFog={e,x0:f.x0,y0:f.y0,w:f.w,h:f.h}}}
  function p3built(){if(inB)return;inB=1;
    try{pal3(false);I3.rebuild();s1=I3.getSP();pal3(true);I3.rebuild();s2=I3.getSP();decorate(s2)}finally{inB=0}
    pal3(on);I3.setSP(on?s2:s1)}
  function p3free(){s1=s2=null}
  function swap(b){pal3(b);if(s1&&s2&&I3.getSP())I3.setSP(b?s2:s1)}
  /* jambe du cerf : cuisse galbée, genou noué à facettes, canon sec, sabot fendu */
  function leg(c,A,F,D,far,S,t){X=c;HZ=0;const pal=far?P3F:P3N,r=I3.ik(A,[F[0],F[1]-14],D.L[0],D.L[1],D.bend),K=r.K,f=r.F,
      mid=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[(a[0]+b[0])/2-dy/l*k,(a[1]+b[1])/2+dx/l*k]};
    vl(A,mid(A,K,-7*D.bend),K,far?40:52,19,pal,{rim:far?0:.42,rw:1.5,sh:.45,li:.26,warm:far?0:.14});
    vl(K,mid(K,f,3*D.bend),f,19,13,pal,{rim:far?0:.42,rw:1.2,sh:.45,li:.3});
    poly([[K[0]-11,K[1]-6],[K[0]-2,K[1]-12],[K[0]+11,K[1]-5],[K[0]+9,K[1]+9],[K[0]-7,K[1]+10]],pal[1]);poly([[K[0]-11,K[1]-6],[K[0]-2,K[1]-12],[K[0]+11,K[1]-5],[K[0]+1,K[1]-3]],pal[2]);
    if(!far)line([[K[0]-2,K[1]-12],[K[0]+11,K[1]-5],[K[0]+9,K[1]+9]],RIMc(.4),1.2);
    /* boulet et sabot fendu */
    poly([[f[0]-8,f[1]-4],[f[0]+8,f[1]-4],[f[0]+10,f[1]+3],[f[0]-10,f[1]+3]],pal[1]);
    poly([[f[0]-9,f[1]+2],[f[0]-1,f[1]+2],[f[0]-1,f[1]+14],[f[0]-14,f[1]+14]],far?'#0d140f':'#07080a');poly([[f[0]+1,f[1]+2],[f[0]+9,f[1]+2],[f[0]+12,f[1]+14],[f[0]+1,f[1]+14]],far?'#0b110d':'#050607');
    if(!far){line([[f[0]+9,f[1]+2],[f[0]+12,f[1]+14]],RIMc(.45),1.2);line([[f[0]-9,f[1]+2],[f[0]-14,f[1]+14]],WRM(.25),1.1)}
    if(F[1]>-20&&!S.lie){const r2=B3.rnd(Math.round(A[0]*5+90));for(let i=0;i<4;i++){const sx=f[0]+(r2()-.5)*10,ex=f[0]+(r2()-.5)*60,ey=F[1]+2+r2()*6,P=[[sx,f[1]+12],[(sx+ex)/2,ey+3],[ex,ey]];
      line(P,far?'#0d140f':'#0b0d07',2.4);if(!far)line(P.slice(1),RIMc(.18),.9);if(S.vein>0)line(P,'rgba(156,194,58,'+(.7*S.vein)+')',1)}}
    if(!far&&S.vein>.05)vein([A,mid(A,K,-2*D.bend),K,f],S.vein*.6,1.3);
    return r}

  /* ---------- version 2 : la souche et le torse du cerf repeints en entier, à facettes (plus de touches de pinceau) ---------- */
  function mkS(x0,y0,x1,y1,paint){const k=2.5,w=x1-x0,h=y1-y0,e=I3.mk(Math.ceil(w*k),Math.ceil(h*k)),c=e.getContext('2d');c.setTransform(k,0,0,k,-x0*k,-y0*k);c.lineCap='round';c.lineJoin='round';const X0=X;X=c;HZ=0;paint(c);X=X0;return{e,x0,y0,w,h}}
  const lp=(a,b,u)=>a+(b-a)*u,pth=(c,pts)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
  function stump2(STUMP){return mkS(-240,-260,250,30,c=>{const BX=8,BY=-212;
    poly(STUMP,'#14160e');c.save();pth(c,STUMP);c.clip();
    /* contreforts : des colonnes de racines, un plan vers la lanterne, un plan d'ombre, un sillon noir entre deux */
    const col=(t0,t1,b0,b1,y0,i)=>{const P=[],Q=[];for(const [y,u] of [[y0,0],[lp(y0,6,.45),.14],[lp(y0,6,.78),.48],[6,1]]){P.push([lp(t0,b0,u),y]);Q.push([lp(t1,b1,u),y])}
      const mixq=(k)=>P.map((p,j)=>[lp(p[0],Q[j][0],k),p[1]]);poly(P.concat(Q.slice().reverse()),i%2?'#23251a':'#1c1e14');
      poly(P.concat(mixq(.26).reverse()),'#3f3c29');poly(mixq(.6).concat(Q.slice().reverse()),'#0c0d07');
      line(P,'rgba(1,2,1,.85)',3.4);line(mixq(.07),'rgba(120,116,78,.35)',1.2);
      for(let q=0;q<3;q++){const u=.2+q*.27+RN(i*7+q)*.1,a=[lp(lp(t0,b0,u*u),lp(t1,b1,u*u),.34),lp(y0,6,u)];line([a,[a[0]+3,a[1]+16+RN(i+q)*14]],'rgba(1,2,1,.5)',1.6)}};
    [[-126,-96,-206,-146],[-96,-68,-146,-92],[-68,-38,-92,-46]].forEach((q,i)=>col(q[0],q[1],q[2],q[3],-240,i));
    [[52,78,54,98],[78,102,98,152],[102,128,152,212]].forEach((q,i)=>col(q[0],q[1],q[2],q[3],-240,i+3));
    [[-38,-12,-46,-14],[-12,22,-14,24],[22,52,24,54]].forEach((q,i)=>col(q[0],q[1],q[2],q[3],-96,i+6));
    c.fillStyle=gv(c,-120,8,0,.62);c.fillRect(-245,-120,500,150);
    /* couronne déchiquetée, prise par la lune */
    poly([[-120,-196],[-104,-222],[-92,-210],[-80,-240],[-62,-218],[-44,-230],[-30,-210],[-14,-222],[30,-222],[44,-210],[56,-244],[70,-216],[88,-230],[100,-204],[114,-218],[118,-196],[110,-204],[98,-192],[86,-214],[70,-200],[57,-226],[45,-196],[28,-208],[-12,-208],[-30,-196],[-45,-214],[-62,-203],[-79,-222],[-90,-196],[-103,-208]],'#5d5a3c');
    c.restore();
    line([[-124,-120],[-122,-170],[-118,-200],[-104,-218],[-92,-206],[-80,-236],[-62,-214],[-44,-226],[-30,-206],[-14,-218],[30,-218],[44,-206],[56,-240],[70,-212],[88,-226],[100,-200],[114,-214],[120,-180],[124,-130]],RIMc(.6),2.2);
    line([[-198,5],[-172,-6],[-150,-30],[-132,-70],[-124,-120]],WRM(.3),2.4);
    /* le creux : une gueule d'écorce, hérissée d'échardes, où la tête est prise */
    const HO=[[BX-42,-218],[BX-48,-176],[BX-38,-114],[BX-17,-88],[BX,-78],[BX+17,-88],[BX+38,-114],[BX+48,-176],[BX+42,-218]];poly(HO,'#030402');
    for(let i=0;i<HO.length-1;i++){const a=HO[i],b2=HO[i+1];for(let q=0;q<2;q++){const u=.2+q*.5,p=[lp(a[0],b2[0],u),lp(a[1],b2[1],u)],dx=BX-p[0],dy=-150-p[1],l=Math.hypot(dx,dy)||1,L=9+RN(i*3+q)*11,w=5;
      const tx=(b2[0]-a[0]),ty=(b2[1]-a[1]),tl=Math.hypot(tx,ty)||1;poly([[p[0]-tx/tl*w,p[1]-ty/tl*w],[p[0]+dx/l*L,p[1]+dy/l*L+4],[p[0]+tx/tl*w,p[1]+ty/tl*w]],i<4?'#4a4830':'#1b1c13')}}
    line(HO.slice(0,5),'rgba(120,116,78,.5)',1.6);
    /* nœuds qui suintent */
    for(const [x,y,r] of [[-84,-62,9],[86,-112,7],[-58,-152,6]]){el(x,y,r,r*1.4,'#040503');line([[x-r,y-r*.6],[x,y-r*1.6],[x+r,y-r*.6]],RIMc(.3),1.2)}
    /* mousse sur la couronne */
    for(let i=0;i<8;i++){const x=-112+i*31+RN(i+70)*12,y=-204-RN(i+80)*10,w=8+RN(i+90)*9;if(Math.abs(x-BX)<46)continue;poly([[x-w,y],[x-w*.4,y-3],[x+w*.5,y-2.5],[x+w,y],[x+w*.2,y+5+RN(i)*6],[x-w*.4,y+3]],i%2?'#2b3f24':'#3d5630')}
    /* racines du pied : des griffes plantées dans le sol */
    for(const [x0,x1,y1,w] of [[-170,-236,22,26],[-140,-200,28,18],[180,240,20,26],[150,214,28,16],[-60,-90,24,16],[60,96,26,16]])vl([x0,-2],[(x0+x1)/2,-8],[x1,y1],w,2,P3N,{rim:.4,rw:1.3,n:8,sh:.45});
    /* la tête de cerf prise dans le bois : capuche d'écorce, plaque d'os à arête, arcade en V, orbites, naseau */
    poly([[BX-28,BY-6],[BX-31,BY+34],[BX-12,BY+82],[BX,BY+93],[BX+12,BY+82],[BX+31,BY+34],[BX+28,BY-6],[BX,BY-19]],'#191a11');
    for(const g of[-1,1]){poly([[BX+g*24,BY+2],[BX+g*44,BY-10],[BX+g*66,BY-4],[BX+g*48,BY+12],[BX+g*24,BY+16]],g<0?'#2a2b1d':'#15160e');line([[BX+g*24,BY+2],[BX+g*44,BY-10],[BX+g*66,BY-4]],RIMc(.45),1.3);poly([[BX+g*30,BY+5],[BX+g*56,BY-2],[BX+g*34,BY+11]],'#060704')}
    const PLT=[[BX-22,BY-5],[BX-21,BY+28],[BX-9,BY+74],[BX,BY+84],[BX+9,BY+74],[BX+21,BY+28],[BX+22,BY-5],[BX,BY-14]];poly(PLT,'#857b5c');
    poly([[BX,BY-14],[BX-22,BY-5],[BX-21,BY+28],[BX-9,BY+74],[BX,BY+84],[BX-2,BY+40]],'#cdc298');poly([[BX,BY-14],[BX+22,BY-5],[BX+21,BY+28],[BX+9,BY+74],[BX,BY+84],[BX+3,BY+40]],'#5d5641');
    line([[BX,BY-12],[BX-2,BY+40],[BX,BY+82]],'rgba(30,26,16,.6)',1.4);line([[BX-22,BY-5],[BX-21,BY+28],[BX-9,BY+74]],WRM(.35),1.3);
    line([[BX-12,BY+42],[BX-8,BY+52]],'rgba(30,26,16,.5)',1.1);line([[BX+10,BY+36],[BX+7,BY+48]],'rgba(20,16,10,.5)',1.1);
    for(const g of[-1,1]){el(BX+g*14,BY+22,11,7,'#020302',g*.35);poly([[BX+g*1,BY+8],[BX+g*27,BY+4],[BX+g*31,BY+15],[BX+g*24,BY+12],[BX+g*5,BY+19]],'#17170f');line([[BX+g*1,BY+8],[BX+g*27,BY+4]],RIMc(.5),1.3)}
    poly([[BX-4,BY+78],[BX,BY+74],[BX+4,BY+78],[BX,BY+90]],'#050603')})}
  function torso2(open){return mkS(-185,-335,190,-150,c=>{const tp=B3.smooth(I3.TORSO_PTS);
    /* échardes d'écorce dressées sur l'échine, du garrot à la croupe */
    const by=x=>(x<-50?lp(-314,-304,(x+98)/48):x<0?lp(-304,-294,(x+50)/50):-293)+4;
    for(let i=0;i<8;i++){const x=-104+i*30+RN(i+11)*8,y=by(x),h=11+RN(i+31)*10-(i>5?5:0);poly([[x-8,y+4],[x+5+RN(i)*4,y-h],[x+9,y+4]],'#1a1c12');line([[x+5+RN(i)*4,y-h],[x+9,y+4]],RIMc(.55),1.2)}
    c.fillStyle='#20221a';c.fill(tp);c.save();c.clip(tp);
    poly([[-190,-228],[-140,-214],[-60,-206],[0,-212],[66,-218],[190,-236],[190,-150],[-190,-150]],'#0b0c07');
    poly([[-150,-290],[-136,-306],[-98,-322],[-50,-312],[0,-302],[118,-300],[166,-280],[150,-268],[112,-283],[0,-285],[-50,-295],[-96,-303],[-128,-286]],'#4d4a33');
    /* côtes : des racines cintrées, sillon noir et arête claire */
    for(let i=0;i<5;i++){const x=-40+i*24;poly([[x+13,-292],[x+23,-290],[x+7,-248],[x+17,-200],[x+7,-200],[x-4,-248]],'#070804');line([[x+25,-289],[x+9,-248],[x+19,-204]],'rgba(120,116,78,.34)',1.5)}
    /* poitrail : le plan qui regarde la lanterne */
    poly([[-174,-240],[-156,-268],[-140,-252],[-146,-208],[-132,-176],[-162,-204]],'#3d3525');
    /* épaule : trois facettes */
    poly([[-142,-272],[-100,-304],[-62,-274],[-54,-214],[-84,-174],[-132,-184],[-158,-226]],'#272919');
    poly([[-142,-272],[-100,-304],[-62,-274],[-84,-256],[-122,-250]],'#57543b');
    poly([[-84,-256],[-62,-274],[-54,-214],[-70,-212]],'#15170e');poly([[-132,-184],[-84,-174],[-54,-214],[-70,-212],[-110,-206]],'#0d0e08');
    line([[-62,-274],[-54,-214],[-84,-174]],'rgba(1,2,1,.85)',3.6);line([[-58,-272],[-50,-216]],'rgba(120,116,78,.3)',1.3);line([[-142,-272],[-100,-304],[-62,-274]],RIMc(.5),1.6);
    line([[-122,-250],[-84,-256]],'rgba(1,2,1,.5)',1.4);
    /* cuisse */
    poly([[70,-278],[130,-294],[170,-254],[164,-200],[132,-182],[92,-190],[68,-226]],'#242619');
    poly([[70,-278],[130,-294],[170,-254],[140,-258],[100,-254]],'#4f4c34');
    poly([[100,-254],[140,-258],[170,-254],[164,-200],[132,-182],[120,-214]],'#13150c');poly([[68,-226],[100,-254],[120,-214],[132,-182],[92,-190]],'#1b1d13');
    line([[70,-278],[66,-228],[92,-190]],'rgba(1,2,1,.85)',3.6);line([[70,-278],[130,-294],[170,-254]],RIMc(.5),1.6);line([[100,-254],[120,-214]],'rgba(1,2,1,.5)',1.4);
    /* mousse en aplats sur l'échine */
    for(let i=0;i<7;i++){const x=-90+i*32+RN(i+41)*10,y=by(x)+3,w=10+RN(i+51)*10;poly([[x-w,y+2],[x-w*.5,y-2],[x+w*.4,y-1],[x+w,y+2],[x+w*.3,y+6+RN(i)*5],[x-w*.4,y+5]],i%2?'#2b3f24':'#3d5630')}
    if(open){/* le poitrail a éclaté : cage de racines, la lanterne du Lié au fond (dessinée par le jeu) */
      const HL=[[-118,-250],[-98,-270],[-74,-262],[-56,-272],[-34,-250],[-26,-222],[-36,-192],[-50,-184],[-72,-178],[-96,-184],[-112,-200],[-126,-226]];poly(HL,'#040603');
      c.save();pth(c,HL);c.clip();el(-70,-218,26,24,'#0a0e07');for(let i=0;i<4;i++){const y=-250+i*18;line([[-112,y+8],[-72,y],[-30,y+10]],'#241c10',6);line([[-110,y+5],[-72,y-3],[-32,y+7]],RIMc(.2),1.1)}c.restore();
      line(HL.concat([HL[0]]),RIMc(.5),2);
      for(let i=0;i<8;i++){const a=i/8*TAU,x=-72+Math.cos(a)*40,y=-221+Math.sin(a)*38;poly([[x,y],[x+Math.cos(a)*11+(RN(i+77)-.5)*8,y+Math.sin(a)*11],[x+Math.cos(a+.4)*4,y+Math.sin(a+.4)*4]],'#2e2d1c')}}
    line([[-170,-240],[-161,-206],[-138,-178]],WRM(.34),2.6);
    c.restore();
    line([[-134,-300],[-98,-315],[-50,-305],[0,-295],[60,-293],[118,-293],[156,-276]],RIMc(.6),2.2);
    poly([[160,-258],[176,-262],[184,-244],[172,-236]],'#20221a');line([[161,-259],[177,-263]],RIMc(.45),1.4)})}
  /* bras de la souche : deux os à volume, coude noué à facettes, poing et doigts de racines */
  function arm3(c,sh,el2,fi,dir,open,t,vn,dig,sd){X=c;HZ=0;const pal=P3N,m=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[(a[0]+b[0])/2-dy/l*k,(a[1]+b[1])/2+dx/l*k]},c1=m(sh,el2,sd*6),c2=m(el2,fi,-sd*5);
    vl(sh,c1,el2,58,40,pal,{rim:.45,rw:1.8,sh:.46,li:.22,n:8,warm:sd<0?.16:0});vl(el2,c2,fi,40,24,pal,{rim:.45,rw:1.6,sh:.46,li:.24,n:8,warm:sd<0?.2:0});
    for(const [a,cc,b2,w,us] of [[sh,c1,el2,50,[.3,.58]],[el2,c2,fi,32,[.36,.66]]])for(const u of us){const p=bz(a,cc,b2,u),n=nr(a,cc,b2,u),k=w*(1-u*.3)/2;line([[p[0]+n[0]*k,p[1]+n[1]*k],[p[0]+n[0]*k*.2-n[1]*3,p[1]+n[1]*k*.2+n[0]*3],[p[0]-n[0]*k,p[1]-n[1]*k]],'rgba(1,2,1,.6)',2.4)}
    const kn=[];for(let i=0;i<7;i++){const a=i/7*TAU+(sd>0?1.3:.4),q=31*(.9+.16*Math.sin(i*2.3+a));kn.push([el2[0]+Math.cos(a)*q,el2[1]+Math.sin(a)*q*.92])}
    poly(kn,pal[1]);{const up=kn.slice().sort((a,b)=>a[1]-b[1]).slice(0,3).sort((a,b)=>a[0]-b[0]);poly(up.concat([[el2[0]+4,el2[1]-2]]),pal[2]);line(up,RIMc(.45),1.5);const dn=kn.slice().sort((a,b)=>b[1]-a[1]).slice(0,3).sort((a,b)=>a[0]-b[0]);poly(dn.concat([[el2[0]-3,el2[1]+4]]),pal[0])}
    for(let j=0;j<3;j++){const s0=Math.sin(t*1.3+j)*3;line([[el2[0]+(j-1)*8,el2[1]+16],[el2[0]+(j-1)*9+s0,el2[1]+30],[el2[0]+(j-1)*7+s0*1.6,el2[1]+42+j*6]],pal[1],2.4)}
    const a0=Math.atan2(dir[1],dir[0]);c.save();if(dig>0){c.beginPath();c.rect(fi[0]-120,fi[1]-200,240,212);c.clip()}
    for(let j=0;j<5;j++){const a=a0+(j-2)*(.26+.16*open),L=(j===0||j===4?40:54)*(.7+.3*open),e=[fi[0]+Math.cos(a)*L,fi[1]+Math.sin(a)*L],mm=[fi[0]+Math.cos(a-.25*(j-2)*.3)*L*.55,fi[1]+Math.sin(a)*L*.5-6];vl(fi,mm,e,13,1.4,pal,{n:7,rim:.4,rw:1,sh:.45})}
    c.restore();
    const fk=[];for(let i=0;i<6;i++){const a=a0+i/6*TAU+.3;fk.push([fi[0]+Math.cos(a)*21,fi[1]+Math.sin(a)*17])}poly(fk,pal[1]);poly([fk[3],fk[4],fk[5],[fi[0],fi[1]]],pal[2]);line([fk[3],fk[4],fk[5]],RIMc(.4),1.3);
    if(vn>0)vein([sh,c1,el2,c2,fi],vn,1.7)}
  /* ---------- la transition « Il s'arrache » : mêmes durées, quatre temps lisibles ---------- */
  /* bois mis à nu sur la tranche de chaque moitié (dans le repère de la moitié) */
  function cut(c,sd,k){X=c;HZ=0;const S=[[-6,-240],[10,-210],[-8,-150],[12,-80],[-4,0]],a=Math.min(1,k*4),off=(d)=>S.map(q=>[q[0]+sd*d,q[1]]);c.save();c.globalAlpha=a;
    poly(S.concat(off(20).reverse()),'#3b3222');poly(S.concat(off(8).reverse()),'#8a7853');
    for(let i=0;i<7;i++){const y=-225+i*33,x=lp(S[Math.min(3,i>>1)][0],S[Math.min(4,(i>>1)+1)][0],.5);poly([[x+sd*2,y-5],[x-sd*(9+RN(i+5)*12),y+2],[x+sd*2,y+7]],'#a8966a');line([[x+sd*9,y],[x+sd*18,y+10]],'rgba(20,16,10,.6)',1.2)}
    line(S,'rgba(214,214,160,.55)',1.3);c.restore()}
  /* u : temps depuis la fente. Liens de racines qui retiennent le cerf, se tendent puis claquent un à un ; poussière quand les sabots retombent */
  function emerge(c,u,T,sp,em,rear){X=c;HZ=0;const SX=700,SY=474,ang=sp*.5,rotp=(p,sd)=>{const px=sd*190,x=p[0]-px,y=p[1],a=sd*ang;return[SX+px+x*Math.cos(a)-y*Math.sin(a),SY+x*Math.sin(a)+y*Math.cos(a)]};
    const sy=y=>498+.84*(y+170*(1-em)),ANC=[[-1,-210,-70,-292],[1,-205,60,-292],[-1,-150,-110,-250],[1,-140,110,-250],[-1,-95,-40,-200],[1,-90,70,-205],[-1,-180,-10,-296]];
    ANC.forEach(([sd,y,bx,byy],i)=>{const A=rotp([sd*6,y],sd),B2=[SX+.84*bx,sy(byy)],t0=.75+i*.16,brk=u-t0;if(u<.05||B2[1]>SY+10)return;
      const sag=18*Math.max(0,1-sp),M=[(A[0]+B2[0])/2,(A[1]+B2[1])/2+sag];
      if(brk<0){const tight=Math.max(0,1-(t0-u)/.5);line([A,M,B2],'#0c0d07',4.5-2*tight);line([A,M,B2],RIMc(.3),1);if(tight>.2)line([A,M,B2],SAP(.5*tight),1.1)}
      else if(brk<.35){const r=1-brk/.35,e=r*r,wh=Math.sin(brk*40)*6*r;line([A,[lp(A[0],M[0],e)+wh,lp(A[1],M[1],e)]],'#0c0d07',3);line([B2,[lp(B2[0],M[0],e)-wh,lp(B2[1],M[1],e)+6*(1-r)]],'#0c0d07',3);
        for(let q=0;q<3;q++){const d=brk*90,a2=q*2.1+i;poly([[M[0]+Math.cos(a2)*d,M[1]+Math.sin(a2)*d+brk*brk*200],[M[0]+Math.cos(a2)*d+4,M[1]+Math.sin(a2)*d+brk*brk*200+1.5],[M[0]+Math.cos(a2)*d+1,M[1]+Math.sin(a2)*d+brk*brk*200+4]],q%2?'#8a7853':SAPH(r))}}});
    /* la sève gicle de la fente à l'ouverture (nette, courte) */
    if(u>0&&u<.5){const r=u/.5;for(let i=0;i<7;i++){const a2=-1.57+(i-3)*.24,d=30+r*(90+RN(i+3)*70),p=[SX+Math.cos(a2)*d*.6,SY-150+Math.sin(a2)*d];poly([[p[0]-2.5,p[1]],[p[0],p[1]-9*(1-r)-3],[p[0]+2.5,p[1]]],SAPH(1-r))}}
    /* retombée des antérieurs : terre soulevée, à plat */
    const ld=u-4;if(ld>0&&ld<.7){const r=ld/.7;for(const hx of[SX-126,SX-92])for(let i=0;i<5;i++){const d=(i-2)*(10+r*26);el(hx+d,500-r*10*(1-Math.abs(i-2)/3),(7+r*9),(3+r*4),'rgba(70,86,56,'+.5*(1-r)+')')}}}
  const webRim=(tellK,rg,t)=>{const s=.26*tellK+.55*rg*(.6+.4*beat(t));return s>.12?SAP(.1+s):RIMc(.22)};
  return{get on(){return on},set(b){on=!!b;if(FIN.swap)FIN.swap(on)},egare,chef,leg,arm3,cut,emerge,p3built,p3free,swap,webRim,vl,vein,eyeLeaf,hand,poly,disc,RIMc,WRM,SAP,SAPH,BK,BKF,BKL,THN,BONEc};
})();
FIN.set(true);
