/* ---------- dessin de la phase I : décor (calques fixes de 12-da.js), la bande (dessin validé c3-boss-p1), les sorts et les contres
   (planche validée c3-p1-sorts, pinceau 26-fx.js), le Veilleur commun, cinématiques d'entrée et de fin. Dessin seul : l'état vient de S (20-p1-logic.js). ---------- */
const FX=P1.fx,CONTACT=HXF+DOMER+14,TOWER=[451,134];
let IDS=[3,4,5],LD=3;   /* égarés dessinés et meneur de l'image en cours */
const resT=th=>th.okT||th.mT||th.ti;
const fadeOf=(th,t)=>th.gone==null?1:1-clp((t-th.gone)/.6,0,1);
const cfxOf=(ser,kind)=>S.cfx&&S.cfx.ser===ser&&(!kind||S.cfx.kind===kind)?S.cfx:null;
const feetOf=i=>[SL[i].x-10,SL[i].y];
/* ---------- la bande : qui est là, qui arrive ---------- */
function bandIds(t){
  if(S.mode==='intro')IDS=P1.groups[0].slice();
  else{IDS=[];for(let i=0;i<9;i++)if(t>=S.arr[i])IDS.push(i)}
  const A=IDS.filter(i=>!arrivalOf(i,t));LD=(A.length?A:IDS.length?IDS:[3]).reduce((a,b)=>SL[b].x<SL[a].x?b:a)}
/* arrivée : ils entrent en villageois (walk), attendent (wait), leurs racines jaillissent (roots), ils grandissent en égarés (grow) ; null = arrivé */
function arrivalOf(i,t){let a;
  if(S.mode==='intro'){const I=P1.intro,j=P1.groups[0].indexOf(i);if(j<0)return null;a={u:t-S.cineT0-(I.from+j*I.step),wd:I.walk,wt:I.wait,r:I.roots,g:I.grow,dx:260}}
  else{const A=P1.arrive;if(S.arr[i]<-50)return null;a={u:t-S.arr[i],wd:A.walk,wt:0,r:A.roots,g:A.grow,dx:120}}
  return a.u>=a.wd+a.wt+a.r+a.g?null:a}
/* dessine le villageois de l'arrivée ; renvoie l'avancée de la croissance de l'égaré (0 : pas encore là) */
function drawArrival(i,a,t){return TRZ.arrival(i,a,t,{X,SL,villageois,puff})}   /* le villageois marche, s'arrête, puis se transforme à vue (49-transitions.js) */
/* ---------- l'élan des lanceurs, la douleur des contres ---------- */
function addO(ov,i,o){const p=ov[i]||(ov[i]={});for(const k in o){const v=o[k];if(v==null)continue;
  if(k==='raise'||k==='reach')p[k]=Math.max(p[k]||0,v);else if(k==='eyes')p[k]=Math.min(p[k]==null?1:p[k],v);else if(k==='lie'||k==='mouth'||k==='dx')p[k]=v;else p[k]=(p[k]||0)+v}}
const hurtO=(u,dur)=>{const o={};bossHurt(o,u/(dur||.9));return o};
function tellOf(t){let k=0;for(const th of S.th){if(th.res||!(th.k==='ecorce'||th.k==='thorn'||th.k==='liane'||th.k==='lianeB'))continue;
  const c=t-(th.ti-1),v=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(v>k)k=v}return k}
function bossOv(t){const ov={};
  for(const th of S.th){const A=th.ti,i=th.src;if(i==null)continue;
    if(th.k==='ecorce'){if(t<A-1.25||t>A+1)continue;const o={raise:ezo((t-(A-1.2))/.5)*(1-ezo((t-(A-.42))/.1)),reach:t<A-.42?0:t<A-.3?ezo((t-(A-.42))/.12):1-ezo((t-(A-.3))/.5)};
      if(th.res==='ok')bossHurt(o,(t-A)/.7);addO(ov,i,o)}
    else if(th.k==='thorn'||th.k==='rose'){const L=A-.55;if(t<L-.9||t>L+.5)continue;const rc=bump(t,L-.2,L,L+.35);
      addO(ov,i,{raise:Math.max(ezo((t-(L-.9))/.4)*(1-ezo((t-L-.2)/.3)),0)*(1-rc*.35),reach:rc*.22})}
    else if(th.k==='liane'||th.k==='lianeB'){if(t<A-1.8||t>A+1.2)continue;const o={raise:ezo((t-(A-1.75))/.35)*(1-.35*bump(t,A-.5,A-.38,A+.3))*(1-ezo((t-A-.4)/.4)),reach:.22*bump(t,A-.5,A-.38,A+.3)};
      if(th.res==='ok'){const y=bump(t,A+.05,A+.2,A+1.1);o.lung=-36*y;o.bow=.3*y}addO(ov,i,o)}
    else if(th.k==='lianeR'&&th.res!=='skip'){if(t<A-.8||t>A+.6)continue;const y=bump(t,A-.45,A-.15,A+.4);addO(ov,i,{lung:28*y,bow:-.18*y,raise:.45*bump(t,A-.8,A-.5,A+.3),reach:.2*y})}
    /* rage 1 : un égaré lève le bras et frappe le sol une seule fois, la ronce en colimaçon sort de terre */
    else if(th.k==='bram'&&!th.seed&&!th.i){const A0=th.st+P1.rage1.coil.t0;if(t<A0-.5||t>A0+.45)continue;const sl=bump(t,A0-.1,A0,A0+.35);
      addO(ov,i,{raise:Math.max(.55*S.rgE,bump(t,A0-.45,A0-.15,A0+.02))*(1-.6*sl),reach:.35*sl,bow:.28*sl,lung:-16*sl})}
    /* procession et dernier assaut : l'égaré lève le bras et envoie le villageois, la racine de ses pieds le pousse */
    else if((th.k==='vill'||th.k==='hid')&&th.ser&&th.ser.rage){const s0=A-P1.walk;if(t<s0-.8||t>s0+.6)continue;addO(ov,i,{raise:bump(t,s0-.7,s0-.3,s0+.2),reach:.6*bump(t,s0-.2,s0,s0+.5)})}}
  const c=S.cfx;if(c){const u=t-c.t0,ser=c.ser,L0=feetOf(LD);
    const srcOf=k=>{const o=ser.th.filter(x=>x.k===k&&x.res==='ok');return o.length?o[o.length-1].src:LD};
    if(c.kind==='bell')addO(ov,srcOf('ecorce'),hurtO(u-KI));
    else if(c.kind==='ray')addO(ov,(ser.th.filter(x=>(x.k==='liane'||x.k==='lianeB')&&x.res==='ok').pop()||{src:LD}).src,hurtO(u-KI));
    else if(c.kind==='shards'){for(const th of ser.th)if((th.k==='thorn'||th.k==='back')&&th.res==='ok')addO(ov,th.src,hurtO(u-KI))}
    else if(c.kind==='wave'){const v=u-KI;if(v>0&&v<1.4){const b=bump(v,0,.2,1.4);for(const i of IDS)addO(ov,i,{nod:.35*b,eyes:1-.7*b})}}
    else if(c.kind==='petals'){const v=u-KI;if(v>0&&v<1.6){const b=bump(v,0,.25,1.6);addO(ov,LD,{bow:.25*b,nod:.3*b,eyes:1-.7*b})}}
    else if(c.kind==='r1'){const HR=P1.riposte.hitRage;for(const i of IDS){const F=feetOf(i),at=i===LD?HR:HR+Math.hypot(F[0]-L0[0],F[1]-L0[1])/700+.22;addO(ov,i,hurtO(u-at))}}
    else if(c.kind==='r2'){const HR=P1.riposte.hitRage;for(const i of IDS)addO(ov,i,hurtO(u-HR-(i===LD?0:.3)))}}   /* dernier assaut : la cinématique de fin (mode ko, plus bas) */
  /* fin : l'onde du bouclier les repousse et les couche à son passage ; ils restent dans la mousse */
  if(S.mode==='ko'){const E=P1.end,u=t-S.koT;for(const i of IDS){const p=t-S.fall[i];
    if(u<E.boom){addO(ov,i,{bow:-.08*clp((u-E.channel)/.6,0,1),stag:u>E.channel?Math.sin(t*40+i)*1.5*clp((u-E.channel)/(E.boom-E.channel),0,1):0})}
    else addO(ov,i,{dx:E.push*SL[i].s/1.3*ez(clp(p/.3,0,1)),lie:TRZ.lie(p,E.lie),eyes:TRZ.eyeOut(p),mouth:0,stag:p>0&&p<.35?Math.sin(p*60)*4*(1-p/.35):0})}}
  if(S.mode==='intro'){const I=P1.intro,ct=t-S.cineT0,b=bump(ct,I.hum[0],I.hum[1],I.hum[2]);addO(ov,LD,{raise:Math.max(RS0[LD],b),mouth:b>0?b:undefined});ov.rg=.6*bump(ct,I.hum[0]+.1,I.hum[1]+.1,I.hum[2]+.3);ov.tellK=bump(ct,I.hum[0]-1.3,I.hum[0]-1,I.hum[0]-.2)}
  else{ov.rg=S.mode==='ko'?0:S.rgE;ov.tellK=Math.max(tellOf(t),S.ser&&S.ser.rage?.25:0)}
  DY3.bande(ov,t);return ov}
/* ---------- la bande (dessin de la maquette validée, inchangé), triée en profondeur avec les villageois ---------- */
function drawBoss(t,ov,acts){const Bt=beat(t),rgE=ov.rg||0,tellK=ov.tellK||0,RR=S.mode==='intro'?null:rageOf(t),nk=1-.85*(RR?Math.min(1,RR.vk):0);   /* nk : la lueur de la clairière s'éteint sous le voile des rages */
  X.save();X.globalCompositeOperation='screen';let g=X.createRadialGradient(760,330,20,760,330,400);g.addColorStop(0,'rgba(190,230,130,'+(.2+.16*rgE)*nk+')');g.addColorStop(1,'rgba(190,230,130,0)');X.fillStyle=g;X.fillRect(0,0,W,H);X.restore();
  web(t,tellK,rgE,IDS.filter(i=>!arrivalOf(i,t)));
  const ord=IDS.map(i=>({y:SL[i].y,i})).concat(acts).sort((a,b)=>a.y-b.y);
  for(const it of ord){if(it.fn){it.fn();continue}const i=it.i,Q=SL[i],o=ov[i]||{},lie=o.lie||0,a=arrivalOf(i,t);let gk=1;
    if(a){gk=drawArrival(i,a,t);if(gk<=0)continue}
    const tz=!!a,sk=tz?TRZ.sk(gk):lerp(.5,1,ez(gk));X.save();if(!tz)X.globalAlpha=ez(gk);X.translate(o.dx||0,o.dy||0);
    HZ=clp((488-Q.y)/150,0,.9)*.55;
    el(Q.x-10,Q.y+3,58*Q.s*sk*(1+.5*lie),9*Q.s,'rgba(0,0,0,.55)');
    X.save();X.translate(Q.x+(o.stag||0),Q.y);X.scale(Q.s*SZ[i]*sk,Q.s*SZ[i]*sk);
    if(lie>0){const kn=clp(lie*2.2,0,1),tp=clp((lie-.35)/.65,0,1);X.scale(1,1-LIE_SQ*kn);X.rotate((i%2?1:-1)*-1.5*ezo(tp))}
    const raise=o.raise!=null?o.raise:Math.max(RS0[i],tellK*(i===LD?1:.55)+.55*rgE*(1-tellK*.2));
    X.translate(o.lung||0,0);
    egareG({mo:tz?TRZ.mo(gk):null,t,k:i,beat:Bt,mouth:tz?TRZ.mouth(gk,Bt):o.mouth==null?Bt:o.mouth,rage:lie?0:rgE,raise:lie?0:Math.min(1,raise),reach:lie?0:o.reach||0,spk:lie?clp(1-lie*1.4,.12,1):tz?TRZ.spk(gk):1,lie,bow:(o.bow||0)+(tz?TRZ.bow(gk):0),nod:(o.nod||0)+lie*.5,eyes:(o.eyes==null?1:o.eyes)*(tz?TRZ.eyes(gk):1)});
    X.restore();HZ=0;if(lie>.3)el(Q.x-40*Q.s*lie,Q.y+4,70*Q.s*lie,8*Q.s,'rgba(60,92,42,'+.4*lie+')');X.restore()}}
