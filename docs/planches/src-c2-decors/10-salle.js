/* ================= Phase I · la salle des miroirs =================
   Le tableau : au premier plan l'eau noire sur les dalles (on se tient dedans, au pied du quai) et l'arc proche de la voûte ; au plan moyen le quai de pierre
   (dessus dallé en fuite, la trappe y est posée), les deux piliers à trois faces, l'escalier maçonné qui monte à la galerie, la travée du treuil creusée en profondeur ;
   au fond le grand miroir éclairé (seule grande source froide, inchangé), les miroirs de la galerie. La lanterne réchauffe l'escalier et le miroir de gauche (inchangé).
   Point de fuite V. Plan de référence k = 1 : le mur, pied à y 402 (bord loin du quai). Le bord proche du quai (y 414) est à k 1,086 : rien de posé ne dépasse. */
T.salle={V:[470,262],quai:[402,414],
  reflets:[[62,96,52,84,9,0],[142,90,52,90,13,3.1],[222,96,52,84,11,6.4],[246,214,68,180,15,9]],   /* miroirs où passe un reflet : x, y, largeur, hauteur, période (s), décalage */
  reflet:{dur:2.2,a:.16},
  grains:{n:16,x:[612,858],y:[60,400],v:7,a:.5},                 /* poussière dans la lumière du grand miroir */
  chaines:[[150,190,54,6.1,.05],[866,64,120,7.4,.04],[905,64,70,5.3,.05]],   /* x, y d'accroche, longueur, période, amplitude (rad) */
  tenture:{x:296,y:186,w:26,h:64,f:.9,amp:3},
  algues:[[38,54,30,5.2],[96,70,22,6.4],[196,82,34,7.1],[452,96,18,5.8],[520,104,26,6.6],[872,74,30,7.7],[930,86,20,5.1]],   /* x, y d'accroche (arc proche), longueur, période */
  clapot:{n:9,v:5,a:.3},
  brume:[[404,300,5,.2],[410,380,-4,.16]]};
