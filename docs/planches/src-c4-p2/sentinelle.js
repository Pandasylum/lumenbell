/* ===== Planche C4 · P2 : la salle devant la porte des archives et la Sentinelle (planche seule, rien n'est codé en jeu) =====
   Rendu du C1 : aplats posés (clair, base, ombre) découpés dans chaque forme, touches au pinceau clippées, liseré clair du côté de la source
   (ici la lueur froide de la porte, derrière l'armure), une touche chaude seulement du côté de la lanterne du Veilleur. Tout le fixe est pré-rendu. */
const W=960,H=540,GY=410,PX=250,SX=660,TAU=Math.PI*2;
const cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},S01=(t,a,d)=>cl((t-a)/d),lerp=(a,b,u)=>a+(b-a)*u;
const rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const DA=LB.da;
const P2=d=>new Path2D(d);
const PP=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
const bbox=pts=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;pts.forEach(q=>{a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])});return[a,b,c-a,d-b]};
const line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const fillP=(c,pa,col)=>{c.fillStyle=col;c.fill(pa)};

/* palette : bleu-blanc pâle mat, jamais de blanc pur ; chaud = lanterne seule */
const PAL={
  steel:{l:'#5f7a93',b:'#2e4053',d:'#17212c',t1:'rgba(165,195,218,.16)',t2:'rgba(6,11,18,.38)',rim:'rgba(200,224,240,.6)'},
  steelFar:{l:'#45596d',b:'#243345',d:'#121a24',t1:'rgba(150,180,205,.12)',t2:'rgba(6,11,18,.4)',rim:'rgba(190,214,232,.4)'},
  tabard:{l:'#8ea3b4',b:'#6c8196',d:'#4b5f71',t1:'rgba(222,235,245,.22)',t2:'rgba(38,54,70,.3)',rim:'rgba(226,239,248,.65)'},
  cape:{l:'#2f4257',b:'#1b2837',d:'#0e1620',t1:'rgba(140,172,198,.14)',t2:'rgba(4,8,13,.36)',rim:'rgba(190,214,232,.42)'},
  ice:{l:'#a9c6d8',b:'#7194ac',d:'#47647b',t1:'rgba(232,243,250,.28)',t2:'rgba(38,60,78,.26)',rim:'rgba(232,244,252,.75)'},
  slab:{l:'#6f90a8',b:'#4a6b84',d:'#2d4659',t1:'rgba(225,239,248,.18)',t2:'rgba(20,36,50,.22)',rim:'rgba(225,240,250,.7)'},
  stone:{l:'#1e2b39',b:'#141e29',d:'#0c131b',t1:'rgba(130,160,186,.09)',t2:'rgba(3,6,10,.4)',rim:'rgba(170,200,222,.28)'},
  door:{l:'#1d2834',b:'#141c26',d:'#0b1118',t1:'rgba(130,160,186,.1)',t2:'rgba(3,6,10,.4)',rim:'rgba(180,210,230,.35)'}
};
const SNOW='#cfe0eb',VOID='#04070b',WARM='rgba(255,196,150,.24)',GIVRE='191,228,255';

/* aplats d'un volume : clair (haut-gauche), base, ombre (bas-droite), touches clippées, liseré froid à droite, touche chaude à gauche */
function tone(c,pa,bb,C,o){o=o||{};const lo=o.lo||[3,3],dk=o.dk||[-7,-6],big=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120];
  fillP(c,pa,C.l);c.save();c.clip(pa);
  c.save();c.translate(lo[0],lo[1]);fillP(c,pa,C.b);c.restore();
  const band=(dx,dy,col)=>{const q=new Path2D();q.rect(big[0],big[1],big[2],big[3]);q.addPath(pa,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};
  band(dk[0],dk[1],C.d);
  const n=o.n==null?Math.round(bb[2]*bb[3]/260):o.n,sd=o.seed||7;
  if(n>0){DA.brush(c,pa,bb,n,C.t1,sd,o.ang==null?-1.2:o.ang,o.len||14,o.w||2);DA.brush(c,pa,bb,Math.round(n*.7),C.t2,sd+31,(o.ang==null?-1.2:o.ang)+.3,(o.len||14)*.8,(o.w||2)*1.1)}
  if(o.rim!==false)band(-(o.rw||2.2),1,C.rim);
  if(o.warm)band(o.warm,0,WARM);
  c.restore()}

/* ---------- la salle des miroirs, derrière la porte de la terrasse (fin de la P1) : elle garde la porte des archives ---------- */
const WB=366;
const DOOR={x0:800,x1:928,top:170,gap:862};
const RO={x:398,y:200,R:150};
function archPath(x0,x1,top,bot){const m=(x0+x1)/2,h=(x1-x0)*.55;return P2(`M${x0} ${bot}L${x0} ${top+h}Q${x0} ${top+h*.2} ${m} ${top}Q${x1} ${top+h*.2} ${x1} ${top+h}L${x1} ${bot}Z`)}
/* statue d'un Veilleur gelé sur son socle : capuche, visière en T éteinte, sceptre et lanterne pleine de glace ; repère = pied du socle */
function statue(c,x,y,dir){c.save();c.translate(x,y);c.scale(dir,1);
  const ped=PP([[-40,0],[40,0],[36,-34],[-36,-34]]);tone(c,ped,[-40,-34,80,34],PAL.stone,{seed:x,n:10,rw:2.2,warm:-2});fillP(c,PP([[-44,-34],[44,-34],[44,-42],[-44,-42]]),'#1e2a38');line(c,[[-44,-42],[44,-42]],'rgba(186,214,232,.35)',1.4);
  c.translate(0,-42);const ST={l:'#4a5f73',b:'#33465a',d:'#1d2a38',t1:'rgba(180,206,226,.16)',t2:'rgba(6,10,16,.35)',rim:'rgba(200,224,240,.5)'};
  const cl_=P2('M-30 0Q-36 -60 -24 -104Q-16 -122 0 -128Q16 -124 24 -104Q32 -60 36 0Z');tone(c,cl_,[-36,-128,72,128],ST,{seed:x+1,ang:-1.5,len:22,rw:2.4,warm:-2});
  line(c,[[-8,-100],[-14,-6]],'rgba(6,10,16,.35)',3);line(c,[[10,-96],[14,-4]],'rgba(6,10,16,.3)',2.6);
  const tb=P2('M-6 -96L10 -96L12 -10L-8 -10Z');tone(c,tb,[-8,-96,20,86],{l:'#5d7389',b:'#485d72',d:'#33465a',t1:'rgba(200,220,236,.12)',t2:'rgba(6,10,16,.2)',rim:'rgba(200,224,240,.4)'},{n:6,rw:1.4});
  const hd=P2('M-20 -112Q-26 -142 -2 -152Q22 -152 28 -130Q32 -116 22 -106Q0 -100 -20 -112Z');tone(c,hd,[-26,-152,58,52],ST,{seed:x+2,n:8,rw:2.2,warm:-2});
  const fc=P2('M4 -112Q2 -132 14 -138Q24 -134 24 -118Q16 -108 4 -112Z');fillP(c,fc,'#10171f');fillP(c,P2('M8 -128L22 -129L22 -125L8 -124Z'),'#05080c');fillP(c,P2('M13 -126L17 -126L17 -115L13 -115Z'),'#05080c');
  line(c,[[30,0],[38,-150]],'#2a394a',4);line(c,[[29,0],[37,-150]],'rgba(186,214,232,.3)',1.2);
  const ln=PP([[30,-150],[46,-150],[45,-128],[31,-128]]);fillP(c,ln,'#2a394a');fillP(c,PP([[33,-147],[43,-147],[42,-131],[34,-131]]),'rgba(170,206,228,.7)');fillP(c,PP([[36,-145],[40,-140],[38,-133],[35,-139]]),'rgba(220,238,248,.9)');
  fillP(c,P2('M28 -150L48 -150L42 -158L34 -158Z'),'#2a394a');
  line(c,[[14,-60],[30,-70]],'#33465a',7);
  fillP(c,P2('M-22 -136Q-8 -156 12 -154Q26 -150 30 -136Q10 -146 -22 -130Z'),SNOW);fillP(c,P2('M-26 -100Q-20 -112 -6 -108Q-14 -104 -26 -96Z'),SNOW);fillP(c,P2('M28 -158Q38 -164 48 -158Z'),SNOW);
  for(const [xx,l] of [[-24,8],[-18,12],[26,9],[46,7]])fillP(c,PP([[xx-2,xx>20?-126:-102],[xx+2,xx>20?-126:-102],[xx,(xx>20?-126:-102)+l]]),'rgba(206,229,244,.8)');
  c.restore()}
