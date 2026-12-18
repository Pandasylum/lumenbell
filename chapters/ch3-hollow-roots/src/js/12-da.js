/* ---------- DA du C3 : décor (égarés : 24-p1-boss.js ; villageois, sorts, contres : 26-fx.js) ----------
   Décor du Bois-Sourd repeint dans la DA du C1 (planche validée docs/planches/c3-decor-c1.html, 7 déc. 2026 ;
   décision docs/decisions/2026-12-07-c3-decor-da-c1.md). Même méthode que le pont du C1 (22-p1-decor.js) :
   - le fixe est peint une fois dans des calques hors écran (LB.cacheLayer, construits au premier appel) ; en direct, seulement ce qui vit ;
   - chaque masse = un aplat, puis la matière au pinceau (traits clippés dans la forme), puis un liseré clair côté lune ;
   - quatre plans nets : ciel et lune, trois lignes de forêt dans la brume, tour et troncs, sol ;
   - deux lumières : la lune mate derrière la bande (grande source, boss à contre-jour), bougies et lanternes du village en touche chaude.
   decor(x,W,H,t,o) : o.noBoss (menu) retire la tour, les offrandes, le cortège et le Sonneur. Gros plan de cinématique (zoom > DEC_T.zoom) :
   les calques sont peints directement, nets à toute échelle. Renvoie la ligne de sol GY.
   Options de scène (menu, intro, outro ; planche validée docs/planches/c3-cine-da.html) : o.far(c,t) dessine derrière la forêt, dans la brume ;
   o.back(c,t) devant la forêt, derrière la tour et les troncs ; o.noCortege, o.noSonneur (le Sonneur peint et ses notes) ; o.noVig retire la
   vignette, que DEC.front(c) pose après les personnages. o.branch(c,t) : la branche maîtresse est cassée (BRANCH, plus bas) ; le calque fixe la perd et o.branch la peint. DEC.RIM, MOON, TX, TP : liseré, lune et tour, pour les scènes. */
const rng=LB.da.rn;   /* générateur à graine commun (shared/js/22-da-kit.js) */
const DEC_T={k:LB.coarse?1.5:2,zoom:1.3,mist:[.012,.009,.015],sway:[[.37,.29,4.6,2.2],[.43,.31,6.4,2.8]],berceuse:1.8,pas:.45,
  vie:{bell:[1.15,.075,2.7,.018],cloche:{amp:.4,decay:.55,om:3.1,g:26,damp:.35,rmax:.62,dt:1/240,dy:-4},cort:{n:4,v:.02,y0:452,s0:.3,ds:.0095,lane:[.3,.62,.45,.76]},luc:12,brume:[8,3]}};   /* vie du fond (planche validée docs/planches/c3-profondeur.html, 8 déc.) : cloche [pas, amplitude, 2e pas, 2e amplitude], cortège sur le chemin (échelle selon la distance), lucioles, brume basse */
