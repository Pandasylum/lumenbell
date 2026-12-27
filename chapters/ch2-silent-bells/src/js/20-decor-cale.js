/* ================= Phase II · la cale de l'épave =================
   La lune entre par la brèche : elle éclaire la tranche de la coque, le flanc des membrures et le plancher, planche par planche ; les membrures rompues portent leur ombre vers nous.
   La lanterne réchauffe la muraille et le bois autour du Veilleur. La brèche est cassée virure par virure, et montre le vrai large de la phase III, vivant.
   Repère de l'écran (sol GY 430). Point de fuite V = celui du plafond (480, 250). Mêmes places qu'avant : brèche, trappe, cloches, membrures, caisses. */
DEC.T.cale={V:[480,250],membrures:[22,150,286,400,946],lan:{x:300,y:318,r:285,sx:232,sy:62,sol:478,f:[4.7,3.1]},
  gouttes:[[132,3.3,446],[300,4.6,470],[420,5.4,452],[566,3.9,486],[760,4.9,444],[872,6.1,476]],goutte:{fall:.55,ring:.9},
  embruns:{n:18,v:30,a:.6},hamac:{x0:162,x1:276,y:204,sag:38,f:.7,amp:5},crochet:{x:66,y:0,len:150,per:7.6,amp:.05}};
