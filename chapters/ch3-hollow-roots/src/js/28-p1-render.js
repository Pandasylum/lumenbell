/* ---------- phase I, état du dessin : qui est là, gestes de la bande (bossOv), marche des villageois, rages, Veilleur, caméra, image complète (drawScene).
   La bande est dessinée par 29-egares-bande.js, les sorts et les contres par 29-egares-sorts.js (planche docs/planches/c3-egares.html). L'état vient de S (20-p1-logic.js). ---------- */
/* FILM : la scène spectaculaire en cours (film3, 55-film.js), ou null. Elle prend la caméra, le fond, le corps du boss, le Veilleur ; le reste du dessin est celui du combat */
let FILM=null;
const FX=P1.fx,CONTACT=HXF+DOMER+14,TOWER=[451,134];
let IDS=[3,4,5],LD=3;   /* égarés dessinés et meneur de l'image en cours */
const resT=th=>th.okT||th.mT||th.ti;
const fadeOf=(th,t)=>th.gone==null?1:1-clp((t-th.gone)/.6,0,1);
const cfxOf=(ser,kind)=>S.cfx&&S.cfx.ser===ser&&(!kind||S.cfx.kind===kind)?S.cfx:null;
/* ---------- la bande : qui est là, qui arrive ---------- */
function bandIds(t){
  if(S.mode==='intro')IDS=P1.groups[0].slice();
  else{IDS=[];for(let i=0;i<9;i++)if(t>=S.arr[i])IDS.push(i)}
  const A=IDS.filter(i=>!arrivalOf(i,t));LD=(A.length?A:IDS.length?IDS:[3]).reduce((a,b)=>SL[b].x<SL[a].x?b:a)}
/* arrivée d'un renfort : il entre en villageois (walk), ses racines jaillissent (roots), il grandit en égaré (grow) ; null = arrivé. L'entrée de la phase a la sienne (ENT1) */
function arrivalOf(i,t){if(ENT1.on())return ENT1.arr(i,t);const A=P1.arrive;if(S.arr[i]<-50)return null;
  const a={u:t-S.arr[i],wd:A.walk,r:A.roots,g:A.grow,dx:120};return a.u>=a.wd+a.r+a.g?null:a}
/* ---------- l'élan des lanceurs, la douleur des contres ---------- */
/* ---- contres des phases I et II : ce que le coup fait au corps. Dessin seul : instants du jeu (KI = P1.riposte.hit, CTR2), aucun temps déplacé.
   Le coup : on le voit venir, il frappe d'un coup sec, le corps tient la pose, recule d'un pas, puis revient en marchant ; les plus proches voisins reculent (les autres restent au calque : rien de plus à peindre). ---- */