function drawBG(c){
  const r=rn(11);
  /* mur du fond : assises de pierre comme la tour de la P1, plus sombres (intérieur) */
  c.fillStyle=DA.lg(c,0,0,0,WB,[[0,'#2c3a4a'],[.5,'#46586c'],[1,'#53667a']]);c.fillRect(0,0,W,WB);
  for(let y=WB,row=0;y>0;row++){const h=26+r()*6;y-=h;let x=-r()*60;while(x<W){const w=50+r()*60;c.globalAlpha=.55;c.fillStyle=['#5a6c80','#4c5e72','#617488','#485a6d'][(r()*4)|0];
      c.beginPath();c.roundRect(x+2,y+2,w-4,h-4,3);c.fill();c.globalAlpha=1;c.fillStyle='rgba(200,222,238,.1)';c.fillRect(x+4,y+3,w-10,1.2);x+=w}}
  DA.brush(c,null,[0,0,W,WB],420,'rgba(20,30,42,.22)',43,0,18,3);
  /* voûte : nervures et clé, dans l'ombre */
  fillP(c,P2('M0 0L960 0L960 54Q720 10 480 18Q240 10 0 54Z'),'#141c26');
  for(const [x0,x1] of [[226,548],[0,226],[548,960]].slice(1)){const m=(x0+x1)/2;line(c,[[x0,96],[x0+(m-x0)*.3,40],[m,22],[x1-(x1-m)*.3,40],[x1,96]],'rgba(3,6,10,.7)',9);line(c,[[x0+2,96],[x0+(m-x0)*.3+2,42],[m,25]],'rgba(170,200,222,.14)',1.6)}
  /* derrière la rosace de miroirs : la nuit et la grande lune (vues seulement quand les miroirs tombent) */
  {const rp=new Path2D();rp.arc(RO.x,RO.y,RO.R,0,TAU);c.save();c.clip(rp);
  c.fillStyle=DA.lg(c,0,RO.y-RO.R,0,RO.y+RO.R,[[0,'#0b1424'],[1,'#22344e']]);c.fillRect(0,0,W,H);DA.stars(c,0,40,360,4,.7);
  const m=new Path2D();m.arc(RO.x+10,RO.y-6,104,0,TAU);fillP(c,m,'#c6d6e1');c.save();c.clip(m);fillP(c,P2(`M200 ${RO.y+20}Q${RO.x} ${RO.y+64} 600 ${RO.y+6}L600 400L200 400Z`),'#aabfce');fillP(c,P2(`M200 ${RO.y-66}Q${RO.x} ${RO.y-50} 600 ${RO.y-76}L600 0L200 0Z`),'#d7e3eb');
  DA.brush(c,m,[RO.x-94,RO.y-110,208,208],70,'rgba(96,120,146,.2)',9,0,40,6);c.restore();
  fillP(c,P2(`M240 300Q300 262 360 290Q420 258 480 286Q520 270 560 290L560 400L240 400Z`),'#2a3d55');fillP(c,P2(`M240 330Q320 310 400 324Q470 312 560 326L560 400L240 400Z`),'#1e2e43');
  c.restore()}
  /* statues de Veilleurs gelées de part et d'autre de la salle */
  statue(c,108,WB,1);
  /* pilier : base, fût arrondi, chapiteau */
  for(const x of [196,756]){const w=30;fillP(c,PP([[x-8,WB],[x+w+8,WB],[x+w+6,WB-12],[x-6,WB-12]]),'#1a2533');line(c,[[x-6,WB-12],[x+w+6,WB-12]],'rgba(186,214,232,.35)',1.4);
    const sh=PP([[x,WB-12],[x,84],[x+w,84],[x+w,WB-12]]);fillP(c,sh,'#273442');fillP(c,PP([[x,WB-12],[x,84],[x+9,84],[x+9,WB-12]]),'#3a4a5b');fillP(c,PP([[x+w-8,WB-12],[x+w-8,84],[x+w,84],[x+w,WB-12]]),'#0e151d');
    line(c,[[x+2,86],[x+2,WB-14]],'rgba(186,214,232,.35)',1.4);DA.brush(c,sh,[x,84,w,WB-96],30,'rgba(4,8,13,.3)',x,-1.57,20,2);
    fillP(c,PP([[x-8,84],[x+w+8,84],[x+w+4,72],[x-4,72]]),'#1d2937');fillP(c,PP([[x-10,72],[x+w+10,72],[x+w+10,64],[x-10,64]]),'#22303f');line(c,[[x-10,64],[x+w+10,64]],'rgba(186,214,232,.4)',1.4);
    fillP(c,P2(`M${x-10} 65Q${x+w/2} 56 ${x+w+10} 65Z`),SNOW)}
  /* porte des archives : porte d'intérieur basse, ferrée, gardée par une herse levée et une barre ; un vantail entrouvert (ouverte depuis toujours) */
  {const x0=DOOR.x0,x1=DOOR.x1,top=DOOR.top,m=(x0+x1)/2,R=(x1-x0)/2;
    const fr=P2(`M${x0-18} ${WB}L${x0-18} ${top+R}A${R+18} ${R+18} 0 0 1 ${x1+18} ${top+R}L${x1+18} ${WB}Z`);tone(c,fr,[x0-18,top-18,x1-x0+36,WB-top+18],{l:'#3a4a5b',b:'#283543',d:'#161e28',t1:'rgba(170,198,220,.12)',t2:'rgba(3,6,10,.35)',rim:'rgba(200,224,240,.5)'},{seed:5,n:30,rw:2.4,warm:-2});
    for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;line(c,[[m+Math.cos(a)*R,top+R+Math.sin(a)*R],[m+Math.cos(a)*(R+18),top+R+Math.sin(a)*(R+18)]],'rgba(3,6,10,.6)',2)}
    for(let y=top+R+20;y<WB;y+=28){line(c,[[x0-18,y],[x0,y]],'rgba(3,6,10,.6)',2);line(c,[[x1,y],[x1+18,y]],'rgba(3,6,10,.6)',2)}
    const op=P2(`M${x0} ${WB}L${x0} ${top+R}A${R} ${R} 0 0 1 ${x1} ${top+R}L${x1} ${WB}Z`);fillP(c,op,'#05080c');c.save();c.clip(op);
    fillP(c,PP([[DOOR.gap-6,top],[DOOR.gap+6,top],[DOOR.gap+6,WB],[DOOR.gap-6,WB]]),'#7f9db2');fillP(c,PP([[DOOR.gap-1.5,top+20],[DOOR.gap+1.5,top+20],[DOOR.gap+1.5,WB],[DOOR.gap-1.5,WB]]),'#c4d9e6');
    const L1=PP([[x0,WB],[x0,top-10],[DOOR.gap-3,top-10],[DOOR.gap-3,WB]]),L2=PP([[DOOR.gap+4,WB],[DOOR.gap+4,top-10],[x1,top-10],[x1,WB]]);
    tone(c,L1,[x0,top-10,DOOR.gap-x0,WB-top+10],{l:'#3a4a5a',b:'#2a3846',d:'#1a242f',t1:'rgba(150,180,204,.12)',t2:'rgba(3,6,10,.35)',rim:'rgba(200,224,240,.45)'},{seed:6,ang:-1.57,len:26,w:1.6});
    tone(c,L2,[DOOR.gap,top-10,x1-DOOR.gap,WB-top+10],{l:'#334250',b:'#25323f',d:'#161f29',t1:'rgba(150,180,204,.1)',t2:'rgba(3,6,10,.35)',rim:'rgba(200,224,240,.35)'},{seed:7,ang:-1.57,len:26,w:1.6,rim:false,lo:[-3,3],dk:[7,-6]});
    for(let x=x0+16;x<x1;x+=16)if(Math.abs(x-DOOR.gap)>8)line(c,[[x,top-10],[x,WB]],'rgba(3,6,10,.4)',1.4);
    for(const y of [top+50,top+110,WB-30]){fillP(c,PP([[x0,y],[x1,y],[x1,y+8],[x0,y+8]]),'#4a5b6c');line(c,[[x0,y],[x1,y]],'rgba(206,228,244,.4)',1.2);for(let x=x0+8;x<x1;x+=18){c.fillStyle='#7d91a3';c.fillRect(x,y+2,3,3)}}
    c.restore();
    /* herse levée : barreaux de fer à pointes, remontés dans l'arc */
    c.save();c.clip(op);for(let x=x0+10;x<x1;x+=14){line(c,[[x,top-4],[x,top+64]],'#141c25',4.4);line(c,[[x-1,top-4],[x-1,top+64]],'rgba(170,200,222,.35)',1);fillP(c,PP([[x-4,top+64],[x+4,top+64],[x,top+76]]),'#141c25')}
    for(const y of [top+18,top+50])line(c,[[x0,y],[x1,y]],'#141c25',4);c.restore();
    /* barre de garde posée en travers, sur ses crochets ; anneau de la chaîne de la Sentinelle */
    line(c,[[x0-24,top+150],[x1+24,top+150]],'#1c2632',9);line(c,[[x0-24,top+146],[x1+24,top+146]],'rgba(186,214,232,.4)',1.6);
    for(const x of [x0-14,x1+14]){fillP(c,PP([[x-6,top+140],[x+6,top+140],[x+6,top+160],[x-6,top+160]]),'#3a4a5a')}
    c.lineWidth=4;c.strokeStyle='#3a4a5a';c.beginPath();c.arc(x0-26,WB-16,8,0,TAU);c.stroke();
    /* clé de l'arc : la lanterne gravée, givre au seuil */
    tone(c,PP([[m-14,top-26],[m+14,top-26],[m+10,top+6],[m-10,top+6]]),[m-14,top-26,28,32],PAL.stone,{n:6});line(c,[[m-5,top-18],[m+5,top-18],[m+6,top-4],[m-6,top-4],[m-5,top-18]],'rgba(2,5,9,.75)',1.5);
    fillP(c,P2(`M${x0-20} ${WB}Q${m} ${WB-16} ${x1+20} ${WB}Z`),'rgba(170,200,220,.5)');c.lineCap='round';c.lineWidth=5;c.strokeStyle=SNOW;c.beginPath();c.arc(m,top+R,R+20,Math.PI*1.3,Math.PI*1.7);c.stroke()}
  DA.glow(c,DOOR.gap,WB-80,60,GIVRE,.12);
  /* brume basse qui sépare le mur du sol */
  DA.mist(c,WB-14,34,'170,192,212',.3,0,3);
  /* sol : dalles polies en perspective, arêtes éclairées, givre */
  fillP(c,PP([[0,WB-8],[W,WB-8],[W,WB+2],[0,WB+2]]),'#2a3746');line(c,[[0,WB-8],[W,WB-8]],'rgba(170,200,222,.22)',1.5);
  c.fillStyle='#34445a';c.fillRect(0,WB+2,W,H-WB-2);
  const rows=[WB+2,WB+12,WB+26,WB+46,WB+74,WB+112,WB+160,540],vp=[480,170];
  for(let i=0;i<rows.length-1;i++){const y0=rows[i],y1=rows[i+1];const xs=[];for(let X=-1400;X<=W+1400;X+=96)xs.push(X);
    for(let j=0;j<xs.length-1;j++){const off=(i%2)*48,f=y=>(X)=>vp[0]+(X+off-vp[0])*(y-vp[1])/(540-vp[1]);
        const a=[f(y0)(xs[j]),y0],b=[f(y0)(xs[j+1]),y0],d=[f(y1)(xs[j]),y1],e=[f(y1)(xs[j+1]),y1];
        if(Math.max(b[0],e[0])<-20||Math.min(a[0],d[0])>W+20)continue;
        const pa=PP([[a[0]+1,a[1]+1],[b[0]-1,b[1]+1],[e[0]-1,e[1]],[d[0]+1,d[1]]]);
        c.fillStyle=['#3c4d60','#37475a','#425467','#334255'][(r()*4)|0];c.fill(pa);
        c.save();c.clip(pa);c.fillStyle='rgba(165,198,222,.09)';c.fillRect(0,y0+1,W,Math.max(1.2,(y1-y0)*.1));c.restore()}}
  c.fillStyle=DA.lg(c,0,WB,0,H,[[0,'rgba(8,12,18,0)'],[1,'rgba(8,12,18,.5)']]);c.fillRect(0,WB,W,H-WB);
  DA.brush(c,PP([[0,WB],[W,WB],[W,H],[0,H]]),[0,WB,W,H-WB],420,'rgba(150,182,206,.08)',13,0,26,2.4);
  DA.brush(c,PP([[0,WB],[W,WB],[W,H],[0,H]]),[0,WB,W,H-WB],300,'rgba(3,6,10,.28)',17,.05,20,2.6);
  fillP(c,P2(`M0 ${WB+6}Q60 ${WB-2} 140 ${WB+1}Q260 ${WB-4} 380 ${WB+1}Q460 ${WB-3} 540 ${WB+1}L540 ${WB+6}Z`),'rgba(186,208,224,.18)');
  for(let i=0;i<26;i++){const x=r()*W,y=420+r()*110,w=10+r()*40;fillP(c,P2(`M${x} ${y}Q${x+w/2} ${y-2-r()*3} ${x+w} ${y}Z`),'rgba(190,212,228,.12)')}
  /* lueur de la porte sur le sol : aplats pâles, pas de dégradé */
  fillP(c,PP([[DOOR.gap-8,WB+1],[DOOR.gap+8,WB+1],[560,426],[250,432],[196,418],[480,388]]),'rgba(160,198,222,.14)');
  fillP(c,PP([[DOOR.gap-3,WB+1],[DOOR.gap+4,WB+1],[520,420],[290,424],[280,416],[520,394]]),'rgba(190,220,238,.08)');
  roomVolume(c);
}
/* fissures du mur qui apparaissent quand la salle se fend (partie 2) */
const WALLCR=(()=>{const r=rn(77),L=[];const seeds=[[150,60],[880,100],[40,250],[960,80]];
  for(const s of seeds){let p=[s.slice()],a=r()*TAU;for(let i=0;i<6;i++){a+=(r()-.5)*1.4;const q=p[p.length-1];p.push([q[0]+Math.cos(a)*(14+r()*16),q[1]+Math.sin(a)*(14+r()*16)])}L.push(p)}return L})();
