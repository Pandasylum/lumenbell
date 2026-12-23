/* ---------- phase I, état du dessin : qui est là, gestes de la bande (bossOv), marche des villageois, rages, Veilleur, caméra, image complète (drawScene).
   La bande est dessinée par 29-egares-bande.js, les sorts et les contres par 29-egares-sorts.js (planche docs/planches/c3-egares.html). L'état vient de S (20-p1-logic.js). ---------- */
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
    else if(th.k==='thorn'||th.k==='rose'){const L=A-.55,T=Math.max(t,th.pause||0);if(T<L-.9||T>L+.5)continue;const rc=bump(T,L-.2,L,L+.35);
      addO(ov,i,{raise:Math.max(ezo((T-(L-.9))/.4)*(1-ezo((T-L-.2)/.3)),0)*(1-rc*.35),reach:rc*.22})}   /* pause : bras levé, l'épine attend dans la paume que celle de la rose soit passée */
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
/* ---------- villageois : où il en est de sa marche, et ce qui lui arrive ---------- */
/* arrivée en biais : ils quittent la route (WK0, loin) et descendent jusqu'à la ligne du Veilleur (HYF) ; WK1 = point d'attente du Marcheur appris */
const WK0=436,WK1=456;
/* égaré à taper (phases I et II) : transformation puis bond ; pre/air bornés par la marche de la phase (P2 : marche courte) */
const leapOn=th=>!th.learn&&(S.ph===1||S.ph===2);
function leapT(){const L=P1.leap,w=PHs().walk;return{pre:Math.min(L.pre,w*.75),air:Math.min(L.air,w*.5),h:L.h,at:L.at,crouch:L.crouch}}
function walkerOf(th,t){
  if(th.learn){const L=P1.learn,xw=v=>clp((v-th.t0)/L.arrive,0,1);
    const p=th.p||0;if(p<=0){const u=xw(t);return{x:lerp(700,L.stop,u),y:lerp(WK0,WK1,u),s:lerp(.9,1.1,u),still:t>th.t0+L.arrive,fade:clp((t-th.t0)/.5,0,1)}}
    return{x:lerp(L.stop,CONTACT,p),y:lerp(WK1,HYF,p),s:lerp(1.1,1.25,p),still:!th.res&&!(S.held&&t-S.pressT>=REL.min)||p>=1,fade:1}}
  if(th.res)t=Math.min(t,resT(th));   /* repoussé avant le contact : il se couche là où il était */
  if(th.k==='hid'&&leapOn(th)){const Lp=leapT(),Z=PHs(),fr=S.ph===2?Z.walkFrom:FX.walkFrom,st=th.ti-Z.walk,tr=th.ti-Lp.pre,ta=th.ti-Lp.air,at=S.ph===1&&th.ser&&th.ser.rage?P1.leap.atRage:Lp.at,xs=lerp(fr,CONTACT,at),ys=lerp(WK0,HYF,at),ss=lerp(.9,1.25,at);   /* rages : la bande entière est devant, il se transforme donc plus près, à découvert (atRage) ; mêmes instants */
    if(t<tr){const u=clp((t-st)/(tr-st),0,1);return{x:lerp(fr,xs,u),y:lerp(WK0,ys,u),s:lerp(.9,ss,u),fade:clp((t-st)/.35,0,1),hide:t<st,leap:0}}
    if(t<ta)return{x:xs,y:ys,s:ss,still:true,fade:1,leap:0,crouch:bump(t,ta-Lp.crouch*2.2,ta,ta+.01)};   /* transformé sur place, il se ramasse */
    const v=clp((t-ta)/Lp.air,0,1);return{x:lerp(xs,CONTACT,v),y:lerp(ys,HYF,v),s:lerp(ss,1.25,v),still:true,fade:1,leap:v,jy:Lp.h*4*v*(1-v)}}
  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:lerp(S.ph===2?Z.walkFrom:FX.walkFrom,CONTACT,u),y:lerp(WK0,HYF,u),s:lerp(.9,1.25,u),fade:clp((t-st)/.35,0,1),hide:t<st}}
