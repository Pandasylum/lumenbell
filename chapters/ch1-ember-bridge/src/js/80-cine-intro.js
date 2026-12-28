/* ---------- cinématique d'introduction (cadre commun LB.cine, shared/js/24-cine.js ; drapeau « vue » lb-ch1-intro) ----------
   Décors redessinés le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; mêmes cinq plans, mêmes durées, même chorégraphie (décision 2026-11-28-ch1-intro-outro.md).
   Vrais décors du jeu (pont de la phase I : pFar, pBridge, BRD ; Fonderie : FDN.fond), vrai Colosse (COLOSSE.vif), vrai Veilleur. Matières : KT (23), calques et villages : CK (78).
   Tout est rendu en fin de scène (DA.libere). */
const DA=(()=>{
  const {TAU,rnd,B,lg,rect,poly}=DK,{tr,ligne}=KT,{vign}=LB.da,{cl,ez,lp,mk,glow,cam,embers}=LB.da,{XA,XB}=CK;
  /* la lune et les nuages communs, dans les tons de l'intro : a du jour, b de l'ombre (rvb) ; x : milieu du nuage */
  const lune1=(c,L)=>LB.vol.lune(c,L[0],L[1],L[2],['#f8dcc0','#e0b29e','#b98084','#845468'],9),nue=(c,x,y,w,h,s,a,b,al)=>LB.vol.nues(c,x-w/2,y,w,h,s,a,b,al||1,1);
  /* ------------------------------------------------ 1 : la montagne ------------------------------------------------ */
  const L1=[742,128,92],VEI=[];
  /* flanc : arêtes et ravins en éventail depuis le cratère ; entre deux arêtes, une face vers la lune et une face d'ombre */
  /* un pan de roche brisé en neuf éclats : chacun prend le jour à sa façon, des arêtes éclatées, des trous d'ombre */
  function flanc(c,r,a,b,d,e,pal,k){const n=3,G=[],P=(u,v)=>[lp(lp(a[0],b[0],u),lp(e[0],d[0],u),v),lp(lp(a[1],b[1],u),lp(e[1],d[1],u),v)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)G.push(P(i/n+(i%n?(r()-.5)*.22:0),j/n+(i%n&&j%n?(r()-.5)*.24:0)));
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=G[j*4+i],w=G[j*4+i+1],x=G[j*4+i+5],y=G[j*4+i+4],z=k+(r()-.5)*.3,m=(r()-.5)*.22,t=(p,g)=>{const o=BRP.ton(pal,cl(g));poly(c,p,o);c.strokeStyle=o;c.lineWidth=.7;c.stroke()};if(r()<.5){t([q,w,x],z+m);t([q,x,y],z-m)}else{t([q,w,y],z+m);t([w,x,y],z-m)}
      if(r()<.16)ligne(c,[q,r()<.5?w:y],'rgba(255,214,200,.22)',.8);if(r()<.14)poly(c,[q,[lp(q[0],w[0],.6),lp(q[1],w[1],.6)+1],[lp(q[0],y[0],.5),lp(q[1],y[1],.5)]],'rgba(18,8,34,.34)')}}
  function geoVolcan(){const r=rnd(23),N=9,A=[],V=[],seg=11,rim=[[384,170],[398,152],[414,161],[430,150],[446,158],[462,148],[476,156],[490,146],[504,164]],bx=i=>lp(-230,1140,i/(N-1));
    for(let i=0;i<N;i++){const p=[];for(let k=0;k<=seg;k++){const u=k/seg,x=rim[i][0]+(bx(i)-rim[i][0])*Math.pow(u,1.62)+(k&&k<seg?(r()-.5)*(16+46*u):0),y=rim[i][1]+(560-rim[i][1])*Math.pow(u,.97)+(k?(r()-.5)*12:0);p.push([x,y])}A.push(p)}
    for(let i=0;i<N-1;i++){const p=[];for(let k=0;k<=seg;k++){const a=A[i][k],b=A[i+1][k],q=.3+r()*.4;p.push([a[0]+(b[0]-a[0])*q,(a[1]+b[1])/2+4+13*(k/seg)*(.5+r())])}V.push(p)}
    return{A,V,seg,N}}
  const GV=geoVolcan();
  {const doux=(p,n)=>{const q=[];for(let i=0;i<n;i++)q.push(p[i]);return q};[[0,8],[2,10],[3,6],[5,11],[6,7]].forEach(([i,n])=>VEI.push(doux(GV.V[i],n)));}
  const lisse=p=>{const q=new Path2D();q.moveTo(...p[0]);for(let j=1;j<p.length-1;j++)q.quadraticCurveTo(p[j][0],p[j][1],(p[j][0]+p[j+1][0])/2,(p[j][1]+p[j+1][1])/2);q.lineTo(...p[p.length-1]);return q},long=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l};
  const VP_=VEI.map(lisse),VL=VEI.map(long);
  function volcan(c){const {A,V,seg,N}=GV,r=rnd(61),hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,u)=>{const p=hx(a),q=hx(b);u=u<0?0:u>1?1:u;return'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*u)).join(',')+')'};
    /* gueule : bord du fond, puis la lave */
    poly(c,[[384,172],[398,152],[430,147],[462,146],[490,146],[504,166],[470,176],[420,177]],'#5e2a3a');poly(c,[[392,172],[410,163],[448,159],[484,161],[497,168],[470,178],[420,178]],'#d8501f');poly(c,[[404,174],[446,164],[488,170],[466,178],[424,178]],'#ff9c3e');poly(c,[[424,175],[448,169],[474,174],[450,178]],'#ffe39a');
    for(let i=0;i<N-1;i++){const a=A[i],v=V[i],b=A[i+1],pr=i/(N-2);
      for(let k=0;k<seg;k++){const u=k/seg;          /* face vers la lune : plus claire à droite et en haut ; face d'ombre : bleu profond */
        flanc(c,r,a[k],v[k],v[k+1],a[k+1],['#5a3858','#94687c','#cf9c9c'],pr*.6+.3*(1-u));
        flanc(c,r,v[k],b[k],b[k+1],v[k+1],['#1f1232','#3a2348','#6a4664'],.5*pr+.4*(1-u));}}
    const F=tr([...A[0],...A[N-1].slice().reverse(),...[7,6,5,4,3,2,1].map(i=>A[i][0])]);c.save();c.clip(F);
    B(c,null,[-60,150,1080,400],260,'rgba(255,206,196,.075)',71,1.1,44,4);B(c,null,[-60,170,1080,400],240,'rgba(14,6,34,.13)',73,1.9,54,6);
    for(let i=0;i<N;i++){for(let k=0;k<seg;k++)if(r()<.75)ligne(c,[A[i][k],A[i][k+1]],'rgba(255,216,206,'+(.12+.36*i/N)*(.5+.7*r())+')',1.2);ligne(c,A[i].map(q=>[q[0]-2.4,q[1]+1]),'rgba(16,6,34,.35)',1.6)}
    /* ravins de lave : lit sombre, berges qui prennent le feu */
    VEI.forEach((p,i)=>{const w=u=>[3,4,2,4.4,2.4][i]+7*u,a=[],b=[],a2=[],b2=[];p.forEach((q,k)=>{const u=k/p.length;a.push([q[0]-w(u)*2.6,q[1]]);b.push([q[0]+w(u)*2.9,q[1]]);a2.push([q[0]-w(u)*1.35,q[1]]);b2.push([q[0]+w(u)*1.4,q[1]])});poly(c,[...a,...b.reverse()],'rgba(226,84,44,.20)');poly(c,[...a2,...b2.reverse()],'rgba(240,108,50,.30)');c.strokeStyle='#2a0f20';c.lineWidth=7;c.lineCap='round';c.stroke(VP_[i])});
    /* la lueur du cratère sur le haut du cône, posée en aplats */
    [[120,.16],[74,.2],[40,.26]].forEach(([d,q])=>{c.fillStyle='rgba(255,132,70,'+q+')';c.beginPath();c.ellipse(446,150,d*1.05,d,0,0,TAU);c.fill()});c.restore();
    ligne(c,[...A[8]].slice(0,9),'rgba(255,232,218,.8)',2);[[384,170],[398,152],[414,161],[430,150]].reduce((a,b)=>(ligne(c,[a,b],'#ffb06a',2),b));[[462,148],[476,156],[490,146],[504,164]].reduce((a,b)=>(ligne(c,[a,b],'#ffc88c',2),b))}
  let PA=[];   /* les bouffées du panache, cuites au premier passage */
  /* un sapin de près : des étages de branches écartées, qui retombent puis relèvent le bout ; on voit le ciel entre deux étages, le côté de la lune prend un peu de jour */
  function pin(c,x,y,h,r,d){const PA=['#0f0820','#271739','#8f637a'],n=5+(h>60?2:h>34?1:0),pe=(r()-.5)*h*.03,X0=v=>x+pe*v;poly(c,[[x-h*.02,y+2],[x-h*.006,y-h*.9],[X0(1),y-h],[x+h*.006,y-h*.9],[x+h*.02,y+2]],PA[0]);
    for(let i=0;i<n;i++){const u=i/n,yy=y-h*(.1+.8*u),w=h*(.25*Math.pow(1-u,.8)+.012)*(.82+.4*r()),H=h*(.2-.06*u),cx=X0(u),m=Math.max(4,Math.round(8-4*u));
      poly(c,[[cx-w*.62,yy-h*.004],[cx-w*.3,yy-H*.42],[cx,yy-H],[cx+w*.3,yy-H*.42],[cx+w*.62,yy-h*.004],[cx+w*.2,yy-h*.02],[cx-w*.25,yy-h*.016]],PA[0]);
      for(let k=0;k<m;k++){const v=(k+.15+.7*r())/m*2-1,a=Math.abs(v),e=(.75+.4*r()),X=cx+v*w*e,Y=yy+h*.03*a*e-h*.004,k0=cl(.2+.32*v*d+.12*u+(r()-.5)*.26),g=Math.sign(v)||1,q=h*(.011+.008*r());
        poly(c,[[cx+v*w*.12,yy-H*(.62-.3*a)],[cx+v*w*.55,yy-H*.2+h*.01*a],[X-g*q*.8,Y-q*.9],[X,Y-q*1.3],[X-g*q*1.6,Y+q*.7],[cx+v*w*.5,yy+h*.012*a+q*.5],[cx+v*w*.2,yy-H*.12]],BRP.ton(PA,k0))}}
    poly(c,[[X0(1)-h*.012,y-h*.88],[X0(1),y-h*1.02],[X0(1)+h*.012,y-h*.88]],PA[1])}
  function pins(c,x0,x1,y,h,pas,sd,d){const r=rnd(sd);for(let x=x0;x<x1;x+=pas*(.5+r()))pin(c,x,y+r()*4,h*(.6+r()*.7),r,d)}
  function iMont(c,p,t){CK.scene('i1');const z=1.02+.14*ez(p),fy=300-28*p;
    CK.plan(c,z,480,fy,.25,c=>{CK.put(c,'ciel',[XA,-70,XB,470],c=>{c.fillStyle=lg(c,0,-40,0,440,[[0,'#0b1030'],[.34,'#241f4e'],[.6,'#5a3a66'],[.82,'#a65f68'],[1,'#d79078']]);c.fillRect(XA,-70,XB-XA,540);CK.brosse(c,-20,420,'rgba(110,120,214,.03)','rgba(255,170,150,.03)');CK.etoiles(c,190,5,300);colGlow(c,L1[0],L1[1],L1[2]*1.7,'224,150,140',.2);lune1(c,L1);
        nue(c,150,226,330,36,12,'180,124,136','78,50,100');nue(c,1000,204,300,36,22,'206,150,144','92,58,104');nue(c,-90,160,240,28,32,'138,98,126','62,44,92')});CK.scint(c,t,26,77,190)});
    CK.plan(c,z,480,fy,.55,c=>CK.put(c,'loin',[XA,240,XB,560],c=>{const C={sh:'#6b4a72',mo:'#84607e',lit:'#b98892',ns:'#735a8c',nm6:'#b095b4',nl:'#f0d6d6',rim:'rgba(255,230,220,.8)'};
        [[-120,330,240,3],[20,300,260,7],[150,334,190,11],[760,318,220,13],[900,286,280,17],[1040,322,240,19],[1160,300,240,23]].forEach(([x,y,w,s])=>BRP.mont(c,x,y,w,560-y,s,L1,C,.3));CK.voile(c,330,470,'226,150,140',.7)}));
    CK.plan(c,z,480,fy,1,c=>{
      /* panache : bouffées mates qui montent du cratère, ventre éclairé par le feu, dos par la lune */
      const n1=PA[0]||(PA[0]=BRP.bouffe(5,['206,150,140','118,80,102','62,38,66'],'240,112,56')),n2=PA[1]||(PA[1]=BRP.bouffe(9,['162,116,138','84,56,92','44,28,62'])),n3=PA[2]||(PA[2]=BRP.bouffe(14,['200,148,148','112,76,106','58,38,72']));
      for(let i=10;i>=0;i--){const u=((reduce?0:t)*.055+i/11)%1,e=Math.pow(u,.8),x=446-e*40-Math.pow(u,2)*330+Math.sin(t*.5+i*2.1)*7*u,y=150-e*150-u*34,s=30+e*128,o=u<.24?n1:i%2?n2:n3;c.globalAlpha=Math.min(1,u*9)*Math.min(1,(1-u)*3.4);c.save();c.translate(x,y);c.rotate(Math.sin(i*4)*.5+t*.02);c.drawImage(o,-s,-s*.88,s*2,s*1.75);c.restore()}c.globalAlpha=1;
      CK.put(c,'mont',[XA,136,XB,590],volcan);
      /* la lave descend : trois tons mats et des paquets clairs qui filent */
      const g=cl(.34+p*.95);c.save();c.lineCap='round';c.lineJoin='round';VP_.forEach((q,i)=>{const l=VL[i]*g*(.86+.14*Math.sin(i*3)),b=.5+.5*Math.sin(t*1.5-i*.9);for(const [w,col] of [[6.4,'#b8371c'],[4,'#f0692a'],[1.7,'#ffc268']]){c.setLineDash([l*(w<2?.96:1),4000]);c.strokeStyle=col;c.lineWidth=w*(.8+.25*b)*[.9,1.15,.7,1.25,.75][i];c.stroke(q)}
        if(!reduce){c.save();c.setLineDash([.1,46+i*9]);c.lineDashOffset=-(t*(26+i*3));c.strokeStyle='#ffe6a4';c.lineWidth=3;c.beginPath();c.rect(-200,140,1400,lp(20,420,g));c.clip();c.stroke(q);c.restore()}});c.setLineDash([]);c.restore();
      
      /* bombes de lave : quelques gerbes courtes */
      if(!reduce)for(let i=0;i<10;i++){const u=((t*.42+i*.317)%1),vx=((i*53)%90)-45,x=446+vx*u,y=158-(60+(i*29)%50)*Math.sin(u*2.6)*.9+u*u*26,s=(1-u)*3.4;poly(c,[[x,y-s*1.4],[x+s,y],[x,y+s],[x-s,y]],i%3?'#ff9a45':'#ffe3a0')}
      CK.put(c,'brume1',[XA,400,XB,560],c=>{const r=rnd(40);for(const [dy,a,b] of [[0,'206,154,158','122,82,118'],[18,'184,132,146','110,72,112']])for(let x=XA-40,i=0;x<XB+60;x+=190,i++)nue(c,x+r()*40,440+dy+r()*8,300,26+r()*10,40+i+dy,a,b);CK.voile(c,430,540,'150,98,128',.9)})});
    CK.plan(c,z,480,fy,1.35,c=>CK.put(c,'col',[XA,420,XB,620],c=>{const p=CK.onde(47,XA,XB,478,16,86);CK.crete(c,p,['#7d5272','#4a2f58','#2f1e46'],47,1,620);CK.foret(c,XA,XB,x=>492+8*Math.sin(x*.02),34,15,7,1,'#2a1a40','rgba(196,138,140,.55)');CK.voile(c,486,560,'112,72,112',.55)}));
    /* village endormi sur le replat : la montagne brûle, eux dorment */
    CK.plan(c,z,480,fy,1.8,c=>{CK.put(c,'pre',[XA,396,XB,640],c=>{pre(c,CK.crete(c,CK.onde(83,XA,XB,522,10,120),['#5c3c60','#2c1c42','#1a1030'],53,1,640),[XA,505,XB,560],260,54,1.1);pins(c,XA,250,524,70,24,17,1);pins(c,760,XB,528,82,27,29,1);pins(c,250,430,536,34,17,31,1)})});
    embers(c,t,34,180,560,470,400,3);vign(c,.5)}
  /* ------------------------------------------------ 2 : la vallée, le pont, la fonderie sous l'arche ------------------------------------------------ */
  const L2=[174,104,56];let VI=null;
  const AR='M456 486Q452 372 566 368Q690 372 684 486';
  const FYP=DK.T.p1.far+2;   /* le pied des piles dans le décor du combat */
  /* le long de l'arche : u de 0 (pied gauche) à 1 (pied droit), et la normale vers le dehors */
  const arcV=u=>{const g=u<.5?[[456,486],[452,372],[566,368]]:[[566,368],[690,372],[684,486]],w=u<.5?u*2:u*2-1,v=1-w;return[0,1].map(k=>v*v*g[0][k]+2*v*w*g[1][k]+w*w*g[2][k])},norV=u=>{const e=arcV(Math.min(1,u+.006)),f=arcV(Math.max(0,u-.006)),x=e[0]-f[0],y=e[1]-f[1],l=Math.hypot(x,y);return[y/l,-x/l]};
  /* les claveaux : N pierres entre r0 et r1 ; dessiné trois fois plus grand que sa place, pour que la pierre garde un grain fin quand la caméra plonge */
  const Z3=3,pierresArc=(c,q,N,r0,r1,k,o)=>{for(let i=0;i<N;i++){const a=(i+.04)/N,b=(i+.96)/N,m=(a+b)/2,cle=r1>0&&i===(N-1)/2?1.6:0;LB.pierre(c,(u,v)=>{const w=a+(b-a)*u,p=arcV(w),n=norV(w),d=r0+(r1+cle-r0)*v;return[Z3*(p[0]+n[0]*d),Z3*(p[1]+n[1]*d)]},Z3*Math.hypot(arcV(b)[0]-arcV(a)[0],arcV(b)[1]-arcV(a)[1]),Z3*Math.abs(r1-r0),cl(k(m)+(q()-.5)*.1),q,m<.5?1:-1,o)}};
  function pontV(c){ /* le pont du combat (BRP), vu de loin : mêmes pierres, mêmes piles, mêmes merlons ; la lune est à gauche, la braise monte de l'arche */
    const q=rnd(21),IN=BRP.O('#2a1a35','#6d4a69','#c99aa0'),HO=BRP.O('#2c1c38','#785470','#dcaea8'),T=new Path2D('M392 346H752V360L744 366V486H684Q690 372 566 368Q452 372 456 486H398V366L392 360Z'),jour=x=>.07*Math.max(-1,Math.min(1,(566-x)/170)),z=Z3,trois=fn=>{c.save();c.scale(1/z,1/z);fn();c.restore()},
      rg=(x0,x1,y0,y1,w0,w1,k,o)=>BRP.rang(c,q,x0*z,x1*z,y0*z,y1*z,w0*z,w1*z,x=>k(x/z),o,null,-1);
    c.save();c.clip(T);rect(c,388,344,368,146,'#241630');trois(()=>{for(let y=366,j=0;y<490;y+=8,j++)rg(388-j%2*7,758,y,y+8,14,28,x=>.4-.009*j+jour(x),IN)});
      c.fillStyle=lg(c,0,366,0,378,[[0,'rgba(10,4,22,.5)'],[1,'rgba(10,4,22,0)']]);c.fillRect(388,366,368,12);
      /* la braise sur le mur, autour de l'arche : une lueur sans bord */for(let i=0;i<9;i++){c.strokeStyle='rgba(255,124,62,.034)';c.lineWidth=20+i*8;c.stroke(new Path2D(AR))}c.restore();
    /* l'ombre des claveaux, puis les claveaux ; leur arête basse prend le feu */for(const [w,a] of [[4,.16],[2,.24]]){c.strokeStyle='rgba(10,4,22,'+a+')';c.lineWidth=w;c.beginPath();for(let i=0;i<=40;i++){const p=arcV(i/40),n=norV(i/40);c.lineTo(p[0]+n[0]*11.8,p[1]+n[1]*11.8)}c.stroke()}
    trois(()=>pierresArc(c,q,21,0,11,u=>.56+.1*Math.sin(Math.PI*u)+.06*(u<.5?1:-1),HO));
    for(let i=0;i<9;i++){c.strokeStyle='rgba(255,138,72,.07)';c.lineWidth=1+i*1.5;c.beginPath();for(let k=0;k<=60;k++){const p=arcV(k/60),n=norV(k/60),d=.5+i*.75;c.lineTo(p[0]+n[0]*d,p[1]+n[1]*d)}c.stroke()}
    for(let i=0;i<42;i++){if(q()<.2)continue;const a=(i+.1)/42,e=(i+.55+.4*q())/42;c.strokeStyle='rgba(255,166,98,'+(.5+.4*q())+')';c.lineWidth=1;c.beginPath();c.moveTo(...arcV(a));c.lineTo(...arcV((a+e)/2));c.lineTo(...arcV(e));c.stroke()}
    /* contreforts : face en deux pierres, flanc qui regarde le milieu, chapeau */for(const [x,s] of [[420,1],[720,-1]]){poly(c,[[x+10,366],[x+20,372],[x+23,488],[x+10,488]],'rgba(10,4,22,.24)');rect(c,x-10,366,20,122,'#241630');
      poly(c,s>0?[[x+10,366],[x+15,367],[x+17,488],[x+10,488]]:[[x-10,366],[x-15,367],[x-17,488],[x-10,488]],BRP.ton(IN.pal,s>0?.12:.5));
      trois(()=>{for(let y=366,j=0;y<488;y+=8.2,j++){const m=j%2?x+3:x-3,e=Math.min(488,y+8.2);rg(x-10,m,y,e,16,16,()=>.5-.01*j+jour(x),IN);rg(m,x+10,y,e,16,16,()=>.47-.01*j+jour(x),IN);const f=5+2*(y-366)/122;LB.pierre(c,(u,v)=>[z*(s>0?x+10+f*u:x-10-f*(1-u)),z*(e-.2-(e-y-.4)*v+(s>0?u:(1-u))*1)],z*f,z*8,s>0?.16:.56,q,-1,IN)}
        rg(x-13,x+13,361.6,367,13,13,()=>.62,IN)})}
    /* bandeau, tablette, parapet */trois(()=>{rg(391,753,349,357,14,26,x=>.38+jour(x),IN);rg(390,754,360,366.4,18,34,x=>.46+jour(x),IN);BRP.dessus(c,q,389*z,755*z,356.4*z,360.4*z,18*z,34*z,x=>.66+jour(x/z),IN);BRP.dessus(c,q,391*z,753*z,345.6*z,349.2*z,18*z,34*z,x=>.68+jour(x/z),IN);
      /* merlons : deux assises pleines, le flanc vers le milieu, le dessus au jour */for(let x=408,i=0;x<734;x+=17,i++){const s=x+5<566?1:-1,e=s>0?x+10:x,k=.42+jour(x),P=L=>L.map(([a,b])=>[a*z,b*z]);c.fillStyle='rgba(10,4,22,.35)';c.beginPath();c.ellipse((x+6)*z,347.4*z,6.4*z,.8*z,0,0,TAU);c.fill();rect(c,(x+.2)*z,338.2*z,9.6*z,9*z,BRP.ton(IN.pal,.16));poly(c,P([[e,347.4],[e+s*2.2,346.2],[e+s*2.2,336.6],[e,338]]),BRP.ton(IN.pal,s>0?.14:.6));
        const h=342.6,B2=(a,b,y0,y1)=>LB.pierre(c,(u,v)=>[z*(a+.12+(b-a-.24)*u),z*(y1-.12-(y1-y0-.24)*v)],z*(b-a),z*(y1-y0),k+(q()-.5)*.1,q,-1,IN);const m=i%2?6.2:3.8;B2(x,x+10,h,347.4);B2(x,x+m,338,h);B2(x+m,x+10,338,h);poly(c,P([[x,338.1],[x+10,338.1],[x+10+s*2.2,336.5],[x+s*2.2,336.5]]),BRP.ton(IN.pal,.84+jour(x)))}});
    /* les deux piles des bouts, celles du combat */for(const [x,s] of [[399,1],[745,-1]]){c.save();c.translate(x,347.4);c.scale(.27,.27);c.translate(-900,-FYP);BRP.pile(c,900,FYP-104,s);if(s>0){c.fillStyle='rgba(16,7,28,.55)';c.fillRect(915.4,FYP-103,10,102)}c.restore()}}
  /* l'herbe et les cailloux d'une pente (P : son contour) : touffes en éventail, petites dans le fond, pierres au dos clair, creux sombres */
  function pre(c,P,z,n,sd,k){const r=rnd(sd);c.save();c.clip(P);for(let i=0;i<n;i++){const v=Math.sqrt(r()),x=lp(z[0],z[2],r()),y=lp(z[1],z[3],v),s=k*(.5+v*.8);if(i%9===0){c.fillStyle='rgba(20,9,36,.12)';c.beginPath();c.ellipse(x,y,26*s*(1+r()),2.6*s,-.1,0,TAU);c.fill()}
      if(i%7===0){const w=(2+3*r())*s;poly(c,[[x-w,y],[x-w*.6,y-w*.7],[x+w*.2,y-w*.95],[x+w,y-w*.2],[x+w*.9,y+w*.15]],'#3a2648');poly(c,[[x-w*.6,y-w*.7],[x+w*.2,y-w*.95],[x+w*.35,y-w*.45],[x-w*.5,y-w*.3]],'#b98a94')}
      else for(let j=0;j<5;j++){const a=(j-2)*.28+(r()-.5)*.2,l=(3+3*r())*s;ligne(c,[[x+(j-2)*.6*s,y],[x+(j-2)*.6*s+Math.sin(a)*l,y-Math.cos(a)*l]],j%2?'rgba(214,158,154,.34)':'rgba(30,16,46,.42)',.7*s+.2)}}c.restore()}
  function fondArche(c){ /* la vraie Fonderie (décor de la phase II), en veilleuse : seuls le lac et la gueule du four rougeoient */
    c.save();c.clip(new Path2D(AR+'Z'));rect(c,440,360,260,140,'#1c0c22');c.save();const s=.262;c.translate(566-590*s,489-474*s);c.scale(s,s);FDN.fond(c);c.restore();
    c.fillStyle='rgba(20,7,32,.42)';c.fillRect(440,360,260,140);c.fillStyle=lg(c,0,368,0,480,[[0,'rgba(12,4,26,.75)'],[.5,'rgba(12,4,26,.2)'],[1,'rgba(12,4,26,0)']]);c.fillRect(440,360,260,140);
    /* épaisseur de la voûte : ses pierres, à peine tièdes à gauche, chaudes à droite */
    {const q=rnd(33);c.strokeStyle='#241014';c.lineWidth=17;c.stroke(new Path2D(AR));c.save();c.scale(1/Z3,1/Z3);pierresArc(c,q,23,-8.4,-.4,u=>.3+.34*Math.pow(u,1.3),BRP.FEU);c.restore();for(let i=0;i<8;i++){c.strokeStyle='rgba(255,132,64,.055)';c.lineWidth=6+i*7;c.stroke(new Path2D(AR))}}c.restore()}
  /* falaise de colonnes : chaque colonne a sa face au jour et son flanc à l'ombre, rompues en tambours ; les cassures ont une lèvre claire, des éclats manquent, des marches portent des gravats. d : côté de la lune */
  function colonnes(c,P,b,sd,d,pal){const r=rnd(sd),T=k=>BRP.ton(pal,cl(k));c.save();c.clip(P);rect(c,...b,T(.05));const bas=y=>.3*cl((y-b[1])/b[3]);
    for(let j=0;j<5;j++){for(let x=b[0]-16;x<b[0]+b[2]+16;){const w=13+r()*22,y0=b[1]+b[3]*(j*.19-.08)+r()*b[3]*.2,h=b[3]*(.34+r()*.3),k=.52+r()*.2,xa=d<0?x+w*k:x+w*(1-k),kc=.02*j+(r()-.5)*.1;
        for(const f of [0,1]){const jr=(f===0)===(d<0),xl=f?xa:x,xr=f?x+w:xa,pt=f?-1:1;let y=y0,m=jr?.5:.17;const by=X=>f?(X-xa)/(x+w-xa)*5:(1-(X-x)/(xa-x))*5;while(y<y0+h){const e=Math.min(y0+h,y+13+r()*30),kk=m+kc+(r()-.5)*.13-bas(y),i1=r()*1.2;
              poly(c,[[xl,y+by(xl)],[xr,y+by(xr)],[xr-i1*.4,e+by(xr)+.4],[xl+i1*.4,e+by(xl)+.4]],T(kk));
              /* méplats, coulure */for(let g=0;g<2;g++){const u=lp(xl,xr,.12+.5*r()),v=lp(y,e,.1+.5*r()),l=(xr-xl)*(.2+.25*r()),t=(e-y)*(.2+.3*r());poly(c,[[u,v+by(u)],[u+l,v+t*.2+by(u+l)],[u+l*.7,v+t+by(u)],[u+l*.1,v+t*.7+by(u)]],T(kk+(r()<.5?.06:-.06)))}
              if(e<y0+h&&r()<.8){ligne(c,[[xl,e+by(xl)],[lp(xl,xr,.5),e+by((xl+xr)/2)+(r()-.5)*1.4],[xr,e+by(xr)]],'rgba(12,5,26,.5)',.8);ligne(c,[[xl+1,e+1+by(xl)],[lp(xl,xr,.4+.5*r()),e+1+by((xl+xr)/2)]],T(kk+.2),.6);if(r()<.35)poly(c,[[xr,e+by(xr)-4],[xr,e+by(xr)+3],[xr-3-3*r(),e+by(xr)]],T(kk-.16))}y=e}}
        /* l'arête et le dessus */for(let y=y0+3,i=0;y<y0+h;y+=14+r()*12)ligne(c,[[xa,y],[xa,y+7+r()*9]],T(.8-bas(y)*1.3),.8);
        const dx=d<0?4:-4;poly(c,[[x,y0+5],[xa,y0],[x+w,y0+5],[xa+dx*.6,y0+(j?7:8)]],T(.86-bas(y0)));poly(c,[[x,y0+5],[xa+dx*.6,y0+(j?7:8)],[lp(x,xa,.6),y0+4.4]],T(.74-bas(y0)));if(r()<.5)poly(c,[[xa-2,y0+4],[xa-.6,y0+1.6],[xa+1.8,y0+2.4],[xa+2,y0+4.6]],T(.4));x+=w*(.72+r()*.34)}}
    c.fillStyle=lg(c,0,b[1]+b[3]*.55,0,b[1]+b[3],[[0,'rgba(22,11,38,0)'],[1,'rgba(22,11,38,.75)']]);c.fillRect(...b);c.restore()}
  /* le Clocher, but du voyage : fût rond bâti comme les tours du combat, corbeaux, grande baie ouverte où la cloche se devine à contre-jour, large toit d'ardoises enneigé. Dessiné trois fois plus grand que sa place, pied à (0, 0), lune à gauche */
  function clocher(c){const q=rnd(932),O=BRP.O('#22163a','#5f4668','#d8a8a6'),TO=['#1a1230','#4a3a5e','#c39fb0'],NE=['#8d7ba6','#cfb9cf','#fbeef0'],P2=1.5708,jour=t=>cl(.14+.66*Math.pow(cl(.5+.52*Math.cos(t+1.0)),2)),B2=-262,HT=-346;
    const fut=(ya,yb,hw,h,cr)=>{const n=Math.ceil((yb-ya)/h),P=(t,y)=>[hw(y)*Math.sin(t),y+cr*Math.cos(t)],L=[];for(let i=0;i<=12;i++)L.push(P(-P2+Math.PI*i/12,yb));for(let i=12;i>=0;i--)L.push(P(-P2+Math.PI*i/12,ya));poly(c,L,BRP.ton(O.pal,.06));
      for(let i=0;i<n;i++){const a=ya+i*h,b=Math.min(yb,a+h);let t=-1.75-(i%2)*.24-q()*.1;while(t<P2){const d=.4+.24*q(),t0=t+.016,t1=t+d-.016;t+=d;if(t1<-P2||t0>P2)continue;const A=Math.max(-P2,t0),D=Math.min(P2,t1);if(D-A<.06)continue;LB.pierre(c,(u,v)=>P(lp(A,D,u),b-.7-(b-a-1.4)*v),Math.max(5,hw(a)*(Math.sin(D)-Math.sin(A))),b-a,cl(jour((A+D)/2)+(q()-.5)*.13),q,-1,O)}}};
    /* la lumière de la baie dans l'air du soir */{const g=c.createRadialGradient(0,-300,10,0,-300,150);g.addColorStop(0,'rgba(255,190,110,.34)');g.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=g;c.fillRect(-150,-450,300,300)}
    fut(-240,0,y=>50+6*(y+240)/240,17,6);
    /* l'ombre du couronnement, deux meurtrières */for(let i=0;i<5;i++)poly(c,[[-51,-242],[51,-242],[51,-226+i*6],[0,-214+i*6],[-51,-230+i*4]],'rgba(12,5,24,.12)');for(const [x,y] of [[-14,-168],[16,-92]]){rect(c,x-5,y-2,10,27,BRP.ton(O.pal,.62));rect(c,x-2.4,y,4.8,23,'#120a1e');rect(c,x-4.4,y,1.2,23,'rgba(255,220,196,.4)')}
    /* corbeaux, corniche */for(let i=0;i<9;i++){const t=-1.36+2.72*i/8,x=60*Math.sin(t),y=-244+5*Math.cos(t),l=2+4*Math.cos(t),k=jour(t);poly(c,[[x-l,y-8],[x+l,y-8],[x+l*.9,y+3],[x,y+12],[x-l*.8,y+6]],BRP.ton(O.pal,k*.8));poly(c,[[x-l,y-8],[x-l*.3,y-8],[x-l*.3,y+8],[x-l*.8,y+6]],BRP.ton(O.pal,cl(k+.2)))}
    fut(B2+2,-249,()=>64,11,6);poly(c,Array.from({length:25},(_,i)=>{const t=i/24*TAU;return[64*Math.cos(t),B2+2+6*Math.sin(t)]}),BRP.ton(O.pal,.86));
    /* la chambre de la cloche */fut(HT,B2+2,()=>49,14,5);
    const baie=(x,w,y0,y1)=>{const p=new Path2D();p.moveTo(x-w,y1);p.lineTo(x-w,y0+w*.95);p.quadraticCurveTo(x-w*.9,y0+w*.12,x,y0);p.quadraticCurveTo(x+w*.9,y0+w*.12,x+w,y0+w*.95);p.lineTo(x+w,y1);p.closePath();return p},feu=[[0,'#ffd98c'],[.55,'#ffb458'],[1,'#d9793a']];
    /* les baies des côtés, vues de biais */for(const s of [-1,1]){const p=baie(s*40,4.6,-326,B2);c.fillStyle='#1d1026';c.fill(baie(s*40,6.6,-330,B2));c.fillStyle=lg(c,0,-326,0,B2,feu);c.fill(p)}
    /* la grande : encadrement de claveaux, tableau éclairé, lumière au fond, cloche à contre-jour */c.fillStyle='#1a0e22';c.fill(baie(0,29,-342,B2+5));const Q=u=>{const t=Math.PI*(1-u);return[Math.cos(t),Math.sin(t)]};for(let i=0;i<9;i++){const a=(i+.05)/9,b=(i+.95)/9;LB.pierre(c,(u,v)=>{const [x,y]=Q(lp(a,b,u)),R=lp(21.5,29.5,v);return[x*R,-311-y*R*1.06]},9,8,.66-.3*(a+b)/2+(q()-.5)*.08,q,-1,O)}
    for(const s of [-1,1])for(let i=0;i<4;i++)LB.pierre(c,(u,v)=>[s<0?lp(-29.5-(i%2)*3,-21.5,u):lp(21.5,29.5+(i%2)*3,u),B2+4-12.6*i-12*v],9,12,s<0?.68:.38,q,-1,O);
    const G=baie(0,21,-333,B2+4);c.save();c.clip(G);c.fillStyle=lg(c,0,-333,0,B2+4,feu);c.fillRect(-24,-336,48,82);{const g=c.createRadialGradient(0,-288,2,0,-288,34);g.addColorStop(0,'rgba(255,246,208,.95)');g.addColorStop(1,'rgba(255,226,150,0)');c.fillStyle=g;c.fillRect(-30,-336,60,80)}
      poly(c,[[21,-340],[21,B2+5],[15,B2+1],[15,-314],[10,-326],[0,-331],[0,-340]],'#a8562f');for(let y=-320;y<B2;y+=12)ligne(c,[[15,y],[21,y+1]],'rgba(60,22,26,.6)',1);
      /* joug, cloche, battant */rect(c,-20,-323,36,5,'#4a2430');rect(c,-3.4,-319,6.4,5,'#4a2430');c.fillStyle='#54283a';c.beginPath();c.moveTo(-5,-314);c.quadraticCurveTo(0,-318,5,-314);c.quadraticCurveTo(8,-306,8.6,-296);c.quadraticCurveTo(9.4,-287,14.4,-281);c.lineTo(-14.4,-281);c.quadraticCurveTo(-9.4,-287,-8.6,-296);c.quadraticCurveTo(-8,-306,-5,-314);c.fill();c.fillStyle='#3a1a2c';c.beginPath();c.ellipse(0,-281,14.4,2.6,0,0,TAU);c.fill();c.beginPath();c.arc(0,-276.4,3.2,0,TAU);c.fill();
      ligne(c,[[-5.4,-312],[-8.2,-298],[-11.4,-285]],'rgba(255,206,130,.85)',1.4);ligne(c,[[-9.6,-290],[8.8,-290]],'rgba(255,190,110,.3)',.9);
      /* garde-corps */rect(c,-22,-268,44,2.4,'#3d1e2c');for(let x=-18;x<20;x+=6)rect(c,x,-268,1.8,14,'#3d1e2c');c.restore();
    /* l'ombre du toit sur les pierres */c.fillStyle=lg(c,0,HT,0,HT+16,[[0,'rgba(12,5,24,.6)'],[1,'rgba(12,5,24,0)']]);c.fillRect(-49,HT,98,17);
    /* le toit : rangs d'ardoises, la neige tenue sur le haut, en langues */const YB=HT+3,YH=-462,pr=v=>[v>.86?lp(60,74,(v-.86)/.14):60*Math.pow(v/.86,1.12),lp(YH,YB,v)],NR=17;c.fillStyle='#140b22';c.beginPath();c.ellipse(0,YB,74,8,0,0,TAU);c.fill();
    for(let j=NR-1;j>=0;j--){const A=pr((j+1.1)/(NR+.1)),D=pr(j/(NR+.1)),m=Math.max(3,Math.round(A[0]/3.1)),cu=A[0]*.1;for(let i=-1;i<m;i++){const o=j%2?.5:0,t0=Math.max(-P2,-P2+Math.PI*(i+o)/m),t1=Math.min(P2,-P2+Math.PI*(i+o+1)/m);if(t1<=t0)continue;const M=(t0+t1)/2,F=(t,b,z)=>[b[0]*Math.sin(t),b[1]+z*Math.cos(t)],a=F(t0,A,cu),b=F(t1,A,cu),d=F(t1,D,cu*.8),e=F(t0,D,cu*.8),mi=[(a[0]+b[0])/2,(a[1]+b[1])/2+1.6],nv=j/NR<.4+.16*Math.sin(M*5+1)+.1*Math.sin(M*11)+(q()-.5)*.05,k=cl(jour(M)*1.1+(q()-.5)*(nv?.08:.16));
        const co=BRP.ton(nv?NE:TO,k);poly(c,[a,mi,b,d,e],co);if(nv){c.strokeStyle=co;c.lineWidth=.9;c.stroke()}else{ligne(c,[a,mi,b],'rgba(12,5,24,.45)',1);if(M<0)ligne(c,[[a[0],a[1]-1.4],[mi[0],mi[1]-1.4]],'rgba(255,220,196,'+.4*k+')',.8)}}}
    {const L=[];for(let i=0;i<=8;i++){const t=-P2+1.9*i/8;L.push([74*Math.sin(t),YB+7.4*Math.cos(t)])}ligne(c,L,'rgba(255,226,206,.75)',1.6)}
    rect(c,-1.4,-486,2.8,26,'#2a1a38');rect(c,-1.4,-486,1,26,'#c9a6b8');c.fillStyle='#4a3458';c.beginPath();c.arc(0,-466,4,0,TAU);c.fill();c.fillStyle='#e6c0c0';c.beginPath();c.arc(-1.4,-467.4,1.4,0,TAU);c.fill()}
  /* ---- le village et sa route : maisons et lampadaire communs (LB.vol), dans les tons de la vallée ---- */
  const RV={pierre:['#160c24','#2f2042','#4c3558','#755470','#a47c8a','#d6aca4','#f6dcc8'],corne:['#1a0d1e','#38202e','#5c3a40','#8a5c54','#b98672','#e6bc9a'],etole:['#1a1030','#35244e','#5a4066','#866078','#bb8c94','#f0cab8'],ombre:['#0c0618','#1a0f28'],fer:['#120b1c','#2c2236','#544660','#8d7c92','#d8c8d0'],laiton:['#24140e','#5e3a1e','#9c6a2e','#d8a552','#ffe7ae'],lum:['#7a3416','#c8652a','#f5a848','#ffd98e','#fff4d2'],rouille:['#2a1210','#5a2a1c','#94502c','#c88450']},
    TV=(r,v,a)=>LB.vol.css(LB.vol.ramp(RV[r],v),a==null?1:a);
  /* une maison : x son bord gauche, y son pied, l sa largeur, g côté du long mur ; dessinée trois fois plus grand puis réduite. Rend ses fenêtres et sa cheminée pour la vie du village */
  function logis(c,x,y,l,sd,g){const r=rnd(sd),k=1/3,s=l/49,w=l/k/1.06,x0=x/k,F=[];c.save();c.scale(k,k);const f=LB.vol.maison6(c,x0,y/k,w,w*(.43+.06*r()),sd,.5,{d:g,R:RV,avant:1}),e=w/60;
    for(let i=0;i<2;i++){const a=(i?3.6:4.6)*e,h=(i?6:7)*e,[X,Y]=f[i],bi=i?-g*.2:0,q=(m,n)=>[X+m*a,Y+n*h+m*a*bi];/* encadrement de bois, tableau, carreaux, croisée, appui */
      poly(c,[q(-.72,-.66),q(.72,-.66),q(.72,.62),q(-.72,.62)],TV('corne',.12));poly(c,[q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,.5)],TV('lum',.45));poly(c,[q(-.5,-.1),q(.5,-.1),q(.5,.5),q(-.5,.5)],TV('lum',.72));ligne(c,[q(0,-.5),q(0,.5)],TV('corne',.16),1);ligne(c,[q(-.5,0),q(.5,0)],TV('corne',.16),1);poly(c,[q(-.86,.6),q(.86,.6),q(.86,.8),q(-.86,.8)],TV('pierre',.78));ligne(c,[q(-.7,-.68),q(.7,-.68)],TV('corne',.7),.9);
      F.push([(X-a/2)*k,(Y-h/2)*k,a*k,h*k])}
    c.restore();return{w:F,ch:[f.ch[0]*k,f.ch[1]*k],s,sol:[f[0][0]*k,y+4*e*k,17*e*k,5*e*k]}}
  /* la vie du village : les fenêtres vacillent ; une cheminée sur deux fume, un filet continu qui s'élargit, penche et se défait */
  function vie(c,V,t){V.forEach((m,i)=>{const f=.5+.5*Math.sin(t*2.3+i*2.1)*Math.sin(t*1.1+i);c.globalAlpha=.4*f;for(const q of m.w)rect(c,...q,'#fff0c0');const a=m.nuit||0;if(a>0)for(const q of m.w){c.globalAlpha=a*.9;rect(c,...q,'#2b1a3a')}
      if(a<1){/* sa lueur au sol s'éteint avec elle */const [X,Y,U,V_]=m.sol,g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(255,190,110,.4)');g.addColorStop(1,'rgba(255,180,100,0)');c.save();c.globalAlpha=1-a;c.translate(X,Y);c.scale(U,V_);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}c.globalAlpha=1;if(i%2)return;
      const n=9,P=u=>[m.ch[0]+(u*u*19+Math.sin(t*.9+i-u*5)*2.6*u)*m.s,m.ch[1]-u*27*m.s,(1+5*Math.pow(u,.8))*m.s*(.86+.14*Math.sin(u*17-t*2+i))];
      for(const [col,d,q,al] of [['#5d3f62',0,1,.5],['#9a7288',-.32,.6,.42]])for(let j=0;j<n;j++){const a=P(j/n),b=P((j+1)/n);c.fillStyle=col;c.globalAlpha=al*Math.pow(1-j/n,1.2);poly(c,[[a[0]+(d-q)*a[2],a[1]],[b[0]+(d-q)*b[2],b[1]],[b[0]+(d+q)*b[2],b[1]],[a[0]+(d+q)*a[2],a[1]]],col)}c.globalAlpha=1})}
  /* le village : chaque maison a son terrain (bord gauche, pied, largeur, graine, côté du long mur) ; aucune n'en touche une autre, et plus elle est haute dans l'image, plus elle est petite */
  const VILLAGE=[[138,417,31,3,1],[205,398,28,5,-1],[222,467,44,8,1],[258,381,25,11,1],[301,365,22,14,-1],[-62,484,52,21,1],[20,457,45,23,1],[259,423,32,26,-1],[96,445,40,29,-1],[284,467,43,33,-1],[314,417,31,37,1]];
  const fanal=(()=>{let P=null;return(c,x,y,s,g)=>{if(!P)P=LB.vol.matieres6({T:TV,TAU,cl,lp,rn:LB.vol.rn,lg,poly,ligne,brise:ligne,piece:null,
      /* la cage de laiton, ses vitres et sa flamme */lanterne:(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(0,31);poly(c,[[-14,-6],[-7,-17],[7,-17],[14,-6]],TV('laiton',.42));poly(c,[[-14,-6],[-7,-17],[-2,-17],[-5,-6]],TV('laiton',.7));poly(c,[[-10,-6],[10,-6],[8.6,12],[-8.6,12]],TV('lum',.62));poly(c,[[-5,-4],[5,-4],[4,11],[-4,11]],TV('lum',.95));for(const m of [-9.4,0,9.4])ligne(c,[[m,-6],[m*.9,12]],TV('laiton',.14),1.7);poly(c,[[-11,11],[11,11],[7,17],[-7,17]],TV('laiton',.34));c.restore()}}).poteau6;
    c.save();c.translate(x,y);c.scale(s*g,s);P(c,.8);c.restore();
    const X=x+40*s*g,Y=y-134*s;for(const [R,a] of [[34*s*3,.2],[34*s*1.3,.34]]){const q=c.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,'rgba(255,200,120,'+a+')');q.addColorStop(1,'rgba(255,180,100,0)');c.fillStyle=q;c.fillRect(X-R,Y-R,2*R,2*R)}
    c.save();c.translate(X,y+2);c.scale(150*s,34*s);const q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(255,196,116,.5)');q.addColorStop(1,'rgba(255,184,104,0)');c.fillStyle=q;c.fillRect(-1,-1,2,2);c.restore()}})();
  /* la route de terre : N ses points (départ, puis paires contrôle et arrivée), l0 et l1 sa largeur au départ et à l'arrivée ; deux ornières, une bosse d'herbe au milieu, des pierres et des touffes qui mordent les bords */
  function route(c,N,l0,l1,sd){const r=rnd(sd),P=[],n=(N.length-1)/2;for(let i=0;i<n;i++){const a=N[i*2],b=N[i*2+1],d=N[i*2+2];for(let j=i?1:0;j<=10;j++){const u=j/10,v=1-u;P.push([v*v*a[0]+2*u*v*b[0]+u*u*d[0],v*v*a[1]+2*u*v*b[1]+u*u*d[1]])}}
    const m=P.length-1,G=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=lp(l0,l1,i/m);return[-(b[1]-a[1])/l*w*.75,(b[0]-a[0])/l*w*.5+Math.abs(b[1]-a[1])/l*w*.1,w]}),q=(i,k)=>[P[i][0]+G[i][0]*k,P[i][1]+G[i][1]*k],at=(u,k)=>{const i=Math.min(m-1,u*m|0),f=u*m-i,a=q(i,k),b=q(i+1,k);return[lp(a[0],b[0],f),lp(a[1],b[1],f),lp(G[i][2],G[i+1][2],f)]},
      bande=(a,b,col,j,u0,u1)=>{const L=[],M=[];for(let i=Math.round((u0||0)*m);i<=Math.round((u1==null?1:u1)*m);i++){L.push(q(i,a+(r()-.5)*j));M.unshift(q(i,b+(r()-.5)*j))}poly(c,L.concat(M),col)};
    bande(-1.2,1.4,'rgba(38,20,48,.3)',.12);bande(-1,1,'#7d5668',.16);bande(-.9,.66,'#906677',.12);bande(-.8,-.2,'#a27682',.1);bande(.1,.6,'#9c717f',.1);
    /* les ornières, creusées : un bord d'ombre, un bord clair */for(const k of [-.56,.42]){bande(k-.12,k+.08,'rgba(74,42,66,.42)',.05);bande(k+.08,k+.16,'rgba(232,186,168,.3)',.05)}
    for(let i=0;i<m*2;i++){const [x,y,w]=at(r(),-.9+1.8*r()),l=w*(.1+.22*r());poly(c,[[x-l,y],[x-l*.2,y-l*.35],[x+l,y-l*.1],[x+l*.3,y+l*.3]],r()<.5?'rgba(84,50,72,.34)':'rgba(214,166,156,.34)')}
    for(let i=0;i<m*3;i++){const g=r()<.5?1:-1,[x,y,w]=at(r(),g*(.95+.4*r())),l=w*(.09+.13*r());if(i%5<2){poly(c,[[x-l,y+l*.3],[x-l*.7,y-l*.6],[x+l*.2,y-l],[x+l,y-l*.1],[x+l*.8,y+l*.4]],'#3c274c');poly(c,[[x-l*.7,y-l*.6],[x+l*.2,y-l],[x+l*.5,y-l*.4],[x-l*.4,y-l*.15]],'#cfa49c')}
      else for(let j=0;j<4;j++){const a=(j-1.5)*.34+(r()-.5)*.2,h=w*(.16+.2*r());ligne(c,[[x+(j-1.5)*.5,y],[x+(j-1.5)*.5+Math.sin(a)*h,y-Math.cos(a)*h]],j%2?'rgba(190,136,142,.5)':'rgba(44,24,56,.6)',.45)}}}
  /* la neige accrochée au pied du Clocher : une congère à facettes, creusée contre le mur, qui coule entre les colonnes de la falaise ; (0, 0) pied du mur */
  function congere(c){const r=rnd(417),O=BRP.O('#8a76a4','#c8b0ca','#fbeef0'),T=k=>BRP.ton(O.pal,cl(k)),H=[[-44,3],[-37,-.5],[-29,-3.6],[-20,-5.6],[-11,-4.4],[-3,-2.6],[6,-3.4],[15,-5.8],[24,-4.2],[33,-2.4],[42,1],[50,5]],B=H.map(([x,y],i)=>[x*1.04,6.5+2.6*Math.sin(i*1.9)+(i%3===1?4+3*r():0)]);
    c.fillStyle='rgba(30,14,46,.4)';poly(c,[...H.map(([x,y])=>[x,y+2]),...B.map(([x,y])=>[x+1,y+2.6]).reverse()],'rgba(30,14,46,.4)');
    for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1],d=B[i+1],e=B[i],u=.3+.2*r(),g=[lp(a[0],e[0],u)+1,lp(a[1],e[1],u)],h=[lp(b[0],d[0],u)+1,lp(b[1],d[1],u)],j=.98-.032*i,F=(L,k)=>{poly(c,L,T(k));c.strokeStyle=T(k);c.lineWidth=.35;c.stroke()};F([a,b,h,g],j+(r()-.5)*.1);const M=[lp(g[0],d[0],.5),lp(g[1],d[1],.55)];F([g,h,M],j-.2);F([h,d,M],j-.42);F([d,e,M],j-.52);F([e,g,M],j-.3)}
    ligne(c,H.slice(0,8),'rgba(255,248,240,.9)',.6);
    /* des pierres qui percent, des grains */for(const [x,y,l] of [[-33,3,2.6],[27,2.4,3],[9,4,2]]){poly(c,[[x-l,y+l*.4],[x-l*.6,y-l*.6],[x+l*.3,y-l*.8],[x+l,y+l*.3]],'#3a2850');poly(c,[[x-l*.6,y-l*.6],[x+l*.3,y-l*.8],[x+l*.4,y-l*.3],[x-l*.4,y-l*.1]],'#a98aa4')}
    /* l'ombre du fût, serrée au contact */for(let i=0;i<4;i++){c.fillStyle='rgba(52,30,74,.14)';c.beginPath();c.ellipse(3+i*1.6,0,19+i*2,2+i*.7,0,0,TAU);c.fill()}}
  function vallee2(c){ /* flancs de la gorge, route, villages, Clocher */
    const G=new Path2D('M-190 462L-80 462Q60 448 150 420Q250 382 330 354L398 346L412 372Q404 410 440 446Q462 496 470 640H-190Z'),D=new Path2D('M746 345L784 341Q802 332 811 319Q818 306 811 298Q793 281 812 270Q830 258 850 251Q872 241 873 231Q875 214 906 209L966 208Q1010 214 1060 236L1150 250V640H676Q690 500 712 452Q754 412 740 374Z');
    const gorge=new Path2D('M380 366Q430 392 456 470L460 640H716L716 470Q716 396 780 366Z');c.save();c.clip(gorge);c.fillStyle=lg(c,0,366,0,560,[[0,'#7a4a68'],[.45,'#3c2048'],[1,'#160b26']]);c.fillRect(370,360,420,290);c.restore();
    colonnes(c,G,[330,340,150,300],31,-1,['#1d1030','#5a3d62','#b98d9b']);colonnes(c,D,[670,204,480,440],57,-1,['#1f1233','#65466b','#cda0a6']);
    /* dessus herbeux : ruban clair qui suit la crête */
    c.save();c.clip(G);c.strokeStyle='#6f4c6c';c.lineWidth=26;c.stroke(G);c.strokeStyle='#a87a86';c.lineWidth=2.4;c.stroke(G);c.restore();c.save();c.clip(D);c.strokeStyle='#79536f';c.lineWidth=22;c.stroke(D);c.strokeStyle='#b98a90';c.lineWidth=2.4;c.stroke(D);c.restore();
    /* pentes de prairie à gauche, où vivent les villages */
    const pente=CK.crete(c,[[-190,476],[-60,462],[60,448],[150,432],[240,408],[330,372],[396,356],[404,372],[380,420],[330,470]],['#7a5270','#563a5e','#3f2a50'],91,-1,640,'rgba(255,214,200,.45)');pre(c,G,[-190,350,470,500],150,61,.62);pre(c,pente,[-190,390,440,520],220,62,.8);
    /* quelques sapins sur la crête, derrière la route du Clocher */
    CK.foret(c,762,800,342,15,13,75,-1,'#2c1b42','rgba(206,152,152,.55)');
    c.lineCap='round';c.lineJoin='round';
    route(c,[[-190,500],[-60,508],[30,482],[86,460],[150,450],[214,442],[196,428],[180,412],[232,400],[262,392],[318,368],[352,352],[400,351]],15,5.6,41);route(c,[[750,351],[790,346],[812,332],[844,308],[824,294],[808,282],[846,264],[890,246],[884,234],[886,222],[920,214]],5.6,4,43);
    /* les lampadaires au bord de la route : flaque chaude au sol, plus petits en s'éloignant */
    [[340,357,.105,-1],[243,391,.115,1],[180,428,.13,1],[82,455,.145,1],[803,333,.105,1],[840,262,.095,1]].forEach(([x,y,k,g])=>fanal(c,x,y,k,g));
    /* le Clocher : tour de garde en pierre, la congère à son pied, baie allumée en couleur */
    c.save();c.translate(932,218);congere(c);c.restore();c.save();c.translate(932,219);c.scale(1/3,1/3);clocher(c);c.restore();
    pins(c,-190,60,452,40,16,71,-1);pins(c,960,1150,236,36,15,73,-1)}
  function iVal(c,p,t){CK.scene('i2');const u=ez((p-.46)/.5),z=lp(1,3.1,u),fx=lp(480,566,u),fy=lp(270,376,u);
    CK.plan(c,lp(1,1.5,u),fx,fy,.4,c=>{CK.put(c,'ciel',[XA,-70,XB,440],c=>{c.fillStyle=lg(c,0,-40,0,400,[[0,'#0d1336'],[.36,'#2b2958'],[.64,'#674370'],[.86,'#b06d72'],[1,'#dc9c84']]);c.fillRect(XA,-70,XB-XA,520);CK.brosse(c,-20,400,'rgba(110,120,214,.03)','rgba(255,170,150,.03)');CK.etoiles(c,170,9,260);colGlow(c,L2[0],L2[1],L2[2]*1.9,'224,150,140',.2);lune1(c,L2);nue(c,520,166,340,32,12,'198,142,146','88,58,108');nue(c,30,206,300,32,22,'214,160,154','104,68,112');nue(c,1010,96,240,26,31,'144,102,130','66,48,96')});CK.scint(c,t,22,8,150)});
    CK.plan(c,lp(1,2,u),fx,fy,.8,c=>CK.put(c,'loin',[XA,200,XB,490],c=>{const C={sh:'#745078',mo:'#8e6884',lit:'#c4919a',ns:'#7c6294',nm6:'#ba9eba',nl:'#f3dcda',rim:'rgba(255,232,222,.8)'};[[-120,268,320,3],[70,214,360,7],[10,276,220,9],[190,262,280,11],[330,292,240,13],[470,258,300,17],[560,222,400,27],[660,276,260,19],[790,250,300,5],[900,284,260,15],[1080,236,380,23]].forEach(([x,y,w,s])=>BRP.mont(c,x,y,w,440-y,s,L2,C,.3));CK.voile(c,268,372,'232,160,148',.78);
        CK.crete(c,CK.onde(67,XA,XB,336,15,80),['#a5748a','#6f4b72','#543860'],67,-1,492);CK.foret(c,XA,XB,x=>346+6*Math.sin(x*.03),17,10,81,-1,'#523660','rgba(220,166,162,.5)');CK.voile(c,340,470,'190,126,140',.7)}));
    c.save();cam(c,z,fx,fy);
    CK.put(c,'gorge',[XA,56,XB,640],c=>{vallee2(c);VI=VILLAGE.map(m=>logis(c,...m))});
    if(VI)vie(c,VI,t);
    CK.put(c,'pont',[384,300,760,496],c=>{fondArche(c);pontV(c)},lp(1,2.4,LB.dpr>1.6?.6:1));
    /* la braise remonte sous l'arche : le lac et le four respirent */
    const f=ez((p-.45)/.4);c.save();c.clip(new Path2D(AR+'Z'));c.fillStyle='rgba(14,5,26,'+.55*(1-f)+')';c.fillRect(440,360,260,140);for(let i=0;i<5;i++){const y=474+i*3,w=18+i*8+6*Math.sin(t*2+i);c.globalAlpha=(.3+.4*f)*(.6+.4*Math.sin(t*1.7+i*2));c.fillStyle='#ffe0a0';c.beginPath();c.ellipse(607+Math.sin(t+i)*3,y,w*.4,.8,0,0,TAU);c.fill()}c.globalAlpha=1;
      if(!reduce)for(let i=0;i<14;i++){const q=(t*(.12+(i%4)*.03)+i*.171)%1,x=490+(i*67)%170+Math.sin(q*9+i)*5,y=484-q*96,r=(1-q)*1.5*f;if(r>.2)poly(c,[[x,y-r*2],[x+r,y],[x,y+r],[x-r,y]],i%3?'#ff9a45':'#ffe8a4')}c.restore();
    c.restore();
    c.save();cam(c,z,fx,fy);CK.put(c,'pied',[440,452,712,640],c=>{const Q=[['#6d3f58','#e08e70','rgba(70,34,62,.5)',512,1],['#4b2d50','#a86a72','rgba(48,24,58,.5)',538,2],['#352246','#744a66','rgba(30,16,46,.5)',566,3]];c.save();c.clip(new Path2D('M452 480L470 474H680L692 480L712 640H440Z'));Q.forEach(([a,b,d,y,k])=>{const v=h=>[1,3,5].map(j=>parseInt(h.slice(j,j+2),16)).join(',');c.fillStyle=lg(c,0,y-4,0,y+14,[[0,'rgba('+v(a)+',0)'],[1,a]]);c.fillRect(430,y-4,300,208);for(let x=450,i=0;x<730;x+=90,i++)nue(c,x+(i%2)*14,y-22+(i%2)*6,170,24,k*20+i,v(b),v(a))});c.restore()});c.restore();
    /* premier plan : lisière qui sort du cadre quand on plonge vers l'arche */
    CK.plan(c,lp(1,5,u),fx,lp(270,330,u),1,c=>CK.put(c,'pre',[XA,396,XB,660],c=>{pre(c,CK.crete(c,[[XA,520],[-60,508],[90,516],[230,532],[360,544],[520,548],[700,544],[840,526],[960,512],[1080,502],[XB,508]],['#5a3b60','#2b1b42','#190f2e'],83,-1,660),[XA,500,XB,560],260,55,1.1);pins(c,XA,130,514,74,25,17,-1);pins(c,870,XB,512,84,28,29,-1)}));
    vign(c,.5)}
  /* ------------------------------------------------ 3 à 5 : le pont de la phase I, sa lune, ses lumières au sol ------------------------------------------------ */
  const sur=(c,fn)=>{const o=ctx;ctx=c;try{fn()}finally{ctx=o}};
  const FAR=c=>c.drawImage(pFar(),0,0,W,H),BRI=c=>c.drawImage(pBridge(),0,0,W,H);   /* calques élargis : LB.ailes pose les ailes */
  /* o.trou : ouverture du trou de sa chute (TRACES) ; les lumières du sol passent dessus, le creux reste dans l'ombre */
  function pont(c,t,o){sur(c,()=>{FAR(c);BRD.sky(reduce?0:t,c);BRD.mist((t*.012)%1);if(o.sous)o.sous();BRI(c);if(o.trou)TRACES.pose(c,'intro',o.trou);if(o.sol)o.sol();BRD.lum(t,c,o.ix==null?null:o.ix,o.feu||0,o.lan==null?1:o.lan,o.x==null?PX:o.x);if(o.trou>=1){c.save();c.globalAlpha=.62;TRACES.pose(c,'intro');c.restore()}BRD.front(t,c)})}