function wallCracks(c,a){if(a<=0)return;c.save();c.globalAlpha=a;for(const p of WALLCR){line(c,p,'rgba(2,4,8,.85)',2.4);c.save();c.translate(1.5,1);line(c,p,'rgba(170,200,222,.22)',1);c.restore()}c.restore()}

/* ---------- les dalles de glace polie (les miroirs) ---------- */
/* ---------- la rosace de miroirs : vitres de glace polie dans un remplage de pierre, une couronne de reflets du Veilleur ---------- */
function sector(r0,r1,a0,a1){const p=[],n=8;for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);p.push([RO.x+Math.cos(a)*r1,RO.y+Math.sin(a)*r1])}for(let i=n;i>=0;i--){const a=lerp(a0,a1,i/n);p.push([RO.x+Math.cos(a)*r0,RO.y+Math.sin(a)*r0])}return p}
const PANES=(()=>{const L=[];const c0=[];for(let i=0;i<16;i++){const a=i/16*TAU;c0.push([RO.x+Math.cos(a)*50,RO.y+Math.sin(a)*50])}L.push({pts:c0,ring:0,a:0});
  for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2;L.push({pts:sector(50,98,a-Math.PI/12,a+Math.PI/12),ring:1,a})}
  for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12;L.push({pts:sector(98,RO.R,a-Math.PI/12,a+Math.PI/12),ring:2,a})}
  for(const p of L){p.path=PP(p.pts);p.c=[p.pts.reduce((s,q)=>s+q[0],0)/p.pts.length,p.pts.reduce((s,q)=>s+q[1],0)/p.pts.length]}return L})();
