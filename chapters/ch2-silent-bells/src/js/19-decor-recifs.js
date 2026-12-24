/* ================= Phase III · les récifs =================
   La lune, derrière la tour, éclaire tout : nuages, versants, épaves, pont planche par planche. Les grandes pièces sont dans l'eau (épave, mâts engloutis, récifs, Phare de pierre) ;
   le pont est celui de la cale, ouvert à la nuit (mêmes membrures, même bois). Repère A19 : horizon 382, bord du pont 424. */
DEC.T.recifs={lune:[700,238,150],
  nuages:[[92,330,4.6,1,0],[176,400,2.8,1,1],[262,300,1.7,.9,1]],                       /* y, largeur, vitesse (px/s), opacité, sprite */
  mer:{x0:DK.XL-12,x1:DK.XR+12,y0:382,y1:432,n:8,far:'#8fd2bf',mid:'#2f7f82',near:'#0c313d',amp:6.5,lam:[16,96],v:.42,cr:'rgba(190,246,228,.2)',lune:{x:700,w:[40,190],rgb:'226,255,240',a:.62,n:30}},
  mer2:{x0:DK.XL-12,x1:DK.XR+12,y0:401,y1:434,n:4,far:'#256d74',mid:'#175060',near:'#0a2a36',amp:7,lam:[52,110],v:.5,cr:'rgba(190,246,228,.26)',lune:{x:700,w:[110,210],rgb:'226,255,240',a:.6,n:10}},
  brume:[[384,420,5,.34],[394,340,-4,.24],[408,460,7,.2]],
  voile:{x:118,y:206,f:1.1,amp:5},cordes:[[30,150,120,6.3,.06],[934,118,150,7.1,.05]],
  coque:-44,                                                                         /* la coque proche, à gauche : décalée vers le bord, le Veilleur et son dôme ne la touchent plus ; avec des ailes, elle part au bord de l'écran */
  gerbe:{every:6.5,dur:1.7,n:16,xs:[318,598,770,150]},
  lan:{x:295,y:462,rx:210,ry:62,f:[5.1,3.3]}};
