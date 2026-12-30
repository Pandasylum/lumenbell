/* ---------- cinématique d'introduction (cadre commun LB.cine, shared/js/24-cine.js ; drapeau « vue » lb-ch1-intro) ----------
   Décors redessinés le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; mêmes cinq plans, mêmes durées, même chorégraphie (décision 2026-11-28-ch1-intro-outro.md).
   Vrais décors du jeu (pont de la phase I : pFar, pBridge, BRD ; Fonderie : FDN.fond), vrai Colosse (COLOSSE.vif), vrai Veilleur. Matières : KT (23), calques et villages : CK (78).
   Tout est rendu en fin de scène (DA.libere). */
const DA=(()=>{
  const {TAU,rnd,B,lg,rect,poly}=DK,{tr,ligne}=KT,{vign}=LB.da,{cl,ez,lp,mk,glow,cam,embers}=LB.da,{XA,XB}=CK;
  /* la lune commune, dans les tons de l'intro ; nuages : BRP.nue ; sapins, pré, falaise, Clocher et congère : VALLEE (80-cine-vallee) */
  const lune1=(c,L)=>LB.vol.lune(c,L[0],L[1],L[2],['#f8dcc0','#e0b29e','#b98084','#845468'],9),{nue}=BRP,{pins,pre,clocher,congere,paroi}=VALLEE;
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
  /* la lèvre avant du cratère : des pans de roche dressés entre les coulées, tous différents ; les échancrures laissent passer la lave. Chaque pan : pied gauche, crête, pied droit */
  const LEVRE=[[[390,165],[394,156],[399,152],[408,154],[415,160],[418,164]],[[425,162],[429,155],[434,154],[436,161]],[[441,162],[443,155],[450,149],[456,152],[463,150],[467,157],[469,162]],[[474,162],[477,154],[481,161]],[[486,161],[489,152],[494,145],[499,150],[502,157],[505,166]]],
    BORD=[[384,171],...LEVRE.flatMap((p,i)=>i?[[(LEVRE[i-1][LEVRE[i-1].length-1][0]+p[0][0])/2,164],...p]:p)];
  {const doux=(p,n)=>{const q=[];for(let i=0;i<n;i++)q.push(p[i]);return q};[[0,8],[2,10],[3,6],[5,11],[6,7]].forEach(([i,n])=>VEI.push(doux(GV.V[i],n)));}
  const lisse=p=>{const q=new Path2D();q.moveTo(...p[0]);for(let j=1;j<p.length-1;j++)q.quadraticCurveTo(p[j][0],p[j][1],(p[j][0]+p[j+1][0])/2,(p[j][1]+p[j+1][1])/2);q.lineTo(...p[p.length-1]);return q},long=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l};
  const VP_=VEI.map(lisse),VL=VEI.map(long);
  /* une coulée : un lit qui s'élargit et se resserre, le feu dedans, plus vif en haut, et la croûte refroidie qui descend par plaques en laissant le feu dans ses fentes. Q points, l longueur coulée, w demi-largeur moyenne */
  const pasC=Q=>{if(Q._s)return Q._s;const L=[],n=Q.length;let s=0;for(let i=0;i<n-1;i++){const a=Q[Math.max(0,i-1)],b=Q[i],d=Q[i+1],e=Q[Math.min(n-1,i+2)],m=Math.max(2,Math.round(Math.hypot(d[0]-b[0],d[1]-b[1])/5));for(let k=0;k<m;k++){const u=k/m,f=(p,q,r,z)=>.5*(2*q+(r-p)*u+(2*p-5*q+4*r-z)*u*u+(3*q-p-3*r+z)*u*u*u);L.push([f(a[0],b[0],d[0],e[0]),f(a[1],b[1],d[1],e[1])])}}L.push(Q[n-1]);L.forEach((p,i)=>{if(i)s+=Math.hypot(p[0]-L[i-1][0],p[1]-L[i-1][1]);const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;p.push(-(b[1]-a[1])/d,(b[0]-a[0])/d,s)});return Q._s=L};
  const largC=(s,sd,l,w)=>w*(.42+1.05*LAVES.bruit(s*.034,sd,61)+.3*LAVES.bruit(s*.15,sd,62))*Math.min(1,.35+s/26)*Math.sqrt(cl((l-s)/16+.05));
  const lit=(c,Q,l,h,col)=>{const L=pasC(Q),A=[],B_=[];for(const p of L){if(p[4]>l)break;const [a,b]=h(p[4]);A.push([p[0]+p[2]*a,p[1]+p[3]*a]);B_.push([p[0]-p[2]*b,p[1]-p[3]*b])}if(A.length<2)return;c.fillStyle=col;c.fill(tr([...A,...B_.reverse()]))};
  function coulC(c,Q,l,w,t,sd,y0,y1){const h=s=>largC(s,sd,l,w),n=(s,k)=>LAVES.bruit(s*.09-t*.5,sd+k,63);
    lit(c,Q,l,s=>[h(s)*(.8+.5*n(s,1)),h(s)*(.8+.5*n(s,2))],lg(c,0,y0,0,y1,[[0,'#ff9a3c'],[.3,'#ec6426'],[.7,'#c23f1c'],[1,'#8f2a1a']]));
    lit(c,Q,l*.97,s=>{const v=cl(n(s,3)*2.1-.55);return[h(s)*(.62*v-.1),h(s)*(.5*v+.1)]},lg(c,0,y0,0,y1,[[0,'#ffe09a'],[.35,'#ffb052'],[1,'#e8662a']]));
    /* la croûte : elle fige par les bords, en dalles ; chaque bout de la nappe finit par n'avoir plus de feu qu'en son milieu et entre ses dalles, qui descendent avec elle */const L=pasC(Q),T_=VEI_L(L),pa=17,D=[[],[],[]],N=Math.ceil(T_/pa)+2,f=s=>L[Math.max(0,Math.min(L.length-1,Math.round(s/T_*(L.length-1))))];for(let i=0;i<N;i++)for(const co of [-1,1]){const j=i*2+(co>0?1:0),s0=(i*pa+(co>0?pa*.45:0)+t*7)%(N*pa)-pa,s1=s0+pa*(.62+.34*HZC(j,sd)),e=s0/T_;if(s1>l-3||s0<4||HZC(j,sd+9)>.45+e*1.6)continue;
      const cv=k=>Math.min(1.12,(.3+.75*e)*(.55+.75*HZC(j*5+k,sd+3))),P=[],p=(s,k)=>{const q=f(s),v=h(s)*k*co;return[q[0]+q[2]*v,q[1]+q[3]*v]};P.push(p(s0,1.25),p(s0+1+5*HZC(j,sd+12),1-cv(0)*.7),p(lp(s0,s1,.3),1-cv(1)),p(lp(s0,s1,.62),1-cv(2)),p(s1-1-5*HZC(j,sd+13),1-cv(3)*.6),p(s1,1.25));D[j%2].push(P);D[2].push([P[1],P[2],P[3],[lp(P[3][0],P[5][0],.25),lp(P[3][1],P[5][1],.25)],[lp(P[2][0],P[0][0],.3),lp(P[2][1],P[0][1],.3)]])}
    D.forEach((G,j)=>{c.fillStyle=['#3f1a28','#33142a','#6b2c30'][j];c.beginPath();for(const P of G){P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}c.fill()})}
  const HZC=(i,k)=>LB.grands.HZ(i,k),VEI_L=L=>L[L.length-1][4];
  function volcan(c){const {A,V,seg,N}=GV,r=rnd(61),hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,u)=>{const p=hx(a),q=hx(b);u=u<0?0:u>1?1:u;return'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*u)).join(',')+')'};
    /* gueule : bord du fond, puis la lave */
    poly(c,[[384,172],[398,152],[430,147],[462,146],[490,146],[504,166],[470,176],[420,177]],'#5e2a3a');poly(c,[[392,172],[410,163],[448,159],[484,161],[497,168],[470,178],[420,178]],'#d8501f');poly(c,[[404,174],[446,164],[488,170],[466,178],[424,178]],'#ff9c3e');poly(c,[[424,175],[448,169],[474,174],[450,178]],'#ffe39a');
    for(let i=0;i<N-1;i++){const a=A[i],v=V[i],b=A[i+1],pr=i/(N-2);
      for(let k=0;k<seg;k++){const u=k/seg;          /* face vers la lune : plus claire à droite et en haut ; face d'ombre : bleu profond */
        flanc(c,r,a[k],v[k],v[k+1],a[k+1],['#5a3858','#94687c','#cf9c9c'],pr*.6+.3*(1-u));
        flanc(c,r,v[k],b[k],b[k+1],v[k+1],['#1f1232','#3a2348','#6a4664'],.5*pr+.4*(1-u));}}
    /* la lèvre : chaque pan a sa face au jour et sa face d'ombre, son pied se perd dans le flanc */LEVRE.forEach((p,j)=>{const n=p.length,y1=p[0][1];for(let i=0;i<n-1;i++){const a=p[i],b=p[i+1],m=[(a[0]+b[0])/2+(r()-.5)*3,y1+5+7*r()],clair=b[1]>a[1];poly(c,[a,b,[b[0]+.4,y1+3+4*r()],m,[a[0]-.4,y1+2+4*r()]],mx(clair?'#94687c':'#3a2348',clair?'#cf9c9c':'#6a4664',.25+.5*r()+.03*j));if(r()<.7)poly(c,[a,[lp(a[0],b[0],.6),lp(a[1],b[1],.6)],m],clair?'rgba(255,214,200,.2)':'rgba(18,8,34,.3)')}});
    const F=tr([...A[0],...A[N-1].slice().reverse(),...BORD.slice(1).reverse()]);c.save();c.clip(F);
    B(c,null,[-60,150,1080,400],260,'rgba(255,206,196,.075)',71,1.1,44,4);B(c,null,[-60,170,1080,400],240,'rgba(14,6,34,.13)',73,1.9,54,6);
    for(let i=0;i<N;i++){for(let k=0;k<seg;k++)if(r()<.75)ligne(c,[A[i][k],A[i][k+1]],'rgba(255,216,206,'+(.12+.36*i/N)*(.5+.7*r())+')',1.2);ligne(c,A[i].map(q=>[q[0]-2.4,q[1]+1]),'rgba(16,6,34,.35)',1.6)}
    /* ravins de lave : lit sombre, berges qui prennent le feu */
    VEI.forEach((p,i)=>{const w=u=>[3,4,2,4.4,2.4][i]+7*u,a=[],b=[],a2=[],b2=[];p.forEach((q,k)=>{const u=k/p.length;a.push([q[0]-w(u)*2.6,q[1]]);b.push([q[0]+w(u)*2.9,q[1]]);a2.push([q[0]-w(u)*1.35,q[1]]);b2.push([q[0]+w(u)*1.4,q[1]])});poly(c,[...a,...b.reverse()],'rgba(226,84,44,.20)');poly(c,[...a2,...b2.reverse()],'rgba(240,108,50,.30)');/* son lit creusé dans la roche, de largeur inégale */const W_=[4.6,5.8,3.6,6.2,3.8][i],L_=VL[i];lit(c,p,L_,s=>{const h=largC(s,i+2,L_,W_);return[h*1.35+1.2,h*1.3+1]},'#2a0f20');lit(c,p,L_,s=>{const h=largC(s,i+2,L_,W_);return[-h*1.15,h*1.35+1.9]},'rgba(255,170,130,.28)')});
    /* la lueur du cratère sur le haut du cône, posée en aplats */
    [[120,.16],[74,.2],[40,.26]].forEach(([d,q])=>{c.fillStyle='rgba(255,132,70,'+q+')';c.beginPath();c.ellipse(446,150,d*1.05,d,0,0,TAU);c.fill()});c.restore();
    ligne(c,[...A[8]].slice(0,9),'rgba(255,232,218,.8)',2);LEVRE.forEach((p,j)=>{for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],q=.55+.45*r();ligne(c,[a,[lp(a[0],b[0],q),lp(a[1],b[1],q)]],'rgba(255,186,122,'+(.35+.5*r())+')',.8+.8*r())}})}
  let PA=[];   /* les bouffées du panache, cuites au premier passage */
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
      const g=cl(.34+p*.95);c.save();c.lineCap='round';c.lineJoin='round';VP_.forEach((q,i)=>{const l=VL[i]*g*(.86+.14*Math.sin(i*3)),b=.5+.5*Math.sin(t*1.5-i*.9);coulC(c,VEI[i],l,[4.6,5.8,3.6,6.2,3.8][i]*(.9+.12*b),reduce?0:t,i+2,150,170+360*g)});c.restore();
      /* bombes de lave : quelques gerbes courtes */
      if(!reduce)for(let i=0;i<10;i++){const u=((t*.42+i*.317)%1),vx=((i*53)%90)-45,x=446+vx*u,y=158-(60+(i*29)%50)*Math.sin(u*2.6)*.9+u*u*26,s=(1-u)*8;LB.matiere.flammeche(c,x,y,Math.atan2((60+(i*29)%50)*2.34*Math.cos(u*2.6)-u*52,-vx),s,i,t)}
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
  /* la vraie Fonderie (décor de la phase II), en veilleuse : seuls le lac et la gueule du four rougeoient ; une suite de dessins */
  const FOND_ARCHE=[c=>{c.save();c.clip(new Path2D(AR+'Z'));rect(c,440,360,260,140,'#1c0c22');c.save();const s=.262;c.translate(566-590*s,489-474*s);c.scale(s,s)},...FDN.FONDS,c=>{c.restore();
    c.fillStyle='rgba(20,7,32,.42)';c.fillRect(440,360,260,140);c.fillStyle=lg(c,0,368,0,480,[[0,'rgba(12,4,26,.75)'],[.5,'rgba(12,4,26,.2)'],[1,'rgba(12,4,26,0)']]);c.fillRect(440,360,260,140);
    /* épaisseur de la voûte : ses pierres, à peine tièdes à gauche, chaudes à droite */
    {const q=rnd(33);c.strokeStyle='#241014';c.lineWidth=17;c.stroke(new Path2D(AR));c.save();c.scale(1/Z3,1/Z3);pierresArc(c,q,23,-8.4,-.4,u=>.3+.34*Math.pow(u,1.3),BRP.FEU);c.restore();for(let i=0;i<8;i++){c.strokeStyle='rgba(255,132,64,.055)';c.lineWidth=6+i*7;c.stroke(new Path2D(AR))}}c.restore()}];
  /* le village et sa route : maisons, lampadaires et vie dans le kit (CK.logis, CK.fanal, CK.route, CK.vie), partagés avec l'outro */
  /* le village : chaque maison a son terrain (bord gauche, pied, largeur, graine, côté du long mur) ; aucune n'en touche une autre, et plus elle est haute dans l'image, plus elle est petite */
  const VILLAGE=[[138,417,31,3,1],[205,398,28,5,-1],[222,467,44,8,1],[258,381,25,11,1],[301,365,22,14,-1],[-62,484,52,21,1],[20,457,45,23,1],[259,423,32,26,-1],[96,445,40,29,-1],[284,467,43,33,-1],[314,417,31,37,1]];
  /* les deux rives de la gorge, même roche vue de près (VALLEE.paroi). À droite, la montagne du Clocher : le contour de celle de la fin (BRP.SOM), dans la lumière du soir, et l'épaulement où le pont s'appuie */
  const RIVE={ns:'#54406f',nm6:'#9a80a6',nl:'#e2c6ca',roc:['#2b1a3a','#604566','#aa8090']},nuitGorge=(c,x,w,a)=>{c.fillStyle=lg(c,0,380,0,530,[[0,'rgba(38,18,58,0)'],[.5,'rgba(38,18,58,'+a*.5+')'],[1,'rgba(30,13,48,'+a+')']]);c.fillRect(x,360,w,290)};
  const dansR=(c,P,fn)=>{c.save();c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath();c.clip();fn();c.restore()};
  function montagne(c){const S=([u,v])=>[932-u*1.32,218+v*1.32],P=[[676,640],[690,500],[712,452],[743,384],[744,346],[770,342],...BRP.SOM.D.filter(p=>p[1]<91).reverse().map(S),...BRP.SOM.G.filter(p=>p[1]<151).map(S),[1160,640]];
    dansR(c,P,()=>BRP.sommet(c,932,218,1.32,1,-1,{sh:RIVE.roc[0],mo:RIVE.roc[1],lit:RIVE.roc[2],ns:RIVE.ns,nm6:RIVE.nm6,nl:RIVE.nl,rim:'rgba(255,230,220,.6)'}));const ax=y=>932-6*Math.sin(y/17)-(y-219)*.04,crete=(x,y)=>{const u=(x-ax(y))/(34+(y-215)*.95)*3.4+.35*Math.sin(y/41)+7,f=u-Math.floor(u);return f<.42?f/.42:(1-f)/.58},pile=x=>cl(1-(x-748)/34),bas=y=>cl((y-219)/300);
    paroi(c,P,(x,y)=>{const l=34+(y-215)*.95,s=(x-ax(y))/l;return lp(.74,.24,cl(.5+s*2.2))+(s<0?.08*Math.sin(s*9):.1*Math.sin(s*8+1))-.3*bas(y)-.3*pile(x)*(y>350?1:0)},(x,y)=>.98-.62*Math.pow(bas(y),1.15)-(y>350?.75*pile(x):0),RIVE,61,{pas:12,ax:932,crete,al:.62,n:[24,20,20]});dansR(c,P,()=>nuitGorge(c,670,500,.62))}
  /* à gauche, sous le village : à contre-jour, peu de neige */
  function rive(c){const P=[[398,349],[388,372],[378,404],[362,434],[343,462],[330,486],[318,512],[312,560],[312,640],[470,640],[462,496],[440,446],[412,372],[408,352]];
    paroi(c,P,(x,y)=>.52-.24*cl((x-330)/110)-.12*cl((y-360)/170),(x,y)=>.42-.34*cl((x-350)/70),RIVE,29,{pas:9,ax:300,n:[7,8,9]});dansR(c,P,()=>nuitGorge(c,300,190,.5));
    /* le bord du pré : la terre, puis l'herbe qui déborde */const r=rnd(8),B=[];for(let i=0;i<7;i++)for(let u=0;u<1;u+=.25)B.push([lp(P[i][0],P[i+1][0],u),lp(P[i][1],P[i+1][1],u)]);const bord=(a,b,col)=>poly(c,[...B.map(([x,y])=>[x-4.5,y-3]),...B.slice().reverse().map(([x,y],i)=>[x+a+b*r(),y+1+3*r()])],col);bord(2.5,4,'#2c1a38');bord(0,4,'#4b3357');bord(-3,2.4,'#5f4363')}
  /* flancs de la gorge, route, villages, Clocher : une suite de dessins */
  const VALLEE2=()=>{const G=new Path2D('M-190 462L-80 462Q60 448 150 420Q250 382 330 354L398 346L412 372Q404 410 440 446Q462 496 470 640H-190Z');
    const gorge=new Path2D('M380 366Q430 392 456 470L460 640H716L716 470Q716 396 780 366Z');return[c=>{c.save();c.clip(gorge);c.fillStyle=lg(c,0,366,0,560,[[0,'#7a4a68'],[.45,'#3c2048'],[1,'#160b26']]);c.fillRect(370,360,420,290);c.restore()},
    montagne,c=>{
    /* dessus herbeux : ruban clair qui suit la crête */
    c.save();c.clip(G);c.strokeStyle='#6f4c6c';c.lineWidth=26;c.stroke(G);c.strokeStyle='#a87a86';c.lineWidth=2.4;c.stroke(G);c.restore();
    /* pentes de prairie à gauche, où vivent les villages */
    const pente=CK.crete(c,[[-190,476],[-60,462],[60,448],[150,432],[240,408],[330,372],[396,356],[404,372],[380,420],[330,470]],['#7a5270','#563a5e','#3f2a50'],91,-1,640,'rgba(255,214,200,.45)');pre(c,G,[-190,350,470,500],150,61,.62);pre(c,pente,[-190,390,440,520],220,62,.8)},rive,c=>{
    /* quelques sapins sur la crête, derrière la route du Clocher */
    CK.foret(c,762,800,342,15,13,75,-1,'#2c1b42','rgba(206,152,152,.55)');
    c.lineCap='round';c.lineJoin='round';
    CK.route(c,[[-190,500],[-60,508],[30,482],[86,460],[150,450],[214,442],[196,428],[180,412],[232,400],[262,392],[318,368],[352,352],[400,351]],15,5.6,41);CK.route(c,[[750,351],[794,348],[822,331],[850,315],[842,304],[832,291],[858,279],[886,266],[880,254],[876,243],[898,232],[912,225],[922,217]],5.6,3.4,43);
    },c=>{/* les lampadaires au bord de la route : flaque chaude au sol, plus petits en s'éloignant */
    [[340,357,.105,-1],[243,391,.115,1],[180,428,.13,1],[82,455,.145,1],[806,335,.105,1],[862,272,.095,1]].forEach(([x,y,k,g])=>CK.fanal(c,x,y,k,g));
    /* le Clocher : tour de garde en pierre, la congère à son pied, baie allumée en couleur */
    c.save();c.translate(932,218);congere(c);c.restore();c.save();c.translate(932,219);c.scale(1/3,1/3);clocher(c);c.restore();
    pins(c,-190,60,452,40,16,71,-1)}]};
  /* les pieds du pont pris dans la roche : des blocs encastrés devant le bord de chaque pile, leur neige, et l'ombre du pont sur la rive de droite */
  function culees(c){const r=rnd(77);c.save();c.beginPath();c.rect(752,366,60,140);c.clip();for(let i=0;i<6;i++){c.fillStyle='rgba(20,9,36,.13)';poly(c,[[752,366],[757+i*4,366],[764+i*6,430],[760+i*7,500],[752,500]],'rgba(20,9,36,.13)')}c.restore();
    /* la roche monte contre la pile et mord sur son bord */
    for(const [P,sd,k] of [[[[756,364],[753,379],[758,391],[750,402],[753,416],[745,427],[749,441],[739,452],[744,466],[731,475],[734,488],[722,494],[718,506],[722,518],[712,530],[708,548],[812,548],[812,476],[803,452],[806,434],[794,418],[796,402],[784,392],[781,378],[770,371]],71,.3],[[[391,366],[395,380],[390,394],[398,406],[394,420],[403,432],[399,447],[409,457],[405,470],[418,479],[414,490],[426,495],[434,506],[430,518],[442,530],[446,548],[340,548],[340,500],[366,440],[378,410],[384,384]],73,.36]]){
      const d=sd===71?-1:1;/* l'ombre de la roche sur la pile, qui se perd */for(let j=5;j>0;j--){c.save();c.translate(d*j*1.1,j*.5);c.fillStyle='rgba(16,7,30,.15)';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.fill();c.restore()}
      paroi(c,P,(x,y)=>k+.16*Math.sin(y/9+x/14)-.14*cl((y-380)/120),()=>.14,RIVE,sd,{pas:8,ax:sd===71?0:900,n:[7,3,6]});
      /* le bord rentre dans l'ombre */dansR(c,P,()=>{c.lineJoin='round';for(const [w,a] of [[7,.12],[4,.16],[1.8,.22]]){c.strokeStyle='rgba(16,7,30,'+a+')';c.lineWidth=w;c.beginPath();P.slice(0,12).forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.stroke()}})}
    /* fondue dans la rive : même nuit, bords perdus */c.globalCompositeOperation='source-atop';nuitGorge(c,330,500,.6);c.globalCompositeOperation='destination-out';for(const [a,b,x,y,w,h] of [[774,808,770,340,60,230],[380,352,330,340,52,230]]){c.fillStyle=lg(c,a,0,b,0,[[0,'rgba(0,0,0,0)'],[1,'#000']]);c.fillRect(x,y,w,h)}c.fillStyle=lg(c,0,498,0,536,[[0,'rgba(0,0,0,0)'],[1,'#000']]);c.fillRect(320,498,520,60);c.globalCompositeOperation='source-over';
    /* quelques pierres du pont, prises dans la roche */const O=BRP.O('#22142e','#573c5e','#a87e8c');for(const [x,y,z,a] of [[741,489,8,.2],[757,482,6,-.3],[751,493,5,.4],[408,490,8,-.2],[394,483,6,.3]]){c.fillStyle='rgba(16,7,30,.42)';c.beginPath();c.ellipse(x+1.5,y+1,z*1.4,z*.4,0,0,TAU);c.fill();BRP.morceau(c,r,x,y,BRP.moellon(r,z,z*.6),z*.9,[a*2,0,a],-1,O,0,0)}
    for(let i=0;i<22;i++){const s=i%2,x=s?742+34*r():380+34*r(),y=486+8*r(),z=1+2.2*r();poly(c,[[x-z,y],[x-z*.4,y-z],[x+z*.6,y-z*.7],[x+z,y]],['#33203f','#5b4060','#7d5d74'][r()*3|0])}}
  function iVal(c,p,t){CK.scene('i2');const u=ez((p-.46)/.5),z=lp(1,3.1,u),fx=lp(480,566,u),fy=lp(270,376,u);
    CK.plan(c,lp(1,1.5,u),fx,fy,.4,c=>{CK.put(c,'ciel',[XA,-70,XB,440],c=>{c.fillStyle=lg(c,0,-40,0,400,[[0,'#0d1336'],[.36,'#2b2958'],[.64,'#674370'],[.86,'#b06d72'],[1,'#dc9c84']]);c.fillRect(XA,-70,XB-XA,520);CK.brosse(c,-20,400,'rgba(110,120,214,.03)','rgba(255,170,150,.03)');CK.etoiles(c,170,9,260);colGlow(c,L2[0],L2[1],L2[2]*1.9,'224,150,140',.2);lune1(c,L2);nue(c,520,166,340,32,12,'198,142,146','88,58,108');nue(c,30,206,300,32,22,'214,160,154','104,68,112');nue(c,1010,96,240,26,31,'144,102,130','66,48,96')});CK.scint(c,t,22,8,150)});
    CK.plan(c,lp(1,2,u),fx,fy,.8,c=>CK.put(c,'loin',[XA,200,XB,490],c=>{const C={sh:'#745078',mo:'#8e6884',lit:'#c4919a',ns:'#7c6294',nm6:'#ba9eba',nl:'#f3dcda',rim:'rgba(255,232,222,.8)'};[[-120,268,320,3],[70,214,360,7],[10,276,220,9],[190,262,280,11],[323,205,165,13,317],[470,258,300,17],[560,222,400,27],[660,276,260,19],[790,250,300,5],[900,284,260,15],[1080,236,380,23]].forEach(([x,y,w,s,plat])=>{if(!plat)return BRP.mont(c,x,y,w,440-y,s,L2,C,.3);
          /* la montagne de la citadelle : coupée en plateau ; sa neige est celle de ses voisines, mêmes faces, descendue plus bas en dents inégales */c.save();c.beginPath();c.rect(0,plat,700,200);c.clip();BRP.mont(c,x,y,w,440-y,s,L2,C,.46);c.restore()});CK.voile(c,268,372,'232,160,148',.78);
        CITA.loin(c,{x:318,y:318,s:.44,jour:-1,neige:C,air:'170,116,152',a:.26});
        CK.crete(c,CK.onde(67,XA,XB,336,15,80),['#a5748a','#6f4b72','#543860'],67,-1,492);CK.foret(c,XA,XB,x=>346+6*Math.sin(x*.03),17,10,81,-1,'#523660','rgba(220,166,162,.5)');CK.voile(c,340,470,'190,126,140',.7)}));
    c.save();cam(c,z,fx,fy);
    CK.put(c,'gorge',[XA,56,XB,640],[...VALLEE2(),c=>{VI=VILLAGE.map(m=>CK.logis(c,...m))}]);
    if(VI)CK.vie(c,VI,t);
    CK.put(c,'pont',[384,300,760,496],[...FOND_ARCHE,pontV],lp(1,2.4,LB.dpr>1.6?.6:1));CK.put(c,'culees',[336,358,816,550],culees,lp(1,2.4,LB.dpr>1.6?.6:1));
    /* la braise remonte sous l'arche : le lac et le four respirent */
    const f=ez((p-.45)/.4);c.save();c.clip(new Path2D(AR+'Z'));c.fillStyle='rgba(14,5,26,'+.55*(1-f)+')';c.fillRect(440,360,260,140);for(let i=0;i<5;i++){const y=474+i*3,w=18+i*8+6*Math.sin(t*2+i);c.globalAlpha=(.3+.4*f)*(.6+.4*Math.sin(t*1.7+i*2));c.fillStyle='#ffe0a0';c.beginPath();c.ellipse(607+Math.sin(t+i)*3,y,w*.4,.8,0,0,TAU);c.fill()}c.globalAlpha=1;
      if(!reduce)for(let i=0;i<14;i++){const q=(t*(.12+(i%4)*.03)+i*.171)%1,x=490+(i*67)%170+Math.sin(q*9+i)*5,y=484-q*96,r=(1-q)*1.5*f;if(r>.2)poly(c,[[x,y-r*2],[x+r,y],[x,y+r],[x-r,y]],i%3?'#ff9a45':'#ffe8a4')}c.restore();
    c.restore();
    c.save();cam(c,z,fx,fy);CK.put(c,'pied',[404,452,748,640],c=>{const Q=[['#6d3f58','#e08e70','rgba(70,34,62,.5)',512,1],['#4b2d50','#a86a72','rgba(48,24,58,.5)',538,2],['#352246','#744a66','rgba(30,16,46,.5)',566,3]];/* la roche y descend en gradins cassés, jamais d'un trait */const BR=[[452,480],[461,484],[458,492],[466,497],[455,503],[459,512],[447,517],[452,527],[441,534],[446,546],[434,556],[440,640],[712,640],[718,560],[705,549],[711,537],[698,529],[704,518],[692,512],[697,503],[684,496],[688,488],[678,483],[692,480],[680,474],[470,474]];c.save();c.beginPath();BR.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.clip();Q.forEach(([a,b,d,y,k])=>{const v=h=>[1,3,5].map(j=>parseInt(h.slice(j,j+2),16)).join(',');c.fillStyle=lg(c,0,y-4,0,y+14,[[0,'rgba('+v(a)+',0)'],[1,a]]);c.fillRect(430,y-4,300,208);for(let x=450,i=0;x<730;x+=90,i++)nue(c,x+(i%2)*14,y-22+(i%2)*6,170,24,k*20+i,v(b),v(a))});
      /* le creux au ras de la roche reste dans la nuit */c.beginPath();c.rect(404,487,344,160);c.clip();c.lineJoin='round';for(let w=48;w>2;w-=3){c.strokeStyle='rgba(36,17,52,.085)';c.lineWidth=w;for(const [i,j] of [[1,12],[13,24]]){c.beginPath();BR.slice(i-1,j-1).forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.stroke()}}c.restore();
      /* des bancs de nuages débordent sur les gradins */for(const [x,y,w,h,sd,al] of [[424,499,74,11,71,.75],[410,521,96,14,72,.8],[654,497,76,11,73,.75],[646,520,98,14,74,.8]]){c.globalAlpha=al;nue(c,x,y,w,h,sd,'178,112,118','84,46,76');c.globalAlpha=1}
      c.globalCompositeOperation='destination-out';for(const [a,b,x] of [[438,408,400],[714,744,712]]){c.fillStyle=lg(c,a,0,b,0,[[0,'rgba(0,0,0,0)'],[1,'#000']]);c.fillRect(x,452,40,190)}c.globalCompositeOperation='source-over';
      /* la brume passe devant le pied des deux rives */for(const [x,y,l,h,a,col] of [[449,505,40,7,.3,'190,118,122'],[438,523,34,9,.34,'140,84,108'],[456,532,48,8,.3,'176,108,118'],[701,503,42,7,.3,'190,118,122'],[714,522,34,9,.34,'140,84,108'],[694,533,48,8,.3,'176,108,118']]){c.save();c.translate(x,y);c.scale(l,h);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.5,'rgba('+col+','+a*.55+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}});c.restore();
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
  /* maillon de fonte : le maillon de la chaîne commune, vu de près ; rouille peinte en taches, liseré de braise ; de face ou de chant ; cass : rompu, 1 la moitié qui reste à la chaîne, 2 celle qui s'en détache */
  function maillon(chant,cass){return LB.cacheLayer(200,140,c=>{c.translate(100,70);const K=LB.chaine.de('#4d3458','#c9b6e0'),w=chant?38:27,p=chant?K.champ(72,-.84,.84):new Path2D(cass===1?'M12 -36H-32A36 36 0 0 0 -32 36H10':cass?'M34 -35A36 36 0 0 1 42 33':'M-32 -36H32A36 36 0 0 1 32 36H-32A36 36 0 0 1 -32 -36Z');
      K.ferP(c,p,w,.44,0,1,1);c.save();c.globalCompositeOperation='source-atop';const r=LB.da.rn(chant?5:cass?9:3);
      for(let i=0;i<11;i++){const x=-84+r()*168,y=(chant?-20+r()*40:-52+r()*104),R=4+r()*9;for(let k=0;k<3;k++){const X=x+(r()-.5)*R*1.6,Y=y+(r()-.5)*R,q=R*(.35+.5*r());c.fillStyle=['rgba(120,52,38,.42)','rgba(158,84,50,.34)','rgba(52,20,24,.4)'][k];c.beginPath();for(let a=0;a<9;a++){const g=a/9*6.283,m=q*(.55+.8*r());a?c.lineTo(X+Math.cos(g)*m*1.5,Y+Math.sin(g)*m*.8):c.moveTo(X+m*1.5,Y)}c.fill()}}
      /* la braise d'en bas prend le ventre du fer */const g=c.createLinearGradient(0,-6,0,56);g.addColorStop(0,'rgba(255,110,60,0)');g.addColorStop(1,'rgba(255,128,70,.28)');c.fillStyle=g;c.fillRect(-100,-70,200,140);c.restore();
      c.save();c.lineCap='round';c.translate(0,w*.34);c.strokeStyle='rgba(240,104,54,.85)';c.lineWidth=w*.2;c.stroke(p);c.translate(0,w*.04);c.strokeStyle='#ffb06c';c.lineWidth=w*.07;c.stroke(p);c.restore();
      /* la section rompue : un fer grenu, encore rouge au cœur */if(cass)[[12,-36,1],[10,36,1],[34,-35,-1],[42,33,-1]].forEach(([x,y,s],i)=>{if((s>0)!==(cass===1))return;const q=LB.da.rn(i+31),P=[];for(let a=0;a<14;a++){const g=a/14*TAU,m=.82+.3*q();P.push([x+s*2+Math.cos(g)*5.4*m,y+Math.sin(g)*13.4*m])}poly(c,P,'#3a2238');c.save();c.clip(tr(P));for(let k=0;k<16;k++){const u=x+s*2+(q()-.5)*11,v=y+(q()-.5)*25,z=1.6+2.4*q();poly(c,[[u-z,v],[u,v-z],[u+z,v+z*.4]],q()<.5?'#6d4a62':'#24142c')}const G=c.createRadialGradient(x+s*2,y,0,x+s*2,y,12);G.addColorStop(0,'rgba(255,196,110,.95)');G.addColorStop(.45,'rgba(240,104,44,.75)');G.addColorStop(1,'rgba(160,40,24,.1)');c.fillStyle=G;c.fillRect(x-14,y-16,32,32);c.restore()})},{k:LB.dpr*1.05})}
  /* le fer qui va lâcher : il rougit à deux endroits (chaud), puis s'étire et s'amincit (file) */
  const FENDS=[[20,-36],[20,36]],chauffe=(m,file)=>LB.cacheLayer(200,140,c=>{c.drawImage(m,0,0,200,140);c.translate(100,70);if(file){c.globalCompositeOperation='destination-out';for(const [x,y] of FENDS)for(const s of [-1,1]){c.beginPath();c.ellipse(x,y+s*18.5,12,8.5,0,0,TAU);c.fill()}}c.globalCompositeOperation='source-atop';for(const [x,y] of FENDS){const g=c.createRadialGradient(x,y,0,x,y,34);g.addColorStop(0,file?'rgba(255,238,178,1)':'rgba(255,150,64,.95)');g.addColorStop(.22,file?'rgba(255,176,74,.95)':'rgba(240,96,40,.85)');g.addColorStop(.55,'rgba(196,52,28,.6)');g.addColorStop(1,'rgba(120,24,24,0)');c.fillStyle=g;c.fillRect(x-36,y-36,72,72)}},{k:LB.dpr*1.05}),
  /* le bout de fer qui saute : pris dans le maillon lui-même, cassé des deux côtés, rouge à ses cassures seulement */
  bout=(m,j)=>LB.cacheLayer(44,44,c=>{const [x,y]=FENDS[j];c.translate(22-x,22-y);c.clip(tr([[x-12,y-20],[x-7,y-7],[x-14,y+1],[x-6,y+6],[x-9,y+20],[x+5,y+20],[x+13,y+5],[x+6,y-2],[x+9,y-20]]));c.drawImage(m,-100,-70,200,140);c.globalCompositeOperation='source-atop';for(const s of [-1,1]){const g=c.createLinearGradient(x+s*13,0,x+s*3,0);g.addColorStop(0,'rgba(255,196,96,.95)');g.addColorStop(.4,'rgba(226,82,34,.75)');g.addColorStop(1,'rgba(150,30,24,0)');c.fillStyle=g;c.fillRect(x-22,y-22,44,44)}},{k:LB.dpr*1.05});
  const K4=()=>{const s=CK.S();if(!s.m0){s.m0=maillon(0,0);s.mc=chauffe(s.m0,0);s.mf=chauffe(s.m0,1);s.b0=bout(s.m0,0);s.b1=bout(s.m0,1);s.m1=maillon(1,0);s.m2=maillon(0,1);s.m3=maillon(0,2)}return s};
  const tireM=(c,e,x,y,a,k)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.drawImage(e,-100,-70,200,140);c.restore()};
  const DUST=()=>{CK.bouffee('d1','#94697c','#cb9c9c','rgba(84,52,80,.5)',0,-1,5);CK.bouffee('d2','#7a5470','#a97c88','rgba(62,38,70,.5)',0,-1,9);CK.bouffee('fu','#6a3448','#96505a','rgba(60,26,50,.6)','rgba(232,104,56,.8)',1,13)};
  const GOUFFRE=[c=>{c.save();c.translate(480-600*1.7,300-300*1.7);c.scale(1.7,1.7)},...FDN.FONDS,c=>c.restore()];   /* le même contexte d'un dessin au suivant : chacun hérite des réglages du précédent, comme dans FDN.fond */
  /* ------------------------------------------------ les cinq plans animés (planche docs/planches/c1-intro.html, décision docs/decisions/2026-12-23-c1-intro-outro.md) ------------------------------------------------
     Mêmes textes, durées et instants forts qu'avant : la bande-son est un seul fichier. Corps : COLOSSE.vif et piste (27-fins-kit.js). Repère du Colosse : pieds au repos, dalles à 0. */
  /* calques de l'ombre du Colosse, créés à la demande */
  let OL=null,OS=null,OR=null;
