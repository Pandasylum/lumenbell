/* ================= Phase II · la cale de l'épave =================
   Le tableau : une vraie cale vue en travers. Premier plan : une épontille et un crochet pendu, des caisses noires dans les coins ; plan moyen : le plancher noyé
   (bordages en fuite, on se tient au milieu), les caisses, les tonneaux et le hamac au pied de la muraille ; fond : la muraille de bois (bordé à planches une à une,
   membrures et serres à trois faces, courbes sous le pont), éventrée par la brèche. La brèche garde son rôle de lune : grande source froide derrière l'Ancien,
   elle montre le large (le même lointain que la phase III), on voit l'épaisseur de la coque sur sa tranche et les membrures rompues en contre-jour.
   Repère de l'écran (sol GY). Point de fuite V = celui du plafond existant (86-cine-ancien.js : 480, 250). Plan de référence k = 1 : la muraille. */
T.cale={V:[480,250],
  membrures:[22,150,286,400,946],                                                    /* x des membrures entières */
  caustiques:{n:5,y:[376,426],v:.7,a:.16},
  gouttes:[[132,3.3,446],[300,4.6,470],[420,5.4,452],[566,3.9,486],[760,4.9,444],[872,6.1,476]],   /* x, période (s), y de chute */
  goutte:{fall:.6,ring:.9},
  hamac:{x0:160,x1:276,y:206,sag:36,f:.7,amp:4},
  embruns:{n:16,v:26,a:.5},
  flots:[[306,436,.05,30],[584,438,-.07,22]],flot:{a:1.4,v:.8},
  oiseaux:{n:4,every:27,dur:11,size:3.6,flap:7,y:170},
  crochet:{x:66,y:0,len:148,per:7.6,amp:.05}};