const CTN=(()=>{const A={g:0,NUIT:{rgb:'4,9,16',k:.5,max:.5}};
const w=(u,a,b)=>clp((u-a)/((b-a)||1),0,1),sm=x=>x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k;
const env=(v,a,h,d)=>v<=0?0:v<a?1-Math.pow(1-v/a,3):v<h?1:1-sm(w(v,h,d)),bos=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b);
/* projeté en arrière, les pieds raclent, puis deux pas pour revenir */
const recule=(o,v,d)=>{if(v<=0)return;const q=1-Math.pow(1-w(v,0,.2),3),r=sm(w(v,.62,1.42));o.dx=d*q*(1-r);o.pas=(o.pas||0)+16*env(v,.08,.3,.62)-20*bos(v-.6,.2,.24);o.pasF=(o.pasF||0)-12*env(v,.08,.3,.62)-20*bos(v-.98,.2,.24);o.lev=(o.lev||0)+9*bos(v-.6,.16,.2);o.levF=(o.levF||0)+9*bos(v-.98,.16,.2)};
const touche={
 /* la cloche tombe sur lui : il lève la tête et les bras, elle l'écrase, il se relève sonné */
 bell(o,u,v){const p=sm(w(u,.12,.34)),e=env(v,.05,.34,.78),s=env(v,.3,.55,1.5)*Math.sin(v*9);o.raise=.85*p*(1-sm(w(v,.3,.9)));o.nod=-.4*p*(1-w(v,0,.05))+.35*e-.12*s;o.crouch=-3*p*(1-w(v,0,.05))+30*e;o.bow=-.1*p*(1-w(v,0,.05))+.3*e+.05*s;o.tw=.55*s;o.hx=9*s+(v>0?Math.sin(v*70)*3*Math.exp(-v*6):0);o.pas=-12*e;o.pasF=12*e;o.ouv=.8*p},
 /* les épines lui reviennent en pleine poitrine : il est arraché en arrière, bras ouverts, puis se plie sur la blessure */
 shards(o,u,v){const a=env(v,.06,.2,.5),b=env(v-.22,.2,.5,1.2);o.tw=-1.45*a+.5*b;o.bow=-.36*a+.32*b;o.nod=-.4*a+.3*b;o.hx=20*a-6*b;o.crouch=5*a+14*b;o.raise=.62*a+.1*b;o.reach=.25*b;o.ouv=.9*a;o.rac=.14*a;recule(o,v,34)},
 /* le feu monte en vrille : il se débat, tourne sur lui-même, bras en l'air */
 ray(o,u,v){const p=sm(w(u,.15,.4))*(1-w(v,0,.06)),e=env(v,.08,.75,1.35),q=v*10.5;o.tw=-.35*p+e*1.15*Math.sin(q+1.2);o.hx=8*p+e*13*Math.sin(q);o.raise=.2*p+e*(.72+.24*Math.sin(q*1.3));o.crouch=6*p+e*(9+8*Math.cos(q*2));o.bow=-.08*p-e*(.16+.12*Math.sin(q*.9));o.nod=-.15*p-e*.3*Math.sin(q*1.1);o.ouv=.9*e;o.pas=e*13*Math.sin(q*1.0);o.lev=e*7*Math.max(0,Math.sin(q+1.5));o.levF=e*7*Math.max(0,-Math.sin(q+1.5));recule(o,v,16);o.rac=.1*e},
 /* les trois tresses de feu : le meneur prend tout dans la poitrine */
 petals(o,u,v){const p=sm(w(u,.2,.4))*(1-w(v,0,.05)),a=env(v,.06,.32,.7),b=env(v-.42,.22,.45,1.05);o.tw=-.3*p-1.2*a+.4*b;o.bow=.08*p-.42*a+.34*b;o.nod=-.45*a+.35*b;o.hx=-5*p+26*a-6*b;o.crouch=5*p+8*a+20*b;o.raise=.35*p+.85*a;o.reach=.15*b;o.ouv=a;o.rac=.16*a;recule(o,v,42)}};
/* la houle de feu les prend l'un après l'autre : soulevés, bras levés, puis pliés */
A.coup=(o,u,v)=>{touche.petals(o,u,v);yeux(o,v)};
const houle=(o,v)=>{const p=bos(v+.16,.16,.08),a=env(v,.09,.24,.55),b=env(v-.28,.2,.4,1.05);o.crouch=8*p-9*a+20*b;o.bow=.06*p-.34*a+.36*b;o.nod=-.35*a+.4*b;o.hx=18*a-5*b;o.raise=.8*a;o.ouv=a;o.tw=-.7*a+.3*b;o.rac=.16*a;o.lev=9*a;recule(o,v,20)};
const voisin=(o,v,s,k)=>{const a=env(v,.12,.26,.8);o.hx=17*s*a*k;o.tw=.55*s*a*k;o.crouch=11*a*k;o.nod=-.18*a*k;o.bow=-.1*s*a*k;o.raise=.34*a*k;o.ouv=.5*a;o[s>0?'pasF':'pas']=14*s*a*k;o[s>0?'levF':'lev']=7*bos(v,.1,.14)*k};
const yeux=(o,v)=>{if(v>0)o.eyes=mix(.12,1,sm(w(v,.35,1.2)));for(const k in o)if(!o[k]&&k!=='eyes')delete o[k];return o};
A.p1=(ov,c,u,srcs)=>{const v=u-KI,K=c.kind;
  if(K==='wave'){const x1=SL[LD].x;for(const i of IDS){const o={};houle(o,v-Math.abs(SL[i].x-x1)/900);addO(ov,i,yeux(o,v-Math.abs(SL[i].x-x1)/900))}return}
  const f=touche[K];if(!f)return;for(const i of srcs){const o={};f(o,u,v);addO(ov,i,yeux(o,v))}
  const s0=srcs[0];for(const i of IDS){if(srcs.includes(i))continue;const d=SL[i].x-SL[s0].x,D=Math.hypot(d,(SL[i].y-SL[s0].y)*2),k=clp(1.1-D/560,.25,1),loin=k<.62,z=v-.04-D/1100,o={};if(loin)continue;voisin(o,z,d<0?-1:1,k);for(const n in o)if(!o[n])delete o[n];addO(ov,i,o)}};
/* le Promeneur et le Cortège : un égaré le pousse dans le dos d'un grand geste, puis toute la bande l'accompagne, penchée au rythme de ses pas */
const rang=i=>Math.abs(SL[i].x-735)-(SL[i].y-450)*.9;   /* celui qu'on voit le mieux, près du chemin */
A.pousse=(ov,t)=>{let m=0;for(const th of S.th){if(th.k!=='vill'&&th.k!=='hid'||th.learn||th.ser&&th.ser.rage)continue;const s0=th.ti-P1.walk,u=t-s0;if(u<-.9||t>th.ti+.3)continue;
    const V=IDS.filter(i=>!arrivalOf(i,t)).sort((a,b)=>rang(a)-rang(b)),n=S.th.filter(x=>x.k===th.k).indexOf(th),i=V[n%Math.min(2,V.length)];if(i==null)continue;
    const a=bos(u+.85,.5,.3),j=env(u+.1,.16,.42,1.3);addO(ov,i,{tw:-.9*a+1.25*j,hx:11*a-19*j,crouch:9*a+7*j,bow:-.16*a+.3*j,nod:-.12*a+.16*j,pas:-20*j,lev:10*bos(u+.14,.12,.14),raise:Math.max(.5*a,.46*j),reach:.8*j,ouv:.8*j,rac:.1*j});
    if(LD!==i){const b=bos(u+.3,.4,.8);addO(ov,LD,{raise:.42*b,reach:.3*b*(.6+.4*Math.sin(u*9)),bow:.08*b,tw:.4*b,nod:.12*b*Math.sin(u*9)})}
    m=Math.max(m,sm(w(u,.7,1.4))*(1-sm(w(t,th.ti-.3,th.ti+.2))))}
  if(m>0)for(const i of IDS){const q=t*3.5-SL[i].x*.012,s=Math.sin(q);addO(ov,i,{bow:m*(.05+.05*s),hx:-m*5*s,tw:m*.16*Math.cos(q),nod:m*.08*Math.sin(q+.8),crouch:m*2.5*(1+Math.cos(2*q))})}};
/* la terre que les pieds raclent */
A.terre=(c,u)=>{const K=c.kind,v=u-KI;if(v<=0||v>.9||!touche[K]||K==='bell')return;for(const i of c.srcs||[]){const Q=SL[i];eclats(X,Q.x+24*Q.s,Q.y+2,v,9,['#1a120b','#2a1f13','#46513c'],150,i*7+5,Q.y+8)}};
/* ---- le chef sur sa masse : la claque, la pluie, les liens, la boule ---- */
A.chef=(P,k,v,D)=>{const lp=D.lp,PO=D.PO,e=(a,h,d)=>env(v,a,h,d);
  const PLI={hip:[6,-112],lean:.52,kN:[-52,-52],fN:[-40,0],eN:[-96,-58],hN:[-104,-2],eF:[34,-46],hF:[10,20],hd:.3,jaw:.5,eyes:.25,cape:.4,sa:-1.72,pl:1},BRAS={hip:[4,-128],lean:.3,eN:[-88,-128],hN:[-40,-176],eF:[46,-128],hF:[4,-186],hd:.12,jaw:.6,eyes:.3,pl:0,sa:-1.2};
  if(k==='fouet'){P=lp(P,Object.assign({},D.IDLE,{hip:[8,-146],lean:-.06,eF:[-6,-140],hF:[-74,-168],hd:-.2,jaw:.6}),bos(v+.34,.28,.08));P=lp(P,Object.assign({},PO.stagger,{hd:-.95,lean:-.34,hip:[26,-150]}),e(.05,.24,.55));P=lp(P,PLI,env(v-.3,.24,.5,1.25)*.62);P.hd+=.22*Math.sin(v*24)*Math.exp(-v*4)*(v>0?1:0)}
  else if(k==='pluie'){P=lp(P,BRAS,bos(v+.3,.3,.1)+0);P=lp(P,BRAS,e(.05,.62,1.0)*.95);P=lp(P,PLI,env(v-.55,.2,.35,.78)*.7);const h=e(.05,.6,.8);P.hip=[P.hip[0]+Math.sin(v*31)*3*h,P.hip[1]+Math.abs(Math.sin(v*17))*7*h];P.hd+=.1*Math.sin(v*27)*h}
  else if(k==='boule'){P=lp(P,Object.assign({},BRAS,{hd:-.35,lean:-.05}),bos(v+.26,.24,.06)*.9);P=lp(P,Object.assign({},PLI,{hip:[10,-84],lean:.62,hd:.5}),e(.05,.3,.62));P=lp(P,PO.stagger,env(v-.42,.22,.4,1.0)*.6);P.hd+=.16*Math.sin(v*21)*Math.exp(-v*3)*(v>0?1:0)}
  else{const m=bos(v+.55,.45,.12);P=lp(P,Object.assign({},BRAS,{eN:[-70,-44],hN:[-100,-14],hd:.5,lean:.36}),m*.6);P.hip=[P.hip[0]+Math.sin(v*38)*3*m,P.hip[1]];P=lp(P,Object.assign({},PO.stagger,{lean:-.3,hd:-.75}),e(.05,.3,.6));P=lp(P,PLI,env(v-.34,.24,.5,1.25)*.85)}
  if(v>0)P.eyes=Math.min(P.eyes==null?1:P.eyes,mix(.15,1,sm(w(v,.4,1.2))));return P};
/* le Marcheur : il le lance d'un grand geste du bras, puis le tient au bout de sa main tendue */
A.marcheur=(P,u,H,D)=>{const T={hip:[-10,-146],lean:.28,kN:[-54,-72],fN:[-60,0],eN:[-104,-104],hN:[-164,-92],eF:[64,-58],hF:[58,8],hd:.06,jaw:.75,cape:.8,sa:-2.2,pl:0};
  A.g=0;H.forEach(h=>{const d=u-(h-1.5);const a=bos(d+.42,.3,.18),j=env(d+.06,.14,.3,.8),t=sm(w(d,.2,.7))*(1-sm(w(d,1.35,1.75)));A.g=Math.max(A.g,a,j,.85*t);if(a>0)P=D.lp(P,Object.assign({},D.PO.raise,{lean:-.12,hd:-.22,hN:[-66,-196]}),a*.95);if(t>0)P=D.lp(P,Object.assign({},T,{hN:[-150+5*Math.sin(d*7),-84+9*Math.sin(d*5)],hd:.1*Math.sin(d*5)}),t*.6);if(j>0)P=D.lp(P,Object.assign({},T,{lean:.46,sa:-2.62,hN:[-176,-84],hip:[-16,-138],jaw:1}),j)});return P};
/* le Marcheur sort de derrière le flanc gauche de la masse et vient vers le Veilleur ; mêmes départ, durée et contact qu'aujourd'hui.
   x0, y0, s0 : caché derrière le flanc ; pas : longueur de marche (jambes) ; bas : apaisé, il s'étend au pied de la masse, devant elle */
A.PAS={x0:452,y0:426,s0:.76,pas:130,bas:36};
A.flanc=(th,t)=>{const Z=A.PAS,st=th.ti-P2.walk,u=w(t,st,th.ti),e=1-Math.pow(1-u,1.7);return{x:mix(Z.x0,CONTACT,e),y:mix(Z.y0,HYF,u),s:mix(Z.s0,1.25,u),ph:(CONTACT+Z.pas*(1-u))*.065,fade:1,hide:t<st}};
A.pied=(th,d)=>S.ph===2&&(th.res==='ok'||th.res==='bad')?A.PAS.bas*sm(w(d,0,.42)):0;
A.ms=t=>{const c=S.cfx;if(!c||S.mode!=='play'||c.kind!=='boule')return 0;const v=t-c.t0-P2.riposte.hit;return v>0?7*Math.exp(-v*6):0};
A.voile=()=>{if(S.flashHit>0)LB.fx.nuit(X,S.flashHit,A.NUIT)};
/* ---- rages des phases I et II : le grand contre les prend de plein fouet. Dessin seul, instants du jeu (P1.riposte.hitRage, P2.big, P2.branch.whack). ---- */
/* la bande : ils voient la lumière monter et se couvrent ; le coup les tend, bras en l'air ; ils tombent à genoux l'un après l'autre, puis se relèvent lourdement */
A.foudre1=(ov,u)=>{const HR=P1.riposte.hitRage,L0=SL[LD];for(const i of IDS){const Q=SL[i],D=Math.hypot(Q.x-L0.x,(Q.y-L0.y)*2),v=u-HR-D/2600,z=v-D/900,s=Q.x<L0.x?-1:1,
    p=sm(w(u,.7+D/3000,1.12+D/3000))*(1-w(v,0,.05)),e=env(v,.05,.34+D/1500,.6+D/1500),b=env(z-.4,.2,.62,1.25),r=bos(z-1.3,.18,.3),k=e*(1-w(v,.2,.55)),o={};
  o.raise=.62*p+.95*e;o.reach=.1*p+.3*b;o.nod=-.3*p-.5*e+.42*b-.1*r;o.bow=.1*p-.34*e+.44*b;o.crouch=9*p-10*e+36*b;o.tw=-.35*p+Math.sin(v*46+i*2.1)*.24*e+.2*s*b;o.hx=-7*p+Math.sin(v*71+i)*5*e+12*s*k-5*b;
  o.ouv=.7*p+e;o.lev=9*k+6*r;o.levF=9*k;o.pas=-10*b;o.pasF=14*b;o.rac=.2*e+.05*b;addO(ov,i,yeux(o,v))}};
/* le chef : la poigne des racines d'ambre le secoue, il tire pour se libérer, le coup le jette en arrière, la branche l'assomme, il s'affaisse puis se hisse sur son bâton */
A.foudre2=(P,bd,B,W_,D)=>{const lp=D.lp,PO=D.PO,h=bd-B.hit,b0=Math.min(...B.bind),
    TIRE={hip:[16,-150],lean:-.12,eN:[-84,-92],hN:[-58,-150],eF:[74,-92],hF:[94,-132],hd:-.18,jaw:.8,cape:.6,sa:-1.2,pl:0},
    CASSE={hip:[10,-104],lean:.6,kN:[-52,-50],fN:[-42,0],eN:[-98,-56],hN:[-108,-4],eF:[30,-44],hF:[6,22],hd:.42,jaw:.5,cape:.4,sa:-1.72,pl:1};
  let t=0;B.bind.forEach((x,i)=>{t+=(i%2?1:-1)*env(bd-x,.05,.08,.3)});const g=sm(w(bd,b0,b0+.25))*(1-w(h,-.02,.03));
  P=lp(P,Object.assign({},TIRE,{hip:[TIRE.hip[0]+Math.sin(bd*31)*3,-150]}),.85*g);P.lean+=.09*t;P.hd=(P.hd||0)-.12*t;
  const e=env(h,.05,Math.max(.12,W_-.04),W_+.12);P=lp(P,Object.assign({},PO.stagger,{lean:-.36,hd:-.8,hip:[22,-152],jaw:1}),e);if(e>0)P.hip=[P.hip[0]+Math.sin(h*70)*3.5*e,P.hip[1]];
  const c=env(h-W_,.07,.66,1.5);P=lp(P,CASSE,.97*c);P.hd+=.14*Math.sin((h-W_)*13)*env(h-W_-.1,.1,.4,1.1);
  if(h>0)P.eyes=Math.min(P.eyes==null?1:P.eyes,mix(.12,1,sm(w(h,W_+.6,W_+1.5))));return P};
/* « L'étreinte » : chaque bras-racine part de son geste : il arme bâton haut, puis l'abat de tout son poids ; « Les glands » : il renverse la tête, puis la jette en avant */
A.arme=(P,u,H,D)=>{for(const h of H){const a=bos(u-h+.98,.34,.16),j=env(u-h+.5,.13,.34,.72);if(a>0)P=D.lp(P,Object.assign({},D.PO.raise,{lean:-.14,hip:[8,-154],hN:[-62,-204],hd:-.2,jaw:.8}),a*.95);if(j>0)P=D.lp(P,Object.assign({},D.PO.plant,{hip:[-14,-150],lean:.2,hd:.06,jaw:1}),j*.95)}return P};
A.jette=(P,u,H,J,D)=>{for(const h of H){const a=bos(u-h+J[1]+.34,.24,.1),j=env(u-h+J[1]+.02,.09,.14,.42);P.lean+=-.13*a+.2*j;P.hd=(P.hd||0)-.34*a+.4*j;P.hip=[P.hip[0]+9*a-12*j,P.hip[1]-5*a+8*j];P.jaw=Math.max(P.jaw||0,.9*j);if(P.eF&&P.hF){P.hF=[P.hF[0]+16*a-10*j,P.hF[1]-30*a+10*j]}}return P};

/* rage 1 : la ronce pend de la voûte, entre le Veilleur et l'égaré, devant tout le monde ; elle s'allonge en vrille aux mêmes instants que l'ancienne (coil), chaque tir la fait reculer d'un coup */
A.PEND={x:404,y:-26,h:226,lean:44};
A.recul=t=>{let k=0;for(const th of S.th)if((th.k==='bram'||th.k==='brose')&&!th.seed){const v=t-((th.ti0||th.ti)-P1.rage1.fly);k+=.35*bos(v+.24,.2,.05)-(v>0&&v<.6?Math.sin(v*13)*Math.exp(-v*6):0)}return k};
A.pend=(g,t,j)=>{const C=P1.rage1.coil,Z=A.PEND,H=Z.h*g,n=Math.max(4,Math.round(48*g)),P=[],q=A.recul(t);for(let k=0;k<=n;k++){const s=k/n,a=s*C.turns*TAU+j*Math.PI+t*.25,rr=C.r*.92*Math.pow(1-s,.7)*(.55+.45*Math.min(1,g*1.6))*(1+.18*Math.sin(s*11+j*2)),z=s*s;P.push([Z.x+Math.sin(a)*rr+Math.sin(t*1.3-s*1.4)*6*z-Z.lean*z*g+22*q*z,Z.y+s*H-12*q*z,Math.cos(a),s])}return P};
/* là où elle s'accroche : des ronces mortes qui se rejoignent dans le feuillage */
A.voute=(t,k,burn)=>{for(const [dx,dy,w_] of[[-96,-6,13],[88,-10,14],[-44,-20,10],[40,-22,11]])vineS([[A.PEND.x,A.PEND.y+26+12*k],[A.PEND.x+dx*.5,A.PEND.y+22+(dy+20)*.4*k],[A.PEND.x+dx,A.PEND.y+dy]],w_*k,4*k,true,burn,false)};
/* les feuilles qu'elle décroche en perçant la voûte, puis à chaque tir */
A.pluieF=u=>{if(u<0||u>3.2)return;const r=rndS(91);for(let i=0;i<16;i++){const x0=(r()-.5)*150,d=u-r()*.35,vy=70+r()*60,s=.7+r()*.6,ph=r()*6;if(d<0)continue;const y=14+vy*d*(1-.12*d)+18*d*d,x=A.PEND.x+x0*(1+.2*d)+Math.sin(d*3+ph)*16;if(y>HYF+6)continue;X.save();X.globalAlpha*=1-w(d,1.6,2.3);X.translate(x,y);X.rotate(Math.sin(d*4+ph)*1.2);X.scale(s,s*(.35+.65*Math.abs(Math.cos(d*3+ph))));Pz([[-9,0],[-2,-4.5],[9,0],[-2,4.5]],RONCE_FX.feuille[1]);Pz([[-9,0],[-2,-4.5],[9,0]],RONCE_FX.feuille[2]);X.restore()}};
/* l'égaré : il se ramasse, puis se dresse, tête renversée et bras au ciel, et tire la ronce de la voûte vers lui */
A.appelle=(add,i,u)=>{const a=bos(u+.5,.3,.18),j=env(u+.12,.16,.62,1.25),s=bos(u-.18,.16,.4);add(i,{crouch:18*a-9*j+10*s,bow:.16*a-.2*j+.1*s,nod:.2*a-.55*j+.2*s,tw:-.3*a+.35*j,hx:6*a-4*j,raise:Math.max(.15*a,1*j),ouv:.9*j,rac:.12*j,lev:7*j*(1-w(u,.1,.4))})};
/* la mèche : de la lanterne à la pointe de la ronce, puis le long d'elle jusqu'à la voûte */
A.meche=L=>{const P=A.pend(1,TN,0),n=P.length-1,B=P[n],a=[L[0]+8,L[1]-4],m=[(a[0]+B[0])/2+10,Math.max(a[1],B[1])+14];return v=>{if(v<.34)return bz2(a,m,[B[0],B[1]],v/.34);const q=(1-(v-.34)/.66)*n,i=Math.floor(q),p=P[i],z=P[Math.min(n,i+1)];return[lerp(p[0],z[0],q-i),lerp(p[1],z[1],q-i)]}};
return A})();

