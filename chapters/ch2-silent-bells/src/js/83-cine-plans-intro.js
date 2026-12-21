/* ================= Intro : cinq plans, une seule histoire de lumière =================
   La lune est derrière le Phare (comme en phase III) : elle dit où il est, il reste noir. La seule chaleur est la fenêtre du village, puis la lanterne du Veilleur. */
(()=>{const {TAU,cl,ez,lp,rn,lg,rect,B,P,pp,poly,line,mix,ton,puff,AX}=DK,Q=CDA,{seg,eio,LIS,NUIT}=Q,I=Q.PLANS.intro;
  const NC=Object.assign({},DK.NUIT_P,{pal:['#0b2530','#28545f','#8cc4b7'],toit:['#081d28','#1a434d','#62998f']}),SAB=['#0b1c2a','#355058','#a4cdbd'],BO=['#101a22','#3b4a4c','#a9bda8'],BOC=['#2c1a14','#8a5a36','#ffcf8c'],TOIT=['#0c1a26','#264856','#7fb8ac'],LI2='226,255,240';
  const phare=(c,x,y,s,o,a0,a1,rgb)=>{const k=(o.epave?292:170)*s,e=document.createElement('canvas'),z=Math.abs(c.getTransform().a);e.width=Math.ceil(2*k*z);e.height=Math.ceil(480*s*z);const q=e.getContext('2d');q.scale(z,z);q.translate(k,430*s);q.save();q.scale(s,s);DK.phare(q,o);q.restore();if(a1)DK.air(q,-k,-430*s,2*k,480*s,rgb||'120,196,186',a0,a1);c.drawImage(e,x-k,y-430*s,2*k,480*s);e.width=e.height=0};
  /* maison de pêcheur : pignon face à nous, long pan et mur de côté pris par la lune (à droite), bardeaux rang par rang */
  function maison(c,x,b,w,h,o){o=o||{};const r=rn(Math.round(x*7+b)),d=w*.62,f=y=>y-(y-344)*.1,ch=o.chaud?1:0,ap=[x+w/2,b-h-w*.5],sd=y=>f(y);
    c.fillStyle='rgba(2,8,16,.5)';c.beginPath();c.ellipse(x+w*.45,b+2,w*1.0,7,0,0,TAU);c.fill();
    /* mur de côté */
    const S=pp([[x+w,b],[x+w,b-h],[x+w+d,sd(b-h)],[x+w+d,sd(b)]]);c.save();c.clip(S);rect(c,x+w,b-h-10,d,h+20,ton(BO,.5));for(let i=0;i<9;i++){const a=x+w+d*i/9;rect(c,a,b-h-10,d/9-1,h+20,ton(BO,.52+r()*.24));rect(c,a+d/9-1.2,b-h-10,1.2,h+20,'rgba(4,12,18,.6)')}rect(c,x+w,b-h-10,d,18,'rgba(4,12,20,.5)');B(c,S,[x+w,b-h,d,h],14,'rgba(4,12,18,.3)',3,1.5,16,2);
      rect(c,x+w+d*.42,b-h*.66,d*.26,h*.28,'#07121a');rect(c,x+w+d*.42,b-h*.4,d*.26,1.6,'rgba('+LI2+',.6)');c.restore();
    /* pignon, dans l'ombre de la lune */
    const F=pp([[x,b],[x,b-h],ap,[x+w,b-h],[x+w,b]]);c.save();c.clip(F);rect(c,x,b-h-w,w,h+w,ton(BO,.24));const n=Math.round(w/7);for(let i=0;i<n;i++){const a=x+w*i/n,mid=1-Math.abs(i/n-.47)*2;rect(c,a,b-h-w,w/n-.9,h+w,ch?mix(ton(BO,.24+r()*.1),ton(BOC,.4+.3*mid),cl(.25+.6*mid)):ton(BO,.18+r()*.14))}
      rect(c,x,b-h-1,w,4,ton(BO,.12));rect(c,x,b-h-1,w,1.1,'rgba('+LI2+',.3)');B(c,F,[x,b-h*.3,w,h*.3],10,'rgba(40,110,96,.3)',9,1.5,9,3);
      rect(c,x,b-8,w,8,'#122430');for(let q=x;q<x+w;q+=9)rect(c,q,b-7,7.6,5.6,ton(['#0f2430','#335560','#8fbdb2'],.3+r()*.3));c.restore();
    /* fenêtre (à la même place), porte, volet */
    const wx=x+w*.36,wy=b-h*.68,ww=w*.22,wh=h*.3;rect(c,wx-2.4,wy-2.4,ww+4.8,wh+4.8,ch?'#5a3820':'#0a151c');rect(c,wx,wy,ww,wh,ch?'#ffd98a':'#050c12');if(!ch){poly(c,[[wx,wy+wh],[wx+ww*.5,wy],[wx+ww*.8,wy],[wx+ww*.3,wy+wh]],'rgba(170,226,214,.24)')}else{rect(c,wx,wy+wh*.55,ww,wh*.45,'#ffb65a')}rect(c,wx+ww/2-.9,wy,1.8,wh,ch?'#4a2c18':'#16262e');rect(c,wx,wy+wh*.48,ww,1.6,ch?'#4a2c18':'#16262e');rect(c,wx-3,wy+wh+1.6,ww+6,2,ch?'#ffcf8c':ton(BO,.6));
    const px=x+w*.68;rect(c,px-1.4,b-h*.56,w*.2+2.8,h*.56,'#0a141a');for(let i=0;i<3;i++)rect(c,px+w*.2*i/3,b-h*.54,w*.2/3-.7,h*.54,ch?ton(BOC,.42):ton(BO,.3+i*.05));
    /* toit : débord, long pan à bardeaux, rive éclairée */
    const E0=[x-8,b-h+4],E1=[x+w+8,b-h+4],R1=[ap[0]+d,f(ap[1])],E2=[x+w+d+8,f(b-h+4)],apx=[ap[0],ap[1]-3];
    const T=pp([apx,R1,E2,E1]);c.fillStyle=ton(TOIT,.6);c.fill(T);c.save();c.clip(T);const L=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u];for(let j=0;j<7;j++){const a=L(apx,E1,j/7),e=L(R1,E2,j/7),a2=L(apx,E1,(j+1)/7),e2=L(R1,E2,(j+1)/7),m=8;for(let i=0;i<m;i++){const s=(j%2)*.5/m,p=L(a,e,i/m+s),q=L(a,e,(i+1)/m+s),p2=L(a2,e2,i/m+s),q2=L(a2,e2,(i+1)/m+s);poly(c,[p,[q[0]-.8,q[1]],[q2[0]-.8,q2[1]-.9],[p2[0],p2[1]-.9]],ton(TOIT,cl(.5+.3*(1-j/7)+(r()-.5)*.3)))}line(c,[a2,e2],'rgba(3,10,18,.55)',1.2)}c.restore();
    poly(c,[apx,E0,[E0[0]+5,E0[1]+4],[ap[0],ap[1]+5]],ton(TOIT,.3));poly(c,[apx,E1,[E1[0]-4,E1[1]+5],[ap[0],ap[1]+5]],ton(TOIT,.16));line(c,[apx,R1],'rgba('+LI2+',.85)',1.6);line(c,[R1,E2],'rgba('+LI2+',.4)',1.1);line(c,[E1,E2],'rgba('+LI2+',.5)',1.2);line(c,[E0,apx],'rgba('+LI2+',.42)',1.1);
    /* cheminée */
    if(o.chem){const q=L(apx,R1,.55);poly(c,[[q[0]-6,q[1]+12],[q[0]-6,q[1]-14],[q[0]+3,q[1]-14],[q[0]+3,q[1]+14]],ton(TOIT,.18));poly(c,[[q[0]+3,q[1]-14],[q[0]+8,q[1]-15],[q[0]+8,q[1]+16],[q[0]+3,q[1]+14]],ton(TOIT,.85));rect(c,q[0]-8,q[1]-17,18,4,ton(TOIT,.6));rect(c,q[0]-8,q[1]-17,18,1.1,'rgba('+LI2+',.7)')}
  }
  /* herbes de dune en contre-jour */
  const herbes=(c,x,y,n,h,seed,col,li)=>{const r=rn(seed);c.lineCap='round';for(let i=0;i<n;i++){const X=x+(r()-.5)*n*5,l=h*(.5+r()*.8),k=(r()-.35)*l*.7;c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.moveTo(X,y+4);c.quadraticCurveTo(X+k*.2,y-l*.6,X+k,y-l);c.stroke();if(li){c.strokeStyle='rgba('+LI2+','+li*(.4+r()*.6)+')';c.lineWidth=.8;c.beginPath();c.moveTo(X+1,y);c.quadraticCurveTo(X+k*.2+1,y-l*.6,X+k,y-l);c.stroke()}}};
  /* ---- plan A : la côte dans la brume ---- */
  const LA=[742,248,86],MA={y0:346,y1:566,n:13,far:'#8fcfbf',mid:'#2c7a80',near:'#0b2c3a',amp:17,lam:[13,104],v:.4,cr:'rgba(196,246,230,.2)',lune:{x:742,w:[34,190],rgb:'226,255,240',a:.6,n:34}};
  const RIVE='M-60 392Q120 352 300 378Q470 402 600 452Q700 494 760 560';
  I[0]={cam:t=>{const k=eio(seg(t,0,6));return[lp(480,455,k),lp(270,285,k),lp(1,1.13,k)]},L:{
      ciel:{dep:.3,k:.9,y1:430,f:(c,m)=>Q.cielNuit(c,m,346,LA,{n:120,bancs:[[210,214,470,58,11],[900,246,300,56,23]]})},
      phare:{dep:.62,z:1.4,b:[700,160,850,380],f:c=>{phare(c,772,350,.34,Object.assign({s:-1},NC),.2,.5);DK.recif(c,772,356,42,14,5,['#12404c','#357880','#a6dcc8'],LIS,-1)}},
      cote:{z:1.14,y0:220,f:(c,m)=>{const lum=(x,y)=>cl(.2+.5*cl((x-80)/620)-.16*cl((y-430)/120)+.1*Math.sin(x*.02+y*.05));
        Q.sable(c,`M${-m-10} 600V404L-60 392Q120 352 300 378Q470 402 600 452Q700 494 760 560L770 600Z`,[-m,350,m+780,230],SAB,3,lum,LI2);
        /* la fenêtre chauffe le sable devant la maison */
        {const r=rn(8);for(let i=0;i<70;i++){const u=r(),x=262+(r()-.5)*(60+u*130)+u*26,y=397+u*58,l=10+r()*24;c.strokeStyle='rgba(255,190,110,'+(.34*(1-u)*(1-Math.abs(x-272-u*20)/140))+')';if(Math.abs(x-272)>130)continue;c.lineWidth=2+u*3;c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-2,x+l,y);c.stroke()}}
        maison(c,148,376,58,46);maison(c,338,398,60,44);maison(c,52,386,74,58);maison(c,226,392,86,64,{chaud:1,chem:1});maison(c,-30,424,72,54);if(m>120)maison(c,-190,410,80,56);
        /* perches et filets qui sèchent */
        for(const [x,y,l] of[[404,408,46],[446,418,44]]){line(c,[[x,y],[x+2,y-l]],'#0c1a22',4);line(c,[[x+1.4,y],[x+3.4,y-l]],'rgba('+LI2+',.55)',1)}{c.strokeStyle='rgba(12,26,34,.9)';c.lineWidth=1;for(let i=0;i<=8;i++){const u=i/8;c.beginPath();c.moveTo(406+u*42,364+10*u+Math.sin(Math.PI*u)*8);c.lineTo(406+u*42,396+u*12);c.stroke()}for(let j=0;j<5;j++){c.beginPath();c.moveTo(406,364+j*7);c.quadraticCurveTo(427,378+j*7,448,374+j*7);c.stroke()}c.strokeStyle='rgba('+LI2+',.4)';c.beginPath();c.moveTo(406,363);c.quadraticCurveTo(427,377,448,373);c.stroke()}
        herbes(c,96,404,9,14,4,'#0c2028',.5);herbes(c,470,414,7,12,6,'#0c2028',.6);
        Q.barque(c,150,474,.8,-.08,BOC.map((h,i)=>mix(h,BO[i],.45)),LI2,1);Q.barque(c,478,460,1,.14,BOC.map((h,i)=>mix(h,BO[i],.4)),LI2,1);Q.barque(c,586,502,1.18,.24,BOC.map((h,i)=>mix(h,BO[i],.35)),LI2,1);
        /* amarres posées sur le sable */
        c.strokeStyle='#0c1a22';c.lineWidth=3;for(const d of['M424 446Q380 470 330 456Q300 448 282 462','M514 480Q470 508 420 498'])c.stroke(P(d));c.strokeStyle='rgba(206,200,160,.75)';c.lineWidth=1.3;for(const d of['M424 445Q380 469 330 455Q300 447 282 461','M514 479Q470 507 420 497'])c.stroke(P(d))}},
      avant:{dep:1.35,z:1.2,y0:400,f:(c,m)=>{const g=(x0,x1,s)=>{const F=new Path2D();F.moveTo(x0,600);for(let i=0;i<=12;i++){const u=i/12;F.lineTo(x0+(x1-x0)*u,(s>0?512+u*u*56:568-u*u*50)+Math.sin(u*9)*3)}F.lineTo(x1,600);F.closePath();c.fillStyle='#071521';c.fill(F);B(c,F,[Math.min(x0,x1),500,Math.abs(x1-x0),90],30,'rgba('+LI2+',.08)',4,.1,40,4)};g(-m-20,250,1);herbes(c,60,524,26,46,12,'#071521',.45);herbes(c,-m+20,516,16,54,13,'#071521',.4);herbes(c,190,556,12,30,15,'#071521',.4)}}},
    f(c,t,G){G.L('ciel');G.dep(.3,()=>Q.cielVivant(G,LA,[[118,320,4.2,.9,0],[196,420,2.6,.85,1]]));G.dep(.62,()=>{Q.mer(G,MA)});G.L('phare');G.dep(.62,()=>{Q.ecume(G,772,357,40,7,5);Q.brume(G,[[350,520,64,5,.9],[372,420,56,-4,.7]],'206,240,226')});
      G.L('cote');G.dep(1,()=>{const tm=G.tm;
        /* la mer respire sur la rive : nappe mince, puis liseré d'écume */
        const e=Math.sin(tm*.9)*5;c.save();c.translate(e*.7,-e*.3);c.strokeStyle='rgba(150,226,210,.3)';c.lineWidth=9;const p=P('M452 398Q540 424 604 452Q704 494 762 560');c.stroke(p);c.restore();c.fillStyle='rgba(236,255,248,.9)';for(let i=0;i<34;i++){const u=i/33,v=1-u,x=v*v*v*452+3*v*v*u*540+3*v*u*u*676+u*u*u*762+e*.7,y=v*v*v*398+3*v*v*u*424+3*v*u*u*478+u*u*u*560-e*.3,s=.5+.5*Math.sin(tm*1.3+i*1.7),l=(4+u*12)*(.7+.6*s);c.globalAlpha=.45+.5*s;c.beginPath();c.ellipse(x,y,l,1+u*1.6*s+.4,.3+u*.55,0,TAU);c.fill()}c.globalAlpha=1;
        /* fenêtre : la flamme bouge à peine */
        const f=.75+.25*Math.sin(tm*4.7)*Math.sin(tm*3.1+1);c.globalAlpha=.5*f;c.drawImage(puff('255,190,104'),156,312,232,92);c.globalAlpha=1;
        /* fumée */
        for(let i=0;i<7;i++){const u=((tm*.09+i/7)%1),x=302+u*46+Math.sin(tm*.6+u*5)*8*u,y=322-u*92;c.globalAlpha=.34*Math.sin(Math.PI*Math.min(1,u*1.15));const w=12+u*46;c.drawImage(puff('150,196,196'),x-w,y-w*.5,w*2,w)}c.globalAlpha=1;
        Q.mouettes(G,4,640,300,150,22,5,'rgba(16,44,58,.9)');
        Q.brume(G,[[394,460,66,5,.8],[436,560,80,-3.4,.62]],'190,230,216')});
      G.L('avant');G.dep(1.35,()=>Q.brume(G,[[500,700,110,8,.5],[540,640,120,-5,.55]],'140,200,192'))}};
  /* ---- plan B : le Phare éteint, la lune derrière ---- */
  const LB_=[566,196,136],MB1={y0:384,y1:486,n:9,far:'#93d3c2',mid:'#2f7f86',near:'#124453',amp:11,lam:[13,70],v:.42,cr:'rgba(196,246,230,.2)',lune:{x:566,w:[44,170],rgb:'226,255,240',a:.62,n:26}},
    MB2={y0:462,y1:582,n:5,far:'#19525f',mid:'#113d4c',near:'#081f2e',amp:17,lam:[72,130],v:.5,cr:'rgba(196,246,230,.3)',lune:{x:566,w:[150,260],rgb:'226,255,240',a:.46,n:14}};
  const RP=['#0a2230','#27596a','#93cdbf'];
  I[1]={cam:t=>{const k=eio(seg(t,.4,6));return[lp(480,540,k),lp(270,250,k),lp(1,1.14,k)]},L:{
      ciel:{dep:.4,k:.9,y1:470,f:(c,m)=>Q.cielNuit(c,m,384,LB_,{n:150,bancs:[[150,250,430,60,31],[900,220,360,64,23],[330,320,300,40,41]]})},
      phare:{y0:40,b:[300,20,820,500],f:c=>{DK.recif(c,470,452,120,52,17,['#0f3240','#2c6472','#9ad4c4'],LIS,1);DK.recif(c,684,456,110,60,19,['#0f3240','#2c6472','#9ad4c4'],LIS,-1);DK.recif(c,560,470,236,72,23,RP,LIS,1);phare(c,560,410,.84,Object.assign({s:1,epave:[62,20]},NC),0,.16);
        /* le pied est pris dans le récif : assise de blocs, puis la roche qui monte devant les deux flancs et sous la quille */
        for(let q=0;q<2;q++){const n=9+q,w=63+q*6,y=407+q*8;for(let j=0;j<n;j++){const a0=-1.5+3*j/n,a1=-1.5+3*(j+1)/n,X=a=>560+w*Math.sin(a),Y=a=>y+5*Math.cos(a);poly(c,[[X(a0)+.6,Y(a0)],[X(a1)-.6,Y(a1)],[X(a1)-.6,Y(a1)+8],[X(a0)+.6,Y(a0)+8]],ton(NC.pal,cl(.3+.3*Math.sin((a0+a1)/2+.3)+(j*7%3)*.06-q*.06)));line(c,[[X(a0)+.6,Y(a0)],[X(a1)-.6,Y(a1)]],'rgba('+LI2+',.4)',.9)}}
        DK.recif(c,486,446,62,44,37,RP,LIS,1,1);DK.recif(c,642,450,54,42,41,RP,LIS,1,1);DK.recif(c,722,460,74,30,29,['#0f3240','#2c6472','#9ad4c4'],LIS,-1,1);
        /* marches taillées dans le récif, de la porte à l'eau */
        for(let i=0;i<9;i++){const u=i/9,x=556-u*u*46,y=418+u*46,w=21+u*13;poly(c,[[x-w,y],[x+w,y],[x+w+2,y+5],[x-w-2,y+5]],ton(RP,.78-u*.2));poly(c,[[x-w-2,y+5],[x+w+2,y+5],[x+w+2,y+8],[x-w-2,y+8]],ton(RP,.12));line(c,[[x-w,y],[x+w,y]],'rgba('+LI2+',.7)',1)}}},
      devant:{dep:1.12,y0:400,z:1.2,f:(c,m)=>{DK.recif(c,560,494,176,44,31,RP,LIS,1);DK.recif(c,318,520,112,72,9,['#081c29','#1d4858','#7fbdb0'],LIS,1);DK.recif(c,824,512,88,54,13,['#081c29','#1d4858','#7fbdb0'],LIS,-1);DK.recif(c,-30,560,130,110,3,['#05131f','#143646','#5f9c96'],LIS,1);DK.recif(c,1004,556,120,96,7,['#05131f','#143646','#5f9c96'],LIS,-1)}}},
    f(c,t,G){G.L('ciel');G.dep(.4,()=>Q.cielVivant(G,LB_,[[120,360,4.4,.95,0],[208,440,-2.4,.85,1],[300,340,2,.8,1]]));G.dep(.8,()=>{Q.mer(G,MB1);Q.brume(G,[[386,520,44,5,.7],[404,420,40,-4,.4]])});G.L('phare');G.dep(1,()=>{Q.mouettes(G,6,566,120,120,30,6,'#0b2836');Q.ecume(G,560,470,220,14,4)});
      G.dep(1.06,()=>Q.mer(G,MB2));G.L('devant');G.dep(1.12,()=>{Q.ecume(G,560,494,168,12,8);Q.ecume(G,318,520,104,9,12);Q.ecume(G,824,512,80,8,14);
        /* une vague tape le récif et retombe */
        const u=(G.tm%5.2)/1.6;if(u<1){const q=rn(3+Math.floor(G.tm/5.2)),x0=420,y=490,h=44*Math.sin(Math.PI*Math.min(1,u*1.2));c.fillStyle='#8fd0c4';c.beginPath();c.moveTo(x0-44,y);c.quadraticCurveTo(x0-24,y-h*.4,x0-12,y-h);c.quadraticCurveTo(x0-2,y-h*.6,x0+6,y-h*1.2);c.quadraticCurveTo(x0+18,y-h*.5,x0+46,y);c.fill();c.fillStyle='#effff8';for(let i=0;i<16;i++){const vx=(q()-.5)*110,vy=50+q()*60,z=(1-u)*(1.4+q()*2.4);c.beginPath();c.arc(x0+vx*u,y-vy*4*u*(1-u),z,0,TAU);c.fill()}}});
      G.dep(1.2,()=>Q.brume(G,[[478,560,60,8,.3],[536,700,90,-6,.5]],'150,210,200'))}};
  /* ---- plan C : la plage, ce que la mer a rendu ---- */
  const LC=[836,206,66],MC={y0:292,y1:446,n:12,far:'#8fcfbf',mid:'#2b7780',near:'#14505c',amp:16,lam:[13,120],v:.46,cr:'rgba(200,248,232,.26)',lune:{x:836,w:[30,150],rgb:'226,255,240',a:.6,n:30}};
  const EPB=['#1c1413','#6b4a35','#e2b483'],TO=['#4d5a58','#a5a894','#f0ecd0'];
  /* planche en volume : dessus, tranche, about rompu, clous, ombre */
  const planche=(c,x,y,a,l,e)=>{c.save();c.translate(x,y);c.fillStyle='rgba(2,8,14,.5)';c.beginPath();c.ellipse(-6,e+7,l*.52,e*.75,a,0,TAU);c.fill();c.rotate(a);const T=[[-l/2,-e],[l/2-14,-e],[l/2,-e*.3],[l/2-9,e*.1],[l/2-3,e*.6],[-l/2+5,e*.6],[-l/2,0]],F=pp(T);poly(c,[[-l/2+5,e*.6],[l/2-3,e*.6],[l/2-6,e*1.25],[-l/2+7,e*1.25]],ton(EPB,.08));c.fillStyle=ton(EPB,.5);c.fill(F);c.save();c.clip(F);poly(c,[[-l/2,-e],[l/2,-e],[l/2,-e*.45],[-l/2,-e*.45]],ton(EPB,.72));B(c,null,[-l/2,-e,l,e*2],Math.round(l/5),'rgba(16,8,8,.4)',Math.round(x),0,l*.2,1.6);B(c,null,[-l/2,-e,l,e],Math.round(l/12),'rgba('+LI2+',.26)',Math.round(y),0,l*.16,1.4);c.restore();
      line(c,[[-l/2,-e],[l/2-14,-e],[l/2,-e*.3]],'rgba('+LI2+',.85)',1.5);line(c,[[-l/2+5,e*.6],[l/2-3,e*.6]],'rgba('+LI2+',.28)',1);for(const n of[-l*.34,l*.28]){c.fillStyle='#0c0709';c.beginPath();c.arc(n,-e*.2,3.2,0,TAU);c.fill();c.fillStyle='#d8a888';c.beginPath();c.arc(n-.8,-e*.2-.9,1.5,0,TAU);c.fill()}c.restore()};
  I[2]={cam:t=>{const k=eio(seg(t,0,7));return[lp(450,520,k),300,1.08]},L:{
      ciel:{dep:.35,k:.9,y1:380,f:(c,m)=>Q.cielNuit(c,m,292,LC,{n:110,bancs:[[190,150,460,62,51],[520,226,360,46,53],[960,190,300,50,57]]})},
      phare:{dep:.6,z:1.4,b:[740,130,900,320],f:c=>{phare(c,820,296,.3,Object.assign({s:1},NC),.2,.52);DK.recif(c,820,301,38,12,5,['#12404c','#357880','#a6dcc8'],LIS,1)}},
      sable:{z:1.1,y0:350,f:(c,m)=>{const lum=(x,y)=>cl(.3+.42*cl((x-200)/600)+.34*cl(1-(y-385)/46)-.12*cl((y-440)/100)+.07*Math.sin(x*.016+y*.06));Q.sable(c,`M${-m-10} 600V400L-80 392Q220 368 480 386T1040 372L${W+m+10} 380V600Z`,[-m,360,W+2*m,230],SAB,6,lum,LI2);
        /* laisse de mer : algues, coquilles */
        const r=rn(19);for(let i=0;i<60;i++){const x=-m+r()*(W+2*m),y=424+Math.sin(x*.012)*8+(r()-.5)*9;c.strokeStyle=r()<.7?'rgba(8,38,40,.85)':'rgba(56,120,96,.7)';c.lineWidth=1.6+r()*2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y-5+r()*4,x+12+r()*10,y+r()*3);c.stroke();if(r()<.3){c.fillStyle='rgba(236,244,224,.85)';c.beginPath();c.ellipse(x+4,y+4,2.4,1.5,r()*3,0,TAU);c.fill()}}}},
      debris:{z:1.1,y0:380,f:(c,m)=>{planche(c,214,438,-.13,190,11);planche(c,300,470,.2,150,10);planche(c,786,452,.34,120,9);planche(c,96,508,.06,150,12);
        /* la voile déchirée : plis, revers dans l'ombre, sable dessus */
        c.fillStyle='rgba(2,8,14,.5)';c.beginPath();c.ellipse(526,470,118,17,0,0,TAU);c.fill();const V=P('M448 442Q470 418 508 420Q556 410 604 424L590 440L646 452L598 460L616 482Q580 472 552 474Q504 466 466 484L484 462L424 468Z');c.fillStyle=ton(TO,.5);c.fill(V);c.save();c.clip(V);
        /* plis en éventail depuis le coin tenu par la corde, chaque pan a son ton ; le bas retroussé montre l'envers */
        const HT=[[448,442],[474,427],[508,420],[540,415],[572,416],[604,424]],BA=[[420,470],[462,474],[506,470],[552,476],[584,480],[600,462]],KV=[.8,.52,.97,.62,.92];for(let i=0;i<5;i++){const [a,b]=HT[i],[d,e]=HT[i+1],[f,g]=BA[i+1],[h,k]=BA[i];poly(c,[[a,b],[d,e],[f,g+6],[h,k+6]],ton(TO,KV[i]));poly(c,[[d,e],[f,g+6],[f-15,g+6]],ton(TO,KV[i]-.3));poly(c,[[a,b],[h,k+6],[h+7,k+6]],ton(TO,Math.min(1,KV[i]+.14)))}
        poly(c,[[590,440],[646,452],[598,460],[576,450]],ton(TO,.78));poly(c,[[590,440],[612,452],[598,460],[576,450]],ton(TO,.4));
        poly(c,[[484,462],[520,451],[560,452],[536,466],[466,484]],ton(TO,.2));poly(c,[[560,452],[598,460],[616,482],[552,474],[536,466]],ton(TO,.66));poly(c,[[560,452],[574,466],[552,474],[536,466]],ton(TO,.42));line(c,[[484,462],[520,451],[560,452],[598,460]],'rgba('+LI2+',.7)',1.3);
        B(c,null,[430,412,210,74],14,'rgba(30,50,54,.16)',4,1.2,26,1.8);c.restore();c.strokeStyle='rgba('+LI2+',.85)';c.lineWidth=1.5;c.stroke(P('M448 442Q470 418 508 420Q556 410 604 424'));c.strokeStyle='rgba(20,30,34,.7)';c.lineWidth=1.2;c.setLineDash([5,4]);c.stroke(P('M456 446Q482 426 512 427Q554 418 596 429'));c.setLineDash([]);
        c.strokeStyle='#0c1a22';c.lineWidth=3.4;c.stroke(P('M604 424Q640 410 664 430Q690 450 724 436'));c.strokeStyle='#b7ab82';c.lineWidth=1.7;c.stroke(P('M604 423.4Q640 409.4 664 429.4Q690 449.4 724 435.4'));
        /* la rame brisée */
        c.fillStyle='rgba(2,8,14,.45)';c.beginPath();c.ellipse(690,506,92,7,-.18,0,TAU);c.fill();line(c,[[652,501],[770,478]],ton(EPB,.15),9);line(c,[[652,499.4],[770,476.4]],ton(EPB,.55),6);line(c,[[652,497.4],[770,474.6]],'rgba('+LI2+',.7)',1.4);const Pa=P('M662 491Q626 488 602 503Q628 521 666 508Z');c.fillStyle=ton(EPB,.48);c.fill(Pa);c.save();c.clip(Pa);poly(c,[[600,486],[664,486],[664,498],[600,503]],ton(EPB,.8));B(c,null,[600,486,66,34],10,'rgba(16,8,8,.35)',3,-.15,30,2);c.restore();c.strokeStyle='rgba('+LI2+',.7)';c.lineWidth=1.2;c.stroke(P('M662 491Q626 488 602 503'));for(const d of['M770 477l11 -8','M770 479l13 -2','M769 480l9 5'])c.stroke(P(d));
        /* un filet et son flotteur */
        c.strokeStyle='rgba(10,26,32,.9)';c.lineWidth=1.3;for(let i=0;i<9;i++){c.beginPath();c.moveTo(868+i*9,440+Math.sin(i)*3);c.quadraticCurveTo(858+i*10,456,872+i*8,472+i%3*3);c.stroke();c.beginPath();c.moveTo(866,444+i*3.4);c.quadraticCurveTo(906,438+i*4,948,446+i*3.2);c.stroke()}for(const [x,y] of[[872,446],[916,468],[944,450]]){c.fillStyle='#5a2f22';c.beginPath();c.arc(x,y,5.4,0,TAU);c.fill();c.fillStyle='#d98d62';c.beginPath();c.arc(x+1.6,y-1.8,2.4,0,TAU);c.fill()}}},
      avant:{dep:1.25,z:1.2,y0:380,f:(c,m)=>{const R=['#050f1a','#12313f','#5c9a94'];DK.recif(c,34,560,126,118,3,R,LIS,1);DK.recif(c,944,570,138,104,7,R,LIS,-1);if(m>120){DK.recif(c,-120,566,110,150,33,R,LIS,1);DK.recif(c,1080,566,110,140,35,R,LIS,-1)}}}},
    f(c,t,G){const tm=G.tm,flux=Math.sin(tm*TAU/3.4)*16,d=flux*.35;G.L('ciel');G.dep(.35,()=>Q.cielVivant(G,LC,[[96,360,4.4,.9,0],[168,460,2.6,.85,1]]));G.dep(.6,()=>{Q.mer(G,MC);Q.brume(G,[[294,500,44,5,.8],[312,420,36,-4,.4]])});G.L('phare');
      G.L('sable');
      G.dep(1,()=>{const m=G.m,R=(dy,k)=>{const y=x=>390-11*Math.sin((x+80)/1120*TAU*.98+.2)*.9+dy+Math.sin(x*.031+tm*.5)*k+Math.sin(x*.012-tm*.3)*k*1.3;return y},film=R(flux*.75+8,3);
        /* la nappe monte et se retire : sable mouillé, eau mince, dentelle d'écume */
        const wet=R(26,3.4);c.fillStyle='rgba(6,36,48,.36)';c.beginPath();c.moveTo(-m,372);for(let x=-m;x<=W+m;x+=16)c.lineTo(x,wet(x));c.lineTo(W+m,372);c.fill();
        c.fillStyle='rgba(62,150,154,.62)';c.beginPath();c.moveTo(-m,366);for(let x=-m;x<=W+m;x+=12)c.lineTo(x,film(x));c.lineTo(W+m,366);c.fill();
        c.fillStyle='rgba(236,255,248,.92)';c.beginPath();for(let x=-m;x<=W+m;x+=8){const y=film(x);x===-m?c.moveTo(x,y):c.lineTo(x,y)}for(let x=W+m;x>=-m;x-=8)c.lineTo(x,film(x)-2.4-2.4*Math.abs(Math.sin(x*.06+tm*.8)));c.fill();
        const f2=R(flux*.5-6,3);c.fillStyle='#e6fff6';for(let i=0;i*34<W+2*m;i++){const x=-m+i*34+Math.sin(i*2.3)*13,k=.5+.5*Math.sin(tm*1.2+i*1.9),y=f2(x)+Math.sin(i*3.1)*4;c.globalAlpha=.2+.45*k;c.beginPath();c.moveTo(x-13*k-4,y);c.quadraticCurveTo(x,y-2.6,x+13*k+4,y);c.quadraticCurveTo(x,y+1.2,x-13*k-4,y);c.fill()}c.globalAlpha=1;
        c.fillStyle='rgba(230,255,246,.6)';for(let i=0;i<14;i++){const x=836+(((i*.377)%1)-.5)*260,k=.5+.5*Math.sin(tm*2+i*1.7);c.globalAlpha=k;c.beginPath();c.ellipse(x,film(x)-8-(i%4)*4,7+5*k,1.1,0,0,TAU);c.fill()}c.globalAlpha=1;Q.mouettes(G,3,600,240,190,24,5.4,'#12384a')});
      G.L('debris',1,d);G.L('avant');G.dep(1.25,()=>Q.brume(G,[[536,700,90,-6,.5]],'150,210,200'))}};
  /* ---- plan D : le beffroi vide, la lueur turquoise ---- */
  const LD=[858,232,214],S4=2.35,HYD=1030-282*S4;
  const beff=c=>phare(c,480,1030,S4,Object.assign({s:1},NC),0,.001);
  I[3]={prep:()=>Q.chauffeSN(),cam:t=>{const k=eio(seg(t,0,6.5));return[480,lp(286,262,k),lp(1,1.14,k)]},L:{
      ciel:{dep:.4,k:.8,f:(c,m)=>{rect(c,-m,-80,W+2*m,H+140,lg(c,0,-60,0,H,[[0,'#071328'],[.4,'#0d3048'],[.8,'#1c6070'],[1,'#3f8f8e']]));B(c,null,[-m-60,-60,W+2*m+60,260],50,'rgba(90,130,200,.07)',41,-.06,260,18);B(c,null,[-m-60,180,W+2*m+60,320],70,'rgba(120,214,206,.08)',43,-.05,260,18);Q.etoiles(c,m,170,360,22,LD);DK.lune(c,LD[0],LD[1],LD[2],['#d2eedd','#9fd2c4','#5fa6a0'],{lueur:.3,rgb:'150,226,206'});
        for(const [x,y,w,h,s] of[[170,330,520,96,61],[880,420,560,110,63],[380,470,600,100,67]])DK.DA.banc(c,x,y,w,h,s,'#1f5a68','#86c9ba','rgba(12,50,68,.6)',LD)}},
      tour:{b:[250,20,710,600],f:beff},
      eclaire:{b:[250,20,710,600],f:(c,m,g)=>{const o=g('tour');c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='color-dodge';const q=c.createRadialGradient(480,HYD,6,480,HYD,250);q.addColorStop(0,'rgba(74,176,166,.95)');q.addColorStop(.4,'rgba(34,112,112,.8)');q.addColorStop(1,'rgba(0,0,0,0)');rect(c,240,0,480,1030-262*S4,q);c.globalCompositeOperation='destination-in';c.drawImage(o.e,o.x,o.y,o.w,o.h);}}},
    f(c,t,G){const lu=Math.sin(Math.PI*seg(t,2.6,2.4)),tm=G.tm,v=G.tm?.94+.06*Math.sin(tm*17)*Math.sin(tm*7.3):1;G.L('ciel');G.dep(.4,()=>{Q.cielVivant(G,LD,[[150,420,5,.9,0],[300,560,3.2,.9,1]]);Q.brumes(G,[[430,700,8,.32]])});
      G.dep(1,()=>Q.ombreSN(G,3,t,480,330,330));
      if(lu>0)G.dep(1,()=>{c.globalAlpha=lu*.62*v;c.drawImage(puff('84,226,216'),480-330,HYD-150,660,300);c.globalAlpha=1});
      G.L('tour');if(lu>0)G.L('eclaire',lu*v);
      G.dep(1,()=>{if(lu>0){/* la lueur elle-même : une flamme froide, sans cloche ni lampe */const s=Math.sin(tm*5)*2;c.globalAlpha=lu;c.drawImage(puff('170,250,240'),480-92,HYD-46,184,92);c.drawImage(puff('240,255,252'),480-30+s*.4,HYD-15,60,30);
          c.fillStyle='#c8fff6';for(let i=0;i<9;i++){const u=(tm*.35+i*.37)%1;c.globalAlpha=lu*Math.sin(Math.PI*u)*.9;c.fillRect(480+Math.sin(i*2.4+tm)*34*(1-u*.4),HYD+34-u*84,2,2)}c.globalAlpha=1}
        Q.mouettes(G,4,480,150,250,60,8,'#0c2a38');Q.brume(G,[[480,700,110,10,.5],[524,820,130,-7,.7]],'140,208,200')});G.dep(1.3,()=>Q.brume(G,[[540,900,120,16,.5]],'150,214,204'))}};
  /* ---- plan E : le Veilleur de dos, face au Phare ---- */
  const LE=[800,236,112],ME={y0:404,y1:530,n:9,far:'#8fd0c0',mid:'#2c7a82',near:'#114452',amp:12,lam:[13,76],v:.42,cr:'rgba(196,246,230,.22)',lune:{x:800,w:[44,150],rgb:'226,255,240',a:.6,n:24}};
  const solE='M-80 600V500Q200 470 420 466L560 452H850Q900 470 1040 458V600Z';
  const chemin=ch=>(c,m)=>{const W0=[318,505],lum=(x,y)=>cl(.24+.42*cl((x-300)/420)+.2*cl(1-(y-452)/60)-.14*cl((y-500)/50)),F=`M${-m-10} 600V512L-80 500Q200 470 420 466L560 452H850Q900 470 1040 458L${W+m+10} 462V600Z`;
    if(!ch){Q.sable(c,F,[-m,440,W+2*m,160],SAB,11,lum,LI2);
      /* dalles usées qui mènent à la porte */
      const r=rn(5);for(let i=0;i<10;i++){const u=i/9,x=lp(420,792,Math.pow(u,.72))+(i%2?5:-5)*(1-u),y=lp(526,456,Math.pow(u,.62)),w=lp(27,9,u),h=lp(6.4,2,u);c.fillStyle='rgba(2,8,14,.5)';c.beginPath();c.ellipse(x-2,y+h*.7,w*1.06,h,-.05,0,TAU);c.fill();const D=[[x-w,y],[x-w*.6,y-h],[x+w*.55,y-h*1.1],[x+w,y-h*.1],[x+w*.6,y+h*.8],[x-w*.7,y+h*.75]];poly(c,D,ton(['#0f2a36','#3a6870','#b2dccd'],.45+u*.35+r()*.12));line(c,[D[1],D[2],D[3]],'rgba('+LI2+',.7)',1.2)}
      /* ombre du Veilleur : la lune est devant lui, elle tombe vers nous */
      c.save();c.clip(P(F));poly(c,[[290,506],[344,505],[330,600],[236,600]],'rgba(2,8,16,.42)');c.restore();herbes(c,120,494,12,20,4,'#0a1e2a',.6);herbes(c,930,464,9,18,6,'#0a1e2a',.7);herbes(c,-m+40,512,12,26,8,'#0a1e2a',.5);if(m>120)herbes(c,1060,470,10,24,9,'#0a1e2a',.6)}
    else{/* la lanterne sur le sable : touches chaudes, trois rayons d'opacité */c.save();c.clip(P(F));const r=rn(21);for(let i=0;i<230;i++){const a=r()*TAU,q=Math.sqrt(r()),x=366+Math.cos(a)*q*190,y=503+Math.sin(a)*q*44,k=1-q;c.strokeStyle='rgba(255,'+(176+k*50|0)+','+(92+k*60|0)+','+(.08+.4*k)+')';c.lineWidth=2+r()*3;const l=8+r()*22;c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-2.4,x+l,y);c.stroke()}c.restore()}};
  I[4]={cam:t=>{const k=eio(seg(t,0,5));return[480,lp(285,270,k),lp(1.08,1,k)]},L:{
      ciel:{dep:.4,z:1.08,k:.9,y1:490,f:(c,m)=>Q.cielNuit(c,m,404,LE,{n:150,bancs:[[110,312,360,56,71],[470,352,340,42,73],[960,300,260,50,77]]})},
      phare:{z:1.08,b:[640,150,980,480],f:c=>{DK.recif(c,800,462,150,30,17,['#0c2936','#28596a','#9ad2c4'],LIS,-1);phare(c,796,452,.64,Object.assign({s:-1,epave:1},NC),0,.16)}},
      sol:{z:1.08,y0:430,f:chemin(0)},lan:{z:1.08,b:[150,440,590,560],f:chemin(1)}},
    f(c,t,G){G.L('ciel');G.dep(.4,()=>Q.cielVivant(G,LE,[[300,360,3,.8,1],[352,300,-2.2,.7,0]]));G.dep(.7,()=>{Q.mer(G,ME);Q.brume(G,[[406,480,44,5,.7],[424,420,40,-4,.36]])});G.dep(1,()=>Q.ombreSN(G,4,t,796,215,150));G.L('phare');G.L('sol');
      const f=still_()?1:.88+.12*Math.sin(G.tm*5.1)*Math.sin(G.tm*3.3+1);G.L('lan',f);
      G.dep(1,()=>{c.fillStyle='rgba(2,6,10,.55)';c.beginPath();c.ellipse(318,505,50,7,0,0,TAU);c.fill();LB.drawWatcher(c,314,504,'idle',t,{dos:true,scale:1.16,glow:.8});Q.mouettes(G,4,700,330,170,30,4.6,'#12384a');Q.brumes(G,[[456,460,6,.22]])});G.dep(1.2,()=>Q.brume(G,[[536,700,70,-7,.4]],'150,210,200'))}};
  function still_(){return DK.still()}
})();
