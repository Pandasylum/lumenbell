
/* ===== MAQUETTE intro / outro du Chapitre I (nouvelle DA) : à injecter dans la portée du jeu ===== */
window.__MAQ=(()=>{
LB.lang.cur='fr';
const TAU=Math.PI*2,K=Math.min(2,Math.max(1,window.devicePixelRatio||1));
const cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,u)=>a+(b-a)*u;
const rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
const glow=(c,x,y,r,rgb,a)=>{if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.4,`rgba(${rgb},${a*.35})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const poly=(c,p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
const path=(c,d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))};
const brush=(c,pa,box,n,col,seed,ang,len,w)=>{const r=rn(seed);c.save();if(pa)c.clip(pa);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()};
const ridgeP=(base,amp,seed,w=960)=>{const r=rn(seed),p=new Path2D();p.moveTo(-200,900);let y=base,x=-200;p.lineTo(x,y);while(x<w+200){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(x,900);p.closePath();return p};
const soft=(base,amp,seed,w=960)=>{const r=rn(seed*13+1),p=new Path2D();const pts=[];for(let x=-200;x<w+300;x+=70+r()*60)pts.push([x,base+(r()-.55)*amp*2]);p.moveTo(-200,900);p.lineTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(a[0]+b[0])/2;p.bezierCurveTo(a[0]+(b[0]-a[0])*.35,a[1],m,b[1]+(r()-.5)*10,b[0],b[1])}p.lineTo(pts[pts.length-1][0],900);p.closePath();return p};
const R_={};const ridge=(c,base,amp,seed,col,w)=>{const k=base+'|'+amp+'|'+seed;const p=R_[k]||(R_[k]=soft(base,amp,seed,w));c.fillStyle=col;c.fill(p);return p};
let puff;const mist=(c,y,h,rgb,a,off,seed=3)=>{const k=rgb;puff=puff||{};if(!puff[k]){const e=mk(64,64),x=e.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);puff[k]=e}
 const r=rn(seed+7);c.save();c.globalAlpha=a;for(let i=0;i<11;i++){const x0=r()*1400,w=110+r()*200,d=r()-.5,x=((x0+off)%1400+1400)%1400-220;c.drawImage(puff[k],x-w,y+d*h-h*.6,w*2,h*1.2)}c.restore()};
const stars=(c,t,n,ymax,seed=5,a=1)=>{const r=rn(seed);for(let i=0;i<n;i++){const x=r()*960,y=r()*r()*ymax,s=r()<.9?1.2:2.2;c.fillStyle=`rgba(236,230,255,${a*(.15+r()*.6)*(.75+.25*Math.sin(t*1.7+i))})`;c.fillRect(x,y,s,s)}};
const moon=(c,x,y,R,cols,halo,seed=9)=>{glow(c,x,y,R*2.4,halo,.45);const m=new Path2D();m.arc(x,y,R,0,TAU);c.fillStyle=lg(c,0,y-R,0,y+R,[[0,cols[0]],[.6,cols[1]],[1,cols[2]]]);c.fill(m);brush(c,m,[x-R,y-R,R*2,R*2],Math.round(R*.7),'rgba(120,80,120,.22)',seed,0,R*.4,R*.06)};
const embers=(c,t,n,x0,w,y0,h,seed,a=1)=>{const r=rn(seed);for(let i=0;i<n;i++){const x=x0+r()*w,v=.03+r()*.07,ph=r(),u=(ph+t*v)%1;c.fillStyle=`rgba(255,${150+r()*70|0},80,${a*Math.sin(u*Math.PI)*.85})`;const s=1+r()*1.8;c.fillRect(x+Math.sin(t*.8+i)*12,y0-u*h,s,s)}};
const snow=(c,t,a=1)=>{c.save();c.globalAlpha=a;BEL3.neige(c,t);c.restore()};
const cam=(c,z,fx,fy,tx=480,ty=270)=>{c.translate(tx,ty);c.scale(z,z);c.translate(-fx,-fy)};
const vign=(c,a=.6)=>{const g=c.createRadialGradient(480,260,200,480,270,640);g.addColorStop(0,'rgba(4,2,10,0)');g.addColorStop(1,`rgba(4,2,10,${a})`);rect(c,0,0,960,540,g)};
const BR=(()=>{buildStatic();return 0})();

/* ---- Colosse ---- */
/* phase I : la masse dans le dos, la boule pendue au poing au bout de sa chaîne (bando = 1 : boule en bandoulière) */
const ptCol=(p,x,y)=>{const dr=p.drop+(p.plie||0)*26,co=Math.cos(p.lean),si=Math.sin(p.lean),PY=-124;return [p.sx*co*x-si*y+si*PY,p.sx*si*x+co*y+PY+dr-co*PY]};
function arme(p){if(p.ham)return p;const f=ptCol(p,-70+(p.dF||0),-215),H=[f[0]+p.off[0],f[1]+p.off[1]];
  return {...p,sag:p.sag===20?36:p.sag,tip:p.tip||[H[0]-30,Math.min(-36,H[1]+100)],ham:{P:[94,-256],a:-62,g:50,wN:0,wF:0,s:p.bando||0,r:1}}}
function colosse(c,x,y,s,o,t){
  const p={lean:0,drop:0,sx:1,dF:0,dN:0,off:[-62,92],nn:[0,0],plie:0,tete:0,jaw:0,flash:0,fissure:.3,rage:0,eteint:0,sag:20,t,warm:1,breath:t,...o};
  c.save();c.translate(x,y);c.scale(s,s);
  const rig=COLOSSE.draw(c,{...arme(p),back:applyM=>COLOSSE.ailes(c,{lean:p.lean,drop:p.drop,sx:p.sx,plie:p.plie},{bat:Math.sin(t*1.8)*.03})});
  c.restore();return rig;
}

/* ============ INTRO ============ */
/* 1 : la montagne */
function iMont(c,p,t){
  c.save();cam(c,1.02+.12*ez(p),480,300-26*p,480,270);
  rect(c,-200,-200,1360,940,lg(c,0,-40,0,470,[[0,'#070a1c'],[.45,'#231f46'],[.75,'#5a3050'],[1,'#a4525a']]));
  stars(c,t,150,260);moon(c,742,128,92,['#e6bcae','#c08c92','#8c5a7c'],'200,130,120');
  ridge(c,372,24,31,'#5c3a5c');mist(c,380,60,'206,140,150',.42,t*9,1);
  const V=new Path2D('M-80 540L60 446Q150 420 206 366L236 360Q300 292 332 262L350 264Q392 196 404 142L424 150Q440 128 456 156L474 138Q486 168 506 176Q528 232 566 240Q600 300 650 306Q700 372 790 394Q880 452 1040 540Z');
  glow(c,440,150,230,'255,110,45',.5+.1*Math.sin(t*2.1));
  c.fillStyle=lg(c,0,130,0,520,[[0,'#3a1c33'],[.5,'#22122a'],[1,'#120b1c']]);c.fill(V);
  brush(c,V,[0,130,960,400],520,'rgba(150,80,110,.2)',12,1.15,56,5);brush(c,V,[0,130,960,400],260,'rgba(6,2,14,.45)',13,2.0,70,8);
  /* veines de braise qui respirent : elles descendent du cratère */
  c.save();c.clip(V);const r=rn(41);c.lineCap='round';c.lineJoin='round';
  for(let i=0;i<9;i++){let x=432+(i-4)*9,y=158;const pts=[[x,y]];for(let k=0;k<9;k++){x+=(i-4)*7+(r()-.5)*34;y+=24+r()*20;pts.push([x,y])}
    const br=.5+.5*Math.sin(t*1.5-i*.9);const n=Math.max(2,Math.round(pts.length*cl(.35+p*.9)));
    for(const [w,col] of [[9,`rgba(255,80,30,${.1+.12*br})`],[2.6,`rgba(233,86,27,${.5+.4*br})`],[1,`rgba(255,200,120,${.4+.5*br})`]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();const m=pts.slice(0,n);c.moveTo(m[0][0],m[0][1]);for(let j=1;j<m.length-1;j++)c.quadraticCurveTo(m[j][0],m[j][1],(m[j][0]+m[j+1][0])/2,(m[j][1]+m[j+1][1])/2);c.lineTo(m[m.length-1][0],m[m.length-1][1]);c.stroke()}}
  c.restore();
  glow(c,440,146,70,'255,190,100',.8+.15*Math.sin(t*3));
  for(let i=0;i<7;i++){const u=(t*.07+i/7)%1,x=446+u*u*170+Math.sin(i*3+t)*8,y=136-u*150,rr=14+u*46;glow(c,x,y,rr,'90,54,84',.55*(1-u))}
  mist(c,430,70,'150,90,130',.6,-t*13,2);
  ridge(c,468,20,47,'#160e24');mist(c,505,50,'110,70,110',.55,t*18,4);ridge(c,516,14,53,'#0a0613');
  embers(c,t,60,180,560,500,420,3);c.restore();vign(c);
}
/* 2 : la vallée, le pont, la fonderie sous l'arche */
function village(c,x,y,n,seed,t,s=1,lit=1){const r=rn(seed);for(let i=0;i<n;i++){const hx=x+(r()-.5)*150*s,hy=y+(r()-.5)*26*s,w=(15+r()*13)*s,h=(10+r()*9)*s;
  rect(c,hx,hy,w,h,'#1a1128');poly(c,[[hx-3*s,hy],[hx+w/2,hy-9*s-r()*5*s],[hx+w+3*s,hy]],'#251734');
  if(lit){const f=.75+.25*Math.sin(t*3+i*2+seed);glow(c,hx+w*.4,hy+h*.5,14*s,'255,190,100',.5*f*lit);rect(c,hx+w*.3,hy+h*.3,w*.2,h*.38,`rgba(255,210,130,${f*lit})`)}
  if(i%3===0)for(let k=0;k<4;k++){const u=(t*.14+k/4+i*.17)%1;glow(c,hx+w*.8+u*18*s+Math.sin(t+k)*3,hy-8*s-u*46*s,(4+u*9)*s,'190,160,200',.28*(1-u))}}}
function iVal(c,p,t){
  const u=ez((p-.46)/.5),z=lp(1.0,3.1,u);
  c.save();cam(c,z,lp(480,566,u),lp(270,376,u),480,270);
  rect(c,-200,-200,1360,940,lg(c,0,-40,0,430,[[0,'#0a0e26'],[.45,'#2a2a52'],[.75,'#5c3a5c'],[1,'#9c5660']]));
  stars(c,t,130,220,8);moon(c,174,104,56,['#e6c4b8','#bc9098','#86607e'],'190,130,130');
  ridge(c,250,34,61,'#6a4668');mist(c,280,50,'200,140,160',.4,t*7,1);
  ridge(c,300,30,67,'#432c50');mist(c,330,46,'170,120,160',.5,-t*10,2);
  ridge(c,356,18,71,'#2a1c3a');village(c,150,372,10,9,t,.9);village(c,262,336,6,15,t,.65);
  mist(c,404,34,'150,110,160',.45,t*12,3);
  /* la gorge, ses deux flancs, et le pont qui les relie : à gauche la route descend vers les villages, à droite elle monte au Clocher */
  path(c,'M372 380Q430 392 456 470L470 560H680L688 470Q716 396 790 376L840 560H330Z','#0e0916');
  const G=new Path2D('M-80 468Q60 452 150 424Q250 384 330 354L398 346L412 372Q404 410 440 446Q462 496 470 620H-80Z');
  const DR=new Path2D('M752 346L790 338Q832 318 858 280Q884 232 912 214L966 208Q1010 214 1060 236V620H676Q690 500 712 452Q754 412 740 374Z');
  for(const [P_,sd] of [[G,31],[DR,57]]){c.fillStyle=lg(c,0,260,0,540,[[0,'#2a1a38'],[1,'#0d0816']]);c.fill(P_);brush(c,P_,[-80,200,1140,360],230,'rgba(180,125,160,.16)',sd,1.35,36,5);brush(c,P_,[-80,200,1140,360],150,'rgba(6,2,14,.55)',sd+1,1.9,48,7)}
  /* la route, claire, des deux côtés */
  c.lineCap='round';c.lineJoin='round';
  const R1='M400 347Q352 350 318 364Q262 388 232 396Q180 408 196 424Q214 438 150 446Q92 452 70 474',R2='M750 347Q790 344 812 330Q844 306 824 292Q808 280 846 262Q890 244 884 232Q886 220 920 214';
  for(const d of [R1,R2]){const q=new Path2D(d);c.strokeStyle='#150d1e';c.lineWidth=10;c.stroke(q);c.strokeStyle='rgba(224,176,166,.55)';c.lineWidth=4.5;c.stroke(q)}
  for(const [x,y] of [[336,357],[262,386],[196,424],[112,455],[806,334],[846,262]]){glow(c,x,y-9,12,'255,200,110',.75);rect(c,x-1,y-9,2,10,'#1a1128');rect(c,x-1.6,y-11,3.2,3.2,'#ffe0a0')}
  /* le Clocher, au bout de la route */
  poly(c,[[914,214],[919,142],[945,142],[950,214]],'#1d1230');rect(c,914,138,36,6,'#2e2044');poly(c,[[916,138],[932,96],[948,138]],'#1d1230');rect(c,926,152,12,18,'#0c0718');glow(c,932,161,26,'255,205,120',.7+.08*Math.sin(t*4));rect(c,930,159,4,5,'#ffe4a0');
  village(c,96,478,9,5,t,1.5);village(c,226,462,5,13,t,1.2);
  const B=new Path2D('M392 346H752V360L744 366V486H684Q690 372 566 368Q452 372 456 486H398V366L392 360Z');
  c.fillStyle=lg(c,0,346,0,486,[[0,'#4a324c'],[1,'#150d1e']]);c.fill(B);
  brush(c,B,[392,346,360,140],240,'rgba(190,130,150,.2)',21,0,16,4);brush(c,B,[392,346,360,140],160,'rgba(8,2,14,.5)',22,0,20,5);
  rect(c,392,346,360,2,'rgba(255,200,160,.45)');for(let x=398;x<750;x+=26)rect(c,x,338+(x%3),10,9,'#2e1f36');
  /* la fonderie, à peine devinée sous l'arche */
  const f=ez((p-.45)/.4);
  const A=new Path2D('M456 486Q452 372 566 368Q690 372 684 486Z');c.save();c.clip(A);rect(c,440,360,260,140,lg(c,0,368,0,490,[[0,'#0c0612'],[.6,'#2a0c16'],[1,'#7a2c14']]));brush(c,A,[450,368,240,120],90,'rgba(0,0,0,.4)',24,1.57,22,6);c.restore();
  c.strokeStyle='#6a4458';c.lineWidth=7;c.stroke(new Path2D('M456 486Q452 372 566 368Q690 372 684 486'));c.setLineDash([2,11]);c.strokeStyle='#150d1e';c.stroke(new Path2D('M456 486Q452 372 566 368Q690 372 684 486'));c.setLineDash([]);
  glow(c,570,478,130,'255,110,40',.2+.45*f+.05*Math.sin(t*4));
  c.save();c.globalAlpha=.25+.75*f;const D='#0a0510';
  rect(c,504,420,26,70,D);rect(c,498,414,38,8,D);rect(c,606,408,18,82,D);rect(c,602,402,26,7,D);poly(c,[[536,490],[546,452],[594,452],[604,490]],D);
  rect(c,546,458,48,3,'rgba(255,150,60,.9)');rect(c,510,446,8,14,`rgba(255,160,70,${.5+.3*Math.sin(t*5)})`);
  c.strokeStyle='#0a0510';c.lineWidth=2.4;for(const [x,l] of [[524,60],[560,44],[598,30]]){for(let y=374;y<374+l;y+=7){c.beginPath();c.ellipse(x+Math.sin(t*.8+x)*((y-374)/l)*2,y,2.2,4,0,0,TAU);c.stroke()}}
  c.restore();
  embers(c,t,18,470,200,486,110,17,f);
  mist(c,520,36,'90,60,100',.6,-t*14,5);ridge(c,520,16,83,'#0b0714',360);
  c.restore();vign(c);
}
/* 3 : le Veilleur seul sur le pont */
function pont(c,t){c.drawImage(bgFar,0,0,W,H);BRD.mist((t*.012)%1);BRD.archGlow(t);c.drawImage(bgBridge,0,0,W,H)}
function onCtx(c,fn){const old=ctx;ctx=c;try{fn()}finally{ctx=old}}
function iVeil(c,p,t){
  const u=ez(p/.82),z=lp(4.2,1.12,u);
  c.save();cam(c,z,lp(312,430,u),lp(DECK-132,DECK-150,u),480,270);
  onCtx(c,()=>{ctx.drawImage(bgFar,0,0,W,H);BRD.mist((t*.012)%1);ctx.drawImage(bgBridge,0,0,W,H);BRD.archGlow(t)});
  glow(c,312,DECK-136,90,'255,224,110',.45+.1*Math.sin(t*3.1));
  c.fillStyle='rgba(6,3,12,.55)';c.beginPath();c.ellipse(PX+4,DECK+3,36,5,0,0,TAU);c.fill();
  LB.drawWatcher(c,PX,DECK,'idle',t,{id:71,glow:.7});
  embers(c,t,34,40,880,H,380,23);c.restore();vign(c,.62);
}
/* 4 : la chaîne cède, le Colosse monte */
function maillon(c,x,y,a,s,hot,cass){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.lineCap='round';
  const d=cass?'M14 -34H-34A34 34 0 0 0 -34 34H14M36 -33A34 34 0 0 1 40 31':'M-34 -34H34A34 34 0 0 1 34 34H-34A34 34 0 0 1 -34 -34Z';const P=new Path2D(d);
  c.strokeStyle='#10070f';c.lineWidth=30;c.stroke(P);c.strokeStyle='#4a2c46';c.lineWidth=22;c.stroke(P);c.strokeStyle='rgba(190,130,150,.55)';c.lineWidth=7;c.save();c.translate(-1,-5);c.stroke(P);c.restore();
  if(hot>0){c.strokeStyle=`rgba(255,110,40,${.75*hot})`;c.shadowColor='#ff6a20';c.shadowBlur=22;c.lineWidth=5;c.stroke(P);c.strokeStyle=`rgba(255,230,160,${hot})`;c.lineWidth=1.6;c.stroke(P)}c.restore()}
/* l'ombre du Colosse : sa silhouette exacte, d'une seule encre, liserée par le feu et la lune ; rev (0 à 1) le sort de l'ombre */
const OL=mk(1,1),OS=mk(1,1),OR=mk(1,1);
function ombreCol(c,x,y,sc,o,t,{env=1,rev=0,yeux=1,veines=0}={}){
  const T=c.getTransform(),W_=c.canvas.width,H_=c.canvas.height;for(const e of [OL,OS,OR])if(e.width!==W_||e.height!==H_){e.width=W_;e.height=H_}
  const a=OL.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.clearRect(0,0,W_,H_);a.setTransform(T);a.translate(x,y);a.scale(sc,sc);
  const p={lean:0,drop:0,sx:1,dF:0,dN:0,off:[-62,92],nn:[0,0],plie:0,tete:0,jaw:0,flash:0,fissure:.5,rage:0,eteint:0,sag:20,t,warm:1,breath:t,...o};
  const rig=COLOSSE.draw(a,{...arme(p),back:()=>COLOSSE.ailes(a,{lean:p.lean,drop:p.drop,sx:p.sx,plie:p.plie},{bat:p.bat||Math.sin(t*1.8)*.03,env,tombe:p.tombe||0})});
  const q_=arme(p),h=q_.ham;
  if(h&&h.s<.999&&q_.tip){const W=rig.fa.W,sl=ptCol(p,-34,-128),tip=[lp(q_.tip[0],sl[0],h.s),lp(q_.tip[1],sl[1],h.s)],sg=(q_.sag*(1-h.s)+4*h.s)*1.3;
    a.save();a.globalCompositeOperation='destination-over';a.lineCap='round';
    for(const [col,w] of [['#6c4e68',4],['#14081c',10]]){a.strokeStyle=col;a.lineWidth=w;a.beginPath();a.moveTo(W[0],W[1]);a.bezierCurveTo((W[0]*2+tip[0])/3,(W[1]*2+tip[1])/3+sg,(W[0]+tip[0]*2)/3,(W[1]+tip[1]*2)/3+sg,tip[0],tip[1]);a.stroke()}
    a.restore()}
  const teinte=(cv,col)=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W_,H_);g.drawImage(OL,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W_,H_);g.globalCompositeOperation='source-over'};
  teinte(OS,'#07030c');teinte(OR,'#ff7a36');
  const d=T.a;c.save();c.setTransform(1,0,0,1,0,0);
  if(rev<1){const k=1-rev;c.globalAlpha=.75*k;c.drawImage(OR,-2.6*d,-2*d);c.drawImage(OR,2.6*d,-1.2*d);c.globalAlpha=1;c.drawImage(OS,0,0);if(veines>0){c.globalAlpha=veines*.28;c.drawImage(OL,0,0)}}
  if(rev>0){c.globalAlpha=rev;c.drawImage(OL,0,0)}c.restore();
  /* les yeux percent l'ombre */
  const e=rig.pt(YEUX[0],YEUX[1]+(p.tete||0)*40),f=rig.pt(YEUX[2],YEUX[3]+(p.tete||0)*10);
  if(yeux>0&&rev<1)for(const q of [e,f]){const X=x+q[0]*sc,Y=y+q[1]*sc;glow(c,X,Y,20,'255,170,60',.9*yeux*(1-rev));c.fillStyle=`rgba(255,226,150,${yeux*(1-rev)})`;c.beginPath();c.ellipse(X,Y,5,2.4,.15,0,TAU);c.fill()}
  return rig;
}
const YEUX=[-66,-235,-39,-239];
const poussiere=(c,x,y,u,n,seed,sp=1)=>{if(u<=0||u>=1)return;const r=rn(seed);for(let i=0;i<n;i++){const dir=r()<.5?-1:1,d=(30+r()*190)*sp*ez(u),h=r()*46*u;glow(c,x+dir*d,y-6-h,14+u*34*(.5+r()),'200,160,170',.5*(1-u))}};
const eclats=(c,x,y,u,n,seed,col='#3a2436')=>{if(u<=0||u>=1.4)return;const r=rn(seed);for(let i=0;i<n;i++){const vx=(r()-.5)*420,vy=-(120+r()*320),px=x+vx*u,py=y+vy*u+520*u*u,s=3+r()*8;c.save();c.translate(px,py);c.rotate(u*(r()*9-4));rect(c,-s/2,-s/2,s,s*.8,col);c.restore()}};
const BAS=DECK+330,MONTE={...K3_DOS,bando:1,off:[-70,110],nn:[0,20],plie:.2,lean:.14,tete:.15,fissure:.5};
const ATTERRI={...K3_DOS,bando:0,off:[-110,96],nn:[30,70],plie:1,drop:30,lean:.24,tete:.36,fissure:.5},CRI={...K3_CRI,bando:0,fissure:.6},DEBOUT={lean:0,drop:0,sx:1,off:[-62,92],nn:[0,0],plie:0,tete:0,jaw:0};
const mel=(a,b,u)=>{const o={...a};for(const k in b){const x=a[k],y=b[k];o[k]=Array.isArray(y)?y.map((v,i)=>lp(x?x[i]:v,v,u)):typeof y==='number'?lp(typeof x==='number'?x:0,y,u):y}return o};
const CX=BX-26,CS_=1.14;
/* ses propres mains : elles montent, passent le parapet et s'y abattent (cible à l'écran convertie en pose) */
const PRISE=112;
function mains(o,x,y,lt,w){
  const n={...o,off:[...o.off],nn:[...o.nn]};
  for(const [at,dx,cle] of [[A4.g1,-PRISE,'off'],[A4.g2,PRISE,'nn']]){
    const u=cl((lt-(at-.45))/.45),k=ez(u*2)*w;if(k<=0)continue;
    const Y=u<.55?lp(DECK+110,DECK-70,ez(u/.55)):lp(DECK-70,DECK-24,((u-.55)/.45)**2);
    const px=(CX+dx-x)/CS_,py=(Y-y)/CS_,ep=ptCol(n,cle==='off'?-70:70,-215);
    const v=cle==='off'?[px-ep[0],py-ep[1]]:[px-ep[0]-(42-n.lean*70),py-ep[1]-(113+n.lean*20)];
    n[cle]=[lp(n[cle][0],v[0],k),lp(n[cle][1],v[1],k)]}
  return n}
/* temps du plan 4, en secondes : rupture, grondement, première et seconde griffe, hissage, bond, impact, cri */
const A4={casse:1.5,pont:2.3,g1:3.5,g2:4.15,hisse:4.7,bond:5.9,impact:6.65,cri:7.7};
function iChaine(c,p,t,lt){
  const br=lt>A4.casse,v=cl((lt-A4.casse)/1);
  if(lt<A4.pont+.5){
    const sec=br&&lt<A4.casse+.6?(1-(lt-A4.casse)/.6)*12:0;
    c.save();c.translate(Math.sin(t*83)*sec,Math.cos(t*71)*sec);
    rect(c,-30,-30,1020,600,lg(c,0,0,0,540,[[0,'#0b0614'],[.6,'#2a1020'],[1,'#6a2418']]));
    brush(c,null,[0,0,960,540],300,'rgba(80,40,70,.18)',33,1.5,90,14);
    poly(c,[[-30,-30],[220,-30],[150,120],[190,300],[90,570],[-30,570]],'#0a0510');poly(c,[[990,-30],[760,-30],[820,150],[770,330],[880,570],[990,570]],'#0a0510');
    glow(c,480,600,520,'255,100,30',.55+.2*v);
    const strain=cl(lt/A4.casse),jit=br?0:Math.sin(t*60)*strain*2.4,up=br?ez(v)*70:0,dn=br?v*v*430:0;
    for(let i=0;i<3;i++)maillon(c,480+jit*(i%2?1:-1),-10+i*88-up,Math.PI/2,i%2?.78:1,strain*.25,false);
    maillon(c,480+jit,262-up,Math.PI/2,1.04,br?1-v*.6:strain,br);
    for(let i=0;i<3;i++)maillon(c,480-jit*(i%2?1:-1)+dn*.12,350+i*88+dn,Math.PI/2+v*.5,i%2?.78:1,strain*.25,false);
    if(br){const u=(lt-A4.casse)/1.8;if(u<1){const r=rn(19);for(let i=0;i<46;i++){const a=r()*TAU,d=40+r()*330,x=502+Math.cos(a)*d*ez(u),y=270+Math.sin(a)*d*ez(u)+u*u*180;rect(c,x,y,3+r()*4,3+r()*3,`rgba(255,${170+r()*70|0},90,${1-u})`)}glow(c,502,270,260*(1-u*.4),'255,200,120',.9*(1-u))}}
    embers(c,t,50,200,560,560,560,27,.4+.6*v);c.restore();
    if(br&&lt<A4.casse+.28)rect(c,0,0,960,540,`rgba(255,235,200,${.65*(1-(lt-A4.casse)/.28)})`);
  }
  const q=cl((lt-A4.pont)/.5);
  if(q>0){c.save();c.globalAlpha=q;arrivee(c,t,lt);c.restore()}
  vign(c,.6);
}
function arrivee(c,t,lt){
  const choc=(at,d)=>lt>=at&&lt<at+d?1-(lt-at)/d:0;
  const sec=choc(A4.g1,.35)*7+choc(A4.g2,.35)*8+choc(A4.impact,.8)*18+(lt>A4.pont&&lt<A4.g1?2.5*cl((lt-A4.pont)/1):0)+(lt>A4.cri&&lt<A4.cri+1?3:0);
  c.save();c.translate(Math.sin(t*91)*sec,Math.cos(t*77)*sec*.7);
  const zo=ez((lt-A4.hisse)/(A4.impact-A4.hisse));cam(c,lp(1.2,1.07,zo),lp(556,508,zo),lp(268,250,zo),480,270);
  rect(c,-100,-100,1160,740,'#0d1229');onCtx(c,()=>{ctx.drawImage(bgFar,0,0,W,H)});
  rect(c,-100,-100,1160,740,'rgba(30,6,14,.4)');glow(c,CX,DECK+40,380,'255,100,35',.35+.5*ez((lt-A4.pont)/3));
  for(let i=0;i<9;i++){const u=(t*.16+i/9)%1;glow(c,CX-130+i*34+Math.sin(t+i)*20,DECK+70-u*230,30+u*70,'80,40,60',.5*Math.sin(u*Math.PI))}
  const devant=lt>A4.bond+.38;
  const dessinePont=()=>{onCtx(c,()=>{BRD.archGlow(t);ctx.drawImage(bgBridge,0,0,W,H)});
    const sursaut=lt>A4.impact&&lt<A4.impact+.7?Math.sin((lt-A4.impact)/.7*Math.PI)*10:0;
    c.fillStyle='rgba(6,3,12,.55)';c.beginPath();c.ellipse(PX+4,DECK+3,36,5,0,0,TAU);c.fill();
    LB.drawWatcher(c,PX-ez((lt-A4.impact)/.35)*18,DECK-sursaut,'idle',t,{id:72,glow:.65})};
  let o,y,x=CX,env=.5;
  if(lt<A4.hisse){ /* sous le pont : les cornes et les yeux affleurent */
    const u=ez((lt-A4.pont-.3)/2.1);o={...MONTE,tombe:.9};y=lp(BAS+90,DECK+218,u);env=.35}
  else if(lt<A4.bond){ /* il se hisse, par à-coups */
    const u=cl((lt-A4.hisse)/(A4.bond-A4.hisse)),k=ez(u*2)*.5+ez(u*2-1)*.5;o={...MONTE,tombe:.8,lean:lp(.14,.26,k)};y=lp(DECK+218,DECK+112,k);env=.4}
  else if(lt<A4.impact){ /* le bond par-dessus le parapet */
    const u=cl((lt-A4.bond)/(A4.impact-A4.bond));y=lp(DECK+112,DECK,u)-Math.sin(u*Math.PI)*120;o=mel(MONTE,ATTERRI,ez((u-.5)*2));x=CX+lp(20,0,u);env=lp(.45,1.25,ez(u*1.6))}
  else{ /* réception, puis il se redresse et hurle */
    const r=ez((lt-A4.impact-.45)/.7),cri=ez((lt-A4.cri)/.3)*(1-ez((lt-A4.cri-1)/.4));
    o=mel(mel(ATTERRI,{...ATTERRI,...DEBOUT,fissure:.5},r),CRI,cri);y=DECK+choc(A4.impact,.3)*8;env=lp(1.25,.8,ez((lt-A4.impact)/.4))+.4*ez((lt-A4.cri+.2)/.45)}
  const prise=1-ez((lt-A4.bond-.12)/.28);
  if(prise>0&&lt<A4.impact)o=mains(o,x,y,lt,prise);
  const d=(yx=ez((lt-A4.pont-1)/.4))=>ombreCol(c,x,y,CS_,o,t,{env,veines:lt>A4.cri&&lt<A4.cri+1.2?Math.sin((lt-A4.cri)/1.2*Math.PI):0,yeux:yx});
  if(!devant){d();dessinePont();
    for(const [at,dx] of [[A4.g1,-PRISE],[A4.g2,PRISE]]){poussiere(c,CX+dx,DECK,(lt-at)/.9,10,at*37|0,.45);eclats(c,CX+dx,DECK,lt-at,10,at*53|0)}}
  else{dessinePont();d()}
  eclats(c,CX,DECK+10,lt-A4.bond,22,71);
  poussiere(c,CX,DECK,(lt-A4.impact)/1.5,30,81,1.5);eclats(c,CX,DECK,lt-A4.impact,34,91);
  if(lt>A4.impact){const f=ez((lt-A4.impact)/.2),a=1-.5*ez((lt-A4.impact-1)/1.5);c.strokeStyle=`rgba(255,140,60,${.85*a})`;c.lineWidth=2.2;const r=rn(14);for(let i=0;i<8;i++){let px=CX+(r()-.5)*90,py=DECK+1;c.beginPath();c.moveTo(px,py);const dir=i%2?1:-1;for(let k=0;k<4;k++){px+=dir*(14+r()*22)*f;py+=(4+r()*12)*f;c.lineTo(px,py)}c.stroke()}}
  const on=(lt-A4.cri)/1.3;if(on>0&&on<1)for(let k=0;k<3;k++){const v=on-k*.14;if(v>0){c.strokeStyle=`rgba(255,190,140,${.35*(1-v)})`;c.lineWidth=5*(1-v)+1;c.beginPath();c.arc(CX-70,DECK-300,40+v*320,0,TAU);c.stroke()}}
  embers(c,t,60,380,580,H,470,37,cl((lt-A4.pont)/2));c.restore();
}
/* 5 : face-à-face, grand recul ; au glas, il sort de l'ombre */
const A5={sort:3.4,titre:4.4};
function iFace(c,p,t,lt,d){
  const u=ez(lt/4.6),z=lp(1.32,1.004,u),rev=ez((lt-A5.sort)/1.5),ve=ez((lt-A5.sort+.7)/.9);
  c.save();cam(c,z,lp(570,480,u),lp(262,248,u),480,270);
  rect(c,-100,-100,1160,740,'#0d1229');onCtx(c,()=>pont(c,t));
  rect(c,-100,-100,1160,740,`rgba(30,6,14,${.4*(1-rev)})`);
  glow(c,CX,DECK-170,300,'255,100,40',.4+.08*Math.sin(t*2.2));
  c.fillStyle='rgba(6,3,12,.55)';c.beginPath();c.ellipse(CX,DECK+4,170,9,0,0,TAU);c.fill();
  ombreCol(c,CX,DECK+Math.sin(t*2.2)*1.2,CS_,{fissure:.5},t,{env:1.05,rev,veines:ve*(1-rev)*2.5});
  c.fillStyle='rgba(6,3,12,.55)';c.beginPath();c.ellipse(PX+4,DECK+3,36,5,0,0,TAU);c.fill();
  LB.drawWatcher(c,PX-18,DECK,'idle',t,{id:73,glow:.6+.4*rev});
  /* la lumière de la lanterne gagne le Colosse et le sort de l'ombre */
  const w=(lt-A5.sort+.2)/1.5;if(w>0&&w<1){c.strokeStyle=`rgba(255,226,150,${.5*(1-w)})`;c.lineWidth=18*(1-w)+2;c.beginPath();c.arc(PX+42,DECK-140,20+w*620,0,TAU);c.stroke();glow(c,PX+42,DECK-140,90+200*w,'255,224,130',.6*(1-w))}
  embers(c,t,46,40,880,H,420,43);c.restore();vign(c);
  const a=ez((lt-A5.titre)/1);if(a>0)rect(c,0,0,960,230,lg(c,0,0,0,230,[[0,`rgba(6,5,16,${.85*a})`],[1,'rgba(6,5,16,0)']]));
  LB.title(c,lt,A5.titre,{col:LB.CH_COL[1],sub:'CHAPITRE I · EMBER BRIDGE'});
}

/* ============ OUTRO ============ */
const KD=58;
const PIERRE={...K3_DOS,tombe:1,kneel:1,drop:KD,lean:-.17,tete:.85,off:[-32,94],nn:[-50,-4],plie:0,sx:1,dF:0,dN:0,jaw:0,eteint:.55,fissure:.1,flash:0,rage:0,brise:true};
let STAT=null;
function statue(){if(STAT)return STAT;const B=3,e=mk(720*B,570*B),x=e.getContext('2d');x.setTransform(B,0,0,B,420*B,440*B);
  const rig=COLOSSE.draw(x,{...PIERRE,t:3,warm:.05,out:1,kdk:KD,sansMarteau:true,sag:20,ham:{P:[94,-256],a:-62,g:50,wN:0,wF:0,s:1,r:1},
    back:ap=>{const g=new DOMMatrix().translate(0,-124+PIERRE.drop).rotate(PIERRE.lean*180/Math.PI).translate(0,124);for(const sd of [-1,1]){x.save();const q=g.transformPoint(new DOMPoint(sd*34,-238));x.translate(q.x,q.y);x.scale(sd,1);x.rotate(.14+(sd>0?.5:.62));const k=sd>0?.66:.68;x.scale(k,k*.9);x.drawImage(COLOSSE.aile(sd<0,true),-20,-200,420,280);x.restore()}}});
  const g=mk(e.width,e.height),y=g.getContext('2d');y.filter='grayscale(1) brightness(1.18) contrast(1.02)';y.drawImage(e,0,0);y.filter='none';
  y.globalCompositeOperation='source-atop';y.fillStyle='rgba(120,130,175,.2)';y.fillRect(0,0,g.width,g.height);
  /* liseré chaud côté fanal */
  y.fillStyle=lg(y,0,0,g.width*.62,0,[[0,'rgba(255,170,90,.35)'],[1,'rgba(255,170,90,0)']]);y.fillRect(0,0,g.width,g.height);
  STAT={cv:g,B,main:rig.na?rig.fa.W:[0,0],rig};return STAT}
function drawStatue(c,x,y,s){const S=statue();c.save();c.translate(x,y);c.scale(s,s);c.drawImage(S.cv,-420,-440,720,570);c.restore()}
function anneau(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=9;c.strokeStyle='#0d0718';c.beginPath();c.ellipse(0,0,19,12,-.2,0,TAU);c.stroke();c.lineWidth=5;c.strokeStyle='#b7a6bc';c.stroke();c.lineWidth=1.6;c.strokeStyle='#fff0c8';c.beginPath();c.ellipse(0,0,19,12,-.2,3.4,5.6);c.stroke();
  c.strokeStyle='#3a2a44';c.lineWidth=1.2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*4,9);c.lineTo(i*4+2,13);c.stroke()}glow(c,0,0,40,'255,226,150',.4);c.restore()}
function flamme(c,x,y,t,s){glow(c,x,y-14*s,150*s,'255,180,90',.6+.05*Math.sin(t*9));[[1,'#e9761f'],[.68,'#ffb84a'],[.38,'#fff0b8']].forEach(([k,col])=>{const w=17*k*s,h=52*k*s*(1+.12*Math.sin(t*11+k*7)),q=Math.sin(t*8)*4*k*s;poly(c,[[x-w,y-h*.22],[x-w*.55,y-h*.62],[x+q,y-h],[x+w*.6,y-h*.55],[x+w,y-h*.22],[x+w*.5,y],[x-w*.5,y]],col)})}
const aube=(c,k)=>{rect(c,-200,-200,1360,940,lg(c,0,-20,0,440,[[0,'#232c55'],[.45,'#565884'],[.74,'#a4849c'],[1,'#ecb89a']]))};
/* 1 : la pierre au matin */
function oStatue(c,p,t){
  const S=statue(),SX=600,SY=452,SS=1.16,h=S.rig.fa.W,HX=SX+h[0]*SS,HY=SY+h[1]*SS;
  const u=ez((p-.36)/.56),z=lp(3.3,1,u);
  c.save();cam(c,z,lp(HX+14,470,u),lp(HY-6,292,u),480,270);
  aube(c);stars(c,t,50,150,6,.5);glow(c,820,372,360,'255,200,150',.6);
  ridge(c,360,28,91,'#8a7394');mist(c,376,44,'228,190,204',.6,t*8,1);ridge(c,404,20,97,'#5a4c72');mist(c,422,40,'170,150,190',.7,-t*9,2);ridge(c,452,10,103,'#2c2748');
  rect(c,-100,SY,1160,300,lg(c,0,SY,0,560,[[0,'#3a3860'],[1,'#12102a']]));rect(c,-100,SY,1160,4,'#dfe4f6');
  for(let x=-20;x<1000;x+=74){rect(c,x,SY+16,40,30,'rgba(14,10,34,.6)');rect(c,x,SY+16,40,2,'rgba(214,220,250,.45)')}
  /* la cloche, en amorce */
  rect(c,52,-60,30,SY+60,'#1c1834');rect(c,52,60,420,20,'#1c1834');rect(c,52,58,420,4,'#dfe4f6');
  c.save();c.translate(306,78);c.scale(1.5,1.5);c.translate(-BELL[0],-BELL[1]+18);BEL3.bell(c,0);c.restore();
  const F=[150,SY];path(c,`M${F[0]-10} ${F[1]}L${F[0]-6} ${F[1]-62}H${F[0]+6}L${F[0]+10} ${F[1]}Z M${F[0]-26} ${F[1]-80}H${F[0]+26}L${F[0]+14} ${F[1]-62}H${F[0]-14}Z`,'#1a1430');flamme(c,F[0],F[1]-78,t,1);
  c.fillStyle='rgba(10,6,24,.5)';c.beginPath();c.ellipse(SX,SY+3,170,7,0,0,TAU);c.fill();
  drawStatue(c,SX,SY,SS);anneau(c,HX-4,HY+4,.9);
  /* neige posée au pied de la pierre */
  for(const [x,w,hh] of [[SX-170,56,7],[SX-40,90,10],[SX+110,70,9]]){c.fillStyle='#e6e9f8';c.beginPath();c.ellipse(x,SY+2,w,hh,0,Math.PI,0);c.fill()}
  glow(c,HX+6,HY-6,16+6*Math.sin(t*2.4),'255,240,200',.5*Math.max(0,Math.sin(t*1.3))**4);
  c.restore();snow(c,t,.9);vign(c,.45);
}
/* 2 : les vallées dorment, le Clocher minuscule au-dessus */
function oVal(c,p,t){
  c.save();cam(c,1.14-.1*ez(p),480+30*(.5-p),300+16*p,480,270);
  aube(c);moon(c,170,96,34,['#f2e6e0','#d8c2cc','#b49cb8'],'230,200,220');
  ridge(c,214,34,111,'#8f7898');
  /* le Clocher, sur son sommet, avec sa petite lumière */
  poly(c,[[540,300],[640,166],[668,150],[694,168],[800,300]],'#6a5880');rect(c,654,112,26,42,'#3a3058');poly(c,[[648,113],[667,82],[686,113]],'#3a3058');rect(c,661,122,12,17,'#2a2244');glow(c,667,131,22,'255,200,110',.85+.1*Math.sin(t*5));rect(c,665,129,4,5,'#ffe9a8');
  mist(c,256,52,'232,196,208',.7,t*6,1);ridge(c,300,26,117,'#66547c');mist(c,330,40,'200,170,200',.65,-t*8,2);
  ridge(c,360,16,121,'#453a62');village(c,232,392,13,23,t,1.2,.8);village(c,700,380,11,29,t,1,.6);
  mist(c,420,34,'170,150,190',.55,t*10,3);ridge(c,446,18,127,'#2a2446');village(c,455,490,10,31,t,1.7,1);
  mist(c,520,40,'120,100,150',.5,-t*12,4);c.restore();snow(c,t,.35);vign(c,.45);
}
/* 3 : de sommet en sommet, les Flèches répondent, la pierre tremble */
const SPIRES=[[300,250,13],[720,196,17],[1150,262,11],[1580,180,19],[2010,236,14]];
function fleche(c,x,top,w,lit,t){const M=new Path2D(`M${x-w*11} 560L${x-w*8} ${top+w*22}L${x-w*6.4} ${top+w*20}L${x-w*4.6} ${top+w*13}L${x-w*2.6} ${top+w*10.6}L${x+w*2.8} ${top+w*10.2}L${x+w*4} ${top+w*14}L${x+w*5.8} ${top+w*15.5}L${x+w*8} ${top+w*23}L${x+w*12} 560Z`);c.fillStyle='#2c2348';c.fill(M);brush(c,M,[x-w*10,top+w*10,w*22,330],70,'rgba(190,170,230,.2)',w*3,1.3,34,4);brush(c,M,[x-w*10,top+w*10,w*22,330],40,'rgba(8,4,24,.55)',w*5,1.9,44,6);rect(c,x-w*2.6,top+w*10.5,w*5.4,3,'rgba(220,226,255,.6)');
  path(c,`M${x-w*1.5} ${top+w*11}L${x-w} ${top+w*4}L${x-w*1.5} ${top+w*3.6}L${x-w*.7} ${top+w*2.6}Q${x-w*.2} ${top+w} ${x} ${top-w*1.4}Q${x+w*.2} ${top+w} ${x+w*.7} ${top+w*2.6}L${x+w*1.5} ${top+w*3.6}L${x+w} ${top+w*4}L${x+w*1.5} ${top+w*11}Z`,'#1a1432');
  if(lit>0){glow(c,x,top+w*5,w*9,'255,214,130',.9*lit);rect(c,x-w*.3,top+w*4.2,w*.6,w*1.6,'#fff3c8')}else rect(c,x-w*.3,top+w*4.2,w*.6,w*1.6,'#3a3050')}
function oFleches(c,p,t,lt,d){
  const trem=ez((p-.68)/.08),sec=trem*(p<.97?3.5:0);
  c.save();c.translate(Math.sin(t*61)*sec,Math.cos(t*53)*sec);
  const sc=ez(p/.72)*1530;
  rect(c,-20,-20,1000,580,lg(c,0,0,0,440,[[0,'#10183c'],[.5,'#33346a'],[.8,'#6a5282'],[1,'#b8808e']]));
  stars(c,t,110,220,12,.8);moon(c,790-sc*.05,100,48,['#f0e4f4','#cfb8d8','#a88cb4'],'220,200,235');
  c.save();c.translate(-sc*.2,0);ridge(c,290,40,131,'#6a5486',1500);c.restore();mist(c,330,60,'200,170,210',.55,-sc*.4+t*6,1);
  c.save();c.translate(-sc*.45,0);ridge(c,372,34,137,'#463a66',2000);c.restore();mist(c,390,46,'170,150,200',.6,-sc*.7,2);
  c.save();c.translate(-sc,0);SPIRES.forEach(([x,top,w],i)=>{const at=[.05,.13,.30,.46,.62][i],a=ez((p-at)/.06);fleche(c,x,top,w,a,t);
    const v=(p-at)*d/1.6;if(v>0&&v<1)for(let k=0;k<2;k++){const vv=v-k*.18;if(vv>0){c.strokeStyle=`rgba(255,230,170,${.7*(1-vv)})`;c.lineWidth=3*(1-vv)+1;c.beginPath();c.arc(x,top+w*5,44+130*vv,0,TAU);c.stroke()}}
    /* la pierre tremble au pied de la tour */
    if(trem>0){const r=rn(200+i);for(let k=0;k<16;k++){const u=(t*(.7+r()*.8)+r())%1,xx=x+(r()-.5)*w*11,yy=top+w*12+r()*60;rect(c,xx+Math.sin(t*30+k)*2,yy+u*u*130,3+r()*7,3+r()*5,`rgba(214,196,235,${trem*(1-u*u)})`)}
      glow(c,x,top+w*17,w*7,'255,120,45',trem*(.22+.14*Math.sin(t*7+i)))}});
  c.restore();
  mist(c,470,60,'140,120,180',.75,-sc*1.1+t*12,3);c.fillStyle=lg(c,0,460,0,560,[[0,'rgba(24,18,48,0)'],[1,'#100c24']]);c.fillRect(-20,460,1000,100);
  c.restore();vign(c,.55);
}
/* 4 : au large, le Phare reste muet */
function oPhare(c,p,t){
  const HZ=318,u=ez(p/.9);
  c.save();cam(c,1+.55*u,lp(480,600,u),lp(270,300,u),480,270);
  rect(c,-100,-100,1160,HZ+100,lg(c,0,0,0,HZ,[[0,'#080e24'],[.55,'#1e2a50'],[.85,'#3a4a68'],[1,'#6a7488']]));
  stars(c,t,80,180,14,.6);moon(c,196,92,30,['#e8eef8','#c0cce0','#98a8c4'],'170,200,230');
  mist(c,HZ-26,38,'110,130,160',.7,t*6,1);
  rect(c,-100,HZ,1160,360,lg(c,0,HZ,0,540,[[0,'#2a3a5a'],[.3,'#14203c'],[1,'#050914']]));
  const r=rn(66);c.lineCap='round';for(let i=0;i<170;i++){const k=r(),y=HZ+4+k*k*230,l=8+k*60,x=((r()*1200+t*(5+k*22))%1200)-120;c.strokeStyle=`rgba(190,210,240,${.05+.1*r()})`;c.lineWidth=.8+k*2.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-2-k*3,x+l,y);c.stroke()}
  /* le phare : sa lampe faiblit puis s'éteint */
  const lamp=(1-ez((p-.4)/.42))*(Math.sin(t*5.2)>-.6?1:.35);
  c.save();c.translate(646,HZ+8);c.scale(1.15,1.15);c.rotate(.12);
  poly(c,[[-15,4],[-8,-86],[8,-86],[15,4]],'#0b1022');rect(c,-12,-95,24,9,'#0b1022');rect(c,-8,-112,16,17,'#141c36');poly(c,[[-12,-112],[0,-128],[12,-112]],'#0b1022');
  if(lamp>.02){glow(c,0,-103,74,'120,255,225',.8*lamp);rect(c,-5,-109,10,11,`rgba(190,255,240,${lamp})`)}rect(c,3,-86,2,86,'rgba(150,170,210,.35)');c.restore();
  if(lamp>.02){for(let i=0;i<16;i++)rect(c,628+Math.sin(t*3+i)*6-(14-i*.5)/2,HZ+14+i*7,14-i*.5,1.6,`rgba(120,255,225,${.35*lamp*(1-i/16)})`)}
  poly(c,[[590,HZ+14],[618,HZ-2],[640,HZ+8],[676,HZ+1],[706,HZ+14]],'#0b1022');
  mist(c,HZ+14,16,'130,150,185',.6,-t*7,2);c.restore();
  /* premier plan : le Veilleur de dos sur le parapet du Clocher */
  rect(c,-10,478,980,70,'#1b1c3a');for(let x=0;x<960;x+=110){rect(c,x+14,452,58,28,'#1b1c3a');rect(c,x+14,450,58,3,'rgba(224,232,255,.7)')}rect(c,0,477,960,3,'rgba(224,232,255,.5)');
  for(let x=0;x<960;x+=62)rect(c,x,508,2,40,'rgba(6,6,20,.7)');
  LB.drawWatcher(c,238,478,'idle',t,{id:74,ink:'#070a18',scale:1.15,lamp:.9+.1*Math.sin(t*3)});
  snow(c,t,.6);vign(c,.6);
}
/* 5 : à l'aube, vers la côte */
function oAube(c,p,t){
  const HZ=282,s=ez(p*1.02);
  c.save();cam(c,1.1-.1*ez(p),480,290,480,270);
  rect(c,-100,-100,1160,HZ+101,lg(c,0,0,0,HZ,[[0,'#2a3462'],[.45,'#6a6090'],[.75,'#c88a8a'],[1,'#ffd2a0']]));
  const sy=HZ+30-62*ez(p);glow(c,730,sy,330,'255,205,140',.75);c.save();c.beginPath();c.rect(-100,-100,1160,HZ+100);c.clip();moon(c,730,sy,46,['#fff6dc','#ffe0a8','#ffbc80'],'255,220,160');c.restore();
  mist(c,HZ-70,26,'255,196,170',.5,t*5,1);
  rect(c,-100,HZ,1160,300,lg(c,0,HZ,0,470,[[0,'#c89aa0'],[.25,'#6a6a94'],[1,'#2a3258']]));
  const r=rn(88);for(let i=0;i<90;i++){const y=HZ+3+r()*r()*150,w=8+r()*30,x=730+(r()-.5)*(60+(y-HZ)*2.2);rect(c,x-w/2+Math.sin(t*2+i)*3,y,w,1.4,`rgba(255,226,180,${.15+.4*r()*(1-(y-HZ)/170)})`)}
  /* la côte et le phare éteint au large */
  c.save();c.translate(846,HZ+3);c.rotate(.12);poly(c,[[-5,0],[-3,-30],[3,-30],[5,0]],'#3a3050');rect(c,-4,-36,8,6,'#3a3050');poly(c,[[-5,-36],[0,-43],[5,-36]],'#3a3050');c.restore();
  ridge(c,330,14,139,'rgba(88,72,112,.0)');
  path(c,'M-100 292Q90 276 210 320Q330 356 470 356Q560 366 600 398L520 600H-100Z','#4c3e66');
  mist(c,372,34,'214,170,190',.55,-t*8,2);
  const G1=new Path2D('M-100 356Q110 350 240 400Q420 452 640 462Q820 478 1060 540V640H-100Z');c.fillStyle=lg(c,0,350,0,540,[[0,'#332a50'],[1,'#12102a']]);c.fill(G1);
  brush(c,G1,[-60,350,1000,200],260,'rgba(255,190,160,.14)',44,.2,22,3);
  /* le sentier */
  c.strokeStyle='rgba(230,196,190,.35)';c.lineCap='round';c.lineWidth=13;c.beginPath();c.moveTo(20,372);c.bezierCurveTo(180,392,250,430,420,446);c.bezierCurveTo(520,456,590,450,640,466);c.stroke();
  const B=(a,b,cc,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*b+3*v*u*u*cc+u*u*u*d};
  const x=B(20,180,250,420,.12+.86*s),y=B(372,392,430,446,.12+.86*s),k=.62+.34*s;
  c.fillStyle='rgba(12,8,26,.5)';c.beginPath();c.ellipse(x+4,y+2,30*k,4*k,0,0,TAU);c.fill();
  LB.drawWatcher(c,x,y,'walk',t,{id:75,scale:k,glow:.45});
  for(let i=0;i<26;i++){const rr=rn(300+i),gx=rr()*960,gy=440+rr()*110;c.strokeStyle='#17122c';c.lineWidth=2;for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(gx+j*3,gy+8);c.quadraticCurveTo(gx+j*5,gy-6,gx+j*8+Math.sin(t*1.5+i)*3,gy-14);c.stroke()}}
  c.restore();vign(c,.42);
}
/* 6 : à suivre */
function oSuite(c,p,t,lt){
  rect(c,0,0,960,540,lg(c,0,0,0,540,[[0,'#02040c'],[.45,'#062030'],[1,'#07414a']]));
  c.save();c.globalCompositeOperation='screen';for(let i=0;i<6;i++){const x=140+i*140+Math.sin(t*.5+i)*30;poly(c,[[x,-20],[x+34,-20],[x-60+i*8,560],[x-170+i*8,560]],'rgba(70,200,190,.05)')}c.restore();
  const yb=lp(250,372,ez(lt/5));
  c.save();c.translate(480,yb);c.rotate(Math.sin(t*.8)*.11);c.scale(.82,.82);c.translate(-BELL[0],-BELL[1]-40);c.filter='brightness(.55) saturate(.6) hue-rotate(110deg)';BEL3.bell(c,0);c.restore();
  glow(c,480,yb+30,150,'110,255,225',.16+.1*Math.sin(t*2));
  const r=rn(121);for(let i=0;i<46;i++){const x=r()*960,u=(r()+t*(.04+r()*.07))%1,y=560-u*580;c.strokeStyle=`rgba(160,255,235,${.35*Math.sin(u*Math.PI)})`;c.lineWidth=1.2;c.beginPath();c.arc(x+Math.sin(t*1.4+i)*8,y,1.5+r()*3.5,0,TAU);c.stroke()}
  mist(c,530,70,'20,80,90',.7,t*10,3);vign(c,.55);
  LB.nextCard(c,lt,{n:2,name:'Silent Bells',col:LB.CH_COL[2]});
}

const SEQ={
 intro:[
  {d:6,fr:'Depuis mille hivers, la montagne brûle sous sa pierre.',draw:iMont},
  {d:7,fr:"Dans les vallées, les villages dorment, à l'abri d'un unique pont de pierre. Sous son arche dort une fonderie oubliée de tous, même de ceux qui veillent.",draw:iVal},
  {d:7,fr:"Sur le pont, une seule silhouette : le Veilleur, membre d'un ordre qui protège les Flèches liées. Sa lanterne vit avec lui.",draw:iVeil},
  {d:9.5,fr:"Cette nuit, une chaîne cède sous la montagne. Le Colosse de braise remonte vers la lumière.",draw:iChaine},
  {d:7.5,fr:'Si le Veilleur tombe, le feu atteindra les villages.',draw:iFace}],
 outro:[
  {d:9.5,fr:"La grande cloche s'est tue. Au sommet du Clocher, le Colosse de braise n'est plus qu'une statue de pierre noire, à genoux face à la cloche. Allumé par le Veilleur, le fanal veille désormais sur lui.",draw:oStatue},
  {d:6.5,fr:"Dans les vallées, les villages dorment encore. Ils ne sauront jamais ce qui s'est joué cette nuit au-dessus de leurs toits.",draw:oVal},
  {d:9.5,fr:"Une à une, les Flèches liées ont répondu à l'appel. De sommet en sommet, leurs cloches ont porté la nouvelle à travers les montagnes, et sous chaque tour, la pierre a tremblé.",draw:oFleches},
  {d:8,fr:"Toutes les cloches ont répondu. Toutes, sauf une. Au large, le Phare Noyé est resté muet, comme si les profondeurs lui avaient imposé le silence.",draw:oPhare},
  {d:6,fr:"À l'aube, lanterne à la main, le Veilleur s'est mis en route vers la côte.",draw:oAube},
  {d:7,col:'#4fe0cc',fr:"Chapitre II · Silent Bells. À suivre.",draw:oSuite}]};

/* ---- lecteur : même cadre que LB.cine (fondu au noir, légende dessous) ---- */
const ui=document.createElement('div');ui.id='maq';
ui.innerHTML=`<style>
#maq{position:fixed;inset:0;z-index:9999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px;font-family:'DM Sans',system-ui,sans-serif;color:#f0e8df}
#maq .box{width:min(100%,calc((100dvh - 170px)*16/9));aspect-ratio:16/9}#maq canvas{width:100%;height:100%;display:block}
#maq p{margin:0;min-height:4.4em;max-width:760px;text-align:center;font-size:clamp(13px,2.2vw,20px);line-height:1.45;text-wrap:balance}
#maq .bar{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
#maq button{background:none;border:1px solid #ff9a35;color:#f0e8df;border-radius:8px;padding:10px 18px;font:700 15px 'DM Sans',system-ui,sans-serif;min-height:44px;cursor:pointer}
#maq button.on{background:#ff9a35;color:#14080a}</style>
<div class="box"><canvas></canvas></div><p></p><div class="bar"><button data-s="intro">▶ Intro</button><button data-s="outro">▶ Outro</button><button data-n>Plan suivant</button><button data-x>Pause</button></div>`;
document.body.appendChild(ui);
const cv=ui.querySelector('canvas'),c=cv.getContext('2d'),cap=ui.querySelector('p');cv.width=960*K;cv.height=540*K;
const AUD={};for(const k of ['intro','outro']){const a=new Audio();a.preload='auto';a.src=(window.__SON||{})[k]||'';AUD[k]=a}
let cur=null,T=0,last=0,paused=false;
function frame(name,t){const S=SEQ[name];let acc=0,i=0;for(;i<S.length;i++){if(t<acc+S[i].d)break;acc+=S[i].d}
  const end=i>=S.length;if(end){i=S.length-1;acc-=S[i].d;t=acc+S[i].d-.001}
  const s=S[i],lt=t-acc,p=lt/s.d,al=Math.min(1,lt/.8,(s.d-lt)/.8);
  c.setTransform(K,0,0,K,0,0);c.globalAlpha=1;c.filter='none';rect(c,0,0,960,540,'#000');c.save();s.draw(c,p,t,lt,s.d);c.restore();
  c.setTransform(K,0,0,K,0,0);const a=end?0:1-cl(al);if(a>0){c.globalAlpha=a;rect(c,0,0,960,540,'#000');c.globalAlpha=1}
  if(cap.textContent!==s.fr)cap.textContent=s.fr;cap.style.color=s.col||'';cap.style.opacity=end?1:cl(Math.min(lt-.5,s.d-.5-lt)/.6);
  return {i,end}}
function loop(now){if(!cur)return;const dt=Math.min(.1,(now-last)/1000);last=now;
  if(!paused){const a=AUD[cur];if(!a.paused&&!a.ended&&Math.abs(a.currentTime-T)>.25)T=a.currentTime;else T+=dt}
  const r=frame(cur,T);if(r.end){return}requestAnimationFrame(loop)}
function play(name){for(const a of Object.values(AUD))a.pause();const running=cur&&T<SEQ[cur].reduce((s,x)=>s+x.d,0);cur=name;T=0;paused=false;last=performance.now();
  const a=AUD[name];a.currentTime=0;a.play().catch(()=>{});ui.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===name));ui.querySelector('[data-x]').textContent='Pause';if(!running)requestAnimationFrame(loop)}
ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.s){cur=null;requestAnimationFrame(()=>play(b.dataset.s))}
  else if(!cur)return;
  else if('n' in b.dataset){let acc=0;for(const s of SEQ[cur]){acc+=s.d;if(acc>T+.05)break}const was=T;T=acc;AUD[cur].currentTime=Math.min(acc,AUD[cur].duration||acc);last=performance.now();if(was<acc)requestAnimationFrame(()=>{})}
  else if('x' in b.dataset){paused=!paused;paused?AUD[cur].pause():AUD[cur].play().catch(()=>{});b.textContent=paused?'Reprendre':'Pause'}});
/* le jeu dessous ne doit rien entendre */
for(const ev of ['keydown','keyup','pointerdown','pointerup','touchstart','touchend','click'])ui.addEventListener(ev,e=>e.stopPropagation());
buildStatic();frame('intro',3);
return {frame,SEQ,K,cv};
})();
