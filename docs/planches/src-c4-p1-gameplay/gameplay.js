/* ---------- Planche C4 · P1 · gameplay en marche continue (décision docs/decisions/2026-12-21-c4-p1-gameplay.md) ----------
   Une seule prise : tout est fonction du temps T (s). Le Veilleur reste à l'écran en VX, la terrasse défile (cam).
   Les sorts sont posés dans le monde et arrivent sur lui pile à l'impact (th). Rien ne saute : positions et gestes sont des courbes continues.
   Réglages de la planche dans K (à reporter dans une table du chapitre au code, jamais en dur). */
const K={V:56,LEAP:94,GAP:[12.9,29.4,61.3,80.6,126.7,128.6,136.3,137.5],WALL:[83.2],HOP:[5.66],LES:{th:5.72,stop:3.3,form:1},FALL:{g:3,D:200},PUSH:30,ROLL:3.2,PASS:12,REC:40,JUMP:64,SIDE:32,
  hit:57.8,
  r1:{tS:64.5,tR:75,form0:63.1,form1:65.9,lift:65.5,cond:65.8,h0:67.1,h1:69.4,blocks:[70.5,71.4,72.3],lunge:72.8,part0:74,part1:76.4},
  r2:{t0:98.5,t1:126},
  ult:{Tp:140,th:[132.5,133.75,135],tc:138.6},
  tE:140.4,card:144.8,END:152};
const bell=x=>{x=Math.abs(x);return x>=1?0:Math.pow(Math.cos(x*Math.PI/2),2)};
const spd=t=>K.V*(1-es((t-K.r1.tS)/1.4)+es((t-K.r1.tR)/1.4))*(1-es((t-K.tE)/2.6))*(1-es((t-K.LES.stop)/.9)+es((t-(K.LES.th-.22))/.45));
const FT1=K.GAP[K.FALL.g]-.16-K.FALL.D/K.V;   /* la chute : instant où il arrive au bord sans sauter */
const GDT=1/60,CAMT=new Float32Array(Math.ceil(K.END/GDT)+3);
(()=>{let x=0;for(let i=0;i<CAMT.length;i++){CAMT[i]=x;x+=spd(i*GDT)*GDT}})();
const camAt=t=>{t=cl(t,0,K.END);const f=t/GDT,i=Math.floor(f);return lerp(CAMT[i],CAMT[Math.min(i+1,CAMT.length-1)],f-i)-K.REC*es((t-K.hit)/.55)-K.PUSH*es((t-K.r1.h0)/(K.r1.h1-K.r1.h0))+K.GAP.concat(K.HOP).reduce((a,g)=>a+K.LEAP*es((t-(g-.16))/.52),0)-K.FALL.D*es((t-(FT1+1.75))/.3)};
const CAMF=camAt(K.END),CAMS=camAt(K.r1.tS+2);

/* ---------- les Frères de la prise : Tp = instant où le Veilleur passe à sa hauteur ; c = ses coups (k, th = impact, hold = geste tenu, dir -1 = rappel, de derrière) ---------- */
const DEF=[
  {Tp:11.5,c:[{k:'gel',th:8.6}]},
  {Tp:18.5,c:[{k:'lance',th:15.6}]},
  {Tp:26.5,c:[{k:'boule',th:21}]},
  {Tp:35,c:[{k:'pages',th:31.6}]},
  {Tp:42,c:[{k:'lance',th:37.2,hold:.9},{k:'gel',th:38.6},{k:'gel',th:39.7,echo:1}]},
  {Tp:51,c:[{k:'boule',th:45.2,big:1},{k:'lance',th:46.6},{k:'gel',th:47.8}]},
  {Tp:60,c:[{k:'mur',th:54},{k:'pages',th:55.3,long:1.5},{k:'lance',th:K.hit,hit:1}],noc:1},
  {bar:0},{bar:1},{bar:2},
  {Tp:89.5,c:[{k:'pages',th:86.1},{k:'gel',th:92.7,dir:-1}]},
  {Tp:98.5,c:[{k:'lance',th:90.5},{k:'gel',th:95.1}]},
  {Tp:107.5,c:[{k:'gel',th:104},{k:'lance',th:105.2}]},
  {Tp:116.5,c:[{k:'lance',th:111.9},{k:'gel',th:113.1}]},
  {Tp:125.5,c:[{k:'gel',th:120.9},{k:'lance',th:122.1}]},
  {ult:1,Tp:K.ult.Tp}
];
const LEAD={mur:2.4,gel:1.2,lance:1.25,pages:1.3,boule:3.95};
const BAR=[{x0:270,x1:240,y1:BY-2},{x0:400,x1:302,y1:VY+14},{x0:530,x1:266,y1:VY+48}];
const GB=DEF.map((d,i)=>{const b={i,v:i%3,s:[1,.96,1.03][i%3],dy:[0,-6,3][i%3],c:(d.c||[]).map(q=>Object.assign({dir:1,hold:0},q)),noc:d.noc,bar:d.bar,ult:d.ult};
  if(d.bar!=null){b.wx=CAMS+VX+BAR[d.bar].x0;b.tc=K.r1.lunge+.68+d.bar*.12;b.dy=0}
  else{b.Tp=d.Tp;b.wx=camAt(d.Tp)+VX+K.PASS;b.tc=d.noc?null:d.ult?K.ult.tc:d.Tp-1.5}
  b.c.forEach(q=>{q.t0=q.echo?q.th-1.1:q.th-LEAD[q.k]-q.hold});return b});
/* le chœur (rage 2) : trois Frères dépassés se remettent en marche derrière le Veilleur et lancent ensemble */
const FOL=[150,96,40];
for(let k=0;k<3;k++){const b={i:GB.length,v:(k+1)%3,s:[1,.96,1.03][(k+1)%3],dy:[0,8,-4][k],fol:k,tc:null,
  c:[{k:'gel',th:101.6},{k:'lance',th:110},{k:'pages',th:118.6,long:1.3}].map(q=>Object.assign({dir:-1,hold:0,dup:k>0},q))};
  b.c.forEach(q=>{q.t0=q.th-LEAD[q.k]});b.wx=0;GB.push(b)}
END=CAMF+560;POSTS.length=0;for(let x=300;x<END-60;x+=480)POSTS.push(x);

/* ---------- gestes du Veilleur, tirés des coups : un seul bouton, saut (au sol) ou pas de côté (à hauteur) ---------- */
const EV={jump:[],side:[],hold:[],charge:[],press:[]};
GB.forEach(b=>b.c.forEach(q=>{if(q.hit||q.dup)return;if(q.k==='pages'&&q.long)EV.hold.push([q.th-.2,q.th+q.long+.05]);else if((q.k==='boule'&&q.big)||q.k==='mur')EV.charge.push(q.th);else(q.k==='gel'||q.k==='boule'?EV.jump:EV.side).push(q.th)}));
EV.charge.push(K.LES.th);K.WALL.forEach(t=>EV.charge.push(t));EV.jump.push(K.ult.th[0],K.ult.th[2]);K.GAP.forEach(g=>EV.jump.push(g));EV.side.push(K.ult.th[1]);
EV.jump.forEach(t=>EV.press.push([t-.22,.2]));EV.side.forEach(t=>EV.press.push([t-.2,.2]));
EV.hold.forEach(e=>EV.press.push([e[0],e[1]-e[0]]));EV.charge.forEach(t=>EV.press.push([t-.85,.63]));
EV.press.push([K.r1.h0-.2,K.r1.h1-K.r1.h0+.2]);K.r1.blocks.forEach(t=>EV.press.push([t-.18,.2]));EV.press.push([K.r1.lunge,.2]);

/* ---------- poses des Frères (coude toujours plié, jamais de bras raide) ---------- */
const PZ={gel:POSE.down,lance:{hn:[-46,-90],hf:POSE.rest.hf,palm:'up'},pages:{hn:[-44,-82],hf:POSE.rest.hf,palm:'up'},
  boule:{hn:[-55,-50],hf:[-40,-55],palm:'down'},bouleBack:{hn:[-26,-58],hf:[-16,-62],palm:'down'},
  ult:{hn:[-46,-126],hf:[-38,-128],palm:'hold'},ultDip:{hn:[-50,-70],hf:[-42,-72],palm:'hold'}};
