/* ================= Phase II · la cale de l'épave =================
   La lune entre par la brèche : elle éclaire la tranche de la coque, le flanc des membrures et le plancher, planche par planche ; les membrures rompues portent leur ombre vers nous.
   La lanterne réchauffe la muraille et le bois autour du Veilleur. La brèche est cassée virure par virure, et montre le vrai large de la phase III, vivant.
   Repère de l'écran (sol GY 430). Point de fuite V = celui du plafond (480, 250). Mêmes places qu'avant : brèche, trappe, cloches, membrures, caisses. */
DEC.T.cale={V:[480,250],membrures:[22,150,286,400,946],lan:{x:300,y:318,r:285,sx:232,sy:62,sol:478,f:[4.7,3.1]},
  gouttes:[[132,3.3,446],[300,4.6,470],[420,5.4,452],[566,3.9,486],[760,4.9,444],[872,6.1,476]],goutte:{fall:.55,ring:.9},
  embruns:{n:18,v:30,a:.6},hamac:{x0:162,x1:276,y:204,sag:38,f:.7,amp:5},crochet:{x:66,y:0,len:150,per:7.6,amp:.05}};
DEC.CALE=(()=>{const {TAU,cl,rn,lg,rect,B,XL,XR,XW,AX,still,pp,poly,line,mix,ton,put,bande,fenetre}=DK,K=DEC.T.cale,V=K.V,G0=GY,PLAF=58,LIS='214,255,240',BR=[690,250];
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
  /* membrure courbe, trois faces ; le flanc est tourné vers la brèche */
  function membrure(c,x,w,lit,seed,o){o=o||{};const y0=PLAF-2,y1=G0+6,n=16,s=x<BR[0]?1:-1,A=[],D=[],G=[],bul=u=>-s*Math.sin(Math.PI*cl(u))*9;
    for(let i=0;i<=n;i++){const u=i/n,y=y0+(y1-y0)*u,xx=x+bul(u),ww=w*(1+.16*u);A.push([xx-ww/2,y]);D.push([xx+ww/2,y]);G.push([xx+s*(ww/2+9),y-3])}
    const F=s>0?D:A;c.fillStyle='rgba(2,8,12,.42)';c.fill(pp([...A.map(q=>[q[0]-10,q[1]]),...D.slice().reverse().map(q=>[q[0]+14,q[1]])]));
    poly(c,[...F,...G.slice().reverse()],ton(BOIS,.22+.72*lit));
    for(let i=0;i<n;i++){const m=(A[i][0]+D[i][0])/2,y=(A[i][1]+A[i+1][1])/2,h=chaud(m,y),k=.3+.16*lit;let col=ton(BOIS,k),cb=ton(BOIS,k*.55);if(h>.02){col=mix(col,ton(BOISC,cl(h*1.05)),cl(h*1.3));cb=mix(cb,ton(BOISC,h*.55),cl(h*1.2))}
      poly(c,[A[i],D[i],[D[i+1][0],D[i+1][1]+.6],[A[i+1][0],A[i+1][1]+.6]],col);const a=s>0?A:D,z=s*w*.34;poly(c,[a[i],[a[i][0]+z,a[i][1]],[a[i+1][0]+z,a[i+1][1]+.6],[a[i+1][0],a[i+1][1]+.6]],cb)}
    const FP=pp([...A,...D.slice().reverse()]);c.save();c.clip(FP);B(c,null,[x-w-8,y0,w*2+16,y1-y0],70,'rgba(3,9,12,.32)',seed,1.57,62,2.4);B(c,null,[x-w-8,y0,w*2+16,y1-y0],34,'rgba('+LIS+',.12)',seed+1,1.57,46,2);B(c,null,[x-w-8,y1-96,w*2+16,96],26,'rgba(38,120,96,.32)',seed+2,1.57,24,4);
      const r=rn(seed+5);for(let i=0;i<4;i++){const xx=x+bul(.3+i*.17)-w*.3+r()*w*.6,y=y0+60+i*80+r()*26;c.strokeStyle='rgba(3,9,12,.6)';c.lineWidth=1.4;c.beginPath();c.moveTo(xx,y);c.quadraticCurveTo(xx+3,y+16,xx-1,y+34+r()*20);c.stroke();c.fillStyle='rgba(3,9,12,.55)';c.beginPath();c.ellipse(xx+w*.12,y-14,2.6,4,0,0,TAU);c.fill()}
      for(let y=y0+36;y<y1;y+=62)for(const q of[-.3,.24]){const xx=x+bul((y-y0)/(y1-y0))+w*q;c.fillStyle='#050c10';c.beginPath();c.arc(xx,y+q*20,2.3,0,TAU);c.fill();c.fillStyle='rgba('+LIS+',.35)';c.beginPath();c.arc(xx-.5,y+q*20-.7,1,0,TAU);c.fill()}c.restore();
    line(c,F,'rgba('+LIS+','+(.2+.6*lit)+')',1.5);line(c,G,'rgba('+LIS+','+(.1+.5*lit)+')',1.1);const L=s>0?A:D;for(let i=0;i<n;i++){const h=chaud(L[i][0],L[i][1]);const near=L[i][0]>K.lan.x-10?h:0;if(near>.1)line(c,[L[i],L[i+1]],'rgba(255,216,150,'+Math.min(.9,near*1.5)+')',1.7)}
    if(x<K.lan.x)for(let i=0;i<n;i++){const h=chaud(D[i][0],D[i][1]);if(h>.12)line(c,[D[i],D[i+1]],'rgba(255,216,150,'+Math.min(.9,h*1.5)+')',1.8)}
    /* courbe de pied : équerre qui vient vers nous */
    if(!o.nu){const ww=w*.58,a=[x-ww,G0-58],b=[x+ww,G0-58],e=f(x-ww,G0,1.24),g=f(x+ww,G0,1.24),q=x<V[0]?1:-1;poly(c,q>0?[b,[x+ww,G0+4],g]:[a,[x-ww,G0+4],e],ton(BOIS,.1+.5*lit));const h=chaud(x,G0-20);poly(c,[a,b,g,e],h>.05?mix(ton(BOIS,.4),ton(BOISC,h),cl(h*1.6)):ton(BOIS,.34+.2*lit));B(c,pp([a,b,g,e]),[x-60,G0-58,120,110],16,'rgba(3,9,12,.34)',seed+9,1.3,30,3);line(c,[b,g],'rgba('+LIS+','+(.25+.5*lit)+')',1.4);line(c,[a,e],'rgba(3,9,12,.6)',1.1);line(c,[e,g],'rgba('+LIS+',.3)',1.2);
      c.fillStyle='rgba(2,8,12,.5)';c.beginPath();c.ellipse((e[0]+g[0])/2,e[1]+2,ww+8,3,0,0,TAU);c.fill()}}
  /* membrure rompue dans la brèche, en contre-jour, bout éclaté */
  function moignon(c,x,y,l,w,sens,seed){const r=rn(seed),yy=y+sens*l,F=pp([[x-w/2,y],[x+w/2,y],[x+w/2-1,yy-sens*5],[x+w*.24,yy+sens*(8+r()*12)],[x+w*.05,yy-sens*4],[x-w*.2,yy+sens*(14+r()*10)],[x-w/2+1,yy-sens*8]]);
    poly(c,[[x+w/2,y],[x+w/2+6,y],[x+w/2+5,yy-sens*10],[x+w/2-1,yy-sens*5]],'#0a171c');c.fillStyle='#142a30';c.fill(F);B(c,F,[x-w,Math.min(y,yy)-20,w*2,l+40],22,'rgba(2,8,12,.4)',seed,1.57,30,2.4);line(c,[[x-w/2,y],[x-w/2+1,yy-sens*8],[x-w*.2,yy+sens*12]],'rgba('+LIS+',.75)',1.4);line(c,[[x+w/2+6,y],[x+w/2+5,yy-sens*10]],'rgba('+LIS+',.6)',1.2)}
  function caisse(c,x0,x1,y0,y1,seed,lit){const k=1.1,a=f(x0,y0,k),b=f(x1,y0,k),d=f(x0,y1,k),e=f(x1,y1,k),b2=f(x1,y0,1.0),a2=f(x0,y0,1.0),e2=f(x1,y1,1.0),w=b[0]-a[0],h=d[1]-a[1];
    poly(c,[[d[0]-6,d[1]],[e[0]+18,e[1]-3],[e[0]+10,e[1]+5],[d[0],d[1]+5]],'rgba(2,8,12,.5)');poly(c,[a,b,b2,a2],ton(BOIS,.55+lit*.3));poly(c,[b,e,e2,b2],ton(BOIS,.2+lit*.5));for(const u of[1/3,2/3])line(c,[[b[0],b[1]+(e[1]-b[1])*u],[b2[0],b2[1]+(e2[1]-b2[1])*u]],'#060d11',1.6);
    DK.borde(c,pp([a,b,e,d]),[a[0],a[1],w,h],seed,{h:h/3.01,w:[w*1.2,w*1.5],joint:'#060d11',pal:BOIS,palC:BOISC,lis:LIS,lum:()=>.26+lit*.2,chaud:(x,y)=>chaud(x,y)*.8});
    c.strokeStyle='#0a1418';c.lineWidth=6;c.strokeRect(a[0]+3,a[1]+3,w-6,h-6);c.strokeStyle=ton(BOIS,.42+lit*.2);c.lineWidth=4;c.strokeRect(a[0]+2.6,a[1]+2.6,w-6,h-6);line(c,[[a[0]+6,a[1]+6],[b[0]-6,e[1]-6]],'#0a1418',7);line(c,[[a[0]+6,a[1]+5],[b[0]-6,e[1]-7]],ton(BOIS,.42+lit*.2),4.4);line(c,[a,b],'rgba('+LIS+','+(.4+lit*.4)+')',1.4);line(c,[b,e],'rgba('+LIS+','+(.3+lit*.5)+')',1.3)}
  function tonneau(c,x,y,rx,h,seed,lit){const ry=rx*.32,n=9;poly(c,[[x-rx,y],[x+rx+16,y-4],[x+rx+10,y+5],[x-rx*.6,y+6]],'rgba(2,8,12,.5)');const W_=u=>rx*(1+.2*Math.sin(Math.PI*u)),Y=(th,u)=>y-h*u+ry*Math.cos(th)*(1);
    for(let i=0;i<n;i++){const a=-Math.PI/2+Math.PI*i/n,b=a+Math.PI/n,m=(a+b)/2;let k=cl(.2+.5*lit*Math.max(0,Math.sin(m))+.18*Math.cos(m)),col=ton(BOIS,k);const hh=chaud(x+rx*Math.sin(m),y-h/2);if(hh>.03)col=mix(col,ton(BOISC,cl(hh*(1+.5*Math.sin(m)))),cl(hh*1.3));c.fillStyle=col;c.beginPath();for(let q=0;q<=6;q++){const u=q/6;c.lineTo(x+W_(u)*Math.sin(a+.03),Y(a,u))}for(let q=6;q>=0;q--){const u=q/6;c.lineTo(x+W_(u)*Math.sin(b-.03),Y(b,u))}c.closePath();c.fill()}
    for(const u of[.14,.5,.86]){c.strokeStyle='#070d10';c.lineWidth=5;c.beginPath();c.ellipse(x,y-h*u,W_(u)+.6,ry,0,0,Math.PI);c.stroke();c.strokeStyle='#7a4a34';c.lineWidth=2.6;c.stroke();c.strokeStyle='rgba(255,214,170,.5)';c.lineWidth=1;c.beginPath();c.ellipse(x,y-h*u-1,W_(u)+.6,ry,0,.2,1.2);c.stroke()}
    c.fillStyle=ton(BOIS,.62);c.beginPath();c.ellipse(x,y-h,rx,ry,0,0,TAU);c.fill();c.fillStyle=ton(BOIS,.2);c.beginPath();c.ellipse(x,y-h+.6,rx*.82,ry*.74,0,0,TAU);c.fill();c.strokeStyle='rgba('+LIS+',.6)';c.lineWidth=1.3;c.beginPath();c.ellipse(x,y-h,rx,ry,0,Math.PI,TAU+.6);c.stroke()}
  const mur=st=>c=>{const r=rn(22),T=trou(0,st);
    /* bordé, virure par virure */
    DK.borde(c,null,[XL-10,PLAF-6,XW+20,G0-PLAF+8],5,{h:HV,w:[130,300],joint:'#050c10',pal:BOIS,palC:BOISC,lis:LIS,lum:lumM,chaud,jeu:.17});
    /* rouille des clous, algues au pied, bas mouillé */
    for(let i=0;i<120;i++){const x=XL+r()*XW,y=PLAF+r()*(G0-PLAF);c.strokeStyle='rgba(128,72,46,'+(.1+r()*.14)+')';c.lineWidth=2+r()*3;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*3,y+12+r()*34);c.stroke()}
    B(c,null,[XL,350,XW,84],150,'rgba(34,110,90,.24)',7,1.5,26,5);rect(c,XL,G0-30,XW,34,lg(c,0,G0-30,0,G0,[[0,'rgba(2,10,14,0)'],[1,'rgba(2,10,14,.55)']]));
    rect(c,XL,PLAF,XW,92,lg(c,0,PLAF,0,PLAF+92,[[0,'rgba(2,7,11,.72)'],[1,'rgba(2,7,11,0)']]));
    /* hublots */
    [[96,302],[232,258]].forEach(([x,y])=>{const h=chaud(x,y);c.fillStyle='rgba(2,8,12,.5)';c.beginPath();c.arc(x+3,y+4,25,0,TAU);c.fill();c.fillStyle='#2a1a15';c.beginPath();c.arc(x,y,24,0,TAU);c.fill();c.strokeStyle='#8a5a40';c.lineWidth=4.6;c.beginPath();c.arc(x,y,20.6,0,TAU);c.stroke();c.strokeStyle=h>.15?'rgba(255,222,160,.9)':'rgba('+LIS+',.55)';c.lineWidth=1.5;c.beginPath();c.arc(x,y,22.4,h>.15?-.9:2.6,h>.15?1:4.9);c.stroke();
      c.fillStyle='#0a0f12';c.beginPath();c.arc(x,y,16.6,0,TAU);c.fill();c.save();c.beginPath();c.arc(x+1.6,y,14.4,0,TAU);c.clip();rect(c,x-16,y-16,34,34,lg(c,0,y-15,0,y+15,[[0,'#2f7f88'],[.6,'#8fd8c6'],[1,'#d4f4e0']]));poly(c,[[x-16,y+7],[x-4,y+4],[x+8,y+8],[x+18,y+5],[x+18,y+18],[x-16,y+18]],'#1c5560');c.fillStyle='rgba(240,255,250,.5)';poly(c,[[x-9,y+12],[x+1,y-14],[x+6,y-14],[x-4,y+12]],'rgba(240,255,250,.28)');c.restore();
      for(let i=0;i<6;i++){const a=i*TAU/6+.4;c.fillStyle='#120b09';c.beginPath();c.arc(x+Math.cos(a)*20.6,y+Math.sin(a)*20.6,2,0,TAU);c.fill();c.fillStyle='#d09a74';c.beginPath();c.arc(x+Math.cos(a)*20.6-.5,y+Math.sin(a)*20.6-.6,.9,0,TAU);c.fill()}});
    /* tranche de la coque : seconde peau, puis épaisseur prise par la lune */
    c.save();c.globalCompositeOperation='destination-out';c.fill(T);c.restore();
    c.save();c.clip(T);{const A=new Path2D();A.rect(XL,0,XW,G0+4);A.addPath(trou(17,st));c.save();c.clip(A,'evenodd');for(const v of VIR){const y=v.y;rect(c,400,y,640,HV,ton(BOIS,.5));rect(c,400,y,640,4,ton(BOIS,.95));rect(c,400,y+HV-2.4,640,2.4,'#08131a')}B(c,null,[400,40,640,400],150,'rgba(6,16,20,.3)',3,0,16,2.4);B(c,null,[400,40,640,400],90,'rgba(236,255,246,.3)',5,0,10,1.4);c.restore();c.strokeStyle='rgba('+LIS+',.9)';c.lineWidth=1.6;c.lineJoin='round';c.stroke(trou(17,st))}c.restore();
    c.strokeStyle='rgba(3,9,12,.85)';c.lineWidth=2;c.lineJoin='round';c.stroke(T);
    /* serres : longues pièces à trois faces, cassées à la brèche */
    for(const[y0,y1]of[[124,140],[322,340]])for(const[x0,x1,q]of[[XL-10,430,1],[st===2?1012:872,XR+10,-1]]){const up=y0>V[1];if(up)poly(c,[[x0,y0-5],[x1,y0-5],[x1,y0],[x0,y0]],ton(BOIS,.62));else poly(c,[[x0,y1],[x1,y1],[x1,y1+5],[x0,y1+5]],ton(BOIS,.05));
      const F=q>0?pp([[x0,y0],[x1,y0],[x1+22,y0+4],[x1+8,y0+7],[x1+30,y0+11],[x1+4,y1],[x0,y1]]):pp([[x1,y0],[x0,y0],[x0-18,y0+5],[x0-6,y0+8],[x0-22,y0+12],[x0,y1],[x1,y1]]);DK.borde(c,F,[Math.min(x0,x1)-30,y0,Math.abs(x1-x0)+70,y1-y0],y0,{h:y1-y0+1,w:[140,260],joint:'#060d11',pal:BOIS,palC:BOISC,lis:LIS,lum:(x,y)=>lumM(x,y)+.12,chaud:(x,y)=>chaud(x,y)*1.05,jeu:.1});rect(c,Math.min(x0,x1),y1+(up?0:5),Math.abs(x1-x0),5,'rgba(2,8,12,.4)')}
    /* échelle rompue */
    {const xa=320,xb=352;for(const x of[xa,xb]){const F=[[x-4,PLAF+4],[x+4,PLAF+4],[x+9,G0+3],[x+1,G0+3]];poly(c,F.map(q=>[q[0]+7,q[1]]),'rgba(2,8,12,.4)');for(let i=0;i<12;i++){const u=i/12,y=PLAF+4+(G0-PLAF)*u,h=chaud(x,y);poly(c,[[x-4+5*u,y],[x+4+5*u,y],[x+4+5*(u+.084),y+32],[x-4+5*(u+.084),y+32]],mix(ton(BOIS,.34),ton(BOISC,cl(h*1.1)),cl(h*1.4)))}line(c,[F[0],F[3]],'rgba(255,214,150,.5)',1.2);line(c,[F[1],F[2]],'rgba('+LIS+',.4)',1.2)}
      for(let i=0;i<11;i++){if(i===3||i===4||i===8)continue;const y=PLAF+30+i*31,k=(y-PLAF)/(G0-PLAF)*5,h=chaud(336,y);rect(c,xa+k+3,y+4,xb-xa-6,3,'rgba(2,8,12,.6)');rect(c,xa+k-3,y,xb-xa+6,5,mix(ton(BOIS,.4),ton(BOISC,cl(h*1.1)),cl(h*1.4)));rect(c,xa+k-3,y,xb-xa+6,1.3,h>.15?'rgba(255,224,170,.7)':'rgba('+LIS+',.4)')}
      poly(c,[[xa+2,PLAF+30+93],[xa+18,PLAF+30+97],[xa+6,PLAF+30+99]],ton(BOISC,.5))}
    /* anneaux et bouts de chaîne, cordage au taquet */
    {const G=LB.chaine.de('#4a2c22','#d09a6e'),rond=(x,y,rx,ry,w)=>{const P=new Path2D();P.ellipse(x,y,rx,ry,0,0,TAU);G.ferP(c,P,w,.6,0,1)};
    for(const[x,y,l]of[[196,152,46],[62,152,34]]){const P=[];for(let i=0;i<=6;i++)P.push([x,y+6+l*i/6]);rond(x,y,6.5,6.5,3.6);G.fil(c,P,4.2,.6)}}
    {const x=226,y=342;rect(c,x-3,y-9,7,14,'#0a1418');for(let i=0;i<4;i++){c.strokeStyle='#0a1114';c.lineWidth=6;c.beginPath();c.ellipse(x,y+15+i*2.4,10-i*1.4,18,0,0,TAU);c.stroke();c.strokeStyle='#a98550';c.lineWidth=3.4;c.stroke();c.strokeStyle='rgba(255,232,180,.6)';c.lineWidth=1;c.setLineDash([3,4]);c.stroke();c.setLineDash([])}}
    /* membrures rompues dans la brèche */
    moignon(c,544,PLAF,50,18,1,5);moignon(c,536,G0,34,18,-1,8);
    if(st){moignon(c,946,PLAF,st===1?98:58,24,1,6);moignon(c,946,G0,st===1?160:206,26,-1,9)}if(st===2)moignon(c,886,G0,40,18,-1,7);
    if(AX){membrure(c,-108,22,.05,71,{});membrure(c,1068,22,.1,72,{})}
    K.membrures.forEach((x,i)=>{if(!nu_||x!==400)return (st&&x===946)||membrure_(x,i);c.save();c.clip(RIP.memb.reste);membrure_(x,i);c.restore()});function membrure_(x,i){return membrure(c,x,24,x===400?.72:x===286?.36:x>900?.45:.14,60+i,{nu:x===150||x===286})}
    caisse(c,44,112,366,G0,31,.2);caisse(c,54,100,330,366,32,.25);tonneau(c,196,G0+9,20,60,3,.4);tonneau(c,262,G0+11,18,50,4,.7);
    {const x=432,y=G0+8;poly(c,[[x-30,y+2],[x+30,y+2],[x+12,y+12],[x-46,y+12]],'rgba(2,8,12,.5)');for(let i=0;i<4;i++){c.strokeStyle='#0a1418';c.lineWidth=8;c.beginPath();c.ellipse(x,y-i*5,25-i*1.5,6.6,0,0,TAU);c.stroke();c.strokeStyle='#75705a';c.lineWidth=5;c.stroke();c.strokeStyle='rgba(240,250,226,.65)';c.lineWidth=1.3;c.setLineDash([3,4]);c.beginPath();c.ellipse(x,y-i*5-1.2,25-i*1.5,6.6,0,-1.1,1);c.stroke();c.setLineDash([])}}}
  /* plancher : la lune par la brèche, planche par planche ; ombres de ce qui se tient dans la brèche */
  const lumS=(x,y,X=690)=>{const u=(y-G0)/110,xc=X+(X-V[0])*u*.42,w=170+u*150,d=Math.abs(x-xc)/w;return cl(.1+.84*Math.pow(cl(1.12-d),1.3)*(1-.32*u))},chaudS=(x,y)=>{const L=K.lan,d=Math.hypot((x-L.x)/L.sx,(y-L.sol)/L.sy);return d<1?.96*Math.pow(1-d,1.2):0};
  const YS=[G0,H+12],solD=(ch,ouv)=>c=>{DK.solFuite(c,V,YS,70,23,{bois:1,joint:'#040a0e',pal:BOIS,palC:BOISC,lis:LIS,lum:ouv?(x,y)=>Math.max(lumS(x,y),lumS(x,y,900)*.92):(x,y)=>lumS(x,y),chaud:ch?chaudS:null,jeu:.17});
    const pj=(x,y)=>x+(x-690)*(y-G0)/170;c.save();for(const[x,w]of[[544,18]])poly(c,[[x-w/2,G0],[x+w/2,G0],[pj(x+w/2,H+12),H+12],[pj(x-w/2,H+12),H+12]],'rgba(2,9,13,.36)');poly(c,[[408,G0],[446,G0],[pj(440,H+12),H+12],[pj(392,H+12),H+12]],'rgba(2,9,13,.4)');c.restore();
    const r=rn(31);for(let i=0;i<110;i++){const v=r()*r(),y=G0+4+v*104,x=690+(r()-.5)*(260+(y-G0)*2.2),l=8+r()*36*(.5+v);c.fillStyle='rgba(224,255,242,'+(.1+r()*.32*(1-v*.6))+')';c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-1.1-v,x+l,y);c.quadraticCurveTo(x,y+1.1+v,x-l,y);c.fill()}
    rect(c,XL,G0,XW,9,lg(c,0,G0,0,G0+9,[[0,'rgba(2,8,12,.6)'],[1,'rgba(2,8,12,0)']]))};
  /* plafond : barrots en fuite, dessous du pont, courbes ; la trappe reste au jeu (elle s'ouvre), son battant fermé prend ce bois */
  const DXT=-32,QT=[[84+DXT,0],[348+DXT,0],[V[0]+DXT+(348-V[0])*(250-56)/250,56],[V[0]+DXT+(84-V[0])*(250-56)/250,56]];
  function plafond(c){const fu=(x,y)=>[V[0]+(x-V[0])*(V[1]-y)/V[1],y];const r=rn(9);
    const m=new Path2D();m.rect(XL-10,-20,XW+20,PLAF+22);QT.forEach((p,i)=>i?m.lineTo(p[0],p[1]):m.moveTo(p[0],p[1]));m.closePath();c.save();c.clip(m,'evenodd');rect(c,XL-10,-20,XW+20,90,'#060d11');
    for(let x=-1000;x<2000;x+=34){const a=fu(x,-10),b=fu(x+33,-10),d=fu(x+33,58),e=fu(x,58),mx=(d[0]+e[0])/2,k=.1+.26*cl(1-Math.abs(mx-660)/330)+r()*.1,h=chaud(mx,150)*.9;poly(c,[a,b,d,e],mix(ton(BOIS,k),ton(BOISC,cl(h)),cl(h*1.4)))}
    B(c,null,[XL,-10,XW,70],90,'rgba(2,8,12,.3)',4,1.2,34,3);
    for(let x=-660;x<=1700;x+=118){const a=fu(x,-10),b=fu(x+22,-10),d=fu(x+22,60),e=fu(x,60),q=(e[0]+d[0])/2<V[0]?1:-1,mx=(d[0]+e[0])/2,h=chaud(mx,130),lt=cl(1-Math.abs(mx-690)/300);poly(c,q>0?[b,[b[0]+13,b[1]],[d[0]+9,d[1]],d]:[a,[a[0]-13,a[1]],[e[0]-9,e[1]],e],mix(ton(BOIS,.3+.5*lt),ton(BOISC,h*1.2),cl(h*1.6)));poly(c,[a,b,d,e],mix(ton(BOIS,.16+.1*lt),ton(BOISC,h*.7),cl(h*1.5)));line(c,q>0?[b,d]:[a,e],h>.1?'rgba(255,214,150,'+(.3+h)+')':'rgba('+LIS+','+(.2+.6*lt)+')',1.4)}
    c.restore();
    /* cadre de la trappe */
    c.lineJoin='round';c.strokeStyle='#070e12';c.lineWidth=9;c.stroke(pp(QT));c.strokeStyle=ton(BOISC,.34);c.lineWidth=5.6;c.stroke(pp(QT));c.strokeStyle='rgba(255,214,150,.5)';c.lineWidth=1.2;line(c,[QT[3],QT[2]],'rgba(255,214,150,.75)',1.6)}
  function haut(c0,t){put(c0,'c-plaf',plafond,0,PLAF+8);if(!(S.p2Open>0))bande(c0,'c-trappe',c=>{const F=pp(QT);c.save();c.clip(F);rect(c,0,-5,480,70,'#0a0f12');const n=7;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,L=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],a=L(QT[0],QT[1],u),b=L(QT[0],QT[1],v),d=L(QT[3],QT[2],v),e=L(QT[3],QT[2],u);poly(c,[[a[0]+1.2,a[1]],[b[0]-1.2,b[1]],[d[0]-1,d[1]],[e[0]+1,e[1]]],ton(BOISC,.2+.05*i+((i*7)%3)*.03))}
      B(c,F,[40,0,320,60],40,'rgba(20,8,4,.35)',3,.4,40,2.4);for(const y of[16,40]){poly(c,[[40,y],[360,y],[360,y+7],[40,y+7]],'#241712');rect(c,40,y+5.6,320,1.4,'rgba(255,206,146,.6)');for(let x=76;x<330;x+=34){c.fillStyle='#0c0706';c.beginPath();c.arc(x,y+3.4,2,0,TAU);c.fill();c.fillStyle='#c98a5a';c.beginPath();c.arc(x-.5,y+2.8,.9,0,TAU);c.fill()}}
      c.restore();/* l'anneau de la trappe, du fer des chaînes */{const P=new Path2D();P.ellipse(232,33,9,6,0,0,TAU);LB.chaine.de('#4a2c22','#d09a6e').ferP(c,P,3.8,.62,0,1)}},0,PLAF+4,0,420);
    put(c0,'c-courbes',courbes,PLAF-6,190)}
  /* bauquière et courbes : l'équerre qui lie chaque membrure au pont */
  function courbes(c){rect(c,XL-10,PLAF+10,XW+20,8,'rgba(2,8,12,.45)');for(let x=XL-10;x<XR+10;x+=40){const h=chaud(x+20,110),l=cl(1-Math.abs(x+20-690)/320);rect(c,x,PLAF-3,40.5,14,mix(ton(BOIS,.26+.2*l),ton(BOISC,cl(h*1.1)),cl(h*1.5)));rect(c,x,PLAF-3,40.5,1.5,'rgba('+LIS+','+(.3+.3*l)+')');rect(c,x,PLAF+9,40.5,2,'rgba(2,8,12,.6)')}
    for(const x of[...K.membrures,...(AX?[-108,1068]:[])]){const s=x<BR[0]?1:-1,q=x<V[0]?1:-1,w=12,yb=PLAF+86,l=58,lit=x===400?1:x===286?.42:x>900?.5:.14;
      const C1=new Path2D(`M${x-s*w} ${PLAF+10}H${x+s*(w+l)}Q${x+s*(w+16)} ${PLAF+22} ${x+s*w} ${yb}L${x-s*w*.6} ${yb+12}Z`);c.save();c.translate(q*6,5);c.fillStyle='rgba(2,8,12,.5)';c.fill(C1);c.restore();const h=chaud(x+s*20,PLAF+50);c.fillStyle=mix(ton(BOIS,.36+.18*lit),ton(BOISC,cl(h*1.2)),cl(h*1.6));c.fill(C1);B(c,C1,[x-80,PLAF,160,110],20,'rgba(3,9,12,.34)',x+9,s>0?-.9:.9,34,3);
      c.strokeStyle=h>.14?'rgba(255,218,154,'+Math.min(.95,.3+h)+')':'rgba('+LIS+','+(.35+.5*lit)+')';c.lineWidth=1.7;c.stroke(new Path2D(`M${x+s*(w+l)} ${PLAF+11}Q${x+s*(w+16)} ${PLAF+22} ${x+s*w} ${yb}`));
      for(const [a,b] of[[4,26],[34,17],[2,62]]){c.fillStyle='#050c10';c.beginPath();c.arc(x+s*a,PLAF+b,2.4,0,TAU);c.fill();c.fillStyle='rgba('+LIS+',.4)';c.beginPath();c.arc(x+s*a-.5,PLAF+b-.7,1,0,TAU);c.fill()}}}
  function avant(c){
    {const x0=-10,x1=24;poly(c,[[x1,-10],[x1+12,-10],[x1+10,H+12],[x1,H+12]],ton(BOIS,.5));rect(c,x0,-10,x1-x0,H+24,ton(BOIS,.12));B(c,null,[x0,0,x1-x0,H],60,'rgba('+LIS+',.09)',3,1.57,80,3);B(c,null,[x0,0,x1-x0,H],50,'rgba(2,8,12,.5)',4,1.57,80,3.4);line(c,[[x1+12,-10],[x1+10,H+12]],'rgba('+LIS+',.7)',1.6);line(c,[[x1,-10],[x1,H+12]],'rgba(2,8,12,.6)',1.4);
      for(const y of[92,302]){rect(c,x0,y,x1-x0,11,'#1b1210');poly(c,[[x1,y],[x1+12,y],[x1+12,y+11],[x1,y+11]],'#7a4a34');rect(c,x0,y,x1-x0+12,1.4,'rgba(255,214,176,.4)')}}
    /* deux morceaux de coque tout près : dessus à deux planches, tranche clouée */
    const bloc=(dv,ha,E,sd)=>{const p=pp(ha),n=dv.length;DK.rompu(c,[[-6,552],...dv,[dv[n-1][0]+6,552]],dv,{pal:BOIS,lis:LIS,seed:sd,k:.2,kt:.42,h:19,ep:5});
      c.fillStyle=ton(BOIS,.42);c.fill(p);c.save();c.clip(p);const lo=ha.slice(0,n),up=ha.slice(n).reverse(),mi=lo.map((q,i)=>[(q[0]+up[i][0])/2,(q[1]+up[i][1])/2]);poly(c,[...up,...mi.slice().reverse()],ton(BOIS,.56));B(c,p,[-10,430,280,120],26,'rgba(2,8,12,.4)',sd+1,.3,40,1.8);B(c,p,[-10,430,280,120],16,'rgba('+LIS+',.2)',sd+2,.3,34,1.4);line(c,mi,'rgba(2,7,10,.9)',1.8);line(c,mi.map(([x,y])=>[x,y+1.6]),'rgba('+LIS+',.25)',1);c.restore();line(c,lo,'rgba(2,7,10,.8)',1.6);line(c,E,'rgba('+LIS+',.7)',1.5)};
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
  function vie(c,t){const R=still(),tm=R?0:t;creve(c,tm,R);
    c.lineCap='round';
    {const Hm=K.hamac,s=Math.sin(tm*Hm.f)*Hm.amp,mx=(Hm.x0+Hm.x1)/2+s,my=Hm.y+Hm.sag;c.fillStyle='rgba(2,8,12,.4)';c.beginPath();c.moveTo(Hm.x0+6,Hm.y+6);c.quadraticCurveTo(mx+8,my+24,Hm.x1+6,Hm.y);c.quadraticCurveTo(mx+8,my+2,Hm.x0+6,Hm.y+6);c.fill();
      c.fillStyle='#4a3a2a';c.beginPath();c.moveTo(Hm.x0,Hm.y);c.quadraticCurveTo(mx,my+18,Hm.x1,Hm.y-6);c.quadraticCurveTo(mx,my-8,Hm.x0,Hm.y);c.fill();c.fillStyle='#a07848';c.beginPath();c.moveTo(mx-14,my*.5+Hm.y*.5+2);c.quadraticCurveTo(mx+22,my+13,Hm.x1,Hm.y-6);c.quadraticCurveTo(mx+20,my-6,mx-14,my*.5+Hm.y*.5+2);c.fill();
      c.strokeStyle='rgba(255,222,164,.75)';c.lineWidth=1.4;c.beginPath();c.moveTo(Hm.x0,Hm.y);c.quadraticCurveTo(mx,my-8,Hm.x1,Hm.y-6);c.stroke();c.strokeStyle='rgba(20,12,8,.5)';c.lineWidth=.9;for(let i=1;i<9;i++){const u=i/9,v=1-u,X=v*v*Hm.x0+2*u*v*mx+u*u*Hm.x1,a=v*v*Hm.y+2*u*v*(my-8)+u*u*(Hm.y-6),b=v*v*Hm.y+2*u*v*(my+18)+u*u*(Hm.y-6);c.beginPath();c.moveTo(X,a);c.lineTo(X+1,b);c.stroke()}}
    if(R)return;
    for(const[x,per,yf]of K.gouttes){const u=(tm+x*.013)%per,q=u/K.goutte.fall;if(q<1){c.fillStyle='rgba(224,255,244,.8)';c.beginPath();c.ellipse(x,PLAF+14+q*q*(yf-PLAF-14),1.1,3.6,0,0,TAU);c.fill()}}
    {const Eb=K.embruns,q=rn(12);c.fillStyle='#eafff6';for(let i=0;i<Eb.n;i++){const life=3+q()*3,u=((tm+q()*9)%life)/life,x=900-q()*300-u*Eb.v*life*(.6+q()),y=120+q()*230+u*u*60,z=(1+q()*1.2)*(1-u*.6);c.globalAlpha=Eb.a*Math.sin(Math.PI*u);c.beginPath();c.arc(x,y,z,0,TAU);c.fill()}c.globalAlpha=1}}
  function sol(c){const t=rt,tm=still()?0:t;put(c,'c-sol',solD(false),G0,H+12);if(MC===2){const o=c.globalAlpha;c.globalAlpha=o*cl((gt-MT)/.5);bande(c,'c-solO',solD(false,1),G0,H+12,700,XR);c.globalAlpha=o}const dx=S.heroDX||0,a=cl(1-Math.abs(dx)/150-Math.min(1,Math.abs(S.heroDY||0)/220));if(a>0){const L=K.lan,o=c.globalAlpha;c.globalAlpha=o*a*(still()?1:.9+.1*Math.sin(t*L.f[0])*Math.sin(t*L.f[1]+1));bande(c,'c-lan',solD(true),G0,H+12,50,548);c.globalAlpha=o}
    if(S.phase===1&&!S.cine&&S.mode!=='card'){c.fillStyle='rgba(2,9,13,.34)';c.beginPath();c.moveTo(588,G0+14);c.quadraticCurveTo(700,G0+2,806,G0+14);c.lineTo(842,H+12);c.lineTo(566,H+12);c.closePath();c.fill()}
    if(!still())for(const[x,per,yf]of K.gouttes){const u=(tm+x*.013)%per,k=(u-K.goutte.fall)/K.goutte.ring;if(k>0&&k<1){c.strokeStyle='rgba(224,255,244,'+(.6*(1-k))+')';c.lineWidth=1.3;c.beginPath();c.ellipse(x,yf,3+22*k,1+5*k,0,0,TAU);c.stroke()}}}
  function vieAvant(c,t){const tm=still()?0:t,Cr=K.crochet,a=Math.sin(tm*TAU/Cr.per)*Cr.amp;c.save();c.translate(Cr.x,Cr.y);c.rotate(a);for(let i=0;i<Cr.len/8;i++){c.strokeStyle='#070e12';c.lineWidth=4.6;c.beginPath();c.ellipse(0,i*8+4,i%2?1.2:3.6,5.6,0,0,TAU);c.stroke();c.strokeStyle='#6a4a3a';c.lineWidth=2;c.stroke();if(i%2===0){c.strokeStyle='rgba('+LIS+',.5)';c.lineWidth=.9;c.beginPath();c.ellipse(.4,i*8+4,3.6,5.6,0,-1.2,.4);c.stroke()}}
    c.translate(0,Cr.len+4);c.lineCap='round';const cr=()=>{c.beginPath();c.moveTo(0,-4);c.lineTo(0,10);c.arc(-8,10,8,0,Math.PI*.95);c.lineTo(-13,8);c.stroke()};c.strokeStyle='#070e12';c.lineWidth=7;cr();c.strokeStyle='#6a4a3a';c.lineWidth=3.6;cr();c.strokeStyle='rgba('+LIS+',.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(1.4,-4);c.lineTo(1.4,10);c.arc(-8,10,9,0,1.4);c.stroke();c.restore()}
  /* cuit d'avance le calque d'un état du mur, sans rien montrer (à appeler pendant l'élan, jamais au moment du coup) */
  const cuireMur=(c,n)=>{c.save();c.beginPath();c.rect(0,0,0,0);c.clip();pan(c,n);c.restore()};
  return{cuireMur,plafond:c=>put(c,"c-plaf",plafond,0,PLAF+8),fond:c=>fond(c),vie,haut,sol,avant:c=>{put(c,'c-avG',avant,0,H+12,0,140);put(c,'c-avD',avant,430,H+12,760,W)},vieAvant}})();