/* ---------- villageois : où il en est de sa marche, et ce qui lui arrive ---------- */
/* arrivée en biais : ils quittent la route (WK0, loin) et descendent jusqu'à la ligne du Veilleur (HYF) ; WK1 = point d'attente du Marcheur appris */
const WK0=436,WK1=456;
/* couchés : presque pas d'écrasement (le corps garde son volume), l'ombre au sol et le dessin de P2 (24-p1-boss/38-p2-render) suivent LIE_SQ */
const LIE_SQ=.08;
/* égaré à taper (phases I et II) : transformation puis bond ; pre/air bornés par la marche de la phase (P2 : marche courte) */
const leapOn=th=>!th.learn&&(S.ph===1||S.ph===2);
function leapT(){const L=P1.leap,w=PHs().walk;return{pre:Math.min(L.pre,w*.75),air:Math.min(L.air,w*.5),h:L.h,at:L.at,crouch:L.crouch}}
function walkerOf(th,t){
  if(th.learn){const L=P1.learn,xw=v=>clp((v-th.t0)/L.arrive,0,1);
    const p=th.p||0;if(p<=0){const u=xw(t);return{x:lerp(700,L.stop,u),y:lerp(WK0,WK1,u),s:lerp(.9,1.1,u),still:t>th.t0+L.arrive,fade:clp((t-th.t0)/.5,0,1)}}
    return{x:lerp(L.stop,CONTACT,p),y:lerp(WK1,HYF,p),s:lerp(1.1,1.25,p),still:!th.res&&!(S.held&&t-S.pressT>=REL.min)||p>=1,fade:1}}
  if(th.res)t=Math.min(t,resT(th));   /* repoussé avant le contact : il se couche là où il était */
  if(th.k==='hid'&&leapOn(th)){const Lp=leapT(),Z=PHs(),fr=S.ph===2?Z.walkFrom:FX.walkFrom,st=th.ti-Z.walk,tr=th.ti-Lp.pre,ta=th.ti-Lp.air,xs=lerp(fr,CONTACT,Lp.at),ys=lerp(WK0,HYF,Lp.at),ss=lerp(.9,1.25,Lp.at);
    if(t<tr){const u=clp((t-st)/(tr-st),0,1);return{x:lerp(fr,xs,u),y:lerp(WK0,ys,u),s:lerp(.9,ss,u),fade:clp((t-st)/.35,0,1),hide:t<st,leap:0}}
    if(t<ta)return{x:xs,y:ys,s:ss,still:true,fade:1,leap:0,crouch:bump(t,ta-Lp.crouch*2.2,ta,ta+.01)};   /* transformé sur place, il se ramasse */
    const v=clp((t-ta)/Lp.air,0,1);return{x:lerp(xs,CONTACT,v),y:lerp(ys,HYF,v),s:lerp(ss,1.25,v),still:true,fade:1,leap:v,jy:Lp.h*4*v*(1-v)}}
  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:lerp(S.ph===2?Z.walkFrom:FX.walkFrom,CONTACT,u),y:lerp(WK0,HYF,u),s:lerp(.9,1.25,u),fade:clp((t-st)/.35,0,1),hide:t<st}}
/* contre « Les liens » (phase II) : la flamme de la bougie du dernier Marcheur repoussé part vers la masse, la bougie reste éteinte jusqu'à ce que les ronces repoussent */
const candleOut=(th,t)=>{const c=S.cfx;if(!c||c.kind!=='liens'||c.src!==th)return false;const u=t-c.t0+P2.ctr.off,Z=P2.ctr.liens;return u>=Z.fl&&u<Z.grow[0]};
const sleepAt=th=>{const w=walkerOf(th,resT(th));return[w.x+46,w.y,w.s]};
function drawWalker(th,t,w,held){const r=th.res,d=r?t-resT(th):-1,hid=th.k==='hid',k=(th.ser?th.ser.id*3:0)+(th.i||0),x=w.x,y=w.y,s=w.s,ph=w.still?0:x*.065;
  if(!r){const o={k,ph,still:w.still?1:0,lit:0};if(held&&!hid&&th.ti-t<1.6)o.lit=clp(1-(th.ti-t)/1.6,0,1);
    if(hid){const lp=w.leap!=null,c2=t-(th.ti-(lp?leapT().pre:1));o.roots=c2>0&&c2<.8?ezo(c2/.5):c2>=.8?1:0;o.grab=lp?ez(clp(w.leap*2.2,0,1))*(1-bump(w.leap,.97,1,1.01)*.0):bump(t,th.ti-.3,th.ti-.05,th.ti+.2);o.still=lp||t>th.ti-.3?1:o.still}   /* il lève les bras pour saisir : le moment du tap */
    if(hid&&w.jy){X.fillStyle='rgba(0,0,0,'+(.3*(1-w.jy/leapT().h*.6))+')';X.beginPath();X.ellipse(x,y+1,26*s*(1-w.jy/leapT().h*.35),4.5*s,0,0,7);X.fill()}
    villageois(X,x,y-(w.jy||0)+(w.crouch||0)*7,s*(1+(w.crouch||0)*.04),t,o);
    return}
  if(r==='ok'&&!hid){const dx=46*ezo(d/.5),lie=ezo((d-.08)/.55),cf=clp((lie-.55)/.35,0,1);
    if(cf<1)villageois(X,x+dx,y,s,t,{k,ph:0,still:1,lie,lit:Math.max(0,1-d),noCandle:lie>.5,a:1-cf});
    if(cf>0)sleeper(X,x+dx+30*s,y,s,t,k,cf);if(lie>.5)candle(X,x+dx-14*s,y-1,t,candleOut(th,t),0,k);flowers(X,x+dx+40*s,y,d-.3,k);return}
  if(r==='bad'){villageois(X,x+8*ezo(d/.3),y,s,t,{k,ph:0,still:1,fall:ezo(d/.45),out:1});return}
  if(!hid){const g=d<.9?bump(d,0,.12,.9):0;villageois(X,lerp(x,x-30,g),y,s,t,{k,ph:0,still:1,grab:g,out:d>.5?1:0});return}
  /* égaré caché bloqué : choc sur la garde, il est rejeté en arrière, ses racines se brisent en éclats, une étoile d'ambre */
  if(r==='ok'){const ch=[x-14*s,y-62*s];shieldHit(X,d);impactV(X,ch,d,[VE[3],BK[2],BK[3],VE[2]],53+k);if(d<.3)hitStar(X,ch,d,90);
    if(d<.7){const q=ez(d/.7);X.save();X.translate(x+60*q,y);X.rotate(.9*q);X.translate(-x,-y);villageois(X,x,y,s,t,{k,ph:0,roots:1-q,still:1,a:1-clp((d-.4)/.3,0,1)});X.restore()}
    else{const u=clp((d-.7)/1.2,0,1);X.save();X.globalAlpha*=1-u;for(let i=0;i<6;i++){const px=x+40-20+i*8,py=y-4-(i%3)*3;P(X,[[px-6,py+4],[px-2,py-6+u*4],[px+6,py-2],[px+4,py+4]],i%2?BK[2]:BK[1])}X.restore()}
    if(d>=0&&d<.8)eclats(X,x+20,y-60*s,d,26,[BK[1],BK[2],BK[3],VE[2],VE[3]],280,51+k,HYF+4);return}
  /* manqué : il saisit le Veilleur, ses racines claquent sur lui */
  villageois(X,x,y,s,t,{k,ph,roots:1,still:1,grab:bump(d,0,.1,.7)});if(d>=0&&d<.5)impactV(X,[HXF+30,HYF-90],d,[VE[3],'#c33',BK[2]],57+k)}
/* vortex du relâcher (phases I et II ; planche c3-vortex-relachers, 21 déc. 2026) : les éléments du sort quittent leur place, sont happés en spirale et se condensent en petite boule devant le Veilleur ;
   relâcher au bon moment = elle éclate. Dessin seul : th.vy (naissance), th.vyEnd (lâché avant), th.res. nat(i,t) = place naturelle de l'élément i. */
const smv=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)},MVN=10,MVR=20;
const MV={leaf:{cols:['#7a5424','#4a3418','#8a6a2e'],core:'#2a1f12',mid:'#7a5a28',rim:'#d8b050'},fibre:{cols:['#4f6a22','#8fb04a','#37501a'],core:'#1d2a10',mid:'#3a5420',rim:'#8fb04a'}};
function mvChip(m,i,x,y,s,rot,al){X.save();X.globalAlpha*=al;X.translate(x,y);X.rotate(rot);const col=MV[m].cols[i%3];
  if(m==='leaf'){X.fillStyle=col;X.beginPath();X.ellipse(0,0,s*1.4,s*.65,0,0,7);X.fill();X.strokeStyle='#2a1f12';X.lineWidth=.8;X.beginPath();X.moveTo(-s*1.4,0);X.lineTo(s*1.4,0);X.stroke()}
  else{X.strokeStyle='#1d2a10';X.lineWidth=3.2;X.beginPath();X.moveTo(-s*1.7,0);X.quadraticCurveTo(0,-s,s*1.7,0);X.stroke();X.strokeStyle=col;X.lineWidth=1.6;X.stroke()}
  X.restore()}
function miniVortex(th,t,m,nat){if(th.vy==null)return;const D=dgv(),M=MV[m],res=th.res,rT=res?resT(th):null;
  const F=Math.max(.25,Math.min(.9,th.ti-D.act-th.vy)),k0=ez(clp((t-th.vy)/F)),full=t>=th.vy+F&&!th.vyEnd,C=[CONTACT-34,HYF-122];
  let k=k0,al=1,d=-1;
  if(th.vyEnd!=null&&!res){const u=clp((t-th.vyEnd)/.3,0,1);k=k0*(1-smv(u));al=1-u;if(u>=1)return}   /* lâché avant : le vortex se défait en douceur */
  else if(res){d=t-rT;if(d>.7)return;if(res!=='ok'){al=1-clp(d/.3,0,1)}}
  const r=rndS(th.ti*100|0);
  for(let i=0;i<MVN;i++){const a0=r()*TAU,R0=40+r()*26,rr=MVR*(.2+r()*.75),kk=r(),n=nat(i,t),q=clp(k*1.2-kk*.2),
      ang=a0+t*(3.4+kk)*(1-.5*(full?1:0)),R=lerp(R0*(1-.35*q),rr,q),sx=C[0]+Math.cos(ang)*R,sy=C[1]+Math.sin(ang)*R*.8;
    let x=lerp(n[0],sx,smv(q)),y=lerp(n[1],sy,smv(q)),sz=lerp(3.4,2.8,q),rot=ang+1.5,a=al;
    if(res==='ok'&&d>=0){const an=Math.atan2(y-C[1],x-C[0])+(kk-.5),v=200+kk*220;x+=Math.cos(an)*v*d;y+=Math.sin(an)*v*d*.8+300*d*d;a=1-clp((d-.25)/.45,0,1);rot+=d*8}
    if(a>0)mvChip(m,i,x,y,sz*(.8+kk*.5),rot,a)}
  const bw=ez(clp((t-th.vy-.12)/F)),rb=MVR*bw*(1-.12*(full?clp((t-th.vy-F)/.3,0,1):0));
  if(res==='ok'&&d>=0){if(d<.3){X.save();X.globalAlpha=.55*(1-d/.3);X.fillStyle=M.rim;X.beginPath();X.arc(C[0],C[1],MVR*(1+d*6),0,7);X.fill();X.restore()}return}
  if(rb>1&&k>0){const sh=full?Math.sin(t*50)*1.4:0;X.save();X.globalAlpha=al;X.fillStyle=M.core;X.beginPath();X.arc(C[0]+sh,C[1],rb,0,7);X.fill();X.save();X.clip();X.fillStyle=M.mid;X.beginPath();X.arc(C[0]+sh-rb*.45,C[1]-rb*.32,rb*.78,0,7);X.fill();X.restore();
    X.strokeStyle=M.rim;X.lineWidth=1.4;X.beginPath();X.arc(C[0]+sh,C[1],rb,Math.PI*.62,Math.PI*1.6);X.stroke();
    if(full){const cr=clp((t-th.vy-F)/.5);X.strokeStyle='rgba(255,236,170,'+(.5+.5*Math.sin(t*40))*cr+')';X.lineWidth=1.3;for(let i=0;i<4;i++){const a=i*1.7+.5;X.beginPath();X.moveTo(C[0]+sh+Math.cos(a)*rb*.3,C[1]+Math.sin(a)*rb*.3);X.lineTo(C[0]+sh+Math.cos(a+.3)*rb*1.2,C[1]+Math.sin(a+.3)*rb*1.2);X.stroke()}}
    X.restore()}}
