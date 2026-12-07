/* ---------- dessin de la phase I : décor (calque mis en cache à 24 images/s), la bande, les sorts, le Veilleur commun ---------- */
const DCV=document.createElement('canvas'),DCX=DCV.getContext('2d'),DSC=LB.coarse?.75:1;DCV.width=Math.round(W*DSC);DCV.height=Math.round(H*DSC);let dcT=-9;

const handOf=i=>{const Q=SL[i]||SL[0];return[Q.x-110*Q.s*P1.size,Q.y-150*Q.s*P1.size]};
function tellOf(){let k=0;for(const th of S.th){if(th.res||th.g==='rel'||th.k==='back'||th.k==='hid'||(th.k==='bram'&&th.seed))continue;
  const c=gt-(th.ti-1),q=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(q>k)k=q}return k}
function reachMap(t){const m={};for(const th of S.th){if(th.res)continue;
  if(th.k==='ecorce'){const c=t-(th.ti-1);if(c>=.8&&c<1.35){const q=c<1?ezo((c-.8)/.2):1-ezo((c-1)/.35);m[th.src]=Math.max(m[th.src]||0,q)}}
  else if(th.k==='thorn'||th.k==='rose'||th.k==='liane'||th.k==='lianeB'){const u=t-th.t0;if(u>=0&&u<.45)m[th.src]=Math.max(m[th.src]||0,Math.sin(u/.45*Math.PI))}}
  return m}

