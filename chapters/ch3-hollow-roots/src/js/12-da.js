/* ---------- DA du C3 : entrée du décor (le paysage lui-même : 13-decor.js ; villageois et Sonneur du décor : 14-villageois.js ; égarés : 24-p1-boss.js ; sorts, contres : 26-fx.js) ----------
   Ici : la cloche de la tour et son battant, la lueur chaude, les repères de la lune et de la tour, la branche maîtresse (BRANCH).
   decor(x,W,H,t,o) dessine le paysage (DV) et renvoie la ligne de sol GY. Options (combat, intro, outro) : o.ph lumière forcée (4 = l'aube) ; o.cine dessine hors de l'arène ;
   o.far(c,t) derrière la forêt, dans la brume ; o.back(c,t) devant la forêt, derrière la tour et les troncs ; o.baie(c,t) dans la baie de la cloche ; o.cov lune couverte (0 à 1) ;
   o.lan force de la lanterne du Veilleur sur le décor ; o.nappes lumières posées sur les dalles ; o.luc:0 sans lucioles ; o.calme sans les traces du boss de la phase III ;
   o.noCortege, o.noSonneur ; o.noVig retire la vignette, que DEC.front(c) pose après les personnages. o.branch(c,t) : la branche maîtresse est cassée (BRANCH, plus bas) ;
   le calque fixe la perd et o.branch la peint. DEC.RIM, MOON, TX, TP : liseré, lune et tour, pour les scènes. */