/* éléments d'un villageois : feuilles mortes soulevées sur son passage (phase I), brins de liane qui traînent (phase II) */
function walkerVortex(th,t){const w=walkerOf(th,t);if(w.hide||th.vy==null)return;const m=S.ph===2?'fibre':'leaf',s=w.s,rr=rndS((th.ti*10|0)+3),R=[];for(let i=0;i<MVN;i++)R.push([rr(),rr()]);
  miniVortex(th,t,m,(i,tt)=>[w.x-(m==='fibre'?10+R[i][0]*52:R[i][0]*50)*s,w.y-(m==='fibre'?4+R[i][1]*34:R[i][1]*46+Math.sin(tt*5+i)*3)*s])}
function actors(t){const held=S.held&&!S.tired&&t-S.pressT>.06,out=[];
  for(const th of S.th){if(th.k!=='vill'&&th.k!=='hid')continue;const w=walkerOf(th,t);if(w.hide)continue;const al=w.fade*fadeOf(th,t);if(al<=0)continue;
    out.push({y:w.y,fn:()=>{X.save();X.globalAlpha=al;drawWalker(th,t,w,held);X.restore()}})}
  for(const th of S.th)if(th.vy!=null&&th.k==='vill'&&th.g==='rel')out.push({y:9999,fn:()=>walkerVortex(th,t)});   /* le vortex passe devant tout le monde */
  return out}
/* ---------- les sorts ---------- */
function lianePath(th){const Q=SL[th.src],end=[Q.x-40,Q.y-2],p=[];for(let i=0;i<=12;i++){const u=i/12;p.push([lerp(PIMP[0]+40,end[0],u),lerp(HYF+6,end[1],u)+Math.sin(u*9)*4])}return p}
function bramPos(th){return[th.px,HYF+14]}   /* ronce du Semis : à sa graine */
function thornLand(th){const n=th.ser.th.filter(x=>x.k==='thorn'||x.k==='back').indexOf(th);return[[HXF+130+n*26,HYF+3],1.95+n*.25]}
/* derrière la bande : la liane tombée dans la mousse (elle brûle au contre) */
function drawBack(t){rageBack(t);
  for(const th of S.th){if((th.k!=='liane'&&th.k!=='lianeB')||th.res!=='ok'||t-th.ti<.4)continue;const R=S.th.find(x=>x.par===th);
    if(R&&R.res!=='skip'&&t>=R.ti-.45&&!(R.res==='ok'&&t>=R.ti+.5))continue;   /* le retour la dessine pendant qu'elle est tirée */
    const c=cfxOf(th.ser,'ray'),burnt=c&&t>c.t0+KI;
    liana(X,lianePath(th),(burnt?1-clp((t-c.t0-KI)/.5,0,1):1)*fadeOf(th,t),burnt)}
  if(S.roar){const u=pg(t,S.roar.t0,S.roar.t0+1.3);if(u>0&&u<1){X.save();X.globalCompositeOperation='screen';for(let k2=0;k2<2;k2++){const r=(u-k2*.12)*520;if(r<=0)continue;X.strokeStyle='rgba(200,240,120,'+(.5*(1-u))+')';X.lineWidth=4-k2;X.beginPath();X.ellipse(700,505,r,r*.2,0,0,TAU);X.stroke()}X.restore()}}}
/* ---------- rages de la phase I (planche validée c3-rages, grammaire commune 27-rages.js) : la nuit tombe sur le décor, la forêt se referme en profondeur
   (ronces fines du fond qui sortent du sol derrière les égarés, deux énormes ronces de premier plan, pieds hors champ), la foudre du contre lève le voile ---------- */
const VT1=mkTangle(111,[],{depth:1,dur:.4,wig:.18,keep:0,kidL:36,kidF:[.55],keepArc:0,
  arcs:[[[250,438],[230,300],[330,190],12,0,.9],[[330,436],[370,320],[300,230],9,.12,.8],[[610,436],[580,300],[660,170],12,.06,.9],[[900,438],[930,300],[840,180],13,.18,.9],[[960,440],[990,330],[1000,250],10,.24,.8]]});
const VT1B=[[250,438],[330,436],[610,436],[900,438],[960,440]];
const VT1F=mkTangle(119,[],{depth:1,dur:.4,wig:.14,keep:0,kidL:90,kidF:[.5,.78],keepArc:0,
  arcs:[[[-20,580],[70,280],[330,-50],86,.2,1.0],[[60,590],[130,420],[20,220],46,.35,.8],[[985,580],[900,270],[650,-50],86,.28,1.0],[[905,590],[850,420],[950,230],46,.42,.8]]});
const VT1Fo={col:'#0b0e08',rim:'rgba(214,214,160,.34)',vc:'120,150,60'};
/* la rage en cours ou qui vient de finir : sa série, son départ (st), sa sorte (r1, r2, fin), le départ du contre (cv) et son coup (hit), ou la fin d'une rage ratée (end) */
function rageOf(t){const c=S.cfx;let ser=null,cv=null,hit=null,end=null;
  if(c&&c.ser&&c.ser.rage){ser=c.ser;cv=c.t0;hit=c.t0+(ser.fin?P1.end.boom:P1.riposte.hitRage)}
  else if(S.ser&&S.ser.rage)ser=S.ser;
  else if(S.last&&S.last.rage&&S.last.fail){ser=S.last;end=Math.max(...ser.th.map(resT))}
  if(!ser||!ser.th.length)return null;const kind=ser.fin?'fin':ser.rage===1?'r1':'r2',st=ser.th[0].st,V=RGT.veil[kind],F=RGT.veil.fail;
  if((hit!=null&&t>hit+V[2]+1.2)||(end!=null&&t>end+F[0]+F[1]))return null;
  let k=RGs(RGp(t-st,V[0],V[1]));if(hit!=null)k*=1-RGs(RGp(t,hit+.1,hit+.1+V[2]));const fade=end==null?1:1-RGs(RGp(t,end+F[0],end+F[0]+F[1]));
  return{ser,kind,st,cv,hit,fade,vk:Math.min(1,k*fade)*(kind==='fin'?1.2:1)}}
const rageBurn=R=>b=>{if(R.cv==null)return 0;const v=TN-R.cv;return R.kind==='fin'?(v<.8?0:RGc((v-.8-b.t0*.4)/.5,0,1.5)):(v<.7?0:RGc((v-.7-b.t0*.55)/.32,0,1.5))};
/* sous la bande : le voile, la cloche fêlée de la tour (procession), les ronces du fond */
function rageBack(t){const R=rageOf(t);if(!R)return;const lt=t-R.st,g=lt+RGT.tangle[R.kind],fall=R.hit!=null&&t>R.hit?t-R.hit:null;
  RG.veil(X,R.vk);
  if(R.kind==='r2')for(const q of[.1,.55]){const u=lt-q;for(let k=0;k<3;k++){const v=u-k*.22;if(v<=0||v>=1)continue;X.strokeStyle='rgba(226,220,160,'+(.6*(1-v))+')';X.lineWidth=1.6;X.beginPath();X.arc(TOWER[0],TOWER[1],14+v*60,0,TAU);X.stroke()}}
  X.save();X.globalAlpha*=R.fade;
  drawTangle(X,VT1,g,{col:'#28321f',rim:'rgba(214,214,160,.36)',rg:.2+.3*Math.min(1,R.vk)*(R.kind==='r1'?.6+.4*beat(t):1),burn:rageBurn(R),fall});
  if(fall==null||fall<.8)VT1B.forEach(([x,y],i)=>{const k=RGe(RGc(g*1.6-i*.1,0,1));if(k<=0)return;X.fillStyle='#161a12';X.beginPath();X.ellipse(x,y+2,20*k,7*k,0,Math.PI,0);X.fill()});   /* le pied de chaque ronce : terre soulevée */
  X.restore();if(R.kind!=='r1')RG.dim(X,R.vk)}
/* devant la bande, avant le Veilleur : la nuit sur les égarés (rage 1), les ronces de la rage 1 et du Semis, la racine qui pousse les villageois des rages */
function rageMid(t){const R=rageOf(t);if(R&&R.kind==='r1')RG.dim(X,R.vk);
  for(const th of S.th){if(th.k==='bram'||th.k==='brose')drawBramR(th,t);
    else if((th.k==='vill'||th.k==='hid')&&th.ser&&th.ser.rage&&th.src!=null&&!th.learn){const s0=th.ti-P1.walk,rk=bump(t,s0-.2,s0+.2,s0+1.2);if(rk<=0)continue;
      const w=walkerOf(th,t),Q=SL[th.src],P=[];for(let j=0;j<=12;j++){const v=j/12;P.push([lerp(Q.x-20,w.x+16,v*rk),lerp(Q.y,w.y,v*rk)-Math.sin(v*Math.PI)*14])}
      ribbonR(X,P,14,4,'#1b140c','rgba(214,214,160,.3)','rgba(185,207,90,.5)',false,0)}}}
/* par-dessus le Veilleur : les deux énormes ronces du premier plan */
function rageFront(t){const R=rageOf(t);if(!R)return;X.save();X.globalAlpha*=R.fade;
  drawTangle(X,VT1F,t-R.st+RGT.tangle[R.kind],Object.assign({rg:.25*Math.min(1,R.vk),burn:rageBurn(R),fall:R.hit!=null&&t>R.hit?t-R.hit:null},VT1Fo));X.restore()}
/* une ronce du Semis : un seul signe, la poche de sève sous la ronce qui vient (groundTell), puis la ronce jaillit et culmine au coup */
/* rage 1 (proposition de Kevin, 14 déc. 2026) : une seule ronce plantée au sol monte en colimaçon pendant la préparation, puis sa tête lance à chaque coup
   une épine (ou la rose : ne rien faire) qui vole une pulsation et arrive pile au coup. Un seul projectile en vol à la fois ; aucune annonce au sol. */
/* la ronce en colimaçon : deux tiges tressées qui s'enroulent l'une sur l'autre et se rejoignent en pointe, même pinceau que les ronces du jeu (ronce, 26-fx.js) :
   aplat d'écorce, côté éclairé, filet de sève, épines vertes à pointe claire ; brins de l'arrière plus sombres ; racines plantées au sol */
function coilPts(x,y,g,t,j){const C=P1.rage1.coil,H=C.h*g,n=Math.max(4,Math.round(48*g)),P=[];
  for(let k=0;k<=n;k++){const s=k/n,a=s*C.turns*TAU+j*Math.PI,rr=C.r*Math.pow(1-s,.7)*(.45+.55*Math.min(1,g*1.6))*(1+.18*Math.sin(s*11+j*2)),sw=Math.sin(t*1.3+s*3)*3*s-C.lean*s*s*g;P.push([x+Math.sin(a)*rr+sw,y-s*H,Math.cos(a),s])}return P}