const CX=BX-26,CS_=1.14;
/* temps du plan 4, en secondes : rupture, grondement, première et seconde griffe, hissage, bond, impact, cri */
const A4={casse:1.5,pont:2.3,g1:3.5,g2:4.15,hisse:4.7,bond:5.9,impact:6.65,cri:7.7};
const A5={sort:3.4,titre:4.4};
  /* ------------------------------------------------ 4 : la chaîne cède, il monte ------------------------------------------------ */
  /* maillon de fonte : le maillon de la chaîne commune, vu de près ; rouille peinte en taches, liseré de braise ; de face ou de chant ; cass : rompu */
  function maillon(chant,cass){return LB.cacheLayer(200,140,c=>{c.translate(100,70);const K=LB.chaine.de('#4d3458','#c9b6e0'),w=chant?38:27,p=chant?K.champ(72,-.84,.84):new Path2D(cass?'M12 -36H-32A36 36 0 0 0 -32 36H10M34 -35A36 36 0 0 1 42 33':'M-32 -36H32A36 36 0 0 1 32 36H-32A36 36 0 0 1 -32 -36Z');
      K.ferP(c,p,w,.44,0,1,1);c.save();c.globalCompositeOperation='source-atop';const r=LB.da.rn(chant?5:cass?9:3);
      for(let i=0;i<11;i++){const x=-84+r()*168,y=(chant?-20+r()*40:-52+r()*104),R=4+r()*9;for(let k=0;k<3;k++){const X=x+(r()-.5)*R*1.6,Y=y+(r()-.5)*R,q=R*(.35+.5*r());c.fillStyle=['rgba(120,52,38,.42)','rgba(158,84,50,.34)','rgba(52,20,24,.4)'][k];c.beginPath();for(let a=0;a<9;a++){const g=a/9*6.283,m=q*(.55+.8*r());a?c.lineTo(X+Math.cos(g)*m*1.5,Y+Math.sin(g)*m*.8):c.moveTo(X+m*1.5,Y)}c.fill()}}
      /* la braise d'en bas prend le ventre du fer */const g=c.createLinearGradient(0,-6,0,56);g.addColorStop(0,'rgba(255,110,60,0)');g.addColorStop(1,'rgba(255,128,70,.28)');c.fillStyle=g;c.fillRect(-100,-70,200,140);c.restore();
      c.save();c.lineCap='round';c.translate(0,w*.34);c.strokeStyle='rgba(240,104,54,.85)';c.lineWidth=w*.2;c.stroke(p);c.translate(0,w*.04);c.strokeStyle='#ffb06c';c.lineWidth=w*.07;c.stroke(p);c.restore();
      if(cass)[[12,-36,1],[10,36,1],[34,-35,-1],[42,33,-1]].forEach(([x,y,s])=>{poly(c,[[x-3*s,y-13],[x+6*s,y-9],[x+1*s,y-2],[x+8*s,y+4],[x-1*s,y+13]],'#ffd89a');poly(c,[[x-4*s,y-12],[x+2*s,y-8],[x-2*s,y-1],[x+3*s,y+5],[x-4*s,y+12]],'#f0702e')})},{k:LB.dpr*1.05})}
  const K4=()=>{const s=CK.S();if(!s.m0){s.m0=maillon(0,0);s.m1=maillon(1,0);s.m2=maillon(0,1)}return s};
  const tireM=(c,e,x,y,a,k)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.drawImage(e,-100,-70,200,140);c.restore()};
  const DUST=()=>{CK.bouffee('d1','#94697c','#cb9c9c','rgba(84,52,80,.5)',0,-1,5);CK.bouffee('d2','#7a5470','#a97c88','rgba(62,38,70,.5)',0,-1,9);CK.bouffee('fu','#6a3448','#96505a','rgba(60,26,50,.6)','rgba(232,104,56,.8)',1,13)};
  function gouffre(c){c.save();c.translate(480-600*1.7,300-300*1.7);c.scale(1.7,1.7);FDN.fond(c);c.restore();}
  /* ------------------------------------------------ les cinq plans animés (planche docs/planches/c1-intro.html, décision docs/decisions/2026-12-23-c1-intro-outro.md) ------------------------------------------------
     Mêmes textes, durées et instants forts qu'avant : la bande-son est un seul fichier. Corps : COLOSSE.vif et piste (27-fins-kit.js). Repère du Colosse : pieds au repos, dalles à 0. */
  /* calques de l'ombre du Colosse, créés à la demande */
  let OL=null,OS=null,OR=null;