/* levée du geste d'un coup : monte avant l'annonce, retombe en glissant après le coup */
function castRaise(q,T){const a0=q.k==='boule'?q.th-K.ROLL-.75:q.t0-.3,a1=q.k==='boule'?q.th-K.ROLL+1:q.th+.15;return es((T-a0)/.55)*(1-es((T-a1)/.6))}
function castPose(q,T){if(q.k==='mur')return mixPose(POSE.rest,POSE.lift,castRaise(q,T));if(q.k!=='boule')return mixPose(POSE.rest,PZ[q.k],castRaise(q,T));
  const tr=q.th-K.ROLL,back=es((T-(tr-.75))/.4)*(1-es((T-(tr-.3))/.3)),push=es((T-(tr-.3))/.34)*(1-es((T-(tr+1))/.7));
  return mixPose(mixPose(POSE.rest,PZ.bouleBack,back),PZ.boule,push)}
/* état d'un Frère à T : place (monde), pose, sens, lanterne */
function broState(b,T){const st={wx:b.wx,y:BY,sc:1,o:{}},o=st.o;let pz=POSE.rest,w=0,face=1;
  if(b.bar!=null){const R=K.r1,B=BAR[b.bar],g=ez((T-R.form0-b.bar*.25)/(R.form1-R.form0-.5))*(1-ez((T-R.part0-b.bar*.2)/(R.part1-R.part0-.4)));
    st.wx=CAMS+VX+lerp(B.x0,B.x1,g);st.y=lerp(BY,B.y1,g);st.sc=1+.05*g*b.bar;o.bob=Math.abs(Math.sin(T*5.2+b.bar))*1.6*bell((g-.5)*2);
    const lift=es((T-R.lift-b.bar*.12)/.7)*(1-es((T-(b.tc+.1))/.5));pz=mixPose(POSE.rest,POSE.lift,lift);w=lift;
  }else if(b.ult){const U=K.ult;st.y=lerp(VY+4,BY,ez((T-(U.tc+.1))/1.15));o.bob=Math.abs(Math.sin(T*5.2))*1.6*bell(((T-(U.tc+.1))/1.15-.5)*2);
    const up=es((T-(U.th[0]-3.1))/.8)*(1-es((T-(U.tc+.05))/.5));let dip=0;U.th.forEach(th=>{dip=Math.max(dip,bell((T-(th-1.2))/.5))});
    pz=mixPose(mixPose(POSE.rest,PZ.ult,up),PZ.ultDip,dip*up*.8);w=up;
  }else{if(b.i===0){const r=es((T-(K.LES.form-.5))/.6)*(1-es((T-(K.LES.form+1.7))/.7));if(r>.001){pz=mixPose(POSE.rest,POSE.lift,r);w=r}}
    for(const q of b.c){const r=castRaise(q,T);if(r>.001){pz=castPose(q,T);w=Math.max(w,r)}
      if(q.dir<0&&b.fol==null){const tr=broTurn(cl((T-(q.t0-.95))/.85),1,-1);face=tr.face;o.etr=tr.etr;o.dos=tr.dos;o.relit=es((T-(q.t0-.5))/.6)*(1-es((T-(q.th+.3))/.8))}}}
  if(b.fol!=null){const k=b.fol,R2=K.r2;st.wx=camAt(T)+lerp(-130-50*k,FOL[k],es((T-(R2.t0+.3*k))/2.4))-330*es((T-(R2.t1-1.5))/3.5);face=-1;o.relit=1;o.bob=Math.abs(Math.sin(T*5+k*1.3))*1.7}
  o.pose=pz;o.face=face;o.w=w;
  /* lanterne : brisée au contre (tc) ; un rappel la rallume faiblement */
  let br=b.tc==null?0:cl((T-b.tc)/.5);if(o.relit>0){br=lerp(br,.5,o.relit);o.w=Math.max(o.w,.7*o.relit)}o.br=br;
  /* la garde cède au contre : léger recul du buste, sans secousse */
  if(b.tc!=null)o.dx=5*bell((T-b.tc-.12)/.3)*(face||1);
  return st}
/* main proche et lanterne d'un Frère, dans le monde (mêmes calculs que drawBro, sans dessiner) */
function broPts(b,st){const s=b.s*st.sc,fx=Math.sign(st.o.face||1)*(st.o.etr==null?1:st.o.etr),n=ik(SH_N,st.o.pose.hn).H,f=ik(SH_F,st.o.pose.hf).H,
  Wp=p=>[st.wx+(st.o.dx||0)+p[0]*s*fx,st.y+b.dy+p[1]*s];return{hand:Wp(n),lant:Wp([f[0]-1,f[1]+15]),mouth:Wp([-22,-126]),feet:[st.wx,st.y+b.dy]}}

/* ---------- le Veilleur : marche continue, saut ou pas de côté sur le même bouton ---------- */
function heroState(T){const h={y:VY,air:0,side:0,sq:1,pose:'walk',k:1,glow:0,v:spd(T)};
  for(const j of EV.jump){const d=T-(j-.22);if(d<-.1||d>1)continue;const u=cl((d-.06)/.52);h.air=Math.max(h.air,4*u*(1-u));h.sq-=.09*bell((d-.03)/.07)+.11*bell((d-.64)/.13)}
  /* tenir : il reste sur le bord tant que le flot passe ; tenir puis relâcher (grosse boule, mur de glace) : il se ramasse, le relâcher le lance plus haut */
  for(const e of EV.hold)h.side=Math.max(h.side,es((T-e[0])/.2)*(1-es((T-e[1])/.36)));
  for(const j of EV.charge){const tr=j-.22,d=T-tr;if(d<-.7||d>1.2)continue;const cr=es((d+.63)/.25)*(1-es(d/.07)),u=cl((d-.04)/.72);h.air=Math.max(h.air,4*u*(1-u)*1.95);h.sq-=.2*cr+.13*bell((d-.84)/.14)}
  for(const s of EV.side){const d=T-(s-.2);if(d<0||d>1)continue;h.side=Math.max(h.side,es(d/.2)*(1-es((d-.48)/.38)))}
  h.y=VY-K.JUMP*h.air+K.SIDE*h.side;h.gy=VY+K.SIDE*h.side;
  const R=K.r1;
  if(h.v<7)h.pose='idle';
  if(T>=R.h0-.2&&T<R.h1+.1)h.pose='hold';
  for(const b of R.blocks)if(T>=b-.18&&T<b+.22){h.pose='block';h.blk=T-(b-.18)}
  if(T>=R.lunge&&T<R.lunge+2.2){h.pose='lunge';h.k=T-R.lunge}
  if(T>=K.hit&&T<K.hit+.5)h.pose='hurt';
  /* chute dans une brèche : il marche dans le vide, tombe, la lanterne s'enfonce */
  {const d=T-(FT1+.55);if(d>=0&&d<1.25){h.pose='fall';h.k=d*.55;h.fall=d;h.y=VY+560*d*d;h.air=cl(d*3)}}
  for(const b of GB)if(b.tc!=null&&b.bar==null&&b.fol==null)h.glow=Math.max(h.glow,bell((T-b.tc+.05)/.3));
  return h}
function drawHero(c,T,h){const sh=1-.45*h.air;c.fillStyle='rgba(6,12,20,'+(.4*sh)+')';c.beginPath();c.ellipse(VX,h.gy+1,30*sh,5*sh,0,0,TAU);c.fill();
  const o={id:1,k:h.k};if(h.pose==='walk'||h.pose==='idle'){if(h.sq!==1)o.anim={sy:h.sq,sx:2-h.sq};if(h.glow>.02){o.glow=.25+.75*h.glow;o.lit=h.glow>.45?1:0}}
  let r=null;c.save();if(h.fall!=null){c.beginPath();c.rect(0,0,W,VY+8);c.rect(VX-70,VY,190,H);c.clip()}
  try{r=LB.drawWatcher(c,VX,h.y,h.pose,T,o)}catch(e){console.error(e)}c.restore();
  return r&&r.lx!=null?[r.lx,r.ly]:[VX+45,h.y-140]}