function coilHead(x,y,g,t){const P=coilPts(x,y,g,t,0);return P[P.length-1]}
function vineS(P0,w0,w1,front,burn,thorn){const T=RONCE_FX,n=P0.length;if(n<2)return;const A=[],B=[];
  for(let i=0;i<n;i++){const o=P0[Math.max(0,i-1)],q=P0[Math.min(n-1,i+1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2;A.push([P0[i][0]-dy/l*w,P0[i][1]+dx/l*w]);B.push([P0[i][0]+dy/l*w,P0[i][1]-dx/l*w])}
  const b1=front?T.tige[1]:T.tige[0],b2=front?T.tige[2]:T.tige[1];
  P(X,A.concat(B.slice().reverse()),burn?lerpC(b1,'#ffae2a',burn):b1);P(X,B.concat(P0.slice().reverse()),burn?lerpC(b2,'#ffe08a',burn):b2);
  if(front&&!burn)for(let i=1;i<n-1;i+=3){const p=P0[i],q=P0[i+1],w=(w0+(w1-w0)*i/(n-1))*.2;P(X,[[lerp(p[0],A[i][0],.5),lerp(p[1],A[i][1],.5)],[lerp(q[0],A[i+1][0],.35),lerp(q[1],A[i+1][1],.35)],[lerp(q[0],A[i+1][0],.35)+w,lerp(q[1],A[i+1][1],.35)+w*.4]],'rgba(6,5,2,.5)')}   /* touches d'écorce */
  strk(X,B,[[front?1.6:1,burn?'rgba(255,240,200,'+(.5+.5*burn)+')':DEC.RIM(front?.6:.16)]]);
  if(thorn)for(let i=1;i<n-1;i+=2){const p=P0[i],q=P0[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%4<2?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,w=(w0+(w1-w0)*i/(n-1))*.5,L=w+9,cx=Math.cos(an),cy=Math.sin(an),tp=[p[0]+nx*L+cx*6,p[1]+ny*L+cy*6];
    P(X,[[p[0]+cx*4,p[1]+cy*4],tp,[p[0]-cx*4,p[1]-cy*4]],burn?'#ffd25e':T.os[1]);P(X,[[p[0]+cx*4,p[1]+cy*4],tp,[p[0]+cx*.5,p[1]+cy*.5]],burn?'#fffbea':T.os[2])}}
function Pz(pts,col){X.fillStyle=col;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fill()}
function drawCoil(x,y,g,t,bu,gone){if(g<=0)return;const C=P1.rage1.coil,burn=bu>1?1:bu,k=Math.min(1,g*2.2);X.save();X.globalAlpha*=1-gone;
  X.fillStyle='#0a0704';X.beginPath();X.ellipse(x,y+3,34*k,7*k,0,0,TAU);X.fill();
  for(const [dx,dy,w] of[[-46,8,11],[40,7,10],[-14,10,8]])vineS([[x,y],[x+dx*.5*k,y+dy*.7],[x+dx*k,y+dy]],w*k,2,true,burn,false);   /* racines plantées au sol */
  const S=[0,1].map(j=>coilPts(x,y,g,t,j)),n=S[0].length-1,wd=i=>C.w*(1-.75*i/n)+1.5;
  const runs=front=>S.forEach(P=>{let cur=[];const out=()=>{if(cur.length>1)vineS(cur.map(q=>[q[0],q[1]]),wd(cur[0][4]),wd(cur[cur.length-1][4]),front,burn,front);cur=[]};
    P.forEach((p,i)=>{const q=[p[0],p[1],p[2],p[3],i];if((p[2]>=0)===front)cur.push(q);else{if(cur.length)cur.push(q);out()}});out()});
  runs(false);runs(true);
  const Hd=S[0][n],tip=[Hd[0]-20*k,Hd[1]-6*k];vineS([[Hd[0]+3,Hd[1]+8],[Hd[0],Hd[1]],tip],7*k,1.5,true,burn,false);   /* la pointe, crochue vers le Veilleur */
  for(const s of[.28,.5,.72]){const P=S[s<.5?0:1],i=Math.round(s*n),p=P[i];if(!p||p[2]<0)continue;const sd=i%2?1:-1;
    X.save();X.translate(p[0]+sd*6,p[1]);X.rotate(sd*.7-.3);Pz([[0,0],[sd*10,-5],[sd*18,0],[sd*10,4]],burn?lerpC(VE[1],'#ffae2a',burn):RONCE_FX.feuille[1]);Pz([[0,0],[sd*10,-5],[sd*18,0]],burn?'#ffd25e':RONCE_FX.feuille[2]);X.restore()}   /* feuilles */
  X.restore()}
function drawBramR(th,t){const R=P1.rage1,ti=th.ti,d=t-ti,i=th.i||0,al=fadeOf(th,t);if(al<=0)return;
  if(th.seed){const [x,y]=bramPos(th);X.save();X.globalAlpha*=al;groundTell(X,x,y+4,t,ti,30);
    const h=Math.pow(RGp(t,ti-RGT.grow,ti),2)*(1-.2*RGp(t,ti+.1,ti+.5))*(th.res==='miss'?1-RGp(t,ti+.2,ti+.8):1);
    if(h>0){solImpact(X,x,y+4,d,300+i,1.2,HYF+10);ronce(X,x,y,h,t*2+i,40+i,0)}
    if(d>=0){if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],81+i)}else if(th.res==='miss')missFx(X,PIMP,d,[VE[3],'#c33'],82)}
    X.restore();return}
  const c=cfxOf(th.ser,'r1'),v=c?t-c.t0:-1,hitT=c?c.t0+P1.riposte.hitRage:null,bu=v>.3?RGc((v-.3)/.4,0,1.5):0,gone=hitT!=null&&t>hitT?RGp(t,hitT+.1,hitT+.9):0,
    bx=HXF+R.x0,by=HYF+4,st=th.st,C=R.coil,lastL=Math.max(...th.ser.th.filter(q=>q.k==='bram'||q.k==='brose').map(q=>q.ti))-R.fly,
    gAt=u=>C.f0*RGe(RGp(u,st+C.t0,st+C.t1))+(1-C.f0)*RGs(RGp(u,st+C.t1,lastL)),g=gAt(t);   /* elle sort, puis grimpe entre les tirs jusqu'au dernier */
  X.save();X.globalAlpha*=al;
  if(!i){drawCoil(bx,by,g,t,bu,gone);if(t>=st+R.coil.t0)solImpact(X,bx,by,t-st-R.coil.t0,300,1,HYF+10)}
  const L=ti-R.fly,H=coilHead(bx,by,Math.max(gAt(L),.01),L),q=RGp(t,L,ti),mid=[lerp(H[0],PIMP[0],.5),Math.min(H[1],PIMP[1])-60];
  if(th.k==='brose'){
    if(th.res==='err'&&t>=th.okT){const q2=RGp(th.okT,L,ti),p=bz2(H,mid,PIMP,q2);roseBurst(X,p,t-th.okT,31+i);X.restore();return}
    if(t>=L&&t<ti){const p=bz2(H,mid,PIMP,q);rose2(X,p[0],p[1],t*2.4,1.5,0,1)}
    else if(t>=L-R.coil.load&&t<L)rose2(X,H[0],H[1]-4,0,1.5*RGe(RGp(t,L-R.coil.load,L-R.coil.load*.4)),0,1);   /* elle éclot sur la tête avant de partir */
    else if(d>=0&&d<1.2){rose2(X,HXF-60,HYF-80+d*120,t*1.2,1.5,1,1-RGc((d-.35)/.5,0,1));petalsFall(X,HXF-60,HYF-80,d-.35,5,['#8a7058','#6d5844','#9a8064'])}
    X.restore();return}
  if(t>=L-R.coil.load&&t<L)thorn2(X,H[0],H[1]-4,Math.atan2(mid[1]-H[1],mid[0]-H[0]),1.4*RGe(RGp(t,L-R.coil.load,L-R.coil.load*.4)));   /* l'épine se pose sur sa tête, pointée vers le Veilleur */
  if(t>=L&&t<ti){const p=bz2(H,mid,PIMP,q),p2=bz2(H,mid,PIMP,Math.min(1,q+.03));thorn2(X,p[0],p[1],Math.atan2(p2[1]-p[1],p2[0]-p[0]),1.4)}
  if(d>=0){if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],81+i)}else if(th.res==='miss')missFx(X,PIMP,d,[VE[3],'#c33'],82)}
  X.restore()}
function drawEcorce(th,t,ov){const A=th.ti,i=th.src,Q=SL[i],sQ=Q.s*SZ[i],H=handW(i,ov[i]||{},TN),d=t-A;
  if(t>A-1.15&&t<A-.42){const k=ezo((t-(A-1.15))/.65),hp=[H[0]+4,H[1]-16];
    for(let j=0;j<5;j++){const st=[Q.x+(20+j*9)*sQ,Q.y-(130+j*16)*sQ],q=clp((t-(A-1.15)-j*.07)/.45,0,1);if(q<=0||q>=1)continue;const p=bz2(st,[lerp(st[0],hp[0],.5),Math.min(st[1],hp[1])-40],hp,ez(q));slab(X,p[0],p[1],11,q*8+j,1)}
    
    slab(X,hp[0],hp[1],12+26*k,Math.sin(t*3)*.2,k);
    for(let j=0;j<10;j++){const an=j*2.4,ph=(t*1.8+j*.137)%1,dd=(1-ph)*60+8;diamond(X,hp[0]+Math.cos(an)*dd,hp[1]+Math.sin(an)*dd*.8,2+3*ph,j%3?VE[2]:VE[3])}}
  if(t>=A-.42&&t<A){const H0=handW(i,{raise:1},TN),h0=[H0[0]+4,H0[1]-16],q=(t-(A-.42))/.42,ei=q*q*.35+q*.65,m=[lerp(h0[0],PIMP[0],.5),Math.min(h0[1],PIMP[1])-70],pos=bz2(h0,m,PIMP,ei),pts=[];
    for(let j=0;j<=11;j++)pts.push(bz2(h0,m,PIMP,Math.max(0,ei-j*.06)));
    RONCE_FX.traine.forEach(([w,col])=>{const g=[],e=[];pts.forEach((p,j)=>{const a=pts[Math.max(0,j-1)],b=pts[Math.min(pts.length-1,j+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]),ww=w*.5*(1-j/pts.length)*(j%2?1.15:.8);g.push([p[0]-Math.sin(an)*ww,p[1]+Math.cos(an)*ww]);e.push([p[0]+Math.sin(an)*ww,p[1]-Math.cos(an)*ww])});P(X,g.concat(e.reverse()),col)});
    slab(X,pos[0],pos[1],40,t*14,1)}
  if(th.res==='ok'&&d>=0){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3],VE[2]],11);slabBits(X,PIMP[0],PIMP[1],d,7,(d<2?1:Math.max(0,1-(d-2)/.5))*fadeOf(th,t))}
  if(th.res==='miss'&&d>=0){if(d<HITG){const p=hitGlide(PIMP,d);slab(X,p[0],p[1],40,t*14,1)}missFx(X,PIMP,d,[VE[3],BK[2],'#c33'],12)}}