function addO(ov,i,o){const p=ov[i]||(ov[i]={});for(const k in o){const v=o[k];if(v==null)continue;
  if(k==='raise'||k==='reach')p[k]=Math.max(p[k]||0,v);else if(k==='eyes')p[k]=Math.min(p[k]==null?1:p[k],v);else if(k==='lie'||k==='mouth'||k==='dx')p[k]=v;else p[k]=(p[k]||0)+v}}
const hurtO=(u,dur)=>{const o={};bossHurt(o,u/(dur||.9));return o};
function tellOf(t){let k=0;for(const th of S.th){if(th.res||!(th.k==='ecorce'||th.k==='thorn'||th.k==='liane'||th.k==='lianeB'))continue;
  const c=t-(th.ti-1),v=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(v>k)k=v}return k}
function bossOv(t){if(ENT1.on())return ENT1.ov(t);const ov={};
  for(const th of S.th){const A=th.ti,i=th.src;if(i==null)continue;
    if(th.k==='ecorce'){const J=A-P1.ecorce.vol;if(t<J-.85||t>A+1)continue;const o={raise:ezo((t-(J-.8))/.5)*(1-ezo((t-J)/.1)),reach:t<J?0:t<J+.12?ezo((t-J)/.12):1-ezo((t-J-.12)/.5)};
      if(th.res==='ok')bossHurt(o,(t-A)/.7);addO(ov,i,o)}
    else if(th.k==='thorn'||th.k==='rose'){const L=A-.55,T=Math.max(t,th.pause||0);if(T<L-.9||T>L+.5)continue;const rc=bump(T,L-.2,L,L+.35);
      addO(ov,i,{raise:Math.max(ezo((T-(L-.9))/.4)*(1-ezo((T-L-.2)/.3)),0)*(1-rc*.35),reach:rc*.22})}   /* pause : bras levé, l'épine attend dans la paume que celle de la rose soit passée */
    else if(th.k==='liane'||th.k==='lianeB'){if(t<A-1.8||t>A+1.2)continue;const o={raise:ezo((t-(A-1.75))/.35)*(1-.35*bump(t,A-.5,A-.38,A+.3))*(1-ezo((t-A-.4)/.4)),reach:.22*bump(t,A-.5,A-.38,A+.3)};
      if(th.res==='ok'){const y=bump(t,A+.05,A+.2,A+1.1);o.lung=-36*y;o.bow=.3*y}addO(ov,i,o)}
    else if(th.k==='lianeR'&&th.res!=='skip'){if(t<A-.8||t>A+.6)continue;const y=bump(t,A-.45,A-.15,A+.4);addO(ov,i,{lung:28*y,bow:-.18*y,raise:.45*bump(t,A-.8,A-.5,A+.3),reach:.2*y})}
    /* procession et dernier assaut : l'égaré lève le bras et envoie le villageois, la racine de ses pieds le pousse */
    else if((th.k==='vill'||th.k==='hid')&&th.ser&&th.ser.rage){const s0=A-P1.walk;if(t<s0-.8||t>s0+.6)continue;addO(ov,i,{raise:bump(t,s0-.7,s0-.3,s0+.2),reach:.6*bump(t,s0-.2,s0,s0+.5)})}}
  FL.touche(ov,t);const c=S.cfx;if(c){const u=t-c.t0,ser=c.ser;
    const srcOf=k=>{const o=ser.th.filter(x=>x.k===k&&x.res==='ok');return o.length?o[o.length-1].src:LD};
    if(['bell','shards','ray','wave','petals'].includes(c.kind)){const k=c.kind,Z=k==='bell'?[srcOf('ecorce')]:k==='ray'?[(ser.th.filter(x=>(x.k==='liane'||x.k==='lianeB')&&x.res==='ok').pop()||{src:LD}).src]:k==='shards'?[...new Set(ser.th.filter(x=>(x.k==='thorn'||x.k==='back')&&x.res==='ok').map(x=>x.src))]:[LD];c.srcs=Z.length?Z:[LD];CTN.p1(ov,c,u,c.srcs)}
    else if(c.kind==='bell')addO(ov,srcOf('ecorce'),hurtO(u-KI));
    else if(c.kind==='ray')addO(ov,(ser.th.filter(x=>(x.k==='liane'||x.k==='lianeB')&&x.res==='ok').pop()||{src:LD}).src,hurtO(u-KI));
    else if(c.kind==='shards'){for(const th of ser.th)if((th.k==='thorn'||th.k==='back')&&th.res==='ok')addO(ov,th.src,hurtO(u-KI))}
    else if(c.kind==='wave'){const v=u-KI;if(v>0&&v<1.4){const b=bump(v,0,.2,1.4);for(const i of IDS)addO(ov,i,{nod:.35*b,eyes:1-.7*b})}}
    else if(c.kind==='petals'){const v=u-KI;if(v>0&&v<1.6){const b=bump(v,0,.25,1.6);addO(ov,LD,{bow:.25*b,nod:.3*b,eyes:1-.7*b})}}
    else if(c.kind==='r1'||c.kind==='r2')CTN.foudre1(ov,u);}   /* dernier assaut : la cinématique de fin (mode ko, plus bas) */
  ov.rg=S.mode==='ko'?0:S.rgE;ov.tellK=0;
  DY3.bande(ov,t);if(S.mode==='play')CTN.pousse(ov,t);return ov}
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
  if(S.ph===2)return CTN.flanc(th,t);
  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:lerp(S.ph===2?Z.walkFrom:FX.walkFrom,CONTACT,u),y:lerp(WK0,HYF,u),s:lerp(.9,1.25,u),fade:clp((t-st)/.35,0,1),hide:t<st}}