/* contre « Les liens » (phase II) : la flamme de la bougie du dernier Marcheur repoussé part vers la masse, la bougie reste éteinte jusqu'à ce que les ronces repoussent */
const candleOut=(th,t)=>{const c=S.cfx;if(!c||c.kind!=='liens'||c.src!==th)return false;const u=t-c.t0+P2.ctr.off,Z=P2.ctr.liens;return u>=Z.fl&&u<Z.grow[0]};
const sleepAt=th=>{const w=walkerOf(th,resT(th));return[w.x+46,w.y,w.s]};
/* vortex du relâcher (phases I et II ; planche c3-vortex-relachers, 21 déc. 2026) : les éléments du sort quittent leur place, sont happés en spirale et se condensent en petite boule devant le Veilleur ;
   relâcher au bon moment = elle éclate. Dessin seul : th.vy (naissance), th.vyEnd (lâché avant), th.res. nat(i,t) = place naturelle de l'élément i. */
const smv=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)},MVN=16,MVR=NOY.r.p1;
const MV={leaf:{cols:['#7a5424','#4a3418','#8a6a2e'],core:'#2a1f12',mid:'#7a5a28',rim:'#d8b050'},fibre:{cols:['#4f6a22','#8fb04a','#37501a'],core:'#1d2a10',mid:'#3a5420',rim:'#8fb04a'}};
function mvChip(m,i,x,y,s,rot,al){X.save();X.globalAlpha*=al;X.translate(x,y);X.rotate(rot);const col=MV[m].cols[i%3];
  if(m==='leaf'){X.fillStyle=col;X.beginPath();X.ellipse(0,0,s*1.4,s*.65,0,0,7);X.fill();X.strokeStyle='#2a1f12';X.lineWidth=.8;X.beginPath();X.moveTo(-s*1.4,0);X.lineTo(s*1.4,0);X.stroke()}
  else{X.strokeStyle='#1d2a10';X.lineWidth=3.2;X.beginPath();X.moveTo(-s*1.7,0);X.quadraticCurveTo(0,-s,s*1.7,0);X.stroke();X.strokeStyle=col;X.lineWidth=1.6;X.stroke()}
  X.restore()}
function miniVortex(th,t,m,nat){if(th.vy==null)return;if(S.ph===2)return RAM.vortex(th,t,m,nat);   /* phase II : 37-chef-sorts.js */
  const D=dgv(),res=th.res,rT=res?resT(th):null;
  const F=Math.max(.25,Math.min(.9,th.ti-D.act-th.vy)),k0=ez(clp((t-th.vy)/F)),full=t>=th.vy+F&&!th.vyEnd,C=[CONTACT-34,HYF-122];
  let k=k0,al=1,d=-1;
  if(th.vyEnd!=null&&!res){const u=clp((t-th.vyEnd)/.3,0,1);k=k0*(1-smv(u));al=1-u;if(u>=1)return}   /* lâché avant : le vortex se défait en douceur */
  else if(res){d=t-rT;if(d>.7)return;if(res!=='ok'){al=1-clp(d/.3,0,1)}}
  const bw=ez(clp((t-th.vy-.12)/F)),rb=MVR*bw*(1-.12*(full?clp((t-th.vy-F)/.3,0,1):0)),sd=th.ti*100|0,sh=full?Math.sin(t*50)*1.2:0,core=rb>1&&k>0&&!(res==='ok'&&d>=0);
  if(core)noyau(X,m,C[0]+sh,C[1],rb,{al,seed:sd,time:t,gy:HYF});   /* le cœur mat, puis les éléments rangés par-dessus : la boule se lit faite d'eux (Kevin, 21 déc.) */
  const r=rndS(th.ti*100|0);
  for(let i=0;i<MVN;i++){const a0=r()*TAU,R0=40+r()*26,rr=MVR*(.2+r()*.75),kk=r(),n=nat(i,t),q=clp(k*1.2-kk*.2),
      ang=a0+t*(3.4+kk)*(1-.5*(full?1:0)),R=lerp(R0*(1-.35*q),rr,q),sx=C[0]+Math.cos(ang)*R,sy=C[1]+Math.sin(ang)*R*.8;
    let x=lerp(n[0],sx,smv(q)),y=lerp(n[1],sy,smv(q)),sz=lerp(3.4,2.8,q),rot=ang+1.5,a=al;
    if(res==='ok'&&d>=0){const an=Math.atan2(y-C[1],x-C[0])+(kk-.5),v=200+kk*220;x+=Math.cos(an)*v*d;y+=Math.sin(an)*v*d*.8+300*d*d;a=1-clp((d-.25)/.45,0,1);rot+=d*8}
    if(a>0)mvChip(m,i,x,y,sz*(.8+kk*.5),rot,a)}
  if(res==='ok'&&d>=0){eclats(X,C[0],C[1],d,12,NOY.t[m],260,sd,HYF+4);return}   /* relâché à temps : la masse éclate en morceaux de sa matière */
  if(core){X.save();X.globalAlpha*=al;noyauDessus(X,m,C[0]+sh,C[1],rb,full?clp((t-th.vy-F)/.5):0,sd);X.restore()}}