/* ---------- pièces de dessin des sorts (aplats à deux tons, liseré clair ; givre = signal) ---------- */
function iceSpike(c,x,y,h,w){if(h<1)return;poly(c,[[x-w,y],[x-w*.2,y-h],[x+w*.9,y]],'#6f97b6');poly(c,[[x-w*.2,y-h],[x+w*.9,y],[x+w*.1,y]],'#47708f');strk(c,[[x-w+1,y-1],[x-w*.2,y-h]],'rgba(226,238,248,.7)',1.2)}
function lanceShape(c,x,y,a,g){if(g<=0)return;c.save();c.translate(x,y);c.rotate(a);const Ln=122*g;c.scale(1,1.35);
  poly(c,[[0,0],[-Ln*.2,-4.6],[-Ln,-1.2],[-Ln-7,0],[-Ln,1.2],[-Ln*.2,4.6]],'#6f97b6');poly(c,[[0,0],[-Ln-7,0],[-Ln,1.2],[-Ln*.2,4.6]],'#47708f');
  strk(c,[[-1,-.4],[-Ln*.2,-4.4],[-Ln,-1.2]],'rgba(226,238,248,.75)',1.2);
  if(g>.6){poly(c,[[-Ln*.34,-4],[-Ln*.46,-10],[-Ln*.5,-3.4]],'#8fb0c8');poly(c,[[-Ln*.34,4],[-Ln*.46,10],[-Ln*.5,3.4]],'#3c5a76')}
  c.restore()}
function pageShape(c,x,y,a,fl,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s*(.35+.65*Math.abs(fl)));
  poly(c,[[-8,-6],[8,-6],[8,6],[-8,6]],'#c9d3da');poly(c,[[-8,1],[8,1],[8,6],[-8,6]],'#9fb0be');
  c.fillStyle='rgba(60,80,104,.45)';c.fillRect(-5.5,-3.6,11,1);c.fillRect(-5.5,-1.2,8,1);c.fillStyle='rgba(60,80,104,.28)';c.fillRect(-5.5,2.4,10,1);
  c.fillStyle='rgba(236,244,250,.7)';c.fillRect(-8,-6,16,1);c.restore()}
function bookShape(c,x,y,op,dir){if(op<=0)return;c.save();c.translate(x,y-4);c.scale(dir*1.45,1.45);const a=.15+.75*op;
  const wx=Math.sin(a)*13,wy=Math.cos(a)*13;
  poly(c,[[0,2],[-wx,2-wy],[-wx,-7-wy],[0,-7]],'#141d28');poly(c,[[0,2],[wx,2-wy],[wx,-7-wy],[0,-7]],'#1b2733');
  poly(c,[[0,0],[-wx+1.5,1-wy],[-wx+1.5,-6-wy],[0,-6.5]],'#aebdc9');poly(c,[[0,0],[wx-1.5,1-wy],[wx-1.5,-6-wy],[0,-6.5]],'#c9d3da');
  strk(c,[[wx-1.5,-6-wy],[0,-6.5],[-wx+1.5,-6-wy]],'rgba(236,244,250,.6)',1);c.restore()}
function snowBall(c,x,y,r,rot,flat){if(r<1.5)return;c.fillStyle='rgba(6,12,20,.3)';c.beginPath();c.ellipse(x,y+1,r*1.05,r*.26,0,0,TAU);c.fill();
  c.save();c.translate(x,y-r*flat);c.scale(1,flat);const p=new Path2D();p.arc(0,0,r,0,TAU);c.fillStyle='#c3d1dd';c.fill(p);c.save();c.clip(p);
  c.fillStyle='#8a9eb0';c.beginPath();c.arc(-r*.34,r*.36,r*1.02,0,TAU);c.fill();c.fillStyle='#c3d1dd';c.beginPath();c.arc(r*.16,-r*.2,r*.92,0,TAU);c.fill();
  c.rotate(rot);for(let k=0;k<5;k++){const a=k*1.257,d=r*(.35+.1*(k%3));c.fillStyle=k%2?'rgba(98,120,140,.55)':'rgba(236,244,250,.6)';c.beginPath();c.ellipse(Math.cos(a)*d,Math.sin(a)*d,r*.17,r*.1,a,0,TAU);c.fill()}
  c.restore();c.strokeStyle='rgba(236,244,250,.7)';c.lineWidth=1.3;c.beginPath();c.arc(0,0,r-.6,-2.5,-.5);c.stroke();c.restore()}
/* élan ambre du contre : un trait qui file de la lanterne du Veilleur à celle du Frère, puis s'éteint */
function elan(c,a,b,d){if(d<-.16||d>.12)return;const u1=es((d+.16)/.16),u0=es((d+.08)/.18),p1=L2(a,b,u1),p0=L2(a,b,u0),n=[-(b[1]-a[1]),b[0]-a[0]],l=Math.hypot(n[0],n[1])||1,w=3.4*(1-cl(d/.12));
  poly(c,[p0,[p1[0]+n[0]/l*w,p1[1]+n[1]/l*w],[p1[0]+(b[0]-a[0])/l*8,p1[1]+(b[1]-a[1])/l*8],[p1[0]-n[0]/l*w,p1[1]-n[1]/l*w]],'#f2b866');
  strk(c,[p0,p1],'#ffe6a8',1.6)}

/* ---------- les quatre sorts ; ph : 'sol' (sous les personnages), 'dos' (derrière le Veilleur), 'dev' (devant) ---------- */
function gelPts(b,q,st){const A=[st.wx-q.dir*34,st.y+b.dy+6],I=[camAt(q.th)+VX+q.dir*10,VY+5],r=rnd(7+b.i*3+(q.dir<0?50:0)),n=16,p=[];
  for(let i=0;i<=n;i++){const u=i/n;p.push([lerp(A[0],I[0],u),lerp(A[1],I[1],u)+(i%2?-3:3)*(r()+.3)*(i===n?0:1)])}return p}
function gelU(q,T){return q.echo?Math.pow(cl((T-q.t0)/1.1),1.7):q.hold?.42*es((T-q.t0)/.55)+.58*Math.pow(cl((T-(q.th-.65))/.65),1.8):Math.pow(cl((T-q.t0)/1.2),1.7)}
function drawGel(c,b,q,st,T,cam,ph){if(T<q.t0||T>q.th+6.5)return;const pts=gelPts(b,q,st).map(p=>[p[0]-cam,p[1]]),u=gelU(q,T),n=pts.length-1,sink=1-es((T-(q.th+.3))/.45);
  if(ph==='sol'){const fade=1-es((T-(q.th+.5))/.8);c.save();c.globalAlpha=fade;crack(c,pts,u);c.restore();return}
  if(ph!=='dos')return;
  /* pointes le long du sillon, juste derrière sa tête ; elles culminent au point d'impact, puis rentrent */
  for(let j=1;j<=n;j++){const uj=j/n,k=es((u-uj+.02)/.09)*sink;if(k<=0)continue;const big=j>=n-2,kb=big?Math.max(k,.2*es((u-uj+.02)/.09)*(1-es((T-q.th-5)/1.5))):k,hh=(big?[36,48,40][j-(n-2)]:11+(j%3)*4)*kb;iceSpike(c,pts[j][0],pts[j][1],hh,big?(q.big?17:11):6);if(!big)iceSpike(c,pts[j][0]+7,pts[j][1]+5,hh*.7,5)}
  bits(c,pts[n][0],pts[n][1]-8,T-q.th,7,ICE,150,300+b.i,.5)}