const PLANS=(()=>{const PI=Math.PI,sin=Math.sin,cos=Math.cos,X=LB.fx,choc=(t,a,d)=>t>=a&&t<a+d?1-(t-a)/d:0;
 const secoue=(c,t,s)=>{if(!reduce&&s>0&&LB.access.get('shake'))c.translate(sin(t*83)*s*.6,cos(t*71)*s)};
 /* grains de poussière et gravats qui sautent quand le sol tremble ; L : [instant, force] */
 function sautille(c,L,t,x0,x1,y,n,sd){const r=rnd(sd);for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),dy=r()*26,q=1.3+r()*2.4,o=.5+r(),a0=r()*3,k=r()>.5;let h=0,a=a0;for(const [t0,f] of L){const u=t-t0-.05*r();if(u<0||u>.6)continue;const v=(66*u*o-300*u*u)*f;if(v>h)h=v;a+=u*9*o}
   c.save();c.translate(x,y+dy-h);c.rotate(a);poly(c,[[-q,q*.6],[-q*.6,-q*.7],[q*.5,-q*.8],[q,q*.5]],k?'#3a2440':'#6a4660');c.restore()}}
 /* ---- 1 : la montagne tressaille, son flanc s'ouvre, elle crache ---- */
 const M1={fend:1.5,gerbe:2.5,vol:1.7};
 const FL1=[[536,246],[548,278],[540,304],[566,334],[574,366],[600,396],[612,440]],BR1=[[566,334],[590,344],[604,364],[634,384]];
 const MONT_L=['#1c0f30','#5d4064','#e0b2ae'];const ROCHE={pal:['#24143a','#6b4a68','#cf9c9c'],lis:'255,216,206',nuit:'16,6,34'};
 function mont(c,p,t,lt){const z=1.02+.14*ez(p),fy=300-28*p,s=choc(lt,M1.fend,.7)*7+choc(lt,M1.gerbe,.6)*4;c.save();secoue(c,t,s);iMont(c,p,t);
  CK.plan(c,z,480,fy,1,c=>{const o=ez((lt-M1.fend)/1.6),r=rnd(12);
   /* la fente court vers le bas, la lave y suit ; les blocs qu'elle détache roulent */
   if(o>0){for(const [Q,w,sd] of [[BR1,3.4,8],[FL1,6.4,3]]){const q=Q===FL1?o:ez((lt-M1.fend-.8)/1);if(q<=.02)continue;/* une seule ligne brisée pour tout : l'ouverture, son feu, ses lèvres */const Z=Q._c||(Q._c=LB.fx.casse(pasC(Q).filter((p,i)=>i%3===0).map(p=>[p[0],p[1]]),9,2.6,sd).map(p=>[p[0],p[1]])),L=pasC(Z),T_=VEI_L(L),l=T_*q,C=L.filter((p,i)=>i%2===0&&p[4]<=l+1);if(C.length<3)continue;
    const ou=w*(.4+.6*q),lar=u=>ou*(u<.16?.35+u*4:1-.9*Math.pow((u-.16)/.84,1.4))*(.75+.6*LAVES.bruit(u*9,sd,64));
    LB.matiere.lueur(c,L[L.length>>1][0],L[L.length>>1][1],70*q*w/6,'240,96,44',.3*q);
    /* les lèvres : la croûte du flanc soulevée des deux côtés, en pans inégaux ; leur base est le bord même du trou */for(const cote of [-1,1]){let s0=0,i=0;while(s0<l-4){const pa=8+13*HZC(i,sd+35+cote),s1=Math.min(l,s0+pa),f=s=>L[Math.min(L.length-1,Math.floor(s/T_*(L.length-1)))],a=f(s0),b=f(s1),m=f((s0+s1)/2+(HZC(i,sd+36)-.5)*pa*.5),h=(3+7*HZC(i,sd+37+cote))*w/6.4*(1-.6*s0/T_)*Math.min(1,(l-s0)/20),P=(p,k)=>[p[0]+p[2]*cote*k,p[1]+p[3]*cote*k-(k>lar(p[4]/l)?h*.28:0)],A=P(a,lar(a[4]/l)*.9),B_=P(b,lar(b[4]/l)*.9),M=P(m,lar(m[4]/l)+h),N_=P(b,lar(b[4]/l)+h*.45),clair=(M[1]<(A[1]+B_[1])/2);
      poly(c,[A,M,N_,B_],BRP.ton(MONT_L,clair?.78+.16*HZC(i,sd+38):.2+.14*HZC(i,sd+38)));poly(c,[A,M,[lp(A[0],B_[0],.55),lp(A[1],B_[1],.55)]],BRP.ton(MONT_L,clair?.94:.4));if(clair)ligne(c,[A,M,N_],'rgba(255,224,208,.6)',.8);s0=s1-1;i++}}
    /* le trou, sa paroi rougie, et le feu tout au fond */LB.fx.fente(c,C,(_,u)=>lar(u)*1.25,['#14081a','#8a3426','rgba(255,196,150,.35)'],sd,1);
    coulC(c,Z,l*.95,ou*.62,t,sd+20,L[0][1]-10,L[L.length-1][1]+30);
    /* trois blocs seulement ont roulé à côté */for(let i=0;i<3;i++){const s_=T_*(.16+.27*i),k=ez((l-s_)/22);if(k<=0)continue;const p=L[Math.min(L.length-1,Math.floor(s_/T_*(L.length-1)))],co=i%2?1:-1,h=ou*2.1+4;LB.pierre.vole(c,i*3+sd,p[0]+p[2]*h*co,p[1]+p[3]*h*co,i*2.4,(6-i)*w/6.4*k,ROCHE)}}
    if(!reduce){for(let i=0;i<26;i++){const t0=M1.fend+r()*1.5,k=r(),q=r(),u=(lt-t0)/(1.3+k);if(u<=0||u>=1)continue;const j=Math.min(5,q*6|0),x=FL1[j][0]+(q-.3)*30+u*(46+70*k)*(i%4?1:-.8),y=FL1[j][1]+u*u*150+u*30-Math.abs(sin(u*11+i))*12*(1-u),g=2+k*5;if(y>452)continue;LB.pierre.vole(c,i,x,y,u*12*(i%2?1:-1),g*1.2,FXN.PT.feu)}
     for(let i=0;i<12;i++){const u=(lt-M1.fend-.1-i*.12)/1.5;if(u<=0||u>=1)continue;const j=1+i%6,g=7+22*Math.sqrt(u);LB.matiere.paquets(c,FXN.PT.poudre,[[FL1[j][0]+26*u*(i%2?1:-.7),FL1[j][1]+10-24*u,g,i]],u,.8*(1-u)*Math.min(1,u*6))}}}
   /* la gerbe : la lave part du cratère en arcs, retombe sur les flancs et y coule encore */
   const g=lt-M1.gerbe;if(g>0&&!reduce){const f=ez(g/.35)*(1-.45*ez((g-1.6)/1.5));colGlow(c,446,150,150*f,'255,132,60',.34*f);
    /* la fontaine : le jet, ses arcs et ses gouttes sortent de derrière la lèvre du volcan */
    c.save();c.beginPath();/* ce qui retombe dehors passe derrière l'arête du flanc */c.moveTo(XA,-400);[...GV.A[0]].reverse().forEach(q=>c.lineTo(...q));BORD.forEach(q=>c.lineTo(...q));GV.A[GV.A.length-1].forEach(q=>c.lineTo(...q));c.lineTo(XB,-400);c.closePath();c.clip();
    LAVES.fontaine(c,446,184,g,152,84,f*(1-ez((g-3.2)/1.2)));
    c.restore();LB.matiere.lueur(c,446,176,62,'255,150,70',.34*f);
   }});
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
 function ombreMarche(c,x,y,t){const T=c.getTransform(),k=.215,q=Math.min(4,T.a*k*1.5),w=Math.ceil(190*q),h=Math.ceil(190*q);if(!OM)OM=[mk(760,760),mk(760,760)];   /* 760 = 190 × 4, la plus grande finesse : jamais retaillés pendant qu'il marche */
  const [A,B]=OM.map(e=>e.getContext('2d'));A.setTransform(1,0,0,1,0,0);A.clearRect(0,0,w,h);A.setTransform(-q,0,0,q,95*q,172*q);const r=LB.drawWatcher(A,0,0,'walk',t,{id:75,vit:150,glow:0,lit:0});
  const teint=(g,src,col)=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';if(src){g.clearRect(0,0,w,h);g.drawImage(src,0,0)}g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'};
  teint(B,OM[0],'#f0a88c');teint(A,null,'#1b1030');const X=x-95*k,Y=y-172*k,W_=190*k;c.globalAlpha=.6;c.drawImage(OM[1],0,0,w,h,X-.2,Y-.16,W_,W_);c.globalAlpha=1;c.drawImage(OM[0],0,0,w,h,X,Y,W_,W_);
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
 
 function forge(c){CK.put(c,'gouf',[XA,-40,XB,580],[...GOUFFRE,c=>{c.fillStyle='rgba(28,10,42,.5)';c.fillRect(XA,-40,XB-XA,620);c.fillStyle=lg(c,0,140,0,580,[[0,'rgba(210,84,60,0)'],[1,'rgba(244,116,62,.6)']]);c.fillRect(XA,140,XB-XA,440);
   const ro=(p_,sd,g)=>{c.save();const q=tr(p_);c.clip(q);CK.falaise(c,q,[g?XA:700,-40,460,630],sd,g?1:-1,['#24163a','#3a1a30','#2a1a40','#1f1234','rgba(196,88,66,.5)','rgba(150,130,190,.4)','rgba(255,170,130,.06)']);c.restore();ligne(c,p_.slice(1,-2),'rgba(255,146,96,.26)',1.4)};
   ro([[XA,-40],[118,-40],[92,60],[122,150],[64,250],[96,340],[40,450],[76,580],[XA,580]],31,1);ro([[XB,-40],[852,-40],[884,70],[846,160],[902,260],[868,350],[926,460],[890,580],[XB,580]],37,0)}])}
 /* fêlure à cheval sur une barre du maillon (repère du maillon) : k 0..1, trois branches */
 function felure(c,y,m,k){c.save();c.translate(20,y);c.scale(1,m);const h=15*cl(k*1.3),C=LB.fx.casse([[-2.5,-13],[1.5,-13+h],[-1,-13+h*1.7]],4,2.4,m>0?7:12);LB.fx.fente(c,C,(_,u)=>(1.1+1.7*k)*(1-.8*u),['#1c0a16','#7c2a1a','rgba(255,232,190,.8)'],3,1);c.restore()}
 /* ce que le fer crache en cédant : les étincelles communes ; u 0..1 */
 const gerbeF=(c,x,y,u,n,R,sd)=>{if(u<=0||u>=1)return;for(let i=0;i<n;i++){const v=u/(.45+.55*HZC(i,sd));if(v>=1)continue;const a=-PI/2+(HZC(i,sd+1)-.5)*4.4,s=R*(.5+1.1*HZC(i,sd+2)),e=v*(1.5-.5*v),X=x+cos(a)*s*e,Y=y+sin(a)*s*e+R*1.5*v*v;LB.matiere.flammeche(c,X,Y,Math.atan2(sin(a)*(1.5-v)+3*v,cos(a)*(1.5-v)),(3.5+6*HZC(i,sd+3)*HZC(i,sd+4))*(1-v*v),i,u)}};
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
  {const u=lt-2.02;if(u>0&&!reduce){const r=rnd(77);for(let i=0;i<70;i++){const q=(u-r()*.1)/.6,a=r(),e=r(),sd=i%2?1:-1;if(q<=0||q>=1)continue;const x=kx+sd*(30+430*a*(1-(1-q)*(1-q))),y=540-20*e-(40+330*e)*q*q,k=(1.5+2.6*e)*(1-q);LB.matiere.flammeche(c,x,y,-PI/2+sd*.7*(1-q),k*3.4,i,t)}
    for(let i=0;i<14;i++){const q=cl((u-r()*.06)/.55),a=r(),sd=i%2?1:-1;if(q<=0||q>=1)continue;LB.matiere.paquets(c,['#4a2440','#9a5450','#d08a70'],[[kx+sd*(60+400*a*q),556-60*q*a,26+34*q,i]],q,.6*(1-q))}}}
  /* la poussière tombe de la voûte à chaque secousse */
  if(!reduce)[T4.un+.05,...T4.fend,A4.casse].forEach((t0,j)=>{const r=rnd(61+j);for(let i=0;i<16;i++){const u=lt-t0-r()*.16,x=120+r()*720,v=120+r()*220,g=1.2+r()*3.4;if(u<=0||u>1)continue;const Y=-20+v*u+560*u*u;if(i%3)LB.matiere.paquets(c,FXN.PT.poudre,[[x,Y*.6,5+g*4*(.4+u),i]],u,.5*(1-u)*Math.min(1,u*8));else LB.pierre.vole(c,i,x,Y,u*(5+i),g*1.3,FXN.PT.feu)}});
  /* la chaîne : molle, elle zigzague ; tendue, elle est droite, vibre et s'allonge */
  const ux=cos(DIR4),uy=sin(DIR4),W=3,pas=88*KM,al=.05*mont,mou=1-f;
  const pose=(i)=>{const e=i>W?1:0,tr_=i===W?.5:0,d=pas*i*(1-.045*mou)+(e+tr_)*pas*al*1.6,vb=reduce||br?0:(f*1.6+trem*3.4*(souf?.2:1))*sin(t*92+i*2.1)*(i%2?1:-1)+choc(lt,T4.un+.05,.3)*7*sin(lt*60+i),z=mou*(i%2?1:-1)*5;return[AX4[0]+ux*d-uy*(vb+z),AX4[1]+uy*d+ux*(vb+z),DIR4+mou*(i%2?.11:-.11)]};
  const N=9,etat=[];for(let i=0;i<N;i++){let [x,y,a]=pose(i);
   if(br){const u=b;if(i<=W){const fo=(i+1)/(W+1),w=(.5*sin(cl(u/.26)*PI)*1.2+.2*sin(u*10)*Math.exp(-u*2.4))*fo,h=-64*fo*sin(cl(u/.34)*PI)*(1-.3*fo);const ec=.34*Math.max(0,sin(cl((lt-2.05)/.6)*PI));x-=170*w*fo+170*ec*fo;y+=h-40*ec*fo;a+=w*.9+ec}else{const v=u*(1.1+.12*(i-W));x+=70*v+(i%2?14:-10)*v;y+=70*v+1250*v*v;a+=v*(i%2?2.2:-1.7)}}etat[i]=[x,y,a]}
  /* maillons de face, puis ceux de chant qui les tiennent */
  for(const face of [1,0])for(let i=0;i<N;i++){if((i%2===1)!==!!face)continue;const [x,y,a]=etat[i];if(y>760)continue;
   if(i===W){const e=1+al*2.2*(br?0:1);c.save();c.translate(x,y);c.rotate(a);c.scale(KM*e,KM*(1-.05*mont*(br?0:1)));const k=T4.fend.reduce((q,t0,j)=>q+ez((lt-t0)/.06)/3,0),ch=ez((lt-T4.deux)/(T4.fend[1]-T4.deux)),fi=ez((lt-T4.fend[1])/.2);c.drawImage(br?s.m2:fi>=1?s.mf:s.m0,-100,-70,200,140);
     if(!br){if(ch>0&&fi<1){c.globalAlpha=ch;c.drawImage(s.mc,-100,-70,200,140);c.globalAlpha=1}if(k>.34){felure(c,36,1,k);felure(c,-36,-1,cl(k*1.2-.35))}}c.restore()}
   else tireM(c,face?s.m0:s.m1,x,y,a,KM)}
  /* la moitié détachée du maillon rompu tombe avec le bas de la chaîne, qu'elle tenait encore */
  if(br){const [x0,y0,a]=pose(W),v=b*1.16,y=y0+40*v+1250*v*v;if(y<760)tireM(c,s.m3,x0+88*v,y,a+v*1.9,KM)}
  /* chaque fêlure crache ; puis, à la rupture, un seul éclair et les morceaux */
  const m=etat[W],pt=[m[0]-36*KM,m[1]+20],pt2=[m[0]+36*KM,m[1]+20];
  if(!br){colGlow(c,m[0],m[1]+16,90,'255,140,60',.4*ez((lt-T4.fend[0])/.3));if(!reduce)T4.fend.forEach((t0,j)=>{const u=(lt-t0)/.5;if(u>0&&u<1)gerbeF(c,...(j===1?pt2:pt),u,16+8*j,90+45*j,80+j,90)})}
  else{const [x0,y0]=pose(W),q=[x0,y0+24];if(b<.42){if(b<.11)colGlow(c,q[0],q[1],260,'255,190,110',.9*(1-b/.11));LB.matiere.boom(c,q[0],q[1],b,78,{ton:'feu',dur:.42,seed:9,sansF:1})}
   const u=b/1.1;if(u<1&&!reduce){gerbeF(c,q[0],q[1],u,64,400,19,300);for(let i=0;i<2;i++){const sd=i?1:-1,x=q[0]+sd*(20+190*u)*(i?1:.7),y=q[1]+(i?26:-26)-(i?150:230)*u+620*u*u,z=(i?.8:.6)*KM;c.save();c.translate(x,y);c.rotate(DIR4+sd*b*(i?7:9));c.scale(z,z);c.drawImage(i?s.b1:s.b0,-22,-22,44,44);c.restore()}}}
  c.restore()}
 /* ---- 4 b : ses griffes passent le parapet, il se hisse, regarde la lumière, puis bondit par-dessus le pont ---- */
 const ZH=[-104,-58],ZN=[104,-58],I=A4.impact;
 /* accroché au mur, sa queue pend sous lui : rien n'en dépasse du parapet avant le bond */const QB4=[96,30,66,96,112,150];
 const C4B=piste([[0,{...BASE,F:[-46,-16,-.7],P:[58,-10,-.8],b:-.05,v:-.06,a:-.08,te:.2,ry:300,rx:0,q:QB4,HW:[-98,90],NW:[100,90],wH:1,wN:1,ho:1,hg:0,no:1,hs:-1,ns:1,bt:[-60,30],bs:10,pL:.9,pR:.9,wL:.5,wR:.5,yeux:.9,feu:1.1,foy:1}],
  /* une main, puis l'autre : elle monte, plane un instant, s'abat */
  [A4.pont+.5,{ry:290,HW:[-90,70]}],[A4.g1-.24,{HW:[-92,-118],ry:236}],[A4.g1-.12,{HW:[-96,-124]}],[A4.g1,{HW:ZH},'i'],[A4.g1+.06,{ry:226,b:-.05,te:.42},'o'],[A4.g1+.2,{ry:238}],[A4.g2-.42,{NW:[92,70],ry:236}],[A4.g2-.14,{NW:[96,-126],ry:220}],[A4.g2,{NW:ZN},'i'],[A4.g2+.08,{ry:212},'o'],
  /* le poids tire sur les bras, puis il se hisse : les cornes, les yeux */
  [A4.hisse,{ry:236,b:-.06,te:.42}],[A4.hisse+.5,{ry:112,b:-.03,v:-.03,a:-.04,te:.08}],[5.28,{ry:92,te:0,yeux:.9}],[5.42,{ry:95,te:-.14,ja:5,yeux:1}],[5.64,{ry:140,b:-.02,te:.1,ja:0}],[A4.bond,{q:QB4,ry:44,b:-.08,v:-.07,a:-.1,te:.2,ja:8,HW:ZH,NW:ZN,wH:1,wN:1,wL:.3,wR:.3,pL:.7,pR:.7}],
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
  return LB.cine.create({key:'intro',amorce:[[0,0],[0,3],[1,0],[1,5],[2,0],[2,5],[3,0],[3,1.25],[3,1.5],[3,1.55],[3,1.6],[3,1.65],[3,1.7],[3,1.8],[3,2.7],[3,2.9],[3,5],[3,6.85],[3,8],[4,0],[4,4],[4,6]],onStart:()=>SON.start(),onEnd:()=>{SON.stop();DA.libere();LB.da.free()},scenes:SC.map((s,i)=>Object.assign({draw:(p,t,lt,st,c)=>{DA.plans[i](c,p,t,lt);
    if(st&&st.lien&&i===SC.length-1&&lt>SUITE_T.lien[2]-SUITE_T.copie)SUITE.prend(x=>DA.plans[i](x,p,t,lt))}},s))});
})();