const ROSEP=(()=>{const p=new Path2D();p.arc(RO.x,RO.y,RO.R,0,TAU);return p})();
const TARGET=PANES.findIndex(p=>p.ring===2&&Math.abs(Math.cos(p.a)-.966)<.02&&Math.sin(p.a)>0);
const RZ={x:RO.x-RO.R-4,y:RO.y-RO.R-4,s:RO.R*2+8};
const ROSE={};
function initRose(){const B=[RZ.x,RZ.y,RZ.s,RZ.s];
  ROSE.base=LB.cacheLayer(RZ.s,RZ.s,x=>{x.translate(-RZ.x,-RZ.y);PANES.forEach((p,i)=>{const C=i%3===0?PAL.slab:{l:'#6a8ba3',b:'#46667f',d:'#2b4356',t1:PAL.slab.t1,t2:PAL.slab.t2,rim:PAL.slab.rim};
    tone(x,p.path,bbox(p.pts),C,{seed:i*7+3,ang:-1.5,len:22,w:1.2,n:8,rim:false,lo:[3,3],dk:[-6,-4]})})},{k:2});
  ROSE.over=LB.cacheLayer(RZ.s,RZ.s,x=>{x.translate(-RZ.x,-RZ.y);x.save();x.clip(ROSEP);x.fillStyle='rgba(84,122,150,.36)';x.fillRect(RZ.x,RZ.y,RZ.s,RZ.s);
    for(const k of [-70,10]){fillP(x,PP([[RO.x+k,RO.y+RO.R],[RO.x+k+26,RO.y+RO.R],[RO.x+k+96,RO.y-RO.R],[RO.x+k+70,RO.y-RO.R]]),'rgba(214,232,244,.1)')}x.restore()},{k:2});
  ROSE.trac=LB.cacheLayer(RZ.s+40,RZ.s+40,x=>{x.translate(-RZ.x+20,-RZ.y+20);x.lineCap='round';
    const st=(w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(RO.x,RO.y,50,0,TAU);x.stroke();x.beginPath();x.arc(RO.x,RO.y,98,0,TAU);x.stroke();
      for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12;x.beginPath();x.moveTo(RO.x+Math.cos(a)*50,RO.y+Math.sin(a)*50);x.lineTo(RO.x+Math.cos(a)*98,RO.y+Math.sin(a)*98);x.stroke();
        const b=a+Math.PI/12;x.beginPath();x.moveTo(RO.x+Math.cos(b)*98,RO.y+Math.sin(b)*98);x.lineTo(RO.x+Math.cos(b)*RO.R,RO.y+Math.sin(b)*RO.R);x.stroke()}};
    st(9,'#121b26');st(3,'#26354a');
    x.save();x.beginPath();x.rect(0,0,RO.x,H);x.clip();x.translate(-2,-1.5);st(1.2,'rgba(186,214,232,.35)');x.restore();
    x.lineWidth=20;x.strokeStyle='#1a2533';x.beginPath();x.arc(RO.x,RO.y,RO.R+8,0,TAU);x.stroke();
    x.lineWidth=2;x.strokeStyle='rgba(186,214,232,.45)';x.beginPath();x.arc(RO.x,RO.y,RO.R+17,Math.PI*.7,Math.PI*1.55);x.stroke();
    x.lineWidth=2;x.strokeStyle='rgba(3,6,10,.6)';x.beginPath();x.arc(RO.x,RO.y,RO.R-1,0,TAU);x.stroke();
    for(let i=0;i<24;i++){const a=i/24*TAU;x.lineWidth=2;x.strokeStyle='rgba(3,6,10,.5)';x.beginPath();x.moveTo(RO.x+Math.cos(a)*(RO.R+1),RO.y+Math.sin(a)*(RO.R+1));x.lineTo(RO.x+Math.cos(a)*(RO.R+16),RO.y+Math.sin(a)*(RO.R+16));x.stroke()}
    x.lineCap='round';x.lineWidth=6;x.strokeStyle=SNOW;x.beginPath();x.arc(RO.x,RO.y,RO.R+19,Math.PI*1.22,Math.PI*1.78);x.stroke();x.lineWidth=2;x.strokeStyle='rgba(150,180,202,.8)';x.beginPath();x.arc(RO.x,RO.y,RO.R+16,Math.PI*1.24,Math.PI*1.76);x.stroke();
    for(let i=0;i<14;i++){const a=Math.PI*1.24+i/13*Math.PI*.52,xx=RO.x+Math.cos(a)*(RO.R+21),yy=RO.y+Math.sin(a)*(RO.R+18),l=5+((i*7)%9);fillP(x,PP([[xx-2.5,yy],[xx+2.5,yy],[xx,yy+l]]),'rgba(200,226,242,.75)')}},{k:2});
  ROSE.rc=document.createElement('canvas');ROSE.rc.width=120;ROSE.rc.height=120;
  ROSE.cr=PANES.map((p,i)=>{const r=rn(i*13+5),o=p.c,L=[];for(let k=0;k<4;k++){let q=[o.slice()],a=k/4*TAU+r();for(let j=0;j<3;j++){a+=(r()-.5)*.9;const z=q[q.length-1];q.push([z[0]+Math.cos(a)*(6+r()*9),z[1]+Math.sin(a)*(6+r()*9)])}L.push(q)}return L});
  /* éclats : chaque vitre se brise en deux ou trois morceaux qui gardent leur image (reflet compris) */
  ROSE.snap=LB.cacheLayer(RZ.s,RZ.s,x=>{x.translate(-RZ.x,-RZ.y);x.drawImage(ROSE.base,RZ.x,RZ.y,RZ.s,RZ.s);roseRefl(x,'raise',1,0);x.drawImage(ROSE.over,RZ.x,RZ.y,RZ.s,RZ.s);for(let i=0;i<PANES.length;i++)paneCracks(x,i,1,.8)},{k:2});
  const r=rn(101);ROSE.sh=[];
  PANES.forEach((p,i)=>{const pts=p.pts,n=pts.length,cut=Math.floor(n/2);const parts=p.ring===0?[pts.slice(0,9).concat([[RO.x,RO.y]]),pts.slice(8).concat([pts[0],[RO.x,RO.y]])]:[pts.slice(0,cut+1).concat([p.c]),pts.slice(cut).concat([pts[0],p.c])];
    for(const q of parts){const tx=q.reduce((s,z)=>s+z[0],0)/q.length,ty=q.reduce((s,z)=>s+z[1],0)/q.length;
      ROSE.sh.push({q:q.map(z=>[z[0]-tx,z[1]-ty]),cx:tx,cy:ty,d:r()*.16+(RO.R-Math.hypot(tx-RO.x,ty-RO.y))/RO.R*.05,vx:(tx-RO.x)*(.9+r()*1.2)+(r()-.5)*60,vy:-30-r()*160,w:(r()-.5)*7,yl:lerp(372,404,r())})}})}
/* reflets : le vrai Veilleur, rendu une fois, posé dans chaque vitre de la couronne (pieds vers le cœur) et au cœur */
function roseRefl(c,pose,k,t,o){const x=ROSE.rc.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,120,120);x.translate(60+(o&&o.dx||0),112);x.scale(-.95,.95);
  LB.drawWatcher(x,0,0,pose,t,Object.assign({id:'rose',k,fx:false},o&&o.w));
  c.save();c.globalAlpha=.42;PANES.forEach((p,i)=>{if(p.ring===1)return;c.save();c.clip(p.path);
    if(p.ring===0){c.drawImage(ROSE.rc,RO.x-30,RO.y-48,60,60)}else{c.translate(RO.x,RO.y);c.rotate(p.a+Math.PI/2);c.drawImage(ROSE.rc,-24,-RO.R+4,48,48)}c.restore()});c.restore()}
function paneCracks(c,i,k,a){if(k<=0||a<=0)return;c.save();c.clip(PANES[i].path);for(const p of ROSE.cr[i]){const q=p.slice(0,Math.max(2,Math.ceil(p.length*k)));line(c,q,'rgba(20,34,46,'+(.6*a)+')',3);line(c,q,'rgba(228,241,250,'+a+')',1.6)}c.restore()}
function drawRose(c,pose,k,t,crackAll,target,o){c.drawImage(ROSE.base,RZ.x,RZ.y,RZ.s,RZ.s);roseRefl(c,pose,k,t,o);c.drawImage(ROSE.over,RZ.x,RZ.y,RZ.s,RZ.s);
  if(crackAll>0)for(let i=0;i<PANES.length;i++)paneCracks(c,i,crackAll,1);if(target)paneCracks(c,TARGET,target.k,target.a)}