const PLANS=(()=>{const PI=Math.PI,sin=Math.sin,cos=Math.cos,X=LB.fx,choc=(t,a,d)=>t>=a&&t<a+d?1-(t-a)/d:0;
 const secoue=(c,t,s)=>{if(!reduce&&s>0)c.translate(sin(t*83)*s*.6,cos(t*71)*s)};
 /* grains de poussière et gravats qui sautent quand le sol tremble ; L : [instant, force] */
 function sautille(c,L,t,x0,x1,y,n,sd){const r=rnd(sd);for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),dy=r()*26,q=1.3+r()*2.4,o=.5+r(),a0=r()*3,k=r()>.5;let h=0,a=a0;for(const [t0,f] of L){const u=t-t0-.05*r();if(u<0||u>.6)continue;const v=(66*u*o-300*u*u)*f;if(v>h)h=v;a+=u*9*o}
   c.save();c.translate(x,y+dy-h);c.rotate(a);poly(c,[[-q,q*.6],[-q*.6,-q*.7],[q*.5,-q*.8],[q,q*.5]],k?'#3a2440':'#6a4660');c.restore()}}
 /* ---- 1 : la montagne tressaille, son flanc s'ouvre, elle crache ---- */
 const M1={fend:1.5,gerbe:2.5,vol:1.7};
 const FL1=[[536,246],[548,278],[540,304],[566,334],[574,366],[600,396],[612,440]],BR1=[[566,334],[590,344],[604,364],[634,384]];
 function mont(c,p,t,lt){const z=1.02+.14*ez(p),fy=300-28*p,s=choc(lt,M1.fend,.7)*7+choc(lt,M1.gerbe,.6)*4;c.save();secoue(c,t,s);iMont(c,p,t);
  CK.plan(c,z,480,fy,1,c=>{const o=ez((lt-M1.fend)/1.6),r=rnd(12);
   /* la fente court vers le bas, la lave y suit ; les blocs qu'elle détache roulent */
   if(o>0){c.save();c.lineCap='round';c.lineJoin='round';for(const [Q,l] of [[FL1,205],[BR1,62]]){const q=Q===FL1?o:ez((lt-M1.fend-.8)/1);if(q<=0)continue;const P=lisse(Q);c.setLineDash([l*q,900]);for(const [w,col] of [[13,'#1c0f28'],[8,'#b8371c'],[5,'#f0692a'],[2,'#ffd27a']]){c.lineWidth=w*(Q===FL1?1:.6)*(.55+.45*q);c.strokeStyle=col;c.stroke(P)}}c.restore();
    if(!reduce){for(let i=0;i<26;i++){const t0=M1.fend+r()*1.5,k=r(),q=r(),u=(lt-t0)/(1.3+k);if(u<=0||u>=1)continue;const j=Math.min(5,q*6|0),x=FL1[j][0]+(q-.3)*30+u*(46+70*k)*(i%4?1:-.8),y=FL1[j][1]+u*u*150+u*30-Math.abs(sin(u*11+i))*12*(1-u),g=2+k*5;if(y>452)continue;c.save();c.translate(x,y);c.rotate(u*12*(i%2?1:-1));poly(c,[[-g,g*.5],[-g*.5,-g*.8],[g*.7,-g*.6],[g,g*.5]],'#2a1838');poly(c,[[-g*.5,-g*.8],[g*.7,-g*.6],[g*.2,0]],i%3?'#a87484':'#ff9a45');c.restore()}
     for(let i=0;i<12;i++){const u=(lt-M1.fend-.1-i*.12)/1.5;if(u<=0||u>=1)continue;const j=1+i%6,g=7+30*Math.sqrt(u);c.fillStyle=i%2?'rgba(150,104,124,'+.5*(1-u)+')':'rgba(96,64,96,'+.55*(1-u)+')';c.beginPath();c.ellipse(FL1[j][0]+26*u*(i%2?1:-.7),FL1[j][1]+10-24*u,g*1.3,g*.8,0,0,TAU);c.fill()}}}
   /* la gerbe : la lave part du cratère en arcs, retombe sur les flancs et y coule encore */
   const g=lt-M1.gerbe;if(g>0&&!reduce){const f=ez(g/.35)*(1-.45*ez((g-1.6)/1.5));colGlow(c,446,150,150*f,'255,132,60',.34*f);
    for(let i=0;i<7;i++){const d=(i-3)/3,h=(118-88*Math.abs(d))*f*(.8+.2*sin(t*(8+i)+i*2)),x=446+d*22,tx=x+d*h*.7+sin(t*6+i)*3;for(const [w,col,k] of [[8.5,'#c23f1e',1],[5.6,'#ff8a34',.84],[2.6,'#ffe3a0',.62]]){const y1=168-h*k,xk=lp(x,tx,k);c.fillStyle=col;c.beginPath();c.moveTo(x-w,170);c.quadraticCurveTo(x-w*.5+(xk-x)*.3,lp(170,y1,.55),xk,y1);c.quadraticCurveTo(x+w*.7+(xk-x)*.5,lp(170,y1,.5),x+w,170);c.fill()}}
    const q=rnd(41);for(let i=0;i<96;i++){const t0=q()*3.1,a=-PI/2+(q()-.5)*1.15,v=(150+150*q())*(t0<.5?1.12:.9),e=q(),u=g-t0;if(u<=0||u>1.9)continue;const x=446+(q()-.5)*30+cos(a)*v*u,y=160+sin(a)*v*u+120*u*u,vx=cos(a)*v,vy=sin(a)*v+240*u,n=Math.hypot(vx,vy),l=(5+9*e)*(1-u*.35),w=(1.5+2.6*e)*(1-u*.35),sol=170+Math.abs(x-446)*1.05;if(y>sol&&u>.5){const k=u-.5;if(k<1.2)rect(c,x,sol,2.4,2+k*12,'rgba(255,130,60,'+Math.max(0,.8-k*.7)+')');continue}
     const dx=vx/n,dy=vy/n;poly(c,[[x+dx*w,y+dy*w],[x-dy*w,y+dx*w],[x-dx*l,y-dy*l],[x+dy*w,y-dx*w]],u<.35?'#ffe9b0':e>.5?'#ff9a45':'#e2572a')}}});
  /* les corbeaux de la forêt fuient et passent devant la lune */
  if(!reduce)CK.plan(c,z,480,fy,1.35,c=>{const r=rnd(8);for(let i=0;i<17;i++){const u=(lt-M1.vol-r()*.9)/(3.6+r()),a=r(),b=r();if(u<=0||u>=1)continue;const x=lp(300+a*120,980+b*140,u*(.55+.45*u)),y=lp(486,40+b*150,ez(u*.9+.05))+sin(u*9+i)*9,k=(4+3.4*u)*(.8+.5*a),w=sin(t*(11+a*4)+i*2);c.fillStyle='#140b24';c.beginPath();c.moveTo(x-k*2.2,y-w*k*1.1);c.quadraticCurveTo(x-k*.9,y-k*.55-w*k*.4,x,y);c.quadraticCurveTo(x+k*.9,y-k*.55-w*k*.4,x+k*2.2,y-w*k*1.1);c.quadraticCurveTo(x+k*.8,y+k*.1-w*k*.2,x+k*.2,y+k*.55);c.quadraticCurveTo(x-k*.8,y+k*.1-w*k*.2,x-k*2.2,y-w*k*1.1);c.fill()}});
  c.restore()}
 /* ---- 2 : les fenêtres s'éteignent une à une, sa lanterne traverse le pont ; sous l'arche, la forge s'emballe ---- */
 function vallee(c,p,t,lt){const u=ez((p-.46)/.5),z=lp(1,3.1,u),fx=lp(480,566,u),fy=lp(270,376,u),s=choc(lt,6.15,.7)*4;c.save();secoue(c,t,s);if(VI){const O=[7,2,9,0,5,8,3,10,1,6,4];VI.forEach((m,i)=>m.nuit=i===4?0:cl(ez((lt-.5-O.indexOf(i)*.27)/.3)))}iVal(c,p,t);
  c.save();cam(c,z,fx,fy);
  /* il traverse, tout petit, à contre-jour : une ombre derrière le parapet, et la flamme de sa lanterne */
  ombreMarche(c,lp(742,566,cl(lt/6.2)),DV2,t);
  /* les créneaux repassent devant lui */
  c.save();c.beginPath();c.rect(388,334,368,24);c.clip();CK.put(c,'pont',[384,300,760,496],()=>{},lp(1,2.4,LB.dpr>1.6?.6:1));c.restore();
  /* la voûte tremble, la poussière en tombe ; au fond, la forge s'emballe */
  c.save();c.clip(new Path2D(AR+'Z'));{const q=lt-6.1;colGlow(c,566,486,150,'255,120,56',.5*ez((lt-5.9)/.5)*(.85+.15*sin(t*13)));if(q>0&&!reduce){const r=rnd(5);for(let i=0;i<34;i++){const a=PI*(1.05+.9*r()),d=q-r()*.3,k=r();if(d<=0)continue;const x=568+cos(a)*112,y=482+sin(a)*110+190*d*d;c.fillStyle=i%3?'rgba(196,150,150,'+.8*(1-d)+')':'#3a2440';c.beginPath();c.ellipse(x,y,.6+1.3*k,1+1.8*k,0,0,TAU);c.fill()}}}c.restore();
  c.restore();c.restore()}
 const DV2=350.5;let OM=null;
 /* le Veilleur en ombre : dessiné à part, teinté, un filet de lumière du couchant sur le bord ; seule sa flamme garde sa couleur */
 function ombreMarche(c,x,y,t){const T=c.getTransform(),k=.215,q=Math.min(4,T.a*k*1.5),w=Math.ceil(190*q),h=Math.ceil(190*q);if(!OM)OM=[mk(1,1),mk(1,1)];for(const e of OM)if(e.width!==w||e.height!==h){e.width=w;e.height=h}
  const [A,B]=OM.map(e=>e.getContext('2d'));A.setTransform(1,0,0,1,0,0);A.clearRect(0,0,w,h);A.setTransform(-q,0,0,q,95*q,172*q);const r=LB.drawWatcher(A,0,0,'walk',t,{id:75,vit:150,glow:0,lit:0});
  const teint=(g,src,col)=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';if(src){g.clearRect(0,0,w,h);g.drawImage(src,0,0)}g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'};
  teint(B,OM[0],'#f0a88c');teint(A,null,'#1b1030');const X=x-95*k,Y=y-172*k,W_=190*k;c.globalAlpha=.6;c.drawImage(OM[1],X-.2,Y-.16,W_,W_);c.globalAlpha=1;c.drawImage(OM[0],X,Y,W_,W_);
  const lx=x-r.lx*k,ly=y+r.ly*k;colGlow(c,lx,ly,24,'255,190,100',.6);colGlow(c,lx,ly,7,'255,226,150',.8);c.fillStyle='#fff0c0';c.beginPath();c.ellipse(lx,ly,1.25,1.9,0,0,TAU);c.fill()}
 /* ---- 3 : le Veilleur. Sa flamme baisse, il la ramène contre lui, elle reprend ; le vent se lève, il fait sa ronde ; puis le pont tremble ---- */
 const M3={ramene:.5,reprend:1.35,leve:2.2,vent:2.75,marche:3.2,arrive:5.35,sol:5.75,sol2:6.35},X3=PX-66,
  G3=piste([[0,{hx:28,hy:-92,sa:-1.46,le:.02,te:0,gl:.5,ca:.2,cu:0,ve:1}],[M3.ramene,{hx:28,hy:-92,sa:-1.46,le:.02,te:0,gl:.28}],[M3.ramene+.55,{hx:35,hy:-80,sa:-1.44,le:.1,te:.2,gl:.18}],[M3.reprend,{hx:35,hy:-78,sa:-1.45,le:.12,te:.24,gl:.22}],[M3.reprend+.35,{gl:.9},'o'],[M3.reprend+.5,{hx:34,hy:-83,sa:-1.44,le:.08,te:.12}],[M3.leve,{hx:33,hy:-108,sa:-1.3,le:-.03,te:-.12,gl:1}],[M3.vent,{hx:33,hy:-107,sa:-1.32,le:-.03,te:-.1,ca:.2,ve:1}],[M3.vent+.3,{hx:28,hy:-94,sa:-1.52,le:.1,te:.08,ca:1.1,cu:.15,ve:4},'o'],[M3.marche,{hx:28,hy:-92,sa:-1.48,le:.04,te:0,ca:.7,cu:0,ve:2.6}],
   [M3.sol,{hx:28,hy:-92,sa:-1.48,le:0,te:0,gl:.85,ca:.2,ve:1.2}],[M3.sol+.14,{hx:27,hy:-86,sa:-1.58,le:.06,te:.06,gl:.5},'o'],[M3.sol2-.05,{hx:28,hy:-92,sa:-1.46,le:.02,te:-.04,gl:.8}],[M3.sol2+.25,{hx:36,hy:-108,sa:-1.14,le:.1,te:.02,gl:1}],[7,{hx:36,hy:-108,sa:-1.14,le:.11,te:.02,gl:1}]]);
 const pasVeil=lt=>lp(X3,PX,cl((lt-M3.marche)/(M3.arrive-M3.marche)));
 const veille=(c,x,lt,t,g,id)=>LB.drawWatcher(c,x,DECK,'idle',t,{id,glow:g.gl,lit:g.gl>.6,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,tete:g.te||0,cape:g.ca,capeUp:g.cu||0,vent:g.ve}});
 function ombreV(c,x){c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,DECK+2,32,5,0,0,TAU);c.fill()}
 /* téléphone paysage : la légende est posée sur l'image ; plan moins serré, le Veilleur en pied, ses bottes au-dessus d'elle */
 function veilleur(c,p,t,lt){CK.scene('i3');const tel=CK.legende(),u=ez((p-.2)/.68),z=lp(tel?1.96:3.9,1.12,u),x=pasVeil(lt),g=G3(lt),m=lt>M3.marche&&lt<M3.arrive,q=tel?[lp(Math.max(x+44,-LB.ailes.X+(480+LB.ailes.X)/z),430,u),DECK-lp(118,128,u)/z]:[lp(x+44,430,u),lp(DECK-124,DECK-150,u)],L=[[M3.sol,1],[M3.sol2,1.5]],s=choc(lt,M3.sol,.5)*4+choc(lt,M3.sol2,.6)*7;
  c.save();cam(c,z,q[0],q[1]);secoue(c,t,s);pont(c,t,{lan:.25+.75*g.gl,x});sautille(c,L,lt,30,900,DECK+6,34,9);ombreV(c,x);
  const r=m?LB.drawWatcher(c,x,DECK,'walk',t,{id:76,vit:66/(M3.arrive-M3.marche),glow:.85,lit:1}):veille(c,x,lt,t,g,76);
  /* la flamme reprend : des grains de lumière reviennent vers elle, puis tournent autour */
  if(!reduce){const e=ez((lt-M3.reprend+.35)/.4)*(1-ez((lt-M3.vent)/.6));if(e>0)for(let i=0;i<16;i++){const v=(t*.42+i*.137)%1,a=i*2.4+v*3.6,R=lt<M3.reprend+.2?46*(1-v):12+20*sin(i*5)+16*v,X_=r.lx+cos(a)*R,Y_=r.ly+sin(a)*R*.75-v*14,k=(.7+.9*((i*7)%5)/4)*sin(v*PI);c.fillStyle='rgba(255,'+(214+i)+',130,'+.85*e*sin(v*PI)+')';c.beginPath();c.arc(X_,Y_,k,0,TAU);c.fill()}
   /* le vent : filets de cendre au ras du pont */
   const w=(lt-M3.vent)/1.7;if(w>0&&w<1){const q=rnd(31);for(let i=0;i<40;i++){const v=w*1.5-q()*.5,h=q(),k=q();if(v<=0||v>=1)continue;const X_=-80+v*1150,Y_=DECK-8-h*210+sin(v*6+i)*10,l=(18+34*k);c.fillStyle='rgba('+(i%4?'226,176,170':'255,190,120')+','+.5*sin(v*PI)+')';c.beginPath();c.moveTo(X_-l,Y_);c.quadraticCurveTo(X_,Y_-1.5,X_+l*.3,Y_);c.quadraticCurveTo(X_,Y_+1.5,X_-l,Y_);c.fill()}}}
  embers(c,t,26,40,880,H,380,23);c.restore();vign(c,.5)}
 /* ---- l'ombre du Colosse, corps libre : une seule encre, liserée par le feu ; fin : finesse des calques (moins d'un quand la brume l'adoucit) ---- */
 function ombreVif(c,x,y,sc,p,t,{rev=0,yeux=1,veines=0,vague=null,teinteBord='#ff7a36',encre='#07030c',fin=1}={}){
  if(!OL){OL=mk(1,1);OS=mk(1,1);OR=mk(1,1)}const T=c.getTransform(),W_=Math.ceil(c.canvas.width*fin),H_=Math.ceil(c.canvas.height*fin),CW=c.canvas.width,CH=c.canvas.height;for(const e of [OL,OS,OR])if(e.width!==W_||e.height!==H_){e.width=W_;e.height=H_}
  const a=OL.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.clearRect(0,0,W_,H_);a.setTransform(T.a*fin,0,0,T.d*fin,T.e*fin,T.f*fin);a.translate(x,y);a.scale(sc,sc);const g=COLOSSE.vif(a,p);
  const teinte=(cv,col)=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W_,H_);g.drawImage(OL,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W_,H_);g.globalCompositeOperation='source-over'};
  const d=T.a;c.save();c.setTransform(1,0,0,1,0,0);if(rev<1){teinte(OS,encre);teinte(OR,teinteBord);const k=1-rev;c.globalAlpha=.75*k;c.drawImage(OR,-2.6*d,-2*d,CW,CH);c.drawImage(OR,2.6*d,-1.2*d,CW,CH);c.globalAlpha=1;c.drawImage(OS,0,0,CW,CH);if(veines>0){c.globalAlpha=veines*.28;c.drawImage(OL,0,0,CW,CH)}}
  if(rev>0){c.globalAlpha=rev;c.drawImage(OL,0,0,CW,CH)}c.restore();
  if(yeux>0&&rev<1){const O=COLOSSE.os(p);for(const q of [O.T(-66,-236),O.T(-39,-239)]){const X_=x+q[0]*sc,Y_=y+q[1]*sc;glow(c,X_,Y_,20,'255,170,60',.9*yeux*(1-rev));c.fillStyle='rgba(255,226,150,'+Math.min(1,yeux)*(1-rev)+')';c.beginPath();c.ellipse(X_,Y_,5,2.6*Math.min(1,yeux),.15+p.b+p.v+p.a+p.te,0,TAU);c.fill()}}
  if(vague){/* la lumière le découvre peu à peu : elle s'éteint sur deux cents pas, avec des avancées et des creux, jamais un bord net */const [lx,ly,R]=vague,g=OS.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W_,H_);g.setTransform(T.a*fin,0,0,T.d*fin,T.e*fin,T.f*fin);
   const tache=(X,Y,r0,r1,a)=>{const q=g.createRadialGradient(X,Y,Math.max(0,r0),X,Y,r1);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(.35,'rgba(0,0,0,'+a*.72+')');q.addColorStop(.7,'rgba(0,0,0,'+a*.22+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(X,Y,r1,0,TAU);g.fill()};
   tache(lx,ly,R-190,R+50,1);for(let i=0;i<9;i++){const a=-1.15+i*.27,d=R-90+34*sin(i*2.7+t*2);tache(lx+cos(a)*d,ly+sin(a)*d,0,95+30*sin(i*1.9),.6)}
   g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.drawImage(OL,0,0);g.globalCompositeOperation='source-over';c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(OS,0,0,CW,CH);c.restore()}return g}
 const BASE={hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1,F:[-56,-35.5,0],P:[66,-25,0],kf:[0,0,0],kn:[92,-33,0],H:[-138,-118],hg:1,ho:.4,hs:-1,N:[112,-104],ng:0,no:.4,ns:-1,bo:1,bt:[-112,-20],bs:30,q:[150,-56,104,18,196,-26],pl:0,pr:0,wL:.14,wR:.14,pL:0,pR:0,feu:1,foy:.8,ca:0,ra:0,rl:0,yeux:.15,clos:0,sou:1};
 const dresse=(p,t)=>{p.t=t;p.brise=0;p.dosM=1;return p};
 /* ---- 4 a : la chaîne, seule et énorme, tient quelque chose qui tire. Deux secousses, puis tout se tend, le maillon se fend en trois fois, un souffle, il casse.
    Le Colosse n'est qu'une ombre au fond, sans yeux : ses poings sont sous le cadre tant que la chaîne tient ---- */
 const S4=2.25,O4=[700,796],AX4=[352,-104],DIR4=PI/2-.07,KM=1.06;
 const T4={un:.22,lache:.52,deux:.72,fend:[1.0,1.2,1.34],souffle:1.4};
 const C4A=piste([[0,{...BASE,hy:4,b:-.03,v:-.05,a:-.08,te:.26,H:[-140,-92],hg:1,hs:-1,N:[150,-92],ng:1,ns:1,bo:0,wL:.42,wR:.42,pL:.8,pR:.8,feu:.35,foy:.3,yeux:0,q:[150,-40,130,6,210,-30]}],
  [T4.un-.06,{hy:0,b:-.02,te:.2}],[T4.un+.1,{hy:26,b:.05,v:.05,a:.07,te:-.12,ja:5,H:[-138,-84],feu:.6},'o'],[T4.lache,{hy:10,b:-.03,v:-.04,a:-.07,te:.2,ja:1,H:[-140,-92]}],
  [T4.deux,{hy:2,b:-.05,v:-.07,a:-.12,te:.26,feu:.6}],[1.05,{hy:32,b:.05,v:.06,a:.1,te:-.12,ja:8,H:[-136,-82],N:[146,-82],feu:.9,wL:.3,wR:.3}],[T4.souffle,{hy:46,b:.09,v:.1,a:.16,te:-.26,ja:18,H:[-134,-78],N:[142,-78],feu:1.3,foy:1,wL:.05,wR:.05,pL:.4,pR:.4}],[A4.casse,{hy:47}],
  /* la chaîne lâche : il part en arrière, se redresse de toute sa taille, se ramasse, puis un coup d'ailes l'emporte vers la brèche, tout en haut */
  [A4.casse+.13,{hx:18,hy:20,b:.1,v:.1,a:.16,te:-.3,ja:20,H:[-176,-150],hs:-1,N:[176,-150],wL:.1,wR:.1,F:[-66,-35.5,0],P:[84,-25,0]},'o'],[1.8,{hx:0,hy:-4,b:-.03,v:-.04,a:-.05,te:-.1,ja:16,H:[-190,-120],N:[190,-118],wL:-.62,wR:-.58,pL:.05,pR:.05,feu:1.5,foy:1.1}],[1.97,{hy:44,b:-.12,v:-.1,a:-.12,te:.24,ja:4,H:[-170,-120],N:[172,-118],wL:-.95,wR:-.9,ry:0}],[2.0,{ry:0}],[2.13,{hy:-6,b:-.02,v:-.02,a:0,te:.34,wL:.62,wR:.6,pL:.5,pR:.5,H:[-150,-70],N:[150,-64],F:[-50,-10,-.6],P:[62,-4,-.6],feu:1.6}],[2.55,{ry:-520,wL:.3,wR:.3},'i']]);
 /* maillons le long d'une courbe ; mou : flèche ; v : vibration */
 
 function forge(c){CK.put(c,'gouf',[XA,-40,XB,580],c=>{gouffre(c);c.fillStyle='rgba(28,10,42,.5)';c.fillRect(XA,-40,XB-XA,620);c.fillStyle=lg(c,0,140,0,580,[[0,'rgba(210,84,60,0)'],[1,'rgba(244,116,62,.6)']]);c.fillRect(XA,140,XB-XA,440);
   const ro=(p_,sd,g)=>{c.save();const q=tr(p_);c.clip(q);CK.falaise(c,q,[g?XA:700,-40,460,630],sd,g?1:-1,['#24163a','#3a1a30','#2a1a40','#1f1234','rgba(196,88,66,.5)','rgba(150,130,190,.4)','rgba(255,170,130,.06)']);c.restore();ligne(c,p_.slice(1,-2),'rgba(255,146,96,.75)',2.4)};
   ro([[XA,-40],[118,-40],[92,60],[122,150],[64,250],[96,340],[40,450],[76,580],[XA,580]],31,1);ro([[XB,-40],[852,-40],[884,70],[846,160],[902,260],[868,350],[926,460],[890,580],[XB,580]],37,0)})}
 /* fêlure à cheval sur une barre du maillon (repère du maillon) : k 0..1, trois branches */
 function felure(c,y,m,k){const L=[[[-2,-14],[5,-6],[-3,1],[6,8],[1,15]],[[-3,1],[-13,4],[-19,-2]],[[6,8],[15,6],[22,12]]];c.save();c.translate(20,y);c.scale(1,m);c.lineCap=c.lineJoin='round';
  for(const [w,col] of [[9,'#7a2418'],[5.6,'#ff7a2c'],[2.2,'#ffeeb4']]){c.strokeStyle=col;L.forEach((P,i)=>{const q=cl(k*3-i);if(q<=0)return;c.lineWidth=w*(i?.55:1)*(.5+.5*q);c.beginPath();const n=(P.length-1)*q;c.moveTo(...P[0]);for(let j=1;j<P.length;j++){const u=cl(n-j+1);if(u<=0)break;c.lineTo(lp(P[j-1][0],P[j][0],u),lp(P[j-1][1],P[j][1],u))}c.stroke()})}c.restore()}
 function gerbeF(c,x,y,u,n,R,sd,g){const r=rnd(sd),q=1-(1-u)*(1-u);for(let i=0;i<n;i++){const a=r()*TAU,d=(.15+.85*r())*R,dx=cos(a),dy=sin(a)*.8+u*g/R,X=x+cos(a)*d*q,Y=y+sin(a)*d*q*.8+u*u*g,k=(1.6+r()*3.2)*(1-u),l=(9+20*r())*(1-u),m=Math.hypot(dx,dy);poly(c,[[X+dx/m*k,Y+dy/m*k],[X-dy/m*k*.6,Y+dx/m*k*.6],[X-dx/m*l,Y-dy/m*l],[X+dy/m*k*.6,Y-dx/m*k*.6]],i%3?'#ff9a3c':'#ffe6a0')}}
 function chaines(c,t,lt){const s=K4(),br=lt>A4.casse,b=lt-A4.casse,f1=ez((lt-T4.un)/.09)*(1-ez((lt-T4.lache+.1)/.16)),f2=ez((lt-T4.deux)/.3)*(br?0:1),mont=cl((lt-T4.deux)/(T4.souffle-T4.deux)),f=Math.max(f1*.85,f2),souf=lt>T4.souffle&&!br,
   coups=choc(lt,T4.un+.05,.24)*6+T4.fend.reduce((a,q,i)=>a+choc(lt,q,.14)*(3+2*i),0),trem=br||souf?0:f2*mont,sec=reduce?0:coups+trem*2.6+choc(lt,A4.casse,.6)*19;
  const zo=br?lp(1.3,1.0,ez(b/.55)):1.02+.05*f1+.28*Math.pow(mont,1.7),vx=lp(480,430,br?1-ez(b/.55):mont),p=dresse(C4A(lt),t);p.bas=1e9;p.ry=p.ry||0;p.dos=DEF.ailes(C4A,lt,{x:34,y:-238,k:.8});
  c.save();secoue(c,t,sec);cam(c,zo,vx,270);forge(c);
  /* derrière lui, la lave respire ; elle monte avec l'effort */
  colGlow(c,O4[0]-60,500,430,'255,120,56',.25+.12*sin(t*1.9)+.25*mont);embers(c,t,34,140,680,560,520,27,.5+.5*mont);
  /* la rupture le jette au fond : il recule dans la brume et n'en sort plus */
  const rec=br?ez(b/.26):0,S=lp(S4,1.62,rec),kx=lp(O4[0],650,rec),ky=lp(O4[1],640,rec),yq=ky+p.ry*S;
  /* le bout de chaîne resté à son poing pend dans l'ombre, de la même encre que lui */
  if(lt>1.8){const x0=kx+(p.H[0]-6)*S,y0=yq+(p.H[1]-10)*S,a0=.5*sin(b*9)*Math.exp(-b*2)+.5*ez((lt-2)/.2);c.lineCap='round';let x=x0,y=y0;for(let i=0;i<4;i++){const a=a0*(.6+.35*i),l=30;c.save();c.translate(x,y);c.rotate(a);for(const [w,col,o] of [[10,'rgba(255,122,54,.55)',-1.4],[8.5,'#0c0616',0]]){c.lineWidth=w*(i%2?1:.8);c.strokeStyle=col;c.beginPath();if(i%2){c.moveTo(o,4);c.lineTo(o,l+4)}else c.ellipse(o,l*.5+4,8.5,l*.56,0,0,TAU);c.stroke()}c.restore();x-=sin(a)*l;y+=cos(a)*l}}
  ombreVif(c,kx,yq,S,p,t,{yeux:0,veines:br?.55*ez(b/.12)*(1-ez((b-.3)/.4)):.3*f2*mont,encre:'#0c0616',fin:.6});
  {const a=br?1-.45*rec:1;c.fillStyle=lg(c,0,60,0,560,[[0,'rgba(66,34,72,'+.42*a+')'],[.55,'rgba(120,56,62,'+.4*a+')'],[1,'rgba(214,96,58,'+.62*a+')']]);c.fillRect(XA-60,-60,XB-XA+120,680)}
  /* le coup d'ailes : la brume et les braises du sol sont soufflées, puis aspirées derrière lui */
  {const u=lt-2.02;if(u>0&&!reduce){const r=rnd(77);for(let i=0;i<70;i++){const q=(u-r()*.1)/.6,a=r(),e=r(),sd=i%2?1:-1;if(q<=0||q>=1)continue;const x=kx+sd*(30+430*a*(1-(1-q)*(1-q))),y=540-20*e-(40+330*e)*q*q,k=(1.5+2.6*e)*(1-q);c.fillStyle=i%3?'#ff9a3c':'#ffe6a0';c.beginPath();c.ellipse(x,y,k*2.4,k*.8,-sd*q*1.2,0,TAU);c.fill()}
    for(let i=0;i<14;i++){const q=cl((u-r()*.06)/.55),a=r(),sd=i%2?1:-1;if(q<=0||q>=1)continue;c.fillStyle=i%2?'rgba(168,84,74,'+.4*(1-q)+')':'rgba(92,44,72,'+.45*(1-q)+')';c.beginPath();c.ellipse(kx+sd*(60+400*a*q),556-60*q*a,60+90*q,22+26*q,0,0,TAU);c.fill()}}}
  /* la poussière tombe de la voûte à chaque secousse */
  if(!reduce)[T4.un+.05,...T4.fend,A4.casse].forEach((t0,j)=>{const r=rnd(61+j);for(let i=0;i<16;i++){const u=lt-t0-r()*.16,x=120+r()*720,v=120+r()*220,g=1.2+r()*3.4;if(u<=0||u>1)continue;c.fillStyle=i%3?'rgba(206,150,140,'+.7*(1-u)+')':'#2c1a34';c.beginPath();c.ellipse(x,-20+v*u+560*u*u,g*.8,g*(1.2+u*2),0,0,TAU);c.fill()}});
  /* la chaîne : molle, elle zigzague ; tendue, elle est droite, vibre et s'allonge */
  const ux=cos(DIR4),uy=sin(DIR4),W=3,pas=88*KM,al=.05*mont,mou=1-f;
  const pose=(i)=>{const e=i>W?1:0,tr_=i===W?.5:0,d=pas*i*(1-.045*mou)+(e+tr_)*pas*al*1.6,vb=reduce||br?0:(f*1.6+trem*3.4*(souf?.2:1))*sin(t*92+i*2.1)*(i%2?1:-1)+choc(lt,T4.un+.05,.3)*7*sin(lt*60+i),z=mou*(i%2?1:-1)*5;return[AX4[0]+ux*d-uy*(vb+z),AX4[1]+uy*d+ux*(vb+z),DIR4+mou*(i%2?.11:-.11)]};
  const N=9,etat=[];for(let i=0;i<N;i++){let [x,y,a]=pose(i);
   if(br){const u=b;if(i<=W){const fo=(i+1)/(W+1),w=(.5*sin(cl(u/.26)*PI)*1.2+.2*sin(u*10)*Math.exp(-u*2.4))*fo,h=-64*fo*sin(cl(u/.34)*PI)*(1-.3*fo);const ec=.34*Math.max(0,sin(cl((lt-2.05)/.6)*PI));x-=170*w*fo+170*ec*fo;y+=h-40*ec*fo;a+=w*.9+ec}else{const v=u*(1.1+.12*(i-W));x+=70*v+(i%2?14:-10)*v;y+=70*v+1250*v*v;a+=v*(i%2?2.2:-1.7)}}etat[i]=[x,y,a]}
  /* maillons de face, puis ceux de chant qui les tiennent */
  for(const face of [1,0])for(let i=0;i<N;i++){if((i%2===1)!==!!face)continue;const [x,y,a]=etat[i];if(y>760)continue;
   if(i===W){const e=1+al*2.2*(br?0:1);c.save();c.translate(x,y);c.rotate(a);c.scale(KM*e,KM*(1-.05*mont*(br?0:1)));c.drawImage(br?s.m2:s.m0,-100,-70,200,140);
     if(!br){const k=T4.fend.reduce((q,t0,j)=>q+ez((lt-t0)/.06)/3,0);if(k>0){felure(c,36,1,k);felure(c,-36,-1,cl(k*1.2-.35))}}c.restore()}
   else tireM(c,face?s.m0:s.m1,x,y,a,KM)}
  /* chaque fêlure crache ; puis, à la rupture, un seul éclair et les morceaux */
  const m=etat[W],pt=[m[0]-36*KM,m[1]+20],pt2=[m[0]+36*KM,m[1]+20];
  if(!br){colGlow(c,m[0],m[1]+16,90,'255,140,60',.4*ez((lt-T4.fend[0])/.3));if(!reduce)T4.fend.forEach((t0,j)=>{const u=(lt-t0)/.5;if(u>0&&u<1)gerbeF(c,...(j===1?pt2:pt),u,16+8*j,90+45*j,80+j,90)})}
  else{const [x0,y0]=pose(W),q=[x0,y0+24];if(b<.11){const k=1-b/.11;colGlow(c,q[0],q[1],260,'255,190,110',.9*k);LB.fx.etoile&&LB.fx.etoile(c,q[0],q[1],150*(1.1-.4*k),13,.3,'#ff9a3c',.3);LB.fx.etoile&&LB.fx.etoile(c,q[0],q[1],82*(1.1-.4*k),13,.3,'#ffe9b0',.32)}
   const u=b/1.1;if(u<1&&!reduce){gerbeF(c,q[0],q[1],u,64,400,19,300);const r=rnd(23),e=1-(1-u)*(1-u);for(let i=0;i<9;i++){const a=r()*TAU,d=60+r()*230,g=6+r()*10,x=q[0]+cos(a)*d*e,y=q[1]+sin(a)*d*e*.7+u*u*460;c.save();c.translate(x,y);c.rotate(b*(8+i)*(i%2?1:-1));poly(c,[[-g,g*.4],[-g*.3,-g*.8],[g,-g*.3],[g*.5,g*.7]],'#36233f');poly(c,[[-g*.3,-g*.8],[g,-g*.3],[0,0]],i%2?'#ffb066':'#8d78a4');c.restore()}}}
  c.restore()}
 /* ---- 4 b : ses griffes passent le parapet, il se hisse, regarde la lumière, puis bondit par-dessus le pont ---- */
 const ZH=[-104,-58],ZN=[104,-58],I=A4.impact;
 const C4B=piste([[0,{...BASE,F:[-46,-16,-.7],P:[58,-10,-.8],b:-.05,v:-.06,a:-.08,te:.2,ry:300,rx:0,HW:[-98,90],NW:[100,90],wH:1,wN:1,ho:1,hg:0,no:1,hs:-1,ns:1,bt:[-60,30],bs:10,pL:.9,pR:.9,wL:.5,wR:.5,yeux:.9,feu:1.1,foy:1}],
  /* une main, puis l'autre : elle monte, plane un instant, s'abat */
  [A4.pont+.5,{ry:290,HW:[-90,70]}],[A4.g1-.24,{HW:[-92,-118],ry:236}],[A4.g1-.12,{HW:[-96,-124]}],[A4.g1,{HW:ZH},'i'],[A4.g1+.06,{ry:226,b:-.05,te:.42},'o'],[A4.g1+.2,{ry:238}],[A4.g2-.42,{NW:[92,70],ry:236}],[A4.g2-.14,{NW:[96,-126],ry:220}],[A4.g2,{NW:ZN},'i'],[A4.g2+.08,{ry:212},'o'],
  /* le poids tire sur les bras, puis il se hisse : les cornes, les yeux */
  [A4.hisse,{ry:236,b:-.06,te:.42}],[A4.hisse+.5,{ry:112,b:-.03,v:-.03,a:-.04,te:.08}],[5.28,{ry:92,te:0,yeux:.9}],[5.42,{ry:95,te:-.14,ja:5,yeux:1}],[5.64,{ry:140,b:-.02,te:.1,ja:0}],[A4.bond,{ry:44,b:-.08,v:-.07,a:-.1,te:.2,ja:8,HW:ZH,NW:ZN,wH:1,wN:1,wL:.3,wR:.3,pL:.7,pR:.7}],
  /* le bond : les ailes claquent, il passe devant la lune, ramassé, le poing levé */
  [A4.bond+.05,{wH:1,wN:1}],[A4.bond+.2,{wH:0,wN:0,HW:ZH,NW:ZN,H:[-150,-190],N:[150,-200],wL:-.55,wR:-.5,pL:0,pR:0},'o'],[A4.bond+.36,{ry:-92,rx:16,b:-.06,v:-.05,a:-.02,te:.06,ja:14,H:[-118,-292],hg:1,ho:.15,N:[172,-226],F:[-74,-62,-.45],P:[74,-70,-.8],bt:[-150,-140],wL:.36,wR:.36}],
  [I-.1,{ry:-52,rx:4,b:-.14,v:-.11,a:-.15,te:.16,H:[-126,-276],bt:[-120,-360],bs:0,wL:-.7,wR:-.66,F:[-86,-46,-.2],P:[90,-52,-.9],kn:[50,-33,0]},'i'],
  [I,{ry:0,rx:0,hx:0,hy:58,b:-.16,v:-.14,a:-.14,te:.12,ja:12,H:[-158,-18],N:[172,-230],F:[-88,-35.5,0],P:[92,-44,-1.02],kn:[50,-33,1],bt:[-226,-250],wL:-.78,wR:-.74,q:[130,-130,190,-190,250,-250]},'i'],
  [I+.1,{hx:-6,hy:76,b:-.27,v:-.2,a:-.24,te:-.2,ja:4,N:[178,-126],wL:.12,wR:.16,feu:.5},'o'],[I+.13,{bt:[-252,-20]},'i'],[I+.22,{bt:[-256,-30]},'o'],[I+.32,{bt:[-256,-20],q:[128,-42,150,12,250,-10]},'i'],[I+.3,{hx:-2,hy:67,b:-.2,v:-.16,a:-.18,te:-.26,ja:3,wL:-.06,wR:-.02,pL:.16,pR:.16,H:[-158,-18],N:[150,-140]}],
  [I+.52,{hx:-6,hy:69,b:-.21,v:-.16,a:-.16,te:.12,feu:1.1,F:[-88,-35.5,0],P:[92,-44,-1.02],kn:[50,-33,1],H:[-158,-18],hg:1,ho:.15}],[I+.68,{hx:2,hy:36,b:-.14,v:-.13,a:-.13,te:.02,P:[66,-25,0],kn:[70,-80,0],H:[-150,-70]},'i'],[I+.84,{hx:12,hy:10,b:.05,v:.08,a:.14,te:-.2,ja:2,H:[-112,-140],N:[106,-138],wL:.42,wR:.42,pL:.58,pR:.58,foy:1.3,bs:10}],
  [A4.cri-.04,{hx:14,hy:12,b:.08,v:.12,a:.22,te:-.24}],[A4.cri+.1,{hx:-14,hy:28,b:-.11,v:-.1,a:-.14,te:.34,ja:20,H:[-196,-176],hg:1,N:[196,-200],no:1,wL:-.52,wR:-.46,pL:0,pR:0,pl:.36,pr:-.34,feu:1.75,ca:.75,ra:.3},'o'],[A4.cri+.24,{q:[156,-110,214,-120,262,-216]},'o'],[A4.cri+.5,{te:.45,wL:-.34,wR:-.3,b:-.12}],[A4.cri+.8,{te:.33,wL:-.46,wR:-.4,bt:[-250,-20]}],[8.75,{hx:-10,hy:24,b:-.09,v:-.09,a:-.12,te:.3,ja:16,H:[-184,-152],N:[180,-168],F:[-88,-35.5,0],feu:1.4,ca:.4,ra:.1,wL:-.34,wR:-.3}],
  [8.9,{F:[-72,-52,-.1],bt:[-226,-20]}],[9.06,{F:[-56,-35.5,0]},'i'],[9.4,{...BASE,yeux:1,rx:0,ry:0,wH:0,wN:0,HW:ZH,NW:ZN,hs:-1,ns:-1}]]);
 function pose4(lt,t){const p=dresse(C4B(lt),t),m=(n,w,W_)=>{p[n]=[lp(p[n][0],W_[0]-p.rx,w),lp(p[n][1],W_[1]-p.ry,w)]};m('H',p.wH,p.HW);m('N',p.wN,p.NW);if(p.wH>.5){p.ha=PI*.5;p.hak=p.wH;p.na=PI*.5;p.nak=p.wN}if(p.ry>4||p.ry<-2)p.bas=1e9;
  if(lt>A4.cri&&lt<8.75&&!reduce){const w=sin(t*47)*1.6*ez((lt-A4.cri)/.1)*(1-ez((lt-8.5)/.2));p.te+=w*.012;p.H[0]+=w;p.N[1]+=w*1.4}return p}
 const G4=piste([[0,{hx:36,hy:-108,sa:-1.14,le:.1,te:.02,gl:1,ca:.2,cu:0,ve:1,dx:0}],[A4.g1,{hx:36,hy:-108,sa:-1.14,le:.1}],[A4.g1+.16,{hx:27,hy:-92,sa:-1.5,le:-.05,te:-.06,ca:.4,ve:1.6,dx:0},'o'],[A4.g2,{hx:28,hy:-95,sa:-1.46,le:0,dx:-3}],[A4.g2+.18,{hx:25,hy:-90,sa:-1.58,le:-.08,dx:-8},'o'],[A4.hisse+.3,{hx:30,hy:-102,sa:-1.36,le:.05,te:-.02,ve:1.2}],[A4.bond,{hx:33,hy:-110,sa:-1.28,le:.02,te:-.1,dx:-8}],[A4.bond+.35,{hx:29,hy:-112,sa:-1.42,le:-.12,te:-.26}],[I,{hx:26,hy:-94,sa:-1.56,le:-.04,te:-.04,ca:.4,cu:0,ve:1.4,dx:-8}],[I+.2,{hx:18,hy:-82,sa:-1.75,le:.22,te:.1,ca:1.5,cu:.35,ve:5,dx:-30},'o'],[I+.7,{hx:21,hy:-86,sa:-1.66,le:.14,te:.04,ca:.9,cu:.05,ve:2.6,dx:-34}],[A4.cri+.05,{hx:26,hy:-92,sa:-1.54,le:.05,ca:.4,cu:0,ve:1.5,dx:-34}],[A4.cri+.24,{hx:20,hy:-84,sa:-1.7,le:.2,te:.12,ca:1.5,cu:.1,ve:5,gl:.8,dx:-42},'o'],[8.7,{hx:22,hy:-86,sa:-1.66,le:.17,te:.1,ca:1.4,ve:4.4,dx:-46}],[9.4,{hx:28,hy:-94,sa:-1.5,le:.04,te:0,ca:.3,cu:0,ve:1.2,gl:.65,dx:-46}]]);
 const Wd=q=>[CX+q[0]*CS_,DECK+q[1]*CS_];
 function monteCol(c,t,lt){DUST();const sec=reduce?0:choc(lt,A4.g1,.35)*7+choc(lt,A4.g2,.35)*9+choc(lt,I,.8)*20+choc(lt,I+.13,.3)*8+(lt<A4.g1?2.5*cl((lt-A4.pont)/1):0)+(lt>A4.cri&&lt<8.7?3.4:0),k=CAM4(lt);
  c.save();secoue(c,t,sec);cam(c,k.z,k.x,k.y);const devant=lt>A4.bond+.2,chaud=ez((lt-A4.pont)/3),wx=PX+G4(lt).dx,p=pose4(lt,t);p.dos=DEF.ailes(C4B,lt,{x:34,y:-238,k:.86});const EM={CX,DECK,CS:CS_,A4,ZH,ZN,p};if(!devant)p.ry+=MAINS.creux(lt,A4);
  const d=()=>ombreVif(c,CX+p.rx*CS_,DECK+p.ry*CS_,CS_,p,t,{veines:lt>A4.cri&&lt<8.9?ez((lt-A4.cri)/.12)*(1-ez((lt-8.4)/.5)):0,yeux:p.yeux*ez((lt-A4.pont-.8)/.4)*(.35+.65*ez((lt-4.95)/.2))});
  pont(c,t,{lan:.9,x:wx,trou:TRACES.ouvre(lt-I),ix:lt>I?CX-BX:null,feu:lt>I?.75*chaud:0,sous:()=>{c.fillStyle=lg(c,0,60,0,400,[[0,'rgba(190,60,40,0)'],[1,'rgba(236,96,50,'+(.2+.4*chaud)+')']]);c.fillRect(XA,60,XB-XA,340);
    {const q=CK.S().br||(CK.S().br=DK.puff('255,150,104'));for(let i=0;i<6;i++){const u=(t*.13+i/6)%1,w=220+u*260;c.globalAlpha=.42*sin(u*PI)*chaud;c.drawImage(q,CX-150+i*56+sin(t*.7+i)*22-w/2,DECK+10-u*230,w,120)}c.globalAlpha=1}if(!reduce)LB.fx.braises(c,{n:16,life:2.6,rise:260,spread:330},t,CX,DECK-20,chaud,3.2,53);c.globalAlpha=1;/* ses bras se fondent dans l'ombre du corps : la tête et les yeux passent devant */MAINS.mains(c,lt,t,EM,0);if(!devant&&lt>=A4.hisse-.1)d()}});
  sautille(c,[[A4.pont+.35,.7],[A4.pont+.8,.8],[A4.g1,1.1],[A4.g2,1.3],[I,2],[I+.13,1.2]],lt,30,930,DECK+6,40,9);
  const E={sol:DECK+6,om:'#38223e',cl:'#c08a88'};
  /* derrière le parapet, seules les mains le dépassent : elles mordent la pierre */
  MAINS.mains(c,lt,t,EM,1);
  if(!devant)for(const [at,dx] of [[A4.g1,ZH[0]*CS_],[A4.g2,ZN[0]*CS_]]){CK.eclats(c,CX+dx,DECK-60,lt-at,12,at*53|0,{...E,sol:DECK-14,v:.6});DEF.heurt(c,DECK-12,CX+dx,lt-at,.9,at*31|0)}
  TRACES.saute(c,'intro',lt-I,20,1.15,61);
  if(devant){const O=(x,rx,a,ry)=>{if(a<=.01)return;c.fillStyle='rgba(6,3,14,'+a+')';c.beginPath();c.ellipse(x,DECK+4,rx,ry,0,0,TAU);c.fill()},h=cl(1+p.ry/170);O(CX+p.rx*CS_,150,.42*h,13);if(p.ry>-2)for(const [f,y0] of [[p.F,-35.5],[p.P,-25]])O(Wd(f)[0]-8,54,.5*cl(1-(y0-f[1])/50),6)}
  ombreV(c,wx);const g4=G4(lt);veille(c,wx,lt,t,g4,77);
  if(devant)d();
  /* il a quitté le parapet : la pierre qu'il tenait part avec lui */
  CK.eclats(c,CX-110,DECK-20,lt-A4.bond-.08,14,71,{...E,vide:1});CK.eclats(c,CX+110,DECK-20,lt-A4.bond-.08,14,72,{...E,vide:1});
  if(lt>I){DEF.heurt(c,DECK,CX-150,lt-I,1.1,320);DEF.heurt(c,DECK,CX+50,lt-I-.02,2,330);CK.eclats(c,CX,DECK,lt-I,26,91,E);const bx=Wd([-252,0])[0],u=lt-I-.13;DEF.heurt(c,DECK,bx,u,1.2,120);FXN.eclats(c,bx,DECK-4,u,18,['#ffc15a','#ff7a2b','#8a6074'],330,83,DECK+8);DEF.heurt(c,DECK,CX+230,lt-I-.32,.7,340);DEF.heurt(c,DECK,CX+72,lt-I-.68,.8,341);DEF.heurt(c,DECK,CX-64,lt-9.06,.6,342)}
  /* le cri : la cendre et les étincelles partent de sa gueule jusqu'au Veilleur */
  const a=lt-A4.cri;if(a>0&&lt<9.4){const O=COLOSSE.os(p).T(-55,-203),gx=CX+O[0]*CS_,gy=DECK+O[1]*CS_,m=ez(a/.1)*(1-ez((lt-8.7)/.2));colGlow(c,gx,gy,150*m,'255,150,60',.4*m);DEF.rouleau(c,DECK,CX-70,a-.04,1.1,160,-1,1.3);if(!reduce){const q=rnd(41);for(let i=0;i<52;i++){const t0=q()*.9,w=q(),e=q(),k=q(),u=(a-t0)/(.5+.35*w);if(u<=0||u>=1)continue;const an=PI+(e-.42)*1.15,D_=u*(330+280*w),x=gx+cos(an)*D_,y=gy-sin(an)*D_*.55+u*u*(60+70*e),l=(18+34*w)*(1-u);c.globalAlpha=(1-u)*.9*Math.min(1,u*6);c.fillStyle=i%3?'rgba(206,150,146,.6)':k>.4?'#ff9a35':'#ffd98a';c.save();c.translate(x,y);c.rotate(Math.atan2(-sin(an)*.55+.2,cos(an)));c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-1.8,l*.4,0);c.quadraticCurveTo(0,1.8,-l,0);c.fill();c.restore()}c.globalAlpha=1}}
  embers(c,t,50,380,580,H,470,37,cl((lt-A4.pont)/2));c.restore()}
 const CAM4=piste([[0,{z:1.32,x:470,y:300}],[A4.pont+.2,{z:1.3,x:460,y:300}],[A4.g1-.1,{z:1.36,x:560,y:302}],[A4.g2+.2,{z:1.36,x:590,y:300}],[5.35,{z:1.42,x:590,y:296}],[A4.bond,{z:1.3,x:570,y:290}],[A4.bond+.36,{z:1.03,x:486,y:264}],[I,{z:1.08,x:498,y:272}],[I+.3,{z:1.16,x:530,y:292}],[I+.8,{z:1.12,x:520,y:280}],[A4.cri+.14,{z:1.03,x:490,y:266}],[9.5,{z:1.1,x:510,y:272}]]);
 function passage(c,p,t,lt){CK.scene('i4');if(lt<A4.pont+.25)chaines(c,t,lt);const q=cl((lt-A4.pont)/.5);if(q>.5)monteCol(c,t,lt);if(q>0&&q<1)rect(c,XA,0,XB-XA,540,'rgba(12,5,22,'+(1-Math.abs(q-.5)*2)+')');vign(c,.5)}
 /* ---- 5 : face à face. Il avance d'un pas dans l'ombre ; le Veilleur lève sa lanterne et l'ombre recule ; le Colosse se protège, puis ouvre les ailes ---- */
 const M5={pas:1.75,arme:2.7,leve:3.2,garde:3.62,ouvre:4.25};
 const C5=piste([[0,{...BASE,hx:46,b:-.05,F:[-10,-35.5,0],P:[112,-25,0],H:[-94,-118],N:[154,-104],bt:[-70,-20],q:[196,-56,150,18,242,-26],te:-.1,yeux:1,wL:.36,wR:.36,pL:.42,pR:.42}],[.9,{hy:7,a:-.05,te:-.16}],
  [M5.pas-.5,{F:[-10,-35.5,0],hx:50,hy:2,te:-.06}],[M5.pas-.24,{F:[-36,-64,.1],hx:34,hy:-3,a:-.12}],[M5.pas,{F:[-56,-35.5,0]},'i'],[M5.pas+.08,{hx:20,hy:16,b:-.08,v:-.09,a:-.12,te:.06,H:[-122,-108],bt:[-70,-20]},'o'],[M5.pas+.18,{bt:[-104,-20]},'i'],[M5.pas+.3,{P:[112,-25,0],te:-.16}],[M5.pas+.52,{P:[88,-50,.1],hx:6}],[M5.pas+.74,{P:[66,-25,0],hx:0,hy:10,N:[120,-98]},'i'],[M5.arme,{hx:0,hy:5,b:-.05,v:-.06,a:-.08,te:-.08,H:[-138,-118],N:[114,-104],bt:[-112,-20],q:[150,-56,104,18,196,-26],yeux:1}],
  /* la lumière l'atteint : la tête se détourne, le bras monte devant les yeux */
  [M5.leve+.12,{hx:0,te:-.08,H:[-138,-118],wL:.36,wR:.36}],[M5.garde,{hx:16,hy:12,b:.04,v:.06,a:.12,te:-.34,ja:8,H:[-118,-262],hs:-1,hg:.6,N:[140,-136],no:.9,wL:.5,wR:.5,pL:.6,pR:.6,yeux:.2,bs:8,bt:[-116,-150],feu:1.3},'o'],[M5.garde+.3,{hx:14,hy:14,a:.1,te:-.3,H:[-120,-256],bt:[-122,-146]}],
  /* il baisse le bras et s'ouvre */
  [M5.ouvre+.1,{hx:-8,hy:22,b:-.08,v:-.08,a:-.11,te:.14,ja:12,H:[-178,-138],hg:1,N:[172,-150],no:1,wL:-.34,wR:-.3,pL:0,pR:0,bt:[-176,-20],bs:20,feu:1.6,foy:1.2,yeux:1,ca:.3,q:[156,-90,206,-80,264,-160]}],[5.1,{hx:-9,hy:23,te:.2,ja:9,wL:-.26,wR:-.22}],[5.9,{hx:-4,hy:14,b:-.06,v:-.06,a:-.08,te:.02,ja:3,H:[-158,-126],N:[142,-126],wL:-.02,wR:0,bt:[-140,-20],feu:1.2,ca:.1,q:[152,-66,150,-6,222,-60]}],[6.7,{hx:-6,hy:17,b:-.07,te:-.02,ja:5,H:[-152,-124],N:[134,-122],wL:.04,wR:.06}],[7.5,{hx:-3,hy:9,b:-.04,v:-.05,a:-.06,te:-.08,ja:1,H:[-146,-120],N:[124,-112],bt:[-126,-20],wL:.12,wR:.12,q:[150,-58,116,12,202,-32]}]]);
 const G5=piste([[0,{hx:28,hy:-94,sa:-1.5,le:.04,te:0,gl:.6,ca:.3,cu:0,ve:1.2}],[M5.pas,{hx:28,hy:-94,sa:-1.5,le:.04}],[M5.pas+.16,{hx:27,hy:-90,sa:-1.56,le:-.02,te:-.04},'o'],[M5.arme-.2,{hx:28,hy:-93,sa:-1.5,le:.02,gl:.55}],[M5.arme+.2,{hx:17,hy:-80,sa:-1.86,le:-.12,te:.06,gl:.4}],[M5.leve,{hx:38,hy:-116,sa:-1.08,le:.13,te:-.08,gl:1,ca:.9,cu:.1,ve:2.4},'i'],[M5.leve+.4,{hx:37,hy:-114,sa:-1.12,le:.1,ca:.6,ve:2.8}],[M5.ouvre+.1,{hx:35,hy:-110,sa:-1.2,le:.06,ca:.7,cu:0,ve:3}],[5.2,{hx:36,hy:-110,sa:-1.18,le:.07,ca:.4,ve:1.6}],[7.5,{hx:36,hy:-110,sa:-1.18,le:.07,gl:1,ca:.3,ve:1.2}]]);
 function face(c,p,t,lt){CK.scene('i5');const u=ez(lt/4.6),k=ez((lt-4.6)/3),z=lp(1.32,1.004,u)+.02*k,w=cl((lt-M5.leve+.02)/1.15),rev=ez(w),ve=ez((lt-A5.sort+.9)/.9)*.6,q=dresse(C5(lt),t),wx=PX-18,g=G5(lt),L=[wx+g.hx+cos(g.sa)*76,DECK+g.hy+sin(g.sa)*76],s=choc(lt,M5.pas,.4)*7+choc(lt,M5.pas+.74,.4)*8;q.dos=DEF.ailes(C5,lt,{x:34,y:-238,k:.86});
  c.save();secoue(c,t,s);cam(c,z,lp(570,480,u),lp(262,266,u));
  pont(c,t,{trou:1,ix:CX-BX,lan:.45+.55*rev,x:wx,feu:.25+.2*rev,sous:()=>{c.fillStyle='rgba(28,8,30,'+.42*(1-rev)+')';c.fillRect(XA,0,XB-XA,540);c.fillStyle=lg(c,0,120,0,400,[[0,'rgba(200,70,46,0)'],[1,'rgba(236,96,50,.34)']]);c.fillRect(XA,120,XB-XA,280)}});
  if(rev<1){c.fillStyle='rgba(20,6,30,'+.34*(1-rev)+')';c.fillRect(XA,360,XB-XA,220)}sautille(c,[[M5.pas,1.2],[M5.pas+.74,1.3]],lt,30,930,DECK+6,40,9);
  {const O=(x,rx,a,ry)=>{c.fillStyle='rgba(6,3,14,'+a+')';c.beginPath();c.ellipse(x,DECK+4,rx,ry,0,0,TAU);c.fill()};O(CX+q.hx*CS_,150,.36,13);for(const [f,y0] of [[q.F,-35.5],[q.P,-25]])O(Wd(f)[0]-8,54,.5*cl(1-(y0-f[1])/50),6)}
  /* la lumière gagne de proche en proche ; son bord se perd dans l'ombre */
  const R=60+w*900,vague=w>0&&w<1?[L[0],L[1],R]:null;
  ombreVif(c,CX,DECK,CS_,q,t,{rev:w>=1?1:0,veines:w>=1?0:ve,vague,yeux:q.yeux});
  DEF.heurt(c,DECK,CX-64,lt-M5.pas,1.1,42);DEF.heurt(c,DECK,CX+66,lt-M5.pas-.74,1.2,43);
  ombreV(c,wx);{const e=ez((lt-M5.leve+.1)/.12)*(1-ez((lt-M5.leve-.5)/.7));if(e>0){colGlow(c,L[0],L[1],230*e,'255,214,130',.5*e)}}
  const r=veille(c,wx,lt,t,g,78);
  if(!reduce){const e=ez((lt-M5.leve+.55)/.4)*(1-ez((lt-M5.leve-.1)/.2));if(e>0)for(let i=0;i<7;i++){const a=i*TAU/7+t*2.2,v=(t*1.9+i/7)%1;X.ruban(c,q=>r.lx+cos(a+q*1.3)*(1-q)*62,q=>r.ly+sin(a+q*1.3)*(1-q)*62,Math.max(0,v-.3),v,.5*e*sin(PI*v),t*6)}
   /* des grains de lumière partent avec la vague */
   const b=lt-M5.leve;if(b>0&&b<1.6){const q=rnd(73);for(let i=0;i<40;i++){const a=-.95+q()*1.5,d=q(),k=q(),u=(b-d*.35)/(.8+k*.5);if(u<=0||u>=1)continue;const D_=(1-Math.pow(1-u,2))*(260+380*k);c.fillStyle='rgba(255,'+(214+k*30|0)+',150,'+.9*(1-u)+')';c.beginPath();c.arc(L[0]+cos(a)*D_,L[1]+sin(a)*D_+u*u*40,(1+2.2*k)*(1-u*.5),0,TAU);c.fill()}}}
  embers(c,t,40,40,880,H,420,43);c.restore();vign(c,.5);
  const a=ez((lt-A5.titre)/1);if(a>0)rect(c,XA,0,XB-XA,230,lg(c,0,0,0,230,[[0,`rgba(6,5,16,${.85*a})`],[1,'rgba(6,5,16,0)']]));
  LB.title(c,lt,A5.titre,{col:LB.CH_COL[1],sub:_('CHAPTER I · EMBER BRIDGE','CHAPITRE I · EMBER BRIDGE')})}
 const L=[mont,vallee,veilleur,passage,face];L.libere=()=>{if(OM)OM.forEach(LB.mem.zero);OM=null};return L})();

  return{plans:PLANS,libere(){for(const e of [OL,OS,OR])if(e)LB.mem.zero(e);OL=OS=OR=null;PLANS.libere();CK.vide()}};
})();
const CINE=(()=>{
  LB.cine.mount();
  const SC=[
    {d:6,en:'For a thousand winters, the mountain has burned beneath its stone.',fr:'Depuis mille hivers, la montagne brûle sous sa pierre.'},
    {d:7,en:'In the valleys below, the villages sleep, kept safe by a single stone bridge. Beneath its arch lies a foundry that everyone has forgotten, even those who keep watch.',fr:"Dans les vallées, les villages dorment, à l'abri d'un unique pont de pierre. Sous son arche dort une fonderie oubliée de tous, même de ceux qui veillent."},
    {d:7,en:'On the bridge stands a lone figure: the Watcher, from an order that protects the Bound Spires. His lantern lives and dies with him.',fr:"Sur le pont, une seule silhouette : le Veilleur, membre d'un ordre qui protège les Flèches liées. Sa lanterne vit avec lui."},
    {d:9.5,en:'Tonight, a chain gives way beneath the mountain. The Ember Colossus climbs toward the light.',fr:"Cette nuit, une chaîne cède sous la montagne. Le Colosse de braise remonte vers la lumière."},
    {d:7.5,en:'If the Watcher falls, the fire will reach the villages.',fr:'Si le Veilleur tombe, le feu atteindra les villages.'}
  ];
  /* bande-son : un seul fichier (sounds/musique-intro.mp3, toute la musique et les bruits de la séquence), du début à la fin ou à « Passer » (bandeSon : 64-music.js) */
  const SON=bandeSon('musique-intro');
  return LB.cine.create({key:'intro',onStart:()=>SON.start(),onEnd:()=>{SON.stop();DA.libere();LB.da.free()},scenes:SC.map((s,i)=>Object.assign({draw:(p,t,lt,st,c)=>{DA.plans[i](c,p,t,lt);
    if(st&&st.lien&&i===SC.length-1&&lt>SUITE_T.lien[2]-SUITE_T.copie)SUITE.prend(x=>DA.plans[i](x,p,t,lt))}},s))});
})();
