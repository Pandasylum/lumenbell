/* ---------- cinématique d'introduction (cadre commun LB.cine, shared/js/24-cine.js ; drapeau « vue » lb-ch1-intro) ----------
   Décors redessinés le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; mêmes cinq plans, mêmes durées, même chorégraphie (décision 2026-11-28-ch1-intro-outro.md).
   Vrais décors du jeu (pont de la phase I : pFar, pBridge, BRD ; Fonderie : FDN.fond), vrai Colosse (COLOSSE.draw), vrai Veilleur. Matières : KT (23), calques et villages : CK (78).
   Calques de l'ombre du Colosse créés à la demande ; tout est rendu en fin de scène (DA.libere). */
const DA=(()=>{
  const {TAU,rnd,B,lg,rect,poly}=DK,{tr,ligne,mur,pic,coussin,lune}=KT,{cumulus,banc,vign}=LB.da,{cl,ez,lp,mk,glow,cam,embers}=LB.da,{XA,XB}=CK;
  const LUNE={t:['#f0cdb4','#cf9d90','#a06f7e'],m:['rgba(170,108,120,.34)','rgba(150,92,112,.38)'],b:['rgba(255,236,214,.13)','rgba(130,76,108,.13)'],r:'rgba(255,240,222,.85)'};
  /* ------------------------------------------------ 1 : la montagne ------------------------------------------------ */
  const L1=[742,128,92],VEI=[];
  /* flanc : arêtes et ravins en éventail depuis le cratère ; entre deux arêtes, une face vers la lune et une face d'ombre */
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
        poly(c,[a[k],v[k],v[k+1],a[k+1]].map(q=>[q[0],q[1]]),mx('#6d4468','#b67f8c',pr*.75+.28*(1-u)+(r()-.5)*.3));
        poly(c,[v[k],b[k],b[k+1],v[k+1]],mx('#251638','#4a2c54',.55*pr+.4*(1-u)+(r()-.5)*.3));
        if(k>1&&r()<.7){const m=.3+r()*.4,w=.2+r()*.2,p=(e,f,g,h)=>[e[0]+(f[0]-e[0])*g,e[1]+(f[1]-e[1])*g+h];poly(c,[p(a[k],v[k],m,0),p(a[k],v[k],m+w,3),p(a[k+1],v[k+1],m+w*.6,0),p(a[k+1],v[k+1],m-.08,-4)],'rgba(38,20,56,.42)')}
        if(k>1&&r()<.6){const m=.25+r()*.4,p=(e,f,g,h)=>[e[0]+(f[0]-e[0])*g,e[1]+(f[1]-e[1])*g+h];poly(c,[p(v[k],b[k],m,0),p(v[k],b[k],m+.22,2),p(v[k+1],b[k+1],m+.12,-6)],'rgba(150,96,130,.3)')}}}
    const F=tr([...A[0],...A[N-1].slice().reverse(),...[7,6,5,4,3,2,1].map(i=>A[i][0])]);c.save();c.clip(F);
    B(c,null,[-60,150,1080,400],260,'rgba(255,206,196,.075)',71,1.1,44,4);B(c,null,[-60,170,1080,400],240,'rgba(14,6,34,.13)',73,1.9,54,6);
    for(let i=0;i<N;i++){ligne(c,A[i],'rgba(255,216,206,'+(.16+.4*i/N)+')',1.5);ligne(c,A[i].map(q=>[q[0]-2.4,q[1]+1]),'rgba(16,6,34,.35)',1.6)}
    /* ravins de lave : lit sombre, berges qui prennent le feu */
    VEI.forEach((p,i)=>{const w=u=>[3,4,2,4.4,2.4][i]+7*u,a=[],b=[],a2=[],b2=[];p.forEach((q,k)=>{const u=k/p.length;a.push([q[0]-w(u)*2.6,q[1]]);b.push([q[0]+w(u)*2.9,q[1]]);a2.push([q[0]-w(u)*1.35,q[1]]);b2.push([q[0]+w(u)*1.4,q[1]])});poly(c,[...a,...b.reverse()],'rgba(226,84,44,.20)');poly(c,[...a2,...b2.reverse()],'rgba(240,108,50,.30)');c.strokeStyle='#2a0f20';c.lineWidth=7;c.lineCap='round';c.stroke(VP_[i])});
    /* la lueur du cratère sur le haut du cône, posée en aplats */
    [[120,.16],[74,.2],[40,.26]].forEach(([d,q])=>{c.fillStyle='rgba(255,132,70,'+q+')';c.beginPath();c.ellipse(446,150,d*1.05,d,0,0,TAU);c.fill()});c.restore();
    ligne(c,[...A[8]].slice(0,9),'rgba(255,232,218,.8)',2);[[384,170],[398,152],[414,161],[430,150]].reduce((a,b)=>(ligne(c,[a,b],'#ffb06a',2),b));[[462,148],[476,156],[490,146],[504,164]].reduce((a,b)=>(ligne(c,[a,b],'#ffc88c',2),b))}
  function iMont(c,p,t){CK.scene('i1');const z=1.02+.14*ez(p),fy=300-28*p;
    CK.plan(c,z,480,fy,.25,c=>{CK.put(c,'ciel',[XA,-70,XB,470],c=>{c.fillStyle=lg(c,0,-40,0,440,[[0,'#0b1030'],[.34,'#241f4e'],[.6,'#5a3a66'],[.82,'#a65f68'],[1,'#d79078']]);c.fillRect(XA,-70,XB-XA,540);CK.brosse(c,-20,420,'rgba(110,120,214,.055)','rgba(255,170,150,.08)');CK.etoiles(c,190,5,300);colGlow(c,L1[0],L1[1],L1[2]*1.7,'224,150,140',.2);lune(c,L1,LUNE);
        banc(c,150,262,330,60,12,'#5b3d68','#b47c82','rgba(58,38,82,.5)',L1);banc(c,1000,236,300,56,22,'#6d4870','#cf988e','rgba(66,42,84,.5)',L1);banc(c,-90,190,240,44,32,'#46315e','#8a6078','rgba(40,28,70,.5)',L1)});CK.scint(c,t,26,77,190)});
    CK.plan(c,z,480,fy,.55,c=>CK.put(c,'loin',[XA,240,XB,560],c=>{const C={sh:'#6b4a72',mid:'rgba(88,58,98,.6)',lit:'#b07f8e',ns:'#87689a',nl:'#e6c4cc',nm:'rgba(140,110,150,.7)',rim:'rgba(255,230,220,.8)'};
        [[-120,330,240,3],[20,300,260,7],[150,334,190,11],[760,318,220,13],[900,286,280,17],[1040,322,240,19],[1160,300,240,23]].forEach(([x,y,w,s])=>pic(c,x,y,w,560-y,s,L1,C,.3));CK.voile(c,330,470,'226,150,140',.7)}));
    CK.plan(c,z,480,fy,1,c=>{
      /* panache : bouffées mates qui montent du cratère, ventre éclairé par le feu, dos par la lune */
      const n1=CK.bouffee('f1','#5c3c5c','#a87884','rgba(44,26,60,.55)','rgba(232,104,56,.75)',1,5),n2=CK.bouffee('f2','#4a3056','#8a6078','rgba(34,20,54,.55)',0,1,9),n3=CK.bouffee('f3','#6b4a68','#c49490','rgba(54,32,68,.5)',0,1,14);
      for(let i=10;i>=0;i--){const u=((reduce?0:t)*.055+i/11)%1,e=Math.pow(u,.8),x=446-e*40-Math.pow(u,2)*330+Math.sin(t*.5+i*2.1)*7*u,y=150-e*150-u*34,s=30+e*128,o=u<.24?n1:i%2?n2:n3;c.globalAlpha=Math.min(1,u*9)*Math.min(1,(1-u)*3.4);c.save();c.translate(x,y);c.rotate(Math.sin(i*4)*.5+t*.02);c.drawImage(o,-s,-s*.88,s*2,s*1.75);c.restore()}c.globalAlpha=1;
      CK.put(c,'mont',[XA,136,XB,590],volcan);
      /* la lave descend : trois tons mats et des paquets clairs qui filent */
      const g=cl(.34+p*.95);c.save();c.lineCap='round';c.lineJoin='round';VP_.forEach((q,i)=>{const l=VL[i]*g*(.86+.14*Math.sin(i*3)),b=.5+.5*Math.sin(t*1.5-i*.9);for(const [w,col] of [[6.4,'#b8371c'],[4,'#f0692a'],[1.7,'#ffc268']]){c.setLineDash([l*(w<2?.96:1),4000]);c.strokeStyle=col;c.lineWidth=w*(.8+.25*b)*[.9,1.15,.7,1.25,.75][i];c.stroke(q)}
        if(!reduce){c.save();c.setLineDash([.1,46+i*9]);c.lineDashOffset=-(t*(26+i*3));c.strokeStyle='#ffe6a4';c.lineWidth=3;c.beginPath();c.rect(-200,140,1400,lp(20,420,g));c.clip();c.stroke(q);c.restore()}});c.setLineDash([]);c.restore();
      
      /* bombes de lave : quelques gerbes courtes */
      if(!reduce)for(let i=0;i<10;i++){const u=((t*.42+i*.317)%1),vx=((i*53)%90)-45,x=446+vx*u,y=158-(60+(i*29)%50)*Math.sin(u*2.6)*.9+u*u*26,s=(1-u)*3.4;poly(c,[[x,y-s*1.4],[x+s,y],[x,y+s],[x-s,y]],i%3?'#ff9a45':'#ffe3a0')}
      CK.put(c,'brume1',[XA,400,XB,560],c=>{const C=['#8a5f80','#d8a29e','rgba(96,62,102,.5)'];for(let x=XA-40,i=0;x<XB+60;x+=112,i++)cumulus(c,x,470+(i%3)*7,240,40,40+i,C[0],C[1],C[2],L1);CK.voile(c,430,540,'150,98,128',.9)})});
    CK.plan(c,z,480,fy,1.35,c=>CK.put(c,'col',[XA,420,XB,620],c=>{const p=CK.onde(47,XA,XB,478,16,86);CK.crete(c,p,['#7d5272','#4a2f58','#2f1e46'],47,1,620);CK.foret(c,XA,XB,x=>492+8*Math.sin(x*.02),34,15,7,1,'#2a1a40','rgba(196,138,140,.55)');CK.voile(c,486,560,'112,72,112',.55)}));
    /* village endormi sur le replat : la montagne brûle, eux dorment */
    CK.plan(c,z,480,fy,1.8,c=>{CK.put(c,'pre',[XA,396,XB,640],c=>{CK.crete(c,CK.onde(83,XA,XB,522,10,120),['#5c3c60','#2c1c42','#1a1030'],53,1,640);CK.foret(c,XA,250,524,70,24,17,1,'#150c28','rgba(170,112,126,.6)');CK.foret(c,760,XB,528,82,27,29,1,'#150c28','rgba(190,128,132,.6)');CK.foret(c,250,430,536,34,17,31,1,'#150c28','rgba(170,112,126,.5)')})});
    embers(c,t,34,180,560,470,400,3);vign(c,.5)}
  /* ------------------------------------------------ 2 : la vallée, le pont, la fonderie sous l'arche ------------------------------------------------ */
  const L2=[174,104,56];let VI=null;
  const AR='M456 486Q452 372 566 368Q690 372 684 486';
  function pontV(c){ /* pont de pierre : parapet en volume, mur appareillé, contreforts, arche profonde à claveaux */
    const T=new Path2D('M392 346H752V360L744 366V486H684Q690 372 566 368Q452 372 456 486H398V366L392 360Z'),S0={cols:['#6d4a66','#2a1838'],cl:'255,206,184',fo:'14,6,28',h:9,w:[13,27],seed:21};
    /* dessous de voûte, éclairé par la braise */
    c.save();c.clip(new Path2D(AR+'Z'));c.restore();
    c.save();c.clip(T);mur(c,388,344,368,146,S0);c.fillStyle=lg(c,388,0,756,0,[[0,'rgba(255,206,190,.18)'],[.5,'rgba(20,8,38,0)'],[1,'rgba(14,6,34,.42)']]);c.fillRect(388,340,368,150);
      c.strokeStyle='rgba(255,120,60,.28)';c.lineWidth=34;c.stroke(new Path2D(AR));c.strokeStyle='rgba(255,140,74,.25)';c.lineWidth=18;c.stroke(new Path2D(AR));c.restore();
    /* claveaux */
    const q=(a,b,d,u)=>{const v=1-u;return[v*v*a[0]+2*v*u*b[0]+u*u*d[0],v*v*a[1]+2*v*u*b[1]+u*u*d[1]]};[[[456,486],[452,372],[566,368]],[[566,368],[690,372],[684,486]]].forEach(g=>{for(let i=0;i<11;i++){const a=i/11+.008,b=(i+1)/11-.008,n=u=>{const p=q(...g,u),e=q(...g,Math.min(1,u+.01)),f=q(...g,Math.max(0,u-.01)),dx=e[0]-f[0],dy=e[1]-f[1],l=Math.hypot(dx,dy);return[p,[p[0]+dy/l*11,p[1]-dx/l*11]]},A=n(a),D=n(b);poly(c,[A[0],D[0],D[1],A[1]],['#7e5470','#694462','#8d6078'][i%3]);ligne(c,[A[1],D[1]],'rgba(255,220,200,.45)',.9);ligne(c,[A[0],D[0]],'#ff9a58',1.4)}});
    poly(c,[[561,370],[571,370],[574,354],[558,354]],'#a87684');
    /* contreforts */
    [[420,1],[720,-1]].forEach(([x,s])=>{mur(c,x-10,366,20,122,{...S0,seed:40+x,w:[8,14]});poly(c,s>0?[[x+10,366],[x+15,370],[x+17,488],[x+10,488]]:[[x-10,366],[x-15,370],[x-17,488],[x-10,488]],s>0?'#28163a':'#8d6078');rect(c,x-13,362,26,5,'#8d6078');rect(c,x-13,362,26,1.2,'rgba(255,226,208,.8)')});
    /* bandeau, tablier entrevu, créneaux à trois faces */
    rect(c,390,356,364,7,'#7c526e');rect(c,390,356,364,1.4,'rgba(255,226,208,.8)');rect(c,390,362,364,2,'rgba(12,4,26,.5)');rect(c,392,346,360,10,'#4a3052');
    for(let x=394;x<748;x+=17){rect(c,x,338,10,9,'#5a3c5e');rect(c,x-1.6,339,2,8,'#a87684');rect(c,x-1.4,336.6,11.6,2,'#d8a69c')}rect(c,392,346,360,1.4,'rgba(255,214,196,.65)');
    /* deux lanternes éteintes aux bouts */
    [398,746].forEach(x=>{rect(c,x-3,318,6,22,'#3a2446');rect(c,x-3,318,1.6,22,'#a87684');poly(c,[[x-5,318],[x,308],[x+5,318]],'#4a3052')})}
  function fondArche(c){ /* la vraie Fonderie (décor de la phase II), en veilleuse : seuls le lac et la gueule du four rougeoient */
    c.save();c.clip(new Path2D(AR+'Z'));rect(c,440,360,260,140,'#1c0c22');c.save();const s=.262;c.translate(566-590*s,489-474*s);c.scale(s,s);FDN.fond(c);c.restore();
    c.fillStyle='rgba(20,7,32,.42)';c.fillRect(440,360,260,140);c.fillStyle=lg(c,0,368,0,480,[[0,'rgba(12,4,26,.75)'],[.5,'rgba(12,4,26,.2)'],[1,'rgba(12,4,26,0)']]);c.fillRect(440,360,260,140);
    /* épaisseur de la voûte : tranche chaude à droite, sombre à gauche */
    c.strokeStyle='#2a1230';c.lineWidth=12;c.stroke(new Path2D(AR));c.save();c.beginPath();c.rect(566,360,140,140);c.clip();c.strokeStyle='#a8503f';c.lineWidth=12;c.stroke(new Path2D(AR));c.strokeStyle='#ffb070';c.lineWidth=1.6;c.translate(-6,3);c.stroke(new Path2D(AR));c.restore();c.restore()}
  function vallee2(c){ /* flancs de la gorge, route, villages, Clocher */
    const G=new Path2D('M-190 462L-80 462Q60 448 150 420Q250 382 330 354L398 346L412 372Q404 410 440 446Q462 496 470 640H-190Z'),D=new Path2D('M746 345L784 341Q802 332 811 319Q818 306 811 298Q793 281 812 270Q830 258 850 251Q872 241 873 231Q875 214 906 209L966 208Q1010 214 1060 236L1150 250V640H676Q690 500 712 452Q754 412 740 374Z');
    const gorge=new Path2D('M380 366Q430 392 456 470L460 640H690L694 470Q716 396 780 366Z');c.save();c.clip(gorge);c.fillStyle=lg(c,0,366,0,560,[[0,'#7a4a68'],[.45,'#3c2048'],[1,'#160b26']]);c.fillRect(370,360,420,290);c.restore();
    CK.falaise(c,G,[-190,340,670,300],31,-1,['#54385e','#160d28','#4a3056','#3c2650','rgba(150,104,124,.55)','rgba(222,168,164,.55)']);CK.falaise(c,D,[670,204,480,440],57,-1,['#65456a','#150c28','#553a60','#432c54','rgba(176,122,136,.62)','rgba(236,186,176,.6)']);
    /* dessus herbeux : ruban clair qui suit la crête */
    c.save();c.clip(G);c.strokeStyle='#6f4c6c';c.lineWidth=26;c.stroke(G);c.strokeStyle='#c4908f';c.lineWidth=5;c.stroke(G);c.restore();c.save();c.clip(D);c.strokeStyle='#79536f';c.lineWidth=22;c.stroke(D);c.strokeStyle='#dba9a0';c.lineWidth=4.6;c.stroke(D);c.restore();
    /* pentes de prairie à gauche, où vivent les villages */
    CK.crete(c,[[-190,476],[-60,462],[60,448],[150,432],[240,408],[330,372],[396,356],[404,372],[380,420],[330,470]],['#7a5270','#563a5e','#3f2a50'],91,-1,640,'rgba(255,214,200,.45)');
    /* quelques sapins sur la crête, derrière la route du Clocher */
    CK.foret(c,762,800,342,15,13,75,-1,'#2c1b42','rgba(206,152,152,.55)');
    c.lineCap='round';c.lineJoin='round';const R1='M400 351Q352 352 318 368Q262 392 232 400Q180 412 196 428Q214 442 150 450Q92 456 40 486',R2='M750 351Q790 346 812 332Q844 308 824 294Q808 282 846 264Q890 246 884 234Q886 222 920 214';
    [[R1,1],[R2,.8]].forEach(([d,k])=>{const q=new Path2D(d);c.save();c.translate(0,2.6);c.strokeStyle='rgba(20,9,36,.6)';c.lineWidth=9*k;c.stroke(q);c.restore();c.strokeStyle='#9a6c7c';c.lineWidth=7.4*k;c.stroke(q);c.strokeStyle='#e2b4a4';c.lineWidth=4*k;c.stroke(q);c.setLineDash([1.6,8]);c.strokeStyle='rgba(120,74,96,.5)';c.lineWidth=5*k;c.stroke(q);c.setLineDash([])});
    /* bornes à lanterne : petite flamme et flaque chaude au sol */
    [[336,361],[262,390],[196,428],[112,456],[806,336],[846,264]].forEach(([x,y])=>{c.fillStyle='rgba(255,190,112,.34)';c.beginPath();c.ellipse(x,y+1,14,4,0,0,TAU);c.fill();c.fillStyle='rgba(255,208,130,.4)';c.beginPath();c.ellipse(x,y+.6,7,2,0,0,TAU);c.fill();rect(c,x-1.2,y-10,2.4,11,'#2a1838');rect(c,x-3,y-16,6,7,'#2a1838');rect(c,x-1.8,y-15,3.6,5,'#ffd27a');poly(c,[[x-4,y-16],[x,y-20],[x+4,y-16]],'#4a3052')});
    /* le Clocher : tour de garde en pierre, sous la neige de son sommet, baie allumée en couleur */
    {const x=932;mur(c,x-16,140,32,80,{cols:['#6a4d70','#3a2650'],cl:'255,220,204',fo:'14,6,30',h:7,w:[7,13],seed:9,lum:'g',ar:.8});poly(c,[[x+16,140],[x+22,142],[x+23,218],[x+16,220]],'#25173a');rect(c,x-20,134,46,7,'#805a76');rect(c,x-20,134,46,1.5,'#ffe2d2');rect(c,x-13,108,26,27,'#4a3052');[[-13,5],[8,5]].forEach(([a,w])=>{rect(c,x+a,108,w,27,'#8a6078')});rect(c,x-8,110,16,25,'#ffb858');rect(c,x-8,110,16,25,'rgba(120,50,30,.25)');rect(c,x-6,112,9,23,'#ffdc8e');poly(c,[[x-5,131],[x-3.6,121],[x,117],[x+3.6,121],[x+5,131]],'#4a2430');
      rect(c,x-18,104,38,5,'#6a4d70');poly(c,[[x-20,105],[x,66],[x+22,105]],'#3a2650');poly(c,[[x-20,105],[x,66],[x+2,105]],'#c9a6b8');poly(c,[[x-20,105],[x,66],[x-2,84],[x-8,96]],'#f4e6ee');rect(c,x-.7,56,1.4,12,'#3a2650');
      poly(c,[[x-34,222],[x-24,213],[x+30,212],[x+44,224]],'#d8bccb');coussin(c,x-40,x+46,218,6,5,{cl:'#efe2ee',om:'#a78bb0'})}
    CK.foret(c,-190,60,452,40,16,71,-1,'#241639','rgba(196,142,146,.6)');CK.foret(c,960,1150,236,36,15,73,-1,'#241639','rgba(216,162,160,.6)')}
  function iVal(c,p,t){CK.scene('i2');const u=ez((p-.46)/.5),z=lp(1,3.1,u),fx=lp(480,566,u),fy=lp(270,376,u);
    CK.plan(c,lp(1,1.5,u),fx,fy,.4,c=>{CK.put(c,'ciel',[XA,-70,XB,440],c=>{c.fillStyle=lg(c,0,-40,0,400,[[0,'#0d1336'],[.36,'#2b2958'],[.64,'#674370'],[.86,'#b06d72'],[1,'#dc9c84']]);c.fillRect(XA,-70,XB-XA,520);CK.brosse(c,-20,400,'rgba(110,120,214,.055)','rgba(255,170,150,.08)');CK.etoiles(c,170,9,260);colGlow(c,L2[0],L2[1],L2[2]*1.9,'224,150,140',.2);lune(c,L2,LUNE);banc(c,520,196,340,52,12,'#6a4872','#c78f90','rgba(64,42,88,.5)',L2);banc(c,30,236,300,50,22,'#7a5072','#dca49a','rgba(76,48,90,.5)',L2);banc(c,1010,120,240,40,31,'#4b3766','#93687f','rgba(44,30,74,.5)',L2)});CK.scint(c,t,22,8,150)});
    CK.plan(c,lp(1,2,u),fx,fy,.8,c=>CK.put(c,'loin',[XA,200,XB,460],c=>{const C={sh:'#745078',mid:'rgba(98,66,106,.6)',lit:'#bd8a96',ns:'#91719f',nl:'#ecccd2',nm:'rgba(150,118,158,.7)',rim:'rgba(255,232,222,.8)'};[[-120,268,320,3],[70,214,360,7],[10,276,220,9],[190,262,280,11],[330,292,240,13],[470,258,300,17],[560,222,400,27],[660,276,260,19],[790,250,300,5],[900,284,260,15],[1080,236,380,23]].forEach(([x,y,w,s])=>pic(c,x,y,w,440-y,s,L2,C,.3));CK.voile(c,268,372,'232,160,148',.78);
        CK.crete(c,CK.onde(67,XA,XB,336,15,80),['#a5748a','#6f4b72','#543860'],67,-1,460);CK.foret(c,XA,XB,x=>346+6*Math.sin(x*.03),17,10,81,-1,'#523660','rgba(220,166,162,.5)');CK.voile(c,340,470,'190,126,140',.7)}));
    c.save();cam(c,z,fx,fy);
    CK.put(c,'gorge',[XA,56,XB,640],c=>{const a=[];vallee2(c);[[150,412,.62,3,1],[176,404,.6,5,-1],[128,424,.66,8,1],[262,372,.5,11,1],[284,364,.48,14,-1]].forEach(([x,y,s,k,g])=>a.push(CK.maison(c,x,y,s,k,{dir:-1,pan:g})));
      [[60,470,1.15,21,1],[104,486,1.3,23,-1],[10,492,1.35,26,1],[162,478,1.1,29,1],[226,470,1.0,33,-1],[-60,484,1.2,37,1]].forEach(([x,y,s,k,g])=>a.push(CK.maison(c,x,y,s,k,{dir:-1,pan:g})));VI=a});
    if(VI)CK.vieVillage(c,VI,t,['#6d4a68','#86607a']);
    CK.put(c,'pont',[384,300,760,496],c=>{fondArche(c);pontV(c)},lp(1,2.4,LB.dpr>1.6?.6:1));
    /* la braise remonte sous l'arche : le lac et le four respirent */
    const f=ez((p-.45)/.4);c.save();c.clip(new Path2D(AR+'Z'));c.fillStyle='rgba(14,5,26,'+.55*(1-f)+')';c.fillRect(440,360,260,140);for(let i=0;i<5;i++){const y=474+i*3,w=18+i*8+6*Math.sin(t*2+i);c.globalAlpha=(.3+.4*f)*(.6+.4*Math.sin(t*1.7+i*2));c.fillStyle='#ffe0a0';c.beginPath();c.ellipse(607+Math.sin(t+i)*3,y,w*.4,.8,0,0,TAU);c.fill()}c.globalAlpha=1;
      if(!reduce)for(let i=0;i<14;i++){const q=(t*(.12+(i%4)*.03)+i*.171)%1,x=490+(i*67)%170+Math.sin(q*9+i)*5,y=484-q*96,r=(1-q)*1.5*f;if(r>.2)poly(c,[[x,y-r*2],[x+r,y],[x,y+r],[x-r,y]],i%3?'#ff9a45':'#ffe8a4')}c.restore();
    c.restore();
    c.save();cam(c,z,fx,fy);CK.put(c,'pied',[440,452,712,640],c=>{const Q=[['#6d3f58','#e08e70','rgba(70,34,62,.5)',512,1],['#4b2d50','#a86a72','rgba(48,24,58,.5)',538,2],['#352246','#744a66','rgba(30,16,46,.5)',566,3]];c.save();c.clip(new Path2D('M452 480L470 474H680L692 480L712 640H440Z'));Q.forEach(([a,b,d,y,k])=>{for(let x=430,i=0;x<730;x+=54,i++)cumulus(c,x,y+(i%2)*7,130,34,k*20+i,a,b,d,[590,420]);c.fillStyle=a;c.fillRect(430,y,300,200)});c.restore()});c.restore();
    /* premier plan : lisière qui sort du cadre quand on plonge vers l'arche */
    CK.plan(c,lp(1,5,u),fx,lp(270,330,u),1,c=>CK.put(c,'pre',[XA,396,XB,660],c=>{CK.crete(c,[[XA,520],[-60,508],[90,516],[230,532],[360,544],[520,548],[700,544],[840,526],[960,512],[1080,502],[XB,508]],['#5a3b60','#2b1b42','#190f2e'],83,-1,660);CK.foret(c,XA,130,514,74,25,17,-1,'#140b26','rgba(186,126,134,.6)');CK.foret(c,870,XB,512,84,28,29,-1,'#140b26','rgba(186,126,134,.6)')}));
    vign(c,.5)}
  /* ------------------------------------------------ 3 à 5 : le pont de la phase I, sa lune, ses lumières au sol ------------------------------------------------ */
  const sur=(c,fn)=>{const o=ctx;ctx=c;try{fn()}finally{ctx=o}};
  const FAR=c=>c.drawImage(pFar(),0,0,W,H),BRI=c=>c.drawImage(pBridge(),0,0,W,H);   /* calques élargis : LB.ailes pose les ailes */
  function pont(c,t,o){sur(c,()=>{FAR(c);BRD.sky(reduce?0:t,c);BRD.mist((t*.012)%1);if(o.sous)o.sous();BRI(c);if(o.sol)o.sol();BRD.lum(t,c,o.ix==null?null:o.ix,o.feu||0,o.lan==null?1:o.lan,o.x==null?PX:o.x);BRD.front(t,c)})}
  /* téléphone paysage : la légende est posée sur l'image. Même gros plan au départ, mais le Veilleur à droite d'elle, au-dessus du bouton Passer ;
     ses pieds passent au-dessus de la légende avant qu'il ne revienne à sa place. x : sa place à l'écran ; y : hauteur de ses pieds sous le centre */
  const VEIL={x:226,y0:125,y1:195,z:2};
  const doux=(a,k)=>(a+Math.sqrt(a*a+k))/2;
  function cadreTel(z){const X=LB.ailes.X,mur=-X+(480+X)/z,x=PX-VEIL.x/z;return[mur+doux(x-mur,900),DECK-(VEIL.y0+VEIL.y1*doux(z-VEIL.z,.04))/z]}
  function iVeil(c,p,t){CK.scene('i3');const u=ez(p/.82),z=lp(4.2,1.12,u),q=CK.legende()?cadreTel(z):[lp(312,430,u),lp(DECK-132,DECK-150,u)];
    c.save();cam(c,z,q[0],q[1]);pont(c,t,{lan:.55+.45*u});LB.drawWatcher(c,PX,DECK,'idle',t,{id:71,glow:.7});embers(c,t,26,40,880,H,380,23);c.restore();vign(c,.5)}
  /* ---- le Colosse des plans 4 et 5 : poses et ombre ---- */