function drawTracery(c){c.drawImage(ROSE.trac,RZ.x-20,RZ.y-20,RZ.s+40,RZ.s+40)}
function shardAt(f,u,g){const uu=u-f.d;if(uu<=0)return{x:f.cx,y:f.cy,a:0,sy:1,land:0,still:1};
  const tl=(-f.vy+Math.sqrt(f.vy*f.vy+2*g*(f.yl-f.cy)))/g;
  if(uu<tl)return{x:f.cx+f.vx*uu,y:f.cy+f.vy*uu+.5*g*uu*uu,a:f.w*uu,sy:1,land:0};
  return{x:f.cx+f.vx*tl,y:f.yl,a:f.w*tl,sy:lerp(1,.42,S01(uu-tl,0,.12)),land:1}}
function drawShard(c,f,p){c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,p.sy);c.beginPath();f.q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath();c.save();c.clip();
  c.drawImage(ROSE.snap,RZ.x-f.cx,RZ.y-f.cy,RZ.s,RZ.s);c.restore();c.strokeStyle='rgba(222,238,248,.55)';c.lineWidth=1.2;c.stroke();c.restore()}
/* ---------- la Sentinelle : repère aux pieds, tournée vers la gauche (vers le Veilleur) ---------- */
const SB={w:460,h:400,ox:230,oy:382};
function chain(c,a,b,n,col){for(let i=0;i<=n;i++){const u=i/n,x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u),an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(x,y);c.rotate(an+(i%2?Math.PI/2:0)*0);
  c.beginPath();c.ellipse(0,0,i%2?7:8,i%2?2.6:5,i%2?0:0,0,TAU);c.lineWidth=i%2?4:3.4;c.strokeStyle=col;c.stroke();
  c.strokeStyle='rgba(200,224,240,.35)';c.lineWidth=1;c.beginPath();c.ellipse(0,-1,i%2?6:7,i%2?1.6:4,0,Math.PI,TAU);c.stroke();c.restore()}
  for(let i=0;i<n;i+=2){const u=(i+.5)/n;fillP(c,PP([[lerp(a[0],b[0],u)-3,lerp(a[1],b[1],u)+3],[lerp(a[0],b[0],u)+3,lerp(a[1],b[1],u)+3],[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+9]]),'rgba(200,226,242,.7)')}}