const CALE_D=(()=>{const K=T.cale,V=K.V,f=vp(V),G0=GY,PL=58,KM=1.07,KS=1.035,DYM=GY-424;
  const TROU='M526 106L520 62L584 84L628 52L668 78L724 50L770 74L842 54L866 84L912 74L898 118L934 134L884 154L920 192L896 262L934 300L902 372L930 424H500L486 372L452 384L476 316L428 290L470 236L440 188L492 170L470 112Z';
  const C={bois:['#070d12','#111c22','#1c2a2e','#2c3636'],lis:'rgba(176,244,220,',rouille:'120,70,48'};
  const trou=k=>{const p=new Path2D();p.addPath(P(TROU),new DOMMatrix().translate(0,DYM).translate(V[0],V[1]-DYM).scale(k).translate(-V[0],-(V[1]-DYM)));return p};
  /* membrure : face au plan KM, flanc fuyant jusqu'à la muraille ; y0..y1 dans le plan de référence. lit = prise par la brèche (liseré froid à droite) */
  function membrure(c,x,y0,y1,w,lit,seed){const s=bloc(c,V,x-w/2,x+w/2,y0,y1,KM,1,['#17252b',C.bois[2],lit>.6?'#35524f':lit>0?'#22383a':C.bois[0],null]),F=pp([s.a,s.b,s.e,s.d]);
    c.save();c.clip(F);B(c,null,[s.a[0],s.a[1],s.b[0]-s.a[0],s.d[1]-s.a[1]],60,'rgba(0,4,8,.4)',seed,1.57,60,2.6);B(c,null,[s.a[0],s.a[1],s.b[0]-s.a[0],s.d[1]-s.a[1]],26,'rgba(130,190,176,.1)',seed+1,1.57,40,2);
    B(c,null,[s.a[0],s.d[1]-90,s.b[0]-s.a[0],90],24,'rgba(60,140,112,.24)',seed+2,1.57,22,3);
    for(let y=s.a[1]+30;y<s.d[1];y+=58){c.fillStyle='rgba(0,4,8,.7)';c.fillRect(s.a[0]+4,y,2.4,2.4);c.fillRect(s.b[0]-7,y+14,2.4,2.4);c.fillStyle=C.lis+'.2)';c.fillRect(s.a[0]+4,y-.8,2.4,.8)}
    c.restore();
    rect(c,s.b[0]-1.6,s.b[1],1.6,s.e[1]-s.b[1],C.lis+(lit>0?.6*lit:.14)+')');rect(c,s.a[0],s.a[1],1,s.d[1]-s.a[1],'rgba(0,0,0,.4)');
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse((s.d[0]+s.e[0])/2,s.d[1]+1,w,2.4,0,0,TAU);c.fill();return s}
  /* membrure rompue en contre-jour dans la brèche : moignon du haut (sens 1) ou du bas (sens -1), bout éclaté */
  function moignon(c,x,y,l,w,sens,seed){const r=rnd(seed),y1=y+sens*l,F=pp([[x-w/2,y],[x+w/2,y],[x+w/2-1,y1-sens*4],[x+w*.2,y1+sens*(6+r()*8)],[x,y1-sens*3],[x-w*.25,y1+sens*(10+r()*8)],[x-w/2+1,y1-sens*6]]);
    poly(c,[[x+w/2,y],[x+w/2+5,y],[x+w/2+4,y1-sens*8],[x+w/2-1,y1-sens*4]],'#03070a');c.fillStyle='#081218';c.fill(F);c.save();c.clip(F);B(c,null,[x-w,Math.min(y,y1)-16,w*2,l+32],14,'rgba(0,0,0,.4)',seed,1.57,30,2);c.restore();
    line(c,[[x-w/2,y],[x-w/2+1,y1-sens*6]],C.lis+'.5)',1.2);line(c,[[x+w/2+5,y],[x+w/2+4,y1-sens*8]],C.lis+'.28)',1)}
  function caisse(c,x0,x1,y0,y1,seed){const s=bloc(c,V,x0,x1,y0,y1,1.09,1.01,['#1b2426','#2c3a3a','#0a1114',C.lis+'.3)']),F=pp([s.a,s.b,s.e,s.d]),w=s.b[0]-s.a[0],h=s.d[1]-s.a[1];
    planches(c,F,[s.a[0],s.a[1],w,h],seed,{h:h/3.01,w:[w*.9,w*1.4],hi:'150,170,150',lo:'0,4,6',a:.14});
    c.strokeStyle='#0a1114';c.lineWidth=4;c.strokeRect(s.a[0]+2,s.a[1]+2,w-4,h-4);line(c,[[s.a[0]+4,s.a[1]+4],[s.b[0]-4,s.d[1]-4]],'#0a1114',4);line(c,[[s.a[0]+3,s.a[1]+2.6],[s.b[0]-3,s.a[1]+2.6]],C.lis+'.16)',1);
    c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse((s.d[0]+s.e[0])/2,s.d[1]+1.5,w*.6,3,0,0,TAU);c.fill()}
  function tonneau(c,x,y,rx,h,seed){const ry=rx*.3;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x,y+1,rx*1.3,ry*1.1,0,0,TAU);c.fill();
    const Bp=P(`M${x-rx} ${y-h}Q${x-rx*1.22} ${y-h/2} ${x-rx} ${y}A${rx} ${ry} 0 0 0 ${x+rx} ${y}Q${x+rx*1.22} ${y-h/2} ${x+rx} ${y-h}Z`);c.fillStyle=lg(c,x-rx,0,x+rx,0,[[0,'#0c1416'],[.45,'#242c2a'],[.8,'#343a34'],[1,'#141c1c']]);c.fill(Bp);
    c.save();c.clip(Bp);for(let i=-3;i<=3;i++)rect(c,x+i*rx*.3,y-h-4,1,h+12,'rgba(0,4,6,.5)');for(const u of[.18,.5,.82]){c.strokeStyle='#070b0c';c.lineWidth=3.4;c.beginPath();c.ellipse(x,y-h*u,rx*(1+.2*Math.sin(Math.PI*u)),ry,0,0,Math.PI);c.stroke();c.strokeStyle='rgba('+C.rouille+',.5)';c.lineWidth=1;c.stroke()}c.restore();
    c.fillStyle='#2e3a38';c.beginPath();c.ellipse(x,y-h,rx,ry,0,0,TAU);c.fill();c.fillStyle='#141c1e';c.beginPath();c.ellipse(x,y-h,rx*.8,ry*.74,0,0,TAU);c.fill();c.strokeStyle=C.lis+'.35)';c.lineWidth=1.1;c.beginPath();c.ellipse(x,y-h,rx,ry,0,Math.PI*.9,Math.PI*2.1);c.stroke()}
  function fond(c){const r=rnd(22),TR=trou(1),TS=trou(.965);
    /* ---- par la brèche : le large (lointain de la phase III), puis la tranche de la coque ---- */
    c.save();c.translate(0,DYM);RECIFS.lointain(c);c.restore();
    c.save();c.clip(TR);{const A=new Path2D();A.rect(0,0,W,G0+4);A.addPath(TS);c.fillStyle=lg(c,0,50,0,G0,[[0,'#0a1418'],[.5,'#1e2c2e'],[1,'#33403c']]);c.fill(A,'evenodd');c.save();c.clip(A,'evenodd');
      for(let y=40;y<G0;y+=9){rect(c,400,y,560,1.4,'rgba(0,4,8,.55)');rect(c,400,y+1.4,560,.8,C.lis+'.14)')}B(c,null,[400,40,560,400],90,'rgba(190,240,220,.12)',3,0,14,2);c.restore();
      c.strokeStyle='rgba(0,6,10,.7)';c.lineWidth=2;c.stroke(TS);c.strokeStyle=C.lis+'.34)';c.lineWidth=1;c.save();c.translate(-1,0);c.stroke(TS);c.restore()}c.restore();
    /* membrures rompues dans la brèche, en contre-jour (une seule entière, mince, comme avant) */
    {c.save();c.clip(TS);const x=606;poly(c,[[x-5,40],[x+5,40],[x+1,G0],[x-9,G0]],'rgba(6,22,28,.86)');line(c,[[x+5,40],[x+1,G0]],C.lis+'.3)',1);c.restore();
      moignon(c,548,56,44,16,1,5);moignon(c,790,50,70,18,1,6);moignon(c,884,70,36,14,1,7);moignon(c,540,G0,30,16,-1,8);moignon(c,856,G0,48,18,-1,9)}
    /* ---- la muraille : bordé à planches une à une, rouille, algues au pied, froid de la brèche sur le bois ---- */
    const MUR=new Path2D();MUR.rect(-10,-22,W+20,G0+26);MUR.addPath(TR);
    c.save();c.clip(MUR,'evenodd');
    rect(c,-10,-22,W+20,G0+26,lg(c,0,0,0,G0,[[0,'#070d12'],[.6,'#132028'],[1,'#20282a']]));
    planches(c,null,[-10,PL-2,W+20,G0-PL+2],5,{h:26,w:[150,330],hi:'128,112,96',lo:'2,6,10',a:.24});
    for(let i=0;i<220;i++){const x=r()*W,y=PL+r()*(G0-PL);c.strokeStyle='rgba('+C.rouille+',.1)';c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*4,y+14+r()*30);c.stroke()}
    B(c,null,[0,330,W,100],110,'rgba(60,140,112,.16)',7,1.5,20,4);
    {const g=c.createRadialGradient(690,240,170,690,240,430);g.addColorStop(0,'rgba(130,214,198,.34)');g.addColorStop(1,'rgba(130,214,198,0)');c.fillStyle=g;c.fillRect(200,0,760,G0)}
    c.fillStyle=lg(c,0,PL,0,PL+70,[[0,'rgba(0,2,6,.7)'],[1,'rgba(0,2,6,0)']]);c.fillRect(0,PL,W,70);
    c.restore();
    /* éclats du bordé au bord de la brèche : liseré froid, planches arrachées qui dépassent */
    c.strokeStyle=C.lis+'.55)';c.lineWidth=1.8;c.stroke(TR);
    [[470,118,-22,6],[428,292,-26,-4],[934,300,20,8],[920,196,18,-8],[866,90,14,-16]].forEach(([x,y,dx,dy])=>{poly(c,[[x,y-5],[x+dx,y+dy-2],[x+dx*1.2,y+dy+3],[x,y+6]],'#0c151a');line(c,[[x,y-5],[x+dx,y+dy-2]],C.lis+'.4)',1)});
    /* ---- serres : deux longues pièces sur les membrures, rompues à la brèche ---- */
    for(const[y0,y1]of[[118,132],[318,334]]){for(const[x0,x1]of[[-20,438],[930,990]]){const s=bloc(c,V,x0,x1,y0,y1,KS,1,[C.bois[2],'#34423f','#0a1216',C.lis+'.3)']);
        if(y0<V[1])poly(c,[s.d,s.e,[x1,y1],[x0,y1]],'#05090d');planches(c,pp([s.a,s.b,s.e,s.d]),[s.a[0],s.a[1],s.b[0]-s.a[0],s.d[1]-s.a[1]],y0,{h:20,w:[120,260],hi:'150,170,150',lo:'0,4,6',a:.16});
        if(x0<0)poly(c,[s.b,[s.b[0]+16,(s.b[1]+s.e[1])/2-2],[s.b[0]+4,(s.b[1]+s.e[1])/2+1],[s.b[0]+12,s.e[1]],s.e],C.bois[2])}}
    /* hublots : cercle de bronze épais, verre froid */
    [[96,302],[232,258]].forEach(([x,y])=>{{const g=c.createRadialGradient(x,y,0,x,y,44);g.addColorStop(0,'rgba(90,220,200,.26)');g.addColorStop(1,'rgba(90,220,200,0)');c.fillStyle=g;c.fillRect(x-44,y-44,88,88)}
      c.fillStyle='#120c0a';c.beginPath();c.arc(x,y,23,0,TAU);c.fill();c.fillStyle='#3a2620';c.beginPath();c.arc(x-1.5,y,21,0,TAU);c.fill();c.fillStyle='#0a0605';c.beginPath();c.arc(x,y,16.5,0,TAU);c.fill();
      c.fillStyle=lg(c,0,y-15,0,y+15,[[0,'#8fe6d2'],[1,'#14585a']]);c.beginPath();c.arc(x+1.5,y,14,0,TAU);c.fill();c.fillStyle='rgba(230,255,246,.3)';c.beginPath();c.ellipse(x-3,y-6,6,3,-.5,0,TAU);c.fill();
      for(let i=0;i<6;i++){const a=i*TAU/6+.4;c.fillStyle='#0a0605';c.fillRect(x+Math.cos(a)*19-1.2,y+Math.sin(a)*19-1.2,2.4,2.4)}c.strokeStyle=C.lis+'.3)';c.lineWidth=1;c.beginPath();c.arc(x-1.5,y,21.5,2.4,4.6);c.stroke()});
    /* ---- membrures entières (trois faces, pied posé) ---- */
    K.membrures.forEach((x,i)=>{const lit=x===400?1:x===286?.5:x>900?0:.25;membrure(c,x,PL-4,G0,22,lit,60+i);
      /* courbe de pied : l'équerre qui lie la membrure au plancher vient vers nous (trois faces) */
      const w=11,a=f(x-w,G0-56,KM),b=f(x+w,G0-56,KM),d=f(x-w,G0,KM),e=f(x+w,G0,KM),t=f(x-w,G0,1.2),t2=f(x+w,G0,1.2),sd=x<V[0]?1:-1;
      poly(c,sd>0?[b,e,t2]:[a,d,t],lit>.6?'#2a4442':'#0a1216');poly(c,[a,b,t2,t],'#1d2e33');line(c,[a,t],'rgba(0,4,8,.6)',1);line(c,[b,t2],C.lis+(lit>.6?'.5)':'.2)'),1.1);
      c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse((t[0]+t2[0])/2,t[1]+1.5,18,3,0,0,TAU);c.fill()});
    /* échelle de cale rompue, appuyée à la muraille sous le pont ; anneaux et bouts de chaîne ; cordage sur un taquet */
    {const xa=322,xb=352;for(const x of[xa,xb]){poly(c,[[x-3,PL+8],[x+3,PL+8],[x+7,G0+4],[x+1,G0+4]],'#0e181c');line(c,[[x+3,PL+8],[x+7,G0+4]],C.lis+'.22)',1)}
      for(let i=0;i<11;i++){if(i===3||i===4||i===8)continue;const y=PL+34+i*31,k=(y-PL)/(G0-PL)*4;rect(c,xa+k-1,y,xb-xa+4,4,'#131f24');rect(c,xa+k-1,y,xb-xa+4,1,C.lis+'.2)')}
      poly(c,[[xa+1,PL+34+3*31],[xa+14,PL+34+3*31+3],[xa+2,PL+34+3*31+5]],'#131f24')}
    for(const[x,y,l]of[[196,150,46],[610,0,0],[60,150,30]]){if(!l)continue;c.strokeStyle='#070b0c';c.lineWidth=3;c.beginPath();c.arc(x,y,5,0,TAU);c.stroke();c.strokeStyle='rgba('+C.rouille+',.6)';c.lineWidth=1;c.stroke();chaineP(c,x,y+5,l,0,'#070b0c','rgba('+C.rouille+',.5)',2.4)}
    {const x=226,y=338;rect(c,x-2,y-8,5,12,'#0a1114');for(let i=0;i<3;i++){c.strokeStyle='#0c1416';c.lineWidth=5;c.beginPath();c.ellipse(x,y+14+i*2,9-i,16,0,0,TAU);c.stroke();c.strokeStyle='#3a4038';c.lineWidth=2.6;c.stroke()}}
    /* ---- au pied de la muraille : caisses, tonneaux, glène de cordage (plus sombres que les personnages) ---- */
    caisse(c,44,112,368,G0,31);caisse(c,54,100,332,368,32);tonneau(c,196,G0+6,19,56,3);tonneau(c,285,G0+8,17,48,4);
    {const x=404,y=G0+6;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,y+2,30,6,0,0,TAU);c.fill();for(let i=0;i<4;i++){c.strokeStyle='#0c1416';c.lineWidth=7;c.beginPath();c.ellipse(x,y-i*5,24-i,6,0,0,TAU);c.stroke();c.strokeStyle='#3a4038';c.lineWidth=4;c.stroke();c.strokeStyle=C.lis+'.16)';c.lineWidth=1;c.beginPath();c.ellipse(x,y-i*5-1.5,24-i,6,0,Math.PI,TAU);c.stroke()}}
    /* la ligne d'eau au pied de la muraille */
    rect(c,0,G0-3,W,5,lg(c,0,G0-3,0,G0+2,[[0,'rgba(0,4,8,0)'],[1,'rgba(0,4,8,.6)']]));
    brumeF(c,404+DYM,44,.22,4)}
  const brumeF=(c,y,h,a,k)=>{const q=rnd(k);for(let i=0;i<8;i++){const x=q()*1100-60,w=90+q()*170;c.save();c.translate(x,y+q()*h*.4);c.scale(w,h*.6);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(140,214,198,${a})`);g.addColorStop(1,'rgba(140,214,198,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}};
  /* sous le pont : les courbes (équerres de bois) qui lient chaque membrure au plafond, la bauquière ; posé après le plafond existant */
  function haut(c){
    rect(c,-10,PL-3,W+20,13,'#0b161b');rect(c,-10,PL-3,W+20,1.3,C.lis+'.22)');rect(c,-10,PL+10,W+20,2,'rgba(0,0,0,.5)');
    K.membrures.forEach(x=>{const w=11,a=f(x-w,PL,KM),b=f(x+w,PL,KM),t=f(x,PL,1.26),d=f(x-w,PL+62,KM),e=f(x+w,PL+62,KM),sd=x<V[0]?1:-1;
      poly(c,sd>0?[b,[t[0]+w,t[1]],[t[0]+w+5,t[1]+2],[e[0]+5,e[1]-2],e]:[a,[t[0]-w,t[1]],[t[0]-w-5,t[1]+2],[d[0]-5,d[1]-2],d],'#05090d');
      const F=pp([[t[0]-w,t[1]],[t[0]+w,t[1]],b,e,d,a]);c.fillStyle='#182830';c.fill(F);c.save();c.clip(F);B(c,null,[t[0]-30,t[1],60,110],16,'rgba(0,4,8,.4)',x,1.2,30,2.4);c.restore();
      c.strokeStyle=C.lis+'.4)';c.lineWidth=1.2;c.beginPath();c.moveTo(t[0]+sd*w,t[1]);c.lineTo((sd>0?b:a)[0],(sd>0?b:a)[1]);c.lineTo((sd>0?e:d)[0],(sd>0?e:d)[1]);c.stroke();
      c.fillStyle='rgba(0,4,8,.7)';c.fillRect((a[0]+b[0])/2-1.5,a[1]+14,3,3);c.fillRect((a[0]+b[0])/2-1.5,a[1]+40,3,3)})}
  /* le plancher noyé : bordages en fuite, un à un, abouts décalés ; reflet froid de la brèche (comme avant) */
  function sol(c){const r=rnd(17),xa=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);
    rect(c,0,G0,W,H-G0+12,lg(c,0,G0,0,H,[[0,'#27363a'],[.35,'#121b20'],[1,'#05090d']]));
    for(let i=-14;i<=14;i++){const xb=V[0]+i*74,k=r();poly(c,[[xa(xb,G0),G0],[xa(xb+74,G0),G0],[xb+74,H],[xb,H]],'rgba('+(k<.5?'150,200,186':'0,4,8')+','+(.04+r()*.1)+')');
      for(let j=0;j<2;j++){const y=G0+8+r()*96,a=xa(xb,y),b=xa(xb+74,y);rect(c,a,y,b-a,1.3+(y-G0)*.012,'rgba(1,4,8,.7)');rect(c,a,y+1.6+(y-G0)*.012,b-a,.9,'rgba(170,236,216,.1)');c.fillStyle='rgba(1,4,8,.8)';c.fillRect(a+(b-a)*.2,y-4,1.8,1.8);c.fillRect(a+(b-a)*.75,y+5,1.8,1.8)}
      for(let j=0;j<4;j++){const y=G0+4+r()*104,a=xa(xb+10+r()*54,y);line(c,[[a,y],[a+(a-V[0])*.1,y+12+r()*14]],'rgba(1,4,8,.3)',.8)}}
    for(let i=-14;i<=15;i++){const xb=V[0]+i*74;line(c,[[xa(xb,G0),G0],[xb,H+12]],'rgba(2,4,8,.75)',2);line(c,[[xa(xb,G0)+1.3,G0],[xb+2.4,H+12]],'rgba(170,236,216,.08)',.9)}
    c.save();c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=G0+4+r()*r()*(H-G0),x=668+(r()-.5)*(300+(y-G0)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-G0)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}c.restore();
    /* le pied de la muraille se devine dans l'eau */
    rect(c,0,G0,W,12,lg(c,0,G0,0,G0+12,[[0,'rgba(0,4,8,.55)'],[1,'rgba(0,4,8,0)']]));rect(c,0,G0,W,1.2,C.lis+'.3)');
    brumeF(c,448+DYM,30,.12,9);brumeF(c,514+DYM,40,.08,12)}
  /* premier plan (devant les personnages, dans les coins) : épontille à trois faces, caisse et barrot tombé */
  function avant(c){
    {const x0=-8,x1=22;poly(c,[[x1,-10],[x1+9,-10],[x1+7,H+10],[x1,H+10]],'#020507');rect(c,x0,-10,x1-x0,H+20,'#060b0f');B(c,null,[x0,0,x1-x0,H],40,'rgba(120,180,170,.07)',3,1.57,70,2.4);
      rect(c,x1-1.4,-10,1.4,H+20,C.lis+'.3)');for(const y of[90,300])rect(c,x0,y,x1-x0+9,7,'#020507');poly(c,[[x1,26],[x1+50,-4],[x1+60,-4],[x1+9,42],[x1,42]],'#060b0f');line(c,[[x1+9,42],[x1+60,-4]],C.lis+'.22)',1.1)}
    {const F=P('M0 546V478L44 470L96 484L104 546Z');c.fillStyle='#04080c';c.fill(F);poly(c,[[0,478],[44,470],[62,462],[14,468]],'#0c151a');poly(c,[[44,470],[62,462],[112,476],[96,484]],'#0a1216');line(c,[[0,478],[44,470],[96,484]],C.lis+'.28)',1.2);line(c,[[14,468],[62,462],[112,476]],C.lis+'.14)',1);
      rect(c,6,492,84,2,'rgba(0,0,0,.6)');rect(c,6,512,88,2,'rgba(0,0,0,.6)')}
    {const F=P('M960 546V456L912 480L790 530L784 546Z');c.fillStyle='#04080c';c.fill(F);poly(c,[[960,456],[960,444],[906,470],[912,480]],'#0c151a');line(c,[[960,444],[906,470]],C.lis+'.3)',1.2);line(c,[[912,480],[790,530]],C.lis+'.14)',1);
      for(const u of[.25,.55,.8]){const x=960-170*u,y=456+74*u*.98;c.fillStyle='rgba(0,0,0,.7)';c.fillRect(x,y+6,3,3)}}}
  /* ---- vie ---- */
  function vie(c,t){const R=still(),tm=R?0:t;
    /* oiseaux au large, vus par la brèche */
    if(!R){const O=K.oiseaux,tt=tm%O.every;if(tt<O.dur){const k=tt/O.dur,bx=500+k*460,by=O.y-26*Math.sin(k*Math.PI);c.save();c.clip(trouL||(trouL=trou(.965)));c.strokeStyle='#0b3038';c.lineWidth=1.3;c.lineCap='round';
      for(let i=0;i<O.n;i++){const x=bx-i*12-(i%2)*5,y=by+((i*7)%11-5)*1.5,z=O.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(tm*O.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}c.restore()}}
    /* reflets de l'eau qui dansent au pied de la muraille (froids, fins) */
    {const Q=K.caustiques;c.lineCap='round';for(let i=0;i<Q.n;i++){const y=Q.y[0]+(Q.y[1]-Q.y[0])*i/(Q.n-1);c.strokeStyle='rgba(170,240,222,'+(Q.a*(.4+.6*i/Q.n))+')';c.lineWidth=1.1;c.beginPath();for(let x=-10;x<=W+10;x+=48){const yy=y+Math.sin(x*.045+tm*Q.v*(1+i*.2)+i*2)*3*Math.sin(x*.011+tm*.3+i);x<0?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}}
    /* hamac pendu entre deux membrures : il balance à peine */
    {const Hm=K.hamac,s=Math.sin(tm*Hm.f)*Hm.amp,mx=(Hm.x0+Hm.x1)/2+s,my=Hm.y+Hm.sag;c.fillStyle='#0e181c';c.beginPath();c.moveTo(Hm.x0,Hm.y);c.quadraticCurveTo(mx,my+14,Hm.x1,Hm.y-6);c.quadraticCurveTo(mx,my-6,Hm.x0,Hm.y);c.fill();
      c.strokeStyle=C.lis+'.26)';c.lineWidth=1.1;c.beginPath();c.moveTo(Hm.x0,Hm.y);c.quadraticCurveTo(mx,my-6,Hm.x1,Hm.y-6);c.stroke();c.strokeStyle='rgba(0,4,8,.6)';c.lineWidth=.8;for(let i=1;i<6;i++){const u=i/6,x=Hm.x0+(Hm.x1-Hm.x0)*u+s*Math.sin(Math.PI*u);c.beginPath();c.moveTo(x,Hm.y-6*u+(Hm.sag-6)*Math.sin(Math.PI*u)*.5);c.lineTo(x+1,Hm.y-6*u+(Hm.sag+14)*Math.sin(Math.PI*u)*.5);c.stroke()}}
    /* épaves qui flottent au pied de la muraille */
    for(const[x,y,a,l]of K.flots){const dy=Math.sin(tm*K.flot.v+x*.03)*K.flot.a;c.save();c.translate(x,y+dy);c.rotate(a+Math.sin(tm*K.flot.v+x)*.04);rect(c,-l/2,-2.5,l,5,'#0a1216');rect(c,-l/2,-2.5,l,1,C.lis+'.3)');c.restore();
      c.strokeStyle=C.lis+'.16)';c.lineWidth=1;c.beginPath();c.ellipse(x,y+3,l*.7,2.4,0,0,TAU);c.stroke()}
    if(R)return;
    /* gouttes du pont : elles tombent, un rond s'ouvre sur l'eau */
    for(const[x,per,yf]of K.gouttes){const u=(tm+x*.013)%per,q=u/K.goutte.fall;if(q<1){c.fillStyle='rgba(180,240,224,.5)';c.fillRect(x-.7,PL+10+q*q*(yf-PL-10),1.4,7)}else{const k=(u-K.goutte.fall)/K.goutte.ring;if(k<1){c.strokeStyle='rgba(190,240,232,'+(.4*(1-k))+')';c.lineWidth=1.2;c.beginPath();c.ellipse(x,yf,3+18*k,1+4*k,0,0,TAU);c.stroke()}}}
    /* embruns qui entrent par la brèche */
    {const E=K.embruns,q=rnd(12);c.fillStyle='#dcfff2';for(let i=0;i<E.n;i++){const life=3+q()*3,u=((tm+q()*9)%life)/life,x=900-q()*300-u*E.v*life*(.6+q()),y=120+q()*230+u*u*60;c.globalAlpha=E.a*Math.sin(Math.PI*u)*(.4+q()*.6);c.fillRect(x,y,1.5,1.5)}c.globalAlpha=1}}
  let trouL=null;
  function vieAvant(c,t){const tm=still()?0:t,Cr=K.crochet,a=Math.sin(tm*TAU/Cr.per)*Cr.amp,[ex,ey]=chaineP(c,Cr.x,Cr.y,Cr.len,a,'#04080c','rgba(150,200,190,.22)',3);
    c.save();c.translate(ex,ey);c.rotate(a);c.strokeStyle='#04080c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,-2);c.lineTo(0,10);c.arc(-7,10,7,0,Math.PI*.9);c.stroke();c.strokeStyle='rgba(150,200,190,.25)';c.lineWidth=1;c.beginPath();c.arc(-7,10,7,.2,1.6);c.stroke();c.restore()}
  return{fond:c=>put(c,'c-fond',fond,0,GY+3),haut:c=>put(c,'c-haut',haut,0,160),sol:c=>put(c,'c-sol',sol,GY-4,H+12),avant:c=>{put(c,'c-avG',avant,0,H+12,0,120);put(c,'c-avD',avant,436,H+12,776,W)},vie,vieAvant}})();