/* contre « Les liens » (phase II) : la flamme de la bougie du dernier Marcheur repoussé part vers la masse, la bougie reste éteinte jusqu'à ce que les ronces repoussent */
const candleOut=(th,t)=>{const c=S.cfx;if(!c||c.kind!=='liens'||c.src!==th)return false;const u=t-c.t0+P2.ctr.off,Z=P2.ctr.liens;return u>=Z.fl&&u<Z.grow[0]};
const sleepAt=th=>{const w=walkerOf(th,resT(th));return[w.x+46,w.y+(S.ph===2?CTN.PAS.bas:0),w.s]};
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
    out.push({der:S.ph===2&&th.res!=='ok'&&th.res!=='bad',y:th.k==='hid'&&!th.res&&w.leap!=null&&th.ser&&th.ser.rage&&t>=th.ti-leapT().pre?9998:w.y,fn:()=>{X.save();X.globalAlpha=al;drawWalker(th,t,w,held);X.restore()}})}
  for(const th of S.th)if(th.vy!=null&&th.k==='vill'&&th.g==='rel')out.push({y:9999,fn:()=>S.ph===2?lienVortex(th,t):walkerVortex(th,t)});   /* le vortex passe devant tout le monde */
  return out}
/* ---------- les sorts ---------- */
function lianePath(th){const Q=SL[th.src],end=[Q.x-40,Q.y-2],p=[];for(let i=0;i<=12;i++){const u=i/12;p.push([lerp(PIMP[0]+40,end[0],u),lerp(HYF+6,end[1],u)+Math.sin(u*9)*4])}return p}
function bramPos(th){return[th.px,HYF+14]}   /* ronce du Semis : à sa graine */
function thornLand(th){const n=th.ser.th.filter(x=>x.k==='thorn'||x.k==='back').indexOf(th);return[[HXF+122+n*46,HYF-6+(n%2)*11],n%2?Math.PI-.05:.05]}   /* couchée au sol, de tout son long : l'une pointe à droite, l'autre à gauche */
/* derrière la bande : la liane tombée dans la mousse (elle brûle au contre) */
function drawBack(t){rageBack(t);
  for(const th of S.th){if((th.k!=='liane'&&th.k!=='lianeB')||th.res!=='ok'||t-th.ti<.4)continue;const R=S.th.find(x=>x.par===th);
    if(R&&R.res!=='skip'&&t>=R.ti-.45&&!(R.res==='ok'&&t>=R.ti+.5))continue;   /* le retour la dessine pendant qu'elle est tirée */
    const c=cfxOf(th.ser,'ray'),burnt=c&&t>c.t0+KI;
    liana(X,lianePath(th),(burnt?1-clp((t-c.t0-KI)/.5,0,1):1)*fadeOf(th,t),burnt)}
  if(S.roar){const u=pg(t,S.roar.t0,S.roar.t0+1.3);if(u>0&&u<1){for(let k2=0;k2<2;k2++){const r=(u-k2*.12)*520;if(r>0)LB.fx.onde(X,700,505,r,r*.2,u,10-k2*3,OND_V,k2*2)}}}}
