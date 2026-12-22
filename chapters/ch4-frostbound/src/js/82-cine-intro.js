/* ---------- FI : les cinq plans de l'intro (planche docs/planches/c4-cines-da.html, bouton Après) ----------
   Un plan : (p, t, lt, st, c) => dessin ; p avancement, t temps du film, lt temps du plan. Tous les temps sont dans CT4. */
const FI=(()=>{
const {R,T,V,TAU,cl,ez,lp,rn,lg,poly,css,ramp,lisse,ligne,brise,forme,neige,glacons,cristal,tour}=K4,{E,Q,piece,kM,sg,PT,EN,ecrit,dehors,vig4,planTour,pontVers,B4,D}=CI;
/* ---------- 1 : la tour IV de loin, la route ensevelie ---------- */
const i1=(p,t,lt,st,c)=>{const A=CT4.i1;c.save();D.cam(c,lp(A.z[0],A.z[1],ez(p)),lp(A.fx[0],A.fx[1],p),lp(A.fy[0],A.fy[1],p));planTour(c,t,0);G4.neigeAir(c,t*.7,0);c.restore();vig4(c)};
/* ---------- intro 4 : le bout des glaces ---------- */
/* sérac : bloc de glacier à trois pans, dessus de neige, crevasses */
function serac(c,x,y,w,h,s,k){const r=rn(s*7+1),q=k||0,cz=(r()-.5)*.5,d=r()<.5?-1:1;c.save();c.transform(1,0,cz,1,-cz*y,0);const L=x-w/2,Z=x+w/2,m=x+w*(-.08+.3*r()),hg=h*(d<0?1.16:.78+.1*r()),hd=h*(d<0?.74+.1*r():1.1),S0=[[L,y-hg*.92],[L+w*.2,y-hg],[m,y-(hg+hd)*.5-h*.05],[Z-w*.14,y-hd],[Z,y-hd*.9]];
  poly(c,[[L,y],S0[0],S0[1],S0[2],[m-w*.05,y-h*.5],[m,y]],T('glace',.26+q));poly(c,[[m,y],[m-w*.05,y-h*.5],S0[2],S0[3],S0[4],[Z+w*.05,y]],T('glace',.6+q));poly(c,[[L,y],S0[0],[L+w*.12,y-hg*.8],[L+w*.18,y-h*.36],[L+w*.1,y]],T('glace',.12+q));poly(c,[[Z-w*.2,y-hd*.93],S0[4],[Z+w*.05,y],[Z-w*.12,y],[Z-w*.2,y-h*.4]],T('glace',.84+q));
  /* éclats en écharpe, crevasses obliques, veines claires */
  for(let i=0;i<4;i++){const u=.12+i*.2+r()*.08,yy=y-h*(1-u)*.9,a=w*(.2+.24*r());poly(c,[[m-a,yy+a*.5],[m-w*.02,yy],[m-a*.2,yy+a*.7]],T('glace',.4+q+.16*r()));poly(c,[[m,yy+4],[m+a*.9,yy-a*.35],[m+a*.55,yy+a*.4]],T('glace',.78+q+.14*r()))}
  brise(c,[S0[2],[m-w*.05,y-h*.5],[m,y]],T('glace',1,.95),1.6);brise(c,[[L+w*.2,y-hg*.82],[m-w*.12,y-h*.52],[L+w*.3,y-h*.3],[m-w*.1,y-h*.08]],T('glace',.02,.65),1.8);brise(c,[[Z-w*.12,y-h*.7],[m+w*.16,y-h*.44],[Z-w*.08,y-h*.2]],T('glace',.2,.6),1.4);brise(c,[S0[4],[Z+w*.05,y]],T('neige',1),1.8);
  const N=[S0[0],[L+w*.2,y-hg-4],[m,S0[2][1]-5],[Z-w*.14,y-hd-5],S0[4],[Z-w*.2,y-hd*.93+4],[m+w*.06,S0[2][1]+h*.05],[L+w*.24,y-hg+h*.06]];poly(c,N,T('neige',.98));poly(c,[S0[0],[L+w*.24,y-hg+h*.06],[m+w*.06,S0[2][1]+h*.05],[m,S0[2][1]+h*.09],[L+w*.16,y-hg+h*.12]],T('neige',.5));c.restore()}
const dune4=(c,P,v0,v1,seed)=>{/* champ de neige : corps, versant d'ombre, crête de lune, touches couchées */const p=new Path2D();p.moveTo(-190,560);p.lineTo(-190,P[0][1]);P.forEach((q,i)=>{const n=P[i+1];n?p.quadraticCurveTo(q[0],q[1],(q[0]+n[0])/2,(q[1]+n[1])/2):p.lineTo(1150,q[1])});p.lineTo(1150,560);p.closePath();const y=Math.min(...P.map(q=>q[1]));
  c.fillStyle=lg(c,0,y,0,y+120,[[0,T('neige',v0)],[1,T('neige',v1)]]);c.fill(p);c.save();c.clip(p);c.save();c.translate(-26,9);c.strokeStyle=T('neige',v1-.22,.45);c.lineWidth=16;c.stroke(p);c.restore();c.save();c.translate(10,5);c.strokeStyle=T('neige',1,.55);c.lineWidth=9;c.stroke(p);c.restore();B4(c,null,[-190,y,1340,150],70,T('neige',1,.13),seed,-.05,80,6);B4(c,null,[-190,y+10,1340,150],60,T('neige',0,.13),seed+3,-.08,70,7);c.restore();c.strokeStyle=T('neige',1);c.lineWidth=2;c.stroke(p)};
const loin4=()=>LB.cacheLayer(1300,100,c=>{c.translate(E,-338);dune4(c,[[-170,360],[60,346],[300,368],[430,356],[640,370],[860,346],[1010,368],[1130,358]],.78,.5,41);dune4(c,[[-170,392],[120,372],[300,398],[600,378],[720,398],[980,380],[1130,396]],.7,.42,43)},{jet:true,k:kM(1.3)});
const sol5=()=>LB.cacheLayer(1300,150,c=>{c.translate(E,-392);dune4(c,[[-170,416],[60,412],[300,414],[540,408],[800,414],[1130,408]],.86,.36,47);const r=rn(51);
  for(let i=0;i<13;i++){const x=300+r()*820,y=430+r()*104,w=40+r()*70;lisse(c,[[x-w,y+2],[x-w*.3,y-w*.1],[x+w*.3,y-w*.09],[x+w,y+1],[x+w*.2,y+w*.06]],1);c.fillStyle=T('neige',1,.5);c.fill();lisse(c,[[x-w,y+3],[x-w*.2,y+w*.05],[x+w,y+3],[x+w*.1,y+w*.14]],1);c.fillStyle=T('neige',.1,.26);c.fill()}
  /* la glace, à gauche : plaque nue, facettes et crevasses ; son bord casse, la neige commence */
  const G=[[-170,408],[130,409],[196,414],[226,424],[212,440],[250,456],[232,476],[276,498],[254,520],[290,548],[-170,548]],p=forme(G);c.fillStyle=T('neige',.1,.6);c.save();c.translate(8,5);c.fill(p);c.restore();c.fillStyle=T('glace',.42);c.fill(p);c.save();c.clip(p);for(let i=0;i<46;i++){const x=-170+r()*450,y=408+r()*140,w=26+r()*54,h=5+r()*12;poly(c,[[x,y],[x+w*.6,y-h*.6],[x+w,y+h*.3],[x+w*.4,y+h]],T('glace',.24+r()*.44,.8));if(r()<.5)brise(c,[[x,y],[x+w*.6,y-h*.6],[x+w,y+h*.3]],T('glace',1,.6),1.1)}
  for(let i=0;i<9;i++){let x=-160+r()*380,y=412+r()*120;const P=[[x,y]];for(let k=0;k<4;k++){x+=16+r()*22;y+=(r()-.45)*16;P.push([x,y])}brise(c,P.map(q=>[q[0]+1,q[1]+2]),T('glace',.02,.6),2.6);brise(c,P,T('glace',1,.9),1.2)}B4(c,null,[-170,408,460,140],40,T('glace',1,.18),53,-.1,60,4);c.restore();brise(c,G.slice(1,10),T('glace',1),2.4);brise(c,G.slice(1,10).map(q=>[q[0]+3,q[1]+4]),T('glace',.2),2.4)},{jet:true,k:kM(1.4)});
const seracs=()=>LB.cacheLayer(440,300,c=>{c.translate(E,-126);for(const [x,w,h,s,k] of [[-150,90,240,1,-.1],[-84,74,206,2,-.08],[6,60,150,3,-.06],[70,52,112,4,-.05],[-120,100,170,5,0],[-40,84,134,6,0],[40,66,96,7,.02],[106,50,66,8,.03],[156,40,42,9,.04],[194,28,22,10,.05],[-150,80,86,11,.03],[-64,70,60,12,.05],[14,54,40,13,.05],[84,44,26,14,.05]])serac(c,x,414,w,h,s,k);neige(c,-176,214,416,10,57,1)},{jet:true,k:kM(1.3)});
/* chaleur de la lanterne sur la neige : touches couchées, à leur place dans le sol (elles ne glissent pas avec lui) */
function chaud4(c,x,y,f){for(let j=0;j<5;j++)for(let i=Math.floor((x-130)/26);i<(x+150)/26;i++){const h=P1D.HS(i,j+3),px=i*26+h*18,py=y-13+j*9+h*5,q=Math.hypot((px-x)/132,(py-y-4)/27);if(q>=1)continue;const w=(11+10*h)*(1-.3*q);c.fillStyle='rgba(255,164,82,'+(f*.8*(1-q))+')';c.beginPath();c.moveTo(px-w,py+1);c.quadraticCurveTo(px-w*.2,py-3.4,px+w,py);c.quadraticCurveTo(px+w*.1,py+3,px-w,py+1);c.fill()}}
const pasV=(c,x,y,k)=>{c.fillStyle=T('neige',.06,.7*k);c.beginPath();c.ellipse(x,y,7.4,2.7,.04,0,TAU);c.fill();c.strokeStyle=T('neige',1,.95*k);c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.ellipse(x+.6,y+1,7.8,3,.04,-.3,2.3);c.stroke();c.fillStyle=T('neige',.9,.8*k);c.beginPath();c.ellipse(x-9,y+1.6,2.8,1.1,0,0,TAU);c.fill()};
const ombreV=(c,x,y,s)=>{c.fillStyle='rgba(14,46,96,.42)';c.beginPath();c.moveTo(x-17*s,y);c.quadraticCurveTo(x,y-5*s,x+17*s,y);c.lineTo(x-20*s,y+38*s);c.quadraticCurveTo(x-42*s,y+45*s,x-58*s,y+38*s);c.closePath();c.fill()};
/* l'aileron, au loin : la plume du Grand Blanc, petite et sombre ; il fend la neige, le sillon se referme */
function aileron4(c,lt,t){const F=CT4.i4fin,[a,b,d,e]=F.t;if(lt<a||lt>e)return;const u=sg(lt,a,e),x=lp(F.x[0],F.x[1],u),up=sg(lt,a,b)*(1-sg(lt,d,e)),H=30*up,y=F.y,x0=Math.min(F.x[0]+6,x+F.sillon);
  if(x0>x+4){for(const [w,col,dy] of [[4.6,T('neige',.12,.75),0],[2,T('neige',1,.95),-2.6]]){c.fillStyle=col;c.beginPath();c.moveTo(x,y+dy-w*.4);c.quadraticCurveTo((x+x0)/2,y+dy-w,x0,y+dy);c.quadraticCurveTo((x+x0)/2,y+dy+w*.7,x,y+dy+w*.5);c.fill()}}
  if(H>1){c.save();c.beginPath();c.rect(x-30,y-60,80,61);c.clip();c.translate(x,y+30-H);const g=v=>css(ramp(R.encre,v));c.fillStyle=g(.28);c.fill(new Path2D('M-9 2C-7 -12 -2 -24 11 -32C10 -22 11 -12 17 2Z'));c.fillStyle=g(.7);c.fill(new Path2D('M4 2C3 -12 5 -24 11 -32C10 -22 11 -12 17 2Z'));c.strokeStyle=T('neige',.95);c.lineWidth=1;c.stroke(new Path2D('M11 -32C10 -22 11 -12 17 2'));c.restore()}
  if(up>.05){const r=rn(31);c.fillStyle=T('neige',1,.95);c.beginPath();for(let i=0;i<12;i++){const k=(t*1.6+r())%1,px=x+4+k*24*(r()<.3?-.5:1),py=y-Math.sin(k*Math.PI)*(5+r()*8)*up,z=(1.6-k)*.9*up;c.moveTo(px+z,py);c.arc(px,py,z,0,TAU)}c.fill()}}
const i4=(p,t,lt,st,c)=>{const A=CT4.i4,[tx,tby]=A.tw,ts=.3,u=sg(lt,A.walk[0],A.walk[1]),x=lp(A.from,A.to,u),q=Q;dehors(c,t);
  c.drawImage(q.m1,-E-60-((t*3)%50),tby-2,1560,120);c.drawImage(q.pit,tx-150*ts,tby-14*ts,300*ts,240*ts);c.drawImage(q.pit,tx-250,tby-6,120,110);pontVers(c,tx,tby,ts,600);c.drawImage(q.t4,tx-100*ts,tby-392*ts,200*ts,420*ts);c.drawImage(q.m1,-E-160+((t*2)%60),tby+18,1560,110);
  c.drawImage(q.loin,-E,338,1300,100);aileron4(c,lt,t);c.drawImage(q.ser,-E,126,440,300);c.drawImage(q.sol,-E,392,1300,150);
  for(let fx=A.ice+44,k=0;fx<x-16;fx+=A.step,k++)pasV(c,fx,A.y+(k%2?5:-1),cl((x-16-fx)/20));
  chaud4(c,x+34,A.y+4,1);ombreV(c,x,A.y+1,A.s);c.save();c.translate(x,A.y);c.scale(A.s,A.s);LB.drawWatcher(c,0,0,u>0&&u<1?'walk':'idle',t,{id:3});c.restore();
  G4.neigeAir(c,t*.8,0);vig4(c)};
piece('loin',loin4,['i4']);piece('sol',sol5,['i4']);piece('ser',seracs,['i4']);
/* ---------- intro 5 : la terrasse, le titre ---------- */
const FRERES=Array.from({length:6},(_,i)=>({wx:470+i*120,v:i%3,s:[1,.96,1.03][i%3],dy:[0,-6,3][i%3]}));   /* les Frères, deux par deux */
const i5=(p,t,lt,st,c)=>{const A=CT4.i5,u=cl(lt/A.walk),x=lp(A.from,VX,ez(u)),y=VY,k=ez(cl(lt/1.4));
  /* la terrasse est cadrée plus bas et la lune est à droite : le nom et la ligne du chapitre ont tout le ciel */
  c.fillStyle='#07102e';c.fillRect(-E,0,1300,A.bas+2);const LU=P1D.LU,l0=LU.slice();[LU[0],LU[1]]=A.lune;c.save();c.translate(0,A.bas);P1D.decor(c,t,0,{pull:0,open:0,lt:0,voute:Q.cielT,mats:A.mats},x+48,1e5);
  FRERES.forEach((b,i)=>{const pair=i%2===0,g=Math.max(0,Math.sin(t*1.6+i*.9+(pair?0:Math.PI))),R0=POSE.rest,w=.85*Math.pow(cl(1-Math.abs(b.wx-x-48)/190),1.2);
    const o=BR4.dessine(c,b.wx,BY,{v:b.v,s:b.s,dy:b.dy,i},{pose:{hn:[R0.hn[0]-10*g,R0.hn[1]-14*g],hf:R0.hf,palm:g>.3?'up':'hold'},yaw:pair?0:1,bob:g*1.2,warm:w},t);if(o.mouth)G4.buee(c,o.mouth,(t+i*.7)%2.2,1)});
  ombreV(c,x,y+1,1);LB.drawWatcher(c,x,y,u<1?'walk':'idle',t,{id:5});G4.neigeAir(c,t,0);P1D.avant(c,t,0);c.restore();LU[0]=l0[0];LU[1]=l0[1];vig4(c);
  c.save();c.translate(480,128);c.scale(1.85,1);{const g=c.createRadialGradient(0,0,30,0,0,190);g.addColorStop(0,'rgba(3,12,40,'+.62*k+')');g.addColorStop(.6,'rgba(3,12,40,'+.44*k+')');g.addColorStop(1,'rgba(3,12,40,0)');c.fillStyle=g;c.fillRect(-200,-190,400,380)}c.restore();
  LB.title(c,lt,A.titre,{col:CHAPTER.color,sub:LB.chapterName(CHAPTER.n,CHAPTER.title)})};
/* le ciel de ce plan : celui de la terrasse, lune à droite */
piece('cielT',()=>{const L=P1D.LU,l=L.slice();[L[0],L[1]]=CT4.i5.lune;const q=P1D.ciel();[L[0],L[1]]=l;return q},['i5']);
/* ---------- intro 2 : les novices copient le registre ---------- */
const ecritoire=()=>LB.cacheLayer(130,140,c=>{c.translate(66,128);const w=v=>T('bois',v);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(0,1,34,5,0,0,TAU);c.fill();
  poly(c,[[-20,2],[20,2],[12,-8],[-12,-8]],w(.3));poly(c,[[4,2],[20,2],[12,-8],[4,-8]],w(.6));poly(c,[[-6,-6],[6,-6],[4,-66],[-4,-66]],w(.26));poly(c,[[1.6,-6],[6,-6],[4,-66],[1.6,-66]],w(.66));for(const y of [-22,-44])poly(c,[[-8,y],[8,y],[6,y-5],[-6,y-5]],w(.5));
  /* dessus incliné vers le Frère, page posée */
  poly(c,[[-44,-62],[28,-86],[42,-74],[-32,-48]],w(.42));poly(c,[[-32,-48],[42,-74],[42,-67],[-32,-41]],w(.16));poly(c,[[-44,-62],[-32,-48],[-32,-41],[-44,-55]],w(.56));brise(c,[[-44,-62],[28,-86]],w(.95),1.6);brise(c,[[-32,-48],[42,-74]],w(.78),1);
  poly(c,[[-32,-61],[20,-78],[31,-69],[-22,-51]],PT(.66));poly(c,[[-32,-61],[-6,-69.5],[4,-60],[-22,-51]],PT(.92));c.strokeStyle=EN(.2);c.lineWidth=1;c.beginPath();for(let i=0;i<4;i++){c.moveTo(-26+i*2.5,-60+i*2.2);c.lineTo((14-((i*7)%5)*4)+i*2.5,-73+((i*7)%5)*1.3+i*2.2)}c.stroke();
  poly(c,[[31,-79],[38,-81],[39,-74],[32,-72]],T('verre',.2));neige(c,-46,-12,-58,4,3,1);glacons(c,-30,38,-44,17,5,7)},{jet:true,k:kM(1.6)});
/* le registre d'origine : grand livre ouvert, enchaîné à son lutrin de pierre */
const registre4=()=>LB.cacheLayer(210,200,c=>{c.translate(104,184);const st=v=>T('pierre',v);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(0,2,60,8,0,0,TAU);c.fill();
  const base={eye:-120,D:600,side:1,R:R.pierre},lum=a=>.16+.1*Math.cos(a)+.62*Math.pow(Math.max(0,(Math.sin(a)-.05)/.95),1.25);let v;V.revol(c,{...base,prof:()=>36,y0:2,y1:-9,hh:11,sw:16,seed:3,lum});v=V.revol(c,{...base,prof:()=>28,y0:-9,y1:-18,hh:9,sw:14,seed:5,lum});V.arete(c,v,-18,R.pierre,1,1,1.2);
  V.revol(c,{...base,prof:y=>13+Math.pow((y+60)/42,2)*5,y0:-18,y1:-104,hh:12,sw:13,seed:7,lum});v=V.revol(c,{...base,prof:y=>14+(-y-100)*.8,y0:-100,y1:-114,hh:7,sw:12,seed:9,lum});V.arete(c,v,-114,R.pierre,1,1,1.2);
  /* pupitre, livre : couverture de cuir, tranches, deux pages bombées */
  poly(c,[[-70,-108],[66,-128],[72,-116],[-64,-95]],T('bois',.2));poly(c,[[-72,-114],[64,-134],[66,-126],[-70,-106]],T('cuir3',.34));brise(c,[[-72,-114],[64,-134]],T('cuir3',.8),1.4);
  const page=(s,q)=>{const x0=-4,y0=-124,X=x0+s*62,Y=y0-s*9.4;c.fillStyle=PT(q-.3);c.beginPath();c.moveTo(x0,y0+4);c.quadraticCurveTo(x0+s*24,y0-s*3.6-5,X,Y+6);c.lineTo(X,Y);c.quadraticCurveTo(x0+s*24,y0-s*3.6-14,x0,y0-4);c.fill();c.fillStyle=PT(q);c.beginPath();c.moveTo(x0,y0-4);c.quadraticCurveTo(x0+s*24,y0-s*3.6-14,X,Y);c.lineTo(X-3,Y-15);c.quadraticCurveTo(x0+s*22,y0-s*3.6-29,x0-3,y0-18);c.fill();
    c.strokeStyle=EN(.1);c.lineWidth=1.1;for(let i=0;i<4;i++){c.beginPath();const z=-6-i*3;c.moveTo(x0+s*7-i*.6,y0+z-s*1.6-1.6);c.quadraticCurveTo(x0+s*24-i*.6,y0+z-s*3.6-7.6,X-s*7-i*.6,Y+z+6-4.6);c.stroke()}};page(-1,.7);page(1,.95);brise(c,[[-4,-120],[-7,-142]],PT(.1),1.6);
  poly(c,[[2,-122],[7,-123],[7,-100],[4.5,-104],[2,-99]],T('cuir3',.6));
  P1D.chaine(c,[60,-122],[30,-14],20,.7);P1D.chaine(c,[-66,-104],[-28,-12],16,.8);neige(c,-72,-34,-113,6,11,1);neige(c,-34,34,-9,6,13,1);glacons(c,-66,68,-103,18,15,8);cristal(c,-34,-2,-.6,24,5,-.05);cristal(c,36,-1,.5,30,6,.05);cristal(c,28,0,.1,18,4,.05)},{jet:true,k:kM(1.6)});
/* petite plume des novices, tenue par la main qui écrit */
const plumette=(c,x,y,a,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);brise(c,[[0,0],[0,-12]],PT(.5),1.3);c.fillStyle=PT(.62);c.fill(new Path2D('M0 -8Q-7 -20 1 -40Q3 -22 0 -8Z'));c.fillStyle=PT(.98);c.fill(new Path2D('M0 -8Q7 -20 1 -40Q-1 -22 0 -8Z'));c.restore()};
const i2=(p,t,lt,st,c)=>{const A=CT4.i2,LU=P1D.LU,l0=LU[0];c.save();D.cam(c,A.z,lp(A.fx[0],A.fx[1],ez(p)),A.fy);P3.SALLE.fond(c,t,{vx:-3e3,lan:0});c.drawImage(Q.reg,88-104,432-184,210,200);LU[0]=480;
  [[258,430,0,.94],[388,433,1,.98],[522,437,2,1.02]].forEach(([x,y,v,s],i)=>{const cy=((t+i*.7)%A.cyc)/A.cyc,wr=Math.sin(cy*TAU)*4,lift=cy>.86?Math.sin((cy-.86)/.14*Math.PI)*6:0,k=s*.92;
    const o=BR4.dessine(c,x,y,{v,s,dy:0,i},{pose:{hn:[-50+wr,-64-lift],hf:[-15,-60],palm:'down'},penche:.09+.02*Math.sin(cy*TAU)},t);c.drawImage(Q.ecr,x-72*s-66*k,y+4-128*k,130*k,140*k);
    if(o.hand)plumette(c,o.hand[0]-7*s,o.hand[1]+7*s,.42+.05*Math.sin(cy*TAU*3),s*.95);if(o.mouth)G4.buee(c,o.mouth,(t+i*1.1)%3.1,1)});LU[0]=l0;
  P3.SALLE.devant(c,t);c.restore();vig4(c)};
piece('ecr',ecritoire,['i2']);piece('reg',registre4,['i2']);
/* ---------- intro 3 : la même page, recopiée chaque jour ---------- */
/* feuille en plongée : même repère que la planche validée */
function feuille4(c,x,y,a,w,h,v,enc,seed,n,f){c.save();c.translate(x,y);c.transform(1,0,-.3,.68,0,0);c.rotate(a);c.fillStyle='rgba(4,10,26,.42)';poly(c,[[-w/2-9,-h/2+12],[w/2-4,-h/2+8],[w/2-5,h/2+11],[-w/2-10,h/2+13]],c.fillStyle);
  const p=new Path2D(`M${-w/2} ${-h/2}L${w/2-3} ${-h/2-2}Q${w/2+3} 0 ${w/2} ${h/2-16}L${w/2-15} ${h/2}Q0 ${h/2+4} ${-w/2-2} ${h/2-1}Q${-w/2+3} 0 ${-w/2} ${-h/2}Z`);c.fillStyle=lg(c,w/2,-h/2,-w/2,h/2,[[0,PT(v)],[.55,PT(v-.12)],[1,PT(v-.3)]]);c.fill(p);c.save();c.clip(p);B4(c,null,[-w/2,-h/2,w,h],36,PT(1).replace(',1)',',.2)'),seed,-.04,70,7);B4(c,null,[-w/2,-h/2,w,h],30,'rgba(48,86,124,.10)',seed+2,.1,60,9);c.fillStyle='rgba(48,86,124,.2)';c.fillRect(-w/2,-h/2,14,h);
  /* givre dans un coin */ligne(c,[[-w/2,h/2-50],[-w/2+30,h/2-34],[-w/2+44,h/2]],'rgba(255,255,248,.5)',7);c.restore();
  poly(c,[[w/2,h/2-16],[w/2-15,h/2],[w/2-13,h/2-13]],PT(v-.36));c.strokeStyle=PT(1);c.lineWidth=1.8;c.beginPath();c.moveTo(-w/2,-h/2);c.lineTo(w/2-3,-h/2-2);c.quadraticCurveTo(w/2+3,0,w/2,h/2-16);c.stroke();if(enc)ecrit(c,-w/2+20,-h/2+28,w-42,n||16,18,enc,seed,null,1.7);if(f)f();c.restore()}
const table3=()=>LB.cacheLayer(1300,380,c=>{c.translate(E,-196);const w=v=>T('bois',v),Y=x=>250-(x+60)*.0407;c.fillStyle=w(.16);poly(c,[[-180,Y(-180)],[1140,Y(1140)],[1140,590],[-180,590]],w(.17));
  /* planches en fuite, veines, usure ; la fenêtre les frise depuis la droite */
  for(let i=0;i<9;i++){const a=i/9,b=(i+1)/9,q=u=>Math.pow(u,1.5)*362,P=[[-180,Y(-180)+12+q(a)],[1140,Y(1140)+12+q(a)*1.04],[1140,Y(1140)+12+q(b)*1.04-2],[-180,Y(-180)+12+q(b)-2]];poly(c,P,w(.17+.05*((i*5)%3)));c.save();c.clip(forme(P));const y=P[0][1],h=P[3][1]-y+44;B4(c,null,[300,y-50,860,h+50],34,w(.62).replace(',1)',',.2)'),i*3+1,-.045,150,2.6+i*.4);B4(c,null,[-180,y-20,1320,h+20],36,w(0).replace(',1)',',.4)'),i*3+2,-.045,170,2.4+i*.4);c.restore();brise(c,[P[0],P[1]],w(.5),1.3);brise(c,[P[3],P[2]],w(.02),2)}
  poly(c,[[-180,Y(-180)],[1140,Y(1140)],[1140,Y(1140)+12],[-180,Y(-180)+12]],w(.46));brise(c,[[-180,Y(-180)],[1140,Y(1140)]],w(.96),2);neige(c,-150,70,254,12,3,1);neige(c,930,1130,212,10,5,1);
  /* flaque de lune par la fenêtre, coupée par les plombs */
  c.save();c.globalAlpha=.2;for(let i=0;i<4;i++)poly(c,[[700+i*62,216],[752+i*62,214],[634+i*85,590],[560+i*85,590]],T('glace',.8));c.restore();
  const enc=[.0,.2,.36,.5,.62];for(let k=0;k<5;k++)feuille4(c,176+k*30,378-k*10,-.13+k*.05,250,330,.72+.045*k,css(ramp(R.encre.slice(0,3).concat(['#5d84a2','#8fb1bf']),enc[k]*1.25)),40);
  feuille4(c,610,360,.04,250,330,.99,'#86a6b8',40,10);
  /* ombre de la lanterne, encrier gelé */
  c.fillStyle='rgba(4,10,26,.42)';c.beginPath();c.moveTo(846,300);c.lineTo(930,300);c.lineTo(836,372);c.lineTo(752,366);c.fill();
  c.save();c.translate(446,452);c.scale(1.6,1.6);c.fillStyle='rgba(4,10,26,.45)';c.beginPath();c.moveTo(-14,0);c.lineTo(14,2);c.lineTo(-12,20);c.lineTo(-34,15);c.fill();poly(c,[[-17,2],[-14,-20],[14,-20],[17,2],[0,6]],T('verre',.12));poly(c,[[2,5],[4,-20],[14,-20],[17,2]],T('verre',.5));poly(c,[[8,0],[9,-17],[12,-17],[14,0]],T('verre',.95));poly(c,[[-11,-20],[11,-20],[9,-27],[-9,-27]],T('fer',.3));poly(c,[[1,-20],[11,-20],[9,-27],[1,-27]],T('fer',.7));c.fillStyle=EN(0);c.beginPath();c.ellipse(0,-27,7,2.2,0,0,TAU);c.fill();cristal(c,-15,3,-.5,18,4,0);cristal(c,16,3,.6,15,3.6,.1);cristal(c,-9,5,-.1,12,3.4,.06);c.restore()},{jet:true,k:kM(1.4)});
/* la main du novice, la plume et la manche ; la pointe de la plume est en (0, 0) */
const main3=()=>LB.cacheLayer(500,530,c=>{c.translate(40,190);const m=v=>T('main',v),rb=v=>T('robe',v);
  const seg=(a,b,wa,wb,v)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,f=(k0,k1,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(a[0]+nx*wa*k0,a[1]+ny*wa*k0);c.lineTo(b[0]+nx*wb*k0,b[1]+ny*wb*k0);c.arc(b[0],b[1],wb*.98,Math.atan2(ny*k0,nx*k0),Math.atan2(-ny,-nx),nx*ny>9);c.lineTo(b[0]-nx*wb*k1,b[1]-ny*wb*k1);c.lineTo(a[0]-nx*wa*k1,a[1]-ny*wa*k1);c.closePath();c.fill()};
    c.lineCap='round';c.strokeStyle=m(.04);c.lineWidth=wa+wb+4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=m(v);c.lineWidth=wa+wb;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();const s=ny>0?-1:1;c.strokeStyle=m(v+.28);c.lineWidth=(wa+wb)*.42;c.beginPath();c.moveTo(a[0]+nx*wa*.42*s,a[1]+ny*wa*.42*s);c.lineTo(b[0]+nx*wb*.42*s,b[1]+ny*wb*.42*s);c.stroke()};
  /* ombre sur la page */
  c.fillStyle='rgba(4,14,40,.34)';lisse(c,[[4,8],[26,2],[60,20],[190,150],[330,330],[230,330],[70,110],[20,52]],1);c.fill();
  /* manche : grande nappe de plis qui descend vers la droite, embouchure sombre, bord givré */
  const M0=[[84,-46],[172,-36],[290,40],[430,190],[540,340],[400,420],[250,330],[140,150],[74,42]];lisse(c,M0,1);c.fillStyle=rb(.16);c.fill();c.save();lisse(c,M0,1);c.clip();
  for(const [a,b,z,v] of [[[90,-50],[470,250],40,.7],[[92,-26],[460,310],32,.5],[[88,-6],[420,350],28,.36],[[84,14],[370,380],26,.24],[[80,32],[310,400],22,.12]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;c.fillStyle=rb(v);c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2+nx*-14,(a[1]+b[1])/2+ny*-14,b[0],b[1]);c.lineTo(b[0]+nx*z*2,b[1]+ny*z*2);c.quadraticCurveTo((a[0]+b[0])/2+nx*z,(a[1]+b[1])/2+ny*z,a[0]+nx*z*.7,a[1]+ny*z*.7);c.fill();c.strokeStyle=rb(Math.min(1,v+.24));c.lineWidth=2.4;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2-nx*14,(a[1]+b[1])/2-ny*14,b[0],b[1]);c.stroke()}
  for(const [x,y,l] of [[130,-14,46],[168,34,60],[150,66,50],[214,90,70],[250,60,80],[300,150,90]]){c.fillStyle=rb(.06);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.4,y+l*.5,x+l,y+l*.62);c.quadraticCurveTo(x+l*.5,y+l*.34,x,y);c.fill()}B4(c,null,[80,-60,380,400],70,rb(1).replace(',1)',',.14)'),7,.5,40,3);c.restore();
  c.save();c.translate(82,0);c.rotate(-.14);for(const [rx,ry,col,dx] of [[21,48,rb(.5),0],[18.6,45.6,rb(.96),1.6],[15,40,'#030a1e',2.6]]){c.fillStyle=col;c.beginPath();c.ellipse(dx,0,rx,ry,0,0,TAU);c.fill()}c.restore();
  /* poignet, trois doigts repliés contre la page, paume */
  seg([92,-2],[64,-6],12,12,.36);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(90,0,9,17,-.14,0,TAU);c.fill();
  for(let i=2;i>=0;i--){const b=[58-i*2,12+i*7],k=[32-i*1.5+i*4,20+i*7],e=[24+i*6,31+i*5.6];seg(b,k,8.2,7,.3-.05*i);seg(k,e,6.8,5.4,.38-.05*i)}
  c.fillStyle=m(.05);c.beginPath();c.ellipse(61,-5,23,20,-.2,0,TAU);c.fill();c.fillStyle=m(.42);c.beginPath();c.ellipse(61,-5,21,18,-.2,0,TAU);c.fill();c.fillStyle=m(.66);lisse(c,[[44,-14],[58,-23],[76,-20],[80,-8],[66,-10],[52,-4]],1);c.fill();c.fillStyle=m(.9);lisse(c,[[50,-16],[60,-22],[74,-19],[72,-15],[60,-16]],1);c.fill();
  for(let i=0;i<3;i++)brise(c,[[47+i*3,1+i*6],[58+i*3,-1+i*5]],m(.1),1.6);
  /* la plume : hampe, vexille à deux tons, barbes fendues */
  const px=u=>[u*74-0,-u*172],nr=[.92,.39],V0=[],V1=[];for(let i=0;i<=10;i++){const u=.3+i*.07,w=15*Math.sin(Math.PI*Math.min(1,(i+.6)/11))*(1+.2*(i%2)),q=px(u);V0.push([q[0]-nr[0]*w*1.15-u*u*8,q[1]-nr[1]*w]);V1.push([q[0]+nr[0]*w*.8-u*u*8,q[1]+nr[1]*w*.8])}const q0=px(.27),q1=[px(1.04)[0]-10,px(1.04)[1]],ax=[];for(let i=0;i<=8;i++){const u=.27+i*.093,q=px(u);ax.push([q[0]-u*u*8,q[1]])}
  poly(c,[q0,...V0,q1,...ax.slice().reverse()],PT(.96));poly(c,[q0,...V1,q1,...ax.slice().reverse()],PT(.62));for(let i=1;i<9;i+=2)brise(c,[ax[Math.min(8,i)],[V0[i+1][0],V0[i+1][1]+5]],PT(.66),1.1);for(let i=2;i<9;i+=2)brise(c,[ax[Math.min(8,i)],[V1[i+1][0],V1[i+1][1]+4]],PT(.4),1.1);
  ligne(c,[[0,0],px(.14),px(.3),ax[4],q1],PT(.3),3.2);ligne(c,[[1,-1],px(.14),px(.3),ax[4],q1],PT(1),1.5);poly(c,[[0,0],[5,-14],[9,-13],[7,-6]],EN(.02));
  /* index et pouce sur la hampe ; articulations givrées */
  seg([52,-18],[31,-36],7.6,7,.5);seg([31,-36],[17,-24],6.8,5.4,.56);seg([48,2],[30,-8],7.6,6.4,.44);seg([30,-8],[17,-17],6.2,5.4,.52);for(const [x,y] of [[17,-25],[17,-17]]){c.fillStyle=m(.98);c.beginPath();c.ellipse(x-1.6,y-1,2.6,2,.4,0,TAU);c.fill()}
  for(const [x,y,a,l] of [[34,-42,-.5,11],[56,-24,.1,13],[70,-22,.5,11],[29,-42,-.9,8]])cristal(c,x,y,a,l,2.6,.1);neige(c,50,78,-21,5,3,1);
  /* givre au bord de la manche */
  for(let i=0;i<7;i++){const a=.6+i*.32,x=82+Math.cos(a)*18,y=Math.sin(a)*46;poly(c,[[x-3,y],[x+3.4,y],[x+.4,y+9+((i*5)%4)*4]],T('glace',.86))}},{jet:true,k:kM(1.5)});