function lanceGeo(b,q,P,T){const F=[P.hand[0]-q.dir*4,P.hand[1]-17],Hh=[camAt(q.th)+VX+q.dir*22,q.hit?VY-84:VY-76],dx=Hh[0]-F[0],dy=Hh[1]-F[1],L=Math.hypot(dx,dy)||1,fl=.34+L/1100,tl=q.th-fl,
  /* recul d'élan avant le départ (le long de la ligne de vol), puis accélération jusqu'à l'impact */
  pb=9*es((T-(tl-.3))/.3),B0=[F[0]-dx/L*pb,F[1]-dy/L*pb],s=(T-tl)/fl,k=s<=0?0:s<1?s*s:2*s-1,D=[Hh[0]-B0[0],Hh[1]-B0[1]];
  return{x:B0[0]+D[0]*k,y:B0[1]+D[1]*k+(s<=0?Math.sin(T*2.3)*1.5*(1-pb/9):0),a:Math.atan2(dy,dx),s,Hh}}
function drawLance(c,b,q,st,P,T,cam,ph){if(T<q.t0||T>q.th+3.4)return;const g=es((T-q.t0)/.6),G=lanceGeo(b,q,P,T);
  if(q.hit&&G.s>=1){if(ph==='dev')bits(c,G.Hh[0]-cam,G.Hh[1],T-q.th,14,ICE,260,410,.6);return}
  if(ph==='sol'&&G.s>0){const fa=1-es((T-q.th-1.2)/2),xa=G.x-cam,xb=P.hand[0]-cam-q.dir*30;if(fa>0)for(let x=Math.min(xa,xb);x<Math.max(xa,xb);x+=16){const j=Math.round((x+cam)/16);c.fillStyle='rgba(191,228,255,'+(.5*fa)+')';c.beginPath();c.moveTo(x-5,VY+7+(j%3));c.lineTo(x,VY+3+(j%2)*2);c.lineTo(x+5,VY+7+(j%3));c.fill()}c.fillStyle='rgba(6,12,20,.22)';c.beginPath();c.ellipse(G.x-cam+q.dir*40,VY+6,44,3,0,0,TAU);c.fill()}
  if(ph==='dos'&&G.s<2.5)lanceShape(c,G.x-cam,G.y,G.a,g)}
function drawPages(c,b,q,st,P,T,cam,ph){const lg=q.long||0,N=lg?16:9,sp=lg?lg/N:.028;if(T<q.t0-.3||T>q.th+lg+8)return;const op=es((T-(q.t0-.3))/.45)*(1-es((T-(q.th+lg+.2))/.5));
  if(ph!=='dos')return;
  bookShape(c,P.hand[0]-cam,P.hand[1],op,q.dir);
  for(let k=0;k<N;k++){const hk=VY-22-((k*3)%7)*17.5,C=[P.hand[0]-q.dir*(20+(k%2)*9),hk],arr=q.th+k*sp,dx=camAt(arr)+VX+q.dir*20-C[0],fl=.36+Math.abs(dx)/1100,tl=arr-fl,
      tk=lg?tl-.8:q.t0+.12+k*.07,rise=es((T-tk)/.5);if(rise<=0)continue;const s=(T-tl)/fl;
    let x=lerp(P.hand[0],C[0],rise),y=lerp(P.hand[1]-8,C[1],rise),a=Math.sin(T*2.6+k*1.7)*.35,f=Math.cos(T*3.1+k*2.3);
    if(s>0){/* vol en ligne, puis la page ralentit, retombe et se pose dans la neige : elle y reste */
      const kk=s<1?s*s:1+2*(1-Math.exp(-(s-1)*1.3))/1.3,fall=es((s-1.15)/2.6);x=C[0]+q.dir*7+(dx-q.dir*7)*kk;
      y=lerp(C[1]+(Math.sin(kk*5+k)-Math.sin(k))*3,VY+9+(k%3)*8,fall);a*=(1-cl(s*3))+0;f=lerp(Math.cos(T*3.1+k*2.3+kk*9),.3,fall);a=Math.sin(kk*4+k)*.5*(1-fall)*cl(s*2)+a*(1-cl(s*2))}
    else x+=q.dir*7*es((T-(tl-.28))/.28);
    pageShape(c,x-cam,y,a,f,.7+.75*rise)}}
function bouleGeo(b,q,st,T){const tr=q.th-K.ROLL,S=[st.wx-q.dir*52,st.y+b.dy+5],I=[camAt(q.th)+VX+6,VY+5],dur=q.th-tr,s=(T-tr)/dur,D=[I[0]-S[0],I[1]-S[1]];
  let f;if(s<=0)f=0;else if(s<1)f=Math.pow(s,1.3);else{const qd=Math.min(T-q.th,1.5);f=1+1.3/dur*(qd-qd*qd/3)}
  const stop=es((T-q.th-1.5)/.6);return{x:S[0]+D[0]*f,y:S[1]+D[1]*Math.min(f,1),r:(q.big?16+30*cl(s):12+17*cl(s))*es((T-(tr-.7))/.6),flat:1-.4*stop,S,tr}}
function drawBoule(c,b,q,st,T,cam,ph){const tr=q.th-K.ROLL;if(T<tr-.8)return;const G=bouleGeo(b,q,st,T);if(G.x-cam<-80)return;
  if(ph==='sol'){/* sillon dans la neige */const a=cl(1-(T-q.th-2)/3);if(T>tr&&a>0){const p0=[G.S[0]-cam,G.S[1]],p1=[G.x-cam,G.y];strk(c,[[p0[0],p0[1]-2],[p1[0],p1[1]-2]],'rgba(98,120,140,'+(.45*a)+')',5);strk(c,[[p0[0],p0[1]+1.5],[p1[0],p1[1]+1.5]],'rgba(214,228,240,'+(.5*a)+')',1.4)}return}
  if(ph!=='dos')return;
  /* la neige vient à la boule pendant la poussée */
  const gd=(T-(tr-.7))/.7;if(gd>0&&gd<1){const r=rnd(500+b.i);for(let k=0;k<8;k++){const a=r()*TAU,d=(34+r()*20)*(1-es(gd));c.fillStyle='rgba(214,228,240,'+(.7*gd)+')';c.beginPath();c.ellipse(G.x-cam+Math.cos(a)*d,G.y-4+Math.sin(a)*d*.35,2.2,1.6,0,0,TAU);c.fill()}}
  snowBall(c,G.x-cam,G.y,G.r,(G.x-G.S[0])/15,G.flat)}
/* mur de glace : il lève devant le Veilleur, bien avant qu'il y soit, et reste là ; tenir puis relâcher pour le franchir */
const MURS=[{x:camAt(K.LES.stop+1.1)+VX+64,t0:K.LES.form}];
GB.forEach(b=>b.c.forEach(q=>{if(q.k==='mur'&&!q.dup)MURS.push({x:camAt(q.th)+VX+34,t0:q.th-2.2})}));
K.WALL.forEach(t=>MURS.push({x:camAt(t)+VX+34,t0:t-2.2}));
function murs(c,T,cam,ph){MURS.forEach((m,i)=>{const xs=m.x-cam;if(xs<-120||xs>W+60||T<m.t0-.5)return;const g=es((T-m.t0)/1.5),a=es((T-(m.t0-.5))/.5);
    if(ph==='sol'){for(let y=388;y<=440;y+=13){const xa=xs+(y-417)*.55;strk(c,[[xa-16,y+1.5],[xa+2,y+3],[xa+24,y+1.5]],'rgba(20,34,48,.6)',3);strk(c,[[xa-16,y],[xa+2,y+1.5],[xa+24,y]],'rgba(191,228,255,'+(.9*a)+')',1.5)}return}
    if(ph==='dos')iceWall(c,xs,386,VY+6,74*g,100*g,11,50+i);else if(ph==='dev')iceWall(c,xs,VY+12,442,74*g,100*g,11,60+i);
    if(ph==='dev'&&g>0&&g<1)bits(c,xs,VY,(T-m.t0)%.5,5,[C.snow,'#bfe4ff'],90,700+i+Math.floor((T-m.t0)/.5),.5)})}