/* ---------- rages de la phase I (planche validée c3-rages, grammaire commune 27-rages.js) : la nuit tombe sur le décor, la forêt se referme en profondeur
   (ronces fines du fond qui sortent du sol derrière les égarés, deux énormes ronces de premier plan, pieds hors champ), le contre lève le voile ---------- */
const VT1=mkTangle(111,[],{depth:1,dur:.4,wig:.18,keep:0,kidL:36,kidF:[.55],keepArc:0,
  arcs:[[[250,438],[230,300],[330,190],12,0,.9],[[330,436],[370,320],[300,230],9,.12,.8],[[610,436],[580,300],[660,170],12,.06,.9],[[900,438],[930,300],[840,180],13,.18,.9],[[960,440],[990,330],[1000,250],10,.24,.8]]});
const VT1B=[[250,438],[330,436],[610,436],[900,438],[960,440]];
const VT1F=mkTangle(119,[],{depth:1,dur:.4,wig:.14,keep:0,kidL:90,kidF:[.5,.78],keepArc:0,
  arcs:[[[-20,580],[70,280],[330,-50],86,.2,1.0],[[60,590],[130,420],[20,220],46,.35,.8],[[985,580],[900,270],[650,-50],86,.28,1.0],[[905,590],[850,420],[950,230],46,.42,.8]]});
/* la rage en cours ou qui vient de finir : sa série, son départ (st), sa sorte (r1, r2, fin), le départ du contre (cv) et son coup (hit), ou la fin d'une rage ratée (end) */
function rageOf(t){const c=S.cfx;let ser=null,cv=null,hit=null,end=null;
  if(c&&c.ser&&c.ser.rage){ser=c.ser;cv=c.t0;hit=c.t0+(ser.fin?P1.end.boom:P1.riposte.hitRage)}
  else if(S.ser&&S.ser.rage)ser=S.ser;
  else if(S.last&&S.last.rage&&S.last.fail){ser=S.last;end=Math.max(...ser.th.map(resT))}
  if(!ser||!ser.th.length)return null;const kind=ser.fin?'fin':ser.rage===1?'r1':'r2',st=ser.th[0].st,V=RGT.veil[kind],F=RGT.veil.fail;
  if((hit!=null&&t>hit+V[2]+1.2)||(end!=null&&t>end+F[0]+F[1]))return null;
  let k=RGs(RGp(t-st,V[0],V[1]))*FL.nuit(ser,t);if(hit!=null)k*=1-RGs(RGp(t,hit+.1,hit+.1+V[2]));const fade=end==null?1:1-RGs(RGp(t,end+F[0],end+F[0]+F[1]));
  return{ser,kind,st,cv,hit,fade,vk:Math.min(1,k*fade)*(kind==='fin'?1.2:1)}}
/* sous la bande : le voile, la cloche fêlée de la tour (procession), les ronces du fond */
function rageBack(t){const R=rageOf(t);if(!R)return;const lt=t-R.st,g=lt+RGT.tangle[R.kind],fall=R.hit!=null&&t>R.hit?t-R.hit:null;
  RG.veil(X,R.vk);
  if(R.kind==='r2')for(const q of[.1,.55]){const u=lt-q;for(let k=0;k<3;k++){const v=u-k*.22;if(v<=0||v>=1)continue;LB.fx.onde(X,TOWER[0],TOWER[1],14+v*60,14+v*60,v,4.5,OND_G,k*1.7)}}
  X.save();X.globalAlpha*=R.fade;
  RONCES.peint(X,VT1,1,g,{rg:.6*Math.min(1,R.vk),v:R.cv==null?null:t-R.cv,fin:R.kind==='fin',fall});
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
  RONCES.peint(X,VT1F,2,t-R.st+RGT.tangle[R.kind],{gros:1,rg:Math.min(1,R.vk),v:R.cv==null?null:t-R.cv,fin:R.kind==='fin',fall:R.hit!=null&&t>R.hit?t-R.hit:null});X.restore()}
/* une ronce du Semis : un seul signe, la poche de sève sous la ronce qui vient (groundTell), puis la ronce jaillit et culmine au coup */
/* rage 1 (proposition de Kevin, 14 déc. 2026) : une seule ronce plantée au sol monte en colimaçon pendant la préparation, puis sa tête lance à chaque coup
   une épine (ou la rose : ne rien faire) qui vole une pulsation et arrive pile au coup. Un seul projectile en vol à la fois ; aucune annonce au sol. */
/* la ronce en colimaçon : deux tiges tressées qui s'enroulent l'une sur l'autre et se rejoignent en pointe, même pinceau que les ronces du jeu (ronce, 26-fx.js) :
   aplat d'écorce, côté éclairé, filet de sève, épines vertes à pointe claire ; brins de l'arrière plus sombres ; elle pend de la voûte (CTN.pend) */
function coilHead(g,t){const P=CTN.pend(g,t,0);return P[P.length-1]}
function Pz(pts,col){X.fillStyle=col;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fill()}
/* au contre (CF3.vr : secondes depuis son départ), le feu la prend de la pointe à la racine, puis elle rompt et tombe en morceaux (29-contres-voute.js) */
function drawCoil(g,t){if(g<=0)return;const Q=CF3.pend,v=CF3.vr,ar=v>=0,C=P1.rage1.coil,feu=s=>ar?Q.feu(s):0,k=Math.min(1,g*2.2);X.save();X.save();X.globalAlpha*=1-RGp(v,...Q.voute);{const f=()=>CTN.voute(t,k,feu(0));ar?Q.noir([[CTN.PEND.x-96,CTN.PEND.y-30],[CTN.PEND.x+88,CTN.PEND.y+40]],26,f):f()}X.restore();
  const S=[0,1].map(j=>CTN.pend(g,t,j)),n=S[0].length-1,wd=i=>C.w*(1-.75*i/n)+1.5;
  const runs=front=>S.forEach(P=>{let cur=[];const out=()=>{if(cur.length>1){const K=cur,m=K[K.length>>1],s=m[4]/n,go=()=>{const P=K.map(q=>[q[0],q[1]]),a=wd(K[0][4]),b=wd(K[K.length-1][4]);if(v>1)flammeA(X,m[0],m[1]+4,a*.8,26+12*Math.sin(t*15+m[4]),4*Math.sin(t*7+m[4]),t*13+m[4],.95);{const f=()=>vineS(P,a,b,front,feu(s),front);ar?Q.noir(P,a+16,f):f()}if(v>Q.rompt(s)){CF3.bout(X,P,a*.8,m[4]);CF3.bout(X,P.slice().reverse(),b*.8,m[4]+3)}};ar?Q.bout(X,s,m[0],m[1],go):go()}cur=[]};
    P.forEach((p,i)=>{const q=[p[0],p[1],p[2],p[3],i];if((p[2]>=0)===front)cur.push(q);else{if(cur.length)cur.push(q);out()}});out()});
  runs(false);runs(true);
  if(v>Q.voute[1]){X.restore();return}const burn=feu(1),Hd=S[0][n],tip=[Hd[0]-20*k,Hd[1]+9*k];vineS([[Hd[0]+3,Hd[1]-8],[Hd[0],Hd[1]],tip],7*k,1.5,true,burn,false);   /* la pointe, crochue vers le Veilleur */
  for(const s of[.28,.5,.72]){const P=S[s<.5?0:1],i=Math.round(s*n),p=P[i];if(!p||p[2]<0)continue;const sd=i%2?1:-1,burn=feu(s);
    X.save();X.translate(p[0]+sd*6,p[1]);X.rotate(sd*.7-.3);Pz([[0,0],[sd*10,-5],[sd*18,0],[sd*10,4]],burn?lerpC(VE[1],'#ffae2a',burn):RONCE_FX.feuille[1]);Pz([[0,0],[sd*10,-5],[sd*18,0]],burn?'#ffd25e':RONCE_FX.feuille[2]);X.restore()}   /* feuilles */
  X.restore()}