/* éléments d'un villageois : brins de liane qui traînent (phase II) ; en phase I, c'est la flamme de sa bougie que la boule avale (walkerVortex, 29-egares-sorts.js) */
function lienVortex(th,t){const w=walkerOf(th,t);if(w.hide||th.vy==null)return;const s=w.s,rr=rndS((th.ti*10|0)+3),R=[];for(let i=0;i<MVN;i++)R.push([rr(),rr()]);
  miniVortex(th,t,'fibre',i=>[w.x-(10+R[i][0]*52)*s,w.y-(4+R[i][1]*34)*s])}
function actors(t){const held=S.held&&!S.tired&&t-S.pressT>.06,out=[];
  for(const th of S.th){if(th.k!=='vill'&&th.k!=='hid')continue;const w=walkerOf(th,t);if(w.hide)continue;const al=w.fade*fadeOf(th,t);if(al<=0)continue;
    out.push({y:th.k==='hid'&&!th.res&&w.leap!=null&&th.ser&&th.ser.rage&&t>=th.ti-leapT().pre?9998:w.y,fn:()=>{X.save();X.globalAlpha=al;drawWalker(th,t,w,held);X.restore()}})}
  for(const th of S.th)if(th.vy!=null&&th.k==='vill'&&th.g==='rel')out.push({y:9999,fn:()=>S.ph===2?lienVortex(th,t):walkerVortex(th,t)});   /* le vortex passe devant tout le monde */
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
  if(S.roar){const u=pg(t,S.roar.t0,S.roar.t0+1.3);if(u>0&&u<1){for(let k2=0;k2<2;k2++){const r=(u-k2*.12)*520;if(r>0)LB.fx.onde(X,700,505,r,r*.2,u,10-k2*3,OND_V,k2*2)}}}}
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
  if(R.kind==='r2')for(const q of[.1,.55]){const u=lt-q;for(let k=0;k<3;k++){const v=u-k*.22;if(v<=0||v>=1)continue;LB.fx.onde(X,TOWER[0],TOWER[1],14+v*60,14+v*60,v,4.5,OND_G,k*1.7)}}
  X.save();X.globalAlpha*=R.fade;
  drawTangle(X,VT1,g,{col:'#28321f',rim:'rgba(214,214,160,.36)',rg:.2+.3*Math.min(1,R.vk)*(R.kind==='r1'?.6+.4*beat(t):1),burn:rageBurn(R),fall});
  if(fall==null||fall<.8)VT1B.forEach(([x,y],i)=>{const k=RGe(RGc(g*1.6-i*.1,0,1));if(k<=0)return;X.fillStyle='#161a12';X.beginPath();X.ellipse(x,y+2,20*k,7*k,0,Math.PI,0);X.fill()});   /* le pied de chaque ronce : terre soulevée */
  X.restore();if(R.kind!=='r1')RG.dim(X,R.vk)}