function drawCast(c,b,q,st,P,T,cam,ph){if(q.k==='mur')return;if(q.k==='gel')drawGel(c,b,q,st,T,cam,ph);else if(q.k==='lance')drawLance(c,b,q,st,P,T,cam,ph);else if(q.k==='pages')drawPages(c,b,q,st,P,T,cam,ph);else drawBoule(c,b,q,st,T,cam,ph)}

/* ---------- ultime : trois vagues de givre sur toute la terrasse ; basse = saut, haute avec passage au premier rang = pas de côté ---------- */
const UROWS=[378,391,404,417,430,443,456];
/* masse de glace en travers de la terrasse, de ya (fond) à yb (devant) : un pan à deux faces, hérissé de lames */
function iceWall(c,xs,ya,yb,hs,hk,w,seed){if(hs<1)return;const X=y=>xs+(y-417)*.55,ln=hs*.16;
  poly(c,[[X(ya)+24,ya],[X(yb)+24,yb],[X(yb)+16-ln,yb-hs],[X(ya)+16-ln,ya-hs]],'#3c5a76');
  poly(c,[[X(ya)-10,ya],[X(yb)-10,yb],[X(yb)-10-ln,yb-hs],[X(ya)-10-ln,ya-hs]],'#5a81a0');
  poly(c,[[X(ya)-10-ln,ya-hs],[X(yb)-10-ln,yb-hs],[X(yb)+16-ln,yb-hs],[X(ya)+16-ln,ya-hs]],'#8fb0c8');
  strk(c,[[X(ya)-10-ln,ya-hs],[X(yb)-10-ln,yb-hs]],'rgba(226,238,248,.75)',1.4);
  for(let y=ya,i=0;y<=yb+.1;y+=9,i++){const sr=.8+(y-372)/90*.4;for(let j=-1;j<=1;j++){const q=h2(i*3+j+7,seed);iceSpike(c,X(y)+j*15+q*8-ln*.5,y,hk*sr*(.72+.28*q)*(j?.8:1),w*sr)}}}
function drawWave(c,k,T,cam,ph){const U=K.ult,th=U.th[k],tall=k===1,ub=GB.find(b=>b.ult),tl=th-1.15,Ix=camAt(th)+VX,x0=ub.wx-44,v=(Ix-x0)/1.15,d=T-tl;if(d<-.05||d>3)return;
  const xw=x0+v*Math.max(d,0),amp=es(d/.3)*(1-es((d-1.9)/.9)),xs=xw-cam,y0=374,y1=tall?VY+6:460;
  if(ph==='sol'){/* la terrasse gèle derrière la déferlante ; ses sillons courent devant elle : on voit où elle lève */
    c.fillStyle=lin(c,xs,0,xs+300,0,[[0,'rgba(206,230,246,'+(.42*amp)+')'],[1,'rgba(206,230,246,0)']]);c.beginPath();c.moveTo(xs-24,y0-4);c.lineTo(xs+300,y0-4);c.lineTo(xs+300,y1+6);c.lineTo(xs+24,y1+6);c.fill();
    for(let y=y0+4;y<=y1;y+=13){const xa=xs+(y-417)*.55-10,l=(60+h2(y|0,k)*50)*amp;strk(c,[[xa,y+1.5],[xa-l*.5,y+3],[xa-l,y+1.5]],'rgba(20,34,48,.6)',3);strk(c,[[xa,y],[xa-l*.5,y+1.5],[xa-l,y]],'rgba(191,228,255,'+(.9*amp)+')',1.5)}return}
  const hs=(tall?118:17)*amp,hk=(tall?205:40)*amp,w=tall?15:8;
  if(tall){if(ph==='dos')iceWall(c,xs,y0,y1,hs,hk,w,k)}
  else{if(ph==='dos')iceWall(c,xs,y0,VY+6,hs,hk,w,k);if(ph==='dev')iceWall(c,xs,VY+12,y1,hs,hk,w,k+5)}
  /* embruns de neige arrachés à la crête */
  if(ph==='dev'&&amp>.1){const r=rnd(70+k);for(let i=0;i<16;i++){const ph2=(T*1.7+r())%1,y=lerp(y0,y1,r());c.fillStyle='rgba(226,238,248,'+(.6*amp*(1-ph2))+')';c.beginPath();c.ellipse(xs+(y-417)*.55+ph2*(70+r()*60),y-hk*(.5+r()*.5)-ph2*18,2.6-ph2*1.4,1.8,0,0,TAU);c.fill()}}}
/* rage 2 : le front de glace qui suit le chœur, au bord gauche du cadre ; il avance à chaque coup du chœur */
function tide(c,T,ph){const R2=K.r2,e=es((T-(R2.t0+1))/2.5)*(1-es((T-(R2.t1-2))/3));if(e<=0)return;let lu=0;for(const th of [101.6,110,118.6])lu=Math.max(lu,bell((T-th+.2)/.9));
  const xs=-70+78*e+26*lu+Math.sin(T*.9)*5;
  if(ph==='sol'){c.fillStyle=lin(c,xs,0,xs+170,0,[[0,'rgba(206,230,246,'+(.4*e)+')'],[1,'rgba(206,230,246,0)']]);c.fillRect(-40,370,xs+210,96);return}
  if(ph==='dos')iceWall(c,xs,374,VY+6,96*e,170*e,14,31);else iceWall(c,xs-8,VY+12,462,96*e,170*e,14,37)}

/* ---------- rage 1 : le souffle commun (tenir), puis un éclat par lanterne (bloquer) ---------- */
function breathStream(c,T,srcs){const R=K.r1,d=T-(R.h0-.6);
  /* condensation devant les capuches : l'annonce */
  const cd=es((T-R.cond)/.9)*(1-es((T-(R.h1+.1))/.5));if(cd>0)srcs.forEach((m,k)=>{for(let j=0;j<3;j++){c.fillStyle='rgba(206,220,232,'+(.3*cd)+')';c.beginPath();c.ellipse(m[0]-8-j*9,m[1]-j*2+Math.sin(T*1.8+k+j)*2,(5+j*3)*cd,(3.4+j*2)*cd,0,0,TAU);c.fill()}});
  if(d<0||T>R.h1+.9)return;const front=430*Math.pow(cl(d/.6),1.5)+Math.max(0,d-.6)*900,tail=Math.max(0,T-R.h1)*900,al=1-es((T-R.h1-.3)/.5);
  c.save();c.lineCap='round';
  for(let i=0;i<9;i++){const m=srcs[i%3],o=(i-4),sg=o<0?-1:1,p=new Path2D(),yb=VY-78+o*6;
    p.moveTo(m[0]-6,m[1]);p.bezierCurveTo(m[0]-70,m[1]+4,VX+250,yb,VX+150,yb);p.bezierCurveTo(VX+118,yb,VX+108,yb+o*9+sg*10,VX+70,VY-78+o*24+sg*26);p.bezierCurveTo(VX+20,VY-78+o*30+sg*40,VX-60,VY-78+o*30+sg*46,VX-170,VY-78+o*32+sg*52);
    c.setLineDash([Math.max(1,front-tail),4000]);c.lineDashOffset=-tail;
    c.strokeStyle='rgba(206,220,232,'+(.2*al)+')';c.lineWidth=13;c.stroke(p);
    c.strokeStyle='rgba(232,242,250,'+(.4*al)+')';c.lineWidth=1.5;c.stroke(p);
    if(d>.6&&front-tail>120){c.setLineDash([16,58]);c.lineDashOffset=-(T*240+i*23);c.strokeStyle='rgba(236,246,252,'+(.35*al*es((d-.6)/.3))+')';c.lineWidth=2.2;c.stroke(p)}}
  c.restore()}