function drawBramR(th,t){const R=P1.rage1,ti=th.ti,d=t-ti,i=th.i||0,al=fadeOf(th,t);if(al<=0)return;
  if(th.seed){const [x,y]=bramPos(th);X.save();X.globalAlpha*=al;groundTell(X,x,y+4,t,ti,30);
    const h=Math.pow(RGp(t,ti-RGT.grow,ti),2)*(1-.2*RGp(t,ti+.1,ti+.5))*(th.res==='miss'?1-RGp(t,ti+.2,ti+.8):1);
    if(h>0){solImpact(X,x,y+4,d,300+i,1.2,HYF+10);ronce(X,x,y,h,t*2+i,40+i,0)}
    if(d>=0){if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],81+i)}else if(th.res==='miss')missFx(X,PIMP,d,[VE[3],'#c33'],82)}
    X.restore();return}
  const c=cfxOf(th.ser,'r1'),v=c?t-c.t0:-1,
    st=th.st,C=R.coil,lastL=Math.max(...th.ser.th.filter(q=>q.k==='bram'||q.k==='brose').map(q=>q.ti0||q.ti))-R.fly,
    gAt=u=>C.f0*RGe(RGp(u,st+C.t0,st+C.t1))+(1-C.f0)*RGs(RGp(u,st+C.t1,lastL)),g=gAt(t);   /* elle sort, puis grimpe entre les tirs jusqu'au dernier */
  X.save();X.globalAlpha*=al;
  if(!i){CF3.vr=v;drawCoil(g,t);CTN.pluieF(t-st-R.coil.t0);}
  const L=ti-R.fly,H=coilHead(Math.max(gAt(L),.01),L),q=RGp(t,L,ti),mid=[lerp(H[0],PIMP[0],.5)-6,lerp(H[1],PIMP[1],.5)-26];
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
  if(S.mode==='play'&&!S.d.trial&&S.th.some(th=>!th.res&&S.dk==='hard'&&th.g==='rel'&&th.k!=='flam'&&t>th.ti-LB.CONSIGNE_T.avant&&LB.consigne.neuf('release')))LB.consigne('release');
  {const f=S.mode==='play'&&!S.d.trial&&S.th.find(th=>th.k==='flam'&&!th.res&&t>th.ti-th.dt+th.from-.4&&(th.learn||S.dk==='hard'&&LB.consigne.neuf('release')));if(f)LB.consigne(S.held&&t>=f.ti-dgv().act?'renvoi':'flammes')}
  const lw=S.mode==='play'&&S.th.some(th=>th.learn&&!th.res&&th.att&&t-th.att<.1);   /* la leçon attend : ombre du dôme et bouton qui bat */
  LB.leconBouton(lw);if(lw)LB.drawDomeHint(X,HXF,HYF,t,DOMER);
  relFx(X,t,relT())}
/* le dôme rend le coup : une onde d'or le quitte, seulement au-dessus du sol */
function rideD(r,u){X.save();X.beginPath();X.rect(HXF-r-60,HYF-r-60,2*r+120,r+60);X.clip();LB.fx.onde(X,HXF,HYF,r,r,.1+.8*u,16,OND_A,r|0);X.restore()}
/* chargé : éclat au plein, puis le dôme vire à l'ambre et bat, la lanterne flambe, des étincelles montent vers elle */
function charged(t,f,L){const b=.5+.5*Math.sin(t*9);
  if(f<.35){const u=f/.35;X.save();X.globalCompositeOperation='screen';gl(X,L[0],L[1],80*(1-u)+30,'255,214,120',1-u);X.restore();star(X,L[0],L[1],46*(1-u),10,.3,'rgba(255,224,138,.9)',.4);
    const R=DOMER+30*ez(u);X.save();X.globalAlpha=1-u;rideD(R,u);X.restore()}
  X.save();X.globalCompositeOperation='screen';const g=X.createRadialGradient(HXF,HYF,DOMER*.3,HXF,HYF,DOMER);g.addColorStop(0,'rgba(255,200,110,0)');g.addColorStop(1,'rgba(255,200,110,'+(.12+.1*b)+')');
  X.fillStyle=g;X.beginPath();X.arc(HXF,HYF,DOMER,Math.PI,0);X.closePath();X.fill();gl(X,L[0],L[1],46+14*b,'255,214,120',.55+.25*b);X.restore();
  for(const [lw,col] of [[9,'rgba(255,190,80,'+(.2+.15*b)+')'],[2.6,'rgba(255,224,138,'+(.6+.4*b)+')']]){X.save();X.strokeStyle=col;X.lineWidth=lw;X.beginPath();X.arc(HXF,HYF,DOMER,Math.PI,0);X.stroke();X.restore()}
  for(let i=0;i<8;i++){const q=(t*1.3+i/8)%1,a=Math.PI+(i*.41%1)*Math.PI,r0=DOMER*(1-q*.75);diamond(X,lerp(HXF+Math.cos(a)*r0,L[0],q*q),lerp(HYF+Math.sin(a)*r0,L[1],q*q),2.6*(1-q)+.8,i%2?AMB[2]:AMB[3])}}