const SALLE=(()=>{const K=T.salle,V=K.V,f=vp(V),Q0=K.quai[0],Q1=K.quai[1],KS=1.08,KP=1.04;
  /* teintes : pierre de mer (4 tons), liseré froid, pierre réchauffée, bois, fer */
  const C={mur:['#0b1d24','#122a31','#1a3a41','#24484e'],lis:'rgba(190,235,215,',chaud:'214,150,78',bois:['#1a110d','#2a1c14','#4e3d2c'],fer:['#0d0a08','#4a3022']};
  const chaud=(x,y)=>{const d=Math.hypot((x-262)/1.25,y-330);return d<300?[C.chaud,.34*(1-d/300)*(1-d/300)]:null};
  const ogive=(x0,x1,s,a,b)=>{const m=(x0+x1)/2;return P(`M${x0} ${b}V${s}Q${x0} ${(s+a)/2} ${m} ${a}Q${x1} ${(s+a)/2} ${x1} ${s}V${b}Z`)};
  const ogiveK=(x0,x1,s,a,b,k)=>{const A=f(x0,b,k),S0=f(x0,s,k),M=f((x0+x1)/2,a,k),C0=f(x0,(s+a)/2,k),C1=f(x1,(s+a)/2,k),S1=f(x1,s,k),B1=f(x1,b,k);return P(`M${A[0]} ${A[1]}L${S0[0]} ${S0[1]}Q${C0[0]} ${C0[1]} ${M[0]} ${M[1]}Q${C1[0]} ${C1[1]} ${S1[0]} ${S1[1]}L${B1[0]} ${B1[1]}Z`)};
  /* miroir dans son cadre d'ogive : cadre épais (flanc intérieur vu du côté du point de fuite), verre sombre, fêlures depuis un point */
  function miroir(c,x0,x1,y0,y1,seed,warm,k){const r=rnd(seed),w=x1-x0,s=y0+w*.8,F=ogive(x0,x1,s,y0,y1),cx=(x0+x1)/2;
    c.fillStyle='#07141a';c.fill(ogive(x0-7,x1+7,s-2,y0-9,y1));
    c.fillStyle=lg(c,x0,y0,x1,y1,[[0,'#1b4048'],[.5,'#0d262c'],[1,'#061418']]);c.fill(F);
    c.save();c.clip(F);
    if(warm){c.fillStyle=lg(c,x0,y0,x1,y1,[[0,'rgba(255,190,100,.5)'],[1,'rgba(255,150,70,.12)']]);c.fillRect(x0,y0,w,y1-y0)}
    /* le verre renvoie la salle : une ogive pâle, un sol, à peine */
    c.fillStyle=warm?'rgba(255,214,150,.1)':'rgba(160,225,210,.07)';c.fill(ogive(x0+w*.26,x1-w*.2,s+18,y0+26,y1));c.fillRect(x0,y1-(y1-y0)*.16,w,2);
    c.fillStyle='rgba(200,245,232,.07)';c.beginPath();c.moveTo(x0+w*.1,y1);c.lineTo(x0+w*.45,y0);c.lineTo(x0+w*.62,y0);c.lineTo(x0+w*.27,y1);c.fill();
    const ox=cx+(r()-.5)*w*.3,oy=y0+(y1-y0)*(.4+r()*.2);c.lineCap='round';
    for(let i=0;i<(k||7);i++){const a=i/(k||7)*TAU+r()*.5;let px=ox,py=oy;c.beginPath();c.moveTo(px,py);for(let j=0;j<3;j++){const l=w*(.25+r()*.4);px+=Math.cos(a+(r()-.5)*.6)*l;py+=Math.sin(a+(r()-.5)*.6)*l*1.3;c.lineTo(px,py)}
      c.strokeStyle='rgba(2,10,12,.7)';c.lineWidth=2;c.stroke();c.strokeStyle=warm?'rgba(255,224,170,.55)':'rgba(200,240,230,.3)';c.lineWidth=.8;c.save();c.translate(1,-.8);c.stroke();c.restore()}
    /* flanc intérieur du cadre, du côté opposé au point de fuite (on le voit par la tranche) */
    const sd=cx<V[0]?-1:1,xe=sd<0?x0:x1;c.fillStyle=warm?'rgba(120,80,44,.8)':'rgba(30,62,68,.9)';c.fillRect(sd<0?xe:xe-4,s,4,y1-s);
    c.restore();
    c.strokeStyle='#0a1a1e';c.lineWidth=5;c.stroke(F);c.strokeStyle=warm?'rgba(236,176,104,.55)':C.lis+'.42)';c.lineWidth=1.2;c.stroke(F);
    rect(c,x0-9,y1-3,w+18,5,'#0a1a1e');rect(c,x0-9,y1-3,w+18,1.2,warm?'rgba(236,176,104,.4)':C.lis+'.3)')}
  /* pilier : socle, fût à tambours, chapiteau ; face au plan KP, flanc fuyant jusqu'au mur */
  function pilier(c,x,lit){const hw=12,fl=lit?'#2c5a5e':'#0a1c22',dessus='#2a5056';
    const sh=bloc(c,V,x-hw,x+hw,100,388,KP,1,['#19383f','#000',fl,null]);
    c.save();c.clip(pp([sh.a,sh.b,sh.e,sh.d]));
    rect(c,sh.a[0],sh.a[1],(sh.b[0]-sh.a[0])*.3,300,'rgba(0,0,0,.22)');
    if(x<V[0])rect(c,sh.a[0],sh.a[1]+120,(sh.b[0]-sh.a[0])*.55,300,'rgba(214,150,78,.2)');
    for(let y=sh.a[1]+34;y<sh.d[1];y+=38){rect(c,sh.a[0],y,40,1.3,'rgba(0,0,0,.5)');rect(c,sh.a[0],y+1.3,40,1,C.lis+'.1)')}
    B(c,null,[sh.a[0],sh.a[1],30,300],36,'rgba(120,190,176,.09)',x,1.5,26,3);B(c,null,[sh.a[0],sh.d[1]-70,30,70],22,'rgba(70,150,120,.2)',x+3,1.5,16,3);
    c.restore();
    rect(c,sh.b[0]-1.8,sh.b[1],1.8,sh.e[1]-sh.b[1],C.lis+(x>V[0]?'.55)':'.3)'));
    /* chapiteau : gorge évasée, tailloir */
    {const a=f(x-hw,100,KP),b=f(x+hw,100,KP),a2=f(x-hw-7,90,KP),b2=f(x+hw+7,90,KP);poly(c,[a,a2,b2,b],'#1f434a');
      const t=bloc(c,V,x-hw-9,x+hw+9,82,90,KP,1,['#274e55','#000',fl,C.lis+'.45)']);poly(c,[t.d,t.e,t.e2,t.d2],'#0a1c22')}
    /* base : moulure puis socle posé sur le quai (ombre de contact) */
    bloc(c,V,x-hw-4,x+hw+4,381,388,KP,1,['#1f434a',dessus,fl,C.lis+'.25)']);
    const s=bloc(c,V,x-hw-8,x+hw+8,388,Q0,KP,1,['#234850',dessus,fl,C.lis+'.4)']);
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x+(x<V[0]?-3:3),s.d[1]+1.5,hw+16,2.6,0,0,TAU);c.fill()}
  function fond(c){const r=rnd(22);
    /* ---- le mur : pierre de mer à assises, réchauffée à gauche par la lanterne ---- */
    rect(c,0,0,W,Q0+2,lg(c,0,0,0,Q0,[[0,C.mur[0]],[.6,'#15323a'],[1,'#1f3e45']]));
    assises(c,null,[0,4,W,Q0],22,{h:23,w:[38,84],hi:'96,150,146',lo:'2,8,12',a:.13,tint:chaud});
    B(c,null,[0,0,W,Q0],200,'rgba(79,150,120,.07)',5,1.5,34,5);
    B(c,null,[0,300,W,100],90,'rgba(60,140,110,.13)',7,1.5,18,4);                       /* mousse et coulures au pied du mur */
    c.fillStyle=lg(c,0,0,0,150,[[0,'rgba(2,8,12,.75)'],[1,'rgba(2,8,12,0)']]);c.fillRect(0,0,W,150);
    {const g=c.createRadialGradient(735,230,120,735,230,330);g.addColorStop(0,'rgba(120,210,196,.26)');g.addColorStop(1,'rgba(120,210,196,0)');c.fillStyle=g;c.fillRect(380,0,580,Q0)}
    /* ---- le grand miroir éclairé derrière la Voix : dessin d'origine (lumière, salle qui fuit dans le verre, fêlures), claveaux et cadre repris en volume ---- */
    c.save();c.translate(MIR_DX,MIR_DY);{const G0=424,OUV=OUV_P,MX=MIR_MX;
      c.save();c.clip(OUV);
      c.fillStyle=lg(c,0,30,0,G0,[[0,'#1c5a62'],[.4,'#4ea79e'],[.62,'#a6e3cc'],[1,'#2a7470']]);c.fillRect(-200,-100,1400,800);
      {const g=c.createRadialGradient(MX,206,0,MX,206,200);g.addColorStop(0,'rgba(220,255,238,.8)');g.addColorStop(1,'rgba(220,255,238,0)');c.fillStyle=g;c.fillRect(MX-200,6,400,400)}
      for(let i=1;i<6;i++){const k=Math.pow(.76,i),w=250*k,top=226-188*k,base=226+176*k;c.strokeStyle=`rgba(8,48,56,${.55-i*.07})`;c.lineWidth=13*k;c.beginPath();c.moveTo(MX-w/2,base);c.lineTo(MX-w/2,226-60*k);c.quadraticCurveTo(MX-w/2,top+36*k,MX,top);c.quadraticCurveTo(MX+w/2,top+36*k,MX+w/2,226-60*k);c.lineTo(MX+w/2,base);c.stroke();
        c.strokeStyle=`rgba(210,250,236,${.22-i*.03})`;c.lineWidth=1.2*k;c.beginPath();c.moveTo(MX-w/2+7*k,base);c.lineTo(MX-w/2+7*k,226-60*k);c.quadraticCurveTo(MX-w/2+7*k,top+40*k,MX,top+7*k);c.stroke();
        rect(c,MX-w/2,base-2*k,w,2.4*k,`rgba(8,48,56,${.4-i*.05})`)}
      for(const[d,a]of[['M548 60L660 38L584 402L548 402Z',.12],['M742 60L804 140L718 402L690 402Z',.08]]){c.fillStyle=`rgba(235,255,248,${a})`;c.fill(P(d))}
      for(const d of['M722 120L700 164L710 200L682 238L690 292L668 330L672 402','M700 164L654 142L626 150L596 124L548 118','M710 200L752 222L804 214','M682 238L636 256L612 300L548 318','M690 292L736 318L750 360L792 402','M700 164L742 150L762 112L804 96']){
        const p=P(d);c.strokeStyle='rgba(4,30,36,.7)';c.lineWidth=2.4;c.stroke(p);c.save();c.translate(1.4,-1);c.strokeStyle='rgba(240,255,250,.55)';c.lineWidth=1;c.stroke(p);c.restore()}
      /* ébrasement : flanc droit du cadre (le point de fuite est à gauche), pierre claire prise par la lumière */
      c.strokeStyle='rgba(12,40,46,.85)';c.lineWidth=20;c.save();c.translate(7,0);c.stroke(OUV);c.restore();
      c.strokeStyle='rgba(190,240,224,.28)';c.lineWidth=1.4;c.save();c.translate(-3,0);c.stroke(OUV);c.restore();
      c.restore();
      /* claveaux un à un */
      c.strokeStyle='#07141a';c.lineWidth=28;c.stroke(OUV);c.strokeStyle='#1d3a40';c.lineWidth=20;c.setLineDash([27,2.5]);c.stroke(OUV);c.strokeStyle='rgba(60,110,112,.35)';c.lineWidth=20;c.setLineDash([27,61.5]);c.stroke(OUV);
      c.strokeStyle='rgba(2,10,14,.3)';c.setLineDash([27,91]);c.lineDashOffset=30;c.stroke(OUV);c.setLineDash([]);c.lineDashOffset=0;
      c.strokeStyle='rgba(180,245,222,.6)';c.lineWidth=1.8;c.stroke(OUV);
      c.save();c.translate(0,0);c.strokeStyle='rgba(180,245,222,.16)';c.lineWidth=1.2;c.stroke(P(`M534 ${G0-22}L534 218C536 126 596 58 ${MX} 24`));c.restore();
      /* clef de l'arc */
      poly(c,[[MX-11,20],[MX+11,20],[MX+8,50],[MX-8,50]],'#24484e');rect(c,MX-11,20,22,1.6,'rgba(190,240,224,.5)');poly(c,[[MX+8,50],[MX+11,20],[MX+14,22],[MX+10,50]],'#0a1c22');
      /* appui */
      poly(c,[[526,G0-22],[538,G0-34],[814,G0-34],[826,G0-22]],'#1d3c42');rect(c,538,G0-35,276,1.6,'rgba(180,245,222,.5)')}
    c.restore();
    /* ---- la travée du treuil : creusée en profondeur entre les deux piliers (berceau brisé, mur du fond, niche au miroir vide) ---- */
    {const x0=364,x1=572,s=136,a=42,kb=.84,AL=ogive(x0,x1,s,a,Q0),AB=ogiveK(x0,x1,s,a,Q0,kb),q=rnd(77);
      c.save();c.clip(AL);
      rect(c,x0,0,x1-x0,Q0,lg(c,x0,0,x1,0,[[0,'#21464c'],[.16,'#16343b'],[.84,'#0c2228'],[1,'#07161b']]));
      /* joints du berceau : ils fuient vers le fond */
      for(let i=0;i<=16;i++){const u=i/16,y=Q0-(Q0-a)*u,xa=u<.6?x0:x0+(V[0]-2-x0)*Math.pow((u-.6)/.4,1.7),A=[xa,Math.max(a,y)],Bq=f(A[0],A[1],kb);
        for(const sd of[0,1]){const ax=sd?x0+x1-A[0]:A[0],bx=sd?x0+x1-Bq[0]:Bq[0];line(c,[[ax,A[1]],[bx,Bq[1]]],'rgba(2,10,14,.5)',1.1);line(c,[[ax,A[1]+1.2],[bx,Bq[1]+1]],sd?C.lis+'.05)':C.lis+'.12)',.8)}}
      /* sol de la travée : dalles qui fuient */
      {const A=[x0,Q0],Bp=[x1,Q0],A2=f(x0,Q0,kb),B2=f(x1,Q0,kb);poly(c,[A,Bp,B2,A2],'#1c3a40');
        for(let i=1;i<6;i++){const x=x0+(x1-x0)*i/6,e=f(x,Q0,kb);line(c,[[x,Q0],e],'rgba(2,10,14,.55)',1.1)}
        for(const u of[.38,.7]){const k=1-(1-kb)*u,a1=f(x0,Q0,k),b1=f(x1,Q0,k);line(c,[a1,b1],'rgba(2,10,14,.5)',1)}
        rect(c,A2[0],A2[1]-1,B2[0]-A2[0],1.4,'rgba(0,0,0,.55)')}
      /* mur du fond : assises plus petites, plus sombres, voile de brume */
      c.save();c.clip(AB);const A2=f(x0,Q0,kb),B2=f(x1,Q0,kb),top=f(V[0],a,kb)[1];
      rect(c,A2[0],top,B2[0]-A2[0],A2[1]-top,lg(c,0,top,0,A2[1],[[0,'#081a20'],[1,'#15333a']]));
      assises(c,null,[A2[0],top,B2[0]-A2[0],A2[1]-top],31,{h:19,w:[30,62],hi:'110,160,150',lo:'2,10,14',a:.13});
      /* la niche : un cadre de miroir vide, trois éclats restés dans la feuillure */
      {const n0=440,n1=500,N=ogive(n0,n1,238,196,A2[1]);c.fillStyle='#040d11';c.fill(N);c.strokeStyle='#0d2228';c.lineWidth=7;c.stroke(N);c.strokeStyle=C.lis+'.3)';c.lineWidth=1.1;c.stroke(N);
        c.fillStyle='rgba(170,230,214,.22)';[[446,330,10,26],[488,262,8,22],[462,214,12,14]].forEach(([x,y,w,h])=>{c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w*.3,y);c.lineTo(x+w,y+h*.6);c.closePath();c.fill()})}
      rect(c,A2[0],A2[1]-52,B2[0]-A2[0],52,lg(c,0,A2[1]-52,0,A2[1],[[0,'rgba(120,196,180,0)'],[1,'rgba(120,196,180,.13)']]));
      c.restore();
      c.strokeStyle='rgba(2,10,14,.7)';c.lineWidth=3;c.stroke(AB);
      c.restore();
      c.strokeStyle='#102a32';c.lineWidth=11;c.stroke(AL);c.strokeStyle='#1c3f46';c.lineWidth=7;c.setLineDash([22,2]);c.stroke(AL);c.setLineDash([]);c.strokeStyle=C.lis+'.4)';c.lineWidth=1.3;c.stroke(AL)}
    /* ---- à gauche : la galerie, ses miroirs, l'escalier ---- */
    /* miroirs de la galerie (hauts, sombres, sous l'arc formeret) */
    {const FO=ogive(4,332,104,26,Q0);c.strokeStyle='rgba(4,14,18,.8)';c.lineWidth=12;c.stroke(FO);c.strokeStyle=C.lis+'.14)';c.lineWidth=1.2;c.stroke(ogive(11,325,106,35,Q0))}
    miroir(c,62,114,96,180,51,0,5);miroir(c,142,194,90,180,52,0,6);miroir(c,222,274,96,180,53,0,5);
    /* porte du palier : noire, arc brisé, vantail de fer entrouvert */
    {const D=ogive(6,38,226,206,274);c.fillStyle='#03090c';c.fill(D);c.strokeStyle='#0c2026';c.lineWidth=6;c.stroke(D);c.strokeStyle='rgba(236,176,104,.25)';c.lineWidth=1;c.stroke(D);
      poly(c,[[24,274],[24,214],[38,222],[38,274]],'#15100c');rect(c,24,236,14,1.5,'rgba(236,176,104,.25)');rect(c,24,256,14,1.5,'rgba(236,176,104,.2)')}
    /* le grand miroir sous la galerie : la lanterne s'y reflète */
    miroir(c,246,314,214,396,41,1,7);
    /* galerie : dalle (face, dessous visible : on la voit par en dessous), corbeaux à trois faces */
    {const GA=180,x0=188,x1=339,warm='rgba(214,150,78,.16)';
      for(let x=200;x<x1;x+=34){bloc(c,V,x,x+9,GA+9,GA+21,KS,1,['#1a3940','#000','#0b1f25',null]);const b=f(x,GA+21,KS),e=f(x+9,GA+21,KS);poly(c,[b,e,[e[0]+1,GA+13],[b[0]+3,GA+13]],'#0b1f25')}
      const s=bloc(c,V,x0,x1,GA,GA+9,KS,1,['#24484e','#000','#0a1c22',C.lis+'.4)']);
      poly(c,[s.d,s.e,[x1,GA+9],[x0,GA+9]],'#07161b');
      c.fillStyle=warm;c.fill(pp([s.a,s.b,s.e,s.d]));
      for(let x=s.a[0]+18;x<s.b[0];x+=30)rect(c,x,s.a[1],1,s.d[1]-s.a[1],'rgba(0,0,0,.45)')}
    /* second vol : limon de pierre porté par des corbeaux, du palier à la galerie */
    {const n=6,xa=40,ya=274,xb=188,yb=180,dx=(xb-xa)/n,dy=(ya-yb)/n,prof=[];
      for(let i=0;i<n;i++){const x=xa+i*dx,y=ya-(i+1)*dy;prof.push(f(x,y,KS),f(x+dx,y,KS))}
      const lo=[f(xb,yb+22,KS),f(xa,ya+14,KS)],face=[f(xa,ya,KS),...prof,...lo];
      poly(c,[f(xb,yb+22,KS),f(xa,ya+14,KS),[xa,ya+14],[xb,yb+22]],'#07161b');
      poly(c,face,'#1e4047');c.save();c.clip(pp(face));assises(c,null,[20,150,200,150],63,{h:13,w:[18,34],hi:'214,150,78',lo:'2,8,12',a:.2});c.restore();
      for(let i=0;i<n;i++){const p=prof[i*2],q=prof[i*2+1];rect(c,p[0],p[1],q[0]-p[0],1.5,'rgba(255,196,120,.5)')}
      for(let i=1;i<n;i+=2){const x=xa+i*dx;bloc(c,V,x,x+8,ya-i*dy+16,ya-i*dy+27,KS,1,['#173238','#000','#0a1c22',null])}}
    /* premier vol : massif maçonné, marches à trois faces (dessus éclairé par la lanterne, contremarche tournée vers nous) */
    {const n=8,xr=212,run=21,rise=16,yT=i=>Q0-rise*(i+1);
      const face=[f(xr,Q0,KS)];for(let i=0;i<n;i++){face.push(f(xr-run*i,yT(i),KS),f(xr-run*(i+1),yT(i),KS))}face.push(f(-30,yT(n-1),KS),f(-30,Q0,KS));
      for(let i=n-1;i>=0;i--){const x0=xr-run*(i+1),x1=xr-run*i,y=yT(i),a=[x0,y],b=[x1,y],a2=f(x0,y,KS),b2=f(x1,y,KS);
        poly(c,[a,b,b2,a2],'#6a5238');rect(c,a[0],a[1],b[0]-a[0],1,'rgba(255,214,150,.5)');                                   /* dessus */
        const yl=i?yT(i-1):Q0,d=[x1,yl],d2=f(x1,yl,KS);poly(c,[b,b2,d2,d],'#2e2318');line(c,[b,b2],'rgba(255,206,140,.6)',1.2)}   /* contremarche */
      poly(c,[[-30,yT(n-1)],[xr-run*n,yT(n-1)],f(xr-run*n,yT(n-1),KS),f(-30,yT(n-1),KS)],'#6a5238');
      const FP=pp(face);c.fillStyle='#3a2c20';c.fill(FP);
      assises(c,FP,[-30,250,260,170],61,{h:14,w:[20,44],hi:'226,160,90',lo:'10,6,4',a:.26});
      B(c,FP,[0,330,230,90],40,'rgba(70,150,120,.22)',19,1.5,14,3);
      c.save();c.clip(FP);c.fillStyle=lg(c,0,0,230,0,[[0,'rgba(4,10,12,.75)'],[.5,'rgba(4,10,12,.1)'],[1,'rgba(4,10,12,0)']]);c.fillRect(-30,250,260,170);
      /* arche de décharge sous l'escalier : un creux noir, un tonneau dedans */
      {const A=ogive(54,104,372,350,420);c.fillStyle='#070b0c';c.fill(A);c.strokeStyle='#1c140e';c.lineWidth=6;c.stroke(A);c.strokeStyle='rgba(255,200,130,.4)';c.lineWidth=1;c.stroke(A);
        c.fillStyle='#1c130c';c.beginPath();c.ellipse(80,398,13,16,0,0,TAU);c.fill();rect(c,67,390,26,1.6,'rgba(214,150,78,.4)');rect(c,67,403,26,1.6,'rgba(214,150,78,.3)')}
      c.restore();
      for(let i=0;i<n;i++){const p=f(xr-run*(i+1),yT(i),KS),q=f(xr-run*i,yT(i),KS);rect(c,p[0],p[1],q[0]-p[0],1.6,'rgba(255,214,150,.6)');rect(c,q[0]-.8,q[1],1.4,rise*KS,'rgba(255,206,140,.35)')}
      c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(100,f(0,Q0,KS)[1]+1,130,3,0,0,TAU);c.fill();
      /* rampe de fer : fine, tordue, rompue par endroits (comme avant), au bord du vide */
      const q=rnd(91),tops=[];c.lineCap='round';
      const post=(x,y,lean)=>{const p=f(x,y,KS);line(c,[p,[p[0]+lean,p[1]-30]],C.fer[0],2.6);line(c,[p,[p[0]+lean,p[1]-30]],C.fer[1],1.1);return[p[0]+lean,p[1]-30]};
      for(let i=0;i<n;i+=2)tops.push(post(xr-run*i-4,yT(i),i===4?6:0));
      tops.push(post(34,274,0));for(let i=1;i<6;i+=2)tops.push(post(40+i*24.7+10,274-(i+1)*15.7,i===3?-6:0));
      for(const x of[196,236,276,316])tops.push(post(x,180,x===276?5:0));
      const rompu=[1,6,9];for(let i=0;i<tops.length-1;i++){if(rompu.includes(i)){line(c,[tops[i],[tops[i][0]+(i<4?-5:5),tops[i][1]+7]],C.fer[1],1.2);continue}
        const a=tops[i],b=tops[i+1],m=[(a[0]+b[0])/2+(q()-.5)*4,(a[1]+b[1])/2+(q()-.5)*4+2];c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(m[0],m[1],b[0],b[1]);c.strokeStyle=C.fer[0];c.lineWidth=2.6;c.stroke();c.strokeStyle='#5a3a26';c.lineWidth=1.1;c.stroke();c.strokeStyle='rgba(255,190,120,.3)';c.lineWidth=.6;c.stroke()}}
    /* le grand halo chaud de la lanterne sur le mur (ambre, fixe, comme avant) : escalier, pierres, miroir et pilier de gauche le prennent */
    {c.save();c.beginPath();c.rect(0,0,W,Q1);c.clip();c.globalCompositeOperation='screen';c.translate(262,324);c.scale(1,.8);const h=c.createRadialGradient(0,0,0,0,0,330);h.addColorStop(0,'rgba(255,176,80,.46)');h.addColorStop(.4,'rgba(230,140,60,.24)');h.addColorStop(1,'rgba(200,110,40,0)');c.fillStyle=h;c.fillRect(-330,-330,660,660);c.restore()}
    /* petit miroir de droite, dans son cadre */
    miroir(c,904,942,206,298,43,0,6);
    /* ---- les piliers (trois faces, chapiteau, socle posé) ---- */
    pilier(c,351,true);pilier(c,585,false);
    /* nervures de la voûte : elles partent des chapiteaux et viennent vers nous */
    {const nerv=(d,w)=>{const p=P(d);c.strokeStyle='#07161b';c.lineWidth=w+3;c.stroke(p);c.strokeStyle='#143038';c.lineWidth=w;c.stroke(p);c.save();c.translate(-1.2,1.2);c.strokeStyle=C.lis+'.2)';c.lineWidth=1;c.stroke(p);c.restore()};c.lineCap='butt';
      nerv('M339 82Q318 34 262 -8',9);nerv('M344 82Q300 60 170 -8',6);nerv('M358 82Q392 48 430 -8',6);
      nerv('M603 82Q626 34 688 -8',9);nerv('M598 82Q650 58 792 -8',6);nerv('M584 82Q552 48 512 -8',6)}
    /* ---- la poutre et les montants du treuil (la roue vit en direct) : bois à trois faces, ferrures ---- */
    {const x0=352,x1=584,y0=104,y1=118,W0=WINCH;
      bloc(c,V,x0,x1,y0,y1,KP,1,[C.bois[0],'#000','#0b0706',null]);const a=f(x0,y0,KP),b=f(x1,y1,KP),d=f(x0,y1,KP);
      poly(c,[d,[b[0],d[1]],[x1,y1],[x0,y1]],'#070403');rect(c,a[0],a[1],b[0]-a[0],1.4,'rgba(255,190,130,.16)');
      for(let x=a[0]+10;x<b[0];x+=26+((x*7)%9))rect(c,x,a[1]+4+((x*3)%5),14,.8,'rgba(0,0,0,.5)');
      c.fillStyle='#0b0706';for(const sx of[x0+22,W0.x-52,W0.x+52,x1-22]){const p=f(sx,y0,KP);c.fillRect(p[0]-4,p[1]-1,8,d[1]-a[1]+2);rect(c,p[0]-4,p[1]-1,8,1,'rgba(220,160,110,.25)');c.fillStyle='#0b0706'}
      for(const sx of[W0.x-42,W0.x+42]){rect(c,sx-5,d[1],10,W0.y+MIR_DY-d[1]+6,C.bois[0]);rect(c,sx+(sx<V[0]?5:-8),d[1],3,W0.y+MIR_DY-d[1]+6,'#0b0706');rect(c,sx-5,d[1],1.2,W0.y+MIR_DY-d[1]+6,'rgba(220,160,110,.14)')}
      rect(c,W0.x-47,W0.y+MIR_DY-4,94,8,'#0b0706');rect(c,W0.x-47,W0.y+MIR_DY-4,94,1.2,'rgba(200,150,110,.22)')}
    /* ---- le quai : dessus dallé en fuite, face à assises, liseré au bord, pied dans l'eau ---- */
    {rect(c,0,Q0,W,Q1-Q0,lg(c,0,Q0,0,Q1,[[0,'#1a3338'],[1,'#274449']]));
      c.fillStyle='rgba(214,150,78,.2)';c.fillRect(120,Q0,280,Q1-Q0);
      for(let x=-400;x<W+400;x+=52){const e=[V[0]+(x-V[0])*(Q0-V[1])/(Q1-V[1]),Q0];line(c,[[x,Q1],e],'rgba(2,10,14,.55)',1.1);line(c,[[x+1.3,Q1],[e[0]+1.2,Q0]],C.lis+'.09)',.8)}
      rect(c,0,Q0+5,W,1,'rgba(2,10,14,.4)');rect(c,0,Q0,W,1.2,'rgba(0,0,0,.5)');
      rect(c,0,Q1,W,G_-Q1+2,lg(c,0,Q1,0,G_,[[0,'#162b30'],[1,'#081417']]));
      assises(c,null,[0,Q1,W,16],9,{h:8,w:[30,58],hi:'120,180,168',lo:'0,4,6',a:.2});
      B(c,null,[0,Q1+3,W,14],120,'rgba(60,150,120,.2)',13,1.57,9,2.5);
      rect(c,0,Q1-.6,W,1.5,C.lis+'.5)');c.fillStyle='rgba(255,206,140,.4)';c.fillRect(150,Q1-.6,200,1.5);
      /* anneaux d'amarrage, gravats au pied du mur */
      for(const x of[168,640,870]){c.strokeStyle='#0a0605';c.lineWidth=3;c.beginPath();c.arc(x,Q1+9,4.5,0,TAU);c.stroke();c.strokeStyle='#5a3a26';c.lineWidth=1.2;c.stroke();rect(c,x-2,Q1+2,4,4,'#0a0605')}
      for(const[x,s,a]of[[228,5,2.2],[322,4,1.3],[616,6,.7],[884,7,2.6],[702,4,1.9],[40,6,1],[936,5,2]]){c.save();c.translate(x,Q0+7-s*.3);c.rotate(a*.12);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(1,s*.8,s*2.4,1.6,0,0,TAU);c.fill();
        poly(c,[[-s*2.2,s*.7],[-s*1.5,-s*.8],[s*.4,-s],[s*2,s*.2],[s*1.5,s*.8]],x<400?'#4a3828':'#21434a');poly(c,[[s*.4,-s],[s*2,s*.2],[s*1.5,s*.8],[s*.2,s*.8]],x<400?'#2a1e14':'#0c2026');rect(c,-s*1.5,-s*.8,s*1.9,1.3,x<400?'rgba(255,196,120,.5)':C.lis+'.4)');c.restore()}}
  }
  const G_=GY;
  /* le sol noyé : dalles sous l'eau, en fuite ; reflet froid du grand miroir (comme avant), éclats tombés */
  function sol(c){const r=rnd(17);
    rect(c,0,G_,W,H-G_,'#061418');rect(c,0,G_,W,H-G_,lg(c,0,G_,0,H,[[0,'rgba(22,84,92,.34)'],[.5,'rgba(10,40,46,.2)'],[1,'rgba(2,8,10,.85)']]));
    /* joints : ceux qui fuient vers le point de fuite, ceux en travers qui se resserrent vers le fond */
    const ys=[];for(let i=1;i<7;i++)ys.push(G_+110*Math.pow(i/6.4,1.7));
    const xa=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);
    for(let i=-9;i<=9;i++)for(let j=0;j<ys.length;j++){const x0=V[0]+i*150,y0=j?ys[j-1]:G_,y1=ys[j];if((i+j)%2&&r()<.8){poly(c,[[xa(x0,y0),y0],[xa(x0+150,y0),y0],[xa(x0+150,y1),y1],[xa(x0,y1),y1]],'rgba(120,190,180,'+(.06+r()*.07)+')')}}
    for(let i=-9;i<=10;i++){const x=V[0]+i*150-75;line(c,[[xa(x,G_),G_],[x,H]],'rgba(1,6,9,.6)',1.6);line(c,[[xa(x,G_)+1.4,G_],[x+2.4,H]],'rgba(150,220,206,.12)',1)}
    ys.forEach((y,j)=>{rect(c,0,y,W,1.4+j*.25,'rgba(1,6,9,.55)');rect(c,0,y+1.6+j*.25,W,.9,'rgba(150,220,206,.1)')});
    /* éclats de miroir tombés au fond */
    for(let i=0;i<14;i++){const y=G_+14+r()*90,x=r()*W,s=(4+r()*8)*(.6+(y-G_)/110);c.fillStyle='rgba(190,240,228,'+(.08+r()*.14)+')';c.beginPath();c.moveTo(x,y);c.lineTo(x+s,y-s*.2);c.lineTo(x+s*.7,y+s*.3);c.lineTo(x-s*.2,y+s*.25);c.fill()}
    c.save();c.globalCompositeOperation='screen';
    for(let i=0;i<120;i++){const y=G_+3+r()*r()*(H-G_),x=MIR_CX+(r()-.5)*(280+(y-G_)*2);c.strokeStyle=`rgba(130,230,206,${.06+r()*.22})`;c.lineWidth=1+r();c.beginPath();c.moveTo(x,y);c.lineTo(x+12+r()*44,y);c.stroke()}
    for(let i=0;i<40;i++){const y=G_+3+r()*r()*70,x=262+(r()-.5)*(150+(y-G_)*1.4);c.strokeStyle=`rgba(255,190,110,${.05+r()*.16})`;c.lineWidth=1+r();c.beginPath();c.moveTo(x,y);c.lineTo(x+10+r()*30,y);c.stroke()}
    c.restore();rect(c,0,G_,W,1.4,'rgba(200,250,236,.4)')}
  /* premier plan : l'arc proche de la voûte (claveaux sombres, liseré dessous), un tambour de colonne et un cadre brisé dans l'eau */
  function avant(c){
    const A=P('M-20 -20H980V54Q930 40 884 76Q850 30 676 12Q520 28 498 100Q464 36 386 76Q340 26 214 82Q170 34 42 88Q20 56 -20 60Z');
    c.fillStyle='#040d11';c.fill(A);c.save();c.clip(A);assises(c,null,[-20,-20,1000,130],71,{h:17,w:[34,70],hi:'70,120,118',lo:'0,0,0',a:.14});c.restore();
    c.strokeStyle='rgba(150,215,198,.2)';c.lineWidth=1.3;c.stroke(P('M-20 60Q20 56 42 88Q170 34 214 82Q340 26 386 76Q464 36 498 100Q520 28 676 12Q850 30 884 76Q930 40 980 54'));
    /* tambour de colonne tombé, à gauche (dessus rond visible, flanc dans l'eau) */
    {const x=58,y=500;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x+4,y+30,64,8,0,0,TAU);c.fill();
      poly(c,[[x-50,y-4],[x+34,y-14],[x+40,y+26],[x-46,y+34]],'#081418');c.fillStyle='#0d2228';c.beginPath();c.ellipse(x+37,y+6,11,20,-.1,0,TAU);c.fill();c.strokeStyle='rgba(170,235,218,.4)';c.lineWidth=1.3;c.beginPath();c.ellipse(x+37,y+6,11,20,-.1,-1.9,.6);c.stroke();
      line(c,[[x-50,y-4],[x+34,y-14]],'rgba(255,196,120,.35)',1.3);for(const u of[.3,.62])line(c,[[x-50+84*u,y-4-10*u],[x-46+86*u,y+34-8*u]],'rgba(0,0,0,.5)',1.2)}
    /* cadre de miroir brisé, à droite, couché dans l'eau */
    {c.save();c.translate(898,512);c.rotate(-.16);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,22,70,7,0,0,TAU);c.fill();
      const F=P('M-58 18L-50 -22Q-20 -44 16 -30L52 -8L60 20Z');c.fillStyle='#07141a';c.fill(F);c.fillStyle='#0d2a31';c.fill(P('M-46 16L-40 -16Q-18 -32 12 -22L40 -4L46 16Z'));
      c.fillStyle='rgba(190,240,228,.2)';c.fill(P('M-30 14L-22 -14L-4 -20L-12 14Z'));c.fillStyle='rgba(190,240,228,.1)';c.fill(P('M6 14L14 -12L30 -2L22 14Z'));
      c.strokeStyle='rgba(170,235,218,.45)';c.lineWidth=1.3;c.stroke(P('M-50 -22Q-20 -44 16 -30L52 -8'));c.restore()}
  }
  /* ---- vie ---- */
  const tenture=()=>spr('tenture',30,70,c=>{const F=P('M2 0H28V52L22 64L17 50L12 68L7 54L2 62Z');c.fillStyle='#15343c';c.fill(F);c.save();c.clip(F);rect(c,2,0,8,70,'rgba(0,0,0,.3)');rect(c,20,0,8,70,'rgba(170,230,214,.1)');
    c.strokeStyle='rgba(200,170,110,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(15,14);c.lineTo(15,34);c.moveTo(9,20);c.quadraticCurveTo(15,12,21,20);c.stroke();c.restore();rect(c,0,0,30,2.4,'#0a0605')});
  function vie(c,t){const R=still(),tm=R?0:t;
    /* un reflet pâle traverse les miroirs, l'un après l'autre */
    for(const[x,y,w,h,per,off]of K.reflets){const u=((tm+off)%per)/K.reflet.dur;if(u>=1||R)continue;const X=x-w*.6+u*w*2.2;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.globalAlpha=K.reflet.a*Math.sin(Math.PI*u);c.fillStyle='#d8fff2';
      c.beginPath();c.moveTo(X,y+h);c.lineTo(X+h*.35,y);c.lineTo(X+h*.35+w*.22,y);c.lineTo(X+w*.22,y+h);c.fill();c.restore()}
    /* poussière dans la lumière du grand miroir */
    if(!R){const Gn=K.grains,r=rnd(8);c.fillStyle='#e6fff6';for(let i=0;i<Gn.n;i++){const x=Gn.x[0]+r()*(Gn.x[1]-Gn.x[0]),sp=Gn.v*(.5+r()),y=Gn.y[0]+((r()*400+tm*sp)%(Gn.y[1]-Gn.y[0]));c.globalAlpha=Gn.a*(.3+.7*Math.abs(Math.sin(tm*.7+i)));c.fillRect(x+Math.sin(tm*.5+i)*6,y,1.4,1.4)}c.globalAlpha=1}
    /* chaînes pendues, tenture de la galerie */
    for(const[x,y,l,per,am]of K.chaines)chaineP(c,x,y,l,Math.sin(tm*TAU/per+x)*am,'#0a0605','rgba(220,160,110,.3)',2.6);
    {const Tn=K.tenture,s=tenture(),sw=Math.sin(tm*Tn.f)*Tn.amp;c.save();c.translate(Tn.x,Tn.y);c.transform(1,0,sw/Tn.h,1,0,0);c.drawImage(s,0,0,30,70);c.restore()}
    /* brume qui glisse sur le quai, clapot au pied */
    brumes(c,K.brume,puff('140,214,198'),tm);
    if(!R){const Cl=K.clapot;c.fillStyle='#c8faec';for(let i=0;i<Cl.n;i++){const x=((i*131+tm*Cl.v*(i%2?1:-1))%W+W)%W,a=Cl.a*(.5+.5*Math.sin(tm*1.3+i*2));c.globalAlpha=a;c.fillRect(x,G_+1.5,10+i%3*6,1)}c.globalAlpha=1}}
  function vieAvant(c,t){const tm=still()?0:t;c.lineCap='round';
    for(const[x,y,l,per]of K.algues){const s=Math.sin(tm*TAU/per+x)*l*.16;for(const d of[-3,0,4]){c.beginPath();c.moveTo(x+d,y-4);c.quadraticCurveTo(x+d+s*.3,y+l*.5,x+d*1.4+s,y+l*(1-Math.abs(d)*.08));c.strokeStyle='#040d11';c.lineWidth=2.4;c.stroke()}
      c.beginPath();c.moveTo(x,y-4);c.quadraticCurveTo(x+s*.3,y+l*.5,x+s,y+l);c.strokeStyle='rgba(90,170,140,.35)';c.lineWidth=.8;c.stroke()}}
  return{fond:c=>put(c,'s-fond',fond,0,GY+2),sol:c=>put(c,'s-sol',sol,GY-2,H),avant:c=>{put(c,'s-avH',avant,0,112);put(c,'s-avG',avant,470,H+6,0,124);put(c,'s-avD',avant,470,H+6,816,W)},vie,vieAvant}})();
