/* ---------- Finition des boss du C3 (planche validée docs/planches/c3-boss-finition.html, 19 déc. 2026). Dessin seul.
   Recette du Colosse (C1, 26-boss-body.js) appliquée au bois :
   - chaque pièce a trois tons : ombre, aplat, plan éclairé étroit côté lune (la lune est derrière, en haut à droite) ;
   - liseré de lune pâle sur l'arête tournée vers la lune, jamais de contour vert sur toute la forme ;
   - une seule lumière chaude : la lanterne, en touche fine sur les plans qui regardent le Veilleur ;
   - la sève (teinte de la menace) reste rare et nette : yeux taillés, veines à cœur clair en rage. Aucun halo en fusion.
   Outils de dessin de 24-p1-boss.js (X, qp, line, dt, el, bz, nr). FIN.egare = un égaré ; le kit sert aussi à la P3 (44-p3-boss.js). ---------- */
const FIN=(()=>{
  const LX=.5,LY=-.86;
  const RIMc=a=>'rgba(214,214,160,'+a+')',WRM=a=>'rgba(255,190,110,'+a+')',SAP=a=>'rgba(185,207,90,'+a+')',SAPH=a=>'rgba(236,255,170,'+a+')';
  const BK=['#120d08','#241a11','#43351f'],BKF=['#0a0705','#140e09','#231a10'],BKL=['#17110a','#2d2215','#4f3f27'];
  const CLO=[['#221910','#3a2d1f','#57452f'],['#1d1724','#30273a','#4a3d55'],['#13211e','#223732','#355048'],['#27170f','#41291e','#60402e'],['#202114','#353623','#505137']];
  const SKN=[['#353023','#5a523c','#8b805f'],['#2f3628','#505b45','#7d896a'],['#383325','#61573f','#92866a']];
  const THN='#6f6d4c';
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

  /* ---------- pré-rendu des égarés (planche boss-pre-rendus, 20 déc.) : jambes, tunique, crâne, arcade et chaque racine du dos sont cuits une fois
     (par égaré, brume HZ et finesse de l'écran), puis seulement posés ; bras, mèches, mâchoire, yeux, veines restent dessinés à chaque image.
     pce(clé, [x,y,w,h] du cadre en unités locales, fn) : fn dessine sur X dans le repère courant (même dessin qu'avant). ---------- */
  const PCE={on:true,m:new Map()};
  LB.mem.set('c3-eg',{uses:['p2'],free:()=>{for(const s of PCE.m.values())if(s)LB.mem.zero(s.e);PCE.m.clear()}});
  function pce(key,box,fn){LB.mem.use('c3-eg');const m=X.getTransform(),r=Math.max(.5,Math.ceil(Math.hypot(m.a,m.b)*8)/8),kk=key+'|'+HZ+'|'+r;let s=PCE.m.get(kk);
    if(s===undefined){const e=document.createElement('canvas');e.width=Math.ceil(box[2]*r);e.height=Math.ceil(box[3]*r);const c=e.getContext('2d',{willReadFrequently:true}),sv=X;
      c.setTransform(r,0,0,r,-box[0]*r,-box[1]*r);X=c;try{fn()}finally{X=sv}
      const W=e.width,H=e.height,d=new Uint32Array(c.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;
      for(let y=0;y<H;y++){const q=y*W;for(let i=0;i<W;i++)if(d[q+i]>>>24){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;y1=y}}
      if(x1<0)s=null;else{if(x0===0||y0===0||x1===W-1||y1===H-1)console.warn('pce: cadre trop petit',key);const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(e,-x0,-y0);
        s={e:o,x:box[0]+x0/r,y:box[1]+y0/r,w:o.width/r,h:o.height/r}}
      e.width=e.height=1;PCE.m.set(kk,s)}
    if(s)X.drawImage(s.e,s.x,s.y,s.w,s.h)}
  /* ================= P1 : un égaré ================= */
  function egare(o){const MO=o.mo==null?1:o.mo,ms=(a,b)=>{const v=Math.max(0,Math.min(1,(MO-a)/(b-a)));return v*v*(3-2*v)},gHem=ms(.08,.5),gCol=ms(.04,.6),gArm=ms(.22,.66),gClaw=ms(.42,.82),gP1=Math.max(.001,ms(.3,.52)),gP2=Math.max(.001,ms(.4,.62)),gP3=Math.max(.001,ms(.5,.72)),gTear=Math.max(.001,ms(.46,.7)),gHood=ms(.16,.56),gRoot=Math.max(.001,ms(.5,.9)),HEMX=74*(1-gHem),
      grow=(cx,cy,g)=>{X.save();X.translate(cx,cy);X.scale(g,g);X.translate(-cx,-cy)},V3=VCL[(o.k||0)%3],hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixc=(a,b,u)=>{const p=hx(a),q=hx(b);return'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*u)).join(',')+')'};
    const pc=PCE.on&&o.pc&&MO===1&&gHood>=1;   /* pré-rendu des pièces fixes (combat de la P2 seulement) */
    /* une main : cuite dans son orientation de repos (d0), posée en h et tournée de l'écart à cette orientation */
    const handP=(key,h,dir,d0,len,pal,sc,rim)=>{if(!pc)return hand(h,dir,len,pal,sc,rim);X.save();X.translate(h[0],h[1]);X.rotate(Math.atan2(dir[1],dir[0])-Math.atan2(d0[1],d0[0]));
      pce(key,[-60,-60,120,120],()=>hand([0,0],d0,len,pal,sc,rim));X.restore()};
    const t=o.t,k=o.k,b=o.beat,sw=Math.sin(t*1.1+k*1.7),rg=o.rage||0,rs=o.raise||0,rc=o.reach||0,spk=(o.spk==null?1:o.spk)*(1+.45*rg),lie=o.lie||0;
    const lean=.17+RN(k+3)*.1+rc*.18-rs*.1+(o.bow||0),nod=b*(.05+.03*rg)+(o.nod||0),CL0=CLO[k%5],CL=[mixc(V3[1],CL0[0],gCol),mixc(V3[0],CL0[1],gCol),mixc(V3[2],CL0[2],gCol)],SK=SKN[k%3];
    /* jambes : chausses sombres, genou noué, pieds en racines qui mordent le sol */
    const legs=()=>{
    vl([10,-80],[18,-46],[20,-3],24,16,BKF,{sh:0,li:.22});
    vl([-8,-80],[-19,-46],[-15,-3],26,17,BK,{rim:.28,li:.3});
    poly([[-24,-52],[-13,-56],[-8,-44],[-16,-36],[-25,-42]],BKL[1]);line([[-24,-52],[-13,-56],[-8,-44]],RIMc(.3),1.2);
    for(let f=0;f<2;f++){const fx=f?20:-15;grow(fx,-2,Math.max(.001,gHem));for(let j=0;j<3;j++)vl([fx,-4],[fx-12-j*6,2+j],[fx-28-j*8-(f?0:6),3+j*2],9-j,1.2,f?BKF:BK,{n:6,rim:f?0:.3,sh:.3});X.restore()}};
    if(pc)pce('L'+k,[-70,-100,130,130],legs);else legs();
    X.save();X.translate(0,-80);X.rotate(-lean+sw*.012);
    /* bras de l'arrière, dans l'ombre du corps */
    const hFar=[lerp(-56,-40,rs)-rc*70,lerp(-64,-176,rs)+sw*3+rc*8],eFar=[lerp(-8,-56,rs)-rc*30,lerp(-30,-112,rs)];
    vl([14,-80],[eFar[0]+10,eFar[1]-6],hFar,17,11,BKF,{sh:0,li:.25});handP('F'+k,hFar,[-1,.35+rs*-.5],[-1,.35],17,[SK[0],SK[0],SK[1]],.8*lerp(.3,1,gClaw),0);
    /* racines-bois du dos : la silhouette qui menace, découpée sur la lune (liseré de lune franc) */
    /* pré-rendu (pc) : chaque racine est cuite droite, puis tournée sur sa base au balancement (sauf en rage : dessin direct) */
    const root=(i,wob)=>{const u=i/3,a=[14-u*6,-38-u*40],
        e=[26+i*17*spk+wob,-100-(96+30*Math.sin(i*1.9+1))*spk],c=[a[0]+28+i*6,a[1]-70*spk+10],pal=i%2?BK:BKL;
      const f1=bz(a,c,e,.55),f2=bz(a,c,e,.78);
      vl(f2,[f2[0]+12,f2[1]-18*spk],[f2[0]+30*spk,f2[1]-44*spk],8,1.4,BK,{n:6,rim:.5,rw:1});
      vl(a,c,e,24-i*2,2,pal,{n:12,rim:.55,rw:1.5,sh:.42,li:.28});
      vl(f1,[f1[0]-6,f1[1]-26*spk],[f1[0]-22*spk,f1[1]-56*spk],10,1.4,pal,{n:7,rim:.45,rw:1.1});
      /* nœuds et épines pâles */
      for(let q=1;q<=3;q++){const uu=q/4+.04,p=bz(a,c,e,uu),n=nr(a,c,e,uu),s=q%2?1:-1,L=9*spk+3;poly([[p[0]-2,p[1]+2],[p[0]+n[0]*s*L,p[1]+n[1]*s*L-L*.35],[p[0]+3,p[1]-2]],THN)}
      if(rg>.05){const V=[];for(let q=1;q<=7;q++)V.push(bz(a,c,e,q/8));vein(V,rg*.8*(.6+.4*b),1.4)}
      disc(e,1.5+2.6*rg,SAPH(.3+.6*rg))};
    grow(12,-56,gRoot);for(let i=0;i<4;i++){const wob=Math.sin(t*1.5+i+k)*5*(1+rg);
      if(pc&&rg<=.01){const u=i/3,a=[14-u*6,-38-u*40],ex=26+i*17*spk,ey=-100-(96+30*Math.sin(i*1.9+1))*spk,d=Math.atan2(ey-a[1],ex+wob-a[0])-Math.atan2(ey-a[1],ex-a[0]);
        X.save();X.translate(a[0],a[1]);X.rotate(d);X.translate(-a[0],-a[1]);pce('R'+k+'.'+i+'.'+spk.toFixed(3),[-40,-240,200,240],()=>root(i,0));X.restore()}
      else root(i,wob)}X.restore();
    /* tunique : dessous déchiré plus sombre, aplat, flanc du dos dans l'ombre, plan clair étroit sur le devant */
    const tunic=()=>{
    const hem=[];for(let i=0;i<=7;i++)hem.push([-28+i*8.6,4+HEMX+(i%2?10+RN(k+i)*8:-2)*gHem]);
    poly([[-24,-20],[36,-24]].concat(hem.map((p,i)=>[p[0]+3,p[1]+5+(i%2?0:5)]).reverse()),CL[0]);
    poly([[-26,-88],[-6,-100],[14,-98],[34,-86],[38,-40]].concat(hem.slice().reverse()),CL[1]);
    poly([[16,-98],[34,-86],[38,-40],[32,4+HEMX],[18,2+HEMX],[21,-42]],CL[0]);
    poly([[-26,-88],[-15,-95],[-13,-52],[-19,-10+HEMX],[-28,-6+HEMX],[-24,-50]],CL[2]);
    line([[-26,-88],[-24,-50],[-28,-6+HEMX]],WRM(.22),1.3);
    line([[34,-86],[38,-40],[32,4+HEMX]],RIMc(.5),1.8);
    /* plis qui tombent de la ceinture, ombre portée de la tête sur la poitrine */
    for(let i=0;i<4;i++){const x=-18+i*11;poly([[x,-10],[x+3,-10],[x+2+RN(k+i+20)*3,2+HEMX+(i%2?6:0)]],'rgba(0,0,0,.32)')}
    el(-12,-90,16,7,'rgba(0,0,0,.4)',-.2);
    /* la déchirure de la poitrine : côtes d'écorce, la sève au fond */
    grow(-8,-58,gTear);poly([[-17,-76],[-5,-82],[5,-64],[1,-40],[-11,-31],[-20,-52]],'#0a0705');
    for(let i=0;i<4;i++){const y=-72+i*10;line([[-17+i*.8,y+4-i],[-10+RN(k+i)*3,y+1],[2-i*.9,y+7-i*.6]],'rgba(150,146,108,'+(.48-i*.08)+')',2.4-i*.25)}
    line([[-17,-76],[-5,-82],[5,-64]],'rgba(0,0,0,.55)',1.4);},vein1=()=>vein([[-12,-44],[-8,-39],[-9,-33]],.2+.7*rg*(.6+.4*b),1.2),plates=()=>{
    /* ceinture de corde */
    line([[-28,-8],[34,-12]],'#0e0906',5.5);line([[-27,-9.8],[33,-13.6]],'#5a4a30',1.2);line([[-22,-6],[-21,8],[-24,13]],'#2a1d10',2.6);
    /* écorce qui gagne : épaulière du dos à trois facettes, plaque des reins, épaule de devant */
    grow(25,-76,gP1);poly([[6,-102],[34,-94],[46,-62],[26,-50],[4,-72]],BK[1]);poly([[6,-102],[34,-94],[40,-78],[14,-86]],BKL[2]);poly([[4,-72],[14,-86],[40,-78],[46,-62],[26,-50]],BK[0]);
    line([[6,-102],[34,-94],[46,-62]],RIMc(.6),2);line([[14,-86],[40,-78]],'rgba(0,0,0,.5)',1.3);
    for(let q=0;q<3;q++)line([[13+q*8,-99+q*2.4],[16+q*8,-88+q*3]],'rgba(0,0,0,.4)',1.3);X.restore();
    grow(27,-34,gP2);poly([[18,-56],[38,-48],[36,-18],[18,-14],[12,-38]],BK[0]);poly([[18,-56],[38,-48],[37,-40],[17,-47]],BKL[1]);line([[18,-56],[38,-48],[36,-18]],RIMc(.42),1.5);X.restore();
    grow(-12,-92,gP3);poly([[-26,-90],[-8,-102],[2,-92],[-10,-80]],BKL[1]);poly([[-26,-90],[-8,-102],[-6,-96],[-20,-87]],BKL[2]);line([[-26,-90],[-8,-102],[2,-92]],RIMc(.32),1.4);X.restore();
    /* cou décharné */
    vl([-2,-96],[-12,-104],[-22,-108],22,16,SK,{sh:.5,li:.2});line([[-6,-90],[-14,-100],[-22,-103]],'rgba(0,0,0,.35)',1.6);};
    if(pc){pce('T'+k,[-70,-140,140,180],()=>{tunic();X.restore();plates()});grow(-8,-58,gTear);vein1();X.restore()}   /* la veine de la déchirure reste vivante (rien ne la recouvre) */
    else{tunic();vein1();X.restore();plates()}
    /* ----- tête, penchée en avant : crâne maigre, arcade lourde, orbites creuses, mâchoire qui tombe (elle fredonne) ----- */
    X.save();X.translate(-22,-108);X.scale(.94+.28*gHood,.94+.28*gHood);X.rotate(-.34-nod);
    const mo=.25+.75*o.mouth,j=mo*7;
    /* chevelure d'écorce, mèches à la nuque */
    for(let i=0;i<3;i++)vl([14+i*3,-2],[18+i*3+sw,8],[15+i*4+sw*1.5,16+i*4],5,1,BKF,{n:5,sh:0,li:0});
    const skull=()=>{
    poly([[-14,-33],[-6,-39],[4,-42],[14,-38],[21,-30],[25,-17],[22,-2],[14,8],[5,3],[7,-19],[-3,-29]],'#15100a');
    poly([[-14,-33],[-6,-39],[4,-42],[14,-38],[11,-33],[1,-36],[-9,-30]],'#2a2116');
    line([[4,-42],[14,-38],[21,-30],[25,-17],[22,-2]],RIMc(.5),1.5);
    if(k%3===0){grow(3,-37,gP3);vl([6,-36],[10,-46],[16,-58],6,1,BKL,{n:5,rim:.5,rw:1});vl([0,-37],[0,-50],[-4,-60],5,1,BKL,{n:5,rim:.45,rw:1});X.restore()}};
    if(pc)pce('H'+k,[-50,-80,100,100],skull);else skull();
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
    const brow=()=>{
    poly([[-18,-17],[-10,-18],[-9,-11],[-15,-9]],'#060403');poly([[-6,-18],[6,-18],[7,-10],[-3,-8]],'#060403');
    poly([[-20,-21],[-10,-26],[2,-25],[10,-20],[9,-15],[1,-19],[-8,-17],[-18,-14]],'#19120a');poly([[-20,-21],[-10,-26],[2,-25],[1,-22],[-10,-23]],'#33281a');
    line([[-20,-21],[-10,-26],[2,-25],[10,-20]],RIMc(.3),1.1);
    line([[-10,-17],[-11,-9]],'rgba(0,0,0,.5)',1.4);
    /* fissures d'écorce qui descendent sur la joue */
    line([[4,-24],[2,-14],[5,-6]],'rgba(0,0,0,.45)',1.1);line([[-2,-27],[-4,-21]],'rgba(0,0,0,.4)',1);};
    if(pc)pce('B'+k,[-40,-40,70,50],brow);else brow();
    const eg=(.6+.4*rg)*(o.eyes==null?1:o.eyes);
    eyeLeaf(-13.4,-13.2,2.5,1.7,eg*.9,rg);eyeLeaf(.6,-13.4,3.7,2.4,eg,rg);
    if(gHood<1){const hk=1-gHood;X.save();X.translate(20,2);X.rotate(1.25*gHood);X.scale(lerp(.55,1,hk),hk);X.translate(-20,-2);
      poly([[-24,-36],[-10,-46],[8,-47],[24,-34],[29,-10],[24,10],[8,16],[-14,13],[-24,2],[-27,-14]],'#120c07');poly([[-22,-34],[-9,-44],[8,-45],[22,-33],[27,-10],[22,8],[8,14],[-13,11],[-22,1],[-25,-14]],'#463826');
      poly([[8,-45],[22,-33],[27,-10],[22,8],[8,14],[12,-12]],'#2f2518');poly([[-22,-34],[-9,-44],[-2,-42],[-12,-28],[-22,-12],[-25,-14]],'#5e4c34');
      poly([[-24,-20],[-20,-30],[-10,-33],[-2,-26],[-1,-8],[-8,4],[-20,2],[-25,-8]],'#1c130c');
      if(hk>.5)poly([[-18,-15],[-13,-17],[-11,-13],[-16,-11]],EYE);X.restore()}
    X.restore();
    /* bras de devant : manche déchirée, avant-bras nu pris dans l'écorce, longue main de racines */
    let hN=[lerp(-62,-44,rs)-rc*128,lerp(-28,-180,rs)+sw*4+rc*(-4)],eN=[lerp(-30,-70,rs)-rc*60,lerp(-46,-122,rs)+rc*(10)];
    {const AK=lerp(.55,1,gArm);hN=[-20+(hN[0]+20)*AK,-86+(hN[1]+86)*AK];eN=[-20+(eN[0]+20)*AK,-86+(eN[1]+86)*AK]}
    vl([-20,-86],[eN[0]-8,eN[1]-14],eN,23,14,CL,{rim:.22,warm:.16,sh:.46,li:.22});
    const mid=[lerp(eN[0],hN[0],.5),lerp(eN[1],hN[1],.5)+(rs?0:10)];
    vl(eN,mid,hN,15,10,SK,{rim:.3,warm:.25,sh:.42});
    if(gP2>.05){const q=bz(eN,mid,hN,.5),qc=bz(eN,mid,hN,.25);vl(eN,qc,q,17*gP2,11*gP2,BKL,{n:6,rim:.4,rw:1.1});const n=nr(eN,mid,hN,.5);poly([[q[0]+n[0]*5,q[1]+n[1]*5],[q[0]-n[0]*5,q[1]-n[1]*5],bz(eN,mid,hN,.64)],BKL[1])}
    {const d=nr(eN,mid,hN,.1),tx=bz(eN,mid,hN,.2),ux=[tx[0]-eN[0],tx[1]-eN[1]];for(let i=-1;i<=1;i++)poly([[eN[0]+d[0]*(i*5-3),eN[1]+d[1]*(i*5-3)],[eN[0]+d[0]*(i*5+3),eN[1]+d[1]*(i*5+3)],[eN[0]+d[0]*i*5+ux[0]*(1.1+.5*(i&1)),eN[1]+d[1]*i*5+ux[1]*(1.1+.5*(i&1))]],CL[i?1:0])}
    handP('N'+k,hN,[-1,.2+rs*-.6+rc*-.1],[-1,.2],21,SK,1.1*lerp(.28,1,gClaw),.4);
    if(rg>.05)vein([eN,mid,hN],rg*.6*(.6+.4*b),1.2);
    X.restore()}

  const webRim=(tellK,rg,t)=>{const s=.26*tellK+.55*rg*(.6+.4*beat(t));return s>.12?SAP(.1+s):RIMc(.22)};
  return{PCE,egare,webRim,vl,vein,poly,line,use:c=>{X=c;HZ=0},RIMc,WRM};
})();
const egareG=FIN.egare;