function drawThorn(th,t){const A=th.ti,d=t-A,k=th.k,sd=((A*10)|0)%97;
  if(k==='back'){const q=clp((t-(A-.6))/.6,0,1);if(q>0&&q<1){const p=bz2([HXF-10,HYF-120],[HXF+40,HYF-300],PIMP,q),p2=bz2([HXF-10,HYF-120],[HXF+40,HYF-300],PIMP,Math.min(1,q+.02));thorn2(X,p[0],p[1],Math.atan2(p2[1]-p[1],p2[0]-p[0]),1.1)}}
  else{const L=A-.55,H=handW(th.src,{raise:1,reach:0},TN),h0=[H[0]-10,H[1]-12];
    if(t>L-.35&&t<L){const g=ezo((t-(L-.35))/.35);if(k==='thorn'){for(let i=0;i<8;i++){const an=i*.8+t*2,dd=(1-g)*40;diamond(X,h0[0]+Math.cos(an)*dd,h0[1]+Math.sin(an)*dd,2.5,VE[2])}thorn2(X,h0[0],h0[1],Math.PI+.15,g*1.4)}else rose2(X,h0[0],h0[1],t,g*1.5,0,1)}
    if(t>=L&&t<A){const q=(t-L)/.55;
      if(k==='thorn'){const p=lp2(h0,PIMP,q),pp=[p[0],p[1]-Math.sin(q*Math.PI)*30],an=Math.atan2(PIMP[1]-h0[1]-Math.cos(q*Math.PI)*30*Math.PI*.3,PIMP[0]-h0[0]);
        for(let j=1;j<4;j++)strk(X,[[pp[0]+j*14,pp[1]-2+j],[pp[0]+j*14+26,pp[1]-2+j*1.6]],[[2.4-j*.5,'rgba('+RONCE_FX.filet+','+(.6-j*.15)+')']]);thorn2(X,pp[0],pp[1],an,1.4)}
      else if(!(th.res==='err'&&t>=th.okT)){const p=lp2(h0,PIMP,q);rose2(X,p[0],p[1]-Math.sin(q*Math.PI)*50+Math.sin(q*Math.PI*3)*10,t*2.4,1.5,0,1)}}
    if(k==='rose'&&th.res==='err'&&t>=th.okT){const q=clp((th.okT-L)/.55,0,1),p=lp2(h0,PIMP,q);roseBurst(X,[p[0],p[1]-Math.sin(q*Math.PI)*50],t-th.okT,sd);return}
    if(k==='rose'&&d>=0){if(th.res==='ok'){const q=1+d/.55,p=lp2(h0,PIMP,q);if(d<.35)rose2(X,p[0],p[1]+d*60,t*2.4,1.5,d/.35*.6,1);else{rose2(X,HXF-60,HYF-80+(d-.35)*120,t*1.2,1.5,1,1-clp((d-.35)/.5,0,1));petalsFall(X,HXF-60,HYF-80,d-.35,5,['#8a7058','#6d5844','#9a8064'])}}
      return}}
  if(d<0)return;
  if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],21+sd);const [land,an]=thornLand(th),q=clp(d/.45,0,1),p=bz2(PIMP,[PIMP[0]+30,PIMP[1]-40],land,q),c=cfxOf(th.ser,'shards');
    thorn2(X,p[0],p[1],lerp(Math.PI,an,q),1.3,(c&&t>c.t0+.05?0:1)*fadeOf(th,t))}
  else if(th.res==='miss'){if(d<HITG){const p=hitGlide(PIMP,d);thorn2(X,p[0],p[1],Math.PI,1.4)}missFx(X,PIMP,d,[VE[3],'#c33'],22)}}
function drawLiane(th,t,ov){const A=th.ti,H=handW(th.src,ov[th.src]||{},TN),d=t-A;
  if(t>A-1.55&&t<A-.5){const C=[H[0]+8,H[1]-44],ph=t*13,pts=[];for(let i=0;i<=24;i++){const a=i/24*TAU;pts.push([C[0]+Math.cos(a)*62,C[1]+Math.sin(a)*17])}
    const kn=[C[0]+Math.cos(ph)*62,C[1]+Math.sin(ph)*17];liana(X,[H,[lerp(H[0],kn[0],.5)+6,lerp(H[1],kn[1],.5)],kn],1);liana(X,pts,1);
    for(let j=1;j<4;j++){const a=ph-j*.35;strk(X,[[C[0]+Math.cos(a)*68,C[1]+Math.sin(a)*20],[C[0]+Math.cos(a-.3)*68,C[1]+Math.sin(a-.3)*20]],[[4,'rgba(185,207,90,'+(.5-j*.12)+')']])}
    diamond(X,kn[0],kn[1],4,VE[3])}
  if(t>=A-.5&&t<A){const q=(t-(A-.5))/.5,qq=q*q*.3+q*.7,C0=[H[0]+8,H[1]-44],m=[lerp(C0[0],PIMP[0],.5),Math.min(C0[1],PIMP[1])-80],C=bz2(C0,m,PIMP,qq),rx=lerp(62,26,q),ry=lerp(17,48,q),pts=[];
    for(let i=0;i<=24;i++){const a=i/24*TAU;pts.push([C[0]+Math.cos(a)*rx,C[1]+Math.sin(a)*ry])}
    const rope=[];for(let i=0;i<=10;i++){const u=i/10;rope.push([lerp(H[0],C[0]+rx,u),lerp(H[1],C[1],u)+Math.sin(u*Math.PI)*40*(1-q)])}liana(X,rope,1);liana(X,pts,1)}
  if(th.res==='ok'&&d>=0&&d<.45){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],'#5f8a2a',BK[2]],61);const q=ez(d/.45),Q=SL[th.src],end=[Q.x-40,Q.y-2],rope=[];
    for(let i=0;i<=12;i++){const u=i/12,air=[lerp(PIMP[0],H[0],u),lerp(PIMP[1],H[1],u)+Math.sin(u*Math.PI)*30],gr=[lerp(PIMP[0]+40,end[0],u),lerp(HYF+6,end[1],u)];rope.push(lp2(air,gr,q))}liana(X,rope,1)}
  if(th.res==='miss'&&d>=0&&d<1){const g=hitGlide(PIMP,d),cx=g[0],cy=g[1]+20,q=clp(d/HITG,0,1),rx=lerp(26,30*(1-d*.2),q),ry=lerp(48,12,q),pts=[];for(let i=0;i<=24;i++){const a=i/24*TAU;pts.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}liana(X,pts,1)}}
/* le piège : la liane tombée frémit (signal), l'égaré la retire d'un coup sec, elle balaie la garde au ras du sol (second blocage) */
function drawLianeR(th,t){if(th.res==='skip'||!th.par||th.par.res!=='ok')return;const A=th.ti,d=t-A,P0=lianePath(th.par),end=P0[P0.length-1],foot=[HXF+70,HYF-34];
  if(t>A-.8&&t<A-.45){const k=(t-(A-.8))/.35,pts=P0.map((p,i)=>[p[0],p[1]+Math.sin(t*60+i)*2.5*k]);liana(X,pts,1);for(let i=1;i<pts.length;i+=3)diamond(X,pts[i][0],pts[i][1]-6,2.4*k,VE[3]);
    X.save();X.globalCompositeOperation='screen';gl(X,P0[0][0],P0[0][1],40*k,'185,207,90',.6*k);X.restore()}
  if(t>=A-.45&&t<A){const q=(t-(A-.45))/.45,e=q*q,tip=[lerp(P0[0][0],foot[0],e),lerp(P0[0][1],foot[1],e)-Math.sin(q*Math.PI)*30],m=[lerp(tip[0],end[0],.5),lerp(tip[1],end[1],.5)+10],pts=[];
    for(let i=0;i<=12;i++)pts.push(bz2(tip,m,end,i/12));liana(X,pts,1);for(let j=1;j<4;j++)strk(X,[[tip[0]+j*10,tip[1]+j*2],[tip[0]+j*10+20,tip[1]+j*3]],[[3-j*.6,'rgba('+RONCE_FX.filet+','+(.6-j*.15)+')']])}
  if(d>=0&&th.res==='ok'){shieldHit(X,d);impactV(X,foot,d,[VE[3],'#5f8a2a',BK[2]],63);if(d<.5){const q=ez(d/.5),tip=[lerp(foot[0],P0[0][0],q),lerp(foot[1],P0[0][1],q)],pts=[];for(let i=0;i<=12;i++)pts.push(bz2(tip,[lerp(tip[0],end[0],.5),Math.min(tip[1],end[1])-20*(1-q)],end,i/12));liana(X,pts,1)}}
  if(d>=0&&th.res==='miss'&&d<1){impactV(X,foot,d,[VE[3],'#c33'],64);const pts=[];for(let i=0;i<=24;i++){const a=i/24*TAU;pts.push([foot[0]-40+Math.cos(a)*26,foot[1]+18+Math.sin(a)*8])}liana(X,pts,1-clp((d-.6)/.4,0,1))}}
function drawThreats(t,ov){
  for(const th of S.th){const k=th.k;
    if(k==='ecorce')drawEcorce(th,t,ov);
    else if(k==='thorn'||k==='rose'||k==='back')drawThorn(th,t);
    else if(k==='liane'||k==='lianeB')drawLiane(th,t,ov);
    else if(k==='lianeR')drawLianeR(th,t);
}   /* ronces de la rage 1 et du Semis : rageMid (27-rages.js, avant le Veilleur) */
  if(S.burn){const b=pg(t,S.burn.t,S.burn.t+.8);if(b<1){X.save();X.globalCompositeOperation='screen';gl(X,S.burn.x,HYF+10-b*30,30*(1-b)+6,'255,200,110',1-b);X.restore();flammeA(X,S.burn.x,HYF+12,7,22*(1-b),0,TN*14,1-b)}}
  drawGesture(t)}
/* le relâcher : le halo qui se referme sur le Veilleur, l'attente du Promeneur, la poussée d'ambre (commun aux deux phases) */
function drawGesture(t){
  const lw=S.th.find(th=>th.learn&&!th.res&&!(S.held&&TN-S.pressT>=REL.min));if(lw&&t>lw.t0+P1.learn.arrive-.4){const b=.5+.5*Math.sin(t*Math.PI*2/1.8);X.save();for(const [lw2,col] of [[8,'rgba(255,190,80,'+.12*b+')'],[2,'rgba(255,214,120,'+(.25+.4*b)+')']]){X.strokeStyle=col;X.lineWidth=lw2;X.beginPath();X.arc(HXF,HYF,DOMER+10+18*b,Math.PI,0);X.stroke()}X.restore()}
  relFx(X,t,relT())}
/* rose bloquée par erreur : elle explose sur la garde en gerbe de pétales (lisible : c'est elle qui renvoie l'épine) */
function roseBurst(c,p,d,seed){if(d<0||d>1.3)return;shieldHit(c,d);
  if(d<.18){const k=1-d/.18;c.save();c.globalCompositeOperation='screen';gl(c,p[0],p[1],90*k+20,'255,236,230',.9*k);c.restore();star(c,p[0],p[1],70*k,10,.2,'rgba(246,235,226,.9)',.4);star(c,p[0],p[1],34*k,10,.6,'#fffbea',.4)}
  for(let i=0;i<2;i++){const q=clp((d-i*.08)/.5,0,1);if(q>0&&q<1){c.save();c.strokeStyle='rgba(246,220,214,'+(1-q)+')';c.lineWidth=5*(1-q)+1;c.beginPath();c.arc(p[0],p[1],14+90*ez(q),0,TAU);c.stroke();c.restore()}}
  const r=rndS(seed*13+7),C=['#ead8cc','#c7a9a3','#f6ebe2','#c98a92'];
  for(let i=0;i<18;i++){const a=i/18*TAU+r()*.3,v=160+r()*140,tm=Math.min(d,1.2),px=p[0]+Math.cos(a)*v*tm*(1-tm*.35),py=Math.min(HYF+4,p[1]+Math.sin(a)*v*tm*(1-tm*.35)+120*tm*tm);
    c.save();c.globalAlpha=d>.8?1-(d-.8)/.5:1;c.translate(px,py);c.rotate(a+tm*8*(i%2?1:-1));c.fillStyle=C[i%4];c.beginPath();c.ellipse(0,0,7,3.6,0,0,7);c.fill();c.restore()}}