/* ===== l'armure : un vrai harnois de Veilleur (plates articulées), deux bras sur pivots, épée tenue à deux mains ===== */
const ARMC={l:'#64809a',b:'#324559',d:'#18232f',t1:'rgba(170,200,224,.15)',t2:'rgba(5,9,15,.38)',rim:'rgba(206,228,244,.62)'};
const ARMF={l:'#4a6076',b:'#25364a',d:'#121b26',t1:'rgba(150,182,206,.12)',t2:'rgba(5,9,15,.4)',rim:'rgba(190,214,232,.42)'};
const TRIM='#8aa3b8';
/* une plaque : aplats + filet clair côté source */
function plate(c,d,bb,C,o){const p=P2(d);tone(c,p,bb,C,Object.assign({n:Math.round(bb[2]*bb[3]/320),seed:(bb[0]*7+bb[1])|0},o||{}));return p}
function rivets(c,pts,col){for(const [x,y] of pts){c.fillStyle=col||'#8ea7bb';c.beginPath();c.arc(x,y,1.8,0,TAU);c.fill()}}
const lame=(c,p,w)=>line(c,p,'rgba(4,8,14,.55)',w||1.8);
function bodyLayer(){return LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);
  chain(c,[160,2],[40,-150],12,'#26394a');
  /* lanterne éteinte, pleine de glace, à la hanche arrière */
  line(c,[[44,-168],[52,-150]],'#3a4c5c',2.2);
  plate(c,'M40 -150L64 -150L66 -114L38 -114Z',[38,-150,28,36],ARMF,{n:0,rw:1.6});
  fillP(c,P2('M43 -146L61 -146L62 -118L42 -118Z'),'rgba(150,196,225,.6)');fillP(c,PP([[47,-143],[56,-132],[52,-120],[44,-129]]),'rgba(214,236,248,.9)');
  fillP(c,P2('M36 -150L68 -150L60 -160L44 -160Z'),'#33475a');fillP(c,P2('M38 -151L66 -151L60 -158L44 -158Z'),SNOW);
  /* jambe arrière : cuissot, genouillère, grève, soleret */
  plate(c,'M4 -152L38 -152Q40 -122 34 -96L10 -96Q4 -122 4 -152Z',[4,-152,36,56],ARMF,{n:8});
  plate(c,'M10 -84Q6 -50 14 -14L34 -14Q42 -50 36 -84Z',[6,-84,36,70],ARMF,{n:8});
  plate(c,'M6 -90Q22 -104 40 -90Q38 -74 22 -70Q8 -74 6 -90Z',[6,-104,34,34],ARMF,{n:3});
  plate(c,'M12 -16L36 -16L44 0L6 0Z',[6,-16,38,16],ARMF,{n:0});
  /* jambe avant */
  plate(c,'M-64 -152L-26 -152Q-22 -122 -30 -98L-58 -98Q-66 -122 -64 -152Z',[-66,-152,44,54],ARMC,{n:8,warm:2});
  line(c,[[-46,-148],[-44,-104]],'rgba(206,228,244,.3)',1.4);
  plate(c,'M-58 -84Q-62 -48 -56 -16L-32 -16Q-24 -44 -24 -64Q-24 -80 -30 -86Z',[-62,-86,38,70],ARMC,{n:10,warm:2});
  line(c,[[-52,-78],[-50,-22]],'rgba(206,228,244,.35)',1.6);
  plate(c,'M-64 -92Q-80 -90 -80 -74Q-68 -74 -60 -82Z',[-80,-92,20,18],ARMC,{n:0,rw:1.4});
  plate(c,'M-66 -92Q-46 -108 -24 -94Q-24 -76 -44 -70Q-64 -74 -66 -92Z',[-66,-108,42,38],ARMC,{n:3,warm:2,lo:[3,3]});rivets(c,[[-45,-90]]);
  plate(c,'M-58 -18L-30 -18L-24 0L-88 0Q-86 -10 -58 -18Z',[-88,-18,64,18],ARMC,{n:0,rw:1.4});
  for(const x of [-60,-48,-38])lame(c,[[x,-16],[x-2,-2]],1.4);
  /* braconnière à deux lames, tassettes articulées */
  plate(c,'M-56 -188L36 -188L44 -160L-66 -160Z',[-66,-188,110,28],ARMC,{n:10,warm:2});
  lame(c,[[-60,-174],[40,-174]]);
  plate(c,'M8 -164L46 -164L48 -130L12 -126Z',[8,-164,40,38],ARMF,{n:6});lame(c,[[10,-146],[47,-147]],1.6);
  plate(c,'M-74 -164L-24 -164L-22 -146L-26 -124L-70 -128L-76 -146Z',[-76,-164,54,40],ARMC,{n:8,warm:2});
  lame(c,[[-75,-150],[-23,-149]],1.6);lame(c,[[-73,-137],[-24,-136]],1.6);rivets(c,[[-48,-157]]);
  /* cuirasse bombée, pansière en pointe, arête médiane */
  plate(c,'M-58 -266Q-80 -238 -74 -212Q-64 -192 -48 -186L30 -186Q44 -198 48 -222Q52 -248 40 -266Q-8 -282 -58 -266Z',[-80,-282,132,96],ARMC,{rw:3,warm:2.6,lo:[4,3],dk:[-9,-7]});
  plate(c,'M-68 -208Q-50 -214 -36 -240Q-22 -214 46 -212Q42 -196 30 -186L-48 -186Q-62 -194 -68 -208Z',[-68,-240,114,54],ARMC,{n:6,warm:2,lo:[2,2]});
  line(c,[[-68,-208],[-50,-214],[-36,-240],[-22,-214],[46,-212]],TRIM,1.8);
  line(c,[[-30,-272],[-42,-232],[-36,-242]],'rgba(4,8,14,0)',1);
  line(c,[[-28,-274],[-40,-246]],'rgba(4,8,14,.4)',2.4);line(c,[[-30,-274],[-42,-246]],'rgba(206,228,244,.5)',1.3);
  rivets(c,[[-60,-204],[-44,-212],[-28,-212],[34,-206]]);
  /* lanterne gravée sur le plastron */
  const ex=-6,ey=-250;line(c,[[ex-5,ey-7],[ex+5,ey-7],[ex+6,ey+8],[ex-6,ey+8],[ex-5,ey-7]],TRIM,1.5);line(c,[[ex,ey-12],[ex,ey-7]],TRIM,1.5);line(c,[[ex-7,ey+8],[ex+7,ey+8]],TRIM,1.5);
  /* ceinture */
  plate(c,'M-50 -192L32 -192L34 -184L-52 -184Z',[-52,-192,86,8],PAL.cape,{n:0,rw:1.4});fillP(c,PP([[-30,-194],[-18,-194],[-18,-182],[-30,-182]]),TRIM);
  /* gorgerin à deux lames */
  plate(c,'M-40 -270Q-10 -292 24 -276L22 -262Q-10 -276 -38 -258Z',[-40,-292,64,34],ARMC,{n:4});lame(c,[[-39,-265],[23,-270]],1.6);
  /* le gel soude l'armure au sol */
  const mo=P2('M-136 4Q-126 -24 -94 -30Q-76 -54 -50 -40Q-26 -54 -4 -36Q20 -56 46 -36Q86 -32 118 -12Q132 -4 140 4Z');tone(c,mo,[-136,-56,276,60],PAL.ice,{seed:61,ang:-.2,len:22,rw:2.8,warm:2.4});
  for(const [x,y,h] of [[-58,-38,30],[-44,-42,40],[-30,-38,24],[14,-38,28],[30,-42,34]])fillP(c,PP([[x-6,y+4],[x+6,y+4],[x+2,y-h],[x-2,y-h+6]]),'rgba(178,208,226,.75)');
  for(const [x,l] of [[-70,10],[-60,14],[-40,9],[-30,12]])fillP(c,PP([[x-2.2,-126],[x+2.2,-127],[x,-126+l]]),'rgba(206,229,244,.85)');
  chain(c,[-146,2],[-58,-162],13,'#2e4253');
  fillP(c,P2('M-158 6Q-150 -10 -134 -8Q-124 -14 -114 4Z'),'rgba(170,200,220,.8)');fillP(c,P2('M146 6Q156 -10 172 -6Q180 -2 182 6Z'),'rgba(170,200,220,.8)');
},{k:2})}
/* épaulière lointaine : au-dessus du bras lointain */
/* épaulière proche : cubitière d'épaule en dôme, garde-cou relevé, trois lames */
function paulLayer(C,mir){return LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);if(mir){c.translate(-26,0);c.scale(-1,1)}c.translate(-70,-254);c.scale(.8,.8);c.translate(50,252);
  plate(c,'M-80 -222Q-56 -210 -26 -218L-26 -204Q-56 -196 -80 -208Z',[-80,-222,54,26],C,{n:2,warm:2});
  plate(c,'M-82 -236Q-56 -222 -24 -230L-24 -216Q-56 -208 -82 -222Z',[-82,-236,58,28],C,{n:2,warm:2});
  plate(c,'M-82 -238Q-86 -268 -56 -278Q-28 -284 -18 -262Q-14 -246 -22 -232Q-56 -226 -82 -238Z',[-86,-284,72,58],C,{rw:2.8,warm:2.4,lo:[3,4]});
  plate(c,'M-30 -274Q-22 -296 -12 -292Q-8 -278 -18 -264Z',[-30,-296,22,32],C,{n:0,rw:1.6});
  line(c,[[-80,-240],[-54,-232],[-24,-236]],TRIM,2.2);rivets(c,[[-70,-238],[-52,-234],[-34,-236]]);
  fillP(c,P2('M-80 -250Q-76 -274 -54 -280Q-30 -284 -22 -266Q-42 -274 -60 -270Q-74 -264 -80 -250Z'),SNOW);
  for(const [x,l] of [[-76,8],[-62,12],[-44,9]])fillP(c,PP([[x-2,-206],[x+2,-206],[x,-206+l]]),'rgba(206,229,244,.85)');
},{k:2})}
/* heaume : barbute (dôme lisse, joues en pointe, ouverture en T = le signe du Veilleur), vide ; repère = base du cou */
const HM={w:150,h:120,ox:70,oy:96};
const HELM=P2('M30 6Q24 -6 29 -24Q32 -54 6 -68Q-18 -76 -30 -60Q-34 -54 -37 -47L-31 -42Q-38 -32 -40 -22Q-38 -6 -30 5Q-20 -1 -10 -2Q8 -4 30 6Z');
const TOP=P2('M-36 -47L-12 -46L-12 -41L-31 -40Q-34 -26 -28 4L-32 5Q-38 -10 -37 -26Q-36 -36 -33 -42Z');
/* cassure nette : tout le haut avant du dôme part d'un bloc */
const BRK=[[-40,-40],[-31,-39],[-25,-45],[-17,-43],[-10,-51],[-2,-49],[6,-57],[14,-59],[22,-67],[34,-68]];
const HOLE=[[-50,-84],[-50,-40]].concat(BRK,[[40,-84]]);
const HCR=[BRK];
function helmArt(c,broken){
  plate(c,'M8 -6Q26 -8 35 2L33 11Q18 7 6 9Z',[6,-8,29,19],ARMF,{n:0,rw:1.4});lame(c,[[8,2],[34,5]],1.3);
  c.save();c.beginPath();c.rect(-60,-90,120,94);c.clip();
  tone(c,HELM,[-40,-78,76,87],ARMC,{seed:71,ang:-1.2,len:18,rw:3,warm:2,lo:[4,4],dk:[-8,-7]});c.restore();
  /* plan de la face, un ton plus clair, et arête médiane */
  fillP(c,P2('M-30 -60Q-34 -54 -37 -47L-31 -42Q-38 -32 -40 -22Q-38 -6 -30 5L-24 1Q-30 -20 -26 -40Q-22 -58 -10 -70Q-22 -70 -30 -60Z'),'rgba(170,198,220,.32)');
  line(c,[[-24,-66],[0,-73],[22,-60],[30,-36]],'rgba(4,8,14,.45)',3.6);line(c,[[-24,-68],[0,-75],[22,-62],[29,-38]],'rgba(206,228,244,.7)',1.6);
  /* ouverture en T à bord roulé */
  c.save();c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#5d7890';c.stroke(TOP);c.lineWidth=2;c.strokeStyle=TRIM;c.stroke(TOP);c.restore();
  c.save();c.clip(HELM);fillP(c,TOP,VOID);c.restore();
  rivets(c,[[6,-40]],'#a9bfd0');
  fillP(c,P2('M-30 -61Q-8 -80 16 -68Q28 -60 31 -46Q16 -64 -30 -57Z'),SNOW);
  for(const [x,l] of [[-34,8],[-28,11],[-38,7]])fillP(c,PP([[x-2.2,-4+(x+40)/2],[x+2.2,-4+(x+40)/2],[x,-4+(x+40)/2+l]]),'rgba(206,229,244,.85)');
  if(broken){const hp=PP(HOLE);c.save();c.globalCompositeOperation='destination-out';fillP(c,hp,'#000');c.restore();
    /* intérieur creux : paroi du fond, sombre, vue par la cassure */
    c.save();c.clip(HELM);c.clip(hp);{const far=BRK.map(([x,y])=>[x+4,y-7]).reverse();fillP(c,PP(BRK.concat(far)),'#1b2835');line(c,far,'rgba(140,170,194,.7)',1.4);}c.restore();
    c.save();c.clip(HELM);line(c,BRK,'rgba(4,8,13,.95)',4);c.translate(0,1.6);line(c,BRK,'rgba(214,234,248,.85)',1.4);c.restore()}}
function helmLayers(){const mk=f=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);f(c)},{k:2});
  return{whole:mk(c=>helmArt(c,false)),broken:mk(c=>helmArt(c,true)),
    chunk:LB.cacheLayer(70,50,c=>{c.translate(35,25);c.translate(4,60);const hp=PP(HOLE);c.save();c.clip(HELM);c.clip(hp);tone(c,HELM,[-40,-78,76,87],ARMC,{seed:71,ang:-1.2,len:18,rw:3,warm:2});
      line(c,[[-24,-68],[0,-75],[22,-62]],'rgba(206,228,244,.7)',1.6);fillP(c,P2('M-30 -61Q-8 -80 16 -68Q28 -60 31 -46Q16 -64 -30 -57Z'),SNOW);fillP(c,TOP,VOID);c.restore();
      c.save();c.clip(HELM);line(c,BRK,'rgba(214,234,248,.85)',1.4);c.restore()},{k:2})}}
