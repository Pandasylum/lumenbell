/* ================= Phase III · les récifs =================
   Le tableau : la même coque que la cale, maintenant ouverte à la nuit. Premier plan : les grandes membrures proches (sombres, à trois faces) et le pont de l'épave
   où l'on se tient (planches en fuite, mouillées, pics de récif qui le percent, cloches tombées) ; plan moyen : le bord rompu du pont, les membrures restées debout,
   les récifs et leur écume ; lointain : la mer en fuite, les épaves, le Phare de pierre, les îlots, la lune peinte et les nuages mats devant elle.
   Repère de la maquette A19 (sol 424, horizon 382 ; le jeu décale le tout de GY - 424). Point de fuite V sur l'horizon. Même lune, même Phare, mêmes places qu'avant. */
T.recifs={V:[480,382],HZ:382,pont:424,
  etoiles:{n:14,f:[.6,1.4]},filante:{every:19,dur:.9},
  nuages:[[70,360,4,.7,0],[128,460,2.6,.75,1],[186,320,6,.5,0],[236,400,3.4,.6,1]],      /* y, largeur, vitesse (px/s), opacité, sprite */
  oiseaux:{n:5,every:23,dur:14,size:4.5,flap:7,y:150},
  houle:{n:9,v:.5},                                                                   /* crêtes en fuite : nombre, vitesse */
  reflet:{n:26,x:700,w:[26,170],f:1.8},                                               /* paillettes de lune sur la mer */
  ecume:[[40,96],[222,58],[470,44],[850,62],[952,60]],ecumeF:.45,
  brume:[[388,320,7,.2],[396,420,-5,.16],[404,300,10,.18]],
  voile:{x:118,y:214,f:1.1,amp:5},cordes:[[30,150,120,6.3,.06],[934,118,150,7.1,.05]],  /* cordage pendu : x, y, longueur, période, amplitude (rad) */
  gerbe:{every:8.5,dur:1.5,n:12,xs:[310,598,770,150]},                                 /* la vague qui tape le bord du pont */
  flots:[[330,404,.06,22],[610,410,.1,26],[786,402,-.05,18]],flot:{a:1.6,v:.9}};