/* phase I : la masse dans le dos, la boule pendue au poing au bout de sa chaîne (bando = 1 : boule en bandoulière) */
const ptCol=(p,x,y)=>{const dr=p.drop+(p.plie||0)*26,co=Math.cos(p.lean),si=Math.sin(p.lean),PY=-124;return [p.sx*co*x-si*y+si*PY,p.sx*si*x+co*y+PY+dr-co*PY]};
function arme(p){if(p.ham)return p;const f=ptCol(p,-70+(p.dF||0),-215),H=[f[0]+p.off[0],f[1]+p.off[1]];
  return {...p,sag:p.sag===20?36:p.sag,tip:p.tip||[H[0]-30,Math.min(-36,H[1]+100)],ham:{P:[94,-256],a:-62,g:50,wN:0,wF:0,s:p.bando||0,r:1}}}
/* l'ombre du Colosse : sa silhouette exacte, d'une seule encre, liserée par le feu et la lune ; rev (0 à 1) le sort de l'ombre ; vague(c) : tracé en deçà duquel il en est déjà sorti (le corps n'est dessiné qu'une fois) */
let OL=null,OS=null,OR=null;
function ombreCol(c,x,y,sc,o,t,{env=1,rev=0,yeux=1,veines=0,vague=null}={}){
  if(!OL){OL=mk(1,1);OS=mk(1,1);OR=mk(1,1)}
  const T=c.getTransform(),W_=c.canvas.width,H_=c.canvas.height;for(const e of [OL,OS,OR])if(e.width!==W_||e.height!==H_){e.width=W_;e.height=H_}
  const a=OL.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.clearRect(0,0,W_,H_);a.setTransform(T);a.translate(x,y);a.scale(sc,sc);
  const p={lean:0,drop:0,sx:1,dF:0,dN:0,off:[-62,92],nn:[0,0],plie:0,tete:0,jaw:0,flash:0,fissure:.5,rage:0,eteint:0,sag:20,t,warm:1,breath:t,...o};
  const rig=COLOSSE.draw(a,{...arme(p),back:()=>COLOSSE.ailes(a,{lean:p.lean,drop:p.drop,sx:p.sx,plie:p.plie},{bat:p.bat||Math.sin(t*1.8)*.03,env,tombe:p.tombe||0})});
  const q_=arme(p),h=q_.ham;
  if(h&&h.s<.999&&q_.tip){const W=rig.fa.W,sl=ptCol(p,-34,-128),tip=[lp(q_.tip[0],sl[0],h.s),lp(q_.tip[1],sl[1],h.s)],sg=(q_.sag*(1-h.s)+4*h.s)*1.3;
    a.save();a.globalCompositeOperation='destination-over';a.lineCap='round';
    for(const [col,w] of [['#6c4e68',4],['#14081c',10]]){a.strokeStyle=col;a.lineWidth=w;a.beginPath();a.moveTo(W[0],W[1]);a.bezierCurveTo((W[0]*2+tip[0])/3,(W[1]*2+tip[1])/3+sg,(W[0]+tip[0]*2)/3,(W[1]+tip[1]*2)/3+sg,tip[0],tip[1]);a.stroke()}
    a.restore()}
  const teinte=(cv,col)=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W_,H_);g.drawImage(OL,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W_,H_);g.globalCompositeOperation='source-over'};
  teinte(OS,'#07030c');teinte(OR,'#ff7a36');
  const d=T.a;c.save();c.setTransform(1,0,0,1,0,0);
  if(rev<1){const k=1-rev;c.globalAlpha=.75*k;c.drawImage(OR,-2.6*d,-2*d);c.drawImage(OR,2.6*d,-1.2*d);c.globalAlpha=1;c.drawImage(OS,0,0);if(veines>0){c.globalAlpha=veines*.28;c.drawImage(OL,0,0)}}
  if(rev>0){c.globalAlpha=rev;c.drawImage(OL,0,0)}c.restore();
  /* les yeux percent l'ombre */
  const e=rig.pt(YEUX[0],YEUX[1]+(p.tete||0)*40),f=rig.pt(YEUX[2],YEUX[3]+(p.tete||0)*10);
  if(yeux>0&&rev<1)for(const q of [e,f]){const X=x+q[0]*sc,Y=y+q[1]*sc;glow(c,X,Y,20,'255,170,60',.9*yeux*(1-rev));c.fillStyle=`rgba(255,226,150,${yeux*(1-rev)})`;c.beginPath();c.ellipse(X,Y,5,2.4,.15,0,TAU);c.fill()}
  if(vague){c.save();c.beginPath();vague(c);c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(OL,0,0);c.restore()}
  return rig;
}
const YEUX=[-66,-235,-39,-239];
const BAS=DECK+330,MONTE={...K3_DOS,bando:1,off:[-70,110],nn:[0,20],plie:.2,lean:.14,tete:.15,fissure:.5};
const ATTERRI={...K3_DOS,bando:0,off:[-110,96],nn:[30,70],plie:1,drop:30,lean:.24,tete:.36,fissure:.5},CRI={...K3_CRI,bando:0,fissure:.6},DEBOUT={lean:0,drop:0,sx:1,off:[-62,92],nn:[0,0],plie:0,tete:0,jaw:0};
const mel=(a,b,u)=>{const o={...a};for(const k in b){const x=a[k],y=b[k];o[k]=Array.isArray(y)?y.map((v,i)=>lp(x?x[i]:v,v,u)):typeof y==='number'?lp(typeof x==='number'?x:0,y,u):y}return o};
const CX=BX-26,CS_=1.14;
/* ses propres mains : elles montent, passent le parapet et s'y abattent (cible à l'écran convertie en pose) */
const PRISE=112;
function mains(o,x,y,lt,w){
  const n={...o,off:[...o.off],nn:[...o.nn]};
  for(const [at,dx,cle] of [[A4.g1,-PRISE,'off'],[A4.g2,PRISE,'nn']]){
    const u=cl((lt-(at-.45))/.45),k=ez(u*2)*w;if(k<=0)continue;
    const Y=u<.55?lp(DECK+110,DECK-70,ez(u/.55)):lp(DECK-70,DECK-24,((u-.55)/.45)**2);
    const px=(CX+dx-x)/CS_,py=(Y-y)/CS_,ep=ptCol(n,cle==='off'?-70:70,-215);
    const v=cle==='off'?[px-ep[0],py-ep[1]]:[px-ep[0]-(42-n.lean*70),py-ep[1]-(113+n.lean*20)];
    n[cle]=[lp(n[cle][0],v[0],k),lp(n[cle][1],v[1],k)]}
  return n}