/* ---------- repère d'avancée : fil continu, un cran par Frère ; le point chaud = le Veilleur ---------- */
function hud2(c,T){if(!SHOW_HUD)return;const x0=310,x1=650,y=26,fr=cl(camAt(T)/CAMF),px=lerp(x0,x1,fr);c.fillStyle='rgba(10,16,24,.5)';c.fillRect(x0-6,y-6,x1-x0+12,12);
  c.fillStyle='rgba(143,163,182,.5)';c.fillRect(x0,y-1,x1-x0,2);c.fillStyle='rgba(214,228,240,.85)';c.fillRect(x0,y-1,px-x0,2);
  GB.forEach(b=>{if(b.fol!=null)return;const x=lerp(x0,x1,cl((b.wx-VX-K.PASS)/CAMF));c.fillStyle=b.tc!=null&&T>b.tc?'#d6e4f0':'#5d7389';c.fillRect(x-1,y-4,2,8)});
  c.fillStyle='#8fa3b6';c.beginPath();c.moveTo(x1+8,y+5);c.lineTo(x1+8,y-2);c.quadraticCurveTo(x1+12,y-7,x1+16,y-2);c.lineTo(x1+16,y+5);c.fill();
  c.fillStyle='#ffd27a';c.beginPath();c.arc(px,y,3.2,0,TAU);c.fill()}
/* appui du joueur (planche seule) : le bouton du jeu, bleu au repos, doré à l'appui */
let SHOW_PRESS=true;
function pressDot(c,T){if(!SHOW_PRESS)return;let p=0;for(const e of EV.press){const d=T-e[0];if(d>-.02&&d<e[1]+.3)p=Math.max(p,es(d/.06)*(1-es((d-e[1])/.25)))}
  const x=884,y=468,r=30+2*p;c.fillStyle='rgba(8,12,18,.55)';c.beginPath();c.arc(x,y,r+5,0,TAU);c.fill();
  c.fillStyle=lerpCol([58,96,138],[226,170,84],p);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle=lerpCol([150,190,226],[255,226,160],p);c.lineWidth=2;c.beginPath();c.arc(x,y,r-1,0,TAU);c.stroke()}