/* devant la bande, avant le Veilleur : la nuit sur les égarés (rage 1), les ronces de la rage 1 et du Semis, la racine qui pousse les villageois des rages */
function rageMid(t){const R=rageOf(t);if(R&&R.kind==='r1')RG.dim(X,R.vk);
  for(const th of S.th){if(th.k==='bram'||th.k==='brose')drawBramR(th,t);
    else if((th.k==='vill'||th.k==='hid')&&th.ser&&th.ser.rage&&th.src!=null&&!th.learn){const s0=th.ti-P1.walk,rk=bump(t,s0-.2,s0+.2,s0+1.2);if(rk<=0)continue;
      const w=walkerOf(th,t),Q=SL[th.src],P=[];for(let j=0;j<=12;j++){const v=j/12;P.push([lerp(Q.x-20,w.x+16,v*rk),lerp(Q.y,w.y,v*rk)-Math.sin(v*Math.PI)*14])}
      racinePousse(X,P,14,4)}}}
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
    bx=HXF+R.x0,by=HYF+4,st=th.st,C=R.coil,lastL=Math.max(...th.ser.th.filter(q=>q.k==='bram'||q.k==='brose').map(q=>q.ti0||q.ti))-R.fly,
    gAt=u=>C.f0*RGe(RGp(u,st+C.t0,st+C.t1))+(1-C.f0)*RGs(RGp(u,st+C.t1,lastL)),g=gAt(t);   /* elle sort, puis grimpe entre les tirs jusqu'au dernier */
  X.save();X.globalAlpha*=al;
  if(!i){drawCoil(bx,by,g,t,bu,gone);if(t>=st+R.coil.t0)solImpact(X,bx,by,t-st-R.coil.t0,300,1,HYF+10)}
  const L=ti-R.fly,H=coilHead(bx,by,Math.max(gAt(L),.01),L),q=RGp(t,L,ti),mid=[lerp(H[0],PIMP[0],.5),Math.min(H[1],PIMP[1])-60];
  if(th.k==='brose'){
    if(th.res==='err'&&t>=th.okT){const q2=RGp(th.okT,L,ti),p=bz2(H,mid,PIMP,q2);roseBurst(X,p,t-th.okT,31+i);X.restore();return}
    if(t>=L&&t<ti){const p=bz2(H,mid,PIMP,q);roseV(X,p[0],p[1],t*2.4,1.5,0,1)}
    else if(t>=L-R.coil.load&&t<L)roseV(X,H[0],H[1]-4,0,1.5*RGe(RGp(t,L-R.coil.load,L-R.coil.load*.4)),0,1);   /* elle éclot sur la tête avant de partir */
    else if(d>=0&&d<1.2){roseV(X,HXF-60,HYF-80+d*120,t*1.2,1.5,1,1-RGc((d-.35)/.5,0,1));petalsFall(X,HXF-60,HYF-80,d-.35,5,['#8a7058','#6d5844','#9a8064'])}
    X.restore();return}
  if(t>=L-R.coil.load&&t<L)epine(X,H[0],H[1]-4,Math.atan2(mid[1]-H[1],mid[0]-H[0]),1.4*RGe(RGp(t,L-R.coil.load,L-R.coil.load*.4)));   /* l'épine se pose sur sa tête, pointée vers le Veilleur */
  if(t>=L&&t<ti){const p=bz2(H,mid,PIMP,q),p2=bz2(H,mid,PIMP,Math.min(1,q+.03));epine(X,p[0],p[1],Math.atan2(p2[1]-p[1],p2[0]-p[0]),1.4)}
  if(d>=0){if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],81+i)}else if(th.res==='miss')missFx(X,PIMP,d,[VE[3],'#c33'],82)}
  X.restore()}
function drawThreats(t,ov){
  for(const th of S.th){const k=th.k;
    if(k==='ecorce')drawEcorce(th,t,ov);
    else if(k==='thorn'||k==='rose'||k==='back')drawThorn(th,t,ov);
    else if(k==='liane'||k==='lianeB')drawLiane(th,t,ov);
    else if(k==='lianeR')drawLianeR(th,t);
}   /* ronces de la rage 1 et du Semis : rageMid (27-rages.js, avant le Veilleur) */
  if(S.burn){const b=pg(t,S.burn.t,S.burn.t+.8);if(b<1){X.save();X.globalCompositeOperation='screen';gl(X,S.burn.x,HYF+10-b*30,30*(1-b)+6,'255,200,110',1-b);X.restore();flammeA(X,S.burn.x,HYF+12,7,22*(1-b),0,TN*14,1-b)}}
  drawGesture(t)}
/* le relâcher : le halo qui se referme sur le Veilleur, l'attente du Promeneur, la poussée d'ambre (commun aux deux phases) */
function drawGesture(t){
  /* consigne écrite : tant que le premier Promeneur attend ; en Difficile rien n'attend, elle précède chaque relâcher jusqu'au premier réussi */
  if(S.mode==='play'&&!S.d.trial&&S.th.some(th=>!th.res&&(th.learn?t>th.t0+P1.learn.arrive-.4:S.dk==='hard'&&th.g==='rel'&&t>th.ti-LB.CONSIGNE_T.avant&&LB.consigne.neuf('release'))))LB.consigne('release');
  const lw=S.th.find(th=>th.learn&&!th.res&&!(S.held&&TN-S.pressT>=REL.min));if(lw&&t>lw.t0+P1.learn.arrive-.4){const b=.5+.5*Math.sin(t*Math.PI*2/1.8);X.save();for(const [lw2,col] of [[8,'rgba(255,190,80,'+.12*b+')'],[2,'rgba(255,214,120,'+(.25+.4*b)+')']]){X.strokeStyle=col;X.lineWidth=lw2;X.beginPath();X.arc(HXF,HYF,DOMER+10+18*b,Math.PI,0);X.stroke()}X.restore()}
  relFx(X,t,relT())}