/* épée à deux mains : repère = main proche sur la fusée, lame vers +x ; main lointaine plus bas sur la fusée */
const SW={w:360,h:80,ox:76,oy:40},SW_L=240,GRIP2=26,GOFF=0;
function swordLayer(){return LB.cacheLayer(SW.w,SW.h,c=>{c.translate(SW.ox,SW.oy);
  const bl=PP([[12,-10],[200,-8],[SW_L,0],[200,8],[12,10]]);tone(c,bl,[12,-10,SW_L-12,20],{l:'#9bb2c4',b:'#647f94',d:'#3a5163',t1:'rgba(220,236,246,.2)',t2:'rgba(20,32,44,.25)',rim:'rgba(232,244,252,.8)'},{seed:81,ang:0,len:30,w:1.2,n:30,lo:[0,2],dk:[0,-4],rw:1.5});
  line(c,[[18,0],[170,0]],'rgba(28,42,56,.7)',2.4);
  for(const [a,b] of [[50,96],[140,176]]){fillP(c,P2(`M${a} -10Q${(a+b)/2} -16 ${b} -8L${b} -4Q${(a+b)/2} -7 ${a} -5Z`),'rgba(196,222,238,.85)')}
  plate(c,'M4 -34Q12 -30 12 -8L12 8Q12 30 4 34L14 34Q20 22 20 8L20 -8Q20 -22 14 -34Z',[4,-34,16,68],ARMC,{n:0,rw:1.6});
  fillP(c,PP([[-50,-4.5],[4,-4.5],[4,4.5],[-50,4.5]]),'#1a2430');for(let x=-48;x<4;x+=5)line(c,[[x,-4.5],[x+3,4.5]],'rgba(130,160,184,.45)',1.2);
  plate(c,'M-66 0L-58 -9L-50 0L-58 9Z',[-66,-9,16,18],ARMC,{n:0,rw:1.4});
},{k:2})}
/* pièces de bras pré-rendues, couchées le long de +x depuis leur pivot */
const UA=66,FA=60;
function limbLayers(C,warm){const mk=(w,h,f)=>LB.cacheLayer(w,h,c=>{c.translate(14,h/2);f(c)},{k:2});
  return{
    upper:mk(UA+28,40,c=>{plate(c,`M-8 -14Q${UA/2} -16 ${UA+4} -12L${UA+4} 12Q${UA/2} 16 -8 14Z`,[-8,-16,UA+12,32],C,{n:8,warm,lo:[0,3],dk:[0,-6]});line(c,[[UA*.45,-15],[UA*.45,15]],'rgba(4,8,14,.5)',1.8)}),
    fore:mk(FA+30,40,c=>{plate(c,`M-6 -12Q${FA/2} -13 ${FA-4} -10L${FA+6} -14L${FA+6} 14L${FA-4} 10Q${FA/2} 13 -6 12Z`,[-6,-14,FA+12,28],C,{n:8,warm,lo:[0,3],dk:[0,-6]});line(c,[[FA-4,-10],[FA-4,10]],'rgba(206,228,244,.45)',1.4)}),
    fist:mk(44,40,c=>{plate(c,'M-12 -13L10 -14L15 -7L15 9L-10 13L-15 1Z',[-15,-14,30,27],C,{n:0,rw:1.8,warm});for(const x of [-5,2,8])line(c,[[x,-12],[x,10]],'rgba(4,8,14,.5)',1.5);fillP(c,PP([[-10,-15],[4,-17],[6,-11],[-8,-9]]),C.l)})}}
function drawLimb(c,im,P,ang,len){c.save();c.translate(P[0],P[1]);c.rotate(ang);c.drawImage(im,-14,-im.height/4,im.width/2,im.height/2);c.restore()}
function couter(c,E,S,Hd,C){const a1=Math.atan2(S[1]-E[1],S[0]-E[0]),a2=Math.atan2(Hd[1]-E[1],Hd[0]-E[0]);let bis=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)bis+=Math.PI;
  const out=bis+Math.PI,pt=[E[0]+Math.cos(out)*19,E[1]+Math.sin(out)*19];
  fillP(c,PP([[E[0]+Math.cos(out+1.3)*12,E[1]+Math.sin(out+1.3)*12],pt,[E[0]+Math.cos(out-1.3)*12,E[1]+Math.sin(out-1.3)*12]]),C.b);
  const p=new Path2D();p.ellipse(E[0],E[1],12,11,0,0,TAU);tone(c,p,[E[0]-12,E[1]-11,24,22],C,{n:0,rw:1.6});rivets(c,[E])}
const SENT={};
function initSent(){SENT.body=bodyLayer();SENT.paul=paulLayer(ARMC);SENT.fpaul=paulLayer(ARMF,1);SENT.helm=helmLayers();SENT.sword=swordLayer();SENT.near=limbLayers(ARMC,2);SENT.far=limbLayers(ARMF,0);initRose()}
const SHN=[-70,-252],SHF=[44,-252],NECK=[-8,-280];
function ik(S,Hd,a,b){let dx=Hd[0]-S[0],dy=Hd[1]-S[1],d=Math.hypot(dx,dy)||1;const dd=Math.max(Math.abs(a-b)+4,Math.min(a+b-1,d));
  const H2=[S[0]+dx/d*dd,S[1]+dy/d*dd],an=Math.atan2(dy,dx),cA=Math.acos(Math.max(-1,Math.min(1,(a*a+dd*dd-b*b)/(2*a*dd))));
  const e1=[S[0]+Math.cos(an+cA)*a,S[1]+Math.sin(an+cA)*a],e2=[S[0]+Math.cos(an-cA)*a,S[1]+Math.sin(an-cA)*a];return{E:e1[1]>e2[1]?e1:e2,H:H2}}
function arm(c,L,S,Hd,A,C){const k=ik(S,Hd,UA,FA),E=k.E,H2=k.H;
  drawLimb(c,L.upper,S,Math.atan2(E[1]-S[1],E[0]-S[0]));drawLimb(c,L.fore,E,Math.atan2(H2[1]-E[1],H2[0]-E[0]));couter(c,E,S,H2,C);return{E,H:H2}}
function fist(c,L,Hd,A){c.save();c.translate(Hd[0],Hd[1]);c.rotate(A);c.drawImage(L.fist,-14,-20,44,40);c.restore()}
/* st : {H (main proche), A (angle de la lame), helm, split, fx, chunkU} */
function drawSentinel(c,st){c.save();c.translate(SX,GY);
  const A=st.A,ca=Math.cos(A),sa=Math.sin(A),Hn=st.H,Hf=[Hn[0]-ca*GRIP2,Hn[1]-sa*GRIP2];
  c.drawImage(SENT.body,-SB.ox,-SB.oy,SB.w,SB.h);sentFrost(c,st,0);
  /* bras droit (côté lointain) : descend le long du flanc puis passe devant le ventre vers la poignée ; son épaulière pivote avec lui */
  const af=arm(c,SENT.far,SHF,Hf,A,ARMF);let uf=Math.atan2(af.E[1]-SHF[1],af.E[0]-SHF[0]);const pf=Math.max(-.35,Math.min(.2,(uf-1.57)*.3));
  c.save();c.translate(SHF[0],SHF[1]);c.rotate(pf);c.translate(-SHF[0],-SHF[1]);c.drawImage(SENT.fpaul,-SB.ox,-SB.oy,SB.w,SB.h);c.restore();
  const L=SENT.helm;c.save();c.translate(NECK[0],NECK[1]);c.rotate(st.helm||0);c.scale(.95,.95);c.drawImage(st.split>0?L.broken:L.whole,-HM.ox,-HM.oy,HM.w,HM.h);
  if(st.fx>0){c.save();c.clip(HELM);line(c,BRK,'rgba(255,248,226,'+st.fx+')',1+4*st.fx);c.restore()}c.restore();
  /* bras gauche, puis l'épée devant les deux avant-bras, puis les poings refermés sur la fusée */
  const an=arm(c,SENT.near,SHN,Hn,A,ARMC);
  let ua=Math.atan2(an.E[1]-SHN[1],an.E[0]-SHN[0]);if(ua<0)ua+=TAU;const pr=Math.max(-.15,Math.min(.45,(ua-1.75)*.35));
  c.save();c.translate(SHN[0],SHN[1]);c.rotate(pr);c.translate(-SHN[0],-SHN[1]);c.drawImage(SENT.paul,-SB.ox,-SB.oy,SB.w,SB.h);c.restore();
  /* l'épée passe toujours devant les épaulières ; poings refermés sur la fusée par-dessus */
  c.save();c.beginPath();c.rect(-600,-700,1200,700-3);c.clip();c.save();c.translate(Hn[0],Hn[1]);c.rotate(A);c.drawImage(SENT.sword,-SW.ox+GOFF,-SW.oy,SW.w,SW.h);c.restore();c.restore();
  fist(c,SENT.far,Hf,A);
  fist(c,SENT.near,Hn,A);
  if(sa>.2){const kk=(-3-Hn[1])/sa;if(kk>0&&kk<SW_L){const x=Hn[0]+ca*kk;fillP(c,P2(`M${x-20} 2Q${x-14} -10 ${x-6} -8Q${x} -20 ${x+6} -8Q${x+14} -10 ${x+20} 2Z`),'rgba(176,204,222,.9)');line(c,[[x-14,-7],[x-6,-8],[x,-18]],'rgba(232,244,252,.8)',1.4)}}
  if(st.chunkU!=null&&st.chunkU>=0){const u=Math.min(st.chunkU,.62),x0=NECK[0]-4,y0=NECK[1]-57,x=x0-110*u,y=y0+(-60*u+900*u*u),land=st.chunkU>=.62;
    const yy=Math.min(y,-6);c.save();c.translate(x,yy);c.rotate(land?2.6:u*9);if(land)c.scale(1,.7);c.drawImage(L.chunk,-35,-25,70,50);c.restore()}
  sentFrost(c,st,1);
  c.restore();
  return{helmW:[SX+NECK[0]-24,GY+NECK[1]-38]}}