const i3=(p,t,lt,st,c)=>{const A=CT4.i3,z=lp(A.z[0],A.z[1],ez(p));c.drawImage(Q.mur,-E,0,1300,270);
  c.save();D.cam(c,z,500,300);c.drawImage(Q.tab,-E,196,1300,380);
  /* la lueur de lune derrière la lanterne gelée, puis la lanterne */
  c.save();c.translate(884,152);c.scale(1.55,1.55);c.drawImage(Q.fgel,-48,-34,96,150);{const g=.5+.5*Math.sin(t*.9);c.globalAlpha=.35+.4*g;poly(c,[[10,26],[17,26],[14,46]],T('glace',1));c.globalAlpha=1}c.restore();
  /* la ligne du jour s'écrit, plus pâle encore */
  const u=sg(lt,A.line[0],A.line[1]);let B;c.save();c.translate(610,360);c.transform(1,0,-.3,.68,0,0);c.rotate(.04);B=ecrit(c,-105,-137+10*18,208,6,18,'#a9c2cb',44,u,1.7);const M=c.getTransform();c.restore();
  const n=Math.min(5,Math.floor(u*6)),q=new DOMPoint(B[0],B[1]).matrixTransform(M).matrixTransform(c.getTransform().inverse()),on=u>0&&u<1,lv=on&&(u*6-n)<.04?6:0;
  c.drawImage(Q.main,q.x-40+Math.sin(t*13)*(on?1.1:0),q.y-190-lv+Math.sin(t*17)*(on?1.3:0),500,530);
  /* poussière de givre qui tombe dans la lumière */
  {const r=rn(8);c.fillStyle=T('neige',1,.8);c.beginPath();for(let i=0;i<26;i++){const k=(t*(.03+.05*r())+r())%1,x=520+r()*560-k*120+Math.sin(t*.8+i)*9,y=40+k*430,z9=(.8+r()*1.5)*Math.sin(k*Math.PI);c.moveTo(x+z9,y);c.arc(x,y,Math.max(.1,z9),0,TAU)}c.fill()}c.restore();vig4(c)};
/* la salle derrière la table, dans l'ombre : rien n'y bouge, un calque suffit */
piece('mur',()=>LB.cacheLayer(1300,270,c=>{c.translate(E,0);c.save();D.cam(c,2.1,352,268);P3.SALLE.fond(c,0,{vx:-3e3,lan:0});c.restore();c.fillStyle='rgba(3,12,40,.5)';c.fillRect(-E,0,1300,270)},{jet:true,k:kM(1)}),['i3']);
piece('tab',table3,['i3']);piece('main',main3,['i3']);
return[i1,i2,i3,i4,i5]})();