/* chargé : éclat au plein, puis le dôme vire à l'ambre et bat, la lanterne flambe, des étincelles montent vers elle */
function charged(t,f,L){const b=.5+.5*Math.sin(t*9);
  if(f<.35){const u=f/.35;X.save();X.globalCompositeOperation='screen';gl(X,L[0],L[1],80*(1-u)+30,'255,214,120',1-u);X.restore();star(X,L[0],L[1],46*(1-u),10,.3,'rgba(255,224,138,.9)',.4);
    const R=DOMER+30*ez(u);X.save();X.globalAlpha=1-u;LB.fx.virgule(X,HXF,HYF,R,R,Math.PI-.02,TAU+.02,13*(1-u)+2,OND_A[0]);LB.fx.virgule(X,HXF,HYF,R,R,Math.PI+.2,TAU-.35,5*(1-u)+1,OND_A[1]);X.restore()}
  X.save();X.globalCompositeOperation='screen';const g=X.createRadialGradient(HXF,HYF,DOMER*.3,HXF,HYF,DOMER);g.addColorStop(0,'rgba(255,200,110,0)');g.addColorStop(1,'rgba(255,200,110,'+(.12+.1*b)+')');
  X.fillStyle=g;X.beginPath();X.arc(HXF,HYF,DOMER,Math.PI,0);X.closePath();X.fill();gl(X,L[0],L[1],46+14*b,'255,214,120',.55+.25*b);X.restore();
  for(const [lw,col] of [[9,'rgba(255,190,80,'+(.2+.15*b)+')'],[2.6,'rgba(255,224,138,'+(.6+.4*b)+')']]){X.save();X.strokeStyle=col;X.lineWidth=lw;X.beginPath();X.arc(HXF,HYF,DOMER,Math.PI,0);X.stroke();X.restore()}
  for(let i=0;i<8;i++){const q=(t*1.3+i/8)%1,a=Math.PI+(i*.41%1)*Math.PI,r0=DOMER*(1-q*.75);diamond(X,lerp(HXF+Math.cos(a)*r0,L[0],q*q),lerp(HYF+Math.sin(a)*r0,L[1],q*q),2.6*(1-q)+.8,i%2?AMB[2]:AMB[3])}}