const DEC=(()=>{
  const W=960,H=540,GY=432,TAU=Math.PI*2;
  const lin=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(q=>g.addColorStop(q[0],q[1]));return g};
  /* pinceau du C1 : traits courts, alpha et épaisseur tirés, clippés dans la forme */
  const brush=(c,path,box,n,col,seed,ang,len,w)=>{const r=rng(seed);c.save();if(path)c.clip(path);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()};
  const poly=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
  /* palette : valeurs et saturation du C1, teinte du Bois-Sourd ; l'horizon se réchauffe en ocre comme celui du C1 en rose */
  const PAL={
    sky:[[0,'#08141d'],[.3,'#11323c'],[.56,'#244d48'],[.8,'#4f6a4a'],[1,'#8b8552']],
    moon:['#c9c398','#a6a07b','#7b7c60'],halo:'190,194,140',
    ridge:['#5a6b51','#3f5244','#2a3b33'],
    tower:['#15211c','#1e2c26','#0d1612'],
    trunk:['#0a110d','#14201a','#1b2a22'],
    leaf:['#0a140f','#122019','#203427','#34493a'],
    rim:'214,214,160',
    ground:['#3a4934','#243224','#121b13','#070c08'],
    stone:['#46513c','#3c4734','#525d45','#343e2f'],
    moss:['#3d5630','#4f6b3a'],
    warm:'255,186,98',vein:'196,220,118'
  };
  const RIM=a=>'rgba('+PAL.rim+','+a+')';
  const forest=(c,base,amp,seed,col,o)=>{o=o||{};const r=rng(seed),p=new Path2D(),st0=o.st||26;p.moveTo(-30,H+20);let x=-30;p.lineTo(x,base);
    while(x<W+30){const st=st0+r()*st0*1.4,h=amp*(.55+r()*.9),ny=base+(r()-.5)*amp*.7;
      if(r()<(o.pine||.3)){const cx=x+st/2,top=ny-h*1.9;p.lineTo(x+st*.18,ny-h*.45);p.lineTo(cx-st*.2,ny-h*1.05);p.lineTo(cx-st*.07,ny-h*1.02);p.lineTo(cx,top);p.lineTo(cx+st*.07,ny-h*1.02);p.lineTo(cx+st*.2,ny-h*1.05);p.lineTo(x+st*.82,ny-h*.45);p.lineTo(x+st,ny)}
      else{p.quadraticCurveTo(x+st*.08,ny-h*1.15,x+st*.45,ny-h*.92);p.quadraticCurveTo(x+st*.78,ny-h*1.4,x+st,ny)}
      x+=st}
    p.lineTo(W+30,H+20);p.closePath();c.fillStyle=col;c.fill(p);return p};
  /* géométrie partagée entre calques et effets en direct */
  const MOON=[708,182,118];
  const TX=451,TB=430,TK=2.1;                       /* tour des Racines (dessin de la planche DA validée, échelle 2,1 ; cloche en TOWER de 28-p1-render.js) */
  const TP=(x,y)=>[TX+(x-TX)*TK,TB+y*TK];
  const HOLLOW=[910,436];
  const CANDLES=[[872,452],[896,446],[921,449],[944,455],[858,466],[934,470],[905,462]];
  const VILLAGE=[[38,371],[66,377],[92,369],[131,380],[168,374],[205,383],[247,377]];
  const ROOTS=[[150,0,210],[566,0,150],[826,0,120]];  /* racines pendues de la voûte : x, haut, longueur */
  const r0=rng(77),VEINS=[];                         /* racines au sol (calque) ; leur veine bat en direct au pas de la berceuse */
  for(let i=0;i<4;i++){const pts=[];let x=880-r0()*40,y=GY+8+r0()*10;for(let k=0;k<9;k++){pts.push([x,y]);x-=14+r0()*22+Math.sin(k*1.3+i)*8;y+=2+r0()*(5+k*1.6);if(y>H-6)break}VEINS.push(pts)}
  const MIST=[[392,52,.3,100],[424,40,.24,104],[GY+4,26,.16,108]].map(([y,h,a,s])=>Array.from({length:9},(_,i)=>{const r=rng(s+i*7);return{x:r()*1200,y:y+(r()-.5)*h,w:110+r()*190,h:h*.55,a}}));

  /* ---------- peintres des calques (coordonnées du jeu ; appelés une fois pour le cache, ou à chaque image en gros plan) ---------- */
  function paintFar(c){
    const r=rng(5);
    c.fillStyle=lin(c,0,0,0,GY,PAL.sky);c.fillRect(0,0,W,H);
    for(let i=0;i<110;i++){const x=r()*W,y=r()*r()*240;c.fillStyle='rgba(236,240,214,'+(.12+r()*.55)+')';c.fillRect(x,y,r()<.9?1:2,1)}
    const [mx,my,mr]=MOON;[[2.3,.05],[1.8,.06],[1.38,.08]].forEach(([k,a])=>{c.fillStyle='rgba('+PAL.halo+','+a+')';c.beginPath();c.arc(mx,my,mr*k,0,TAU);c.fill()});   /* halo de lune en paliers d'aplats (pas de lueur additive) */
    const m=new Path2D();m.arc(mx,my,mr,0,TAU);c.fillStyle=lin(c,0,my-mr,0,my+mr,[[0,PAL.moon[0]],[.6,PAL.moon[1]],[1,PAL.moon[2]]]);c.fill(m);
    brush(c,m,[mx-mr,my-mr,mr*2,mr*2],52,'rgba(120,124,90,.2)',9,-.5,46,8);
    brush(c,m,[mx-mr,my-mr,mr*2,mr*2],40,'rgba(96,100,74,.2)',19,.9,34,10);
    brush(c,m,[mx-mr*.2,my-mr*.9,mr,mr],18,'rgba(228,224,184,.18)',23,-.3,30,7);
    forest(c,330,20,3,PAL.ridge[0],{st:22,pine:.35});
    forest(c,364,22,8,PAL.ridge[1],{st:28,pine:.3});
    const p3=forest(c,398,18,13,PAL.ridge[2],{st:34,pine:.25});
    c.save();c.beginPath();c.rect(470,0,W-470,GY);c.clip();c.strokeStyle=RIM(.16);c.lineWidth=1.3;c.stroke(p3);c.restore();
  }
  function paintTower(c){
    const r=rng(31);
    const body=new Path2D();[[-40,0],[-27,-150],[-31,-160],[31,-160],[27,-150],[40,0]].map(q=>TP(TX+q[0],q[1])).forEach((p,i)=>i?body.lineTo(p[0],p[1]):body.moveTo(p[0],p[1]));body.closePath();
    c.fillStyle=PAL.tower[0];c.fill(body);
    c.save();c.clip(body);const lit=new Path2D();[[12,0],[9,-150],[40,-150],[44,0]].map(q=>TP(TX+q[0],q[1])).forEach((p,i)=>i?lit.lineTo(p[0],p[1]):lit.moveTo(p[0],p[1]));lit.closePath();c.fillStyle=PAL.tower[1];c.fill(lit);
    for(let i=1;i<9;i++){const a=TP(TX-40+i*1.4,-i*17),b=TP(TX+40-i*1.4,-i*17),e=Math.max(a[0],TP(TX+12,0)[0]);c.fillStyle='rgba(6,11,9,.5)';c.fillRect(a[0],a[1]-1,b[0]-a[0],1.8);c.fillStyle=RIM(.05);c.fillRect(e,a[1]+.8,b[0]-e,1);
      let x=a[0]+r()*30;while(x<b[0]){if(r()<.6){c.fillStyle='rgba(6,11,9,.35)';c.fillRect(x,a[1]+1,1.6,17*TK-2)}x+=34+r()*40}}
    brush(c,body,[TX-90,TB-340,180,340],70,'rgba(58,78,64,.35)',33,-1.5,22,4);
    brush(c,body,[TX-90,TB-340,180,340],40,'rgba(6,12,9,.35)',35,-1.5,18,4);
    c.restore();
    const e0=TP(TX+40,0),e1=TP(TX+27,-150);c.strokeStyle=RIM(.38);c.lineWidth=2;c.beginPath();c.moveTo(e0[0],e0[1]);c.lineTo(e1[0],e1[1]);c.stroke();
    const lg=new Path2D();[[-31,-160],[31,-160],[33,-156],[-33,-156]].map(q=>TP(TX+q[0],q[1])).forEach((p,i)=>i?lg.lineTo(p[0],p[1]):lg.moveTo(p[0],p[1]));lg.closePath();c.fillStyle=PAL.tower[2];c.fill(lg);
    const a0=TP(TX-11,-128),a1=TP(TX-11,-150),a2=TP(TX,-166),a3=TP(TX+11,-150),a4=TP(TX+11,-128);
    c.fillStyle='#08110d';c.beginPath();c.moveTo(...a0);c.lineTo(...a1);c.quadraticCurveTo(...a2,...a3);c.lineTo(...a4);c.fill();
    c.strokeStyle=RIM(.3);c.lineWidth=1.5;c.beginPath();c.moveTo(...a3);c.lineTo(...a4);c.stroke();
    /* cloche de laiton, muette : aucun halo, un seul reflet côté lune */

    /* mousse sur la collerette et les assises (aplats) */
    for(let i=0;i<7;i++){const p=TP(TX-30+r()*60,-156),w=6+r()*9;poly(c,[[p[0]-w,p[1]],[p[0]-w*.5,p[1]-3],[p[0]+w*.5,p[1]-2.5],[p[0]+w,p[1]],[p[0]+w*.2,p[1]+4+r()*7],[p[0]-w*.4,p[1]+3]],i%2?'#2c4126':'#3a522f')}
    for(let i=0;i<10;i++){const row=1+(r()*4|0),yy=-row*17,hw=40-row*1.4,p=TP(TX-hw+4+r()*(hw*2-8),yy),w=6+r()*10;poly(c,[[p[0]-w,p[1]+1],[p[0]-w*.6,p[1]-2.5],[p[0]-w*.1,p[1]-1.5],[p[0]+w*.4,p[1]-3],[p[0]+w,p[1]+1],[p[0]+w*.3,p[1]+4+r()*5],[p[0]-w*.3,p[1]+3+r()*3]],r()<.5?'#26381f':'#30462a')}
    /* racines qui grimpent le long du fût : effilées, collées à la pierre, arête claire côté lune */
    for(let i=0;i<5;i++){const x0=TX+(i-2)*15*TK,h=(18+r()*34)*TK,N=8,A=[],B=[];for(let q=0;q<=N;q++){const u=q/N,x=x0+Math.sin(u*4+i*1.7)*5*u+(i-2)*u*-4,y=TB-u*h,w=(9-i%2*2)*(1-u*.85);A.push([x-w/2,y]);B.push([x+w/2,y])}
      poly(c,A.concat(B.slice().reverse()),'#0c1610');c.strokeStyle=RIM(.2);c.lineWidth=1;c.beginPath();B.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
    for(let i=0;i<6;i++){const sx=TX+(i-2.5)*22,ex=sx+(i-2.5)*20;c.fillStyle='#0c1610';c.beginPath();c.moveTo(sx-8,TB-6);c.quadraticCurveTo((sx+ex)/2,TB-2,ex,TB+6+i%3*3);c.quadraticCurveTo((sx+ex)/2,TB+4,sx+8,TB-6);c.fill()}
  }
  function paintTrunks(c,noBr){
    const trunk=(pts,col,seed)=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();c.fillStyle=col;c.fill(p);
      let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
      brush(c,p,[x0,y0,x1-x0,y1-y0],Math.round((x1-x0)*(y1-y0)/260),'rgba(36,52,40,.5)',seed,-1.57,30,3.2);
      brush(c,p,[x0,y0,x1-x0,y1-y0],Math.round((x1-x0)*(y1-y0)/500),'rgba(0,0,0,.45)',seed+1,-1.57,26,3)};
    const edge=(pts,a,w)=>{c.strokeStyle=RIM(a);c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
    /* tronc moyen, entre le Veilleur et la tour (plus pâle : plus loin) */
    trunk([[262,-10],[284,-10],[288,200],[291,380],[302,GY+2],[251,GY+2],[259,380],[260,200]],PAL.trunk[2],51);
    edge([[284,-10],[288,200],[291,380],[300,GY]],.2,1.6);
    /* grand arbre creux à droite, à contre-jour, liseré côté lune ; le village dépose ses offrandes dans le creux */
    trunk([[868,GY+16],[884,380],[892,250],[880,120],[892,-10],[990,-10],[990,GY+20]],PAL.trunk[0],61);
    edge([[868,GY+16],[884,380],[892,250],[880,120],[892,-10]],.3,2.4);
    c.fillStyle='#040906';c.beginPath();c.moveTo(888,GY+8);c.quadraticCurveTo(892,372,914,360);c.quadraticCurveTo(936,372,940,GY+8);c.closePath();c.fill();
    /* la branche maîtresse passe devant la lune */
    const br=(pts,w0,w1)=>{const N=pts.length,A=[],B=[];for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(N-1))/2;A.push([pts[i][0]-dy/l*w,pts[i][1]+dx/l*w]);B.push([pts[i][0]+dy/l*w,pts[i][1]-dx/l*w])}
      poly(c,A.concat(B.reverse()),PAL.trunk[0]);edge(A,.22,1.1)};
    /* noBr : la partie extérieure (au-dessus du chef) n'est pas peinte ; BRANCH la dessine en direct une fois cassée (P2 rage 1, puis P3) */
    if(noBr){br([[892,150],[840,128],[790,104]],22,12.6)}
    else{br([[892,150],[840,128],[790,104],[742,92],[700,84],[664,70],[640,56]],22,3);
      br([[742,92],[726,112],[716,128]],5,1.2);
      br([[700,84],[684,66],[676,50]],4,1)}
    br([[790,104],[772,80],[760,58],[752,40]],7,1.5);
    br([[884,240],[846,232],[818,214]],10,2);
    /* avant-plan gauche : tronc presque noir */
    trunk([[-30,-10],[54,-10],[48,180],[56,360],[78,H+10],[-30,H+10]],'#060b08',71);
    edge([[54,-10],[48,180],[56,360],[78,H]],.1,1.5);
  }
  /* voûte : masses de feuillage en paliers (le même tracé décalé : bord éclairé près de la lune, ton moyen, masse sombre), pinceau */
  const CANOPY=[[81,['#0e1c15','#15281e','#284030','#3a5440'],[[-20,400,30,92],[360,630,-14,40],[770,990,26,112]]],
                [91,PAL.leaf,[[-40,290,10,78],[860,1000,4,86]]]];
  function paintCanopy(c,n){const [seed,cols,spans]=CANOPY[n],r=rng(seed),edge=[],body=new Path2D();
    spans.forEach(([x0,x1,y0,dep])=>{let x=x0;const pts=[];while(x<x1){const st=16+r()*30,u=(x-x0)/(x1-x0),env=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(.04,u))),.5);pts.push([x,y0+dep*env*(.5+r()*.7),st]);x+=st}
      body.moveTo(x0,-40);body.lineTo(x0,pts[0][1]);pts.forEach(([x,y,st],i)=>{const ny=i<pts.length-1?pts[i+1][1]:y;body.quadraticCurveTo(x+st*.25,y+st*.5,x+st*.5,(y+ny)/2+st*.32);body.quadraticCurveTo(x+st*.75,ny+st*.45,x+st,ny);edge.push([x+st*.5,(y+ny)/2+st*.32])});body.lineTo(x,-40);body.closePath();
      for(let i=0;i<Math.round((x1-x0)/90);i++){const e=pts[(r()*pts.length)|0],w=14+r()*20,h=18+r()*30,cx=e[0]+e[2]*.5;body.moveTo(cx-w,e[1]+4);body.quadraticCurveTo(cx-w*.9,e[1]+h*.8,cx-w*.3,e[1]+h*.75);body.quadraticCurveTo(cx,e[1]+h*1.15,cx+w*.35,e[1]+h*.7);body.quadraticCurveTo(cx+w*.95,e[1]+h*.7,cx+w,e[1]+4);body.closePath()}});
    c.save();c.beginPath();c.arc(MOON[0],MOON[1],470,0,TAU);c.clip();c.translate(0,7);c.fillStyle=cols[2];c.fill(body);c.restore();
    c.save();c.translate(0,3.5);c.fillStyle=cols[1];c.fill(body);c.restore();
    c.fillStyle=cols[0];c.fill(body);
    brush(c,body,[-30,-30,W+60,260],420,cols[1],seed+3,.5,13,3);
    brush(c,body,[-30,-30,W+60,260],160,'rgba(0,0,0,.5)',seed+4,-.7,10,3);
    edge.forEach(e=>{const l=Math.hypot(MOON[0]-e[0],MOON[1]-e[1]);if(l<400&&r()<.55){c.fillStyle=cols[3];c.beginPath();c.ellipse(e[0]+(MOON[0]>e[0]?3:-3),e[1]+4,4+r()*5,1.6+r()*1.4,(r()-.5)*.6,0,TAU);c.fill()}});
  }
  function paintGround(c){const r=rng(17);
    c.fillStyle=lin(c,0,GY-2,0,H,[[0,PAL.ground[0]],[.12,PAL.ground[1]],[.55,PAL.ground[2]],[1,PAL.ground[3]]]);c.fillRect(0,GY-2,W,H-GY+4);
    /* clair de lune posé au sol en paliers nets */
    [[300,34,.04],[220,24,.05],[140,14,.06]].forEach(([rx,ry,a])=>{c.fillStyle='rgba(200,204,150,'+a+')';c.beginPath();c.ellipse(712,GY+ry*.6,rx,ry,0,0,TAU);c.fill()});
    c.fillStyle=RIM(.22);c.fillRect(0,GY-1,W,1.6);
    /* chemin des offrandes : dalles en perspective, arête claire, jusqu'au pied de la tour */
    const pathW=y=>{const u=(y-GY)/(H-GY);return[TX-26+(210-TX+26)*u,TX+26+(430-TX-26)*u]};
    const road=new Path2D();road.moveTo(TX-30,GY);road.lineTo(TX+30,GY);road.lineTo(pathW(H)[1]+20,H+4);road.lineTo(pathW(H)[0]-20,H+4);road.closePath();
    c.fillStyle='#283224';c.fill(road);
    c.save();c.clip(road);let y=GY+1;
    while(y<H+4){const u=(y-GY)/(H-GY),h=3+u*15,[a,b]=pathW(y);let x=a-8-r()*12;
      while(x<b+8){const w=(10+u*44)*(.7+r()*.6);c.fillStyle=PAL.stone[r()*4|0];c.beginPath();c.roundRect(x+.6+u,y+.4+u*.6,w-1.2-u*2,h-.8-u*1.2,1+u*4);c.fill();
        c.fillStyle=RIM(.16+.12*(1-u));c.fillRect(x+1.5+u*2,y+.5+u*.6,w-4-u*4,.8+u*.7);x+=w}
      y+=h}
    c.restore();
    /* plaques d'herbe sombre (aplats aux bords irréguliers), touffes au pinceau, pointes claires côté lune */
    for(let i=0;i<12;i++){const x=r()*W,yy=GY+10+r()*(H-GY-14),u=(yy-GY)/(H-GY),w=(30+r()*60)*(.5+u),h=3+u*9,pts=[];for(let q=0;q<14;q++){const a=q/14*TAU,rr=.7+r()*.5;pts.push([x+Math.cos(a)*w*rr,yy+Math.sin(a)*h*rr])}poly(c,pts,'rgba(14,22,15,.55)')}
    for(let i=0;i<40;i++){const x=r()*W,yy=GY+6+Math.pow(r(),.8)*(H-GY-8),u=(yy-GY)/(H-GY),n=4+(r()*5|0),hh=(4+u*12)*(.7+r()*.6),lit=Math.hypot(x-MOON[0],(yy-GY)*3)<330;
      c.lineCap='round';for(let q=0;q<n;q++){const bx=x+(q-n/2)*(1.5+u*2.2),a=-1.57+(q-n/2)*.18+(r()-.5)*.3,l=hh*(.6+r()*.5);c.strokeStyle=q%3?PAL.moss[0]:'#22331d';c.lineWidth=1+u*1.4;c.beginPath();c.moveTo(bx,yy);c.quadraticCurveTo(bx+Math.cos(a)*l*.5,yy+Math.sin(a)*l*.6,bx+Math.cos(a)*l,yy+Math.sin(a)*l);c.stroke();
        if(lit&&q%2){c.strokeStyle=RIM(.35);c.lineWidth=.8;c.beginPath();c.moveTo(bx+Math.cos(a)*l*.7,yy+Math.sin(a)*l*.7);c.lineTo(bx+Math.cos(a)*l,yy+Math.sin(a)*l);c.stroke()}}}
    /* racines au sol : trait sombre, arête claire (la veine bat en direct par-dessus) */
    VEINS.forEach(pts=>{c.lineCap='round';c.lineJoin='round';const u=(pts[pts.length-1][1]-GY)/(H-GY);
      c.strokeStyle='#0b130d';c.lineWidth=6+u*9;c.beginPath();pts.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
      c.strokeStyle=RIM(.2);c.lineWidth=1.1;c.beginPath();pts.forEach((p,j)=>j?c.lineTo(p[0],p[1]-2-u*2):c.moveTo(p[0],p[1]-2));c.stroke()});
  }
  /* offrandes au pied du grand arbre (gerbes liées, fleurs pâles, bougies) et le Sonneur assis, que rien ne désigne */
  function paintOffer(c,ns){const r=rng(19);
    for(let i=0;i<5;i++){const gx=818+i*30,gy=GY+18+(i%2)*12;c.save();c.translate(gx,gy);c.scale(1.4,1.4);c.strokeStyle='#b39f63';c.lineWidth=1.6;
      for(let q=-3;q<=3;q++){c.beginPath();c.moveTo(q*1.2,0);c.lineTo(q*3.2,-22);c.stroke();c.fillStyle='#cdbb7c';c.beginPath();c.ellipse(q*3.2,-24,1.4,3,q*.15,0,TAU);c.fill()}
      c.strokeStyle='#6e5530';c.lineWidth=2;c.beginPath();c.moveTo(-5,-9);c.lineTo(5,-9);c.stroke();c.restore()}
    for(let i=0;i<22;i++){const fx=780+r()*170,fy=GY+6+r()*44,col=['#bccb9e','#d4dcb4','#a5b552'][i%3];c.fillStyle=col;for(let q=0;q<5;q++){const a=q*TAU/5;c.beginPath();c.ellipse(fx+Math.cos(a)*3.4,fy+Math.sin(a)*2,2.8,1.6,a,0,TAU);c.fill()}c.fillStyle='#c4923a';c.fillRect(fx-1,fy-1,2,2)}
    CANDLES.forEach(([x,yy])=>{c.fillStyle='#d8ccaa';c.fillRect(x-2,yy-14,4,14);c.fillStyle='#a89c7c';c.fillRect(x,yy-14,2,14)});
    if(!ns){c.save();c.translate(912,GY+52);c.scale(1.9,1.9);c.fillStyle='#030806';c.beginPath();c.moveTo(-13,0);c.quadraticCurveTo(-14,-14,-6,-20);c.lineTo(6,-20);c.quadraticCurveTo(14,-14,13,0);c.fill();c.beginPath();c.arc(0,-25,5,0,TAU);c.fill();
    c.strokeStyle=RIM(.28);c.lineWidth=.8;c.beginPath();c.arc(0,-25,5,3.6,5.2);c.stroke();c.beginPath();c.moveTo(-13,0);c.quadraticCurveTo(-14,-14,-6,-20);c.stroke();c.restore();}
  }
  function paintVig(c){let g=c.createLinearGradient(0,0,W*.5,0);g.addColorStop(0,'rgba(0,5,3,.38)');g.addColorStop(1,'rgba(0,5,3,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
    g=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H)}

  /* ---------- calques (construits au premier appel) ---------- */
  let L=null;
  /* variantes du décor construites à la demande (sans la tour : menu et scènes ; branche cassée : combat) : libérées hors de leurs écrans (LB.mem), reconstruites au prochain besoin */
  const VAR=(k,set,make)=>{LB.mem.use(set);return L[k]||(L[k]=make())};
  const dropVar=ks=>()=>{if(L)for(const k of ks){LB.mem.zero(L[k]);L[k]=null}};
  LB.mem.set('c3-nb',{uses:['menu','intro','outro'],free:dropVar(['midNB','groundNB'])});
  LB.mem.set('c3-br',{uses:[],free:dropVar(['midBr'])});
  function build(){const k=DEC_T.k;L={
    far:LB.cacheLayer(W,H,paintFar,{k}),
    mid:LB.cacheLayer(W,H,c=>{paintTower(c);paintTrunks(c)},{k}),
    midNB:null,                                                     /* sans la tour (menu), construit à la demande */
    can:[0,1].map(n=>LB.cacheLayer(W+40,230,c=>{c.translate(20,0);paintCanopy(c,n)},{k})),
    ground:LB.cacheLayer(W,H-GY+6,c=>{c.translate(0,-(GY-6));paintGround(c);paintOffer(c)},{k}),
    groundNB:null,
    vig:LB.cacheLayer(W,H,paintVig,{k:.5}),
    mist:LB.cacheLayer(64,32,c=>{const g=c.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba(178,198,164,1)');g.addColorStop(1,'rgba(178,198,164,0)');c.translate(32,16);c.scale(1,.5);c.translate(-32,-16);c.fillStyle=g;c.fillRect(0,-16,64,64)},{k:1}),
    warm:LB.cacheLayer(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+PAL.warm+',1)');g.addColorStop(.4,'rgba('+PAL.warm+',.35)');g.addColorStop(1,'rgba('+PAL.warm+',0)');c.fillStyle=g;c.fillRect(0,0,64,64)},{k:1})}}
  const mist=(c,t,b)=>{const off=b%2?1-t:t;MIST[b].forEach(m=>{const x=((m.x+off*1200)%1200)-120,w=m.w*2,h=m.h*2;c.globalAlpha=m.a;c.drawImage(L.mist,x-w/2,m.y-h/2,w,h)});c.globalAlpha=1};
  /* ---------- une image : calques fixes (ou peints en gros plan) + ce qui vit ---------- */
  function draw(c,t,o){o=o||{};if(!L)build();const nb=!!o.noBoss;
    const tr=c.getTransform(),zoom=c.canvas&&c.canvas.width?tr.a/(c.canvas.width/W):1,live=zoom>DEC_T.zoom;
    const lay=(img,paint,x,y,w,h,ox)=>{if(live){c.save();c.translate(x,y);paint(c);c.restore()}else c.drawImage(img,x+(ox||0),y,w,h)};
    lay(L.far,paintFar,0,0,W,H);
    VILLAGE.forEach(([x,y],i)=>{const f=.65+.35*Math.sin(t*2.1+i*1.7);c.globalAlpha=.5*f;c.drawImage(L.warm,x-9,y-9,18,18);c.globalAlpha=1;c.fillStyle='rgba(255,214,140,'+(.7*f)+')';c.fillRect(x-1,y-1,2,2)});
    mist(c,(t*DEC_T.mist[0])%1,0);mist(c,(t*DEC_T.mist[1])%1,1);if(o.far)o.far(c,t);mist(c,(t*DEC_T.mist[2])%1,2);
    const sw=DEC_T.sway;
    const cb=[Math.sin(t*sw[0][0])*sw[0][2],Math.sin(t*sw[0][1])*sw[0][3]];lay(L.can[0],cc=>paintCanopy(cc,0),cb[0],cb[1],W+40,230,-20);
    if(o.back)o.back(c,t);if(nb){if(live)paintTrunks(c);else c.drawImage(VAR('midNB','c3-nb',()=>LB.cacheLayer(W,H,paintTrunks,{k:DEC_T.k})),0,0,W,H)}
    else{const brk=!!o.branch;   /* branche maîtresse cassée : calque sans sa partie extérieure (construit au premier besoin), puis la branche en direct */
      lay(brk?VAR('midBr','c3-br',()=>LB.cacheLayer(W,H,cc=>{paintTower(cc);paintTrunks(cc,true)},{k:DEC_T.k})):L.mid,cc=>{paintTower(cc);paintTrunks(cc,brk)},0,0,W,H);if(brk)o.branch(c,t);bell2(c,t);
      /* seul le pied de la tour faiblit en vert, au pas de la berceuse */
      const b=Math.pow(.5+.5*Math.sin(t*TAU/DEC_T.berceuse),2);c.fillStyle='rgba(185,207,90,'+(.05+.05*b)+')';c.beginPath();c.moveTo(TX-9*TK,TB);c.lineTo(TX-9*TK,TB-58*TK);c.quadraticCurveTo(TX,TB-74*TK,TX+9*TK,TB-58*TK);c.lineTo(TX+9*TK,TB);c.fill()}
    ROOTS.forEach(([x,y0,len],i)=>{const s=Math.sin(t*.55+i*1.4)*5,pts=[];for(let q=0;q<=10;q++){const u=q/10;pts.push([x+s*u*u+Math.sin(u*4+i)*4,y0+u*len])}
      const A=[],B=[];pts.forEach((p,q)=>{const w=(13-q*1.1)/2;A.push([p[0]-w,p[1]]);B.push([p[0]+w,p[1]])});poly(c,A.concat(B.reverse()),PAL.leaf[0]);
      c.strokeStyle=RIM(.18);c.lineWidth=1;c.beginPath();pts.forEach((p,q)=>{const w=(13-q*1.1)/2,X2=p[0]+(x<MOON[0]?w:-w);q?c.lineTo(X2,p[1]):c.moveTo(X2,p[1])});c.stroke()});
    const cf=[Math.sin(t*sw[1][0]+1.3)*sw[1][2],Math.sin(t*sw[1][1]+.7)*sw[1][3]];lay(L.can[1],cc=>paintCanopy(cc,1),cf[0],cf[1],W+40,230,-20);
    if(nb){if(live)paintGround(c);else c.drawImage(VAR('groundNB','c3-nb',()=>LB.cacheLayer(W,H-GY+6,cc=>{cc.translate(0,-(GY-6));paintGround(cc)},{k:DEC_T.k})),0,GY-6,W,H-GY+6)}
    else if(live){paintGround(c);paintOffer(c,o.noSonneur)}else c.drawImage(L.ground,0,GY-6,W,H-GY+6);
    /* veines des racines du sol : elles battent au pas de la berceuse */
    VEINS.forEach((pts,i)=>{const pu=Math.pow(.5+.5*Math.sin(t*TAU/DEC_T.pas-i*.7),3),u=(pts[pts.length-1][1]-GY)/(H-GY);c.strokeStyle='rgba('+PAL.vein+','+(.08+.32*pu)+')';c.lineWidth=1.3+u;c.lineCap='round';c.beginPath();pts.forEach((p,j)=>j?c.lineTo(p[0],p[1]-1):c.moveTo(p[0],p[1]-1));c.stroke()});
    if(!nb){
      const fh=.85+.15*Math.sin(t*7.3);c.globalAlpha=.55*fh;c.drawImage(L.warm,HOLLOW[0]-60,HOLLOW[1]-70,120,110);c.globalAlpha=1;
      CANDLES.forEach(([x,y],i)=>{const f=.75+.25*Math.sin(t*9+i*2.3);c.globalAlpha=.6*f;c.drawImage(L.warm,x-16,y-32,32,32);c.globalAlpha=1;
        c.fillStyle='rgba(255,226,150,'+f+')';c.beginPath();c.ellipse(x,y-18,1.8,4*f,Math.sin(t*5+i)*.15,0,TAU);c.fill();c.fillStyle='#fffbe6';c.fillRect(x-.5,y-19,1,2)});
      /* cortège : trois villageois (dessin du jeu, 26-fx.js), bougie à la main, qui montent vers la tour */
      if(!o.noCortege)cortege2(c,t);
      /* notes de lumière du Sonneur, au pas de la berceuse */
      if(!o.noSonneur)for(let n=0;n<5;n++){const u=((t/DEC_T.berceuse)+n*.2)%1,nx=912+Math.sin(u*6+n)*19,ny=GY+52-61-u*95;c.fillStyle='rgba(234,244,186,'+(.75*(1-u))+')';c.beginPath();c.ellipse(nx,ny,4.4,3.1,-.5,0,TAU);c.fill();c.fillRect(nx+3.2,ny-15,1.6,15)}
    }
    /* air : poussières dans le clair de lune, quelques lucioles, feuilles qui tombent */
    const r=rng(99);for(let i=0;i<34;i++){const px=(r()*W+t*(4+r()*8))%W,py=(r()*GY+Math.sin(t*.7+i)*14+H)%GY,near=Math.max(0,1-Math.hypot(px-MOON[0],py-MOON[1])/420),ff=i%7===0;
      c.fillStyle=ff?'rgba(255,206,120,'+(.35+.4*Math.sin(t*2+i))+')':'rgba(226,230,180,'+(.1+.4*near)+')';c.fillRect(px,py,ff?2.2:1.4,ff?2.2:1.4)}
    for(let i=0;i<7;i++){const s=rng(300+i),x0=s()*W,sp=12+s()*10,u=((t*sp/600)+s())%1,x=x0+Math.sin(t*.9+i)*30+u*60,y=u*(GY+60)-30,a=t*2+i;
      c.save();c.translate(x%W,y);c.rotate(Math.sin(a)*1.2);c.fillStyle=i%2?PAL.leaf[2]:'#4a6040';c.beginPath();c.ellipse(0,0,4,1.8,0,0,TAU);c.fill();c.restore()}
    if(!o.noCortege){fire2(c,t);lowMist2(c,t)}if(!o.noVig)c.drawImage(L.vig,0,0,W,H);
    return GY}
  /* ---------- vie du fond : cloche, cortège en profondeur, lucioles, brume basse (planche validée docs/planches/c3-profondeur.html) ---------- */
  /* cloche (planche validée planches/c3-cloche.html, 16 déc.) : silhouette et plans du C1, laiton désaturé, liseré côté lune, aucun halo ;
     le battant pend dans la bouche, borné par la paroi, il frappe la lèvre ; la sonnerie (ages des coups, en s) vient de DEC.ringBell */
  const CL_P=new Path2D('M-24 14Q-34 40 -40 72Q-46 90 -62 102H62Q46 90 40 72Q34 40 24 14Q0 4 -24 14Z'),CL_O=new Path2D('M-62 14H-18Q-30 60 -34 104H-62Z');
  const BL=DEC_T.vie.cloche,BS={th:0,w:0,t:null,hit:-9},BRG={ages:null,ts:0};
  const ringAng=a=>{let s=0;for(const u of a)if(u>0)s+=BL.amp*Math.exp(-u*BL.decay)*Math.sin(u*BL.om);return s};
  function bell2(c,t){const V=DEC_T.vie.bell,live=BRG.ages&&performance.now()-BRG.ts<120,ag=live?BRG.ages:[],p=TP(TX,-152),
      ang=tt=>Math.sin(tt*V[0])*V[1]+Math.sin(tt*V[2]+1)*V[3]+(live?ringAng(ag.map(u=>u+tt-t)):0),a=ang(t);
    if(BS.t==null||t<BS.t||t-BS.t>.25){BS.th=a;BS.w=0;BS.t=t}
    for(let n=Math.ceil((t-BS.t)/BL.dt);n>0;n--){const t1=BS.t+BL.dt,a1=ang(t1),da=(ang(t1+.002)-a1)/.002;BS.w+=(-BL.g*BS.th-BL.damp*BS.w)*BL.dt;BS.th+=BS.w*BL.dt;
      const r=BS.th-a1;if(Math.abs(r)>BL.rmax){const sg=Math.sign(r),vr=BS.w-da;if(vr*sg>0){if(Math.abs(vr)>.9)BS.hit=t1;BS.w=da-vr*.35}BS.th=a1+sg*BL.rmax}BS.t=t1}
    const rel=Math.max(-BL.rmax,Math.min(BL.rmax,BS.th-a));
    c.save();c.translate(p[0],p[1]+BL.dy);c.rotate(a);c.scale(.36,.36);
    c.fillStyle='#0b130f';c.fillRect(-5,-6,10,22);c.fillStyle='rgba(232,226,170,.35)';c.fillRect(2,-6,2,22);
    const g=c.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#2e2a16');g.addColorStop(.5,'#6a5e2e');g.addColorStop(.8,'#a39348');g.addColorStop(1,'#c9bd78');c.fillStyle=g;c.fill(CL_P);
    c.save();c.clip(CL_P);c.fillStyle='rgba(6,10,6,.5)';c.fill(CL_O);c.fillStyle='rgba(36,30,12,.6)';c.fillRect(-62,66,124,5);c.fillStyle='rgba(232,226,170,.4)';c.fillRect(-62,86,124,3);
    c.strokeStyle='rgba(232,226,170,.6)';c.lineWidth=2.2;c.stroke(new Path2D('M40 20Q44 60 56 98'));c.restore();
    c.strokeStyle='#2a2512';c.lineWidth=2;c.beginPath();c.arc(0,46,8,0,6.2832);c.stroke();
    c.fillStyle='#07100c';c.beginPath();c.ellipse(0,102,60,8,0,0,6.2832);c.fill();
    const bx=Math.sin(rel)*66,by=36+Math.cos(rel)*66;
    c.save();c.beginPath();c.ellipse(0,102,60,8,0,0,6.2832);c.clip();c.strokeStyle='#3c3a22';c.lineWidth=3;c.beginPath();c.moveTo(0,36);c.lineTo(bx,by);c.stroke();c.restore();
    c.strokeStyle='#d6cb8c';c.lineWidth=3;c.beginPath();c.moveTo(-62,102);c.lineTo(62,102);c.stroke();
    c.fillStyle='#4a4422';c.beginPath();c.arc(bx,by+4,8,0,6.2832);c.fill();c.fillStyle='#a39348';c.beginPath();c.arc(bx+2.5,by+1.5,3.2,0,6.2832);c.fill();
    c.restore();
    /* sonnerie : ondes fines autour de la cloche seulement */
    for(const u of ag)for(let i=0;i<2;i++){const q=(u-i*.2)/1;if(q>0&&q<1){c.strokeStyle='rgba(226,220,160,'+(.7*(1-q))+')';c.lineWidth=1.2;c.beginPath();c.ellipse(p[0],p[1]+BL.dy+12,22+q*40,30+q*50,0,0,6.2832);c.stroke()}}}
  /* cortège : villageois du jeu (26-fx.js) sur le chemin dallé, loin du combat ; échelle selon la distance, grisés par la brume */
  const pathX=y=>{const u=(y-GY)/(H-GY);return[TX-26+(210-TX+26)*u,TX+26+(430-TX-26)*u]};
  let vOff=null,vCtx=null;
  function cortege2(c,t){const C=DEC_T.vie.cort;if(!vOff){vOff=document.createElement('canvas');vOff.width=240;vOff.height=240;vCtx=vOff.getContext('2d')}
    for(let i=0;i<C.n;i++){const u=((t*C.v+i/C.n)%1),y=lerp(C.y0,GY+2,u),s=C.s0+C.ds*(y-GY),v=(y-GY)/(C.y0-GY),[a,b]=pathX(y),x=a+(b-a)*C.lane[i%C.lane.length];
      vCtx.setTransform(1,0,0,1,0,0);vCtx.clearRect(0,0,240,240);vCtx.save();vCtx.translate(120,220);villageois(vCtx,0,0,s,t+i*2,{ph:t*4+i*1.3,k:i});vCtx.restore();
      vCtx.globalCompositeOperation='source-atop';vCtx.fillStyle='rgba(56,84,68,'+(.62*(1-Math.min(1,Math.max(0,v))))+')';vCtx.fillRect(0,0,240,240);vCtx.globalCompositeOperation='source-over';
      c.save();c.globalAlpha=Math.min(1,u*6,(1-u)*7);c.translate(x,y);c.scale(-1,1);c.drawImage(vOff,-120,-220);c.restore()}}
  /* lucioles : petites lumières chaudes au ras du champ et de la lisière (sprite L.warm) */
  function fire2(c,t){for(let i=0;i<DEC_T.vie.luc;i++){const r=rng(500+i),x=(r()*W+Math.sin(t*(.25+r()*.2)+i*2)*46+t*(2+r()*3))%W,y=GY-50+r()*(H-GY+30)+Math.sin(t*(.6+r()*.5)+i)*10,bl=Math.max(0,Math.sin(t*(.9+r()*.8)+i*1.9)),z=.55+.6*(y-GY+50)/(H-GY+80);
    c.globalAlpha=.75*bl;c.drawImage(L.warm,x-9*z,y-9*z,18*z,18*z);c.globalAlpha=bl;c.fillStyle='rgba(255,240,170,.95)';c.fillRect(x-.8,y-.8,1.6*z,1.6*z)}c.globalAlpha=1}
  /* brume basse qui glisse devant le pied de la tour et le chemin (sprite L.mist, aucune lueur) */
  function lowMist2(c,t){const B=DEC_T.vie.brume;for(let k=0;k<6;k++){const x=((k*230+t*(B[0]+k%B[1]*3))%1400)-220,y=GY+8+Math.sin(t*.2+k)*6+(k%2)*14;c.globalAlpha=.2;c.drawImage(L.mist,x-180,y-34,360,72)}c.globalAlpha=1}
  return{draw,front:c=>{if(!L)build();c.drawImage(L.vig,0,0,W,H)},ringBell:a=>{BRG.ages=a;BRG.ts=performance.now()},RIM,MOON,TX,TP};
})();
function decor(x,W,H,t,o){return DEC.draw(x,t,o)}
/* ---------- la branche maîtresse du grand arbre (contre de décor, principe du creuset du C1 ; planche validée docs/planches/c3-contres.html v3, 13 déc. 2026) ----------
   Entière, elle est dans le calque fixe (paintTrunks). Cassée, le calque perd sa partie extérieure et BRANCH la peint en aplats, comme le calque.
   État posé par la scène à chaque image (BRANCH.set) : 'fendue' (rage 1 de la P2 : elle pivote sur la fourche et pend, a = angle) ;
   'tombe' (rage 2 en Difficile, ultime en Facile et Normal : f = chute 0 à 1, a0 = angle de départ, puis elle reste couchée devant la masse) ;
   'sol' (P3 : moignon sur l'arbre, branche couchée au pied du grand arbre, derrière le boss). back = crochet o.branch du décor ; front, ground : dessinés par la scène. */
