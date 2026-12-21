/* ================= Outro : l'aube, puis la forêt =================
   Le soleil se lève à gauche, derrière le Veilleur : il réchauffe les nuages, la pierre du Phare et l'épave de l'Ancien. La vallée du plan 3 est en contre-jour : seules les baies des Flèches disent si elles vivent.
   La forêt n'a qu'une lumière, celle de la Flèche, et elle faiblit. */
(()=>{const {TAU,cl,lp,rn,lg,rect,B,P,pp,poly,line,mix,ton,puff}=PL,Q=PL.CINE,{seg,eio}=Q,O=Q.PLANS.outro,DA=PL.DA;
  const OR='255,232,196',AUB=[[0,'#1c2547'],[.3,'#4b4470'],[.56,'#96607a'],[.78,'#e08f72'],[.92,'#ffc48a'],[1,'#ffe2ae']],SOLA=['#1d1730','#6a4c62','#eab08c'],ROA=['#1c1730','#5b4660','#e6a786'],BRA='255,206,170';
  /* ciel d'aube : touches, bancs allumés par en dessous, soleil bas ; S = [x, y, r] ou null */
  function cielAube(c,m,hz,S,bancs,o){o=o||{};rect(c,-m,-80,W+2*m,hz+90,lg(c,0,-40,0,hz,AUB));B(c,null,[-m-60,-60,W+2*m+60,180],36,'rgba(120,120,210,.09)',41,-.05,260,16);B(c,null,[-m-60,110,W+2*m+60,120],34,'rgba(255,170,150,.1)',43,-.04,250,13);B(c,null,[-m-60,hz-130,W+2*m+60,110],34,'rgba(255,240,200,.14)',47,-.03,230,8);
    const r=rn(5);for(let i=0;i<46;i++){c.fillStyle='rgba(255,240,230,'+(.1+r()*.4)+')';const s=r()<.9?1:1.8;c.fillRect(-m+r()*(W+2*m),-40+r()*r()*180,s,s)}
    if(S){const g=c.createRadialGradient(S[0],S[1],S[2]*.6,S[0],S[1],S[2]*7);g.addColorStop(0,'rgba(255,226,170,.62)');g.addColorStop(.4,'rgba(255,186,128,.24)');g.addColorStop(1,'rgba(255,170,120,0)');rect(c,-m,-80,W+2*m,hz+80,g)}
    for(const [x,y,w,h,s] of bancs)DA.banc(c,x,y,w,h,s,'#7a5476','#ffc79a','rgba(70,52,100,.55)',[S?S[0]:200,hz+240]);
    rect(c,-m,hz-70,W+2*m,72,lg(c,0,hz-70,0,hz,[[0,'rgba(255,226,180,0)'],[1,'rgba(255,230,186,.5)']]));rect(c,-m,hz+2,W+2*m,90,'#e8b795')}
  const AU_N={id:'au',etoile:'#fff2e0',cols:['#85587a','#ffcda2','rgba(74,54,104,.4)'],cols2:['#a56a7c','#ffdcb0','rgba(96,66,110,.4)'],n:0};
  /* ---- plan 1 : au matin, le Phare muet ---- */
  const S1=[150,366,40],M1={y0:392,y1:470,n:8,far:'#f0bd98',mid:'#96708a',near:'#3d3555',amp:10,lam:[13,72],v:.4,cr:'rgba(255,226,190,.3)',lune:{x:150,w:[50,150],rgb:'255,240,206',a:.7,n:30}};
  O[0]={cam:t=>{const k=eio(seg(t,0,6.6));return[lp(520,480,k),lp(300,262,k),lp(1.2,1,k)]},L:{
      ciel:{dep:.35,z:1.2,k:.85,y1:480,f:(c,m)=>{cielAube(c,m,392,[S1[0],S1[1],40],[[330,214,460,56,11],[760,270,420,52,23],[90,150,330,44,31]]);PL.crete(c,-m,W+m,380,15,8,['#d79a8c','#a8728a','rgba(110,80,120,.7)','rgba(255,232,196,.7)'],-1,396);PL.crete(c,-m,W+m,387,11,29,['#c28a88','#8e627f','rgba(92,68,110,.7)','rgba(255,232,196,.6)'],-1,396)}},
      phare:{z:1.2,b:[260,-20,620,470],f:c=>{PL.recif(c,430,414,150,34,17,ROA,OR,-1);c.save();c.translate(430,404);c.scale(.94,.94);PL.phare(c,Object.assign({s:-1},PL.AUBE_P));c.restore();PL.air(c,260,0,360,470,'255,180,150',0,.12)}},
      sol:{z:1.2,y0:410,f:(c,m)=>{const lum=(x,y)=>cl(.24+.62*Math.pow(cl(1-Math.abs(x-120)/760),1.2)*(1-.5*cl((y-440)/110))+.12*cl(1-(y-430)/20));
        Q.sable(c,`M${-m-10} 600V${GY+4}Q200 ${GY-6} 480 ${GY}T${W+m+10} ${GY-2}V600Z`,[-m,GY-10,W+2*m,190],SOLA,3,lum,OR);
        /* flaques de l'aube, dalles de récif posées à plat */
        const r=rn(9);for(let i=0;i<16;i++){const x=-m+r()*(W+2*m),y=446+r()*70,w=(26+r()*52)*(.6+(y-430)/110),h=w*.075,k=cl(1.1-Math.abs(x-150)/800);for(let j=0;j<3;j++){const X=x+(j-1)*w*.7,Y=y+(j%2?h*.9:0),l=w*(.7+r()*.5);c.fillStyle='rgba('+(j===1?'255,212,162':'206,140,136')+','+(.2+.4*k)+')';c.beginPath();c.moveTo(X-l,Y);c.quadraticCurveTo(X-l*.2,Y-h*1.5,X+l,Y-h*.1);c.quadraticCurveTo(X+l*.1,Y+h*1.4,X-l,Y);c.fill();c.strokeStyle='rgba(255,240,212,'+(.3+.4*k)+')';c.lineWidth=1;c.beginPath();c.moveTo(X-l*.8,Y-h*.3);c.quadraticCurveTo(X-l*.2,Y-h*1.4,X+l*.7,Y-h*.3);c.stroke()}}
        /* l'étoffe bleue, resté au sol à l'arrière */
        c.save();c.translate(-82,-3);c.fillStyle='rgba(16,10,28,.5)';c.beginPath();c.ellipse(478,GY+2,52,5,0,0,TAU);c.fill();const E=P(`M430 ${GY}Q446 ${GY-17} 470 ${GY-10}Q486 ${GY-22} 502 ${GY-8}L522 ${GY-12}L514 ${GY+1}Z`);c.fillStyle='#2f3b7c';c.fill(E);c.save();c.clip(E);poly(c,[[430,GY],[446,GY-17],[470,GY-10],[462,GY]],'#6574c4');poly(c,[[486,GY-20],[502,GY-8],[496,GY],[478,GY]],'#1b2250');B(c,null,[430,GY-20,92,22],12,'rgba(255,214,190,.24)',4,.3,20,2);c.restore();c.strokeStyle='rgba(255,220,180,.9)';c.lineWidth=1.4;c.stroke(P(`M430 ${GY}Q446 ${GY-17} 470 ${GY-10}Q486 ${GY-22} 502 ${GY-8}`));c.restore()}},
      ancien:{z:1.2,b:[TX_()-330,90,W+60,H],f:(c,m)=>{/* l'Ancien à terre : pièces du jeu, remises dans la lumière de l'aube */
        /* le bâton de Veilleur sans lanterne, et sa clochette, au pied de la tour (même place) */
        c.strokeStyle='#1c1220';c.lineWidth=5;c.beginPath();c.moveTo(902,GY+4);c.lineTo(878,GY-86);c.stroke();c.strokeStyle='#8a5c3c';c.lineWidth=2.8;c.stroke();c.strokeStyle='rgba('+OR+',.8)';c.lineWidth=1.1;c.beginPath();c.moveTo(900.6,GY+3);c.lineTo(876.6,GY-85);c.stroke();c.strokeStyle='#8a5c3c';c.lineWidth=2.6;c.beginPath();c.arc(877,GY-92,6,0,TAU);c.stroke();c.stroke(P(`M878.5 ${GY-84}Q866 ${GY-92} 863 ${GY-81}V${GY-77}`));
        c.save();c.translate(863,GY-77);c.rotate(.1);c.fillStyle=lg(c,-7,0,7,0,[[0,'#ffe6a8'],[.45,'#c89a54'],[1,'#5e4428']]);c.fill(P('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));c.fillStyle='#3a2620';c.beginPath();c.arc(0,14,1.6,0,TAU);c.fill();c.restore();
        const e=document.createElement('canvas');e.width=1600;e.height=900;const q=e.getContext('2d');q.setTransform(1600/W,0,0,1600/W,0,0);Q.X().decombres(q,0);q.globalCompositeOperation='source-atop';rect(q,0,0,W,H,lg(q,400,0,960,0,[[0,'rgba(255,170,110,.3)'],[.5,'rgba(190,110,110,.14)'],[1,'rgba(60,40,90,.3)']]));rect(q,0,0,W,H,lg(q,0,GY-130,0,GY+20,[[0,'rgba(40,24,60,0)'],[1,'rgba(40,24,60,.42)']]));
        /* longue ombre vers la droite */
        c.save();c.fillStyle='rgba(20,12,34,.44)';c.beginPath();c.moveTo(430,GY+4);c.lineTo(960,GY-1);c.lineTo(W+60,GY+40);c.lineTo(560,GY+34);c.closePath();c.fill();c.restore();c.drawImage(e,0,0,W,H);
        /* bord pris par le soleil, à gauche */
        const b=document.createElement('canvas');b.width=1600;b.height=900;const v=b.getContext('2d');v.drawImage(e,0,0);v.globalCompositeOperation='destination-out';v.drawImage(e,3.4,2.2);v.globalCompositeOperation='source-in';v.fillStyle='#ffd2a0';v.fillRect(0,0,1600,900);c.globalAlpha=.9;c.drawImage(b,0,0,W,H);c.globalAlpha=1;b.width=b.height=e.width=e.height=0}},
      avant:{dep:1.3,z:1.28,y0:400,f:(c,m)=>{const R=['#140f24','#43324e','#d0947c'];PL.recif(c,30,566,130,110,3,R,OR,-1);PL.recif(c,900,574,150,96,7,R,OR,-1);if(m>120){PL.recif(c,-140,570,120,140,33,R,OR,-1);PL.recif(c,1100,570,120,140,35,R,OR,-1)}}}},
    f(c,t,G){const j=seg(t,0,5),tm=G.tm;G.L('ciel');G.dep(.35,()=>{/* le soleil monte derrière l'horizon */const y=lp(398,360,j);c.save();c.beginPath();c.rect(-G.m,-80,W+2*G.m,472);c.clip();c.globalAlpha=.5+.4*j;c.drawImage(puff('255,216,150'),S1[0]-230,y-105,460,210);c.globalAlpha=1;c.fillStyle='#ffe9b4';c.beginPath();c.arc(S1[0],y,40,0,TAU);c.fill();c.fillStyle='#fffbe6';c.beginPath();c.arc(S1[0]-3,y-4,33,0,TAU);c.fill();c.restore();Q.cielVivant(G,null,[[130,360,3.4,.9,0],[250,460,2.4,.85,1]],AU_N)});
      G.dep(.7,()=>{Q.mer(G,M1);Q.brume(G,[[394,500,46,5,.8]],BRA)});G.L('phare');G.dep(1,()=>{Q.ecume(G,430,414,140,11,4,'255,240,216');Q.mouettes(G,5,440,110,150,40,6,'#3a2a48')});G.L('sol');G.L('ancien');
      G.dep(1,()=>{c.fillStyle='rgba(20,12,34,.42)';c.beginPath();c.moveTo(150,GY-1);c.lineTo(196,GY-1);c.lineTo(330,GY+16);c.lineTo(250,GY+18);c.closePath();c.fill();LB.watcherShadow(c,166,GY);LB.drawWatcher(c,166,GY,'idle',t,{id:82,scale:1.06,glow:.35});
        /* poussière d'or */c.fillStyle='#fff0cc';const r=rn(8);for(let i=0;i<20;i++){const x=(r()*1000+tm*(5+r()*8))%1040-40,y=250+r()*190+Math.sin(tm*.6+i)*8;c.globalAlpha=.2+.5*Math.abs(Math.sin(tm*.7+i));c.fillRect(x,y,1.7,1.7)}c.globalAlpha=1});
      G.L('avant');G.dep(1.2,()=>Q.brume(G,[[470,560,50,7,.24],[536,760,80,-6,.4]],BRA))}};
  function TX_(){return 700}
  /* ---- plan 2 : la cloche gravée ---- */
  const HC='M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q28 -80 38 -52C46 -28 46 -6 60 5L48 4L42 19L32 3L20 6L12 -4L0 4L-10 -5L-18 8L-26 1L-34 22L-44 4Z',FEL='M20 -74L26 -58L18 -48L31 -36L24 -20L34 -6L29 4';
  function cloche(c){/* repère de clocheMuette : bord en y 5, couronne en -80 */
    const R=['#241019','#7c4430','#f0a66e'];
    /* anse */c.lineCap='butt';for(const [w,col] of[[14,'#1a0c14'],[10,ton(R,.34)],[5,ton(R,.6)]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,-78,13,Math.PI,TAU);c.stroke()}c.strokeStyle='rgba(255,224,180,.9)';c.lineWidth=1.3;c.beginPath();c.arc(0,-78,17.5,Math.PI*1.03,Math.PI*1.55);c.stroke();
    /* dedans, battant */c.fillStyle='#120811';c.fill(P('M-54 2Q0 -24 54 2Q0 26 -54 2Z'));c.strokeStyle='rgba(224,140,96,.4)';c.lineWidth=1.2;c.stroke(P('M40 8Q20 17 -4 17'));
    const F=P(HC);c.fillStyle=ton(R,.4);c.fill(F);c.save();c.clip(F);
    /* robe : pans verticaux qui suivent le galbe, clairs à gauche (l'aube), un reflet froid à droite */
    const n=26,w=y=>{const u=cl((y+80)/85);return 22+18*Math.pow(u,.45)+20*Math.pow(u,4)};const r=rn(4);for(let i=0;i<n;i++){const a=-1+2*i/n,b=-1+2*(i+1)/n,m=(a+b)/2;let k=.12+.8*Math.pow(cl(1-Math.abs(m+.5)/.78),1.3)+(r()-.5)*.07;if(m>.82)k=.36;const p=[];for(let y=-84;y<=26;y+=6)p.push([w(y)*Math.sin(a*1.5),y]);for(let y=26;y>=-84;y-=6)p.push([w(y)*Math.sin(b*1.5)+.4,y]);poly(c,p,ton(R,cl(k)))}
    B(c,null,[-60,-80,60,100],46,'rgba(255,206,150,.16)',3,1.45,22,2.6);B(c,null,[0,-80,60,100],44,'rgba(20,8,20,.3)',5,1.6,24,3);B(c,null,[-60,-20,120,40],34,'rgba(36,12,20,.3)',7,1.5,12,2);
    /* vert-de-gris et rouille qui coulent */
    for(const [x,y,l,q] of[[-24,-66,44,0],[2,-58,38,1],[25,-50,36,0],[-38,-12,20,1],[14,-14,22,1]]){c.strokeStyle=q?'rgba(98,190,166,.55)':'rgba(190,84,44,.5)';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+1.6,y+l*.5,x-1,y+l);c.stroke();c.lineWidth=1.2;c.strokeStyle=q?'rgba(176,240,214,.45)':'rgba(255,170,110,.4)';c.beginPath();c.moveTo(x-1,y+2);c.lineTo(x-.6,y+l*.7);c.stroke()}
    /* moulures : gorge sombre, tore clair */
    for(const [d,g] of[['M-46 -13Q0 -34 46 -13',1],['M-38 -52Q0 -68 38 -52',.8],['M-55 1Q0 -20 55 1',1]]){c.lineCap='butt';c.strokeStyle='rgba(20,8,14,.85)';c.lineWidth=4.4*g;c.stroke(P(d));c.save();c.translate(0,-2.4);c.strokeStyle=ton(R,.42);c.lineWidth=2.6*g;c.stroke(P(d));c.translate(0,-.8);c.strokeStyle=lg(c,-46,0,46,0,[[0,'rgba(255,226,180,.4)'],[.25,'rgba(255,232,190,1)'],[.6,'rgba(230,140,90,.5)'],[1,'rgba(120,70,80,.4)']]);c.lineWidth=1.1;c.stroke(P(d));c.restore()}
    /* berniques */
    const b=rn(23);for(let i=0;i<8;i++){const x=30+b()*20,y=-12+b()*16,s=1.8+b()*2.2;poly(c,[[x-s,y+s],[x-s*.4,y-s],[x+s*.4,y-s],[x+s,y+s]],'#8f8276');poly(c,[[x-s,y+s],[x-s*.4,y-s],[x,y-s],[x-s*.1,y+s]],'#ecdcc0');c.fillStyle='#2a1a20';c.fillRect(x-s*.3,y-s,s*.6,.9)}
    c.restore();
    /* lèvre brisée : tranche claire, puis le liseré de l'aube */
    c.strokeStyle='rgba(20,8,14,.9)';c.lineWidth=1.6;c.lineJoin='round';c.stroke(F);c.strokeStyle='rgba(255,226,180,.95)';c.lineWidth=1.5;c.stroke(P('M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80'));c.strokeStyle='rgba(255,196,146,.6)';c.lineWidth=1;c.stroke(P('M-60 5L-44 4L-34 22L-26 1L-18 8L-10 -5L0 4L12 -4L20 6L32 3L42 19'));
    /* la fêlure : creux noir, arête prise par le jour */
    c.strokeStyle='#0c040a';c.lineWidth=2.8;c.lineJoin='miter';c.stroke(P(FEL));c.lineWidth=1.5;c.stroke(P('M31 -36L40 -30M24 -20L14 -15M18 -48L10 -52'));c.save();c.translate(1.5,.2);c.strokeStyle='rgba(255,214,160,.8)';c.lineWidth=.7;c.stroke(P(FEL));c.restore();
    c.strokeStyle='#150a10';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-6,2);c.lineTo(-4,18);c.stroke();c.strokeStyle='#8a5640';c.lineWidth=2;c.beginPath();c.moveTo(-7.4,4);c.lineTo(-5.6,17);c.stroke();c.fillStyle='#1c0f16';c.beginPath();c.arc(-3,24,8.6,0,TAU);c.fill();c.fillStyle='#7c4834';c.beginPath();c.arc(-4.4,22.8,6.6,0,TAU);c.fill();c.fillStyle='#e8a874';c.beginPath();c.arc(-6.8,20.4,2.6,0,TAU);c.fill()}
  O[1]={cam:t=>[480,270,1+.03*seg(t,0,6)],L:{
      ciel:{dep:.5,z:1.05,k:.85,y1:470,f:(c,m)=>{cielAube(c,m,346,[90,336,46],[[250,250,520,66,51],[820,300,420,54,53],[620,150,380,48,57]]);PL.crete(c,-m,W+m,334,18,13,['#d79a8c','#a06c86','rgba(104,76,118,.7)','rgba(255,232,196,.7)'],-1,440)}},
      sol:{z:1.05,y0:330,f:(c,m)=>{const lum=(x,y)=>cl(.2+.6*Math.pow(cl(1-Math.abs(x-60)/820),1.2)*(1-.45*cl((y-400)/150))+.14*cl(1-(y-350)/18));Q.sable(c,`M${-m-10} 600V358Q240 342 480 352T${W+m+10} 346V600Z`,[-m,336,W+2*m,264],SOLA,7,lum,OR);
        /* débris de la bête autour de la cloche : maillons, rivets, bouts de fer */
        const r=rn(14);for(let i=0;i<15;i++){const x=120+r()*760,y=418+r()*84,s=(2+r()*5)*(.6+(y-400)/120);c.fillStyle='rgba(16,10,26,.55)';c.beginPath();c.ellipse(x+s,y+s*.7,s*2,s*.6,0,0,TAU);c.fill();poly(c,[[x-s,y+s*.6],[x-s*.5,y-s*.7],[x+s*.6,y-s*.5],[x+s*1.1,y+s*.6]],'#5a3230');poly(c,[[x-s,y+s*.6],[x-s*.5,y-s*.7],[x,y-s*.6],[x-s*.1,y+s*.6]],'#e39c6c')}
        for(let i=0;i<9;i++){const x=690+i*17,y=446+Math.sin(i*.8)*7;for(const [w,col] of[[6,'#1a0f18'],[3,'#a05c40']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,i%2?10:9,i%2?2:5,.1,0,TAU);c.stroke()}}}},
      cloche:{b:[-90,-108,90,46],k:2.9,z:1.35,f:c=>{c.rotate(-.13);cloche(c)}},
      avant:{dep:1.4,z:1.1,y0:400,f:(c,m)=>{const R=['#140f24','#43324e','#d0947c'];PL.recif(c,100,570,190,126,3,R,OR,-1);PL.recif(c,884,574,176,106,7,R,OR,-1);if(m>120){PL.recif(c,-130,572,140,150,33,R,OR,-1);PL.recif(c,1100,572,140,150,35,R,OR,-1)}}}},
    f(c,t,G){const k=eio(seg(t,.5,4.6)),rev=eio(seg(t,2,2.2)),z=lp(5,2.9,k),cx=480,cy=lp(318,312,k),tm=G.tm;G.L('ciel');G.dep(.5,()=>{Q.cielVivant(G,null,[[190,420,3.2,.9,0],[320,520,2.2,.85,1]],AU_N);Q.brume(G,[[342,560,50,4,.8]],BRA)});G.L('sol');
      /* ombre portée vers la droite et vers nous */
      c.fillStyle='rgba(18,10,28,.55)';c.beginPath();c.moveTo(cx-40*z,cy+28*z);c.quadraticCurveTo(cx+10*z,cy+23*z,cx+74*z,cy+25*z);c.quadraticCurveTo(cx+146*z,cy+31*z,cx+128*z,cy+39*z);c.quadraticCurveTo(cx+30*z,cy+44*z,cx-40*z,cy+28*z);c.fill();
      const o=cal(1,'cloche');c.save();c.translate(cx,cy);c.scale(z,z);c.drawImage(o.e,o.x,o.y,o.w,o.h);
      /* le mot : gravé en creux, puis révélé par la lumière qui passe */
      c.rotate(-.13);const mot=_('CROWN','COURONNE'),X0=-46,X1=46;c.font='800 13px '+LB.FONT.display;c.textAlign='center';c.fillStyle='rgba(26,8,12,.95)';c.fillText(mot,0,-27);c.fillStyle='rgba(255,196,140,.4)';c.fillText(mot,.5,-26.2);c.fillStyle='#22090e';c.fillText(mot,0,-27);
      if(rev>0){c.globalAlpha=rev;c.fillStyle='#fff3d6';c.fillText(mot,-.4,-27.5);c.globalAlpha=1}
      /* le trait de lumière glisse sur la robe */
      const u=seg(t,1.6,3);if(u>0&&u<1){const x=lp(-58,58,u);c.save();c.clip(P(HC));c.globalAlpha=.5*Math.sin(Math.PI*u);poly(c,[[x-9,-84],[x+5,-84],[x+11,24],[x-15,24]],'#ffe6b4');c.globalAlpha*=.8;poly(c,[[x+9,-84],[x+12,-84],[x+19,24],[x+15,24]],'#ffe6b4');c.restore()}
      c.restore();c.globalAlpha=1;
      c.fillStyle='#fff0cc';const r=rn(8);for(let i=0;i<26;i++){const x=(r()*1000+tm*(5+r()*8))%1040-40,y=120+r()*330+Math.sin(tm*.6+i)*9;c.globalAlpha=.2+.55*Math.abs(Math.sin(tm*.7+i));c.fillRect(x,y,2,2)}c.globalAlpha=1;
      G.L('avant');G.dep(1.2,()=>Q.brume(G,[[536,760,80,-6,.4]],BRA))}};
  const cal=(i,id)=>Q.cuit('outro',i,id);
  /* ---- Flèche en volume : la forme commune (LB.da.fleche), sombre, un bord pris par le jour ; la baie reste au vivant ---- */
  function fleche(c,x,by,ty,col,lit,s,ch){const h=by-ty,k=Math.abs(c.getTransform().a),w=h*.36,e=document.createElement('canvas');e.width=Math.ceil(w*k);e.height=Math.ceil((h+12)*k);const q=e.getContext('2d');q.scale(k,k);q.translate(w/2-x,8-ty);DA.fleche(q,x,by,ty,lit);q.globalCompositeOperation='source-atop';q.save();q.translate(-s*h*.02,h*.006);DA.fleche(q,x,by,ty,col);q.restore();
    const u=h/186;for(let i=0;i<16;i++){const y=by-(10+i*7)*u;rect(q,x-w/2,y,w,Math.max(.7,.9*u),'rgba(10,6,20,.28)');for(let j=-2;j<=2;j++)rect(q,x+(j*9+(i%2)*4.5)*u,y-7*u,Math.max(.5,.7*u),7*u,'rgba(10,6,20,.2)')}
    if(ch)rect(q,x-w/2,ty,w,h,lg(q,0,by-h*.45,0,by,[[0,'rgba('+ch+',0)'],[1,'rgba('+ch+',.5)']]));c.drawImage(e,x-w/2,ty-8,w,h+12);e.width=e.height=0}
  /* rocher qui porte une Flèche : peint après elle, sa crête monte devant l'assise (pied à by, bas du rocher à y) */
  const SOC=[[-1.9,.35],[-1.15,-.14],[-.45,-.34],[.3,-.12],[1.08,-.42],[1.75,.32]];
  function socle(c,x,by,ty,y,w,seed,pal,s){const f=(by-ty)*.134,T=[[x-w,y],...SOC.map(([a,b])=>[x+a*f*s,by+b*f]),[x+w,y]];if(s<0)T.splice(1,6,...T.slice(1,7).reverse());PL.recif(c,x,y,w,y-by+f*.42,seed,pal,OR,s,1,T)}
  /* baie du clocher : allumée (couleur) ou grise (éteinte) ; la lueur reste dans la baie */
  const BAIE=new Path2D('M-9 -95V-112Q-9 -122 0 -122Q9 -122 9 -112V-95Z');
  /* cote : côté du liseré ; la baie se centre sur le fût sombre, que ce liseré décale */
  function baie(c,x,by,ty,a,cols,halo,cote){const s=(by-ty)/186;c.save();c.translate(x-cote*(by-ty)*.02,by-8*s+(by-ty)*.006);c.scale(s,s);c.fillStyle='#8d8794';c.fill(BAIE);if(a>0){const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,a);c.fillStyle=cols[0];c.fill(BAIE);c.fillStyle=cols[1];c.beginPath();c.ellipse(0,-105,5,8,0,0,TAU);c.fill();c.globalAlpha=o*Math.min(1,a)*.55;c.drawImage(puff(halo),-50,-133,100,50);c.globalAlpha=o}c.fillStyle='rgba(20,12,24,.85)';c.fillRect(-.9,-121,1.8,26);c.restore()}
  /* ---- plan 3 : la vallée tremble ---- */
  const VAL=[[372,340,214],[880,344,232],[560,350,180],[150,356,128],[742,372,118]];
  O[2]={cam:t=>[480,270,1.05+.04*seg(t,0,6)],L:{
      ciel:{dep:.4,z:1.09,k:.85,y1:470,f:(c,m)=>cielAube(c,m,330,[800,318,40],[[260,190,500,66,61],[700,228,420,46,63],[1000,150,360,52,67],[470,110,340,40,71]])},
      loin:{dep:.6,z:1.09,y0:170,y1:480,f:(c,m)=>{PL.crete(c,-m,W+m,322,26,3,['#e2a08c','#b27688','rgba(130,88,124,.7)','rgba(255,236,200,.8)'],1,480);for(const i of[0,1]){const [x,b,ty]=VAL[i];fleche(c,x,b-20,ty,'#875a78','#ffd0a4',x<800?1:-1,'236,170,150');socle(c,x,b-20,ty,b+22,44,i+5,['#6b4a6c','#a56e80','#e8ab90'],x<800?1:-1)}PL.crete(c,-m,W+m,350,9,23,['#d0908a','#a06a82','rgba(116,78,116,.7)','rgba(255,232,196,.6)'],1,480)}},
      mi:{dep:.8,z:1.09,y0:120,y1:520,f:(c,m)=>{PL.crete(c,-m,W+m,356,22,8,['#c28086','#855a7c','rgba(92,64,104,.75)','rgba(255,226,186,.7)'],1,520);{const [x,b,ty]=VAL[2];fleche(c,x,b-20,ty,'#644668','#ffc79a',1,'200,130,136');socle(c,x,b-20,ty,b+34,64,9,['#4e3860','#855a7c','#d99a86'],1)}PL.crete(c,-m,W+m,382,10,33,['#a8707e','#744e72','rgba(80,56,96,.75)','rgba(255,226,186,.6)'],1,520);
        const r=rn(6);for(let i=0;i<70;i++){const x=-m+r()*(W+2*m),y=392+r()*20,h=7+r()*11;poly(c,[[x-h*.34,y],[x,y-h],[x+h*.34,y]],'#553a62');poly(c,[[x,y],[x,y-h],[x+h*.34,y]],'#9c6a80')}}},
      pres:{z:1.09,y0:80,f:(c,m)=>{for(const i of[3,4]){const [x,b,ty]=VAL[i];fleche(c,x,b-22,ty,'#38294e','#ffbd8e',x<800?1:-1,'120,80,110');socle(c,x,b-22,ty,b+70,116,i+11,['#2a2042','#523c5c','#c98a78'],x<800?1:-1);}
        PL.crete(c,-m,W+m,408,18,13,['#7f5672','#4b3558','rgba(44,32,64,.8)','rgba(255,214,174,.6)'],1,560);
        const lum=(x,y)=>cl(.16+.42*Math.pow(cl(1-Math.abs(x-800)/760),1.3)*(1-.5*cl((y-430)/110)));Q.sable(c,`M${-m-10} 600V432Q200 420 480 428T${W+m+10} 424V600Z`,[-m,418,W+2*m,182],['#191229','#523a56','#dc9a7e'],5,lum,OR);
        const r=rn(16);for(let i=0;i<34;i++){const x=-m+r()*(W+2*m),y=440+r()*96,h=(7+r()*10)*(.5+(y-420)/100);for(let j=0;j<7;j++)line(c,[[x+j*1.6,y],[x+j*4-7,y-h*(.5+r()*.6)]],j%3===1?'#9c6870':'#241833',1.2)}}}},
    f(c,t,G){const sh=seg(t,.4,.4)*(1-seg(t,4.4,1.4))*4,tm=G.tm,vac=i=>t<1?1:.55+.45*Math.abs(Math.sin(t*(7+i*2.3)+i)*Math.sin(t*3.1+i*2)),J=['#ffd27a','#fff3c8'],HJ='255,206,124';
      c.save();c.translate((Math.sin(t*61)+Math.sin(t*37))*sh*.5,(Math.sin(t*53)+Math.sin(t*29))*sh*.5);
      const B_=(i,a)=>{const [x,b,ty]=VAL[i];baie(c,x,b-(i>2?22:20),ty,a,J,HJ,x<800?1:-1)};
      G.L('ciel');G.dep(.4,()=>Q.cielVivant(G,null,[[150,420,3.2,.9,0],[262,500,2.2,.85,1]],AU_N));G.L('loin');G.dep(.6,()=>{B_(0,vac(1));B_(1,vac(4));Q.brume(G,[[340,460,40,4,.7]],BRA)});
      G.L('mi');G.dep(.8,()=>{const m=1-seg(t,2.6,.9);B_(2,(t>2.6&&t<3.5?m*Math.abs(Math.sin(t*30)):m)*vac(2));Q.brume(G,[[380,480,50,-4,.6]],'240,176,156')});
      G.L('pres');G.dep(1,()=>{B_(3,vac(0));B_(4,vac(3));Q.mouettes(G,7,470,200,260,60,5.4,'#3a2848');
        /* la terre se fend : lèvre éclairée, fond noir, braise morte au fond */
        [[[452,566],[470,500],[436,466],[462,430],[448,408]],[[470,500],[540,478],[566,452],[618,440]],[[436,466],[360,458],[316,436],[262,430]],[[900,560],[806,498],[820,462],[766,432]]].forEach((pts,i)=>{const k=eio(seg(t,.7+i*.55,1.6)),n=(pts.length-1)*k;if(n<=0)return;const g=rn(i+3),A=[],D=[];
          const N=(pts.length-1)*4;for(let j=0;j<=N;j++){const u=j/4;if(u>n)break;const a=Math.min(pts.length-2,Math.floor(u)),f=u-a,x=lp(pts[a][0],pts[a+1][0],f)+(j%4?(g()-.5)*9:0),y=lp(pts[a][1],pts[a+1][1],f)+(j%4?(g()-.5)*5:0),w=(8.5-i)*(.35+.65*cl((y-404)/110))*Math.pow(1-u/(n+.02),.4);A.push([x-w*.7,y-w*.16]);D.push([x+w*.7,y+w*.3])}
          if(A.length<2)return;const F=[...A,...D.reverse()];c.save();c.translate(-2,-2.4);poly(c,F,'rgba(255,190,146,.75)');c.restore();c.save();c.translate(2.4,2.6);poly(c,F,'rgba(20,12,30,.6)');c.restore();poly(c,F,'#0d0716')});
        /* mottes et poussière */
        const q=rn(53),on=seg(t,.5,.5)*(sh>0?1:0);for(let i=0;i<34;i++){const a=(t*1.4+q())%1,x=q()*W,y=436+q()*90,s=1.6+q()*2.6;c.globalAlpha=(1-a)*on;c.fillStyle=i%3?'#7a5264':'#ffc79c';c.fillRect(x,y-Math.sin(a*Math.PI)*26,s,s)}c.globalAlpha=1;
        if(on)for(let i=0;i<5;i++){const u=(tm*.25+i*.2)%1,x=[450,560,340,800,470][i];c.globalAlpha=.34*on*Math.sin(Math.PI*u);c.drawImage(puff('214,160,150'),x-60-u*30,440-u*46,120+u*60,50+u*20)}c.globalAlpha=1});c.restore()}};
  /* ---- plan 4 : la forêt, la Flèche qui faiblit ---- */
  const FO=[[0,'#071a1a'],[.4,'#143528'],[.72,'#365a3a'],[.9,'#738c52'],[1,'#aeb876']],LV='222,240,160';
  /* sapin en étages : chaque étage a un côté clair (vers la Flèche), un dessous sombre */
  function sapin(c,x,b,h,pal,s,seed,k){const r=rn(seed),n=6,w=h*(.2+r()*.05);poly(c,[[x-h*.02,b+3],[x-h*.014,b-h*.3],[x+h*.014,b-h*.3],[x+h*.02,b+3]],ton(pal,.05));
    for(let i=n-1;i>=0;i--){const u0=i/n,y0=b-h*(1-u0*.86)-0,y1=b-h*(1-(i+1)/n*.9)+h*.03,ww=w*(.22+.78*(i+1)/n),L=[],m=5;for(let j=0;j<=m;j++){const q=-1+2*j/m;L.push([x+q*ww+(r()-.5)*ww*.12,y1+Math.abs(q)*-h*.012+(j%2?-h*.022:h*.01)+(r()-.5)*h*.012])}
      const F=[[x,y0-h*.02],...L.slice().reverse()];poly(c,F,ton(pal,.16+.1*(1-u0)));const mid=Math.floor(m/2);poly(c,s>0?[[x,y0-h*.02],...L.slice(mid+1).reverse(),[x+ww*.1,y1-h*.03]]:[[x,y0-h*.02],[x-ww*.1,y1-h*.03],...L.slice(0,mid+1).reverse()],ton(pal,(.5+.3*(1-u0))*k));
      line(c,s>0?[[x,y0],L[m]]:[[x,y0],L[0]],'rgba('+LV+','+(.5*k)+')',Math.max(.7,h*.007))}}
  function rang(c,m,b,n,h,pal,seed,trou,k){const r=rn(seed),L=[];for(let i=0;i<n;i++){const x=-m-30+i*((W+2*m+60)/n)+r()*22,hh=h*(.62+r()*.66);if(trou&&Math.abs(x-480)<trou&&r()<.9)continue;L.push([x,hh])}L.sort((a,e)=>a[1]-e[1]);for(const [x,hh] of L)sapin(c,x,b+(r()-.5)*h*.06,hh,pal,x<480?1:-1,Math.round(x*3+500),k*cl(1.15-Math.abs(x-480)/620))}
  const sols=(c,m,y,pal,seed,k)=>{const lum=(x,q)=>cl(.12+k*Math.pow(cl(1-Math.abs(x-480)/420),1.4)*(1-.6*cl((q-y)/90)));Q.sable(c,`M${-m-10} 620V${y+6}Q240 ${y-8} 480 ${y}T${W+m+10} ${y-2}V620Z`,[-m,y-10,W+2*m,620-y],pal,seed,lum,LV)};
  O[3]={cam:t=>[480,lp(300,280,eio(seg(t,0,7))),lp(1.14,1,eio(seg(t,0,7)))],L:{
      ciel:{dep:.4,z:1.14,k:.8,y1:470,f:(c,m)=>{rect(c,-m,-80,W+2*m,560,lg(c,0,-40,0,376,FO));B(c,null,[-m-60,-60,W+2*m+60,200],36,'rgba(120,190,150,.05)',41,-.05,260,16);B(c,null,[-m-60,130,W+2*m+60,130],34,'rgba(190,220,130,.07)',43,-.04,240,13);const r=rn(5);for(let i=0;i<90;i++){c.fillStyle='rgba(230,244,200,'+(.12+r()*.5)+')';const s=r()<.9?1.1:2;c.fillRect(-m+r()*(W+2*m),-40+r()*r()*230,s,s)}for(const [x,y,w,h,s] of[[190,226,460,56,81],[800,190,480,64,83],[520,286,320,34,87]])DA.banc(c,x,y,w,h,s,'#28503a','#a9bd68','rgba(16,44,38,.6)',[480,600])}},
      r1:{dep:.55,z:1.14,y0:240,y1:470,f:(c,m)=>{rang(c,m,376,40,78,['#1c4030','#4d7244','#c4d078'],61,0,.9);sols(c,m,372,['#274a30','#527044','#b4be78'],5,.8)}},
      tour:{dep:.7,z:1.2,b:[400,190,560,400],f:c=>{PL.recif(c,480,392,50,14,4,['#0f241c','#35583c','#b0c06c'],LV,1);fleche(c,480,386,204,'#12261d','#7f9c5a',1,'70,104,60')}},
      r2:{dep:.8,z:1.14,y0:240,y1:520,f:(c,m)=>{sols(c,m,414,['#122e22','#33573a','#a0b068'],7,.8);rang(c,m,424,25,128,['#0d2820','#2c5636','#a8b960'],67,92,.95)}},
      r3:{dep:1.1,z:1.2,y0:200,f:(c,m)=>{sols(c,m,478,['#081c18','#1d4028','#8fa24e'],9,.7);rang(c,m,506,14,204,['#061613','#163524','#7d9348'],71,200,.8);
        /* sentier qui mène à la Flèche, fougères au bord */
        const r=rn(12);for(let i=0;i<46;i++){const x=480+(r()-.5)*760,y=486+r()*60,s=x<480?1:-1,h=9+r()*16;for(let j=0;j<5;j++){c.strokeStyle=j%2?'#0a221b':'rgba(150,176,84,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(j-2)*h*.25,y-h*.8,x+(j-2)*h*.5+s*2,y-h*(.5+.1*j));c.stroke()}}}}},
    f(c,t,G){const tm=G.tm,faible=1-.72*seg(t,1.5,9),vac=1-.4*Math.max(0,Math.sin(t*5.3)*Math.sin(t*1.7)),a=faible*vac;G.L('ciel');G.dep(.4,()=>Q.cielVivant(G,null,[[120,420,3,.8,0]],{id:'fo',etoile:'#eef6cc',cols:['#234735','#8ea45c','rgba(12,36,32,.4)'],cols2:['#234735','#8ea45c','rgba(12,36,32,.4)']}));
      /* la lueur de la baie éclaire la brume derrière les troncs, rien d'autre */
      G.dep(.6,()=>{c.globalAlpha=.6*a;c.drawImage(puff('214,232,120'),480-300,175,600,230);c.globalAlpha=1});G.L('r1');G.dep(.6,()=>Q.brume(G,[[366,480,46,4,.7]],'176,200,120'));G.L('tour');G.dep(.7,()=>baie(c,480,386,204,a,['#dcf07c','#fbffd8'],'214,240,130',1));
      G.L('r2');G.dep(.8,()=>{Q.brume(G,[[420,520,52,6,.6]],'150,180,104')});G.L('r3');
      G.dep(1,()=>{const r=rn(73);for(let i=0;i<26;i++){const x=r()*W+Math.sin(tm*.7+i)*14,y=300+r()*190+Math.cos(tm*.9+i)*8,k=.5+.5*Math.sin(tm*2.1+i*2.7);c.globalAlpha=faible*k;c.fillStyle='#e8f79a';c.beginPath();c.arc(x,y,1.5,0,TAU);c.fill();c.globalAlpha=faible*k*.3;c.drawImage(puff('214,240,130'),x-10,y-5,20,10)}c.globalAlpha=1});
      G.dep(1.2,()=>Q.brume(G,[[536,760,90,-6,.55]],'70,110,72'))}};
  /* ---- plan 5 : à suivre ; le cerf deviné est celui du jeu, le bois autour devient profond ---- */
  O[4]={cam:t=>[480,270,1+.04*seg(t,0,7)],L:{
      bois:{z:1.05,k:.9,f:(c,m)=>{rect(c,-m,-80,W+2*m,720,lg(c,0,150,0,560,[[0,'#030604'],[1,'#1f300f']]));const r=rn(31);
        /* troncs creux dans la nuit, de plus en plus proches des bords */
        /* écorce en pans : chaque pan suit le tronc et prend son ton selon qu'il regarde la clairière */
        const tronc=(x,w,k,sd)=>{const q=rn(sd),s=x<480?1:-1,pal=[mix('#040905','#0b150b',k),mix('#0a140b','#24361a',k),mix('#1b2c14','#6f8a3a',k)],n=4,d=[],f1=q()*6,f2=q()*6;for(let y=-80;y<=600;y+=20)d.push([y,1+Math.sin(y*.021+f1)*.05+Math.pow(cl((y-410)/190),2)*1.7,(Math.sin(y*.011+f2)+Math.sin(y*.027+f1)*.4)*Math.min(w*.07,4)]);
          const C=u=>d.map(([y,e,o])=>[x+o+u*w*.5*e,y]),p=pp([...C(-1),...C(1).reverse()]);c.fillStyle=pal[0];c.fill(p);c.save();c.clip(p);
          let u=-1;for(let i=0;i<n;i++){const v=i===n-1?1.02:u+2/n*(.7+q()*.6),a=(u+v)/2*s;poly(c,[...C(u),...C(v).reverse()],ton(pal,cl(.34+.5*a+(q()-.5)*.2-(a>.8?.16:0))));u=v}
          B(c,null,[x-w*.9,-40,w*1.8,640],Math.round(16+w*.5),mix(pal[0],'#000000',.3)+'66',sd,1.57,70,Math.max(1.6,w*.075));B(c,null,[s>0?x-w*.05:x-w*.5,60,w*.55,500],Math.round(10+w*.22),'rgba(150,180,88,'+(.05+.13*k)+')',sd+3,1.57,60,Math.max(1.4,w*.06));
          /* gerçures, puis éclats de lumière sur les arêtes */
          for(let i=0;i<5;i++){const y=30+q()*500,u=-.9+q()*1.8,l=20+q()*54,X=x+u*w*.5;c.fillStyle=mix(pal[0],'#000000',.4);c.beginPath();c.moveTo(X,y);c.quadraticCurveTo(X+w*.05,y+l*.5,X+w*.01,y+l);c.quadraticCurveTo(X-w*.03,y+l*.5,X,y);c.fill();if(u*s>0)line(c,[[X+w*.05,y+l*.25],[X+w*.05,y+l*.7]],ton(pal,.9),Math.max(.8,w*.016))}
          c.restore();line(c,C(s).slice(4).map(([a,b])=>[a-s*.6,b]),'rgba(176,204,104,'+(.16+.5*k)+')',1.4)};
        for(const [x,w,k,s] of[[330,22,1,3],[640,20,1,4],[250,34,.7,5],[720,32,.7,6],[128,62,.4,7],[846,66,.4,8],[-20,96,.12,9],[988,100,.12,10],[-150,120,.05,11],[1120,120,.05,12]])tronc(x,w,k,s);
        /* racines au sol */
        for(let i=0;i<22;i++){const s=i%2?1:-1,x=480+s*(120+r()*420),y=500+r()*46;c.strokeStyle='#060b05';c.lineWidth=7+r()*9;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-s*40,y-18-r()*16,x-s*(80+r()*50),y+10);c.stroke();c.strokeStyle='rgba(150,176,84,.2)';c.lineWidth=1.2;c.beginPath();c.moveTo(x,y-4);c.quadraticCurveTo(x-s*40,y-22-r()*10,x-s*84,y+4);c.stroke()}
        rect(c,-m,-80,W+2*m,330,lg(c,0,60,0,250,[[0,'rgba(3,6,4,.9)'],[1,'rgba(3,6,4,0)']]))}}},
    f(c,t,G){const tm=G.tm;LB.nextCard(c,t,{n:3,name:'Hollow Roots',col:CH_COL[3],decor:()=>{G.L('bois');G.dep(.8,()=>Q.brume(G,[[430,560,80,5,.3],[500,640,90,-4,.45]],'96,128,54'));
        c.fillStyle='#d8ee84';for(let i=0;i<40;i++){const x=(i*137.5)%W,y=H-((t*14+i*53)%340);c.globalAlpha=.2+.3*Math.abs(Math.sin(tm*.9+i));c.beginPath();c.arc(x+Math.sin(tm*.6+i)*7,y,1+(i%3)*.7,0,TAU);c.fill()}c.globalAlpha=1;Q.X().cerf(c,t,1)}})}};
})();