/* chargé : éclat au plein, puis le dôme vire à l'ambre et bat, la lanterne flambe, des étincelles montent vers elle */
function charged(t,f,L){const b=.5+.5*Math.sin(t*9);
  if(f<.35){const u=f/.35;X.save();X.globalCompositeOperation='screen';gl(X,L[0],L[1],80*(1-u)+30,'255,214,120',1-u);X.restore();star(X,L[0],L[1],46*(1-u),10,.3,'rgba(255,224,138,.9)',.4);
    X.save();X.strokeStyle='rgba(255,224,138,'+(1-u)+')';X.lineWidth=7*(1-u)+1;X.beginPath();X.arc(HXF,HYF,DOMER+30*ez(u),Math.PI,0);X.stroke();X.restore()}
  X.save();X.globalCompositeOperation='screen';const g=X.createRadialGradient(HXF,HYF,DOMER*.3,HXF,HYF,DOMER);g.addColorStop(0,'rgba(255,200,110,0)');g.addColorStop(1,'rgba(255,200,110,'+(.12+.1*b)+')');
  X.fillStyle=g;X.beginPath();X.arc(HXF,HYF,DOMER,Math.PI,0);X.closePath();X.fill();gl(X,L[0],L[1],46+14*b,'255,214,120',.55+.25*b);X.restore();
  for(const [lw,col] of [[9,'rgba(255,190,80,'+(.2+.15*b)+')'],[2.6,'rgba(255,224,138,'+(.6+.4*b)+')']]){X.save();X.strokeStyle=col;X.lineWidth=lw;X.beginPath();X.arc(HXF,HYF,DOMER,Math.PI,0);X.stroke();X.restore()}
  for(let i=0;i<8;i++){const q=(t*1.3+i/8)%1,a=Math.PI+(i*.41%1)*Math.PI,r0=DOMER*(1-q*.75);diamond(X,lerp(HXF+Math.cos(a)*r0,L[0],q*q),lerp(HYF+Math.sin(a)*r0,L[1],q*q),2.6*(1-q)+.8,i%2?AMB[2]:AMB[3])}}
const relT=noBall=>{let r=-9;for(const th of S.th)if(th.g==='rel'&&th.res==='ok'&&th.okT>r&&!(noBall&&th.k==='ball'))r=th.okT;return r};   /* noBall : la Boule vient de la gauche, son relâcher a son propre croissant (38-p2-render.js) */
/* ---------- les contres (ambre), un par série ; u = temps depuis le départ du contre, impact à KI ---------- */
function drawCounter(t,L){const c=S.cfx;if(!c)return;const u=t-c.t0;if(u<0||u>c.len)return;const ser=c.ser,K=CTR[c.kind];if(K)K(u,L,ser)}
const okOf=(ser,f)=>ser.th.filter(x=>x.res==='ok'&&f(x));
const CTR={
  bell(u,L,ser){const o=okOf(ser,x=>x.k==='ecorce'),src=o.length?o[o.length-1].src:LD,tb=TOWER,T0=chest(src);
    if(u<.3)LB.lanternBeam(X,L,tb,3,1-u/.3);
    if(u>.08&&u<.8){const v=(u-.08)/.72;X.save();X.globalCompositeOperation='screen';gl(X,tb[0],tb[1],60*(1-v)+20,'255,200,110',.9*(1-v));X.restore();for(let i=0;i<2;i++){const q=clp((v-i*.2)/.6,0,1);if(q>0&&q<1){X.strokeStyle='rgba(255,214,120,'+(1-q)+')';X.lineWidth=3;X.beginPath();X.arc(tb[0],tb[1],8+50*q,0,TAU);X.stroke()}}}
    const by=u<KI?lerp(-140,T0[1]-120,Math.pow(clp((u-.05)/(KI-.05),0,1),2)):T0[1]-120,al=u<KI?clp((u-.05)/.1,0,1):1-clp((u-KI-.3)/.5,0,1),jig=u>KI?Math.sin(u*70)*.06*(1-clp((u-KI)/.6,0,1)):0;
    if(al>0&&u>.05)bell(X,T0[0],by,1.25,al,jig);
    if(u>=KI){const v=u-KI;hitStar(X,[T0[0],by+90],v,120);for(let i=0;i<2;i++){const q=clp((v-i*.14)/.6,0,1);if(q>0&&q<1){X.save();X.strokeStyle='rgba(255,214,120,'+(1-q)+')';X.lineWidth=8*(1-q)+1;X.beginPath();X.ellipse(T0[0],by+100,60+120*q,14+22*q,0,0,TAU);X.stroke();X.restore()}}
      eclats(X,T0[0],T0[1],v,22,[AMB[2],BK[2],AMB[1],BK[1]],330,17,SL[src].y)}},
  shards(u,L,ser){const K=okOf(ser,x=>x.k==='thorn'||x.k==='back').map(th=>{const [p,an]=thornLand(th);return[p,an,th.src]});
    K.forEach(([p,an,src],i)=>{const T0=chest(src),rise=ez(clp(u/.18,0,1)),st=[p[0]+Math.cos(an)*-8,p[1]-14-26*rise];
      if(u<.2){thorn2(X,p[0],p[1]-26*rise,lerp(an,Math.atan2(T0[1]-st[1],T0[0]-st[0]),rise),1.3,1,true);X.save();X.globalCompositeOperation='screen';gl(X,p[0],p[1]-20*rise,40,'255,200,110',.7*rise);X.restore()}
      else if(u<KI){for(let j=0;j<3;j++){const q=clp((u-.2-j*.02)/(KI-.22),0,1),m=[lerp(st[0],T0[0],.5),Math.min(st[1],T0[1])-60-j*30-i*20],a=bz2(st,m,T0,q),b=bz2(st,m,T0,Math.max(0,q-.12)),an2=Math.atan2(a[1]-b[1],a[0]-b[0]);
        amberLine(X,[b,a],4,1);thorn2(X,a[0],a[1],an2,j?.7:1.3,1,true)}}});
    if(u>=KI){const v=u-KI;[...new Set(K.map(k=>k[2]))].forEach((src,j)=>{const T0=chest(src);hitStar(X,T0,v,110);eclats(X,T0[0],T0[1],v,18,[AMB[2],AMB[1],BK[2]],300,41+j,SL[src].y)})}},
  ray(u,L,ser){const o=okOf(ser,x=>x.k==='liane'||x.k==='lianeB'),th=o[o.length-1];if(!th)return;const Q=SL[th.src],T0=chest(th.src);groundRay(X,[[HXF+40,HYF+4]].concat(lianePath(th)),u);
    if(u>=KI){const v=u-KI;column(X,Q.x-30,Q.y,v);hitStar(X,T0,v,140);eclats(X,Q.x-40,Q.y-6,v,20,[AMB[2],'#5f8a2a',AMB[1]],260,71,Q.y+4)}},
  wave(u,L,ser){const V=okOf(ser,x=>x.k==='vill').map(sleepAt),x0=HXF+40,x1=SL[LD].x+40,f=ez(clp(u/KI,0,1)),xf=lerp(x0,x1,f),fade=1-clp((u-KI)/.7,0,1);
    X.save();X.globalCompositeOperation='screen';gl(X,xf-30,HYF,110,'255,200,110',.45*fade);X.restore();
    for(let k=0;k<3;k++){const xx=xf-k*26,r=lerp(70,96,f)-k*12;if(xx<x0)continue;X.save();X.globalAlpha=fade*(1-k*.2);X.translate(xx,HYF+4);X.scale(1,1.15);croissant(X,0,-r*.55,0,r,'rgba(255,190,80,.4)',.55);croissant(X,0,-r*.55,0,r*.88,'rgba(255,224,138,.85)',.45);croissant(X,0,-r*.55,0,r*.62,'rgba(255,251,234,.9)',.32);X.restore()}
    V.forEach(([vx,vy,s])=>{const pass=clp((xf-vx)/40,0,1);if(pass>0){X.save();X.globalCompositeOperation='screen';gl(X,vx-10*s,vy-18,40*(1-u*.5),'255,200,110',.8*pass*fade);X.restore();const m=clp((u-.1)/.3,0,1);if(m<1)diamond(X,lerp(vx-10*s,xf,m),vy-18-60*Math.sin(m*Math.PI),3,'#fffbea')}});
    if(u>=KI){const v=u-KI;for(const i of IDS){const Q=SL[i];X.save();X.globalCompositeOperation='screen';gl(X,Q.x-20,Q.y,140*(1-v*.4),'255,200,110',.55*(1-clp(v,0,1)));X.restore()}
      const T0=chest(LD);X.save();X.globalAlpha=1-clp(v/.8,0,1);for(let i=0;i<3;i++){const q=clp((v-i*.12)/.7,0,1);X.strokeStyle='rgba(255,226,150,'+(1-q)+')';X.lineWidth=4;X.beginPath();X.arc(T0[0],T0[1],20+90*ez(q),0,TAU);X.stroke()}X.restore();
      petalsFall(X,T0[0],T0[1]-40,v,77,['#ffe08a','#fffbea','#ffae2a'])}},
  petals(u,L,ser){const o=okOf(ser,x=>x.k==='vill'),T0=chest(LD);
    if(o.length){const V=sleepAt(o[o.length-1]),cf=[V[0]-10*V[2],V[1]-18];if(u<.2){const q=ez(u/.2),p=bz2(cf,[lerp(cf[0],L[0],.5),L[1]-60],L,q);X.save();X.globalCompositeOperation='screen';gl(X,p[0],p[1],24,'255,214,120',.9);X.restore();diamond(X,p[0],p[1],4,'#fffbea')}}
    if(u>.15&&u<KI+.1){X.save();X.globalCompositeOperation='screen';gl(X,L[0],L[1],50+40*clp((u-.15)/.2,0,1),'255,200,110',.7);X.restore()}
    for(let i=0;i<30;i++){const q=clp((u-.18-i*.006)/(KI-.18),0,1);if(q<=0)continue;let p;const a=i*.9+u*9;
      if(q<1){const c=bz2(L,[lerp(L[0],T0[0],.5),Math.min(L[1],T0[1])-90],T0,ez(q)),rr=26*Math.sin(q*Math.PI);p=[c[0]+Math.cos(a)*rr,c[1]+Math.sin(a)*rr*.5]}
      else{const v=u-KI,rr=lerp(90,30,clp(v/.8,0,1)),aa=i/30*TAU+v*5;p=[T0[0]+Math.cos(aa)*rr,T0[1]+Math.sin(aa)*rr*.45];if(v>.9)continue}
      X.save();X.translate(p[0],p[1]);X.rotate(a);X.fillStyle=i%3?AMB[2]:AMB[1];X.beginPath();X.ellipse(0,0,9,4.5,0,0,7);X.fill();X.fillStyle=AMB[3];X.beginPath();X.ellipse(-1.5,-.8,4,1.8,0,0,7);X.fill();X.restore()}
    if(u>=KI){const v=u-KI;X.save();X.globalCompositeOperation='screen';gl(X,T0[0],T0[1],120*(1-v*.5),'255,214,120',.6*(1-clp(v,0,1)));X.restore();for(let i=0;i<2;i++){const q=clp((v-i*.15)/.7,0,1);if(q>0&&q<1){X.strokeStyle='rgba(255,236,180,'+(1-q)+')';X.lineWidth=3;X.beginPath();X.arc(T0[0],T0[1],24+80*ez(q),0,TAU);X.stroke()}}}},
  /* rage 1 « La forêt se referme » (planche c3-rages) : la lanterne se charge, l'ambre court le long du sentier jusqu'au meneur, la foudre tombe sur lui ;
     la voûte brûle et tombe, la nuit se lève (rageBack, rageFront) */
  r1(u,L,ser){counterP1(u,L,false)},
  /* rage 2 « La procession » : même foudre ; l'ambre rallume d'abord les bougies des villageois couchés */
  r2(u,L,ser){okOf(ser,x=>x.k==='vill').map(sleepAt).forEach(([x,y,s2],j)=>{const k=RGp(u,.2+j*.08,.4+j*.08);if(k>0&&k<1)hitStar(X,[x-14*s2,y-6],(1-k)*.3,40)});counterP1(u,L,false)},
  fin(){}};   /* dernier assaut : son contre est la cinématique de fin (drawEnd), qui part tout de suite (SP.p1.riposte.hitFin) */