const BRANCH=(()=>{const COL='#0a110d',RIM=a=>DEC.RIM(a),TAU2=Math.PI*2,lp=(a,b,u)=>a+(b-a)*u;
  const OUT=[[790,104],[742,92],[700,84],[664,70],[640,56]],SUBO=[[[[742,92],[726,112],[716,128]],5,1.2],[[[700,84],[684,66],[676,50]],4,1]];
  const PIV=[790,104],HANG=-1.885,LIE=HANG+1.571;   /* fourche ; angle où la partie cassée pend droit ; angle couché */
  const rot=(p,a,o)=>{const x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*Math.cos(a)-y*Math.sin(a),o[1]+x*Math.sin(a)+y*Math.cos(a)]};
  function br(c,pts,w0,w1,rimA,col){const N=pts.length,A=[],B=[];for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(N-1))/2;A.push([pts[i][0]-dy/l*w,pts[i][1]+dx/l*w]);B.push([pts[i][0]+dy/l*w,pts[i][1]-dx/l*w])}
    c.fillStyle=col||COL;c.beginPath();A.concat(B.reverse()).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
    c.strokeStyle=RIM(rimA==null?.22:rimA);c.lineWidth=1.1;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
  /* la partie extérieure, placée par f(p) : bout cassé à vif, touffes de feuillage au bout des rameaux */
  function outer(c,f,rimA,col){br(c,OUT.map(f),15,5,rimA,col);SUBO.forEach(([P,a,b])=>br(c,P.map(f),a+1.5,b+.5,rimA,col));
    const a=f(OUT[0]),b=f(OUT[1]),an=Math.atan2(a[1]-b[1],a[0]-b[0]);c.save();c.translate(a[0],a[1]);c.rotate(an);c.fillStyle='#8a7f61';c.beginPath();c.moveTo(-2,-7);c.lineTo(9,-4);c.lineTo(4,-1);c.lineTo(12,2);c.lineTo(3,4);c.lineTo(8,7);c.lineTo(-2,7);c.closePath();c.fill();c.restore();
    [[OUT[4],13],[SUBO[0][0][2],9],[SUBO[1][0][2],10],[OUT[3],8]].forEach(([p,r],i)=>{const q=f(p);c.fillStyle=i%2?'#15281e':'#0e1c15';c.beginPath();c.ellipse(q[0],q[1],r*1.3,r,i,0,TAU2);c.fill();c.fillStyle='#284030';c.beginPath();c.ellipse(q[0]-2,q[1]-3,r*.8,r*.5,i,0,TAU2);c.fill()})}
  /* fibres d'écorce qui la retiennent encore à la fourche */
  function fibres(c,a){const P=rot(OUT[1],a,PIV);for(let i=0;i<4;i++){const s=(i-1.5)*3,m=[(PIV[0]+P[0])/2+s*2,(PIV[1]+P[1])/2+10+i*2];c.strokeStyle=i%2?'#1b2a22':COL;c.lineWidth=2.2-i*.3;c.beginPath();c.moveTo(PIV[0]+s,PIV[1]+2);c.quadraticCurveTo(m[0],m[1],P[0]+s*.6,P[1]);c.stroke()}}
  const scar=c=>{c.fillStyle='#8a7f61';c.beginPath();c.ellipse(PIV[0]-4,PIV[1]+2,5,3.4,.4,0,TAU2);c.fill()};   /* la cassure : bois clair à vif */
  const st={k:'entier'};
  const ezc=u=>1-Math.pow(1-Math.max(0,Math.min(1,u)),3);
  /* chute : les fibres cèdent ; elle tombe en tournant (le bas balaie sa tête), puis se couche au sol devant la masse */
  function fallP(p,f,a0){const e=f*f,TP=[lp(PIV[0],812,f),lp(PIV[1],490,e)],a=a0+(LIE-a0)*ezc(f*1.2)+(f>.92?Math.sin((f-.92)*60)*.02*(1-f)*12:0),r=rot(p,a,PIV);return[r[0]-PIV[0]+TP[0],r[1]-PIV[1]+TP[1]]}
  const a0=()=>st.a0==null?HANG:st.a0;
  /* le crochet du décor (après le calque fixe) */
  function back(c){if(st.k==='fendue'){const a=st.a||0;fibres(c,a);outer(c,p=>rot(p,a,PIV));scar(c)}
    else if(st.k==='tombe'){if((st.f||0)<.08&&a0()<-1)fibres(c,a0());scar(c)}
    else if(st.k==='sol')scar(c)}
  /* tombée : dessinée par la scène après le boss (devant la masse) */
  function front(c){if(st.k!=='tombe')return;const f=st.f||0;outer(c,p=>fallP(p,f,a0()),.45,f>.6?'#2a2419':COL)}
  /* P3 : couchée au pied du grand arbre, en partie derrière le boss (dessinée après le décor, avant lui) */
  function ground(c){if(st.k!=='sol')return;const f=p=>{const q=rot(p,LIE-.04,PIV);return[q[0]-PIV[0]+958,q[1]-PIV[1]+486]};
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(880,490,90,6,0,0,TAU2);c.fill();outer(c,f,.7,'#4d4433')}
  return{st,back,front,ground,PIV,HANG,set:o=>{for(const k in st)delete st[k];Object.assign(st,o)},broken:()=>st.k!=='entier'}})();
const hx=230,GYc=432,HY=470,SX=750,HEART=[SX,250];
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=u=>1-Math.pow(1-cl(u,0,1),3),pr=(T,a,b)=>cl((T-a)/(b-a),0,1);