const relT=()=>{let r=-9;for(const th of S.th)if(th.g==='rel'&&!th.vtx&&th.res==='ok'&&th.okT>r)r=th.okT;return r};   /* la boule du chef part de son vortex (TB, 38-p2-render.js) */
/* ---------- les contres (ambre), un par série ; u = temps depuis le départ du contre, impact à KI ---------- */
function drawCounter(t,L){const c=S.cfx;if(!c)return;const u=t-c.t0;if(u<0||u>c.len)return;const ser=c.ser,K=CTR[c.kind];if(K)K(u,L,ser);CTN.terre(c,u)}
const okOf=(ser,f)=>ser.th.filter(x=>x.res==='ok'&&f(x));
/* fin de la phase p à l'écran : la chute du boss, puis la carte posée dessus */
const enFin=p=>S.ph===p&&(S.mode==='ko'||S.mode==='card'&&!!S.cleared);
/* ---------- le Veilleur ---------- */
function heroPose(t){const p=S.pl;
  if(ENT1.on())return ENT1.hero(t-S.cineT0);if(D2.ENT2.on())return D2.ENT2.hero(t-S.cineT0);if(D3.ENT3.on())return D3.ENT3.hero(t-S.cineT0);
  if(FILM&&FILM.hero){const h=FILM.hero(t);if(h)return h}
  if(S.mode==='dead')return{pose:'chute',o:{k:1}};
  if(S.ph===3&&D3.GES.heros){const h=D3.GES.heros(t);if(h&&!(t-S.hurtT>=0&&t-S.hurtT<.45))return h}
  if(S.ph===3){   /* phase III : le contre lève la lanterne 1,8 s ; ensuite il regarde le boss tomber (planche c3-boss-p3) */
    const h=D3.finHero(t);if(h)return h;   /* mort du cerf : sa pose vient de la scène */
    const cnt=u=>({pose:'counter',o:{k:u<1?ez(u/.5):1-ez(clp((u-1)/.6,0,1)),anim:S.cfx&&S.mode==='play'&&!gros(S.cfx)?tir(u,TIR.p3):undefined}});
    if(S.mode==='trans'||S.mode==='ko'||(S.mode==='card'&&S.cleared)){const u=t-(S.mode==='trans'?S.transT:S.koT);if(S.mode==='trans'&&u>=SP.p3a.riposte.hit)return D3.NAI.hero(u-SP.p3a.riposte.hit);return u>=0&&u<1.8?cnt(u):{pose:'idle',o:{}}}
    if(S.cfx&&t-S.cfx.t0>=0&&t-S.cfx.t0<1.8&&!(t-S.hurtT>=0&&t-S.hurtT<.45))return cnt(t-S.cfx.t0)}
  if(enFin(2)){const u=t-S.koT,h=FIN2.hero(u);if(h)return h;return u<P2.big.hit?{pose:'raise',o:{k:Math.min(1,u/.12)}}:{pose:'counter',o:{k:1}}}   /* chute de la phase II : il lève la lanterne, le coup porte, puis la suite est dans 39-fin-chef.js */
  {const h=enFin(1)&&FIN1.hero(t-S.koT);if(h)return h}
  if(S.mode==='ko'){const E=P1.end,u=t-S.koT,uc=S.cnt?t-S.cnt.t0:9;
    if(uc<1.1&&u<E.channel)return{pose:'counter',o:{k:1}};
    if(u<E.boom)return{pose:'raise',o:{k:ez(clp((u-E.channel+.2)/.3,0,1)),glow:1}};
    if(u<E.boom+.6)return{pose:'counter',o:{k:Math.sin(Math.min(1,(u-E.boom)/.1)*Math.PI/2)*(1-clp((u-E.boom-.3)/.3,0,1)*.6)}};
    return{pose:'raise',o:{k:1-ez((u-E.boom-.6)/.6)}}}
  if(t-S.hurtT>=0&&t-S.hurtT<.45)return{pose:'hurt',o:{k:1-(t-S.hurtT)/.45}};
  {const h=FL.heros(t);if(h)return h}
  const c=S.cfx;if(c){const u=t-c.t0,cp={bell:[1.1,u=>({pose:'raise',o:{k:u<.15?ez(u/.15):1-ez((u-.7)/.4)}})],
      r1:[P1.riposte.durRage,CNTR],r2:[P1.riposte.durRage,CNTR],
      fin:[1.1,u=>u<.3?{pose:'raise',o:{k:ez(u/.12)}}:{pose:'counter',o:{k:Math.sin(Math.min(1,(u-.3)/.1)*Math.PI/2)}}],
      liens:[1.8,CNT2],fouet:[1.8,CNT2],pluie:[1.8,CNT2],   /* contres simples de la phase II (planche c3-contres) : lanterne levée 1,8 s, comme en phase III */
      rage:[2.9,u=>u<P2.big.hit?{pose:'raise',o:{k:ez(u/.12)}}:{pose:'counter',o:{k:1}}],ult:[1.3,u=>({pose:'raise',o:{k:ez(u/.12)}})]}[c.kind]||[1.1,u=>({pose:'counter',o:{k:Math.sin(Math.min(1,u/KI)*Math.PI/2),anim:tir(u,TIR.p12)}})];
    if(u>=0&&u<cp[0])return cp[1](u)}
  const rt=relT();if(t-rt>=0&&t-rt<.5){const u=(t-rt)/.5;return{pose:'counter',o:{k:Math.sin(Math.min(1,u*3)*Math.PI/2)*(1-u*.6)}}}
  if(S.held&&!S.tired&&t-S.pressT>.06)return{pose:'hold',o:{},dome:clp((t-S.pressT)/REL.min,0,1),full:t-ft0()<=FAT()||S.th.some(th=>th.learn&&!th.res)?t-S.pressT-REL.min:-1};   /* charge active REL.charge s (sans limite pendant l'apprentissage) */   /* la charge : le dôme monte dès qu'on maintient, plein à holdMin */
  if(t-S.pressT<.42&&S.pressT>0&&(p.s==='act'||p.s==='recover'||t-S.pressT<.2))return{pose:'block',o:{k:Math.min(1,(t-S.pressT)/.08)},shield:[t-S.pressT,.42]};
  if(S.mode==='ko'&&t-S.koT>2.2)return{pose:'victory',o:{}};
  return{pose:'idle',o:{}}}
const CNT2=u=>({pose:'counter',o:{k:u<1?ez(u/.5):1-ez(clp((u-1)/.6,0,1)),anim:tir(u,TIR.p12)}});
const gros=c=>!!(c.ser&&(c.ser.rage||c.ser.fin)),tir=(u,z)=>u<z[1]+.7?LB.contre.corpsTir(u,z[0],z[1]):undefined;
const CNTR=u=>({pose:'counter',o:{k:u<.3?ez(u/.3):1-ez(clp((u-(P1.riposte.durRage-.6))/.6,0,1))}});   /* contre de rage (planche c3-rages) */
/* repères de réussite et de fatigue, communs aux trois phases (comme l'arc de lumière et l'éclat du dôme du C2) : parade = garde commune (LB.contre ; parfaite : gouttes de sève en plus),
   tenir réussi ou relâcher = anneau sur le dôme, garde qui cède (tenue trop longue) = le contour du dôme se brise */
/* signature du parfait au C3 : gouttes de sève (aplats) lancées du point d'impact, mottes sombres et sillon de racine sur le sol dessous ; rien sur le Veilleur ni la lanterne */
const MOTTE=['#0d0907','#1a120c','#2c2016','#43321f','#5e4a2e','#87704a'];
function seveParfait(c,x,y,sol,t,seed){const Z=GUARD_FX.sap;if(t<0||t>Z.dur)return;const r=rndS(seed),cols=['#d9ee7e','#9bc23a','#f4ffc0'];
  for(let i=0;i<Z.n;i++){const a=-Math.PI*.5+(r()-.5)*1.7,s=Z.v*(.4+r()*.6),L=.45+r()*.4;if(t>L)continue;c.globalAlpha=1-t/L;c.fillStyle=cols[i%3];LB.fx.perle(c,x+Math.cos(a)*s*t,Math.min(sol,y+Math.sin(a)*s*t+Z.g*t*t),Math.cos(a)*s,Math.sin(a)*s+2*Z.g*t,2+r()*1.6)}
  for(let i=0;i<Z.clods;i++){const a=-Math.PI*.5+(r()-.5)*2,s=150*(.4+r()*.6),L=.45+r()*.3,z=3+r()*4;if(t>L)continue;c.globalAlpha=1-t/L;LB.matiere.eclat(c,MOTTE,i,x+(i/Math.max(1,Z.clods-1)-.5)*70+Math.cos(a)*s*t,Math.min(sol-1,sol+Math.sin(a)*s*t+520*t*t),t*6+i,z*.05*Math.min(1,t*14))}
  /* le sillon : la terre se fend sous l'arrêt (LB.fx.fente), un creux qui s'ouvre puis se referme, jamais un trait */if(t<.6){const k=ez(Math.min(1,t/.16)),o=1-ez(Math.max(0,(t-.2)/.4)),q=seed%30;c.globalAlpha=Math.min(1,o*1.6);LB.fx.fente(c,LB.fx.casse([[x-46*k,sol+1],[x-8,sol+3],[x+48*k,sol]],7,2.4,q),(i,u)=>.2+2.6*o*Math.pow(Math.sin(Math.PI*Math.min(1,.04+.92*u)),.8),['#120d0a','#3a2a1c','rgba(150,122,82,.55)'],q,.7)}
  c.globalAlpha=1}
function heroFeedback(t){LB.parfait.draw(X);const F=S.crush&&t>=S.crush.t0&&t-S.crush.t0<.9?null:S.fb;   /* pendant la casse, le dôme est seul à l'écran (pas d'anneau de réussite en plus) */
  /* dôme brisé (tenir raté ou fatigue) : effet commun LB.domeCrush, shared/js/20-watcher.js */
  const Cr=S.crush;if(Cr)LB.domeCrush(X,HXF,HYF,DOMER,(t-Cr.t0)/LB.DOME_CRUSH,{seed:(Cr.t0*10|0)+5,bleu:Cr.bleu});
  if(F&&F.dome===1&&!S.held){const q=1-(t-F.t0)/TENIR.reste;if(q>0&&q<=1)LB.drawDome(X,HXF,HYF,{a:q,t})}   /* tenu jusqu'au bout : le dôme s'efface avec ce qui passe encore dessus */
  if(F){const u=(t-F.t0)/GUARD_FX.dur;if(u>=0&&u<1){X.save();X.globalCompositeOperation='lighter';X.lineCap='round';const a=F.perfect?GUARD_FX.perfect:1;
    if(F.dome){const r=DOMER+GUARD_FX.dome*u;X.save();X.globalAlpha*=(1-u)*a;rideD(r,u);X.restore()}
    X.restore()}
    if(F.perfect&&!F.dome){X.save();seveParfait(X,HXF+16+GUARD_FX.r*1.25,HYF-80,HYF+4,t-F.t0,(F.t0*10|0)+3);X.restore()}}
  }
