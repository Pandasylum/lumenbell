/* ---------- DA du C3 : pièces validées du décor (le paysage lui-même : 13-decor.js ; égarés : 24-p1-boss.js ; villageois, sorts, contres : 26-fx.js) ----------
   Décor du Bois-Sourd dans la DA du C1 (planches validées docs/planches/c3-decor-c1.html, 7 déc. 2026, puis docs/planches/c3-decors-vivants.html, 19 déc. 2026 ;
   décisions docs/decisions/2026-12-07-c3-decor-da-c1.md et 2026-12-19-decors-c3-vivants.md).
   Ici : la palette, le pinceau, la voûte de feuillage, les offrandes et le Sonneur, la cloche de la tour et son battant, les lucioles, la vignette, la branche maîtresse (BRANCH).
   decor(x,W,H,t,o) dessine le paysage (DV, 13-decor.js) : o.noBoss (menu) retire la tour, les offrandes, le cortège et le Sonneur. Renvoie la ligne de sol GY.
   Options de scène (menu, intro, outro ; planche validée docs/planches/c3-cine-da.html) : o.far(c,t) dessine derrière la forêt, dans la brume ;
   o.back(c,t) devant la forêt, derrière la tour et les troncs ; o.noCortege, o.noSonneur (le Sonneur peint et ses notes) ; o.noVig retire la
   vignette, que DEC.front(c) pose après les personnages. o.branch(c,t) : la branche maîtresse est cassée (BRANCH, plus bas) ; le calque fixe la perd et o.branch la peint. DEC.RIM, MOON, TX, TP : liseré, lune et tour, pour les scènes. */
