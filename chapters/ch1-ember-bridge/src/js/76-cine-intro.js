/* ---------- cinématique d'introduction (cadre commun LB.cine, shared/js/24-cine.js ; drapeau « vue » lb-ch1-intro) ----------
   Nouvelle direction artistique (maquette docs/decisions/da/ch1-intro-outro.js, décision 2026-11-28-ch1-intro-outro.md) : mêmes cinq plans,
   dessinés pour le Chapitre I avec les vrais décors du jeu (bgFar, bgBridge, BRD, BEL3), le vrai Colosse (COLOSSE.draw) et le vrai Veilleur.
   DA : aides de dessin communes à l'intro et à l'outro (80-cine-outro.js). Calques hors écran créés une seule fois (ombres du Colosse, nuages, tracés des crêtes). */
const DA=(()=>{
const TAU=Math.PI*2;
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
function village(c,x,y,n,seed,t,s=1,lit=1){const r=rn(seed);for(let i=0;i<n;i++){const hx=x+(r()-.5)*150*s,hy=y+(r()-.5)*26*s,w=(15+r()*13)*s,h=(10+r()*9)*s;
  rect(c,hx,hy,w,h,'#1a1128');poly(c,[[hx-3*s,hy],[hx+w/2,hy-9*s-r()*5*s],[hx+w+3*s,hy]],'#251734');
  if(lit){const f=.75+.25*Math.sin(t*3+i*2+seed);glow(c,hx+w*.4,hy+h*.5,14*s,'255,190,100',.5*f*lit);rect(c,hx+w*.3,hy+h*.3,w*.2,h*.38,`rgba(255,210,130,${f*lit})`)}
  if(i%3===0)for(let k=0;k<4;k++){const u=(t*.14+k/4+i*.17)%1;glow(c,hx+w*.8+u*18*s+Math.sin(t+k)*3,hy-8*s-u*46*s,(4+u*9)*s,'190,160,200',.28*(1-u))}}}
/* phase I : la masse dans le dos, la boule pendue au poing au bout de sa chaîne (bando = 1 : boule en bandoulière) */
const ptCol=(p,x,y)=>{const dr=p.drop+(p.plie||0)*26,co=Math.cos(p.lean),si=Math.sin(p.lean),PY=-124;return [p.sx*co*x-si*y+si*PY,p.sx*si*x+co*y+PY+dr-co*PY]};
function arme(p){if(p.ham)return p;const f=ptCol(p,-70+(p.dF||0),-215),H=[f[0]+p.off[0],f[1]+p.off[1]];
  return {...p,sag:p.sag===20?36:p.sag,tip:p.tip||[H[0]-30,Math.min(-36,H[1]+100)],ham:{P:[94,-256],a:-62,g:50,wN:0,wF:0,s:p.bando||0,r:1}}}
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
    const sec=reduce?0:br&&lt<A4.casse+.6?(1-(lt-A4.casse)/.6)*12:0;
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
  const sec=reduce?0:choc(A4.g1,.35)*7+choc(A4.g2,.35)*8+choc(A4.impact,.8)*18+(lt>A4.pont&&lt<A4.g1?2.5*cl((lt-A4.pont)/1):0)+(lt>A4.cri&&lt<A4.cri+1?3:0);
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
  LB.title(c,lt,A5.titre,{col:LB.CH_COL[1],sub:_('CHAPTER I · EMBER BRIDGE','CHAPITRE I · EMBER BRIDGE')});
}
return {TAU,cl,ez,lp,rn,mk,lg,glow,rect,poly,path,brush,ridge,mist,stars,moon,embers,snow,cam,vign,village,iMont,iVal,iVeil,iChaine,iFace};
})();
const CINE=(()=>{
  const cx=LB.cine.mount().cx;
  const SC=[
    {d:6,en:'For a thousand winters, the mountain has burned beneath its stone.',fr:'Depuis mille hivers, la montagne brûle sous sa pierre.'},
    {d:7,en:'In the valleys below, the villages sleep, kept safe by a single stone bridge. Beneath its arch lies a foundry forgotten by all, even by those who keep watch.',fr:"Dans les vallées, les villages dorment, à l'abri d'un unique pont de pierre. Sous son arche dort une fonderie oubliée de tous, même de ceux qui veillent."},
    {d:7,en:'On the bridge, a lone silhouette: the Watcher, a member of an order sworn to protect the Bound Spires. His lantern lives with him.',fr:"Sur le pont, une seule silhouette : le Veilleur, membre d'un ordre qui protège les Flèches liées. Sa lanterne vit avec lui."},
    {d:9.5,en:'Tonight, a chain gives way beneath the mountain. The Ember Colossus climbs toward the light.',fr:"Cette nuit, une chaîne cède sous la montagne. Le Colosse de braise remonte vers la lumière."},
    {d:7.5,en:'If the Watcher falls, the fire will reach the villages.',fr:'Si le Veilleur tombe, le feu atteindra les villages.'}
  ];
  /* plans : dessinés par les fonctions de DA, sur le contexte du cadre (repère 960 x 540) */
  const DRAW=[(p,t,lt,st,c)=>DA.iMont(c,p,t),(p,t,lt,st,c)=>DA.iVal(c,p,t),(p,t,lt,st,c)=>DA.iVeil(c,p,t),(p,t,lt,st,c)=>DA.iChaine(c,p,t,lt),(p,t,lt,st,c)=>DA.iFace(c,p,t,lt)];
  /* sons du carton, calés sur les temps du plan 4 (A4 : rupture de la chaîne à 1,5 s, cri à 7,7 s sur 9,5 s) : le tintement de la lanterne (carton 3), la rupture (carton 4), le rugissement au cri (carton 4) */
  const CUE={2:[[.3,()=>{toneA(660,.9,'sine',.04,200);toneA(990,1.1,'sine',.025,0)}]],3:[[1.5/9.5,()=>boom(1.2,.12)],[7.7/9.5,()=>roar()]]};
  return LB.cine.create({key:'intro',scenes:SC.map((s,i)=>Object.assign({draw:DRAW[i],cue:CUE[i]},s))});
})();