const RECIFS=(()=>{const K=T.recifs,V=K.V,HZ=K.HZ,PG=K.pont,MX=700,MY=238,MR=150;
  const C={bois:['#05090d','#16262d','#1a2a30','#27383c'],lis:'rgba(176,244,220,',roc:['#0b2b33','#11404a','#1a5a60']};
  const fx=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);                     /* x donné en bas de l'écran, ramené à la hauteur y */
  /* ---- lointain : ciel, lune peinte, îlots, Phare de pierre (dessin A17 inchangé) ---- */
  function ciel(c){const r=rnd(22);
    rect(c,-20,-80,W+40,HZ+90,lg(c,0,0,0,HZ,[[0,'#04141c'],[.45,'#0d4750'],[.8,'#3d9a94'],[1,'#a6e3cc']]));
    B(c,null,[0,150,W,220],18,'rgba(190,255,232,.035)',41,.03,220,8);
    for(let i=0;i<150;i++){c.fillStyle=`rgba(210,255,236,${.1+r()*.45})`;c.fillRect(r()*W,r()*r()*300,r()<.85?1:1.8,1)}
    {const g=c.createRadialGradient(MX,MY,MR*.6,MX,MY,330);g.addColorStop(0,'rgba(170,240,220,.3)');g.addColorStop(1,'rgba(170,240,220,0)');c.fillStyle=g;c.fillRect(MX-330,MY-330,660,660)}
    const moon=new Path2D();moon.arc(MX,MY,MR,0,TAU);c.fillStyle=lg(c,0,MY-MR,0,MY+MR,[[0,'#d2f3e4'],[.6,'#a2d8c8'],[1,'#7dbfb2']]);c.fill(moon);
    c.save();c.clip(moon);c.fillStyle='rgba(70,140,134,.2)';[[-.42,-.28,.3],[.28,.06,.22],[-.1,.4,.2],[.2,-.5,.12],[.55,.42,.14],[-.6,.2,.1]].forEach(([x,y,s])=>{c.beginPath();c.ellipse(MX+x*MR,MY+y*MR,s*MR,s*MR*.7,.4,0,TAU);c.fill()});
    B(c,null,[MX-MR,MY-MR,MR*2,MR*2],90,'rgba(70,140,134,.16)',9,0,60,9);
    c.strokeStyle='rgba(244,255,250,.6)';c.lineWidth=3;c.beginPath();c.arc(MX,MY,MR-1.5,3.4,5.3);c.stroke();c.restore();
    /* îlots lointains : crêtes à liseré, pied dans la brume */
    const crete=(base,amp,seed,col,k)=>{const q=rnd(seed),p=new Path2D();p.moveTo(0,HZ+4);let y=base,x=0;p.lineTo(0,y);while(x<W){const st=22+q()*46,ny=base+(q()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(q()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(W+40,HZ+4);p.closePath();c.fillStyle=col;c.fill(p);
      c.save();c.clip(p);B(c,null,[0,base-amp*1.4,W,amp*2.4],22,'rgba(200,255,236,'+(.08*k)+')',seed*3,.16,amp*2.6,4);c.strokeStyle='rgba(210,255,240,'+(.34*k)+')';c.lineWidth=2;c.stroke(p);
      rect(c,0,HZ-14,W,18,lg(c,0,HZ-14,0,HZ+2,[[0,'rgba(166,227,204,0)'],[1,'rgba(166,227,204,.5)']]));c.restore()};
    crete(372,20,8,'#2c7c7a',.7)}
  /* épave lointaine en volume : coque (bordés, flanc de lune, flanc d'ombre), mâts, vergues, haubans, voile déchirée */
  function epave(c,px,w,a,mats){c.save();c.translate(px,392);c.rotate(a);c.lineCap='round';
    for(const[mx,h,ma,voile]of mats){c.save();c.translate(mx,-10);c.rotate(ma);line(c,[[0,0],[0,-h]],'#0b2d34',3.4);line(c,[[1.2,0],[1.2,-h]],C.lis+'.3)',.8);
      [.55,.82].forEach(k=>{line(c,[[-h*.2*(1.3-k),-h*k],[h*.2*(1.3-k),-h*k-3]],'#0b2d34',2)});line(c,[[0,-h],[-h*.34,0]],'#0b2d34',.7);line(c,[[0,-h],[h*.3,0]],'#0b2d34',.7);
      if(voile){c.fillStyle='rgba(11,45,52,.88)';c.fill(P(`M1 ${-h*.8}L${h*.17} ${-h*.77}L${h*.1} ${-h*.66}L${h*.15} ${-h*.57}L${h*.05} ${-h*.6}L1 ${-h*.54}Z`))}c.restore()}
    const HP=P(`M${-w} -6L${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30L${w*.78} 6L${-w*.7} 8Z`);c.fillStyle='#0a2830';c.fill(HP);c.save();c.clip(HP);
    rect(c,-w,-32,2*w,42,lg(c,-w,0,w,0,[[0,'rgba(0,10,16,.5)'],[.5,'rgba(40,60,60,.2)'],[1,'rgba(110,180,164,.55)']]));
    for(let y=-16;y<6;y+=5){c.strokeStyle='rgba(2,14,20,.8)';c.lineWidth=1;c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+4,w,y-5);c.stroke();c.strokeStyle='rgba(160,230,208,.22)';c.beginPath();c.moveTo(-w,y+1.2);c.quadraticCurveTo(0,y+5.2,w,y-3.8);c.stroke()}
    for(let x=-w*.7;x<w*.8;x+=w*.3)rect(c,x,-30,2.4,40,'rgba(2,14,20,.5)');c.restore();
    c.strokeStyle=C.lis+'.6)';c.lineWidth=1.3;c.stroke(P(`M${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30`));c.restore()}
  /* récif : facettes (dessus pris par la lune, face sombre), liseré, berniques */
  function roc(c,px,w,h,seed,col,base){const r=rnd(seed),Pt=[[px-w,base]];for(let i=1;i<9;i++){const u=i/9;Pt.push([px-w+2*w*u+(r()-.5)*w*.12,base-h*Math.sin(Math.PI*u)*(.55+r()*.75)])}Pt.push([px+w,base]);
    const F=pp(Pt);c.fillStyle=col;c.fill(F);c.save();c.clip(F);
    for(let i=1;i<Pt.length-2;i++){const [a,b]=Pt[i],[e,g]=Pt[i+1],lit=(a+e)/2>MX-w?i%2:!(i%2);
      c.fillStyle=lit?'rgba(150,220,200,.2)':'rgba(0,12,18,.36)';c.beginPath();c.moveTo(a,b);c.lineTo(e,g);c.lineTo(e+(r()-.5)*w*.2,base);c.lineTo(a+(r()-.5)*w*.2,base);c.closePath();c.fill()}
    B(c,null,[px-w,base-h,2*w,h],Math.round(w/3),'rgba(0,12,18,.3)',seed+2,1.2,h*.5,3);
    for(let i=0;i<w/3;i++){c.fillStyle='rgba(180,236,220,'+(.1+r()*.2)+')';c.fillRect(px-w+r()*2*w,base-r()*h*.5,1.6,1.2)}
    rect(c,px-w,base-7,2*w,7,'rgba(0,10,14,.4)');c.restore();
    c.strokeStyle=C.lis+'.42)';c.lineWidth=1.2;c.beginPath();Pt.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke()}
  function mer(c,phare){
    if(phare){try{c.drawImage(DA3().phare(872,402,.7),0,0,W,H)}catch(e){}}
    epave(c,145,62,-.07,[[-17,128,-.13,1],[23,86,-.27,0]]);epave(c,430,36,.1,[[-8,74,.17,1]]);
    /* la mer : bandes de houle qui se resserrent vers l'horizon */
    rect(c,-20,HZ,W+40,PG+8-HZ,lg(c,0,HZ,0,PG+8,[[0,'#6fbcae'],[.2,'#256a6e'],[1,'#0a2c36']]));rect(c,-20,HZ,W+40,1,'rgba(200,255,232,.5)');
    for(let i=1;i<9;i++){const y=HZ+46*Math.pow(i/9,1.8);rect(c,-20,y,W+40,1+i*.3,'rgba(4,30,38,'+(.1+i*.03)+')');rect(c,-20,y+1+i*.3,W+40,.8,'rgba(160,230,210,'+(.05+i*.012)+')')}
    /* chemin de lune sur l'eau */
    c.fillStyle=lg(c,0,HZ,0,PG,[[0,'rgba(206,255,234,.34)'],[1,'rgba(206,255,234,.04)']]);c.beginPath();c.moveTo(MX-36,HZ);c.lineTo(MX+36,HZ);c.lineTo(MX+150,PG+6);c.lineTo(MX-150,PG+6);c.fill();
    roc(c,40,96,74,3,C.roc[0],398);roc(c,222,58,34,8,C.roc[1],398);roc(c,470,44,22,12,'#144a52',398);roc(c,850,62,42,21,C.roc[1],398);roc(c,952,60,86,27,C.roc[0],398)}
  /* tout le lointain d'un coup, figé : c'est aussi ce que montre la brèche de la cale */
  function lointain(c){ciel(c);mer(c,true)}
  /* ---- le pont de l'épave et ce qui reste de la coque ---- */
  /* membrure à trois faces : pied (x, y), penchée de dx vers l'intérieur à la hauteur h, épaisseur e ; s = côté du flanc visible (vers le point de fuite) ; cassée en haut */
  function membrure(c,x,y,h,e,dx,s,seed,o){o=o||{};const r=rnd(seed),n=10,L=[],Rr=[];
    for(let i=0;i<=n;i++){const u=i/n,cx=x+dx*u*u,yy=y-h*u,w=e*(1-.35*u);L.push([cx-w/2,yy]);Rr.push([cx+w/2,yy])}
    const tip=[[L[n][0]+e*.1,L[n][1]-10-r()*10],[(L[n][0]+Rr[n][0])/2,L[n][1]-2],[Rr[n][0]-e*.15,Rr[n][1]-16-r()*8]];
    const fl=(s>0?Rr:L).map(([a,b],i)=>[a+s*e*.34*(1-.3*i/n),b+3]);
    poly(c,[...(s>0?Rr:L),...fl.slice().reverse()],o.flanc||C.bois[0]);
    const F=pp([...L,...tip,...Rr.slice().reverse()]);c.fillStyle=o.face||C.bois[1];c.fill(F);c.save();c.clip(F);
    B(c,null,[x-e+Math.min(0,dx),y-h-20,e*2+Math.abs(dx),h+20],Math.round(h/7),'rgba(0,4,8,.4)',seed+1,1.57,h*.22,2.5);B(c,null,[x-e+Math.min(0,dx),y-h,e*2+Math.abs(dx),h],Math.round(h/12),o.touche||'rgba(120,190,176,.12)',seed+2,1.57,h*.16,2);
    for(let i=2;i<n;i+=3){const q=L[i],p=Rr[i];rect(c,q[0],q[1],p[0]-q[0],1.2,'rgba(0,4,8,.5)');c.fillStyle='rgba(0,4,8,.6)';c.fillRect(q[0]+e*.25,q[1]+5,2,2);c.fillRect(p[0]-e*.3,q[1]+5,2,2)}
    rect(c,x-e,y-h*.16,e*2+Math.abs(dx),h*.16,'rgba(60,140,120,.16)');c.restore();
    line(c,(o.lune>0?Rr:L),C.lis+(o.rim||'.42')+')',1.4);line(c,(o.lune>0?fl:L),C.lis+'.14)',1);return F}
  function cloche(c,px,py,s,a){c.save();c.translate(px,py);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,6,34*s,5*s,0,0,TAU);c.fill();c.rotate(a);c.scale(s,s);c.translate(0,-24);
    const b=P('M-28 46C-22 36 -22 6 -9 1Q0 -3 9 1C22 6 22 36 28 46Z');c.fillStyle=lg(c,-26,0,26,0,[[0,'#241410'],[.45,'#5a3222'],[1,'#2a1a15']]);c.fill(b);B(c,b,[-28,0,56,46],22,'rgba(79,170,150,.34)',px,1.6,12,3);
    c.fillStyle='#0c0605';c.beginPath();c.ellipse(0,46,28,7,0,0,TAU);c.fill();c.strokeStyle='rgba(150,225,205,.5)';c.lineWidth=1.4;c.stroke(b);c.fillStyle='#1a0e0a';c.fillRect(-30,41,60,4);c.restore()}
  function pont(c){const r=rnd(17),Y0=PG+2;
    /* membrures restées debout au bord loin (plan moyen : plus petites, plus pâles, pied derrière le pont) */
    [[188,96,11,10,1],[262,54,10,6,1],[352,30,9,4,1],[594,26,9,-3,-1],[820,60,10,-8,-1],[886,112,12,-12,-1]].forEach(([x,h,e,dx,s],i)=>membrure(c,x,Y0+2,h,e,dx,s,40+i,{face:'#14323a',flanc:'#0a2028',lune:x<MX?1:-1,rim:'.5'}));
    /* bordé resté entre les membrures, à gauche et à droite */
    {const bord=(x0,x1,y0,y1,seed)=>{const F=pp([[x0,Y0+2],[x0,y0],[x1,y1],[x1,Y0+2]]);c.fillStyle='#0f2a31';c.fill(F);planches(c,F,[x0,Math.min(y0,y1),x1-x0,Y0+2-Math.min(y0,y1)],seed,{h:9,w:[26,60],hi:'120,190,176',lo:'0,6,10',a:.16});line(c,[[x0,y0],[x1,y1]],C.lis+'.4)',1.2)};
      bord(120,190,372,392,5);bord(194,262,398,408,6);bord(822,884,404,384,7)}
    /* ---- le pont : planches en fuite, une à une ---- */
    const bordLoin=[];{let x=-10;while(x<W+10){const w=14+r()*22;bordLoin.push([x,Y0+(r()-.5)*5],[x+w,Y0+(r()-.5)*5]);x+=w+(r()<.14?5:0)}}
    const PP=pp([[-10,H+10],...bordLoin,[W+10,H+10]]);
    c.fillStyle=lg(c,0,PG,0,H,[[0,'#27363a'],[.3,'#152127'],[1,'#05090d']]);c.fill(PP);
    c.save();c.clip(PP);
    for(let i=-22;i<=22;i++){const xb=V[0]+i*66,x0=fx(xb,PG-4),x1=fx(xb+66,PG-4),k=r();
      poly(c,[[x0,PG-4],[x1,PG-4],[xb+66,H],[xb,H]],'rgba('+(k<.5?'150,210,196':'0,4,8')+','+(.05+r()*.09)+')');
      /* abouts décalés, clous, fil du bois */
      for(let j=0;j<2;j++){const y=PG+10+r()*100,a=fx(xb,y),b=fx(xb+66,y);rect(c,a,y,b-a,1.3+(y-PG)*.012,'rgba(1,4,8,.7)');rect(c,a,y+1.6+(y-PG)*.012,b-a,.9,'rgba(170,236,216,.1)');c.fillStyle='rgba(1,4,8,.8)';c.fillRect(a+(b-a)*.2,y-4,1.6,1.6);c.fillRect(a+(b-a)*.75,y+5,1.6,1.6)}
      for(let j=0;j<4;j++){const y=PG+4+r()*108,a=fx(xb+10+r()*46,y);line(c,[[a,y],[a+(a-V[0])*.12,y+12+r()*14]],'rgba(1,4,8,.3)',.8)}}
    for(let i=-22;i<=23;i++){const xb=V[0]+i*66;line(c,[[fx(xb,PG-4),PG-4],[xb,H]],'rgba(1,4,8,.75)',1.8);line(c,[[fx(xb,PG-4)+1.2,PG-4],[xb+2.2,H]],'rgba(170,236,216,.09)',.9)}
    /* la lune sur le bois mouillé */
    c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=PG+4+r()*r()*(H-PG),x=MX-14+(r()-.5)*(300+(y-PG)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-PG)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}
    c.globalCompositeOperation='source-over';
    /* deux planches manquantes : l'eau noire dessous */
    for(const[i,y0,y1]of[[-5,PG-4,PG+26],[3,PG+30,PG+58]]){const xb=V[0]+i*66;poly(c,[[fx(xb,y0),y0],[fx(xb+66,y0),y0],[fx(xb+66,y1),y1],[fx(xb,y1),y1]],'#02070a');rect(c,fx(xb,y0),y0+3,fx(xb+66,y0)-fx(xb,y0),1,'rgba(150,225,205,.3)');rect(c,fx(xb,y1),y1,fx(xb+66,y1)-fx(xb,y1),2,'rgba(170,236,216,.2)')}
    c.restore();
    /* bord rompu : tranche claire des planches, liseré */
    c.strokeStyle=C.lis+'.5)';c.lineWidth=1.4;c.beginPath();bordLoin.forEach(([a,b],i)=>i%2?c.lineTo(a,b):c.moveTo(a,b));c.stroke();
    /* pics de récif qui percent le pont (mêmes places : 462 et 912), ombre de contact, écume figée au pied */
    [[462,5],[912,9]].forEach(([px,s])=>{const q=rnd(s),R=P(`M${px-46} 462L${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449L${px+48} 462Z`);
      c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(px,463,56,5,0,0,TAU);c.fill();c.fillStyle='#13303a';c.fill(R);
      c.fillStyle='rgba(150,220,200,.2)';c.fill(P(`M${px-34} 444L${px-18} 448L${px-22} 462L${px-40} 462Z`));c.fill(P(`M${px-6} 430L${px+10} 440L${px+4} 462L${px-10} 462Z`));c.fillStyle='rgba(0,10,16,.4)';c.fill(P(`M${px+10} 440L${px+24} 434L${px+36} 449L${px+48} 462L${px+16} 462Z`));
      c.strokeStyle=C.lis+'.5)';c.lineWidth=1.2;c.stroke(P(`M${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449`));
      for(let i=0;i<26;i++){c.fillStyle=`rgba(210,255,240,${.2+q()*.45})`;c.fillRect(px-50+q()*100,459+q()*6,2+q()*5,1.3)}});
    /* cloches tombées de la cale (mêmes places), posées avec leur ombre */
    cloche(c,132,446,.8,-1.2);cloche(c,34,448,.55,.5);cloche(c,868,450,.6,1.35);
    /* ---- premier plan : les grandes membrures proches, leurs courbes, le plat-bord rompu ---- */
    membrure(c,14,H+6,404,34,44,1,61,{lune:1,rim:'.5',touche:'rgba(120,190,176,.1)'});
    membrure(c,74,H+6,318,26,30,1,62,{lune:1,face:'#12222a',rim:'.5'});
    membrure(c,120,470,150,18,14,1,63,{lune:1,face:'#17303a',rim:'.5'});
    membrure(c,958,H+6,372,34,-36,-1,64,{lune:-1,rim:'.3'});
    /* serre (longue pièce qui lie les membrures de gauche), à trois faces */
    poly(c,[[-12,398],[132,424],[130,438],[-12,416]],'#0a1218');poly(c,[[-12,392],[134,418],[132,424],[-12,398]],'#1c2c33');line(c,[[-12,392],[134,418]],C.lis+'.34)',1.2);
    poly(c,[[866,440],[974,406],[974,424],[870,452]],'#0a1218');poly(c,[[864,434],[974,400],[974,406],[866,440]],'#1c2c33');line(c,[[864,434],[974,400]],C.lis+'.3)',1.2);
    /* haubans restés pris en haut à gauche : enfléchures en contre-jour */
    {const A=[40,-6],Bq=[232,-6],Cq=[96,236];c.lineCap='round';for(let i=0;i<=6;i++){const u=i/6,x=A[0]+(Bq[0]-A[0])*u;line(c,[[x,-6],[Cq[0]+(u-.5)*14,Cq[1]]],'#04090c',2.2);line(c,[[x+.8,-6],[Cq[0]+(u-.5)*14+.8,Cq[1]]],C.lis+'.12)',.7)}
      for(let j=1;j<9;j++){const v=j/9,y=-6+(Cq[1]+6)*v,xa=A[0]+(Cq[0]-7-A[0])*v,xb=Bq[0]+(Cq[0]+7-Bq[0])*v;c.strokeStyle='#04090c';c.lineWidth=1.4;c.beginPath();c.moveTo(xa,y);c.quadraticCurveTo((xa+xb)/2,y+5,xb,y);c.stroke()}}
    /* les coins proches : bordé arraché, noir */
    c.fillStyle='#04080c';c.fill(P('M0 546V468L58 490L74 462L96 504L190 518L214 546ZM960 546V454L918 484L902 458L884 512L792 528L772 546Z'));
    c.strokeStyle=C.lis+'.16)';c.lineWidth=1.2;c.stroke(P('M0 468L58 490L74 462L96 504L190 518M960 454L918 484L902 458L884 512L792 528'))}
  /* ---- vie ---- */
  const nuage=(id,col,hi,lo,seed)=>spr(id,320,96,q=>{const r=rnd(seed),sh=new Path2D();for(let i=0;i<9;i++){const x=30+i*32+r()*14,rx=30+r()*26,ry=10+r()*14*Math.sin((i+.5)/9*Math.PI);sh.ellipse(x,62,rx,ry,0,0,TAU)}
    q.save();q.beginPath();q.rect(0,0,320,66);q.clip();q.fillStyle=col;q.fill(sh);q.clip(sh);B(q,null,[0,30,320,20],26,hi,3+seed,.05,40,3);B(q,null,[0,50,320,18],20,lo,4+seed,.05,46,5);q.restore();
    q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,0,320,0,[[0,'rgba(0,0,0,1)'],[.18,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,320,96)});
  function vieCiel(c,t){const R=still(),tm=R?0:t,E=K.etoiles,q=rnd(77);
    for(let i=0;i<E.n;i++){const x=q()*W,y=q()*200,ff=E.f[0]+q()*(E.f[1]-E.f[0]);if(Math.hypot(x-MX,y-MY)<MR+8)continue;c.globalAlpha=.25+.6*Math.abs(Math.sin(tm*ff+i));c.fillStyle='#e8fff6';c.fillRect(x,y,1.8,1.8)}c.globalAlpha=1;
    if(!R){const Fz=K.filante,u=(tm%Fz.every)/Fz.dur;if(u<1){const n=Math.floor(tm/Fz.every),x=160+(n*197)%420,y=30+(n*53)%70;c.strokeStyle='rgba(232,255,246,'+(.7*Math.sin(Math.PI*u))+')';c.lineWidth=1.3;c.beginPath();c.moveTo(x+u*120,y+u*42);c.lineTo(x+u*120-30,y+u*42-10.5);c.stroke()}}
    const S2=[nuage('rn0','#0a3a44','rgba(190,255,232,.22)','rgba(0,10,16,.4)',1),nuage('rn1','#104650','rgba(190,255,232,.2)','rgba(0,10,16,.36)',5)];
    for(let i=0;i<K.nuages.length;i++){const [y,w,sp,a,k]=K.nuages[i],h=w*.3,span=W+w*1.4,x=span-((i*span*.37+tm*sp)%span)-w*1.2;c.globalAlpha=a;c.drawImage(S2[k],x,y-h*.6,w,h)}c.globalAlpha=1;
    if(!R){const O=K.oiseaux,tt=tm%O.every;if(tt<O.dur){const k=tt/O.dur,dir=Math.floor(tm/O.every)%2?1:-1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=O.y-40*Math.sin(k*Math.PI);c.strokeStyle='#062a32';c.lineWidth=1.4;c.lineCap='round';
      for(let i=0;i<O.n;i++){const x=bx-dir*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(tm*1.3+i)*2,z=O.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(tm*O.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}}}
  function vieMer(c,t){const R=still(),tm=R?0:t,Hl=K.houle;c.lineCap='round';
    /* crêtes de houle : elles naissent à l'horizon et viennent vers nous en s'allongeant */
    for(let i=0;i<Hl.n;i++){const u=((i/Hl.n+tm*Hl.v/Hl.n)%1),d=u*u,y=HZ+3+d*40,a=Math.sin(Math.PI*u)*.34;for(let j=0;j<5;j++){const x=((j*233+i*97)%1040)-40+Math.sin(tm*.3+i+j)*8,l=10+d*70;c.strokeStyle='rgba(190,246,228,'+a+')';c.lineWidth=.8+d*1.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-1.5-d*3,x+l,y);c.stroke()}}
    {const Rf=K.reflet,q=rnd(63);for(let i=0;i<Rf.n;i++){const d=q(),y=HZ+2+d*d*42,w=Rf.w[0]+d*(Rf.w[1]-Rf.w[0]),x=Rf.x+(q()-.5)*w+Math.sin(tm*1.7+i)*5,l=5+d*24;c.strokeStyle='rgba(214,255,238,'+(.25+.4*Math.abs(Math.sin(tm*Rf.f+i*1.3)))+')';c.lineWidth=.9+d*1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y);c.stroke()}}
    /* écume au pied des récifs, épaves qui flottent */
    {const s=puff('214,255,244');K.ecume.forEach(([px,w],i)=>{const k=(tm*K.ecumeF+i*.27)%1,a=.55*Math.sin(Math.PI*k),rx=w*(.5+.6*k);c.globalAlpha=a;c.drawImage(s,px-rx,398-5,rx*2,10)});c.globalAlpha=1}
    for(const[x,y,a,l]of K.flots){const dy=Math.sin(tm*K.flot.v+x*.03)*K.flot.a;c.save();c.translate(x,y+dy);c.rotate(a+Math.sin(tm*K.flot.v+x)*.04);rect(c,-l/2,-2,l,4,'#082028');rect(c,-l/2,-2,l,1,'rgba(176,244,220,.35)');c.restore()}
    brumes(c,K.brume,puff('160,225,208'),tm)}
  const voile=()=>spr('rvoile',64,84,c=>{const F=P('M2 2L58 10L50 30L60 44L42 50L48 70L28 60L20 80L12 56L2 60Z');c.fillStyle='#12262d';c.fill(F);c.save();c.clip(F);rect(c,0,0,20,84,'rgba(0,0,0,.3)');B(c,null,[0,0,64,84],16,'rgba(150,220,200,.12)',5,1.3,30,3);
    for(const y of[22,44])rect(c,0,y,64,1,'rgba(0,4,8,.4)');c.restore();c.strokeStyle='rgba(176,244,220,.34)';c.lineWidth=1.2;c.stroke(P('M2 2L58 10L50 30L60 44'))});
  function vieAvant(c,t){const R=still(),tm=R?0:t;
    /* lambeau de voile pris dans la membrure de gauche, cordages pendus */
    {const Vl=K.voile,s=voile(),sw=Math.sin(tm*Vl.f)*Vl.amp,sw2=Math.sin(tm*Vl.f*1.7+1)*Vl.amp*.4;c.save();c.translate(Vl.x,Vl.y);c.transform(1,sw2*.01,(sw+sw2)/84,1,0,0);c.drawImage(s,0,0,64,84);c.restore()}
    c.lineCap='round';for(const[x,y,l,per,am]of K.cordes){const a=Math.sin(tm*TAU/per+x)*am,ex=x-Math.sin(a)*l,ey=y+Math.cos(a)*l;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-Math.sin(a)*l*.4,y+l*.55,ex,ey);c.strokeStyle='#04080c';c.lineWidth=3.4;c.stroke();c.strokeStyle='rgba(120,160,150,.4)';c.lineWidth=1;c.stroke();
      c.fillStyle='#04080c';c.beginPath();c.arc(ex,ey+3,4,0,TAU);c.fill()}
    /* la vague qui tape le bord du pont : une gerbe pâle, de temps en temps */
    if(!R){const Gb=K.gerbe,n=Math.floor(tm/Gb.every),u=(tm%Gb.every)/Gb.dur;if(u<1){const x0=Gb.xs[n%Gb.xs.length],q=rnd(n+3);c.fillStyle='#e0fff4';for(let i=0;i<Gb.n;i++){const vx=(q()-.5)*60,vy=24+q()*34,x=x0+vx*u,y=PG-vy*4*u*(1-u)*1.1;c.globalAlpha=(1-u)*.8;c.fillRect(x,y,2+q()*2,2+q()*2)}
      c.globalAlpha=.5*Math.sin(Math.PI*u);c.drawImage(puff('214,255,244'),x0-50,PG-8,100,14);c.globalAlpha=1}}}
  /* le décor entier, dans le repère de la maquette (le jeu a déjà posé son décalage) */
  function decor(c,t){put(c,'r-ciel',ciel,0,HZ+4);vieCiel(c,t);put(c,'r-mer',x=>mer(x,true),150,PG+8);vieMer(c,t);put(c,'r-pont',pont,0,H+12);vieAvant(c,t)}
  return{decor,lointain}})();