const rng=LB.da.rn;   /* générateur à graine commun (shared/js/22-da-kit.js) */
const DEC_T={k:LB.coarse?1.5:2,zoom:1.3,
  vie:{bell:[1.15,.075,2.7,.018],cloche:{amp:.4,decay:.55,om:3.1,g:26,damp:.35,rmax:.62,dt:1/240,dy:-4},luc:12}};   /* cloche [pas, amplitude, 2e pas, 2e amplitude] et son battant (planche validée planches/c3-cloche.html), lucioles ; le reste de la vie du décor : DV_T (13-decor.js) */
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
  /* géométrie partagée entre calques et effets en direct */
  const MOON=[708,182,118];
  const TX=451,TB=430,TK=2.1;                       /* tour des Racines (dessin de la planche DA validée, échelle 2,1 ; cloche en TOWER de 28-p1-render.js) */
  const TP=(x,y)=>[TX+(x-TX)*TK,TB+y*TK];
  const CANDLES=[[872,452],[896,446],[921,449],[944,455],[858,466],[934,470],[905,462]];

  /* voûte : masses de feuillage en paliers (le même tracé décalé : bord éclairé près de la lune, ton moyen, masse sombre), pinceau */
  const CANOPY=[[81,['#0e1c15','#15281e','#284030','#3a5440'],[[-20,400,30,92],[360,630,-14,40],[770,990,26,112]]],
                [91,PAL.leaf,[[-40,290,10,78],[860,1000,4,86]]]];
  function paintCanopy(c,n){const [seed,cols,sp0]=CANOPY[n],r=rng(seed),edge=[],body=new Path2D(),AX=LB.ailes.X;
    /* ailes (LB.ailes, paysage sur téléphone) : la voûte se prolonge au-dessus des bois des ailes */
    const spans=AX?sp0.concat(n?[[-40-AX,-20,6,74],[980,W+40+AX,8,80]]:[[-30-AX,-10,22,86],[970,W+30+AX,24,100]]):sp0;
    spans.forEach(([x0,x1,y0,dep])=>{let x=x0;const pts=[];while(x<x1){const st=16+r()*30,u=(x-x0)/(x1-x0),env=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(.04,u))),.5);pts.push([x,y0+dep*env*(.5+r()*.7),st]);x+=st}
      body.moveTo(x0,-40);body.lineTo(x0,pts[0][1]);pts.forEach(([x,y,st],i)=>{const ny=i<pts.length-1?pts[i+1][1]:y;body.quadraticCurveTo(x+st*.25,y+st*.5,x+st*.5,(y+ny)/2+st*.32);body.quadraticCurveTo(x+st*.75,ny+st*.45,x+st,ny);edge.push([x+st*.5,(y+ny)/2+st*.32])});body.lineTo(x,-40);body.closePath();
      for(let i=0;i<Math.round((x1-x0)/90);i++){const e=pts[(r()*pts.length)|0],w=14+r()*20,h=18+r()*30,cx=e[0]+e[2]*.5;body.moveTo(cx-w,e[1]+4);body.quadraticCurveTo(cx-w*.9,e[1]+h*.8,cx-w*.3,e[1]+h*.75);body.quadraticCurveTo(cx,e[1]+h*1.15,cx+w*.35,e[1]+h*.7);body.quadraticCurveTo(cx+w*.95,e[1]+h*.7,cx+w,e[1]+4);body.closePath()}});
    c.save();c.beginPath();c.arc(MOON[0],MOON[1],470,0,TAU);c.clip();c.translate(0,7);c.fillStyle=cols[2];c.fill(body);c.restore();
    c.save();c.translate(0,3.5);c.fillStyle=cols[1];c.fill(body);c.restore();
    c.fillStyle=cols[0];c.fill(body);
    brush(c,body,[-30-AX,-30,W+60+2*AX,260],420,cols[1],seed+3,.5,13,3);
    brush(c,body,[-30-AX,-30,W+60+2*AX,260],160,'rgba(0,0,0,.5)',seed+4,-.7,10,3);
    edge.forEach(e=>{const l=Math.hypot(MOON[0]-e[0],MOON[1]-e[1]);if(l<400&&r()<.55){c.fillStyle=cols[3];c.beginPath();c.ellipse(e[0]+(MOON[0]>e[0]?3:-3),e[1]+4,4+r()*5,1.6+r()*1.4,(r()-.5)*.6,0,TAU);c.fill()}});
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
  /* vignette posée pixel pour pixel : sur l'arène (#c), au repère du combat (sans secousse ni caméra), elle est copiée une fois à la finesse de l'écran
     (même image, étirée sur les ailes comme LB.ailes le fait) puis posée telle quelle chaque image ; sinon, le calque d'avant. Libérée hors des combats (LB.mem). */
  let VD=null;LB.mem.set('c3-vig',{uses:['p1','p2','p3'],free:()=>{if(VD)LB.mem.zero(VD.e);VD=null}});
  function front(c){if(!L)build();if(!vigDev(c))c.drawImage(L.vig,0,0,W,H)}
  function vigDev(c){const cv=c.canvas;if(!cv||cv!==LB.$('c'))return false;const m=c.getTransform(),u=cv.width/W,E=LB.ailes.E||0;
    if(Math.abs(m.b)>1e-6||Math.abs(m.c)>1e-6||Math.abs(m.e)>1e-4||Math.abs(m.f)>1e-4||Math.abs(m.a/u-1)>1e-5||Math.abs(m.d/u-1)>1e-5)return false;   /* getTransform rend des flottants simples */
    const cw=LB.ailes.rw(cv),ch=cv.height,sig=u+','+E+','+cw+','+ch;LB.mem.use('c3-vig');
    if(!VD||VD.sig!==sig){if(VD)LB.mem.zero(VD.e);const e=document.createElement('canvas');e.width=cw;e.height=ch;const x=e.getContext('2d');
      x.setTransform(m.a,0,0,m.d,E*u,0);if(E)x.drawImage(L.vig,-E,0,W+2*E,H);else x.drawImage(L.vig,0,0,W,H);VD={e,sig}}
    c.save();LB.ailes.raw(c);c.drawImage(VD.e,0,0);c.restore();return true}

  let L=null;
  function build(){L={
    vig:LB.cacheLayer(W,H,paintVig,{k:.5}),
    warm:LB.cacheLayer(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+PAL.warm+',1)');g.addColorStop(.4,'rgba('+PAL.warm+',.35)');g.addColorStop(1,'rgba('+PAL.warm+',0)');c.fillStyle=g;c.fillRect(0,0,64,64)},{k:1})}}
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
  /* lucioles : petites lumières chaudes au ras du champ et de la lisière (sprite L.warm) */
  function fire2(c,t){for(let i=0;i<DEC_T.vie.luc;i++){const r=rng(500+i),x=(r()*W+Math.sin(t*(.25+r()*.2)+i*2)*46+t*(2+r()*3))%W,y=GY-50+r()*(H-GY+30)+Math.sin(t*(.6+r()*.5)+i)*10,bl=Math.max(0,Math.sin(t*(.9+r()*.8)+i*1.9)),z=.55+.6*(y-GY+50)/(H-GY+80);
    c.globalAlpha=.75*bl;c.drawImage(L.warm,x-9*z,y-9*z,18*z,18*z);c.globalAlpha=bl;c.fillStyle='rgba(255,240,170,.95)';c.fillRect(x-.8,y-.8,1.6*z,1.6*z)}c.globalAlpha=1}
  return{kit:{bell2,fire2,paintCanopy,paintOffer},draw:(c,t,o)=>DV.draw(c,t,o),front,warm:()=>{if(!L)build();return L.warm},ringBell:a=>{BRG.ages=a;BRG.ts=performance.now();DV.ring(a)},RIM,MOON,TX,TP};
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