/* contre de rage de la phase I : charge sur la lanterne, ambre au sol jusqu'au meneur (pas à l'ultime), éclat et foudre sur lui ; t = s depuis le départ, hit = l'impact */
function counterP1(u,L,ult){const Q=SL[LD],tgt=[Q.x-14,Q.y-200*Q.s],hit=ult?P1.end.boom:P1.riposte.hitRage,run=ult?P1.end.channel:BIGR.run;GF1.charge(X,u,L,run);
  if(!ult&&u>.3&&u<.75){const q=RGe((u-.3)/.45),a=[L[0]+10,HYF+4];amberLine(X,[a,[lerp(a[0],Q.x-40,q),HYF+4]],5,1)}
  if(!ult){GF1.apotheose(X,u,hit,tgt,HYF+4);GF1.foudre(X,u,hit,tgt,ult,HYF+4)}if(!ult)eclats(X,tgt[0],tgt[1],u-hit,26,[BK[2],BK[3],VE[2],AMB[2]],320,61,HYF+10)}
const BIGR={run:.7};   /* la charge de la lanterne : 0,7 s (comme P2.big.run, planche c3-rages) */
/* ---------- cinématique de fin : le bouclier immense, canalisé puis qui explose ; ils tombent ; le glas ; le plan final ---------- */
function drawEnd(t,L){if(S.mode!=='ko')return;const E=P1.end,u=t-S.koT;counterP1(u,L,true);
  if(u>E.channel&&u<E.boom+.1){const v=clp((u-E.channel)/(E.boom-E.channel),0,1),r=lerp(E.r0,E.r1,ez(v)),sh=Math.sin(t*50)*2*v;
    /* la lumière converge vers la lanterne, le dôme d'ambre enfle */
    for(let i=0;i<14;i++){const a=Math.PI+i/13*Math.PI,q=((u*1.6+i*.137)%1),r1=lerp(r+260,r*.4,q);amberLine(X,[[HXF+Math.cos(a)*r1,HYF-60+Math.sin(a)*r1*.8],[HXF+Math.cos(a)*(r1-40),HYF-60+Math.sin(a)*(r1-40)*.8]],2.2,(1-q)*v)}
    X.save();X.translate(sh,0);const g=X.createRadialGradient(HXF,HYF,r*.2,HXF,HYF,r);g.addColorStop(0,'rgba(255,214,120,'+.08*v+')');g.addColorStop(.85,'rgba(255,190,80,'+.22*v+')');g.addColorStop(1,'rgba(255,190,80,0)');
    X.fillStyle=g;X.beginPath();X.arc(HXF,HYF,r,Math.PI,0);X.closePath();X.fill();
    for(const [lw,col] of [[16,'rgba(255,190,80,'+.25*v+')'],[6,'rgba(255,214,120,'+.85*v+')'],[2.2,'rgba(255,251,234,'+v+')']]){X.strokeStyle=col;X.lineWidth=lw;X.beginPath();X.arc(HXF,HYF,r,Math.PI,0);X.stroke()}
    for(let k=1;k<4;k++){X.strokeStyle='rgba(255,226,150,'+.3*v*(1-k*.2)+')';X.lineWidth=2;X.beginPath();X.arc(HXF,HYF,r*(.4+k*.15)+Math.sin(t*6+k)*4,Math.PI,0);X.stroke()}
    X.restore();X.save();X.globalCompositeOperation='screen';gl(X,HXF+60,HYF-150,90+80*v,'255,214,120',.5+.4*v);X.restore()}
  if(u>=E.boom&&u<E.boom+1.6){const v=u-E.boom,R=E.r1+E.speed*v,fade=1-clp(v/1.4,0,1);
    /* l'explosion : onde d'ambre qui traverse le bois, croissants géants, éclats */
    for(let k=0;k<3;k++){const rr=R-k*60;if(rr<=0)continue;X.save();X.globalAlpha=fade*(1-k*.25);for(const [lw,col] of [[26,'rgba(255,190,80,.3)'],[9,'rgba(255,224,138,.85)'],[3,'rgba(255,251,234,1)']]){X.strokeStyle=col;X.lineWidth=lw*(1-k*.3);X.beginPath();X.ellipse(HXF,HYF,rr,rr*.62,0,Math.PI,0);X.stroke()}X.restore()}
    for(let k=0;k<4;k++){const xx=HXF+R*.9-k*40,r=200+60*k;if(xx>1100)continue;X.save();X.globalAlpha=fade*(1-k*.2);X.translate(xx,HYF+30);croissant(X,0,-r*.5,0,r,'rgba(255,190,80,.3)',.5);croissant(X,0,-r*.5,0,r*.9,'rgba(255,224,138,.6)',.42);croissant(X,0,-r*.5,0,r*.7,'rgba(255,251,234,.8)',.3);X.restore()}
    groundRings(X,[HXF,HYF],v,3,900);hitStar(X,[HXF+40,HYF-90],v,260);eclats(X,HXF+40,HYF-90,v,34,[AMB[3],AMB[2],AMB[1]],520,123,HYF+6)}
  /* ils tombent : poussière à chaque chute */
  for(const i of IDS){const v=t-S.fall[i]-.1-E.lie*.8;if(v>0&&v<.9)puff(SL[i].x-40*SL[i].s,SL[i].y,v/.9,SL[i].s*1.2)}
  /* le glas : la cloche muette de la tour sonne, l'onde autour de la cloche seulement */
  if(u>E.glas&&u<E.glas+3){const v=u-E.glas,tb=TOWER;X.save();X.globalCompositeOperation='screen';gl(X,tb[0],tb[1],50,'255,214,140',.7*(1-v/3));X.restore();for(let i=0;i<3;i++){const q=clp((v-i*.9)/1.4,0,1);if(q>0&&q<1){X.strokeStyle='rgba(255,226,160,'+(.8*(1-q))+')';X.lineWidth=3*(1-q)+.6;X.beginPath();X.arc(tb[0],tb[1],12+60*ez(q),0,TAU);X.stroke()}}}}
/* ---------- le Veilleur ---------- */
function heroPose(t){const p=S.pl;
  if(S.mode==='intro'){const ct=t-S.cineT0,w=S.ph<2&&ct<2.8;return{pose:w?'walk':'idle',o:{},dx:S.ph>=2?0:-280*(1-ez(clp(ct/2.8,0,1)))}}   /* il arrive en marchant */
  if(S.mode==='dead')return{pose:'down',o:{k:1}};
  if(S.ph===3){   /* phase III : le contre (orage, foudre) lève la lanterne 1,8 s ; ensuite il regarde le boss tomber (planche c3-boss-p3) */
    const cnt=u=>({pose:'counter',o:{k:u<1?ez(u/.5):1-ez(clp((u-1)/.6,0,1))}});
    if(S.mode==='trans'||S.mode==='ko'||(S.mode==='card'&&S.cleared)){const u=t-(S.mode==='trans'?S.transT:S.koT);return u>=0&&u<1.8?cnt(u):{pose:'idle',o:{}}}
    if(S.cfx&&t-S.cfx.t0>=0&&t-S.cfx.t0<1.8&&!(t-S.hurtT>=0&&t-S.hurtT<.45))return cnt(t-S.cfx.t0)}
  if((S.mode==='ko'||S.mode==='card')&&S.ph===2&&(S.mode==='ko'||S.cleared)){const u=Math.min(t-S.koT,P2.ko.end),H0=P2.big.hit;   /* chute de la phase II (planche de l'agglomérat) : il lève la lanterne, la foudre tombe, puis il regarde le chef à genoux */
    return u<H0?{pose:'raise',o:{k:Math.min(1,u/.12)}}:u<H0+1.2?{pose:'counter',o:{k:1}}:u>H0+3?{pose:'victory',o:{}}:{pose:'idle',o:{}}}
  if(S.mode==='ko'){const E=P1.end,u=t-S.koT,uc=S.cnt?t-S.cnt.t0:9;
    if(u>E.plan+1.2)return{pose:'idle',o:{lamp:1}};
    if(uc<1.1&&u<E.channel)return{pose:'counter',o:{k:1}};
    if(u<E.boom)return{pose:'raise',o:{k:ez(clp((u-E.channel+.2)/.3,0,1)),glow:1}};
    if(u<E.boom+.6)return{pose:'counter',o:{k:Math.sin(Math.min(1,(u-E.boom)/.1)*Math.PI/2)*(1-clp((u-E.boom-.3)/.3,0,1)*.6)}};
    return{pose:u<E.plan?'raise':'idle',o:{k:u<E.plan?1-ez((u-E.boom-.6)/.6):1}}}
  if(t-S.hurtT>=0&&t-S.hurtT<.45)return{pose:'hurt',o:{k:1-(t-S.hurtT)/.45}};
  const c=S.cfx;if(c){const u=t-c.t0,cp={bell:[1.1,u=>({pose:'raise',o:{k:u<.15?ez(u/.15):1-ez((u-.7)/.4)}})],
      r1:[P1.riposte.durRage,CNTR],r2:[P1.riposte.durRage,CNTR],
      fin:[1.1,u=>u<.3?{pose:'raise',o:{k:ez(u/.12)}}:{pose:'counter',o:{k:Math.sin(Math.min(1,(u-.3)/.1)*Math.PI/2)}}],
      liens:[1.8,CNT2],fouet:[1.8,CNT2],pluie:[1.8,CNT2],   /* contres simples de la phase II (planche c3-contres) : lanterne levée 1,8 s, comme en phase III */
      rage:[2.9,u=>u<P2.big.hit?{pose:'raise',o:{k:ez(u/.12)}}:{pose:'counter',o:{k:1}}],ult:[1.3,u=>({pose:'raise',o:{k:ez(u/.12)}})]}[c.kind]||[1.1,u=>({pose:'counter',o:{k:Math.sin(Math.min(1,u/KI)*Math.PI/2)}})];
    if(u>=0&&u<cp[0])return cp[1](u)}
  const rt=relT();if(t-rt>=0&&t-rt<.5){const u=(t-rt)/.5;return{pose:'counter',o:{k:Math.sin(Math.min(1,u*3)*Math.PI/2)*(1-u*.6)}}}
  if(S.held&&!S.tired&&t-S.pressT>.06)return{pose:'hold',o:{},dome:clp((t-S.pressT)/REL.min,0,1),full:t-S.pressT-REL.min<=FAT()-REL.min||S.th.some(th=>th.learn&&!th.res)?t-S.pressT-REL.min:-1};   /* charge active REL.charge s (sans limite pendant l'apprentissage) */   /* la charge : le dôme monte dès qu'on maintient, plein à holdMin */
  if(t-S.pressT<.42&&S.pressT>0&&(p.s==='act'||p.s==='recover'||t-S.pressT<.2))return{pose:'block',o:{k:Math.min(1,(t-S.pressT)/.08)},shield:[t-S.pressT,.42]};
  if(S.mode==='ko'&&t-S.koT>2.2)return{pose:'victory',o:{}};
  return{pose:'idle',o:{}}}
const CNT2=u=>({pose:'counter',o:{k:u<1?ez(u/.5):1-ez(clp((u-1)/.6,0,1))}});
const CNTR=u=>({pose:'counter',o:{k:u<.3?ez(u/.3):1-ez(clp((u-(P1.riposte.durRage-.6))/.6,0,1))}});   /* contre de rage (planche c3-rages) */
/* repères de réussite et de fatigue, communs aux trois phases (comme l'arc de lumière et l'éclat du dôme du C2) : parade = arc ambré devant le Veilleur (parfaite : plus grand, blanc, étincelles),
   tenir réussi ou relâcher = anneau sur le dôme, garde qui cède (tenue trop longue) = le contour du dôme se brise */