/* ---- lisibilité des sorts (charte C1/C2) : un geste du boss = une chose qui arrive, grosse, avec sillage, qui grossit vers le point de blocage ---- */
const GP=[hx+40,GYc-70];                       /* point de blocage : là où tout arrive à l'impact */
const sparkAt=(x,px,py,r,a,c)=>{x.save();x.globalCompositeOperation='screen';glw(px,py,r,'rgba('+c+','+a+')','rgba('+c+',0)');x.restore()};
/* sillage : n fantômes en arrière sur la trajectoire pos(u), additifs */
function trailOf(x,pos,u,n,col,r){x.save();x.globalCompositeOperation='screen';for(let j=1;j<=n;j++){const q=pos(Math.max(0,u-j*.022));x.fillStyle='rgba('+col+','+(.5*(1-j/n))+')';x.beginPath();x.arc(q[0],q[1],r*(1-j/(n+1)),0,TAU);x.fill()}x.restore()}
/* départ : l'égaré qui lance s'allume à la main (t0..t0+.25) */
function muzzle(x,h,t,t0,col){const u=pg(t,t0,t0+.25);if(u>0&&u<1)sparkAt(x,h[0],h[1],18+30*u,(.8*(1-u)).toFixed(2),col)}
/* repère de blocage (Facile, Normal ; verrouillé en Difficile comme l'aide) : un anneau se resserre sur le point de blocage pendant la fenêtre d'appui */
function markTap(x,th,t,D){if(S.d.hard)return;const w=dgv().win,u=pg(t,th.ti-w-.25,th.ti);if(u>0&&u<1){const r=lerp(78,22,ezo(u));ring(x,GP[0],GP[1],r,'rgba('+LR+',A)',(.15+.5*u).toFixed(2),3)}}
function drawBoss(t){
  const B=beat(t),rgE=S.rgE,A=standing(),lead=A.length?A[0]:null,tellK=tellOf(),RM=reachMap(t);
  X.save();X.globalCompositeOperation='screen';let g=X.createRadialGradient(760,330,20,760,330,400);g.addColorStop(0,'rgba(190,230,130,'+(.2+.16*rgE)+')');g.addColorStop(1,'rgba(190,230,130,0)');X.fillStyle=g;X.fillRect(300,60,660,480);X.restore();
  web(t,tellK,rgE,A);
  const ord=[0,1,2,3,4,5,6,7,8].sort((a,b)=>SL[a].y-SL[b].y);
  for(const i of ord){const Q=SL[i];if(t<S.arr[i])continue;const au=pg(t,S.arr[i],S.arr[i]+P1.arrive.dur),ae=ezo(au),lieT=S.fall[i]>-8?t-S.fall[i]:-1;
    const lie=lieT<0?0:ezo(lieT/1.3),stag=lieT>=0&&lieT<.35?Math.sin(lieT*70)*3*(1-lieT/.35):(S.hitI===i&&t-S.hitT>=0&&t-S.hitT<.35?Math.sin((t-S.hitT)*70)*3*(1-(t-S.hitT)/.35):0);
    HZ=clp((488-Q.y)/150,0,.9)*.55;
    if(au<1){puff(Q.x,Q.y,au,2.2*Q.s);puff(Q.x+30,Q.y,clp(au*1.3-.1,0,1),1.6*Q.s)}   /* arrivée : la bande se lève du sous-bois dans une brume de spores */
    X.save();X.globalAlpha=ae;el(Q.x-10,Q.y+3,58*Q.s*P1.size*(1+.5*lie),9*Q.s,'rgba(0,0,0,.55)');
    X.translate(Q.x+stag,Q.y+(1-ae)*70);X.scale(Q.s*SZ[i]*P1.size*(.8+.2*ae),Q.s*SZ[i]*P1.size*(.8+.2*ae));
    if(lie>0){const kn=clp(lie*2.2,0,1),tp=clp((lie-.35)/.65,0,1);X.scale(1,1-.3*kn);X.rotate((i%2?1:-1)*-1.5*ezo(tp))}
    let raise=0,reach=RM[i]||0;
    if(!lie)raise=Math.max(RS0[i],tellK*(i===lead?1:.55)+.55*rgE*(1-tellK*.2))*(1-reach);
    egareG({t,k:i,beat:B,mouth:B,rage:lie?0:rgE,raise:Math.min(1,raise),reach,spk:lie?clp(1-lie*1.4,.12,1):1,lie,bow:i===lead?tellK*-.12:0,nod:lie?lie*.5:0,eyes:1});
    X.restore();HZ=0;
    if(lie>.3)el(Q.x-40*Q.s*lie,Q.y+4,70*Q.s*lie,8*Q.s,'rgba(60,92,42,'+.4*lie+')')}
  /* le coup d'écorce : un fouet de racine part de la main du meneur jusqu'au Veilleur */
  for(const th of S.th){if(th.k!=='ecorce'||th.res)continue;const c=t-(th.ti-1);markTap(X,th,t);if(c<.8||c>=1.35)continue;muzzle(X,handOf(th.src),t,th.ti-.2,'185,207,90');
    const Hh=handOf(th.src),q=c<1?ezo((c-.8)/.2):1-ezo((c-1)/.35),tx=lerp(Hh[0],285,q),ty=lerp(Hh[1],GYc+30,q),P=[];
    for(let i=0;i<=16;i++){const u=i/16;P.push([lerp(Hh[0],tx,u),lerp(Hh[1],ty,u)+Math.sin(u*Math.PI)*-40*q+Math.sin(u*9+t*30)*4*q])}
    X.save();rib(P,16,5,'#2c2214','rgba(185,207,90,.8)');for(let i=2;i<P.length-1;i+=2)qp([[P[i][0],P[i][1]-5],[P[i][0]-9,P[i][1]-16],[P[i][0]+3,P[i][1]-2]],'#6f8032');
    X.globalCompositeOperation='screen';glw(tx,ty,26*q,'rgba(220,255,150,.8)','rgba(185,207,90,0)');X.restore()}
  /* la roar : onde de racines au sol */
  if(S.roar){const u=pg(t,S.roar.t0,S.roar.t0+1.3);if(u>0&&u<1){X.save();X.globalCompositeOperation='screen';for(let k2=0;k2<2;k2++){const r=(u-k2*.12)*520;if(r<=0)continue;X.strokeStyle='rgba(200,240,120,'+(.5*(1-u))+')';X.lineWidth=4-k2;X.beginPath();X.ellipse(700,505,r,r*.2,0,0,TAU);X.stroke()}X.restore()}}
}
function drawThreats(t){
  const D=S.d.hard;
  for(const th of S.th){const k=th.k,age=th.res?t-(th.okT||th.mT||th.ti):-1,ok=th.res==='ok',ms=th.res==='miss',sd=((th.ti*10)|0)%97;
    if(k==='thorn'||k==='back'||k==='rose'){
      const u=pg(t,th.t0,th.ti),H0=k==='back'?[hx-110,GYc-120]:handOf(th.src);
      if(!th.res&&u>0&&u<1){const pos=v=>[lerp(H0[0],GP[0],v),lerp(H0[1],GP[1],v)+Math.sin(v*9)*5],P=pos(u),big=1+.8*u;
        muzzle(X,H0,t,th.t0,k==='rose'?'240,210,210':'185,207,90');trailOf(X,pos,u,10,k==='rose'?'240,210,210':'185,230,90',k==='rose'?9:7);
        sparkAt(X,P[0],P[1],26+30*u,(.35+.4*u).toFixed(2),k==='rose'?'240,210,210':'200,240,110');k==='rose'?rose(X,P[0],P[1],0):thorn(X,P[0],P[1],Math.atan2(GP[1]-H0[1],GP[0]-H0[0]),big);
        if(k!=='rose')markTap(X,th,t)}
      else if(k==='rose'){if(ok){const f=pg(t,th.ti,th.ti+1);if(f<1)rose(X,lerp(hx+40,hx-60,f),lerp(GYc-70,GYc,f),f)}
        else if(th.res==='err'){blockFx(X,t,th.okT);shards(X,hx-90,GYc-60,pg(t,th.ti+.45,th.ti+.95),'rgba(207,224,176,A)',9,sd,80)}}
      else if(ok){shards(X,hx+40,GYc-70,pg(t,th.okT,th.okT+.5),'rgba(185,207,90,A)',9,sd,70);blockFx(X,t,th.okT)}
      else if(ms)shards(X,hx+40,GYc-70,pg(t,th.mT,th.mT+.5),'rgba(255,106,90,A)',9,sd,70)}
    else if(k==='ecorce'){
      if(ok){shards(X,hx-30,GYc-40,pg(t,th.okT,th.okT+.55),'rgba(120,80,40,A)',14,sd,110);blockFx(X,t,th.okT)}
      else if(ms)shards(X,hx-30,GYc-40,pg(t,th.mT,th.mT+.55),'rgba(255,106,90,A)',12,sd,100)}
    else if(k==='liane'||k==='lianeB'){
      const u=ezo(pg(t,th.t0,th.ti)),S0=k==='lianeB'?[hx-150,GYc-60]:handOf(th.src),ret=th.res?pg(t,th.okT||th.mT,(th.okT||th.mT)+.6):0;
      if(!th.res||ret<1){const tx=lerp(S0[0],hx+50,u*(1-ret*.9)),ty=lerp(S0[1],GYc-70,u*(1-ret*.9));
        X.save();X.globalAlpha=1-ret;X.strokeStyle='#050d07';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(S0[0],S0[1]);X.quadraticCurveTo((S0[0]+tx)/2,Math.min(S0[1],ty)-70+Math.sin(t*3)*3,tx,ty);X.stroke();
        if(!th.res){muzzle(X,S0,t,th.t0,'185,230,90');sparkAt(X,tx,ty,24+22*u,(.3+.4*u).toFixed(2),'200,240,110');markTap(X,th,t)}
        for(let q=1;q<6;q++){const f=q/6,lx=lerp(S0[0],tx,f),ly=lerp(S0[1],ty,f)-Math.sin(f*3.14)*45;X.fillStyle='rgba('+LR+','+(.25+.25*Math.sin(t*4+q))+')';X.beginPath();X.arc(lx,ly,3,0,7);X.fill()}
        if(!th.res){X.strokeStyle='#050d07';X.lineWidth=5;X.beginPath();X.arc(tx,ty,14,0,7);X.stroke()}X.restore()}
      if(ok)blockFx(X,t,th.okT);else if(ms)shards(X,hx+40,GYc-70,pg(t,th.mT,th.mT+.5),'rgba(255,106,90,A)',9,sd,70)}
    else if(k==='vill'||k==='hid'){
      const p=clp((t-th.t0)/P1.walk,0,1),x=lerp(930,hx+70,p),a=ezo(clp(p/.3,0,1)),zs=.65+.35*a;
      if(!th.res){X.save();
        /* arrivée : une brume monte du sous-bois à droite, la bougie s'allume, le villageois sort de la brume en grandissant */
        const au=pg(t,th.t0,th.t0+1.1);puff(930,GYc+20,au,1.4);puff(900,GYc+24,clp(au*1.2-.1,0,1),1.1);
        if(au<1){const gq=X.createRadialGradient(x+4,HY-40,0,x+4,HY-40,70);gq.addColorStop(0,'rgba(207,224,176,'+.35*Math.sin(au*3.14)+')');gq.addColorStop(1,'rgba(207,224,176,0)');X.fillStyle=gq;X.fillRect(x-70,HY-110,150,150)}
        X.globalAlpha=a;
        if(k==='vill'){if(!D)ringTenir(X,pg(t,th.ti-1,th.ti));vi(X,x,t,0,1*zs)}
        else{const rs=pg(t,th.ti-P1.tell,th.ti-P1.press);tellCrack(X,x-30,rs);markTap(X,th,t);X.save();X.translate(x,HY);X.scale(.8*zs,.8*zs);egareG({t,k:th.i+4,beat:beat(t),mouth:beat(t),rage:0,raise:rs,reach:0,spk:1,lie:0,eyes:1});X.restore()}
        X.restore()}
      else if(k==='vill'&&(ok||th.res==='bad')){const f=pg(t,th.okT,th.okT+.9);X.save();X.globalAlpha=1-clp((age-1.3)/.7,0,1);vi(X,ok?lerp(hx+70,hx+190,ezo(f)):hx+70+f*14,t,f>.5?(f-.5)*2:0);X.restore();
        if(ok)ring(X,hx+10,GYc-50,52+f*80,'rgba(207,224,176,A)',(.6*(1-f)).toFixed(2),4)}
      else if(k==='vill'&&ms){X.save();X.globalAlpha=1-clp(age/.9,0,1);vi(X,hx+70,t,0);X.restore()}
      else if(k==='hid'){const f=pg(t,th.okT||th.mT,(th.okT||th.mT)+.6);
        if(ok){shards(X,hx+60,GYc-50,pg(t,th.okT,th.okT+.5),'rgba(120,80,40,A)',10,sd,90);blockFx(X,t,th.okT)}else if(ms)shards(X,hx+60,GYc-50,pg(t,th.mT,th.mT+.5),'rgba(255,106,90,A)',10,sd,90);
        if(f<1){X.save();X.globalAlpha=1-f;X.translate(hx+70+f*30,HY);X.rotate(f*1.3);X.scale(.8,.8);egareG({t,k:th.i+4,beat:0,mouth:0,rage:0,raise:0,reach:0,spk:1,lie:0,eyes:1-f});X.restore()}}}
    else if(k==='bram'||k==='brose'){
      const px=th.px!=null?th.px:lerp(670,hx+110,th.n>1?th.i/(th.n-1):0),u=t-th.ti;
      if(th.seed&&u<0){const gk=pg(t,th.t0,th.ti);X.fillStyle='rgba(185,207,90,'+(.6+.4*Math.sin(t*8))+')';X.beginPath();X.arc(px,GYc+22,5+gk*5,0,7);X.fill()}
      if(u>-P1.tell&&u<-P1.press)tellCrack(X,px,1-(-u-P1.press)/(P1.tell-P1.press));
      if(!th.res&&u<0){sparkAt(X,px,GYc+16,18+30*pg(u,-.8,0),(.2+.5*pg(u,-.8,0)).toFixed(2),k==='brose'?'240,210,210':'200,240,110');if(k==='bram')markTap(X,th,t)}
      if(u>=-.25&&u<.9){const h=u<0?ezo((u+.25)/.25):1-ezo(u/.9);if(k==='brose')rose(X,px,GYc+8-50*h,u<.3?0:clp((u-.3)/.7,0,1));else bramble(X,px,(th.seed?90:86+10*(th.i||0))*h,Math.sin(u*20))}
      if(ok||th.res==='err')blockFx(X,t,th.okT);else if(ms)shards(X,hx+40,GYc-70,pg(t,th.mT,th.mT+.5),'rgba(255,106,90,A)',9,sd,70)}}
  if(S.burn){const b=pg(t,S.burn.t,S.burn.t+.8);if(b<1){X.fillStyle='rgba('+LR+','+(1-b)+')';X.beginPath();X.arc(S.burn.x,GYc+22-b*30,6*(1-b)+2,0,7);X.fill()}}
}
function drawCounter(t){const c=S.cnt;if(!c)return;
  ({clo:cClo,ecl:cEcl,ray:cRay,onde:cOnde,tir:cTir}[c.cn])(X,t,c.t0)}