const relT=noBall=>{let r=-9;for(const th of S.th)if(th.g==='rel'&&th.res==='ok'&&th.okT>r&&!(noBall&&th.k==='ball'))r=th.okT;return r};   /* noBall : la Boule vient de la gauche, son relâcher a son propre croissant (38-p2-render.js) */
/* ---------- les contres (ambre), un par série ; u = temps depuis le départ du contre, impact à KI ---------- */
function drawCounter(t,L){const c=S.cfx;if(!c)return;const u=t-c.t0;if(u<0||u>c.len)return;const ser=c.ser,K=CTR[c.kind];if(K)K(u,L,ser)}
const okOf=(ser,f)=>ser.th.filter(x=>x.res==='ok'&&f(x));
const BIGR={run:.7};   /* la charge de la lanterne : 0,7 s (comme P2.big.run, planche c3-rages) */
/* ---------- le Veilleur ---------- */
function heroPose(t){const p=S.pl;
  if(S.mode==='intro'){const D=2.8,L=280,f=.45,ct=t-S.cineT0,w=S.ph<2&&ct<D,u=clp(ct/D,0,1);return{pose:w?'walk':'idle',o:w?{vit:L/D*(1+f*(1-2*u))}:{},dx:S.ph>=2?0:-L*(1-u-f*(u-u*u))}}   /* il arrive en marchant */
  if(S.mode==='dead')return{pose:'down',o:{k:1}};
  if(S.ph===3){   /* phase III : le contre (orage, foudre) lève la lanterne 1,8 s ; ensuite il regarde le boss tomber (planche c3-boss-p3) */
    const h=D3.finHero(t);if(h)return h;   /* mort du cerf : sa pose vient de la scène */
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
    if(F.dome){const r=DOMER+GUARD_FX.dome*u;X.save();X.globalAlpha*=(1-u)*a;LB.fx.virgule(X,HXF,HYF,r,r,Math.PI-.02,TAU+.02,8*(1-u)+1.5,OND_A[0]);LB.fx.virgule(X,HXF,HYF,r,r,Math.PI+.3,TAU-.2,3.4*(1-u)+.6,OND_A[1]);X.restore()}
    else{const cx=HXF+16,cy=HYF-80,r=GUARD_FX.r*(.85+.15*ez(u))*(F.perfect?1.25:1),w=GUARD_FX.w*(F.perfect?1.4:1);
      X.strokeStyle='rgba(255,190,80,'+.35*(1-u)+')';X.lineWidth=w*2.2;X.beginPath();X.arc(cx,cy,r,-GUARD_FX.span,GUARD_FX.span);X.stroke();
      X.strokeStyle=F.perfect?'rgba(255,251,234,'+(1-u)+')':'rgba(255,224,138,'+(1-u)+')';X.lineWidth=w*(1-.5*u);X.stroke();
      if(F.perfect)eclats(X,cx+r,cy,t-F.t0,GUARD_FX.sparks,[AMB[3],AMB[2],AMB[1]],160,(F.t0*10|0),HYF+4)}
    X.restore()}
    if(F.perfect&&!F.dome){X.save();seveParfait(X,HXF+16+GUARD_FX.r*1.25,HYF-80,HYF+4,t-F.t0,(F.t0*10|0)+3);X.restore()}}
  }
function drawHero(t){if(LB.prep.actif())return[HXF+60,HYF-200];   /* préparation : sa cape garde son élan */
  const p=heroPose(t);X.save();X.translate(HXF+(p.dx||0),HYF);X.scale(HS,HS);let r=null;
  const o=S.mode==='play'&&S.pl&&S.pl.deny>0?Object.assign({},p.o,{lanternCol:LB.watcherLanternCol(S.pl)}):p.o;   /* appui refusé : même retour qu'aux chapitres I et II */
  try{r=LB.drawWatcher(X,0,0,p.pose,t,o)}catch(e){r=null}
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
  if(S.mode==='ko'&&S.ph!==2){const u=t-S.koT,k=TRZ.camK(u);return k<=0?null:[lerp(1,1.45,k),lerp(480,HXF+40,k),lerp(270,HYF-90,k)]}   /* la caméra glisse vers la chute et revient, sans coupe */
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
const NOM_IN=2.6;   /* entrées de phase : le nom paraît ce temps avant le combat (s) */
function drawCue(t){if(S.mode!=='play'||!LB.help.on())return;const m=[],A=dgv().act;
  for(const th of S.th){if(th.res)continue;const d=th.ti-t;
    if(th.g==='rose')m.push({a:d,b:d,g:'still'});
    else if(th.g==='pass')m.push({a:(th.hs!=null?th.hs:th.ti-(th.w||.6))-t,b:d,g:'hold'});
    else if(th.g==='rel')m.push({a:(th.hs!=null?th.hs-(th.sig||0):th.ti-A-REL.min-AIDE3.hold)-t,b:d,g:'rel'});
    else m.push({a:d,b:d,g:'tap'})}
  LB.cue.track(X,HXF,HYF-LB.CUE_T.y-AIDE3.dy,m,A,!!S.held)}
function drawScene(ctx2,now){
  X=ctx2;TN=now;const k=ctx2.canvas.width/W;
  X.setTransform(k,0,0,k,0,0);X.fillStyle='#000';X.fillRect(0,0,W,H);
  const cm=camOf(now);if(cm){const z=cm[0],cx=clp(cm[1],W/2/z,W-W/2/z),cy=clp(cm[2],H/2/z,H-H/2/z);X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy)}
  const sh=S.shake>0&&LB.access.get('shake')?Math.sin(now*90)*S.shake*.3:0;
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
  drawOver(now)
  /* le nom du boss à la fin de chaque entrée (planche entrées, 22 déc.) */
  if(S.mode==='intro'){const reste=PHs().intro.dur-(now-S.cineT0);LB.scene.nom(X,NOM_IN-reste,PHN().eye(),PHN().boss(),CHAPTER.color,reste)}}