/* signature du parfait au C3 : gouttes de sève (aplats) lancées du point d'impact, mottes sombres et sillon de racine sur le sol dessous ; rien sur le Veilleur ni la lanterne */
function seveParfait(c,x,y,sol,t,seed){const Z=GUARD_FX.sap;if(t<0||t>Z.dur)return;const r=rndS(seed),cols=['#d9ee7e','#9bc23a','#f4ffc0'];
  for(let i=0;i<Z.n;i++){const a=-Math.PI*.5+(r()-.5)*1.7,s=Z.v*(.4+r()*.6),L=.45+r()*.4;if(t>L)continue;c.globalAlpha=1-t/L;c.fillStyle=cols[i%3];c.beginPath();c.arc(x+Math.cos(a)*s*t,Math.min(sol,y+Math.sin(a)*s*t+Z.g*t*t),2+r()*1.6,0,6.283);c.fill()}
  for(let i=0;i<Z.clods;i++){const a=-Math.PI*.5+(r()-.5)*2,s=150*(.4+r()*.6),L=.45+r()*.3,z=3+r()*4;if(t>L)continue;c.globalAlpha=1-t/L;c.fillStyle=i%2?'#3a2a1c':'#241a12';c.save();c.translate(x+Math.cos(a)*s*t,Math.min(sol-1,sol+Math.sin(a)*s*t+520*t*t));c.rotate(t*6+i);c.fillRect(-z/2,-z/2,z,z*.8);c.restore()}
  if(t<.6){c.globalAlpha=1-t/.6;c.strokeStyle='#1a100a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x-50,sol-1);c.quadraticCurveTo(x,sol+4-6*Math.sin(t*5),x+50*(.4+.6*ez(t/.3)),sol-1);c.stroke()}
  c.globalAlpha=1}
function heroFeedback(t){LB.parfait.draw(X);const F=S.crush&&t>=S.crush.t0&&t-S.crush.t0<.9?null:S.fb;   /* pendant la casse, le dôme est seul à l'écran (pas d'anneau de réussite en plus) */
  /* dôme brisé (tenir raté ou fatigue) : effet commun LB.domeCrush, shared/js/20-watcher.js */
  const Cr=S.crush;if(Cr)LB.domeCrush(X,HXF,HYF,DOMER,(t-Cr.t0)/LB.DOME_CRUSH,{seed:(Cr.t0*10|0)+5});
  if(F){const u=(t-F.t0)/GUARD_FX.dur;if(u>=0&&u<1){X.save();X.globalCompositeOperation='lighter';X.lineCap='round';const a=F.perfect?GUARD_FX.perfect:1;
    if(F.dome){const r=DOMER+GUARD_FX.dome*u;X.strokeStyle='rgba(255,224,138,'+.9*(1-u)*a+')';X.lineWidth=4*(1-u)+1;X.beginPath();X.arc(HXF,HYF,r,Math.PI,0);X.stroke()}
    else{const cx=HXF+16,cy=HYF-80,r=GUARD_FX.r*(.85+.15*ez(u))*(F.perfect?1.25:1),w=GUARD_FX.w*(F.perfect?1.4:1);
      X.strokeStyle='rgba(255,190,80,'+.35*(1-u)+')';X.lineWidth=w*2.2;X.beginPath();X.arc(cx,cy,r,-GUARD_FX.span,GUARD_FX.span);X.stroke();
      X.strokeStyle=F.perfect?'rgba(255,251,234,'+(1-u)+')':'rgba(255,224,138,'+(1-u)+')';X.lineWidth=w*(1-.5*u);X.stroke();
      if(F.perfect)eclats(X,cx+r,cy,t-F.t0,GUARD_FX.sparks,[AMB[3],AMB[2],AMB[1]],160,(F.t0*10|0),HYF+4)}
    X.restore()}
    if(F.perfect&&!F.dome){X.save();seveParfait(X,HXF+16+GUARD_FX.r*1.25,HYF-80,HYF+4,t-F.t0,(F.t0*10|0)+3);X.restore()}}
  }
function drawHero(t){const p=heroPose(t);X.save();X.translate(HXF+(p.dx||0),HYF);X.scale(HS,HS);let r=null;
  try{r=LB.drawWatcher(X,0,0,p.pose,t,p.o)}catch(e){r=null}
  if(p.shield)LB.drawBlock(X,0,0,p.shield[0],p.shield[1]);X.restore();
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(X,HXF,HYF,S.pl);   /* barre de récupération sous les pieds, repère d'aide commun (comme au C2) */
  /* tenir : le dôme se charge ; la charge éteinte (relâcher ne repousse plus), il tremble en ambre et s'estompe, pour qu'on voie qu'il faut relâcher */
  const brk=S.crush&&t>=S.crush.t0&&t-S.crush.t0<.9;   /* dôme qui casse : c'est lui qui se brise (LB.domeCrush), il n'est plus dessiné en entier */
  if(p.dome&&!brk){const lim=FAT(),exp=S.held&&t-S.pressT>lim&&!S.th.some(th=>th.learn&&!th.res);
    LB.drawDome(X,HXF,HYF,{a:exp?.5:p.dome,warn:exp,t});if(p.full>=0&&!exp)charged(t,p.full,r?[HXF+(p.dx||0)+r.lx*HS,HYF+r.ly*HS]:[HXF+60,HYF-200])}
  heroFeedback(t);
  return r&&r.lx!=null?[HXF+(p.dx||0)+r.lx*HS,HYF+r.ly*HS]:[HXF+60,HYF-200]}
/* ---------- caméra et voiles des cinématiques ---------- */
function camOf(t){
  if(S.ph===3)return D3.cam(t);
  if(S.mode==='intro'&&S.ph!==2){const K=P1.intro.cam,ct=t-S.cineT0;let a=K[0],b=K[0];for(let i=0;i<K.length;i++)if(K[i][0]<=ct){a=K[i];b=K[Math.min(i+1,K.length-1)]}
    const q=b===a?1:ez(clp((ct-a[0])/(b[0]-a[0]),0,1));return[lerp(a[1],b[1],q),lerp(a[2],b[2],q),lerp(a[3],b[3],q)]}
  if(S.mode==='ko'&&S.ph!==2){const E=P1.end,u=t-S.koT,k=TRZ.camK(u);return k<=0?null:[lerp(1,1.45,k),lerp(480,HXF+40,k),lerp(270,HYF-90,k)]}   /* la caméra glisse vers la chute et revient, sans coupe */
  return null}
function drawOver(t){
  if(S.ph===3){D3.over(X,t);return}
  if(S.mode==='intro'&&S.ph!==2){const I=P1.intro,ct=t-S.cineT0,k=1-ez(clp((ct-I.bars[0])/I.bars[1],0,1));X.fillStyle='#000';X.fillRect(0,0,W,62*k);X.fillRect(0,H-62*k,W,62*k);if(ct<.6){X.fillStyle='rgba(0,0,0,'+(1-ct/.6)+')';X.fillRect(0,0,W,H)}}
  if(S.mode==='ko'&&S.ph!==2){const E=P1.end,u=t-S.koT;if(u>=E.boom&&u<E.boom+.4){X.fillStyle='rgba(255,246,214,'+.3*(1-(u-E.boom)/.4)+')';X.fillRect(0,0,W,H)}
    if(u<E.glas)return;const k=ez(clp((u-E.glas)/.8,0,1));
    if(u>E.plan-.3){const d=ez(clp((u-E.plan+.3)/1.5,0,1));X.save();X.globalCompositeOperation='screen';gl(X,749,248,340,'235,255,180',.4*d);X.restore()}
    X.fillStyle='#000';X.fillRect(0,0,W,62*k);X.fillRect(0,H-62*k,W,62*k)}}
/* aide visuelle (LB.help, décochée par défaut) : la frise commune (LB.cue.track, shared/js/28-ui.js), les trois phases. Appui (tap, block) ;
   rose = ne rien faire ; pass = tenir pendant le passage ; rel = tenir puis relâcher au contact (début de la tenue : th.hs en phase III, sinon AIDE3.hold s avant). */
const AIDE3={hold:.3,dy:14};
function drawCue(t){if(S.mode!=='play'||!LB.help.on())return;const m=[],A=dgv().act;
  for(const th of S.th){if(th.res)continue;const d=th.ti-t;
    if(th.g==='rose')m.push({a:d,b:d,g:'still'});
    else if(th.g==='pass')m.push({a:(th.hs!=null?th.hs:th.ti-(th.w||.6))-t,b:d,g:'hold'});
    else if(th.g==='rel')m.push({a:(th.hs!=null?th.hs:th.ti-A-REL.min-AIDE3.hold)-t,b:d,g:'rel'});
    else m.push({a:d,b:d,g:'tap'})}
  LB.cue.track(X,HXF,HYF-LB.CUE_T.y-AIDE3.dy,m,A,!!S.held)}
function drawScene(ctx2,now){
  X=ctx2;TN=now;const k=ctx2.canvas.width/W;
  X.setTransform(k,0,0,k,0,0);X.fillStyle='#000';X.fillRect(0,0,W,H);
  const cm=camOf(now);if(cm){const z=cm[0],cx=clp(cm[1],W/2/z,W-W/2/z),cy=clp(cm[2],H/2/z,H-H/2/z);X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy)}
  const sh=S.shake>0?Math.sin(now*90)*S.shake*.3:0;
  X.save();X.translate(sh,0);DY3.cam(X,now);if(S.ph===1)decor(X,W,H,now,{});   /* phases II et III : leur dessin pose le décor lui-même (un seul passage) */
  let ov={rg:0};
  if(S.ph===2){D2.draw(now);ov.rg=S.rgE}
  else if(S.ph===3){D3.draw(X,now)}
  else{bandIds(now);ov=bossOv(now);
  drawBack(now);
  drawBoss(now,ov,actors(now));
  if(S.mode==='ko'){const E=P1.end,u=now-S.koT;if(u>E.plan-.3){X.fillStyle='rgba(2,10,8,'+(.5*ez(clp((u-E.plan+.3)/1.5,0,1)))+')';X.fillRect(-W,-H,3*W,3*H)}}   /* la nuit tombe derrière le Veilleur, jamais sur lui */
  rageMid(now);const L=drawHero(now);rageFront(now);
  drawThreats(now,ov);drawEnd(now,L);drawCounter(now,L)}
  X.save();X.globalCompositeOperation='screen';for(const s of SPORES){const y=(s.y-now*s.v)%480,yy=y<0?y+480:y;X.fillStyle='rgba(205,230,140,'+(.25+.25*Math.sin(now*2+s.p))+')';X.beginPath();X.arc(s.x+Math.sin(now*.7+s.p)*14,yy+40,1.6,0,TAU);X.fill()}X.restore();
  if(ov.rg>0){const R1=S.ph===1&&S.mode!=='intro'?rageOf(now):null,nv=S.ph===2?1-D2.veilK(now):R1?1-Math.min(1,R1.vk):1;if(nv>0){X.fillStyle='rgba(120,210,90,'+(.07*ov.rg*nv)+')';X.fillRect(0,0,W,H)}}   /* phases I et II : la nuit de la rage éteint la lueur verte (planche c3-rages) */
  if(S.flashHit>0){X.fillStyle='rgba(255,251,227,'+(.35*S.flashHit)+')';X.fillRect(0,0,W,H)}
  if(now-S.hurtT<.3){X.fillStyle='rgba(255,90,70,'+(.22*(1-(now-S.hurtT)/.3))+')';X.fillRect(0,0,W,H)}
  drawCue(now);DY3.braises(X);X.restore();
  X.setTransform(k,0,0,k,0,0);
  const vg=X.createRadialGradient(480,300,200,480,300,620);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');X.fillStyle=vg;X.fillRect(0,0,W,H);
  drawOver(now)}