/* carton de fin : texte n° 13 de docs/textes/ch4.md, mot pour mot */
const CARD=LB._('At the end of the terrace, a frozen chain sinks beneath the flagstones and pulls taut. Behind the door, the watch has never ceased.','Au bout de la terrasse, une chaîne gelée plonge sous les dalles et se tend. Derrière la porte, la garde n\'a jamais cessé.');
function card(c,T){const a=es((T-K.card)/1.2);if(a<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(8,12,18,.84)';c.fillRect(150,452,660,70);c.fillStyle='rgba(159,184,204,.5)';c.fillRect(150,452,660,1);c.fillRect(150,521,660,1);
  c.fillStyle='#e2eaf2';c.font='17px "Alegreya Sans",Georgia,serif';c.textAlign='center';c.textBaseline='middle';
  const words=String(CARD).split(' '),lines=[''];for(const w of words){const t=lines[lines.length-1]+(lines[lines.length-1]?' ':'')+w;if(c.measureText(t).width>610)lines.push(w);else lines[lines.length-1]=t}
  lines.forEach((l,i)=>c.fillText(l,480,487+(i-(lines.length-1)/2)*23));c.restore()}

/* ---------- brèches : la dalle s'est effondrée, le mur du fond et sa rambarde tiennent ; le Veilleur la franchit d'un bond ---------- */
const GAPS=K.GAP.map(g=>({x:camAt(g-.16)+VX+18,w:92,t:g,dyn:g>K.ult.th[2]}));
function gaps(c,T,cam){GAPS.forEach((g,gi)=>{const x0=g.x-cam;if(x0<-140||x0>W+40)return;let op=1;
    if(g.dyn){/* annonce : la dalle se fend, puis elle tombe et le gouffre s'ouvre */
      const a=es((T-(g.t-2.2))/.6);if(a<=0)return;op=es((T-(g.t-1.3))/.8);const rc=rnd(850+gi);
      if(op<1)for(let k=0;k<3;k++){const pts=[];for(let i=0;i<=7;i++)pts.push([x0+g.w*(.25+.25*k)+(rc()-.5)*16,lerp(DECK_T+4,DECK_F,i/7)]);const q=pts.slice(0,1+Math.ceil(7*a));strk(c,q.map(p=>[p[0],p[1]+1.5]),'rgba(20,34,48,.7)',3.2);strk(c,q,'rgba(191,228,255,'+(.9*(1-op))+')',1.6)}
      bits(c,x0+g.w/2,DECK_T+46,T-(g.t-1.3),16,['#7a8fa3','#93a6b7','#c3d1dd'],150,900+gi,.9);if(op<=.02)return}
    const gw=g.w*op,x=x0+(g.w-gw)/2,r=rnd(800+gi),L=[],Rr=[];
    for(let i=0;i<=8;i++){const y=lerp(DECK_T+3,DECK_F+4,i/8);L.push([x+(r()-.5)*10+(i%2)*5,y]);Rr.push([x+gw+(r()-.5)*10-(i%2)*5,y])}
    const hole=new Path2D();L.forEach((q,i)=>i?hole.lineTo(q[0],q[1]):hole.moveTo(q[0],q[1]));hole.lineTo(Rr[8][0],H);hole.lineTo(L[8][0],H);hole.closePath();
    const h2p=new Path2D();L.forEach((q,i)=>i?h2p.lineTo(q[0],q[1]):h2p.moveTo(q[0],q[1]));h2p.lineTo(L[8][0],H);h2p.lineTo(Rr[8][0],H);Rr.slice().reverse().forEach(q=>h2p.lineTo(q[0],q[1]));h2p.closePath();
    c.fillStyle=lin(c,0,DECK_T,0,H,[[0,'#16202c'],[.5,'#0b1119'],[1,'#06090e']]);c.fill(h2p);
    c.save();c.clip(h2p);/* la mer de nuages, loin dessous */
    for(let k=0;k<3;k++){c.fillStyle='rgba(120,142,164,'+(.16-.04*k)+')';c.beginPath();c.ellipse(x+gw*.5+Math.sin(T*.3+k*2+gi)*18,DECK_F-10+k*26,gw*.7,9,0,0,TAU);c.fill()}
    /* épaisseur de la dalle, vue sur le bord d'en face */
    poly(c,Rr.map(q=>[q[0],q[1]]).concat(Rr.slice().reverse().map(q=>[q[0]-9,q[1]+13])),'#46596d');poly(c,[[Rr[8][0]-9,DECK_F+17],[Rr[8][0],DECK_F+4],[Rr[8][0],H],[Rr[8][0]-9,H]],'#1c2733');c.restore();
    strk(c,L,'rgba(226,238,248,.5)',1.3);strk(c,Rr,'rgba(16,24,34,.7)',2);
    for(let k=0;k<5;k++){const q=Rr[1+k],l=6+r()*12;c.fillStyle='#5f7d96';c.beginPath();c.moveTo(q[0]-9,q[1]+13);c.lineTo(q[0]-4,q[1]+13);c.lineTo(q[0]-7,q[1]+13+l);c.fill()}
    /* dalles brisées restées au bord */
    poly(c,[[x-16,DECK_T+30],[x-3,DECK_T+26],[x+3,DECK_T+36],[x-10,DECK_T+40]],'#7a8fa3');poly(c,[[x+gw+4,DECK_F-30],[x+gw+18,DECK_F-34],[x+gw+22,DECK_F-24],[x+gw+8,DECK_F-20]],'#8297aa')})}
/* ---------- tension : la tempête monte jusqu'à la porte ; les rages resserrent le cadre et cognent ---------- */
function tens(T){const R=K.r1,U=K.ult,r1=es((T-(R.form1-.8))/1)*(1-es((T-R.part0)/1.2)),r2=es((T-K.r2.t0)/1.2)*(1-es((T-K.r2.t1)/2)),ul=es((T-(U.th[0]-2.6))/1.4)*(1-es((T-(U.tc+.2))/1.2));
  let sh=0;const hitT=[[K.hit,5],[R.h0,4],[R.lunge+.68,7],[U.tc,5]].concat(R.blocks.map(t=>[t,4]),U.th.map(t=>[t,4]),GB.filter(b=>b.tc!=null&&b.bar==null&&!b.ult).map(b=>[b.tc,1.6]));
  for(const e of hitT){const d=T-e[0];if(d>=0&&d<.32)sh+=e[1]*Math.pow(1-d/.32,2)*Math.sin(d*46)}
  return{r1,r2,ul,zoom:1+.075*r1+.045*r2+.06*ul,sh,storm:cl(.1+.3*Math.pow(cl(camAt(T)/CAMF),1.5)+.55*r1+.6*r2+.6*ul)}}
function blizzard(c,T,a){if(a<=.02)return;const r=rnd(321);c.save();c.lineCap='round';for(let i=0;i<46;i++){const sp=620+r()*520,y0=r()*H,x=((r()*1500-T*sp)%1500+1500)%1500-250,l=30+r()*70,y=(y0+T*sp*.16)%H;
    c.strokeStyle='rgba(214,228,240,'+(a*(.12+r()*.3))+')';c.lineWidth=.8+r()*1.4;c.beginPath();c.moveTo(x,y);c.lineTo(x-l,y+l*.16);c.stroke()}c.restore()}
/* ---------- la prise ---------- */
function scene(c,T){const cam=camAt(T),R=K.r1,U=K.ult,TN=tens(T);
  c.save();c.translate(VX+150,VY-60);c.scale(TN.zoom,TN.zoom);c.translate(-(VX+150)+TN.sh,-(VY-60)+TN.sh*.4);
  const ds={pull:es((T-(K.tE-.2))/.5),open:es((T-(K.tE+.7))/2.8),lt:T-(K.tE-.2)+2.8};
  decor(c,T,cam,ds);gaps(c,T,cam);
  const h=heroState(T),ST=GB.map(b=>broState(b,T)),PT=GB.map((b,i)=>broPts(b,ST[i])),vis=GB.map((b,i)=>{const x=ST[i].wx-cam;return x>-140&&x<W+140});
  const casts=ph=>GB.forEach((b,i)=>{b.c.forEach(q=>{if(T>q.t0-1.2&&T<q.th+6)drawCast(c,b,q,ST[i],PT[i],T,cam,ph)})});
  const waves=ph=>{for(let k=0;k<3;k++)drawWave(c,k,T,cam,ph)};
  casts('sol');waves('sol');tide(c,T,'sol');murs(c,T,cam,'sol');
  /* Frères, du fond vers l'avant ; le Veilleur à son rang */
  const out=[],order=GB.map((b,i)=>i).filter(i=>vis[i]).sort((a,b)=>ST[a].y-ST[b].y);
  const drawB=i=>{const b=GB[i],st=ST[i],bb={v:b.v,s:b.s*st.sc,dy:b.dy};out[i]=drawBro(c,st.wx-cam,st.y,bb,st.o,T);
    /* les Frères récitent à mi-voix : buée devant la capuche, tant qu'ils n'ont rien d'autre à faire */
    if(b.fol==null&&!st.o.dos&&out[i].mouth&&st.o.w<.05&&(b.tc==null||T<b.tc)){const per=3.4+(i%3)*.5,d=(T+i*1.3)%per;breath(c,out[i].mouth,d,1)}
    if(st.o.relit>.2&&!st.o.dos&&out[i].mouth)breath(c,out[i].mouth,((T*1.4+i)%1.2),-1)};
  order.filter(i=>ST[i].y<=h.gy).forEach(drawB);
  tide(c,T,'dos');casts('dos');waves('dos');murs(c,T,cam,'dos');
  const L0=drawHero(c,T,h);
  order.filter(i=>ST[i].y>h.gy).forEach(drawB);
  casts('dev');waves('dev');tide(c,T,'dev');murs(c,T,cam,'dev');
  /* contre en marchant : l'élan part de la lanterne du Veilleur, la lanterne de glace se brise, la neige tombe des épaules */
  GB.forEach((b,i)=>{if(b.tc==null||!out[i])return;const d=T-b.tc,l=[PT[i].lant[0]-cam,PT[i].lant[1]];if(d<-.3||d>1.2)return;
    if(b.bar==null)elan(c,L0,l,d);
    bits(c,l[0],l[1],d,16,ICE,260,90+i);bits(c,l[0],l[1],d,6,AMB,200,95+i,.35);
    if(d>=0&&d<.12){c.fillStyle='rgba(255,226,160,'+(.7*(1-d/.12))+')';star(c,l[0],l[1],16*(.6+.4*d/.12),4,.4,c.fillStyle)}
    bits(c,out[i].chest[0]+10,out[i].chest[1]-20,d-.07,10,[C.snow,C.snowSh],90,120+i,.9)});
  GB.forEach((b,i)=>{if(b.bar==null||!out[i])return;const f=out[i].chest;bits(c,f[0],ST[i].y,T-(R.form1-.35+b.bar*.12),14,[C.snow,C.snowSh,'#bfe4ff'],170,600+i,.9);bits(c,PT[i].lant[0]-cam,PT[i].lant[1],T-b.tc,22,ICE,380,620+i,.8)});
  /* rage 1 : souffle, bouclier tenu, trois éclats bloqués */
  if(T>R.cond-.1&&T<R.lunge+1){const bi=GB.findIndex(b=>b.bar===0),srcs=[0,1,2].map(k=>out[bi+k]?out[bi+k].mouth:[VX+250,VY-126]);
    breathStream(c,T,srcs);
    if(h.pose==='hold'){c.save();c.globalAlpha=es((T-(R.h0-.2))/.2)*(1-es((T-(R.h1-.1))/.2));LB.drawBlock(c,VX,VY,.07,1e3);c.restore()}
    if(h.pose==='block')LB.drawBlock(c,VX,VY,h.blk,.4);
    R.blocks.forEach((tb,k)=>{const P=PT[bi+k],a=[P.lant[0]-cam-30,P.lant[1]-2],z=[VX+84,VY-76],bl=es((T-(tb-.95))/.5)*(1-es((T-(tb-.3))/.25));
      frostBloom(c,a[0],a[1],bl,T);const fl=.4,s=(T-(tb-fl))/fl;
      if(s>=0&&s<1){const p=L2(a,z,s*s);shard(c,p[0],p[1],Math.atan2(z[1]-a[1],z[0]-a[0])+Math.PI,1.9)}
      /* bloqué : l'éclat repart loin de lui, en tournant */
      const d=T-tb;if(d>=0&&d<.7){shard(c,z[0]+150*d+40*d*d,z[1]-200*d+380*d*d,2.6+d*9,1.9*(1-d/.7));bits(c,z[0],z[1],d,18,ICE,330,30+k)}})}
  /* coup reçu : la lance se brise sur lui (les éclats sont dessinés par le sort) */
  mist(c,T,cam,1);snow(c,T,cam);blizzard(c,T,TN.storm);c.restore();
  /* voile de rage : la nuit se referme un peu (élément de rage, pas une annonce) */
  const veil=.2*TN.r1+.24*TN.r2+.18*TN.ul;
  if(veil>0){c.fillStyle='rgba(6,10,18,'+veil+')';c.fillRect(0,0,W,H)}
  {const fv=es((T-(FT1+1.2))/.45)*(1-es((T-(FT1+2.1))/.5));if(fv>0){c.fillStyle='rgba(4,6,10,'+fv+')';c.fillRect(0,0,W,H)}}
  c.drawImage(L.vig,0,0,W,H);hud2(c,T);pressDot(c,T);card(c,T)}

/* ---------- plans (repères dans la prise) ---------- */
const CH=[
 {t:0,lab:'1 · Leçon : le mur de glace',note:'<b>Premier sort, avant le premier Frère : la leçon du relâcher</b> (même base que le premier relâcher du C3, Facile et Normal). Au loin, le premier Frère lève sa lanterne : un sillon traverse le passage, un <b>mur de glace</b> lève devant le Veilleur, bien avant qu\'il y soit. Trop haut pour un saut simple. La première fois, le Veilleur <b>attend au pied du mur</b> : <b>tenir</b> (il se ramasse), <b>relâcher</b> : grand saut. Le mur reste là. Ensuite, plus d\'attente : il faut le franchir en marchant.'},
 {t:6.6,lab:'2 · Gel : saut, brèche',note:'<b>La boucle (appui bref).</b> <b>Gel au sol</b> : la paume se tourne vers le sol, un sillon de givre court vers le Veilleur, les pointes lèvent derrière sa tête et culminent à l\'impact. <b>Saut</b> sans ralentir. <b>Contre</b> : en passant le Frère, l\'élan ambre brise sa lanterne de glace. Puis une <b>brèche</b> : la dalle est effondrée, un appui et il la franchit d\'un bond qui le porte en avant.'},
 {t:13.6,lab:'3 · Lance, boule',note:'<b>Lance de glace</b> : paume vers le haut, la lance se forme, recule un peu, file droit dans sa voie : <b>pas de côté</b>. <b>Boule de neige</b> : les manches poussent, elle roule lentement en grossissant : <b>saut</b>. Les deux en appui bref.'},
 {t:26.9,lab:'4 · Brèche, feuillets',note:'Une brèche, puis les <b>feuillets</b> : les pages se rangent en colonne, des chevilles à la tête, et partent en ligne : <b>pas de côté</b>.'},
 {t:35.4,lab:'5 · Normal : décalé + gel',note:'<b>Normal.</b> La lance est <b>gardée</b> plus longtemps au-dessus de la paume (on lit son recul, pas un compte) : côté. Puis le <b>gel à deux crêtes</b> : le même sillon porte une seconde levée de pointes, <b>deux sauts</b> sur son rythme à lui.'},
 {t:41,lab:'6 · Normal : grosse boule, relâcher',note:'<b>Normal, combo à trois.</b> La <b>grosse boule</b> est trop haute pour un saut simple : <b>tenir</b> (le Veilleur se ramasse en marchant), <b>relâcher</b> quand elle arrive : grand saut. On la voit rouler de loin. Puis lance (côté), puis gel (saut).'},
 {t:51.2,lab:'7 · Normal : mur, flot à tenir ; coup reçu',note:'<b>Normal.</b> Le <b>mur de glace</b> revient, cette fois en marchant : il lève 2 s avant, on le voit venir. Tenir, relâcher. Puis le registre se vide en un <b>long flot</b> : <b>tenir</b> pour rester au bord tant que les pages passent. Le dernier coup est raté exprès : la lance se brise sur le Veilleur, il <b>recule d\'un pas en glissant</b> et repart ; pas de contre, la lanterne de ce Frère reste entière.'},
 {t:61.1,lab:'8 · Rage 1 : la barrière',note:'<b>Rage 1, le seul arrêt</b> (Frère 4 en Facile et Difficile, 5 en Normal). Trois Frères quittent la rambarde et se serrent en travers de la terrasse ; le Veilleur ralentit et s\'arrête. Lanternes levées, <b>souffle commun</b> : la buée se condense, puis le courant arrive sur lui. <b>Tenir</b> (2,3 s ici, fatigue 3 / 2,5 / 2 s), puis <b>3 blocages</b>, un éclat par lanterne. Punch : le cadre se resserre, la tempête se lève, le souffle <b>repousse le Veilleur</b> qui glisse en arrière tant qu\'il tient, chaque blocage cogne. Contre : l\'élan du C1 brise les trois lanternes, la barrière se rouvre, la marche reprend.'},
 {t:76.4,lab:'9 · Chute dans une brèche',note:'<b>Chute (proposée).</b> Ici le joueur ne saute pas : le Veilleur marche dans le vide, tombe, sa lanterne s\'enfonce dans la brume. Le noir se fait un instant, il se retrouve un peu avant la brèche avec <b>1 PV de moins</b>, et repart (pas de retour au début de la phase). Cette fois il saute, puis franchit un mur de glace en passant les Frères de la barrière.'},
 {t:84.6,lab:'10 · Rappel (Difficile)',note:'<b>Le rappel, Difficile seulement.</b> Un Frère dépassé se retourne (le pivot de l\'entrée), murmure, sa lanterne brisée se rallume faiblement, et il rejoue son coup <b>de derrière</b> : ici un sillon de gel qui rattrape le Veilleur (saut). Toujours le second élément d\'un combo : le Frère de devant a déjà lancé sa lance.'},
 {t:98.5,lab:'11 · Rage 2 (Difficile) : le chœur',note:'<b>Rage 2, Difficile, sans arrêt</b> (Frère 9). Les Frères dépassés ne restent plus en arrière : trois d\'entre eux se remettent en marche <b>derrière le Veilleur</b>, lanternes brisées rallumées, et un front de glace gagne la terrasse dans leur dos. Le cadre se resserre, la tempête se lève. Ils lancent <b>ensemble</b>, un seul signe à trois : trois sillons qui se rejoignent (saut), une gerbe de trois lances (côté), puis leurs trois registres vidés en un flot (tenir au bord). Jamais de relâcher sur un coup venu de derrière : trop peu de temps pour le voir venir. Entre deux, les Frères de devant continuent. Même vitesse de marche, mêmes écarts.'},
 {t:126.5,lab:'12 · Ultime',note:'<b>Ultime, au dernier Frère, devant la porte.</b> Il se tient au milieu du passage, lanterne levée à deux mains ; chaque fois qu\'il l\'abaisse, une <b>déferlante de glace</b> part de ses pieds, traverse toute la terrasse et la gèle derrière elle. <b>Basse : saut. Haute comme un mur, avec un passage libre au bord : pas de côté. Basse : saut.</b> Les sillons courent devant chaque déferlante, chaque passage cogne. La troisième brise la dalle : elle se fend, tombe, et un <b>double gouffre</b> s\'ouvre devant lui : deux bonds. Contre final : la dernière lanterne se brise, il s\'écarte.'},
 {t:139.6,lab:'13 · Fin : la porte',note:'<b>Vers la fin.</b> Le Veilleur ralentit en douceur, sans arrêt sec. Les chaînes se tendent pendant qu\'il marche encore, la roue tourne, les battants s\'ouvrent. Même cadre et mêmes positions que le plan de fin validé, puis le carton n° 13.'}
];

/* ---------- lecture ---------- */
let cur=0,TT=0,loop=false,last=0;
const note=document.getElementById('note'),tl=document.querySelector('#tl i'),pl=document.getElementById('plans');
CH.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.lab;b.onclick=()=>{TT=s.t;mark(i)};pl.appendChild(b)});
function mark(i){cur=i;[...pl.children].forEach((b,j)=>b.classList.toggle('on',j===i));note.innerHTML=CH[i].note}
const chEnd=i=>i+1<CH.length?CH[i+1].t:K.END;
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{loop=b.dataset.l==='boucle';document.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('on',x===b))});
document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{SHOW_HUD=b.dataset.h==='1';document.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x===b))});
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{SHOW_PRESS=b.dataset.p==='1';document.querySelectorAll('[data-p]').forEach(x=>x.classList.toggle('on',x===b))});
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
addEventListener('resize',fit);
build();fit();mark(0);
function render(){ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);ctx.clearRect(0,0,W,H);scene(ctx,TT);tl.style.width=(100*(TT-CH[cur].t)/(chEnd(cur)-CH[cur].t))+'%'}
function frame(ts){const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
  if(!window.__FREEZE){TT+=dt;
    if(TT>=chEnd(cur)){if(loop)TT=CH[cur].t;else if(cur+1<CH.length)mark(cur+1);else{TT=0;mark(0)}}}
  render();requestAnimationFrame(frame)}
/* pour les captures : window.__SEEK(T) fige la prise à T ; window.__STEP(dt) avance d'un pas */
window.__SEEK=T=>{window.__FREEZE=true;TT=T;let i=0;CH.forEach((s,j)=>{if(T>=s.t)i=j});mark(i);render()};
window.__STEP=dt=>{TT+=dt;render()};
requestAnimationFrame(frame);