/* ombres au sol : armure (lueur de la porte, vers la gauche), lame (signe du vrai coup), Veilleur (lune, partie 2) */
function sentShadow(c){fillP(c,P2('M590 416L724 414Q712 398 690 396Q600 400 470 408Q452 412 468 416Q530 418 590 416Z'),'rgba(3,6,11,.5)')}
function bladeShadow(c,p,a){if(p<=0||a<=0)return;const x0=560,x1=lerp(500,262,ez(p)),y1=lerp(410,418,p);
  fillP(c,PP([[x0,403],[x0,411],[x1+10,y1+4],[x1-10,y1+1],[x1+10,y1-3]]),'rgba(3,6,11,'+(.78*a)+')');fillP(c,PP([[x0-8,398],[x0-1,398],[x0+2,415],[x0-5,415]]),'rgba(3,6,11,'+(.78*a)+')')}
function watcherShadow(c,m){fillP(c,P2('M224 412Q250 406 276 412Q250 417 224 412Z'),'rgba(3,6,11,.4)');if(m<=0)return;
  c.save();c.globalAlpha=m;fillP(c,SHP,'rgba(3,6,11,.5)');c.restore()}
/* ombre du Veilleur sous la lune de la rosace : vers l'avant, à gauche */
const SHP=P2('M236 412Q250 406 266 412L214 448Q196 462 180 456Q176 446 190 438Z');
/* givre qui gagne l'ombre du Veilleur (signe du coup en partie 2), depuis ses pieds ; burst = pointes au coup */
function frostShadow(c,p,burst){if(p<=0)return;c.save();c.clip(SHP);const r=rn(5);const y0=412,y1=lerp(412,462,ez(p));
  fillP(c,PP([[150,y0-8],[290,y0-8],[290,y1],[150,y1]]),'rgba(200,228,244,.6)');c.restore();
  const pts=[[250,414],[238,422],[226,430],[214,438],[202,446],[190,452]];const n=Math.ceil(pts.length*ez(p));
  for(let i=0;i<n;i++){const [x,y]=pts[i],h=(6+r()*6)*(1+2.4*burst);fillP(c,PP([[x-5,y+2],[x+5,y+2],[x+1,y-h]]),'rgba(206,232,246,.95)');fillP(c,PP([[x+1,y-h],[x+5,y+2],[x+2,y+2]]),'rgba(84,122,150,.8)')}}
/* ---------- vie de la salle : chandelier gelé qui se balance, bannière raidie, gouttes de glace de la voûte ---------- */
const CH={x:262,y:0,L:56};
function chandelier(c,t){const a=.045*Math.sin(t*.85)+.015*Math.sin(t*2.1);c.save();c.translate(CH.x,CH.y);c.rotate(a);
  line(c,[[0,0],[0,CH.L]],'#1b2633',3);for(let y=8;y<CH.L;y+=9){c.strokeStyle='#2a394a';c.lineWidth=2;c.beginPath();c.ellipse(0,y,2.2,4,0,0,TAU);c.stroke()}
  c.translate(0,CH.L);
  fillP(c,P2('M-58 0Q0 16 58 0L54 8Q0 24 -54 8Z'),'#202d3c');line(c,[[-58,0],[0,12],[58,0]],'rgba(186,214,232,.4)',1.4);
  for(const s of [-1,1])line(c,[[0,-24],[s*50,2]],'#202d3c',2.4);
  fillP(c,P2('M-6 -30L6 -30L8 -18L-8 -18Z'),'#2a394a');
  for(const x of [-46,-24,0,24,46]){const h=x?12:16;fillP(c,PP([[x-3,0],[x+3,0],[x+3,-h],[x-3,-h]]),'#b9cfdd');fillP(c,PP([[x-3,-h],[x+3,-h],[x+2,-h-3],[x-2,-h-3]]),'#dbe8f0');line(c,[[x,-h-3],[x,-h-6]],'#0b1118',1.2);
    fillP(c,PP([[x-4,0],[x+4,0],[x+4,3],[x-4,3]]),'#2a394a')}
  for(const [x,l] of [[-50,12],[-36,8],[-16,16],[6,10],[22,14],[40,9],[52,11]])fillP(c,PP([[x-2.5,8],[x+2.5,8],[x,8+l]]),'rgba(206,229,244,.85)');
  fillP(c,P2('M-58 0Q-20 -6 0 -2Q24 -6 58 0Q20 2 -58 0Z'),SNOW);
  c.restore()}
function banner(c,t){const x0=200,y0=74,w=22,h=104,sw=Math.sin(t*.7)*3;
  line(c,[[x0-4,y0],[x0+w+4,y0]],'#2a394a',3);
  const p=P2(`M${x0} ${y0}L${x0+w} ${y0}L${x0+w+sw*.6} ${y0+h-12}L${x0+w*.75+sw} ${y0+h}L${x0+w*.5+sw} ${y0+h-14}L${x0+w*.22+sw} ${y0+h-4}L${x0+sw*.8} ${y0+h-16}Z`);
  tone(c,p,[x0,y0,w+4,h],PAL.cape,{n:0,rw:1.8,warm:-1.6});
  const ex=x0+w/2+sw*.3,ey=y0+40;line(c,[[ex-5,ey-7],[ex+5,ey-7],[ex+6,ey+8],[ex-6,ey+8],[ex-5,ey-7]],'rgba(150,180,204,.5)',1.6);line(c,[[ex,ey-12],[ex,ey-7]],'rgba(150,180,204,.5)',1.6);
  fillP(c,P2(`M${x0-2} ${y0+2}Q${x0+w/2} ${y0-4} ${x0+w+2} ${y0+2}Z`),SNOW)}
const DRIPS=[[150,58,3.1],[300,50,4.3],[470,40,5.2],[640,40,3.7],[820,50,6.1],[930,58,4.9]];
function drips(c,t){for(const [x,y,P] of DRIPS){fillP(c,PP([[x-3,y-12],[x+3,y-12],[x,y+4]]),'rgba(190,216,232,.8)');
  const u=(t+x*.01)%P;if(u<1.1){const yy=y+6+.5*520*u*u;if(yy<WB+4)fillP(c,PP([[x-1.4,yy-4],[x+1.4,yy-4],[x,yy+3]]),'rgba(214,236,248,.85)');
    else{const v=S01(yy,WB+4,80);c.strokeStyle='rgba(200,226,242,'+(1-v)+')';c.lineWidth=1.2;c.beginPath();c.ellipse(x,WB+8+(x%7),4+v*10,1.5+v*2,0,0,TAU);c.stroke()}}}}