/* générateur à graine commun (shared/js/22-da-kit.js) */
const DEC_T={vie:{bell:[1.15,.075,2.7,.018],cloche:{amp:.4,decay:.55,om:3.1,g:26,damp:.35,rmax:.62,dt:1/240,dy:-4}}};   /* cloche [pas, amplitude, 2e pas, 2e amplitude] et son battant (planche validée planches/c3-cloche.html) ; le reste de la vie du décor : DV_T (13-decor.js) */
const DEC=(()=>{
  const RIM=a=>'rgba(214,214,160,'+a+')';   /* liseré de lune des boss et des effets */
  /* géométrie partagée entre calques et effets en direct */
  const MOON=[708,182,118];
  const TX=451,TB=430,TK=2.1;                       /* tour des Racines (dessin de la planche DA validée, échelle 2,1 ; cloche en TOWER de 28-p1-render.js) */
  const TP=(x,y)=>[TX+(x-TX)*TK,TB+y*TK];
  /* lueur chaude en petit sprite (bougies, lucioles, lanterne de la tour) */
  let WM=null;const warm=()=>WM||(WM=LB.cacheLayer(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,186,98,1)');g.addColorStop(.4,'rgba(255,186,98,.35)');g.addColorStop(1,'rgba(255,186,98,0)');c.fillStyle=g;c.fillRect(0,0,64,64)},{k:1}));
  /* cloche (planche validée planches/c3-cloche.html, 16 déc.) : silhouette et plans du C1, laiton désaturé, liseré côté lune, aucun halo ;
     le battant pend dans la bouche, borné par la paroi, il frappe la lèvre ; la sonnerie (ages des coups, en s) vient de DEC.ringBell */
  const CL_P=new Path2D('M-24 14Q-34 40 -40 72Q-46 90 -62 102H62Q46 90 40 72Q34 40 24 14Q0 4 -24 14Z'),CL_O=new Path2D('M-62 14H-18Q-30 60 -34 104H-62Z');
  const BL=DEC_T.vie.cloche,BS={th:0,w:0,t:null,hit:-9},BRG={ages:null,ts:0};
  const ringAng=a=>{let s=0;for(const u of a)if(u>0)s+=BL.amp*Math.exp(-u*BL.decay)*Math.sin(u*BL.om);return s};
  let JOUG=null;   /* la poutre et ses colliers : cuits une fois, ils ne bougent pas */
  function bell2(c,t){if(LB.prep.actif())return;   /* préparation : son battant garde son élan */
    const V=DEC_T.vie.bell,live=BRG.ages&&performance.now()-BRG.ts<120,ag=live?BRG.ages:[],p=TP(TX,-152),
      ang=tt=>Math.sin(tt*V[0])*V[1]+Math.sin(tt*V[2]+1)*V[3]+(live?ringAng(ag.map(u=>u+tt-t)):0),a=ang(t);
    if(BS.t==null||t<BS.t||t-BS.t>.25){BS.th=a;BS.w=0;BS.t=t}
    for(let n=Math.ceil((t-BS.t)/BL.dt);n>0;n--){const t1=BS.t+BL.dt,a1=ang(t1),da=(ang(t1+.002)-a1)/.002;BS.w+=(-BL.g*BS.th-BL.damp*BS.w)*BL.dt;BS.th+=BS.w*BL.dt;
      const r=BS.th-a1;if(Math.abs(r)>BL.rmax){const sg=Math.sign(r),vr=BS.w-da;if(vr*sg>0){if(Math.abs(vr)>.9)BS.hit=t1;BS.w=da-vr*.35}BS.th=a1+sg*BL.rmax}BS.t=t1}
    const rel=Math.max(-BL.rmax,Math.min(BL.rmax,BS.th-a));
    c.save();c.translate(p[0],p[1]+BL.dy);c.scale(.36,.36);
    /* le joug : une poutre scellée d'un piédroit à l'autre, vue d'un peu dessous ; deux colliers de fer la prennent */
    JOUG=JOUG||LB.cacheLayer(128,26,c=>{c.translate(64,22);
    c.fillStyle='#1a1610';c.fillRect(-64,-19,128,18);c.fillStyle='#4d3d26';c.fillRect(-64,-19,128,12);c.fillStyle='#6b5836';c.fillRect(-64,-19,128,3.4);c.fillStyle='rgba(20,16,10,.5)';c.fillRect(-44,-12,26,1.4);c.fillRect(16,-14,34,1.3);
    for(const x of[-13,13]){c.fillStyle='#1c282b';c.fillRect(x-4,-21,8,23);c.fillStyle='#6f8a84';c.fillRect(x+1.2,-21,1.8,20)}
    },{k:3});c.drawImage(JOUG,-64,-22,128,26);
    c.rotate(a);/* les brides et les trois anses : la cloche tient à son joug, elle se balance autour de lui */
    c.lineCap='round';c.strokeStyle='#1c282b';c.lineWidth=4;c.beginPath();for(const x of[-13,13]){c.moveTo(x,-3);c.lineTo(x*.72,9)}c.stroke();
    const an=L=>{c.beginPath();for(const x of L){c.moveTo(x-7,15);c.arc(x,15,7,Math.PI,6.2832)}c.stroke()};c.lineWidth=5.6;c.strokeStyle='#2a2512';an([-9,0,9]);c.lineWidth=2.6;c.strokeStyle='#7d6f36';an([-9,0]);c.strokeStyle='#b0a052';an([9]);c.lineCap='butt';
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
  return{bell2,draw:(c,t,o)=>DV.draw(c,t,o),front:c=>DV.front(c),warm,ringBell:a=>{if(LB.prep.actif())return;BRG.ages=a;BRG.ts=performance.now();DV.ring(a)},RIM,MOON,TX,TP,envol:t=>DV.envol(t)};
})();
function decor(x,W,H,t,o){return DEC.draw(x,t,o)}
/* ---------- la branche maîtresse du grand arbre (contre de décor, principe du creuset du C1 ; planche validée docs/planches/c3-contres.html v3, 13 déc. 2026) ----------
   Entière, elle est dans le calque fixe (paintTrees). Cassée, le calque perd sa partie extérieure et BRANCH la peint en aplats, comme le calque.
   État posé par la scène à chaque image (BRANCH.set) : 'fendue' (rage 1 de la P2 : elle pivote sur la fourche et pend, a = angle) ;
   'tombe' (rage 2 en Difficile, ultime en Facile et Normal : f = chute 0 à 1, a0 = angle de départ, puis elle reste couchée devant la masse) ;
   'sol' (P3 : moignon sur l'arbre, branche couchée au pied du grand arbre, derrière le boss). back = crochet o.branch du décor ; front, ground : dessinés par la scène. */
const BRANCH=(()=>{const COL=()=>DV.pal().fg[0],RIM=a=>DEC.RIM(a),TAU2=Math.PI*2,lp=(a,b,u)=>a+(b-a)*u;
  const OUT=[[790,104],[742,92],[700,84],[664,70],[640,56]],SUBO=[[[[742,92],[726,112],[716,128]],5,1.2],[[[700,84],[684,66],[676,50]],4,1]];
  const PIV=[790,104],HANG=-1.885,LIE=HANG+1.571;   /* fourche ; angle où la partie cassée pend droit ; angle couché */
  const rot=(p,a,o)=>{const x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*Math.cos(a)-y*Math.sin(a),o[1]+x*Math.sin(a)+y*Math.cos(a)]};
  function br(c,pts,w0,w1,rimA,col){const N=pts.length,A=[],B=[];for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(N-1))/2;A.push([pts[i][0]-dy/l*w,pts[i][1]+dx/l*w]);B.push([pts[i][0]+dy/l*w,pts[i][1]-dx/l*w])}
    c.fillStyle=col||COL();c.beginPath();A.concat(B.reverse()).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
    c.strokeStyle=RIM(rimA==null?.22:rimA);c.lineWidth=1.1;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
  /* la partie extérieure, placée par f(p) : bout cassé à vif, touffes de feuillage au bout des rameaux */
  function outer(c,f,rimA,col){br(c,OUT.map(f),15,5,rimA,col);SUBO.forEach(([P,a,b])=>br(c,P.map(f),a+1.5,b+.5,rimA,col));
    const a=f(OUT[0]),b=f(OUT[1]),an=Math.atan2(a[1]-b[1],a[0]-b[0]);c.save();c.translate(a[0],a[1]);c.rotate(an);c.fillStyle='#8a7f61';c.beginPath();c.moveTo(-2,-7);c.lineTo(9,-4);c.lineTo(4,-1);c.lineTo(12,2);c.lineTo(3,4);c.lineTo(8,7);c.lineTo(-2,7);c.closePath();c.fill();c.restore();
    [[OUT[4],13],[SUBO[0][0][2],9],[SUBO[1][0][2],10],[OUT[3],8]].forEach(([p,r],i)=>{const q=f(p);c.fillStyle=i%2?'#15281e':'#0e1c15';c.beginPath();c.ellipse(q[0],q[1],r*1.3,r,i,0,TAU2);c.fill();c.fillStyle='#284030';c.beginPath();c.ellipse(q[0]-2,q[1]-3,r*.8,r*.5,i,0,TAU2);c.fill()})}
  /* fibres d'écorce qui la retiennent encore à la fourche */
  function fibres(c,a){const P=rot(OUT[1],a,PIV);for(let i=0;i<4;i++){const s=(i-1.5)*3,m=[(PIV[0]+P[0])/2+s*2,(PIV[1]+P[1])/2+10+i*2];c.strokeStyle=i%2?'#1b2a22':COL();c.lineWidth=2.2-i*.3;c.beginPath();c.moveTo(PIV[0]+s,PIV[1]+2);c.quadraticCurveTo(m[0],m[1],P[0]+s*.6,P[1]);c.stroke()}}
  const scar=c=>{c.fillStyle='#8a7f61';c.beginPath();c.ellipse(PIV[0]-4,PIV[1]+2,5,3.4,.4,0,TAU2);c.fill()};   /* la cassure : bois clair à vif */
  const st={k:'entier'};
  const ezc=u=>1-Math.pow(1-Math.max(0,Math.min(1,u)),3);
  /* chute : les fibres cèdent ; elle tombe en tournant (le bas balaie sa tête), puis se couche au sol devant la masse */
  function fallP(p,f,a0){const e=f*f,TP=[lp(PIV[0],812,f),lp(PIV[1],490,e)],a=a0+(LIE-a0)*ezc(f*1.2)+(f>.92?Math.sin((f-.92)*60)*.02*(1-f)*12:0),r=rot(p,a,PIV);return[r[0]-PIV[0]+TP[0],r[1]-PIV[1]+TP[1]]}
  const a0=()=>st.a0==null?HANG:st.a0;
  /* le crochet du décor (après le calque fixe) */
  function back(c){if(CF3.bra(c,outer,fibres,false)){scar(c);return}   /* rage 2 du chef : l'esprit la tient (29-contres-rages.js) */
    if(st.k==='fendue'){const a=st.a||0;fibres(c,a);outer(c,p=>rot(p,a,PIV));scar(c)}
    else if(st.k==='tombe'){if((st.f||0)<.08&&a0()<-1)fibres(c,a0());scar(c)}
    else if(st.k==='sol')scar(c)}
  /* tombée : dessinée par la scène après le boss (devant la masse) */
  function front(c){if(CF3.bra(c,outer,fibres,true)||st.k!=='tombe')return;const f=st.f||0;outer(c,p=>fallP(p,f,a0()),.45,f>.6?'#2a2419':COL())}
  /* P3 : couchée au pied du grand arbre, en partie derrière le boss (dessinée après le décor, avant lui) */
  function ground(c){if(st.k!=='sol')return;const f=p=>{const q=rot(p,LIE-.04,PIV);return[q[0]-PIV[0]+958,q[1]-PIV[1]+486]};
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(880,490,90,6,0,0,TAU2);c.fill();outer(c,f,.7,'#4d4433')}
  return{st,back,front,ground,PIV,HANG,set:o=>{for(const k in st)delete st[k];Object.assign(st,o)},broken:()=>st.k!=='entier'}})();
const hx=230,HY=470;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=u=>1-Math.pow(1-cl(u,0,1),3);