DEC.RECIFS=(()=>{const {TAU,cl,rn,lg,rect,B,P,XL,XR,XW,AX,still,pp,poly,line,ton,put,bande,spr,brumes}=DK,K=DEC.T.recifs,V=[480,382],HZ=382,PG=424,[MX,MY,MR]=K.lune,XG=Math.min(K.coque,XL),LIS='214,255,240';
  const BOIS=['#0a1820','#27414a','#8fb5aa'],BOISC=['#3a2417','#96643a','#ffd592'];
  const lumD=(x,y)=>{const d=Math.abs(x-MX+10)/(150+(y-PG)*2.3);return cl(.13+.8*Math.pow(cl(1-d*.62),1.7)*(1-.36*(y-PG)/116))};
  const chaud=(x,y)=>{const L=K.lan,d=Math.hypot((x-L.x)/L.rx,(y-L.y)/L.ry);return d<1?.95*Math.pow(1-d,1.25):0};
  /* ---- ciel cuit : dégradé brossé, étoiles, lune, bancs de nuages, îlots ---- */
  function ciel(c){const r=rn(22);
    rect(c,XL-20,-80,XW+40,HZ+90,lg(c,0,0,0,HZ,[[0,'#08172e'],[.3,'#0f3350'],[.58,'#1f6a76'],[.82,'#62b3a3'],[1,'#c4ecd0']]));
    B(c,null,[XL-60,0,XW+60,130],34,'rgba(90,130,200,.06)',41,-.06,260,16);B(c,null,[XL-60,120,XW+60,130],36,'rgba(120,214,206,.07)',43,-.05,240,13);B(c,null,[XL-60,250,XW+60,120],34,'rgba(236,255,226,.11)',47,-.03,220,8);
    for(let i=0;i<170*XW/960;i++){const x=XL+r()*XW,y=r()*r()*250;if(Math.hypot(x-MX,y-MY)<MR+6)continue;c.fillStyle='rgba(226,250,255,'+(.14+r()*.6)+')';c.fillRect(x,y,r()<.9?1:1.9,1)}
    DK.lune(c,MX,MY,MR,['#eafbe8','#bfe6d2','#86c6b8'],{lueur:.34,rgb:'160,234,210'});
    const L=[MX,MY];DK.DA.banc(c,250,300,440,62,11,'#2b6d78','#8fd0c0','rgba(18,66,80,.6)',L);DK.DA.banc(c,905,286,330,70,23,'#2b6d78','#a6e0ca','rgba(18,66,80,.6)',L);if(AX)DK.DA.banc(c,XL+60,268,260,54,31,'#266472','#7cc0b4','rgba(18,66,80,.6)',L);
    rect(c,XL,300,XW,HZ-300,lg(c,0,300,0,HZ,[[0,'rgba(196,240,214,0)'],[1,'rgba(206,244,218,.55)']]));
    DK.crete(c,XL-10,430,368,15,8,['#9fdcc6','#67aea6','rgba(58,130,134,.8)','rgba(236,255,240,.7)'],1,HZ+4);DK.crete(c,560,XR+20,372,11,14,['#9fdcc6','#6db3aa','rgba(58,130,134,.8)','rgba(236,255,240,.6)'],-1,HZ+4);
    DK.crete(c,XL-10,250,376,17,29,['#7cc4b4','#458f92','rgba(36,98,108,.8)','rgba(224,255,238,.6)'],1,HZ+4);
    rect(c,XL,HZ-16,XW,20,lg(c,0,HZ-16,0,HZ+2,[[0,'rgba(214,248,224,0)'],[1,'rgba(214,248,224,.75)']]))}
  /* mâts engloutis au loin */
  const mats=(c,x,y,L,pal)=>{for(const [dx,h,q,l] of L){c.save();c.translate(x+dx,y);c.rotate(q);poly(c,[[-2.2,6],[2.2,6],[1.1,-h],[-1.1,-h]],pal[0]);line(c,[[1.3,6],[.8,-h]],pal[1],.9);if(l){line(c,[[-l,-h*.72],[l,-h*.75]],pal[0],2.2);line(c,[[-l,-h*.72-1],[l,-h*.75-1]],pal[1],.7);c.fillStyle=pal[0];c.fill(P(`M${-l*.9} ${-h*.71}L${l*.4} ${-h*.73}L${l*.3} ${-h*.4}L${l*.05} ${-h*.52}L${-l*.25} ${-h*.36}L${-l*.5} ${-h*.5}L${-l*.85} ${-h*.44}Z`))}line(c,[[0,-h],[-h*.4,4]],pal[0],.6);line(c,[[0,-h],[h*.34,4]],pal[0],.6);c.restore()}};
  const AIR='150,214,198';
  /* un objet cuit avec son air (la brume le recule) */
  const air=(c,x,y,w,h,k,a0,a1,fn)=>{const e=LB.cacheLayer(w,h,q=>{q.translate(-x,-y);fn(q);DK.air(q,x,y,w,h,AIR,a0,a1)},{k});c.drawImage(e,x,y,w,h);e.width=e.height=0};
  /* ---- ce qui est dans l'eau : Phare de pierre, grande épave, mâts, récifs ---- */
  function large(c){const k=Math.max(1.5,SC);
    mats(c,590,398,[[0,92,.1,17],[30,58,-.16,0]],['#3f8a8e','#b9ecd6']);
    air(c,290,140,310,270,k,.1,.34,q=>{q.save();q.translate(440,401);q.rotate(-.045);q.scale(.92,.92);DK.navire(q,{pal:['#12333f','#3c6a72','#a2cfc0'],lis:LIS,voile:['#1d4650','#48787c','#b4dccb'],s:1});q.restore()});
    DK.recif(c,618,402,40,30,12,['#164450','#3a7a7e','#a6dcc8'],LIS,1);DK.recif(c,300,402,34,44,9,['#133d49','#33717a','#9ad2c2'],LIS,1);
    air(c,790,100,170+AX,316,k,.05,.36,q=>{q.save();q.translate(876,404);q.scale(.72,.72);DK.phare(q,Object.assign({s:-1},DK.NUIT_P));q.restore()});
    DK.recif(c,838,406,56,40,21,['#0f333f','#2e6870','#96cfbf'],LIS,-1);DK.recif(c,946,408,64,78,27,['#0d2e3a','#285f69','#8cc6b8'],LIS,-1);
    DK.recif(c,206,406,60,62,8,['#0e303c','#2b636c','#90cabb'],LIS,1);DK.recif(c,60,408,92,96,3,['#0b2833','#235660','#7dbcaf'],LIS,1);if(AX){DK.recif(c,-90,408,80,70,33,['#0b2833','#235660','#7dbcaf'],LIS,1);DK.recif(c,1050,408,80,58,35,['#0b2833','#235660','#7dbcaf'],LIS,-1)}}
  /* tout le lointain : c'est aussi ce que montre la brèche de la cale (vivant) */
  const nua=()=>[DK.nuage('a',['#1b4a5c','#86c9bb','rgba(8,34,50,.4)'],3),DK.nuage('b',['#245c69','#a8dfca','rgba(8,40,54,.4)'],8)];
  function lointain(c,t,pre,va,vb){const tm=still()?0:t;put(c,(pre||'r')+'-ciel',ciel,0,HZ+4);
    {const r=rn(77);c.fillStyle='#f2fffb';for(let i=0;i<14;i++){const x=XL+r()*XW,y=r()*170,f=.6+r()*1.4;if(Math.hypot(x-MX,y-MY)<MR+8)continue;c.globalAlpha=.15+.75*Math.pow(.5+.5*Math.sin(tm*f+i*2),2);c.fillRect(x,y,1.9,1.9)}c.globalAlpha=1}
    if(!still()){const u=(tm%19)/.9;if(u<1){const n=Math.floor(tm/19),x=160+(n*197)%420,y=30+(n*53)%70;c.strokeStyle='rgba(240,255,250,'+(.8*Math.sin(Math.PI*u))+')';c.lineWidth=1.4;c.beginPath();c.moveTo(x+u*120,y+u*42);c.lineTo(x+u*120-34,y+u*42-12);c.stroke()}}
    const S=nua();K.nuages.forEach(([y,w,v,a,k],i)=>{const h=w/3,sp=XW+w*1.3,x=XL+sp-((i*sp*.41+sp*.2+tm*v)%sp)-w*1.15;c.globalAlpha=a;c.drawImage(S[k],x,y-h*.68,w,h)});c.globalAlpha=1;
    if(!still()){const tt=tm%23;if(tt<14){const u=tt/14,d=Math.floor(tm/23)%2?1:-1,bx=d>0?-40+u*(W+80):W+40-u*(W+80),by=150-40*Math.sin(u*Math.PI);c.strokeStyle='#0a2c3a';c.lineWidth=1.5;c.lineCap='round';for(let i=0;i<6;i++){const x=bx-d*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(tm*1.3+i)*2,z=4.6*(.8+(i%3)*.15),a=.25+.5*Math.sin(tm*7+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}}
    DK.houle(c,tm,K.mer,va,vb);put(c,(pre||'r')+'-large',large,120,HZ+34);DK.houle(c,tm,K.mer2,va,vb);brumes(c,K.brume,'196,240,220',tm)}
  /* ---- le pont ---- */
  const YS=[PG,H+14];
  const solD=ch=>c=>{DK.solFuite(c,V,YS,62,17,{bois:1,joint:'#040b10',pal:BOIS,palC:BOISC,lis:LIS,lum:lumD,chaud:ch?chaud:null,jeu:.2});
    /* bois mouillé : la lune en lames plates */
    const r=rn(31);for(let i=0;i<90;i++){const v=r()*r(),y=PG+5+v*104,x=MX-6+(r()-.5)*(190+(y-PG)*2.2),l=8+r()*34*(.5+v);c.fillStyle='rgba(224,255,242,'+(.1+r()*.3*(1-v*.6))+')';c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-1.1-v,x+l,y);c.quadraticCurveTo(x,y+1.1+v,x-l,y);c.fill()}
    /* ombres des membrures proches et du bord, vers nous */
    c.save();c.globalCompositeOperation='source-atop';const pj=(x,y,x0)=>x0+(x0-MX)*(y-PG)/150;for(const [x,w] of[[14+XG,30],[74+XG,22],[120+XG,15]])poly(c,[[x-w/2,PG],[x+w/2,PG],[pj(0,H,x+w/2),H+10],[pj(0,H,x-w/2),H+10]],'rgba(3,10,16,.4)');rect(c,XL,PG,XW,5,'rgba(3,10,16,.42)');c.restore()};
  /* membrure à trois faces, dessinée en courbe : pied (x,y), hauteur h, épaisseur e, penchée de dx en haut, s côté éclairé */
  function membrure(c,x,y,h,e,dx,s,seed,k){const r=rn(seed),n=14,A=[],D=[],G=[];const b=k==null?1:k;
    for(let i=0;i<=n;i++){const u=i/n,cx=x+dx*u*u-s*Math.sin(u*Math.PI)*h*.03,w=e*(1-.36*u),yy=y-h*u;A.push([cx-w/2,yy]);D.push([cx+w/2,yy])}
    const F=s>0?D:A;for(let i=0;i<=n;i++)G.push([F[i][0]+s*e*.42*(1-.3*i/n),F[i][1]+4]);
    const t0=A[n],t1=D[n],tip=[[t0[0]+e*.06,t0[1]-14-r()*12],[t0[0]+e*.2,t0[1]-4],[(t0[0]+t1[0])/2,t0[1]-20-r()*10],[t1[0]-e*.24,t1[1]-5],[t1[0]-e*.04,t1[1]-11]];
    poly(c,[...F,...G.slice().reverse()],ton(BOIS,.72*b));const FP=pp([...A,...tip,...D.slice().reverse()]);c.fillStyle=ton(BOIS,.24*b);c.fill(FP);c.save();c.clip(FP);
    const bx=[Math.min(x,x+dx)-e,y-h-20,Math.abs(dx)+2*e,h+20];B(c,null,bx,Math.round(h/3),'rgba(3,10,16,.34)',seed+1,1.5,h*.2,2.6);B(c,null,bx,Math.round(h/5),'rgba('+LIS+',.13)',seed+2,1.5,h*.14,2);
    for(let i=0;i<n;i++){poly(c,s>0?[[D[i][0]-e*.28,D[i][1]],D[i],D[i+1],[D[i+1][0]-e*.2,D[i+1][1]]]:[A[i],[A[i][0]+e*.28,A[i][1]],[A[i+1][0]+e*.2,A[i+1][1]],A[i+1]],'rgba(143,190,176,'+(.2*b)+')')}
    for(let i=2;i<n;i+=3){c.fillStyle='rgba(3,10,16,.65)';c.fillRect(A[i][0]+e*.24,A[i][1],2.6,2.6);c.fillRect(D[i][0]-e*.36,A[i][1]+7,2.6,2.6);c.fillStyle='rgba('+LIS+',.3)';c.fillRect(A[i][0]+e*.24,A[i][1]-.8,2.6,.8)}
    B(c,null,[x-e,y-h*.24,e*2,h*.24],16,'rgba(38,120,100,.3)',seed+3,1.5,h*.09,4);c.restore();
    c.lineJoin='round';line(c,F,'rgba('+LIS+','+(.62*b)+')',1.5);line(c,G,'rgba('+LIS+','+(.8*b)+')',1.6);line(c,[t0,...tip,t1],'rgba('+LIS+','+(.5*b)+')',1.2)}
  function cloche(c,px,py,s,a,sd){c.save();c.translate(px,py);poly(c,[[-30*s,2],[34*s,2],[34*s+(px-MX)*.09,16*s],[-30*s+(px-MX)*.09,16*s]],'rgba(3,10,16,.4)');c.rotate(a);c.scale(s,s);c.translate(0,-24);
    const d='M-29 46C-23 34 -24 8 -10 0Q0 -5 10 0C24 8 23 34 29 46Z',b=P(d);c.fillStyle='#5a3626';c.fill(b);c.save();c.clip(b);poly(c,[[-30,48],[-22,-6],[-6,-6],[-12,48]],'#2c1a18');poly(c,[[10,-6],[26,-6],[32,48],[17,48]],'#a4694a');B(c,null,[-28,0,56,46],30,'rgba(30,12,8,.35)',px,1.6,14,3);B(c,null,[-28,0,56,46],20,'rgba(98,190,166,.4)',px+3,1.6,11,3);c.restore();
    c.fillStyle='#0c0706';c.beginPath();c.ellipse(0,46,29,7.5,0,0,TAU);c.fill();c.strokeStyle='#c98a63';c.lineWidth=2;c.beginPath();c.ellipse(0,46,29,7.5,0,0,Math.PI);c.stroke();c.strokeStyle='rgba(12,6,6,.7)';c.lineWidth=2.4;c.stroke(P('M-23 34Q0 42 23 34'));c.strokeStyle='rgba('+LIS+',.75)';c.lineWidth=1.5;c.stroke(P('M10 0C24 8 23 34 29 46'));c.fillStyle='#1b100d';c.beginPath();c.arc(4,54,5,0,TAU);c.fill();c.restore()}
  /* coins proches : bordé arraché, en volume */
  const coin=(c,E,sd)=>DK.rompu(c,[[-6,552],...E,[E[E.length-1][0]+16,552]],E,{pal:BOIS,lis:LIS,seed:sd,k:.27,pente:.2,h:18});
  function pont(c){const r=rn(17),Y0=PG+1;
    /* bord rompu : bouts de planches, tranche claire, écume prise dessous */
    {let x=XL-10;while(x<XR+10){const w=10+r()*20,h=r()<.22?0:3+r()*6;if(h){poly(c,[[x,Y0+3],[x+1,Y0-h],[x+w*.4,Y0-h-r()*3],[x+w-1.5,Y0-h+r()*2],[x+w-1,Y0+3]],ton(BOIS,lumD(x,PG)*.8+.1));line(c,[[x+1,Y0-h],[x+w*.4,Y0-h-1],[x+w-1.5,Y0-h+1]],'rgba('+LIS+','+(.25+.6*lumD(x,PG))+')',1.3)}x+=w}}
    /* membrures restées debout au bord loin, bordé entre elles */
    const bord=(x0,x1,y0,y1,s)=>{const F=pp([[x0,Y0+2],[x0,y0],[x0+(x1-x0)*.3,y0+(y1-y0)*.3-6],[x0+(x1-x0)*.55,y0+(y1-y0)*.55+5],[x1,y1],[x1,Y0+2]]);DK.borde(c,F,[x0,Math.min(y0,y1)-8,x1-x0,60],s,{h:9,w:[26,64],joint:'#07141b',pal:BOIS,lis:LIS,lum:(x,y)=>.3+.25*cl((x-60)/700),jeu:.24});c.strokeStyle='rgba('+LIS+',.55)';c.lineWidth=1.3;c.stroke(P(`M${x0} ${y0}L${x0+(x1-x0)*.3} ${y0+(y1-y0)*.3-6}L${x0+(x1-x0)*.55} ${y0+(y1-y0)*.55+5}L${x1} ${y1}`))};
    bord(74,152,376,398,5);bord(818,890,406,382,7);
    membrure(c,146,Y0+2,104,13,12,1,40,.95);membrure(c,316,Y0+2,50,11,6,1,41,.9);membrure(c,826,Y0+2,62,11,-8,-1,44,.9);membrure(c,890,Y0+2,120,14,-14,-1,45,.95);
    /* récif qui perce le pont, planches soulevées autour */
    [[462,5,1],[912,9,-1]].forEach(([px,s,q])=>{poly(c,[[px-52,464],[px+52,464],[px+52+(px-MX)*.16,482],[px-52+(px-MX)*.16,482]],'rgba(3,10,16,.42)');DK.recif(c,px,465,50,38,s,['#0e2a35','#2f626c','#a2dac8'],LIS,q);
      for(const d of[-1,1]){const x=px+d*50;poly(c,[[x-d*4,466],[x+d*34,461],[x+d*30,466],[x-d*2,472]],ton(BOIS,.6));poly(c,[[x-d*4,466],[x+d*8,452],[x+d*20,455],[x+d*30,464]],ton(BOIS,.42));line(c,[[x-d*4,466],[x+d*8,452],[x+d*20,455]],'rgba('+LIS+',.6)',1.3)}});
    cloche(c,206,506,.92,-1.2);cloche(c,868,456,.64,1.35);
    /* glène de cordage */
    {const x=356,y=452;poly(c,[[x-26,y+3],[x+26,y+3],[x+14-10,y+14],[x-40,y+14]],'rgba(3,10,16,.4)');for(let i=0;i<4;i++){c.strokeStyle='#0b161c';c.lineWidth=7;c.beginPath();c.ellipse(x,y-i*4.6,24-i*1.4,6.4,0,0,TAU);c.stroke();c.strokeStyle='#6f6a56';c.lineWidth=4.4;c.stroke();c.strokeStyle='rgba(236,240,210,.55)';c.lineWidth=1.2;c.setLineDash([3,4]);c.beginPath();c.ellipse(x,y-i*4.6-1,24-i*1.4,6.4,0,-.9,1.2);c.stroke();c.setLineDash([])}line(c,[[x+22,y+3],[x+52,y+9],[x+84,y+6]],'#0b161c',5);line(c,[[x+22,y+2.6],[x+52,y+8.6],[x+84,y+5.6]],'#6f6a56',2.6)}
    c.save();c.translate(AX,0);membrure(c,958,H+6,390,36,-38,-1,64,.7);
    poly(c,[[866,442],[974,408],[974,428],[870,456]],ton(BOIS,.16));poly(c,[[864,434],[974,400],[974,408],[866,442]],ton(BOIS,.6));line(c,[[864,434],[974,400]],'rgba('+LIS+',.65)',1.5);c.restore();
    c.save();c.translate(XR,0);c.scale(-1,1);coin(c,[[-6,462],[36,488],[56,470],[74,516],[120,522],[172,534]],27);c.restore()}
  /* ---- premier plan, à gauche : la coque qui nous porte, plus près de nous que le Veilleur ; dans les ailes, elle part au bord de l'écran ---- */
  function coque(c){c.save();c.translate(XG,0);
  {const A=[40,-6],D=[236,-6],Q=[98,226];c.lineCap='round';for(let i=0;i<=6;i++){const u=i/6,x=A[0]+(D[0]-A[0])*u,e=[Q[0]+(u-.5)*16,Q[1]];line(c,[[x,-6],e],'#07131b',2.6);line(c,[[x+1.1,-6],[e[0]+1.1,e[1]]],'rgba('+LIS+',.34)',.9)}for(let j=1;j<10;j++){const v=j/10,y=-6+(Q[1]+6)*v,a=A[0]+(Q[0]-8-A[0])*v,b=D[0]+(Q[0]+8-D[0])*v;c.strokeStyle='#07131b';c.lineWidth=1.8;c.beginPath();c.moveTo(a,y);c.quadraticCurveTo((a+b)/2,y+6,b,y);c.stroke();c.strokeStyle='rgba('+LIS+',.22)';c.lineWidth=.7;c.beginPath();c.moveTo(a,y-1);c.quadraticCurveTo((a+b)/2,y+5,b,y-1);c.stroke()}}
  membrure(c,120,472,206,19,16,1,63,.9);membrure(c,74,H+6,330,27,32,1,62,.8);membrure(c,14,H+6,424,36,46,1,61,.7);
  /* serre : longue pièce qui les lie */
  poly(c,[[-12,396],[138,424],[136,440],[-12,418]],ton(BOIS,.16));poly(c,[[-12,388],[140,417],[138,424],[-12,396]],ton(BOIS,.62));B(c,pp([[-12,396],[138,424],[136,440],[-12,418]]),[-12,392,150,50],22,'rgba('+LIS+',.12)',7,.18,50,2.4);line(c,[[-12,388],[140,417]],'rgba('+LIS+',.7)',1.5);for(const x of[20,84,122]){c.fillStyle='#050c11';c.fillRect(x,407+x*.19,4,4);c.fillStyle='rgba('+LIS+',.4)';c.fillRect(x,406+x*.19,4,1)}
    c.restore();c.save();c.translate(XL,0);coin(c,[[-6,476],[30,480],[52,496],[70,474],[88,512],[150,520],[206,530]],21);c.restore();}
  const voile=()=>spr('voile3',72,92,c=>{const F=P('M2 2L64 12L56 34L68 50L48 56L54 78L32 66L22 88L14 60L2 66Z');c.fillStyle='#2b5158';c.fill(F);c.save();c.clip(F);poly(c,[[0,0],[24,0],[16,92],[0,92]],'#16323b');poly(c,[[46,0],[72,0],[72,92],[42,92]],'#6ea39b');B(c,null,[0,0,72,92],22,'rgba(6,18,24,.24)',5,1.3,34,3);B(c,null,[20,0,52,92],16,'rgba('+LIS+',.16)',6,1.3,30,3);for(const y of[24,48])rect(c,0,y,72,1.1,'rgba(4,12,18,.45)');c.restore();c.strokeStyle='rgba('+LIS+',.75)';c.lineWidth=1.3;c.stroke(P('M2 2L64 12L56 34L68 50L48 56L54 78'))},2);
  /* ombre portée de la tour ou de la bête, posée sur les planches (la lune est derrière) */
  function ombre(c){if(!(S.phase===3&&!S.cine&&S.mode!=='card'))return;c.fillStyle='rgba(2,9,15,.34)';c.beginPath();c.moveTo(LX-122,PG+16);c.quadraticCurveTo(LX,PG+4,LX+132,PG+16);c.lineTo(LX+150,PG+50);c.quadraticCurveTo(LX+196,PG+62,LX+214,H+8);c.lineTo(LX-150,H+8);c.quadraticCurveTo(LX-146,PG+66,LX-116,PG+52);c.closePath();c.fill()}
  /* une corde qui pend, son nœud au bout */
  const corde=(c,tm,[x0,y,l,per,am])=>{c.lineCap='round';const x=x0+(x0<W/2?XG:AX),a=Math.sin(tm*TAU/per+x0)*am,ex=x-Math.sin(a)*l,ey=y+Math.cos(a)*l;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-Math.sin(a)*l*.4,y+l*.55,ex,ey);c.strokeStyle='#07131b';c.lineWidth=4;c.stroke();c.strokeStyle='rgba(150,190,176,.6)';c.lineWidth=1.2;c.stroke();c.fillStyle='#07131b';c.beginPath();c.arc(ex,ey+3,4.6,0,TAU);c.fill();c.strokeStyle='rgba(150,190,176,.6)';c.lineWidth=1;c.beginPath();c.arc(ex,ey+3,3.6,-1.4,1);c.stroke()};
  /* la coque, sa voile et sa corde : derrière tout au combat, devant le Veilleur quand il entre (il passe derrière elles) */
  const COQ=[XL,Math.ceil(XG+250)];
  function avant(c,t){const tm=still()?0:t;bande(c,'r-coque',coque,0,H+14,COQ[0],COQ[1]);
    {const L=K.voile,s=voile(),sw=Math.sin(tm*L.f)*L.amp,s2=Math.sin(tm*L.f*1.7+1)*L.amp*.4;c.save();c.translate(L.x+XG,L.y);c.transform(1,s2*.01,(sw+s2)/84,1,0,0);c.drawImage(s,0,0,72,92);c.restore()}
    corde(c,tm,K.cordes[0])}
  function vieAvant(c,t){const R=still(),tm=R?0:t;
    corde(c,tm,K.cordes[1]);
    /* la vague qui tape le bord : une lame claire se lève, se défait en gouttes */
    if(!R){const Gb=K.gerbe,n=Math.floor(tm/Gb.every),u=(tm%Gb.every)/Gb.dur;if(u<1){const x0=Gb.xs[n%Gb.xs.length],q=rn(n+3),h=34*Math.sin(Math.PI*Math.min(1,u*1.25)),y=PG+1;if(h>1){const f=(z,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x0-58*z,y);c.quadraticCurveTo(x0-34*z,y-h*.3*z,x0-20*z,y-h*z);c.quadraticCurveTo(x0-12*z,y-h*.55*z,x0-4*z,y-h*1.15*z);c.quadraticCurveTo(x0+6*z,y-h*.5*z,x0+16*z,y-h*.86*z);c.quadraticCurveTo(x0+28*z,y-h*.3*z,x0+58*z,y);c.fill()};f(1,'#6fb9b0');f(.72,'#c9f2e0')}
        c.fillStyle='#eafff6';for(let i=0;i<Gb.n;i++){const vx=(q()-.5)*110,vy=40+q()*46,x=x0+vx*u,yy=y-vy*4*u*(1-u),z=(1-u)*(1.4+q()*2.4);c.beginPath();c.ellipse(x,yy,z,z*1.3,0,0,TAU);c.fill()}}}}
  const LA=[70,PG,460,H+10];
  function lanterne(c,t,id){const dx=S.heroDX||0,a=cl(1-Math.abs(dx)/150)*(S.mode==='dead'?.4:1);if(a<=0)return;const L=K.lan,f=still()?1:.9+.1*Math.sin(t*L.f[0])*Math.sin(t*L.f[1]+1),o=c.globalAlpha;c.globalAlpha=o*a*f;bande(c,id,solD(true),LA[1],LA[3],LA[0],LA[2]+90);c.globalAlpha=o}
  /* Morse : la mer s'aplatit et noircit derrière le pont, jamais une bande par-dessus (k de 0 à 1, donné par 43-p3-da-game.js) */
  let NOIR=0;const noircir=k=>{NOIR=k};
  function merNoire(c){c.save();c.globalAlpha=NOIR;c.fillStyle=lg(c,0,379,0,426,[[0,'rgba(3,12,24,0)'],[.16,'rgba(3,12,24,.72)'],[1,'rgba(2,8,16,.94)']]);c.fillRect(XL-20,379,XW+40,47);
    /* la lune y dort encore : éclats plats, immobiles */
    const r=rn(61);c.fillStyle='rgba(176,232,222,.5)';c.beginPath();for(let i=0;i<16;i++){const u=r(),y=385+34*u*u,x=MX+(r()-.5)*(120+300*u),l=(10+34*r())*(.5+u);c.moveTo(x-l,y);c.quadraticCurveTo(x,y-.9-u*.6,x+l,y);c.quadraticCurveTo(x,y+.9+u*.6,x-l,y)}c.fill();c.restore()}
  function decor(c,t){lointain(c,t);if(NOIR>0)merNoire(c);put(c,'r-sol',solD(false),PG,H+14);
    lanterne(c,t,'r-lan');
    ombre(c);put(c,'r-pont',pont,0,H+14);if(!passe())avant(c,t);vieAvant(c,t)}
  /* entrée de la phase : la coque se dessine après le Veilleur (50-counters.js) */
  const passe=()=>!!(S.cine&&S.cine.k==='in'&&S.phase===3);
  return{decor,avant,passe,lointain,noircir}})();