DEC.CALE=(()=>{const lp=LB.da.lp,{TAU,cl,rn,lg,rect,B,XL,XR,XW,AX,still,pp,poly,line,mix,ton,put,bande,fenetre}=DK,K=DEC.T.cale,V=K.V,G0=GY,PLAF=58,LIS='214,255,240',BR=[690,250];
  const BOIS=['#0a1519','#2c3c3d','#93aca0'],BOISC=['#33200f','#8f5f36','#ffcf8c'],f=(x,y,k)=>[V[0]+(x-V[0])*k,V[1]+(y-V[1])*k];
  const chaud=(x,y)=>{const L=K.lan,d=Math.hypot((x-L.x),(y-L.y)*1.05)/L.r;return d<1?.92*Math.pow(1-d,1.45):0};
  /* la brèche : une forme douce, puis chaque virure casse à sa place */
  const HV=24,rj=rn(41),VIR=[];for(let y=PLAF-6;y<G0;y+=HV){const u=cl((y+HV/2-PLAF)/(G0-PLAF)),g=462-26*Math.sin(u*Math.PI*1.1)+30*Math.pow(u,3)+(rj()-.5)*46,d=916+18*Math.sin(u*Math.PI)-26*Math.pow(u,4)+(rj()-.5)*34;
    const ec=(x,s)=>{const a=rj(),l=a<.3?24+rj()*22:a<.7?8+rj()*10:3,m=.25+rj()*.5,T=[[x,y+.6]];if(a<.7)T.push([x+s*l,y+HV*m],[x+s*l*.22,y+HV*(m+.16)]);else T.push([x+s*l,y+HV*.5]);T.push([x-s*rj()*5,y+HV-.6]);return T};VIR.push({y,g0:g,d0:d,g:ec(g,1),d:ec(d,-1)})}
  /* le pan de coque derrière l'Ancien, que sa rage détruit : 0 entier, 1 enfoncé autour du choc (940, 220), 2 éventré jusqu'au pont. Mêmes virures, même cassure que la brèche */
  const rk=rn(77),CH=[940,220],esq=(x,y,s)=>{const a=rk(),l=a<.35?20+rk()*20:a<.75?8+rk()*9:3,m=.25+rk()*.5,T=[[x,y+.6]];if(a<.75)T.push([x+s*l,y+HV*m],[x+s*l*.22,y+HV*(m+.16)]);else T.push([x+s*l,y+HV*.5]);T.push([x-s*rk()*5,y+HV-.6]);return T};
  const ENF=[];for(const v of VIR){const u=cl((v.y+HV/2-PLAF)/(G0-PLAF)),a=846+(rk()-.5)*22-10*Math.sin(u*Math.PI),b=886+112*Math.pow(Math.sin(Math.PI*cl(u*.9+.05)),.45)+(rk()-.5)*20;v.D=[[a,esq(a,v.y,-1)],null,[b,esq(b,v.y,-1)]];v.D[1]=v.D[0];
    const q=(v.y+HV/2-CH[1])/76;if(Math.abs(q)<1){/* le poing n'ouvre pas un cadre : chaque planche casse à sa longueur, plus loin d'un côté que de l'autre */const w=54*Math.sqrt(1-q*q)+(rk()-.5)*10,j=ENF.length%7,g=CH[0]-w*[.35,1.12,.62,1.24,.8,1.1,.3][j],d=CH[0]+w*[.95,.5,1.2,.74,1.14,.42,.7][j];ENF.push({y:v.y,g0:g,d0:d,g:esq(g,v.y,1),d:esq(d,v.y,-1)})}}
  const trou=RPR.trou=(k,st)=>{const p=new Path2D(),pose=(R,D,kg,kd)=>{const G=[],E_=[];for(const v of R){const [d0,d]=D(v);if(k){G.push([v.g0-3,v.y],[v.g0+3,v.y+HV]);E_.push([d0+3,v.y],[d0-3,v.y+HV])}else{G.push(...v.g);E_.push(...d)}}[...G.map(([x,y])=>[x+kg,y]),...E_.reverse().map(([x,y])=>[x-kd,y])].forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath()};pose(VIR,v=>v.D[st],k,k*.6);if(st===1)pose(ENF,v=>[v.d0,v.d],k*.5,k*.4);return p};
  /* état : posé par le combat (S.murC) ou lu dans la Lame de fond ; le mur reste détruit jusqu'à la fin de la phase */
/* état du mur : S.murC (0 entier, 1 troué, 2 tombé) ; posé par la rage de l'Ancien, sinon le mur reste entier */
  let MC=0,MT=-99;const etat=()=>{const n=S.murC|0;if(n!==MC){MC=n;MT=gt}return n};
  const lumM=(x,y)=>{const dx=x<BR[0]?Math.max(0,470-x):Math.max(0,x-910),d=dx/210;return cl(.14+.5*Math.pow(cl(1-d),2)*(1-.35*Math.abs(y-250)/200)+.06*cl(1-y/500))};
  const PALC={bois:['#0a1519','#172528','#2c3c3d','#546862','#93aca0','#d4eadd'],chaud:['#1a110c','#33200f','#61401f','#8f5f36','#cc9257','#ffd699'],fer:['#090d11','#1a2024','#343c3f','#58625f','#8f9c94','#d4e2d6'],chaudFer:['#140d0b','#33241c','#5a4030','#8a6547','#c79a6c','#ffe0b0']},BP=LB.bois.de({...PALC,jour:(x,y)=>1.35*chaud(x,y>66?y:92+y*.6)});
  /* membrure courbe, trois faces ; le flanc est tourné vers la brèche */
  function membrure(c,x,w,lit,seed,o){o=o||{};const y0=PLAF-2,y1=G0+6,n=16,s=x<BR[0]?1:-1,A=[],D=[],G=[],bul=u=>-s*Math.sin(Math.PI*cl(u))*9;
    for(let i=0;i<=n;i++){const u=i/n,y=y0+(y1-y0)*u,xx=x+bul(u),ww=w*(1+.16*u);A.push([xx-ww/2,y]);D.push([xx+ww/2,y]);G.push([xx+s*(ww/2+9),y-3])}
    const F=s>0?D:A;c.fillStyle='rgba(2,8,12,.42)';c.fill(pp([...A.map(q=>[q[0]-10,q[1]]),...D.slice().reverse().map(q=>[q[0]+14,q[1]])]));
    poly(c,[...F,...G.slice().reverse()],ton(BOIS,.22+.72*lit));BF.planche(c,(u,z)=>{const q=u*n,k=Math.min(n-1,q|0),e=q-k,a=F[k],b=F[k+1],d=G[k],g=G[k+1];return[lp(lp(a[0],b[0],e),lp(d[0],g[0],e),z),lp(lp(a[1],b[1],e),lp(d[1],g[1],e),z)]},y1-y0,13,.3+.42*lit,seed*3+2,{net:1,noeud:0,bom:.5,j:1});
    for(let i=0;i<n;i++){const m=(A[i][0]+D[i][0])/2,y=(A[i][1]+A[i+1][1])/2,h=chaud(m,y),k=.3+.16*lit;let col=ton(BOIS,k),cb=ton(BOIS,k*.55);if(h>.02){col=mix(col,ton(BOISC,cl(h*1.05)),cl(h*1.3));cb=mix(cb,ton(BOISC,h*.55),cl(h*1.2))}
      poly(c,[A[i],D[i],[D[i+1][0],D[i+1][1]+.6],[A[i+1][0],A[i+1][1]+.6]],col);const a=s>0?A:D,z=s*w*.34;poly(c,[a[i],[a[i][0]+z,a[i][1]],[a[i+1][0]+z,a[i+1][1]+.6],[a[i+1][0],a[i+1][1]+.6]],cb)}
    const FP=pp([...A,...D.slice().reverse()]);c.save();c.clip(FP);{const ix=(T,u)=>{const z=Math.min(.9999,u)*(T.length-1),i=z|0,k=z-i;return[T[i][0]+(T[i+1][0]-T[i][0])*k,T[i][1]+(T[i+1][1]-T[i][1])*k]},P_=(u,v)=>{const a=ix(A,u),b=ix(D,u);return[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]};BP.planche(c,P_,y1-y0,w+8,.3+.24*lit,seed*3+1,{net:1,noeud:2,j:x<BR[0]?1:0,cl:u=>-.12*cl((u-.8)/.2)});
      B(c,null,[x-w-8,y1-96,w*2+16,96],20,'rgba(38,120,96,.26)',seed+2,1.57,24,4);for(let y=y0+36,i=0;y<y1;y+=62)for(const q of[.24,.76]){const p=P_((y+(q<.5?-7:6)-y0)/(y1-y0),q);if(p[1]<y1-8)BP.clou(c,p[0],p[1],2.4,.42,seed+i++,1)}}c.restore();
    line(c,F,'rgba('+LIS+','+(.15+.4*lit)+')',1.1);line(c,G,'rgba('+LIS+','+(.1+.4*lit)+')',1);const L=s>0?A:D;for(let i=0;i<n;i++){const h=chaud(L[i][0],L[i][1]);const near=L[i][0]>K.lan.x-10?h:0;if(near>.1)line(c,[L[i],L[i+1]],'rgba(255,216,150,'+Math.min(.9,near*1.5)+')',1.7)}
    if(x<K.lan.x)for(let i=0;i<n;i++){const h=chaud(D[i][0],D[i][1]);if(h>.12)line(c,[D[i],D[i+1]],'rgba(255,216,150,'+Math.min(.9,h*1.5)+')',1.8)}
    /* courbe de pied : équerre qui vient vers nous */}
  function pied(c,x,lit,seed){const w=24;const ww=w*.58,a=[x-ww,G0-58],b=[x+ww,G0-58],e=f(x-ww,G0,1.1),g=f(x+ww,G0,1.1),q=x<V[0]?1:-1;poly(c,q>0?[b,[x+ww,G0+4],g]:[a,[x-ww,G0+4],e],ton(BOIS,.1+.5*lit));BF.planche(c,q>0?LB.bois.pose([b,[b[0]+.5,b[1]],g,[x+ww,G0+4]]):LB.bois.pose([a,[a[0]-.5,a[1]],e,[x-ww,G0+4]]),62,14,.16+.45*lit,seed+93,{net:1,noeud:0});const h=chaud(x,G0-20);poly(c,[a,b,g,e],h>.05?mix(ton(BOIS,.4),ton(BOISC,h),cl(h*1.6)):ton(BOIS,.34+.2*lit));BP.planche(c,LB.bois.pose([a,b,g,e]),62,ww*2+6,.4+.18*lit,seed+90,{net:1,noeud:0});BP.clou(c,x,G0-40,2.6,.42,seed,0);line(c,[b,g],'rgba('+LIS+','+(.25+.5*lit)+')',1.4);line(c,[a,e],'rgba(3,9,12,.6)',1.1);line(c,[e,g],'rgba('+LIS+',.3)',1.2);
      c.fillStyle='rgba(2,8,12,.5)';c.beginPath();c.ellipse((e[0]+g[0])/2,e[1]+2,ww+8,3,0,0,TAU);c.fill()}
  /* membrure rompue dans la brèche, en contre-jour, bout éclaté */
  function moignon(c,x,y,l,w,sens,seed){const r=rn(seed),yy=y+sens*l,F=pp([[x-w/2,y],[x+w/2,y],[x+w/2-1,yy-sens*5],[x+w*.24,yy+sens*(8+r()*12)],[x+w*.05,yy-sens*4],[x-w*.2,yy+sens*(14+r()*10)],[x-w/2+1,yy-sens*8]]);
    poly(c,[[x+w/2,y],[x+w/2+6,y],[x+w/2+5,yy-sens*10],[x+w/2-1,yy-sens*5]],'#0a171c');c.fillStyle='#142a30';c.fill(F);c.save();c.clip(F);BP.planche(c,LB.bois.pose([[x-w/2,y],[x+w/2,y],[x+w/2,yy+sens*24],[x-w/2,yy+sens*24]]),l+24,w,.32,seed+80,{net:1,noeud:0});c.restore();line(c,[[x-w/2,y],[x-w/2+1,yy-sens*8],[x-w*.2,yy+sens*12]],'rgba('+LIS+',.75)',1.4);line(c,[[x+w/2+6,y],[x+w/2+5,yy-sens*10]],'rgba('+LIS+',.6)',1.2)}
  /* les objets communs (LB.objets), dans ce bois, ce bronze et ce chanvre */
  const BRZ={fer:['#0c0b0d','#261a18','#4d3127','#7f5240','#b98463','#f0c49a'],chaudFer:['#160c0a','#3c2114','#754626','#ad713f','#e2ab6a','#ffe6b4']},JR=(x,y)=>1.35*chaud(x,y),BZ=LB.bois.de({...PALC,...BRZ,jour:JR}),CH_=LB.bois.de({...PALC,bois:['#0f1312','#262a24','#464838','#6d6a50','#a09a78','#dcd8b4'],chaud:['#1c120a','#3f2a14','#73522a','#a87f45','#dcb673','#ffeab4'],jour:JR}),OB=LB.objets({bois:BP,metal:BZ,corde:CH_,lum:[.6,-.6]});
  const caisse=(c,x0,x1,y0,y1,seed,v)=>{const k=1.1,q=(x,y,z)=>f(x,y,z);const Q=[q(x0,y0,k),q(x1,y0,k),q(x1,y1,k),q(x0,y1,k)],e=Q[2],d=Q[3];if(y1>=G0)for(const [z,a] of[[16,.25],[8,.35]])poly(c,[[d[0]-z*.4,d[1]],[e[0]+z*1.6,e[1]-3],[e[0]+z,e[1]+z*.4],[d[0],d[1]+z*.4]],'rgba(2,8,12,'+a+')');OB.caisse(c,Q,[q(x0,y0,1),q(x1,y0,1),q(x1,y1,1),q(x0,y1,1)],v,seed)};
  /* bordé : chaque virure est une vraie planche, sa lumière glisse sans marche d'un bout à l'autre */
  function coque(c){const r=rn(5);rect(c,XL-10,PLAF-26,XW+20,G0-PLAF+40,'#050b0f');for(let y=PLAF-6,n=0;y<G0+4;y+=HV,n++){let x=XL-10-r()*300;while(x<XR+10){const w=130+r()*170,j=(r()-.5)*.09,m=lumM(x+w/2,y+12),v=.13+.52*m+j;
      if(x+w>XL-10){BP.planche(c,LB.bois.rectP(x+.7,y+.7,w-1.4,HV-1.3),w,HV,v,n*41+Math.round(x+900),{bom:.75,cl:(u,z)=>.52*(lumM(x+w*u,y+HV*z)-m)});for(const a of[x+5,x+w-6])for(const b of[.27,.72])BP.clou(c,a,y+HV*b,1.25,v+.04,Math.round(a)+n,0)}x+=w}}}
  const mur=st=>c=>{const r=rn(22),T=trou(0,st);
    /* bordé, virure par virure */
    coque(c);
    /* rouille des clous, algues au pied, bas mouillé */
    for(let i=0;i<120;i++){const x=XL+r()*XW,y=PLAF+r()*(G0-PLAF);c.strokeStyle='rgba(128,72,46,'+(.1+r()*.14)+')';c.lineWidth=2+r()*3;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*3,y+12+r()*34);c.stroke()}
    B(c,null,[XL,350,XW,84],150,'rgba(34,110,90,.24)',7,1.5,26,5);rect(c,XL,G0-30,XW,34,lg(c,0,G0-30,0,G0,[[0,'rgba(2,10,14,0)'],[1,'rgba(2,10,14,.55)']]));
    rect(c,XL,PLAF,XW,92,lg(c,0,PLAF,0,PLAF+92,[[0,'rgba(2,7,11,.72)'],[1,'rgba(2,7,11,0)']]));
    /* hublots */
    /* le large vu par le verre : le même horizon que par la brèche */
    [[96,285],[232,277]].forEach(([x,y],i)=>OB.hublot(c,x,y,25,.44,11+i*6,{V,vue:(c,X,Y,q)=>{const h=314;rect(c,X-q,Y-q,2*q,2*q,lg(c,0,170,0,h,[[0,'#123f5c'],[.5,'#2a7f8c'],[.85,'#74c6ba'],[1,'#c4efd8']]));const n=rn(i+8);
      for(let k=0;k<3;k++){const a=X-q+n()*q*1.4,b=Y-q*.6+k*q*.42;c.fillStyle='rgba(214,250,232,'+(.16+.1*k)+')';c.beginPath();c.moveTo(a-q*.7,b);c.quadraticCurveTo(a,b-3.4,a+q*.5,b-1);c.quadraticCurveTo(a+q*.9,b-.4,a+q*1.2,b+.8);c.quadraticCurveTo(a,b+1.4,a-q*.7,b);c.fill()}
      if(Y+q>h){rect(c,X-q,h,2*q,2*q,lg(c,0,h,0,h+16,[[0,'#3f9a98'],[1,'#0f4350']]));for(let k=0;k<7;k++){const a=X-q+n()*2*q,b=h+1.5+k*1.6;c.fillStyle='rgba(222,255,240,.5)';c.fillRect(a-2-k*.5,b,4+k,.7)}}}}));
    /* tranche de la coque : seconde peau, puis épaisseur prise par la lune */
    c.save();c.globalCompositeOperation='destination-out';c.fill(T);c.restore();
    c.save();c.clip(T);{const A=new Path2D();A.rect(XL,0,XW,G0+4);A.addPath(trou(17,st));c.save();c.clip(A,'evenodd');for(const v of VIR)BF.planche(c,LB.bois.rectP(400,v.y,640,HV-.6),640,HV,.5,v.y+7,{bom:1.3,noeud:3});c.restore();c.strokeStyle='rgba('+LIS+',.7)';c.lineWidth=1.1;c.lineJoin='round';c.stroke(trou(17,st))}c.restore();
    c.strokeStyle='rgba(3,9,12,.6)';c.lineWidth=1.3;c.lineJoin='round';c.stroke(T);
    /* serres : longues pièces à trois faces, cassées à la brèche */
    for(const[y0,y1]of[[124,140],[322,340]])for(const[x0,x1,q]of[[XL-10,430,1],[st===2?1012:872,XR+10,-1]]){const up=y0>V[1];if(up)BP.planche(c,LB.bois.rectP(Math.min(x0,x1),y0-5,Math.abs(x1-x0),5),Math.abs(x1-x0),9,.4,y0+9,{net:1,noeud:0,cl:u=>.3*(lumM(lp(Math.min(x0,x1),Math.max(x0,x1),u),y0)-.3)});else poly(c,[[x0,y1],[x1,y1],[x1,y1+5],[x0,y1+5]],ton(BOIS,.05));
      const F=q>0?pp([[x0,y0],[x1,y0],[x1+22,y0+4],[x1+8,y0+7],[x1+30,y0+11],[x1+4,y1],[x0,y1]]):pp([[x1,y0],[x0,y0],[x0-18,y0+5],[x0-6,y0+8],[x0-22,y0+12],[x0,y1],[x1,y1]]);c.save();c.clip(F);{const A=Math.min(x0,x1)-30,Z=Math.max(x0,x1)+40,n=Math.ceil((Z-A)/230);for(let i=0;i<n;i++){const x=A+(Z-A)*i/n,w=(Z-A)/n,m=lumM(x+w/2,y0);BP.planche(c,LB.bois.rectP(x+.6,y0,w-1.2,y1-y0),w,y1-y0,.22+.5*m,y0+i,{cl:u=>.5*(lumM(x+w*u,y0)-m)});for(const e of[x+7,x+w-8])BP.clou(c,e,y0+(y1-y0)/2,2,.24+.4*m,i+y0,0)}}c.restore();rect(c,Math.min(x0,x1),y1+(up?0:5),Math.abs(x1-x0),5,'rgba(2,8,12,.4)')}
    /* échelle rompue */
    OB.echelle(c,[320,352,PLAF+4,G0+3,5],.4,51,[4,8],3);
    /* anneaux et bouts de chaîne, cordage au taquet */
    for(const[x,y,l]of[[196,152,46],[50,200,34]]){const h=chaud(x,y+20),K=LB.chaine.de(h>.1?'#5a3a26':'#3a2c2a',h>.1?'#dca26c':'#9a7660'),P=[];for(let i=0;i<=10;i++)P.push([x+Math.sin(i*.5)*.4,y+i*l/10]);for(const[d,a]of[[5,.2],[3,.34]]){c.strokeStyle='rgba(2,8,12,'+a+')';c.lineWidth=5;c.beginPath();c.moveTo(x+d,y+3);c.lineTo(x+d,y+l+4);c.stroke()}K.attache(c,x,y,4.6,.5);K.fil(c,P,4.6,.5)}
    /* cordage pendu à son taquet */{const x=226,y=340;BZ.tige(c,[[x-9,y-5],[x,y-3],[x+9,y-5]],4,.4);BZ.clou(c,x,y-3,2.6,.5,3,0);for(let i=0;i<4;i++){const P=[];for(let j=0;j<=26;j++){const t=j/26*TAU-Math.PI/2;P.push([x+(i-1.5)*1.6+Math.cos(t)*(11-i*1.5),y+17+i*1.5+Math.sin(t)*(19-i)])}OB.corde(c,P,3.6,.42,i)}OB.corde(c,[[x-7,y+9],[x,y+11.5],[x+7,y+9]],3.8,.5,9)}
    /* membrures rompues dans la brèche */
    moignon(c,544,PLAF,50,18,1,5);moignon(c,536,G0,34,18,-1,8);
    if(st){moignon(c,946,PLAF,st===1?98:58,24,1,6);moignon(c,946,G0,st===1?160:206,26,-1,9)}if(st===2)moignon(c,886,G0,40,18,-1,7);
    if(AX){membrure(c,-108,22,.05,71,{});membrure(c,1068,22,.1,72,{})}
    K.membrures.forEach((x,i)=>{if(!nu_||x!==400)return (st&&x===946)||membrure_(x,i);c.save();c.clip(RIP.memb.reste);membrure_(x,i);c.restore()});function membrure_(x,i){return membrure(c,x,24,x===400?.72:x===286?.36:x>900?.45:.14,60+i,{nu:x===150||x===286})}}
  /* ce qui repose sur le pont se peint après lui : pieds de membrures, caisses, tonneaux, glène */
  const PIED=i=>c=>pied(c,K.membrures[i],K.membrures[i]===400?.72:K.membrures[i]>900?.45:.14,60+i);
  function poses(c){K.membrures.forEach((x,i)=>{if(x!==150&&x!==286&&x!==946)PIED(i)(c)});if(AX)pied(c,-108,.05,71);
    caisse(c,44,112,366,G0+7,31,.3);caisse(c,54,100,330,366,38,.36);OB.tonneau(c,196,G0+9,20,60,.36,3,.16);OB.tonneau(c,262,G0+11,18,50,.36,4,.2);OB.glene(c,440,G0+10,25,5,.46,3)}
  /* plancher : la lune par la brèche, planche par planche ; ombres de ce qui se tient dans la brèche */
  const lumS=(x,y,X=690)=>{const u=(y-G0)/110,xc=X+(X-V[0])*u*.42,w=170+u*150,d=Math.abs(x-xc)/w;return cl(.1+.84*Math.pow(cl(1.12-d),1.3)*(1-.32*u))},chaudS=(x,y)=>{const L=K.lan,d=Math.hypot((x-L.x)/L.sx,(y-L.sol)/L.sy);return d<1?.96*Math.pow(1-d,1.2):0};
  /* le pont : des bordages en fuite, chacun d'une seule pièce, clous aux bouts */
  const BF=LB.bois.de(PALC),BS=LB.bois.de({...PALC,jour:(x,y)=>1.5*chaudS(x,y)});
  function pont(c,K_,lu){const r=rn(23),pas=70,ya=G0,yb=H+12,fx=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]),n=Math.ceil((XW/2+60)*((H-V[1])/(ya-V[1]))/pas)+1;rect(c,XL-10,ya,XW+20,yb-ya,'#04090d');
    for(let i=-n;i<=n;i++){const xb=V[0]+i*pas,L=[ya];let y=ya+10+r()*52;while(y<yb-10){L.push(y);y+=(y-V[1])*(.42+r()*.4)}L.push(yb);
      for(let q=0;q<L.length-1;q++){const y0=L[q],y1=L[q+1],g=(r()-.5)*.09,S=r()*900|0,a=fx(xb+.9,y0),b=fx(xb+pas-.9,y0),d=fx(xb+pas-.9,y1),e=fx(xb+.9,y1);if(Math.max(b,d)<XL-10||Math.min(a,e)>XR+10)continue;
        const P=LB.bois.pose([[a,y0+.6],[b,y0+.6],[d,y1-.6],[e,y1-.6]]),o=P(.5,.5),m=lu(o[0],o[1]),v=.12+.56*m+g;K_.planche(c,P,Math.max(70,(y1-y0)*4.2),58,v,S+i*7+400,{j:o[0]<690?1:0,bom:.6,cl:(u,z)=>{const p=P(u,z);return .56*(lu(p[0],p[1])-m)+(K_===BS?.34*chaudS(p[0],p[1]):0)}});
        for(const u of[.03,.97])for(const z of[.24,.74]){const p=P(u,z);if((u<.5?q>0:q<L.length-2)&&y1-y0>14)K_.clou(c,p[0],p[1],1.1+(p[1]-G0)*.007,v+.02,S+z*10|0,0)}}}}
  const YS=[G0,H+12],solD=(ch,ouv)=>c=>{pont(c,ch?BS:BF,ouv?(x,y)=>Math.max(lumS(x,y),lumS(x,y,900)*.92):(x,y)=>lumS(x,y));
    const pj=(x,y)=>x+(x-690)*(y-G0)/170;c.save();for(const[x,w]of[[544,18]])poly(c,[[x-w/2,G0],[x+w/2,G0],[pj(x+w/2,H+12),H+12],[pj(x-w/2,H+12),H+12]],'rgba(2,9,13,.36)');poly(c,[[408,G0],[446,G0],[pj(440,H+12),H+12],[pj(392,H+12),H+12]],'rgba(2,9,13,.4)');c.restore();
    const r=rn(31);for(let i=0;i<110;i++){const v=r()*r(),y=G0+4+v*104,x=690+(r()-.5)*(260+(y-G0)*2.2),l=8+r()*36*(.5+v);c.fillStyle='rgba(224,255,242,'+(.1+r()*.32*(1-v*.6))+')';c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-1.1-v,x+l,y);c.quadraticCurveTo(x,y+1.1+v,x-l,y);c.fill()}
    rect(c,XL,G0,XW,9,lg(c,0,G0,0,G0+9,[[0,'rgba(2,8,12,.6)'],[1,'rgba(2,8,12,0)']]))};
  /* plafond : barrots en fuite, dessous du pont, courbes ; la trappe reste au jeu (elle s'ouvre), son battant fermé prend ce bois */
  /* le trou : t(a, b, e) : a de gauche à droite, b vers le fond, e vers le haut, dans la fuite du plafond */
  const TP=[52,316,56],tr=(a,b,e)=>{const q=1/(1+b*TP[2]/(V[1]-TP[2]));return[V[0]+(TP[0]+(TP[1]-TP[0])*a-V[0])*q,V[1]-V[1]*(1+(e||0))*q]},QT=[tr(0,0),tr(1,0),tr(1,1),tr(0,1)];
  /* la trappe est au-dessus de lui : sa lanterne l'éclaire par en dessous, plus à droite */const BT=LB.bois.de({...PALC,jour:(x,y)=>cl(.74-Math.hypot((x-292)/330,(y-70)/170)*.55)});
  function plafond(c){const fu=(x,y)=>[V[0]+(x-V[0])*(V[1]-y)/V[1],y];const r=rn(9);
    const m=new Path2D();m.rect(XL-10,-20,XW+20,PLAF+22);QT.forEach((p,i)=>i?m.lineTo(p[0],p[1]):m.moveTo(p[0],p[1]));m.closePath();c.save();c.clip(m,'evenodd');rect(c,XL-10,-20,XW+20,90,'#060d11');
    for(let x=-1000;x<2000;x+=34){const a=fu(x,-10),b=fu(x+33,-10),d=fu(x+33,58),e=fu(x,58),mx=(d[0]+e[0])/2,k=.1+.26*cl(1-Math.abs(mx-660)/330)+r()*.1,h=chaud(mx,150)*.9;BP.planche(c,LB.bois.pose([a,b,d,e]),110,33,k*.8,Math.round(x)+2003,{j:mx<V[0]?1:0})}
    for(let x=-660;x<=1700;x+=118){const a=fu(x,-10),b=fu(x+22,-10),d=fu(x+22,60),e=fu(x,60),q=(e[0]+d[0])/2<V[0]?1:-1,mx=(d[0]+e[0])/2,h=chaud(mx,130),lt=cl(1-Math.abs(mx-690)/300);poly(c,q>0?[b,[b[0]+13,b[1]],[d[0]+9,d[1]],d]:[a,[a[0]-13,a[1]],[e[0]-9,e[1]],e],mix(ton(BOIS,.3+.5*lt),ton(BOISC,h*1.2),cl(h*1.6)));poly(c,[a,b,d,e],mix(ton(BOIS,.16+.1*lt),ton(BOISC,h*.7),cl(h*1.5)));line(c,q>0?[b,d]:[a,e],h>.1?'rgba(255,214,150,'+(.3+h)+')':'rgba('+LIS+','+(.2+.6*lt)+')',1.4)}
    c.restore();
    /* le cadre de la trappe : quatre pièces assemblées sous le pont, une équerre de fer aux angles */
    {const w=.05,F=(a0,b0,a1,b1,e)=>[tr(a0,b0,e),tr(a1,b0,e),tr(a1,b1,e),tr(a0,b1,e)],o=-.012;for(const [Q,g,sd] of [[F(-w,-.1,0,1.06,o),1,3],[F(1,-.1,1+w,1.06,o),0,4]]){poly(c,Q.map(q=>[q[0]+(g?-3:4),q[1]+3]),'rgba(2,8,12,.5)');BT.planche(c,LB.bois.pose(Q),230,13,.44,sd,{j:g,noeud:0});
      for(const b of[.12,.5,.86]){const q=tr(g?-w/2:1+w/2,b,o);BT.clou(c,q[0],q[1],1.9,.42,sd*9+Math.round(b*10),0)}}}}
  /* la trappe fermée, vue d'en dessous : un puits dans l'épaisseur du pont, le panneau posé en haut. Six planches, deux traverses, deux pentures qui viennent de la gauche (elle s'ouvre de ce côté), un anneau qui pend */
  const HT=.085;function trappe(c){rect(c,0,-5,480,70,'#05090c');panneau(c);parois(c)}
  function panneau(c){const po=LB.bois.pose,h=HT,q=(a0,b0,a1,b1,e)=>[tr(a0,b0,e),tr(a1,b0,e),tr(a1,b1,e),tr(a0,b1,e)];
    const n=6,J=[0,.15,.335,.49,.66,.845,1];for(let i=0;i<n;i++){const a=J[i]+.004,b=J[i+1]-.004;BT.planche(c,po([tr(a,-.12,h),tr(b,-.12,h),tr(b,1.04,h),tr(a,1.04,h)]),300,264*(b-a),.42+[.03,-.03,.05,-.01,-.05,.02][i],61+i,{j:1,noeud:[1,0,1,2,0,1][i],cl:(u,v)=>-.2*Math.pow(cl((u-.72)/.28),1.4)-(i===0?.16*(1-v):0)})}
    /* le jour de la salle d'en haut passe par deux joints */for(const [a,b0,b1,k] of[[J[2],.3,.62,.7],[J[4],.02,.27,.5]]){const p=tr(a,b0,h),e=tr(a,b1,h),g=c.createLinearGradient(p[0],p[1],e[0],e[1]);for(const[u,z]of[[0,0],[.3,k],[.7,k*.8],[1,0]])g.addColorStop(u,'rgba(176,240,220,'+z+')');line(c,[p,e],g,1.1)}
    for(const [b0,sd] of[[.27,71],[.72,72]]){const b1=b0+.13,e=h-.028;/* l'ombre, la face vers nous, le dessous */poly(c,q(.02,b1,.985,b1+.09,h),'rgba(2,6,9,.5)');BT.planche(c,po([tr(.02,b0,h),tr(.02,b0,e),tr(.985,b0,e),tr(.985,b0,h)]),258,7,.24,sd,{noeud:0,j:1});BT.planche(c,po([tr(.02,b0,e),tr(.02,b1,e),tr(.985,b1,e),tr(.985,b0,e)]),258,28,.5,sd+4,{noeud:1});
      BT.bande(c,po([tr(.0,b0+.035,e),tr(.0,b1-.03,e),tr(.7,b1-.03,e),tr(.7,b0+.035,e)]),180,12,.46,sd,{pointe:17,ep:[.5,1.3],clous:[.1,.32,.55,.78],q:1.9,coule:0});for(const a of[.79,.93]){const p=tr(a,b0+.065,e);BT.clou(c,p[0],p[1],1.8,.42,sd+Math.round(a*30),0)}}
    /* platine, oeil, anneau : il pend, donc droit vers le bas */{const a=.8,b=.53,e=h-.004;BT.bande(c,po([tr(a-.055,b-.045,e),tr(a-.055,b+.05,e),tr(a+.055,b+.05,e),tr(a+.055,b-.045,e)]),29,20,.38,81,{ep:[.6,1.2],clous:[.14,.86],q:1.6,coule:0});const p=tr(a,b,e),R=[];for(let i=0;i<=26;i++){const g=-Math.PI/2+TAU*i/26;R.push([p[0]+Math.cos(g)*6.4,p[1]+9.6+Math.sin(g)*7.4])}BT.tige(c,R,2.7,.44);BT.tige(c,[[p[0]-2.6,p[1]-.5],[p[0]-2.2,p[1]+3],[p[0],p[1]+4.2],[p[0]+2.2,p[1]+3],[p[0]+2.6,p[1]-.5]],2.1,.5)}}
  function parois(c){const po=LB.bois.pose,h=HT;
    /* les parois du puits : au fond et à gauche, deux madriers l'un sur l'autre */for(const [e0,e1,k] of[[h,h*.5,.2],[h*.5,0,.33]]){BT.planche(c,po([tr(-.01,1,e0),tr(-.01,1,e1),tr(1.01,1,e1),tr(1.01,1,e0)]),264,11,k,91+Math.round(k*10),{j:1,bom:.7,noeud:1});BT.planche(c,po([tr(0,-.1,e0),tr(0,-.1,e1),tr(0,1,e1),tr(0,1,e0)]),270,11,k+.1,95+Math.round(k*10),{j:1,bom:.7,noeud:0})}
    line(c,[tr(0,1,0),tr(0,1,h)],'rgba(2,6,9,.85)',1.6);
  }
  /* elle s'ouvre (entrée de la phase II) : o de 0 à 1, elle tourne vers le haut sur ses pentures de gauche. Le panneau cuit est posé dans sa vraie perspective ; derrière, le jour de la salle des miroirs */
  function ouvre(c,o){const th=o*1.25,C=Math.cos(th),Z=Math.sin(th)*1.05,k=SC,e=DA2.plane('p1','n-c-battant',k,()=>LB.cacheLayer(420,PLAF+30,q=>{q.translate(0,26);panneau(q)},{k,y0:0}));c.save();c.clip(pp(QT));
    c.fillStyle=lg(c,0,0,0,PLAF,[[0,'#cdf6e6'],[.6,'#7ccabb'],[1,'#3c8483']]);c.fillRect(0,-5,480,70);
    /* le plafond de la salle, très haut, deux nervures */for(const x of[150,262])line(c,[[x-46,-6],[x+22,64]],'rgba(34,96,100,.34)',7);
    /* la charnière est une droite : tout le mouvement tient dans une seule transformation */{const p=tr(0,0,HT),r=tr(0,1,HT),g=(r[0]-p[0])/(r[1]-p[1]),x0=p[0]-g*p[1],m=-V[1]*Z/(TP[1]-TP[0]);c.save();c.transform(C,m,g*(1-C),1-m*g,x0*(1-C),-m*x0);c.drawImage(e,0,-26,e.width/k,e.height/k);c.restore()}
    /* le chant du battant, face à nous quand il se lève */{const E=(b,d)=>tr(C+d*Math.sin(th),b,HT+Z-d*C);BT.planche(c,LB.bois.pose([E(-.1,0),E(-.1,.03),E(1.03,.03),E(1.03,0)]),260,7,.5,99,{noeud:0})}
    bande(c,'c-parois',parois,0,PLAF+4,0,420);
    /* le jour coule sur les madriers du puits */c.globalAlpha=.42*o;c.globalCompositeOperation='screen';poly(c,[tr(0,1,HT),tr(1,1,HT),tr(1,1,0),tr(0,1,0)],'#5fb8a8');poly(c,[tr(0,-.1,HT),tr(0,1,HT),tr(0,1,0),tr(0,-.1,0)],'#3f8d86');c.restore()}
  function haut(c0,t){put(c0,'c-plaf',plafond,0,PLAF+8);if(!(S.p2Open>0))bande(c0,'c-trappe',c=>{c.save();c.clip(pp(QT));trappe(c);c.restore()},0,PLAF+4,0,420);
    put(c0,'c-courbes',courbes,PLAF-6,190)}
  /* bauquière et courbes : l'équerre qui lie chaque membrure au pont */
  function courbes(c){rect(c,XL-10,PLAF+10,XW+20,9,'rgba(2,8,12,.5)');const po=LB.bois.rectP;
    /* la bauquière : trois longues pièces bout à bout, leurs joints cloués */{const X=[XL-10,216,622,XR+10];for(let i=0;i<3;i++){const a=X[i],b=X[i+1];BP.planche(c,po(a,PLAF-3,b-a,13.5),b-a,17,.4,211+i,{cl:u=>.2*cl(1-Math.abs(lp(a,b,u)-690)/320)-.06});if(i)for(const q of[a-7,a+7])BP.clou(c,q,PLAF+3.4,2,.44,Math.round(q),0)}}
    for(const x of[...K.membrures,...(AX?[-108,1068]:[])]){const s=x<BR[0]?1:-1,q=x<V[0]?1:-1,w=12,yb=PLAF+86,l=58,lit=x===400?1:x===286?.42:x>900?.5:.14,h=chaud(x+s*20,PLAF+50);
      const C1=new Path2D(`M${x-s*w} ${PLAF+10}H${x+s*(w+l)}Q${x+s*(w+16)} ${PLAF+22} ${x+s*w} ${yb}L${x-s*w*.6} ${yb+12}Z`);c.save();c.translate(q*6,5);c.fillStyle='rgba(2,8,12,.5)';c.fill(C1);c.restore();
      /* taillée dans une fourche : le fil suit la courbe, du pont vers la membrure */c.save();c.clip(C1);const A=(u,k)=>{const z=[[x+s*(w+l+14),PLAF+4-6*(1-k)],[x+s*(8+20*k),PLAF+4+18*k],[x-s*w+s*24*k,yb+14]],e=1-u;return[e*e*z[0][0]+2*u*e*z[1][0]+u*u*z[2][0],e*e*z[0][1]+2*u*e*z[1][1]+u*u*z[2][1]]};rect(c,x-90,PLAF,180,110,mix(ton(BOIS,.3+.18*lit),ton(BOISC,cl(h*1.2)),cl(h*1.6)));BP.planche(c,(u,k)=>A(u,-.5+1.7*k),130,52,.42+.14*lit,Math.abs(x)+7,{net:1,j:1,noeud:1});c.restore();
      c.strokeStyle='rgba(2,6,9,.55)';c.lineWidth=5;c.save();c.clip(C1);c.stroke(new Path2D(`M${x+s*(w+l)} ${PLAF+11}Q${x+s*(w+16)} ${PLAF+22} ${x+s*w} ${yb}`));c.restore();c.strokeStyle=h>.14?'rgba(255,218,154,'+Math.min(.9,.25+h)+')':'rgba('+LIS+','+(.28+.5*lit)+')';c.lineWidth=1.6;c.stroke(new Path2D(`M${x+s*(w+l)} ${PLAF+11}Q${x+s*(w+16)} ${PLAF+22} ${x+s*w} ${yb}`));
      for(const [a,b] of[[4,26],[34,17],[2,62]])BP.clou(c,x+s*a,PLAF+b,2.7,.42,Math.abs(x)+a+b)}}
  function avant(c){
    {const x0=-10,x1=24;poly(c,[[x1,-10],[x1+12,-10],[x1+10,H+12],[x1,H+12]],ton(BOIS,.5));rect(c,x0,-10,x1-x0,H+24,ton(BOIS,.12));B(c,null,[x0,0,x1-x0,H],60,'rgba('+LIS+',.09)',3,1.57,80,3);B(c,null,[x0,0,x1-x0,H],50,'rgba(2,8,12,.5)',4,1.57,80,3.4);line(c,[[x1+12,-10],[x1+10,H+12]],'rgba('+LIS+',.7)',1.6);line(c,[[x1,-10],[x1,H+12]],'rgba(2,8,12,.6)',1.4);
      BF.planche(c,LB.bois.rectP(x0,-10,x1-x0,H+24),H+24,x1-x0,.2,301,{j:1,noeud:2});BF.planche(c,LB.bois.pose([[x1,-10],[x1+12,-10],[x1+10,H+12],[x1,H+12]]),H+22,14,.42,302,{j:1,noeud:1});line(c,[[x1+12,-10],[x1+10,H+12]],'rgba('+LIS+',.6)',1.3);
      /* deux frettes de fer, pliées sur l'arête, boulonnées */for(const y of [92,302]){for(const[d,a]of[[6,.25],[3,.4]])rect(c,x0,y+15,x1-x0+12,d,'rgba(2,6,10,'+a+')');BF.bande(c,LB.bois.pose([[x0,y],[x0,y+15],[x1,y+15],[x1,y]]),34,15,.34,y,{clous:[.62],q:3,coule:1});BF.bande(c,LB.bois.pose([[x1,y],[x1,y+15],[x1+13,y+14.4],[x1+13,y+.4]]),13,15,.56,y+1,{clous:[.5],q:2.2,ep:[.4,1.4]})}}
    /* deux morceaux de coque tout près : dessus à deux planches, tranche clouée */
    const bloc=(dv,ha,E,sd)=>{const p=pp(ha),n=dv.length;DK.rompu(c,[[-6,552],...dv,[dv[n-1][0]+6,552]],dv,{pal:BOIS,lis:LIS,seed:sd,k:.2,kt:.42,h:19,ep:5});
      /* la face sciée : trois planches qui suivent la cassure, leurs clous */{const z=dv[n-1][0]+6,A=u=>{const x=lp(-6,z,u);let i=0;while(i<n-2&&dv[i+1][0]<x)i++;return lp(dv[i][1],dv[i+1][1],cl((x-dv[i][0])/(dv[i+1][0]-dv[i][0])))};c.save();c.clip(pp([[-6,552],...dv,[z,552]]));for(let i=0;i<4;i++){const y0=1+i*20,m=A(.5);BF.planche(c,(u,t)=>[lp(-6,z,u),lp(A(u),m,.25*i)+y0+19.4*t],190,20,.24-.03*i,sd+40+i,{});for(const t of[.3,.75])BF.clou(c,z-9,lp(A(.95),m,.25*i)+y0+19*t,1.5,.3,sd+i*3,0)}c.restore()}
      c.fillStyle=ton(BOIS,.42);c.fill(p);c.save();c.clip(p);const lo=ha.slice(0,n),up=ha.slice(n).reverse(),mi=lo.map((q,i)=>[(q[0]+up[i][0])/2,(q[1]+up[i][1])/2]);{const ix=(T,u)=>{const z=Math.min(.9999,u)*(T.length-1),i=z|0,k=z-i;return[lp(T[i][0],T[i+1][0],k),lp(T[i][1],T[i+1][1],k)]},de=(A,D)=>(u,z)=>{const a=ix(A,u),b=ix(D,u);return[lp(a[0],b[0],z),lp(a[1],b[1],z)]};BF.planche(c,de(up,mi),200,26,.42,sd+3,{});BF.planche(c,de(mi,lo),200,26,.34,sd+4,{})}line(c,mi,'rgba(2,7,10,.9)',1.8);line(c,mi.map(([x,y])=>[x,y+1.6]),'rgba('+LIS+',.25)',1);c.restore();line(c,lo,'rgba(2,7,10,.8)',1.6);line(c,E,'rgba('+LIS+',.7)',1.5)};
    bloc([[-6,486],[48,478],[104,494]],[[-6,486],[48,478],[104,494],[122,482],[66,466],[-6,474]],[[-6,474],[66,466],[122,482],[104,494]],31);
    c.save();c.translate(W,0);c.scale(-1,1);bloc([[-6,470],[52,492],[176,536]],[[-6,470],[52,492],[176,536],[186,528],[62,478],[-6,452]],[[-6,452],[62,478],[186,528],[176,536]],37);c.restore()}
  /* ---- vie ---- */
  const E=DEC.RECIFS;
  /* le large n'est peint que derrière les trous : le mur couvre le reste ; la muraille est en deux bandes, seule celle de droite change d'état */
  const MI=[Math.max(...VIR.flatMap(v=>v.g.map(p=>p[0])))+34,Math.min(...VIR.flatMap(v=>v.D[0][1].map(p=>p[0])))-34],HA=Math.min(...VIR.map(v=>v.y))-24,VU=[866,1010,1030],VG=Math.min(...VIR.map(v=>v.g0))-40;
  const pan=(c,st)=>bande(c,'c-murD'+st,mur(st),0,G0+8,MI[1],XR);
  /* le mur sans sa membrure de gauche, et les planches qu'elle tenait (rage 1, 33-contres-ancien-rages.js) */let nu_=0;RIP.rangs=VIR;const murA=c=>{const sv=VIR.map(v=>[v.g0,v.g]);nu_=1;try{VIR.forEach(v=>{if(v.a){v.g0=v.a[0];v.g=v.a[1]}});mur(0)(c)}finally{nu_=0;VIR.forEach((v,i)=>{[v.g0,v.g]=sv[i]})}};
  function fond(c){const t=rt,st=etat(),ar_=RIP.memb.parti(mur(0)),VG_=ar_?350:VG;c.save();fenetre(c,VG_,HA,VU[st]-VG_,G0+24-HA);c.translate(0,G0-424);E.lointain(c,t,'c',VG_,VU[st]);c.restore();if(ar_)bande(c,'c-murGA',murA,0,G0+8,XL,MI[0]);else bande(c,'c-murG',mur(0),0,G0+8,XL,MI[0]);
    pan(c,st);if(ar_)RIP.memb.tient(c)}
  /* ce que la cassure laisse vivre : l'eau qui coule des planches crevées */
  function creve(c,tm,R){const st=MC;if(!st)return;const e=gt-MT,fl=.35+.65*Math.exp(-e/2.4),r=rn(9),L=st===1?ENF.map(v=>[v.g0+6+r()*(v.d0-v.g0-12),v.y+HV]).slice(-3).concat([[912,282],[958,284]]):[[902,402],[926,410],[968,408],[990,398],[1006,384]];
    /* l'eau suinte des cassures : des filets qui s'amincissent, ondulent, se rompent en gouttes, puis tarissent après la vague */
    for(let i=0;i<L.length;i++){const [x,y]=L[i],w=(1.6+r()*3)*fl;if(y>G0-12)continue;const h=G0+2-y,f=.35+.65*Math.exp(-e/3),lg=cl((.5+.5*rn(i+31)())*f*1.25),X=v=>x-2-9*Math.sin(v*1.5)-(1.5+4*v)*Math.sin(tm*4.2-v*9+i*2.1),Y=v=>y-4+(h+4)*v*(.45+.55*v);
      for(const[k,col]of[[1.5,'rgba(47,139,135,.7)'],[.95,'rgba(120,206,196,.8)'],[.4,'rgba(240,255,248,.9)']]){const P=[];for(let j=0;j<=12;j++){const v=j/12*lg;P.push([X(v),Y(v)])}LB.matiere.plein(c,P,w*k,col,v=>(1-.8*v)*(.75+.25*Math.sin(v*15-tm*13+i))+.05)}
      if(!R)for(let j=0;j<4;j++){const u=(tm*(.8+.13*i)+j/4+i*.21)%1,v=lg*.8+(1.02-lg*.8)*u;c.fillStyle=j%2?'#bfeadd':'#effff8';c.beginPath();c.ellipse(X(v),Y(v),1+w*.22*(1-u),2.4+3*u,0,0,TAU);c.fill();if(u>.86){const z=(u-.86)/.14;c.globalAlpha=1-z;c.beginPath();c.ellipse(X(1),G0+3,3+9*z,1+1.6*z,0,0,TAU);c.strokeStyle='#bfeadd';c.lineWidth=1.2;c.stroke();c.globalAlpha=1}}}}
  function hamac(c){const Hm=K.hamac,A=[Hm.x0-3,Hm.y-10],Z=[Hm.x1+4,Hm.y-14],a=[Hm.x0+17,Hm.y+3],z=[Hm.x1-16,Hm.y-1],n=30,mx=(a[0]+z[0])/2,bz=(p,m,q,u)=>{const v=1-u;return[v*v*p[0]+2*u*v*m[0]+u*u*q[0],v*v*p[1]+2*u*v*m[1]+u*u*q[1]]},ar=u=>bz([a[0],a[1]-5],[mx,Hm.y+31],[z[0],z[1]-5],u),av=u=>bz([a[0],a[1]+4],[mx-3,Hm.y+78],[z[0],z[1]+4],u),W_=CH_.W;
    /* son ombre sur le bordé */for(const[d,o]of[[11,.16],[7,.26]]){c.fillStyle='rgba(2,8,12,'+o+')';c.beginPath();for(let i=0;i<=n;i++){const p=ar(i/n);c.lineTo(p[0]+d,p[1]+d+3)}for(let i=n;i>=0;i--){const p=av(i/n);c.lineTo(p[0]+d,p[1]+d)}c.fill()}
    const bout=(E,e,g)=>{for(let i=0;i<5;i++){const q=[e[0],e[1]-6+i*2.9];OB.corde(c,[E,[(E[0]+q[0])/2,(E[1]+q[1])/2+1.4],q],1.25,.46-.03*i,i+g)}BZ.tige(c,Array.from({length:15},(_,i)=>[E[0]+Math.cos(i/14*TAU)*3.6,E[1]+Math.sin(i/14*TAU)*3.8]),2,.45);BZ.tige(c,[[E[0]-(g?-1:1)*7,E[1]-5],[E[0],E[1]-3.6]],2.4,.42)};
    /* le dedans, à l'ombre, puis la toile qui pend, pli par pli */for(let i=0;i<n;i++){const u=i/n,w=(i+1.1)/n,p=ar(u),q=ar(w),P=av(u),Q=av(w),y=.45;poly(c,[p,q,[lp(q[0],Q[0],y),lp(q[1],Q[1],y)],[lp(p[0],P[0],y),lp(p[1],P[1],y)]],W_(.2+.06*Math.sin(i*1.9),1,p))}
    const lv=u=>{const p=ar(u),q=av(u),k=.3*Math.sin(Math.PI*u);return[lp(p[0],q[0],k),lp(p[1],q[1],k)+1.5]};for(let i=0;i<n*2;i++){const u=i/n/2,w=(i+1.3)/n/2,p=lv(u),q=lv(w),P=av(u),Q=av(w),pli=Math.sin(u*34+Math.sin(u*9)*1.6)*Math.pow(Math.abs(u-.5)*2,.7);for(let k=0;k<4;k++){const a_=k/4,b_=(k+1.15)/4;poly(c,[[lp(p[0],P[0],a_),lp(p[1],P[1],a_)],[lp(q[0],Q[0],a_),lp(q[1],Q[1],a_)],[lp(q[0],Q[0],Math.min(1,b_)),lp(q[1],Q[1],Math.min(1,b_))],[lp(p[0],P[0],Math.min(1,b_)),lp(p[1],P[1],Math.min(1,b_))]],W_(.62-.09*k+.12*pli,1,p))}}
    /* l'ourlet cousu, une pièce rapportée */OB.corde(c,Array.from({length:n+1},(_,i)=>lv(i/n)),1.8,.6,5);{const p=bz([a[0],a[1]],[mx,Hm.y+58],[z[0],z[1]],.62);c.save();c.translate(p[0],p[1]+4);c.rotate(-.12);c.fillStyle=W_(.48,.95,p);c.fillRect(-6,-4,12,8);c.setLineDash([1.6,1.6]);c.strokeStyle=W_(.16,.9,p);c.lineWidth=.7;c.strokeRect(-5,-3,10,6);c.setLineDash([]);c.restore()}
    bout(A,a,0);bout(Z,z,1)}
  function vie(c,t){const R=still(),tm=R?0:t;creve(c,tm,R);
    c.lineCap='round';
    /* le hamac : cuit une fois, il se balance autour de ses deux attaches */{const Hm=K.hamac,s=Math.sin(tm*Hm.f)*Hm.amp,k=s/Hm.sag;c.save();c.transform(1,0,k*.8,1,-k*.8*Hm.y,0);bande(c,'c-hamac',hamac,Hm.y-24,Hm.y+64,140,300);c.restore()}
    if(R)return;
    for(const[x,per,yf]of K.gouttes){const u=(tm+x*.013)%per,q=u/K.goutte.fall;if(q<1){c.fillStyle='rgba(224,255,244,.8)';c.beginPath();c.ellipse(x,PLAF+14+q*q*(yf-PLAF-14),1.1,3.6,0,0,TAU);c.fill()}}
    {const Eb=K.embruns,q=rn(12);c.fillStyle='#eafff6';for(let i=0;i<Eb.n;i++){const life=3+q()*3,u=((tm+q()*9)%life)/life,x=900-q()*300-u*Eb.v*life*(.6+q()),y=120+q()*230+u*u*60,z=(1+q()*1.2)*(1-u*.6);c.globalAlpha=Eb.a*Math.sin(Math.PI*u);c.beginPath();c.arc(x,y,z,0,TAU);c.fill()}c.globalAlpha=1}}
  const objets=c=>{bande(c,'c-objets',poses,325,G0+34,XL,480);if(!etat())bande(c,'c-pied946',PIED(K.membrures.indexOf(946)),G0-62,G0+50,905,1024);if(AX)bande(c,'c-piedD',q=>pied(q,1068,.1,72),G0-62,G0+50,1030,XR)};
  function sol(c){const t=rt,tm=still()?0:t;put(c,'c-sol',solD(false),G0,H+12);if(MC===2){const o=c.globalAlpha;c.globalAlpha=o*cl((gt-MT)/.5);bande(c,'c-solO',solD(false,1),G0,H+12,700,XR);c.globalAlpha=o}const dx=S.heroDX||0,a=cl(1-Math.abs(dx)/150-Math.min(1,Math.abs(S.heroDY||0)/220));if(a>0){const L=K.lan,o=c.globalAlpha;c.globalAlpha=o*a*(still()?1:.9+.1*Math.sin(t*L.f[0])*Math.sin(t*L.f[1]+1));bande(c,'c-lan',solD(true),G0,H+12,50,548);c.globalAlpha=o}
    objets(c);
    if(S.phase===1&&!S.cine&&S.mode!=='card'){c.fillStyle='rgba(2,9,13,.34)';c.beginPath();c.moveTo(588,G0+14);c.quadraticCurveTo(700,G0+2,806,G0+14);c.lineTo(842,H+12);c.lineTo(566,H+12);c.closePath();c.fill()}
    if(!still())for(const[x,per,yf]of K.gouttes){const u=(tm+x*.013)%per,k=(u-K.goutte.fall)/K.goutte.ring;if(k>0&&k<1){c.strokeStyle='rgba(224,255,244,'+(.6*(1-k))+')';c.lineWidth=1.3;c.beginPath();c.ellipse(x,yf,3+22*k,1+5*k,0,0,TAU);c.stroke()}}}
  function vieAvant(c,t){const tm=still()?0:t,Cr=K.crochet,a=Math.sin(tm*TAU/Cr.per)*Cr.amp;c.save();c.translate(Cr.x,Cr.y);c.rotate(a);const e=DK.spr('c2-croc',60,Cr.len+50,q=>{const K_=LB.chaine.de('#3c2c2a','#b0826a');q.translate(30,2);const P=[];for(let i=0;i<=30;i++)P.push([0,i*Cr.len/30]);K_.fil(q,P,6.4,.5);K_.crochet(q,0,Cr.len+2,8.2,.55)},SC);c.drawImage(e,-30,-2,60,Cr.len+50);c.restore()}
  /* cuit d'avance le calque d'un état du mur, sans rien montrer (à appeler pendant l'élan, jamais au moment du coup) */
  const cuireMur=(c,n)=>{c.save();c.beginPath();c.rect(0,0,0,0);c.clip();pan(c,n);c.restore()};
  return{QT,ouvre,cuireMur,plafond:c=>put(c,"c-plaf",plafond,0,PLAF+8),fond:c=>fond(c),vie,haut,sol,avant:c=>{put(c,'c-avG',avant,0,H+12,0,140);put(c,'c-avD',avant,430,H+12,760,W)},vieAvant}})();