function drawHero(t){if(LB.prep.actif())return[HXF+60,HYF-200];   /* préparation : sa cape garde son élan */
  const p=heroPose(t);X.save();X.translate(HXF+(p.dx||0),HYF);X.scale(HS,HS);let r=null;
  const o=S.mode==='play'&&S.pl&&(S.pl.deny>0||S.pl.s==='recover')?Object.assign({},p.o,{lanternCol:LB.watcherLanternCol(S.pl)}):p.o;   /* appui refusé : même retour qu'aux chapitres I et II */
  try{r=LB.drawWatcher(X,0,0,p.pose,t,o)}catch(e){r=null}
  if(p.shield)LB.drawBlock(X,0,0,p.shield[0],p.shield[1]);X.restore();
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(X,HXF,HYF,S.pl);   /* barre de récupération sous les pieds, repère d'aide commun (comme au C2) */
  /* tenir : le dôme se charge ; la charge éteinte (relâcher ne repousse plus), il tremble en ambre et s'estompe, pour qu'on voie qu'il faut relâcher */
  const brk=S.crush&&t>=S.crush.t0&&t-S.crush.t0<.9;   /* dôme qui casse : c'est lui qui se brise (LB.domeCrush), il n'est plus dessiné en entier */
  if(p.dome&&!brk){const lim=FAT(),exp=S.held&&t-ft0()>lim&&!S.th.some(th=>th.learn&&!th.res);
    LB.drawDome(X,HXF,HYF,{a:exp?.5:p.dome,warn:exp||S.held&&S.amb,t});if(p.full>=0&&!exp)charged(t,p.full,r?[HXF+(p.dx||0)+r.lx*HS,HYF+r.ly*HS]:[HXF+60,HYF-200])}
  heroFeedback(t);
  return r&&r.lx!=null?[HXF+(p.dx||0)+r.lx*HS,HYF+r.ly*HS]:[HXF+60,HYF-200]}
/* le fond vu par le film (le lointain qui vient vers nous), ou tel quel */
const fondFilm=(D,t)=>FILM&&FILM.fond?FILM.fond(X,D,t):D();
/* ---------- caméra et voiles des cinématiques ---------- */
function camOf(t){ZG=1;
  if(S.ph===3)return D3.cam(t);
  if(ENT1.on())return ENT1.cam(t-S.cineT0);if(D2.ENT2.on()){const v=D2.ENT2.cam(t-S.cineT0);ZG=v[0];return v}
  if(enFin(1))return FIN1.cam(t-S.koT);
  if(enFin(2))return FIN2.cam(t-S.koT);
  return null}
function drawOver(t){
  if(S.ph===3){D3.over(X,t);return}if(D2.ENT2.on())D2.ENT2.bandes(t-S.cineT0);
  if(ENT1.on())ENT1.bandes(t-S.cineT0);
  if(S.mode==='ko'&&S.ph!==2){const E=P1.end,u=t-S.koT;if(u>=E.boom&&u<E.boom+.4){X.fillStyle='rgba(255,246,214,'+.3*(1-(u-E.boom)/.4)*LB.access.voile()+')';X.fillRect(0,0,W,H)}
  }
  if(enFin(1))bandesFin(t-S.koT,P1.end.bandes);
  if(enFin(2))bandesFin(t-S.koT,P2.fin.bandes)}
/* bandes fines des fins de phase */
const bandesFin=(u,a)=>{const k=ez(clp((u-a)/.8,0,1));if(k<=0)return;X.fillStyle='#000';X.fillRect(0,0,W,24*k);X.fillRect(0,H-24*k,W,24*k)};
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
function drawScene(ctx2,now){CF3.maj(now);FILM=film3(now);ZG=ZE=1;
  X=ctx2;TN=now;const k=ctx2.canvas.width/W;
  X.setTransform(k,0,0,k,0,0);X.fillStyle='#000';X.fillRect(0,0,W,H);
  const cm=FILM&&FILM.pose?(FILM.pose(X),null):camOf(now);if(cm){const z=cm[0],cx=clp(cm[1],W/2/z,W-W/2/z),cy=clp(cm[2],H/2/z,H-H/2/z);X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy)}
  const sq=Math.max(S.shake,GC3.secousse(now),CF3.secousse()),sh=sq>0&&LB.access.get('shake')?Math.sin(now*90)*sq*.3:0,gc=GC3.cadre(now)||CF3.cadre();
  X.save();X.translate(sh,0);DY3.cam(X,now);if(gc){X.translate(480,270);X.scale(gc[0],gc[0]);X.translate(-gc[1],-gc[2])}if(FILM&&FILM.tout);else if(S.ph===1){fondFilm(()=>decor(X,W,H,now,{}),now);CTN.voile();if(ENT1.on())DV.snapG(X);else DV.libereG()}else DV.libereG();   /* phases II et III : leur dessin pose le décor lui-même (un seul passage) */
  let ov={rg:0};
  if(FILM&&FILM.tout)FILM.tout(X,now);
  else if(S.ph===2){D2.draw(now);ov.rg=S.rgE}
  else if(S.ph===3){D3.draw(X,now)}
  else{bandIds(now);ov=enFin(1)?FIN1.ov(now):bossOv(now);
  drawBack(now);const Ld=FILM&&FILM.heroDerriere&&FILM.heroDerriere()?drawHero(now):null;   /* gros plan : son bras passe devant le Veilleur */
  if(enFin(1))ONDEF.arriere(now);
  {const u=GC3.u(now),F=CF3.f(),fn=()=>drawBoss(now,ov,actors(now));if(F){CF3.fond(X);CF3.ens(F,fn)}else if(u>=0){GC3.egares.derriere(X,u,now);GC3.egares.corps(fn,u)}else fn()}
  rageMid(now);FL.peint(now,1);const L=Ld||drawHero(now);if(ENT1.on())DV.rendG(X);if(enFin(1))FIN1.lueur(now-S.koT,L);rageFront(now);FL.peint(now,0);
  drawThreats(now,ov);drawEnd(now,L);drawCounter(now,L)}
  X.save();X.globalCompositeOperation='screen';for(const s of SPORES){const y=(s.y-now*s.v)%480,yy=y<0?y+480:y;X.fillStyle='rgba(205,230,140,'+(.25+.25*Math.sin(now*2+s.p))+')';X.beginPath();X.arc(s.x+Math.sin(now*.7+s.p)*14,yy+40,1.6,0,TAU);X.fill()}X.restore();
  if(ov.rg>0){const R1=S.ph===1&&S.mode!=='intro'?rageOf(now):null,nv=S.ph===2?1-D2.veilK(now):R1?1-Math.min(1,R1.vk):1;if(nv>0){X.fillStyle='rgba(120,210,90,'+(.07*ov.rg*nv)+')';X.fillRect(0,0,W,H)}}   /* phases I et II : la nuit de la rage éteint la lueur verte (planche c3-rages) */
  if(FILM&&FILM.apres)FILM.apres(X,now);if(!(FILM&&FILM.tout)){drawCue(now);DY3.braises(X)}X.restore();
  X.setTransform(k,0,0,k,0,0);
  const vg=X.createRadialGradient(480,300,200,480,300,620);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');if(FILM&&FILM.vg)X.globalAlpha=FILM.vg();X.fillStyle=vg;X.fillRect(0,0,W,H);
  X.globalAlpha=1;LB.fx.touche(X,now-S.hurtT);if(!FILM||FILM.over)drawOver(now);if(FILM&&FILM.fin)FILM.fin(X)
  /* le nom du boss à la fin de chaque entrée (planche entrées, 22 déc.) */
  if(S.mode==='intro'&&!(FILM&&FILM.sansNom)){const reste=PHs().intro.dur-(now-S.cineT0);LB.scene.nom(X,NOM_IN-reste,PHN().eye(),PHN().boss(),CHAPTER.color,reste)}}