function heroPose(t){
  const p=S.pl,hk=t-S.hurtT;
  if(S.mode==='dead')return['down',{k:1}];
  if(hk<.4)return['hurt',{k:1-hk/.4}];
  if(S.mode==='ko'&&t-S.koT>2.2)return['victory',{}];
  if(S.cnt){const u=t-S.cnt.t0;if(S.cnt.cn==='tir'&&u<.5)return['cast',{}];return['counter',{k:Math.sin(Math.min(1,u/P1.riposte.hit)*Math.PI/2)}]}
  if(S.held&&t-S.pressT>.12&&!S.tired)return['hold',{}];
  if(p.s==='act'||(p.s==='recover'&&p.rk==='act'&&p.t<.12))return['block',{k:clp(p.t/LB.WATCHER_T.raise,0,1)}];
  return['idle',{}]}
function drawScene(ctx2,now){
  X=ctx2;const k=ctx2.canvas.width/W;
  if(now-dcT>1/24||dcT>now){dcT=now;DCX.setTransform(DSC,0,0,DSC,0,0);decor(DCX,W,H,now,{})}
  X.setTransform(k,0,0,k,0,0);
  const sh=S.shake>0?Math.sin(now*90)*S.shake*.3:0;
  X.save();X.translate(sh,0);X.drawImage(DCV,0,0,W,H);
  drawBoss(now);drawThreats(now);
  const hp=heroPose(now);X.save();X.translate(hx,HY);X.scale(1.35,1.35);LB.drawWatcher(X,0,0,hp[0],now,hp[1]);X.restore();
  drawCounter(now);
  X.save();X.globalCompositeOperation='screen';for(const s of SPORES){const y=(s.y-now*s.v)%480,yy=y<0?y+480:y;X.fillStyle='rgba(205,230,140,'+(.25+.25*Math.sin(now*2+s.p))+')';X.beginPath();X.arc(s.x+Math.sin(now*.7+s.p)*14,yy+40,1.6,0,TAU);X.fill()}X.restore();
  if(S.rgE>0){X.fillStyle='rgba(120,210,90,'+(.07*S.rgE)+')';X.fillRect(0,0,W,H)}
  if(S.flashHit>0){X.fillStyle='rgba(255,251,227,'+(.35*S.flashHit)+')';X.fillRect(0,0,W,H)}
  if(now-S.hurtT<.3){X.fillStyle='rgba(255,90,70,'+(.22*(1-(now-S.hurtT)/.3))+')';X.fillRect(0,0,W,H)}
  X.restore();
  const vg=X.createRadialGradient(480,300,200,480,300,620);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');X.fillStyle=vg;X.fillRect(0,0,W,H)}