/* temps du plan 4, en secondes : rupture, grondement, première et seconde griffe, hissage, bond, impact, cri */
const A4={casse:1.5,pont:2.3,g1:3.5,g2:4.15,hisse:4.7,bond:5.9,impact:6.65,cri:7.7};
const A5={sort:3.4,titre:4.4};
  /* ------------------------------------------------ 4 : la chaîne cède, il monte ------------------------------------------------ */
  /* maillon de fonte : anneau en volume (ombre, corps, arête de lune, arête de braise), vu de face ou de chant ; cass : rompu */
  function maillon(chant,cass){return LB.cacheLayer(200,140,c=>{c.translate(100,70);c.lineCap='round';c.lineJoin='round';
      if(chant){const st=(w,col,y,e)=>ligne(c,[[-58+(e||0),y],[58-(e||0),y]],col,w);st(29,'#0e0719',1.5);st(24,'#36233f',0);st(15,'#4d3458',-2);st(6,'#8d78a4',-6,2);st(1.8,'rgba(240,232,255,.85)',-9.2,4);st(4,'#b34a38',8,2);st(1.6,'#ff9c62',10,4);poly(c,[[-30,-4],[-22,-6],[-18,1],[-26,3]],'rgba(14,6,26,.5)');poly(c,[[20,0],[30,-3],[34,3],[24,5]],'rgba(220,206,244,.3)');return}
      const d=cass?'M12 -36H-32A36 36 0 0 0 -32 36H10M34 -35A36 36 0 0 1 42 33':'M-32 -36H32A36 36 0 0 1 32 36H-32A36 36 0 0 1 -32 -36Z',p=new Path2D(d),st=(w,col,x,y)=>{c.save();c.translate(x||0,y||0);c.lineWidth=w;c.strokeStyle=col;c.stroke(p);c.restore()};
      st(30,'#0e0719',0,2);st(25,'#36233f');st(16,'#4d3458',0,-2);st(7,'#7c6690',0,-6);st(2,'rgba(238,230,255,.8)',0,-9.4);st(4.4,'#b34a38',0,8.6);st(1.6,'#ff9c62',0,10.6);
      B(c,null,[-76,-54,152,108],26,'rgba(0,0,0,0)',3,0,10,2);
      [[-52,-22],[50,20],[-20,-36],[22,36]].forEach(([x,y],i)=>poly(c,[[x-4,y-3],[x+3,y-5],[x+6,y+1],[x-1,y+4]],i%2?'rgba(14,6,26,.5)':'rgba(220,206,244,.35)'));
      if(cass)[[12,-36,1],[10,36,1],[34,-35,-1],[42,33,-1]].forEach(([x,y,s])=>{poly(c,[[x-3*s,y-13],[x+6*s,y-9],[x+1*s,y-2],[x+8*s,y+4],[x-1*s,y+13]],'#ffd89a');poly(c,[[x-4*s,y-12],[x+2*s,y-8],[x-2*s,y-1],[x+3*s,y+5],[x-4*s,y+12]],'#f0702e')})},{k:LB.dpr*1.05})}
  const K4=()=>{const s=CK.S();if(!s.m0){s.m0=maillon(0,0);s.m1=maillon(1,0);s.m2=maillon(0,1)}return s};
  const tireM=(c,e,x,y,a,k)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.drawImage(e,-100,-70,200,140);c.restore()};
  const DUST=()=>{CK.bouffee('d1','#94697c','#cb9c9c','rgba(84,52,80,.5)',0,-1,5);CK.bouffee('d2','#7a5470','#a97c88','rgba(62,38,70,.5)',0,-1,9);CK.bouffee('fu','#6a3448','#96505a','rgba(60,26,50,.6)','rgba(232,104,56,.8)',1,13)};
  function gouffre(c){c.save();c.translate(480-600*1.7,300-300*1.7);c.scale(1.7,1.7);FDN.fond(c);c.restore();}
  function iChaine(c,p,t,lt){CK.scene('i4');const br=lt>A4.casse,v=cl((lt-A4.casse)/1);
    if(lt<A4.pont+.25){const s=K4(),sec=reduce?0:br&&lt<A4.casse+.6?(1-(lt-A4.casse)/.6)*12:0,strain=cl(lt/A4.casse);
      c.save();c.translate(Math.sin(t*83)*sec,Math.cos(t*71)*sec);cam(c,1.03+.05*strain-.03*v,480,270);
      /* sous la montagne : la Fonderie, floue de brume chaude, la chaîne au premier plan prend la lune par la brèche et la lave par-dessous */
      CK.put(c,'gouf',[XA,-40,XB,580],c=>{gouffre(c);c.fillStyle='rgba(28,10,42,.5)';c.fillRect(XA,-40,XB-XA,620);c.fillStyle=lg(c,0,240,0,580,[[0,'rgba(210,84,60,0)'],[1,'rgba(240,110,60,.45)']]);c.fillRect(XA,240,XB-XA,340);
        const ro=(p_,sd,g)=>{c.save();const q=tr(p_);c.clip(q);CK.falaise(c,q,[g?XA:700,-40,460,630],sd,g?1:-1,['#24163a','#3a1a30','#2a1a40','#1f1234','rgba(196,88,66,.5)','rgba(150,130,190,.4)','rgba(255,170,130,.06)']);c.restore();ligne(c,p_.slice(1,-2),'rgba(255,146,96,.75)',2.4)};
        ro([[XA,-40],[228,-40],[196,40],[160,120],[190,216],[176,300],[130,400],[142,470],[92,580],[XA,580]],7,1);ro([[XB,-40],[752,-40],[790,60],[818,150],[784,236],[776,330],[828,430],[840,500],[884,580],[XB,580]],9,0)},.75);
      /* brume chaude qui monte */
      {const q=CK.S().br||(CK.S().br=DK.puff('255,150,104'));for(let i=0;i<7;i++){const u=(t*.09+i/7)%1,w=420+u*300;c.globalAlpha=.34*Math.sin(u*Math.PI);c.drawImage(q,150+i*110+Math.sin(t*.5+i)*30-w/2,590-u*330,w,150)}c.globalAlpha=1}
      const jit=br?0:Math.sin(t*60)*strain*2.4,up=br?ez(v)*70:0,dn=br?v*v*430:0,R0=Math.PI/2;
      /* maillons de face, puis ceux de chant qui les tiennent ; la tension chauffe celui qui va céder */
      const F0=[[-90,-1],[86,-1],[262,0],[438,1],[614,1]],C0=[[-2,-1],[174,-1],[350,1],[526,1]],my=(y,g)=>g>0?y+dn:y-up;
      F0.forEach(([y,g],i)=>tireM(c,!g&&br?s.m2:s.m0,480+jit*(i%2?1:-1)+(g>0?dn*.12:0),my(y,g),R0+(g>0?v*.5:!g&&br?-.16*v:0),1.04));
      C0.forEach(([y,g],i)=>tireM(c,s.m1,480-jit*(i%2?1:-1)+(g>0?dn*.12:0),my(y,g),R0+(g>0?v*.62:0),1.04));
      if(!br&&strain>.25){const a=(strain-.25)/.75;c.save();c.translate(480+jit,262);for(const [w,col] of [[9,'#c23f1e'],[5.4,'#ff8a34'],[2,'#ffe6a0']]){c.strokeStyle=col;c.lineWidth=w*a;c.lineCap='round';c.lineJoin='round';c.globalAlpha=Math.min(1,a*1.4);c.beginPath();c.moveTo(28,-14);c.lineTo(37,-6);c.lineTo(31,3);c.lineTo(41,12);c.stroke()}c.restore();c.globalAlpha=1;
        if(!reduce)LB.fx.braises(c,{n:7,life:.8,rise:-70,spread:30},t,516,262,a,3.2,17);c.globalAlpha=1}
      if(br){const u=(lt-A4.casse)/1.8;if(u<1){const r=rnd(19),e=1-(1-u)*(1-u);
          /* éclair de rupture : étoile mate, deux tons, brève */
          if(u<.16){const k=1-u/.16;for(const [R,col] of [[150,'#ff9a3c'],[84,'#ffe9b0']]){c.fillStyle=col;c.beginPath();for(let i=0;i<22;i++){const a=i/22*TAU+.2,q=(i%2?.26:.7+.3*r())*R*(1.15-k*.4);c.lineTo(516+Math.cos(a)*q,262+Math.sin(a)*q*.8)}c.globalAlpha=k;c.fill()}c.globalAlpha=1}
          for(let i=0;i<46;i++){const a=r()*TAU,d=(40+r()*330),x=502+Math.cos(a)*d*e,y=270+Math.sin(a)*d*e+u*u*190,s_=(2+r()*3.4)*(1-u),q=8+16*(1-u)*(d/300);const dx=Math.cos(a),dy=Math.sin(a)+u*1.1,l=Math.hypot(dx,dy);poly(c,[[x+dx/l*s_,y+dy/l*s_],[x-dy/l*s_*.6,y+dx/l*s_*.6],[x-dx/l*q,y-dy/l*q],[x+dy/l*s_*.6,y-dx/l*s_*.6]],i%3?'#ff9a3c':'#ffe6a0')}}}
      embers(c,t,40,200,560,560,560,27,.4+.6*v);c.restore();
      if(br&&lt<A4.casse+.2)rect(c,XA,0,XB-XA,540,'rgba(255,226,180,'+.4*(1-(lt-A4.casse)/.2)+')')}
    const q=cl((lt-A4.pont)/.5);if(q>.5)arrivee(c,t,lt,1);if(q>0&&q<1)rect(c,XA,0,XB-XA,540,'rgba(12,5,22,'+(1-Math.abs(q-.5)*2)+')')
    vign(c,.5)}
  function arrivee(c,t,lt,al){if(!CK.S().d1)DUST();
    const choc=(at,d)=>lt>=at&&lt<at+d?1-(lt-at)/d:0,sec=reduce?0:choc(A4.g1,.35)*7+choc(A4.g2,.35)*8+choc(A4.impact,.8)*18+(lt>A4.pont&&lt<A4.g1?2.5*cl((lt-A4.pont)/1):0)+(lt>A4.cri&&lt<A4.cri+1?3:0);
    c.save();c.translate(Math.sin(t*91)*sec,Math.cos(t*77)*sec*.7);const zo=ez((lt-A4.hisse)/(A4.impact-A4.hisse));cam(c,lp(1.2,1.07,zo),lp(556,508,zo),lp(268,250,zo));
    const devant=lt>A4.bond+.38,chaud=ez((lt-A4.pont)/3),wx=PX-ez((lt-A4.impact)/.35)*18;
    let o,y,x=CX,env=.5;
    if(lt<A4.hisse){const u=ez((lt-A4.pont-.3)/2.1);o={...MONTE,tombe:.9};y=lp(BAS+90,DECK+218,u);env=.35}
    else if(lt<A4.bond){const u=cl((lt-A4.hisse)/(A4.bond-A4.hisse)),k=ez(u*2)*.5+ez(u*2-1)*.5;o={...MONTE,tombe:.8,lean:lp(.14,.26,k)};y=lp(DECK+218,DECK+112,k);env=.4}
    else if(lt<A4.impact){const u=cl((lt-A4.bond)/(A4.impact-A4.bond));y=lp(DECK+112,DECK,u)-Math.sin(u*Math.PI)*120;o=mel(MONTE,ATTERRI,ez((u-.5)*2));x=CX+lp(20,0,u);env=lp(.45,1.25,ez(u*1.6))}
    else{const r=ez((lt-A4.impact-.45)/.7),cri=ez((lt-A4.cri)/.3)*(1-ez((lt-A4.cri-1)/.4));o=mel(mel(ATTERRI,{...ATTERRI,...DEBOUT,fissure:.5},r),CRI,cri);y=DECK+choc(A4.impact,.3)*8;env=lp(1.25,.8,ez((lt-A4.impact)/.4))+.4*ez((lt-A4.cri+.2)/.45)}
    const prise=1-ez((lt-A4.bond-.12)/.28);if(prise>0&&lt<A4.impact)o=mains(o,x,y,lt,prise);
    const d=()=>ombreCol(c,x,y,CS_,o,t,{env,veines:lt>A4.cri&&lt<A4.cri+1.2?Math.sin((lt-A4.cri)/1.2*Math.PI):0,yeux:ez((lt-A4.pont-1)/.4)});
    /* derrière le parapet : la braise monte, mate, et teinte le bas du ciel */
    pont(c,t,{lan:.9,x:wx,ix:lt>A4.impact?CX-BX:null,feu:lt>A4.impact?.75*chaud:0,sous:()=>{c.fillStyle=lg(c,0,60,0,400,[[0,'rgba(190,60,40,0)'],[1,'rgba(236,96,50,'+(.2+.4*chaud)+')']]);c.fillRect(XA,60,XB-XA,340);
        {const q=CK.S().br||(CK.S().br=DK.puff('255,150,104'));for(let i=0;i<6;i++){const u=(t*.13+i/6)%1,w=220+u*260;c.globalAlpha=.42*Math.sin(u*Math.PI)*chaud;c.drawImage(q,CX-150+i*56+Math.sin(t*.7+i)*22-w/2,DECK+10-u*230,w,120)}c.globalAlpha=1}
        if(!reduce)LB.fx.braises(c,{n:16,life:2.6,rise:260,spread:330},t,CX,DECK-20,chaud,3.2,53);c.globalAlpha=1;if(!devant)d()}});
    const saut=lt>A4.impact&&lt<A4.impact+.7?Math.sin((lt-A4.impact)/.7*Math.PI)*10:0;LB.drawWatcher(c,wx,DECK-saut,'idle',t,{id:72,glow:.65});
    const E={sol:DECK+6,om:'#38223e',cl:'#c08a88'};
    if(!devant)for(const [at,dx] of [[A4.g1,-PRISE],[A4.g2,PRISE]]){CK.eclats(c,CX+dx,DECK-40,lt-at,10,at*53|0,{...E,sol:DECK-20,v:.6});CK.poussiere(c,CX+dx,DECK-20,(lt-at)/.9,8,at*37|0,.45,['d1','d2'])}
    if(lt>A4.impact){/* dalles brisées : fentes en étoile, écrasées par la fuite ; la braise y refroidit */const f=ez((lt-A4.impact)/.22),a=1-.55*ez((lt-A4.impact-1)/1.5);for(const [w,col] of [[6,'#2a1330'],[3,'rgba(224,88,40,'+a+')'],[1.2,'rgba(255,220,140,'+a+')']]){c.strokeStyle=col;c.lineJoin='miter';const r=rnd(14);for(let i=0;i<9;i++){const an=i/9*TAU+.2+(r()-.5)*.3,L_=(80+r()*110)*f;let q=[CX-10,DECK+8],P0=[q];for(let k=1;k<=5;k++){const d_=L_*k/5,j_=(r()-.5)*.5;q=[CX-10+Math.cos(an+j_)*d_,Math.min(438,Math.max(376,DECK+8+Math.sin(an+j_)*d_*.24))];P0.push(q)}for(let k=0;k<5;k++){c.lineWidth=w*(1-k*.17);c.beginPath();c.moveTo(...P0[k]);c.lineTo(...P0[k+1]);c.stroke()}if(i%2){c.lineWidth=w*.6;c.beginPath();c.moveTo(...P0[3]);c.lineTo(P0[3][0]+(r()-.3)*40*f,Math.min(438,P0[3][1]+6*f));c.stroke()}}}}
    if(devant)d();
    CK.eclats(c,CX,DECK+10,lt-A4.bond,22,71,{...E,vide:1});CK.eclats(c,CX,DECK,lt-A4.impact,30,91,E);CK.poussiere(c,CX,DECK+14,(lt-A4.impact)/1.5,26,81,1.5,['d1','d2']);
    /* le cri : la cendre du pont est chassée en couronne, pas d'anneau */
    const on=(lt-A4.cri)/1.3;if(on>0&&on<1&&!reduce){const r=rnd(33);for(let i=0;i<34;i++){const a=Math.PI*(.75+r()*.95),d_=70+on*(200+r()*300),x_=CX-70+Math.cos(a)*d_,y_=DECK-290+Math.sin(a)*d_*.8,l=(14+r()*26)*(1-on);poly(c,[[x_,y_-1.6*(1-on)],[x_+Math.cos(a)*l,y_+Math.sin(a)*l*.8],[x_,y_+1.6*(1-on)]],i%3?'#ff9a45':'#ffe3a0')}}
    embers(c,t,50,380,580,H,470,37,cl((lt-A4.pont)/2));c.restore()}
  /* ------------------------------------------------ 5 : face-à-face ; la lanterne le sort de l'ombre ------------------------------------------------ */
  function iFace(c,p,t,lt){CK.scene('i5');const u=ez(lt/4.6),z=lp(1.32,1.004,u),w=cl((lt-A5.sort+.2)/1.7),rev=ez(w),ve=ez((lt-A5.sort+.7)/.9),q={fissure:.5},Y=DECK+Math.sin(t*2.2)*1.2,lx=PX+42,ly=DECK-140;
    c.save();cam(c,z,lp(570,480,u),lp(262,248,u));
    pont(c,t,{ix:CX-BX,lan:.55+.45*rev,x:PX-18,feu:.25+.2*rev,sous:()=>{c.fillStyle='rgba(28,8,30,'+.42*(1-rev)+')';c.fillRect(XA,0,XB-XA,540);c.fillStyle=lg(c,0,120,0,400,[[0,'rgba(200,70,46,0)'],[1,'rgba(236,96,50,.34)']]);c.fillRect(XA,120,XB-XA,280)}});
    if(rev<1){c.fillStyle='rgba(20,6,30,'+.34*(1-rev)+')';c.fillRect(XA,360,XB-XA,220)}
    /* la lumière gagne le Colosse de proche en proche : son bord est une vague, pas un cercle dessiné */
    const R=60+w*900,vague=w>0&&w<1?c=>{for(let i=0;i<=40;i++){const a=i/40*TAU,d=R*(1+.03*Math.sin(a*7+t*3)+.02*Math.sin(a*13-t*4));c.lineTo(lx+Math.cos(a)*d,ly+Math.sin(a)*d)}}:null;
    ombreCol(c,CX,Y,CS_,q,t,{env:1.05,rev:w>=1?1:0,veines:w>=1?0:ve*2.5,vague});
    LB.drawWatcher(c,PX-18,DECK,'idle',t,{id:73,glow:.6+.4*rev});
    embers(c,t,40,40,880,H,420,43);c.restore();vign(c,.5);
    const a=ez((lt-A5.titre)/1);if(a>0)rect(c,XA,0,XB-XA,230,lg(c,0,0,0,230,[[0,`rgba(6,5,16,${.85*a})`],[1,'rgba(6,5,16,0)']]));
    LB.title(c,lt,A5.titre,{col:LB.CH_COL[1],sub:_('CHAPTER I · EMBER BRIDGE','CHAPITRE I · EMBER BRIDGE')})}
  return{iMont,iVal,iVeil,iChaine,iFace,libere(){for(const e of [OL,OS,OR])LB.mem.zero(e);OL=OS=OR=null;CK.vide()}};
})();
const CINE=(()=>{
  LB.cine.mount();
  const SC=[
    {d:6,en:'For a thousand winters, the mountain has burned beneath its stone.',fr:'Depuis mille hivers, la montagne brûle sous sa pierre.'},
    {d:7,en:'In the valleys below, the villages sleep, kept safe by a single stone bridge. Beneath its arch lies a foundry forgotten by all, even by those who keep watch.',fr:"Dans les vallées, les villages dorment, à l'abri d'un unique pont de pierre. Sous son arche dort une fonderie oubliée de tous, même de ceux qui veillent."},
    {d:7,en:'On the bridge, a lone silhouette: the Watcher, a member of an order sworn to protect the Bound Spires. His lantern lives with him.',fr:"Sur le pont, une seule silhouette : le Veilleur, membre d'un ordre qui protège les Flèches liées. Sa lanterne vit avec lui."},
    {d:9.5,en:'Tonight, a chain gives way beneath the mountain. The Ember Colossus climbs toward the light.',fr:"Cette nuit, une chaîne cède sous la montagne. Le Colosse de braise remonte vers la lumière."},
    {d:7.5,en:'If the Watcher falls, the fire will reach the villages.',fr:'Si le Veilleur tombe, le feu atteindra les villages.'}
  ];
  /* plans : dessinés par les fonctions de DA, sur le contexte du cadre (repère 960 x 540) */
  const DRAW=[(p,t,lt,st,c)=>DA.iMont(c,p,t),(p,t,lt,st,c)=>DA.iVal(c,p,t),(p,t,lt,st,c)=>DA.iVeil(c,p,t),(p,t,lt,st,c)=>DA.iChaine(c,p,t,lt),(p,t,lt,st,c)=>DA.iFace(c,p,t,lt)];
  /* bande-son : un seul fichier (sounds/musique-intro.mp3, toute la musique et les bruits de la séquence), du début à la fin ou à « Passer » (bandeSon : 64-music.js) */
  const SON=bandeSon('musique-intro');
  return LB.cine.create({key:'intro',onStart:()=>SON.start(),onEnd:()=>{SON.stop();DA.libere();LB.da.free()},scenes:SC.map((s,i)=>Object.assign({draw:DRAW[i]},s))});
})();
