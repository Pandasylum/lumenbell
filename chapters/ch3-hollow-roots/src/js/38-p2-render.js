/* ---------- Phase II · La Ramure : dessin de l'agglomérat (le chef hissé sur la masse des égarés), ses sorts, ses contres, l'entrée et la chute.
   Planches validées par Kevin : c3-boss-p2-agglomerat (skin, fusion, ultime) et c3-boss-p2 v2 (sorts, poses, contres). Le chef (34-p2-boss.js), les égarés (24-p1-boss.js),
   le pinceau des contres (26-fx.js) et le Veilleur (28-p1-render.js) sont ceux du jeu ; ses contres de rage et d'ultime : 29-contres-finaux.js.
   Dessin seul : l'état vient de S (20-p1-logic.js, branche S.ph===2). ---------- */
const D2=(()=>{
const {HANDPOS,mound,front,binds,bindPts,tellRoots,spike,ronceJet,ballDraw,orb,chain,flame2,spike2,whip2,ecl,armQ,acornQ}=RAM;   /* le dessin : 36-chef-masse.js et 37-chef-sorts.js */
const GY=474,CXc=712,VX=HXF,VY=HYF,RI=P2.riposte.hit,BIG=P2.big;
const E3=ez,EIO=u=>{u=clp(u,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2},win=pg;
const bmp=(d,up,down)=>d<-up?0:d<0?E3((d+up)/up):1-E3(d/down);
const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* ---------- poses du chef (planche v2) ---------- */

const loc=(g,P)=>{const a=P.lean,x=g[0]-P.hip[0],y=g[1]-P.hip[1];return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
const mk=P=>{for(const k of Object.keys(P))if(k.endsWith('G')){P[k.slice(0,-1)]=loc(P[k],P);delete P[k]}return P};
const IDLE={hip:[0,-150],lean:.14,kN:[-40,-76],fN:[-52,0],kF:[26,-80],fF:[36,0],eN:[-70,-44],hN:[-100,-14],eF:[52,-54],hF:[46,6],hd:0,jaw:.3,eyes:1,rg:0,kneel:0,cape:0,sa:-1.72,pl:1,gd:0};   /* gd : main basse sur le bâton (il le lève par le pied) */
const PO={
  raise:mk({hip:[0,-152],lean:.04,kN:[-44,-76],fN:[-52,0],eN:[-108,-112],hN:[-92,-176],eF:[60,-70],hF:[44,-12],hd:-.02,jaw:.5,sa:-.92,pl:0,gd:1}),
  lash:mk({hip:[-8,-138],lean:.34,kN:[-56,-70],fN:[-62,0],eN:[-100,-80],hN:[-150,-40],eF:[70,-40],hF:[84,10],hd:.1,jaw:.85,cape:1,sa:-2.55,pl:0}),
  roar:mk({hip:[0,-158],lean:-.08,kN:[-42,-78],fN:[-56,0],fF:[40,0],eN:[-70,-150],hN:[-96,-220],eF:[84,-150],hF:[120,-208],hd:-.4,jaw:1,cape:1,sa:-1.75,pl:0}),
  lift:mk({hip:[0,-154],lean:.06,eN:[-64,-90],hN:[-86,-110],hd:-.05,jaw:.5,sa:-1.6,pl:0,gd:1}),
  plant:mk({hip:[-8,-128],lean:.42,kN:[-58,-64],fN:[-62,0],kF:[30,-72],fF:[40,0],eNG:[-104,-130],hNG:[-130,-120],eF:[60,-30],hF:[70,30],hd:.2,jaw:.95,cape:1,sa:-1.75,pl:1}),
  twirl:mk({hip:[0,-156],lean:0,eN:[-104,-104],hN:[-92,-160],hd:-.2,jaw:.7,sa:-2.05,pl:0,gd:1}),
  fling:mk({hip:[-14,-140],lean:.32,kN:[-60,-70],fN:[-64,0],eN:[-104,-110],hN:[-160,-110],hd:.05,jaw:.9,cape:1,sa:-2.3,pl:0}),
  kneel:mk({hip:[16,-80],lean:.46,kN:[-42,-10],fN:[24,-2],kF:[42,-12],fF:[100,-2],kneel:1,eNG:[-66,-80],hNG:[-90,-8],eFG:[40,-70],hFG:[30,-10],hd:.6,jaw:.12,eyes:.15,pl:0,sa:-1.9}),
  stagger:mk({hip:[10,-156],lean:-.16,kN:[-36,-80],fN:[-48,0],kF:[30,-82],fF:[44,0],eN:[-60,-100],hN:[-90,-130],eF:[80,-120],hF:[100,-170],hd:-.5,jaw:1,cape:1,sa:-1.3,pl:0})};
for(const k in PO)PO[k]=Object.assign({},IDLE,PO[k]);
const lp=(a,b,u)=>{const r={};for(const k in a){const x=a[k],y=b[k]==null?x:b[k];r[k]=Array.isArray(x)?[x[0]+(y[0]-x[0])*u,x[1]+(y[1]-x[1])*u]:typeof x==='number'?x+(y-x)*u:x}return r};

const hurtK=(u,at)=>bmp(u-at,.04,.8);

const BR=36,DOME=LB.DOME_FX.r+BR;
/* C3, phase II : la boule du chef. Relancée, elle ne roule plus droit sur le Veilleur : elle tourne autour de lui au bout de sa chaîne, avec les ronces et les feuilles qu'elle arrache ; tenue, elle finit son tour et se fige devant le dôme,
   grossie de tout ce qui tournait ; pleine, elle tremble : on relâche, elle repart dans la tête du chef. Planche docs/planches/audit-c3-tenirs.html. */
const TB=(()=>{const A={},W3=(u,a,b)=>clp((u-a)/((b-a)||1),0,1),sm=k=>k*k*(3-2*k),C=()=>D3.CER,T0=()=>P2.boule.contact[0]-P2.boule.fly,ARR=.34,FE=.66,E={R:DOME+4,h:46};
A.o=top=>{const b=P2.boule.contact[0],f0=T0()+ARR;return{key:'boule2',mat:'bark',N:70,seed:77,a:f0+.2,b,f0,fe:FE,fin:b-dgv().act-.12,src:i=>[top[0]+((i*.37)%1-.5)*30,top[1]+((i*.61)%1-.5)*30],M:12,W:13,nu:1,ar:'rgba(70,76,48,.4)',av:'rgba(168,172,120,.28)',fil:'rgba(226,226,180,.22)'}};
A.st=(bt,g)=>{if(!bt)return null;const z=x=>x==null?null:x-g.st;return{b:P2.boule.contact[0],hs:z(bt.hs),ch:z(bt.vx),res:bt.tot!=null?'tot':bt.res==='ok'?'ok':bt.res?'none':null,rt:bt.tot!=null?z(totC3(bt)):bt.res==='ok'?z(bt.okT):bt.res?z(bt.mT):null}};
/* la boule de ronces : [x, y, z], angle fait, part rentrée au vortex (k) */
A.balle=(o,st,u,top)=>{const c=C(),R=E.R*(1-.1*W3(u,o.f0+FE,o.b))*(1-.6*c.ferme(st,u)),ang=x=>c.ENT+c.tour(x-o.f0,o.fe),ch=st&&st.ch!=null?st.ch:1e9;
  if(u<o.f0){const q=W3(u,T0(),o.f0),e=c.orb(c.ENT,R,E.h),p=bz2(top,[lerp(top[0],e[0],.5),Math.max(top[1],e[1])+10],e,q*(.5+.5*q));return{p:[p[0],p[1],0],a:c.ENT,k:0}}
  if(u<=ch){const p=c.orb(ang(u),R,E.h),f=c.ferme(st,u);return{p:[lerp(p[0],VX+18,f),lerp(p[1],VY-78,f),lerp(p[2],.2,f)],a:ang(u),k:0}}
  const a0=ang(ch),d1=(Math.PI*18-a0)%(Math.PI*2),d=d1+Math.PI*2*Math.max(0,Math.round(((o.b-dgv().act-ch)*5.2-d1)/(Math.PI*2))),T_=Math.max(.22,o.b-dgv().act-ch-.1),tc=ch+.03+T_,B=c.vb(o,u);if(u<tc){const v=(u-ch)/(tc-ch);return{p:c.orb(a0+d*v,R,E.h),a:a0+d*v,k:0,fin:a0+d}}
  const k=sm(W3(u,tc,tc+.14)),e=c.orb(0,R,E.h);return{p:[lerp(e[0],B.C[0],k),lerp(e[1],B.C[1],k),.01],a:a0+d,k,fin:a0+d}};
/* la chaîne ne coupe jamais le dôme : elle file droit jusqu'au bord, puis l'épouse */
A.survol=(P,Z,al)=>{const c=[VX,VY],r=LB.DOME_FX.r+9,d=Math.hypot(P[0]-c[0],P[1]-c[1]),aP=Math.atan2(P[1]-c[1],P[0]-c[0]),aT=aP-Math.acos(Math.min(1,r/d)),aZ=Math.atan2(Z[1]-c[1],Z[0]-c[0]),z=aZ>0?aZ-Math.PI*2:aZ;if(z>=aT)return null;const Q=[];for(let i=0;i<=7;i++)Q.push([lerp(P[0],c[0]+Math.cos(aT)*r,i/7),lerp(P[1],c[1]+Math.sin(aT)*r,i/7)]);
  const zr=Math.hypot(Z[0]-c[0],Z[1]-c[1]);for(let i=1;i<=8;i++){const a=lerp(aT,z,i/8),q=lerp(r,Math.max(r,zr-BR*.7),Math.pow(i/8,2));Q.push([c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q])}return Q};
/* elle est relancée : c'est ici qu'elle se dessine */
A.la=g=>!!g&&g.sp==='boule'&&g.u>=T0();
A.dessine=(g,t,top,dos)=>{const u=g.u,bt=g.list.find(x=>x.k==='ball');if(!bt)return;const c=C(),o=A.o(top),st=A.st(bt,g),rate=st&&st.res&&st.res!=='ok',f=rate?u-st.rt:-1,uu=rate?st.rt:u;if(st&&st.res==='ok'){if(S.renvoi&&S.renvoi.th===bt&&t>=S.renvoi.t0)return;st.res=st.rt=null}   /* relâchée à temps : elle garde tout ce qu'elle a pris jusqu'au contre, qui la renvoie */
  let B=A.balle(o,st,uu,top),p=B.p;
  /* la chaîne : du bâton au bord droit, puis derrière et devant lui, jusqu'à la boule ; tenue, sa boucle rentre avec elle */
  const deb=B.fin?B.fin*Math.pow(W3(B.a,0,B.fin),3):Math.max(0,B.a-Math.PI*2),al=rate?1-W3(f,0,.25):1;
  if(al>0){const e=c.orb(deb,E.R-14,E.h+4),L=[];for(let j=0;j<=10;j++)L.push(bz2(top,[(top[0]+e[0])/2,Math.max(top[1],e[1])+10],B.a>deb+.05?e:p,j/10));
    X.save();X.globalAlpha*=al;if(dos&&!(B.k>0))chain(X,L,.5,u*6);if(!dos&&B.k>0)chain(X,L,.5,u*6);
    const n=Math.ceil((B.a-deb)/.16);if(n>2){let run=[];const pose=()=>{if(run.length>2)chain(X,run,dos?0:.5,u*6);run=[]};for(let j=0;j<=n;j++){const a=lerp(deb,B.a,j/n),q=c.orb(a,E.R-14*(1-j/n),E.h+4*(1-j/n));if((q[2]<0)===!!dos)run.push(q);else{if(run.length)run.push(q);pose()}}pose()}X.restore()}
  c.pour(st,()=>{const L=D3.LEC;L.dos=dos?1:0;c.anneau(X,u,o);L.dos=0});
  if((p[2]<0)!==!!dos)return;let r=BR*(B.k>0?.86+.14*c.vk(o,st,u):.86)*c.prof(p[2]*.6),rot=-u*9;
  if(rate){/* boule qui cède : elle retombe sur lui ; personne sous le dôme : elle y est déjà */const D=st.res==='tot'?TENIR.boule:0,q=D?sm(clp(f/D,0,1)):1;p=[lerp(p[0],VX+18,q),lerp(p[1],VY-78,q)];if(f>=D){const w=f-D;impactV(X,[VX+12,VY-74],w,[VE[3],'#c33',BK[2]],85);if(w>.5)return;p=[VX+18+110*w,VY-78-150*w+560*w*w];r*=1-W3(w,.3,.5)}}
  if(B.k>=1)rot=-6;
  ballDraw(p[0],p[1]+r,r,rot,t);if(B.k>0&&!rate){const v=c.vb(o,u);c.bord(X,p,r*.92,B.k,v.full?1:0,u)}};
return A})();
/* le même passage sans dôme : du bord droit au Veilleur le temps que le coup compte (TENIR.passe), puis à travers lui jusqu'au bord gauche */
function droit(u){const [pa,pb]=P2.boule.pass[0],v=u-pa,q=v<TENIR.passe?v/TENIR.passe:1+(v-TENIR.passe)/(pb-pa-TENIR.passe),x=q<1?lerp(VX+DOME,VX+26,q):lerp(VX+26,VX-DOME,q-1);return[x,VY-34*Math.sin(Math.PI*q/2)]}
function ballAt(u,top){
  /* la chaîne passe par-dessus le Veilleur (passage), puis le chef rappelle la boule vers le haut */
  const R=[VX+DOME,VY],Lf=[VX-DOME,VY],T=[top[0],top[1]],[pa,pb]=P2.boule.pass[0],C=P2.boule.contact[0],F=P2.boule.fly,tm=pa-.6;
  if(u<tm)return{p:T,r:BR*E3(u/(tm-.1)),tether:0,air:1};
  if(u<pa){const q=(u-tm)/(pa-tm);return{p:L2(T,R,q*q),r:BR,tether:.3}}
  if(u<pb){const a=Math.PI*(u-pa)/(pb-pa);return{p:[VX+Math.cos(a)*DOME,VY-Math.sin(a)*DOME*.95],r:BR,tether:.2,pass:1}}
  const q=E3(Math.min(1,(u-pb)/(C-F-pb)));return{p:[lerp(Lf[0],T[0],q),lerp(Lf[1],T[1],q)-Math.sin(Math.PI*q)*70],r:BR,tether:1,air:q>.85}}   /* relancée, elle tourne autour de lui : TB */
/* ---------- état de l'instant ---------- */


const LI2={},LI2R={};for(const k of['hip','lean','kN','fN','kF','fF','eN','hN','eF','hF','hd','jaw','cape','sa','pl'])LI2R[k]=IDLE[k];
const EARTH=['#2a1f13','#1a120b','#3a2c1a','#46513c'];
/* sort « ronce » (phase II) : un égaré de la masse la jette de la main, une ronce épineuse jaillit en jet dans les airs jusqu'au Veilleur (d : temps avant l'impact ; départ à -0,75, impact à 0) */
/* l'égaré qui la lance : tiré au hasard dans le lot au premier sort de la série, il lève le bras (raise) et la ronce part de sa main (HANDPOS, relevée au dessin) */
const THROWERS=[4,5];   /* deux égarés de la gauche de la masse (rangs de RAM.EGT) : leur bras part vers le Veilleur */
const throwerOf=th=>{if(th.eg==null)th.eg=THROWERS[Math.floor(Math.random()*THROWERS.length)];return th.eg};
const raiseOf=(i,t)=>{if(S.ph!==2||S.mode!=='play')return 0;let r=0;for(const th of S.th){if(th.k!=='racine'&&th.k!=='trap'||(th.k==='racine'&&th.ser&&th.ser.fin)||th.res==='skip'||throwerOf(th)!==i)continue;const d=t-th.ti;if(d>-1.2&&d<.4)r=Math.max(r,E3(clp((d+1.2)/.42,0,1))*(1+.05*Math.sin(d*40)*clp((d+1.2)/.4,0,1))*(1-E3(clp((d+.7)/.3,0,1))*.9))   /* annonce : le bras monte en tremblant de -1,2 à -0,8, se détend au jet (-0,7) */}return r};
const HAND_EG=th=>HANDPOS[throwerOf(th)]||[600,380];
/* ---------- le sort en cours : le dernier démarré, tant que ses menaces sont à l'écran (th.st = départ du sort, posé par plan()) ---------- */
function groupAt(t){let best=null;
  for(const th of S.th){if(th.st==null||th.st>t)continue;if(!best||th.st>=best.st)best={st:th.st,sp:th.sp}}
  if(!best)return null;
  best.list=S.th.filter(x=>x.st===best.st&&x.sp===best.sp);
  const last=Math.max(...best.list.map(x=>x.ti));if(t>last+(best.sp==='boule'?.9:.8))return null;
  best.u=t-best.st;best.hits=best.list.map(x=>x.ti-best.st).sort((a,b)=>a-b);return best}
const TELL=new Set(['fouet','racine','trap']);
function tellNow(t){let k=0;for(const th of S.th){if(th.res||!TELL.has(th.k))continue;const c=t-(th.ti-1),v=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(v>k)k=v}return k}
/* la pose du chef en combat : selon le sort en cours (temps de la planche, calés sur les menaces réelles), le rugissement et le contre encaissé */
function playPose(t){CTN.g=0;const g=groupAt(t),o={P:Object.assign({},IDLE),fx:{},lash:null,hurt:0,shake:0,g};let P=o.P;P.jaw=.2+.5*beat(t);
  if(g){const u=g.u,H=g.hits,a=H[H.length-1];
    if(g.sp==='marcheur'||g.sp==='vfinal'){P=lp(lp(P,PO.lift,EIO(win(u,.05,.45))*(1-win(u,.5,.62))),PO.plant,bmp(u-.6,.12,.5)*.6);if(g.sp==='marcheur')P=CTN.marcheur(P,u,H,{lp,PO});if(u>.6&&u<1.2)o.fx.thud=u-.6;o.shake=bmp(u-.6,.02,.3)*3}
    else if(g.sp==='fouet'&&g.list[0].ser&&g.list[0].ser.fin){const L=P2.ultWhip.lash;let k=0;g.list.forEach(x=>k=Math.max(k,bump(t,x.ti-L[0],x.ti-L[1],x.ti+L[2])));P=lp(P,PO.lash,k)}   /* Double Ramure : il lance le bras, la ronce part de la masse (plus bas) */
    else if(g.sp==='fouet'){const r=EIO(win(u,0,.6))*(1-EIO(win(u,a+.2,a+.65)));let k=0;H.forEach(s=>k=Math.max(k,bmp(u-s,.22,.3)));P=lp(lp(P,PO.raise,r),PO.lash,k);o.lash={k,r,d:H.map(s=>u-s),ser:g.list[0].ser,der:!g.list[0].ser.th.some(x=>x.ti>g.list[H.length-1].ti)}}
    else if(g.sp==='racine'){let pk=0;H.forEach(h=>pk=Math.max(pk,bmp(u-(h-.45),.25,.35)));P=lp(lp(P,PO.lift,EIO(win(u,.1,.5))*(1-win(u,a-.25,a+.05))),PO.plant,pk);o.shake=H.reduce((m,h)=>Math.max(m,bmp(u-(h-.45),.02,.25)*3),0)}
    else if(g.sp==='boule'){const [pa,pb]=P2.boule.pass[0],c=P2.boule.contact[0],F=P2.boule.fly;P=lp(P,PO.twirl,EIO(win(u,0,.4))*(1-win(u,pa-.7,pa-.55)));P=lp(P,PO.fling,bmp(u-(pa-.5),.15,.5));P=lp(P,PO.lift,bmp(u-(pb+.4),.3,.3)*.7);P=lp(P,PO.fling,bmp(u-(c-F+.1),.15,.6))}
    else if(g.sp==='etreinte'){CTN.g=1;const P0=P;P=CTN.arme(P,u,g.list.filter(x=>x.g==='tap').map(x=>x.ti-g.st),{lp,PO});const fd=EIO(win(u,a+.45,a+.8));P=lp(P,P0,fd);CTN.g=1-fd;}   /* raccord : il revient au repos avant que le groupe se coupe */
    else if(g.sp==='glands'){const J=GLD.jerk;let jk=0;g.list.forEach(x=>jk=Math.max(jk,bump(u,x.ti-g.st-J[0],x.ti-g.st-J[1],x.ti-g.st-J[2])));CTN.g=1;P=CTN.jette(P,u,g.list.map(x=>x.ti-g.st),J);}}   /* il secoue violemment la tête : un gland se détache de sa ramure */
  if(!o.lash){const F=S.th.filter(x=>x.k==='fouet'&&!x.ser.fin&&x.st<=t),a=F.length?Math.max(...F.map(x=>x.ti)):-9;if(t>=a&&t<a+.65&&F[0].ser===S.ser)o.lash={k:0,r:1-EIO(win(t,a+.2,a+.65)),d:[t-a],ser:S.ser,der:false}}   /* le sort suivant commence : le fouet finit de rentrer */
  if(S.roar){const ru=t-S.roar.t0,dur=S.roar.t1-S.roar.t0,r=EIO(win(ru,0,.45))*(1-EIO(win(ru,dur-.35,dur)));P=lp(P,PO.roar,r);o.shake=Math.max(o.shake,r*(.6+.4*Math.sin(t*40))*2.6)}
  P=BRU.pose(P,t,lp,IDLE);
  const c=S.cnt;if(c){if(c.cn==='rage'||c.cn==='ult'){const bd=t-c.t0;o.hurt=Math.max(...BIG.bind.map(b=>hurtK(bd,b)*.5),c.cn==='ult'?hurtK(bd,BIG.hit):0);   /* rage : le contre frappe la branche, pas lui ; il plie sous la branche (plus bas) */if(bd>0)o.shake=Math.max(o.shake,...BIG.bind.map(b=>bmp(bd-b,.02,.2)*2.5),bmp(bd-BIG.hit,.02,.8)*9)}
    else if(CTR2[c.cn]||c.cn==='boule'||c.cn==='brume')P=CTN.chef(P,c.cn==='brume'?'boule':c.cn,t-c.t0-c.hitAt,{lp,PO,IDLE});   /* contre d'un sort simple : il chancelle sous le coup porté (planche c3-contres) */
    else o.hurt=hurtK(t-c.t0,c.hitAt);
    if(c.cn==='rage'&&c.ser.rage){CTN.g=1;o.hurt=0;P=CTN.foudre2(P,t-c.t0,BIG,P2.branch.whack[c.ser.rage>1?1:0],{lp,PO})}}   /* la branche lui balaie / lui tombe sur la tête */
  o.P=P;return o}
/* ---------- contres (écran ; ambre du Veilleur, pinceau des contres de la phase I) ---------- */
let CR={ch:[CXc,300],top:[CXc-100,200],hand:[CXc-80,330],head:[CXc-40,170]};   /* repères du chef à l'écran, relevés à chaque image */
function ctrDraw(C,L,ch,feet,t){const u=C.u;if(C.kind==='ult'||C.kind==='rage'){CF3.dev(X,L);return}   /* 29-contres-rages.js, 29-contres-ultimes.js */
  if(u<0||u>3.4)return;const v=u-RI;
  if(C.kind==='onde'){const x0=VX+40,x1=feet[0]-30,f=E3(clp(u/RI,0,1)),xf=lerp(x0,x1,f),fade=1-clp((u-RI)/.7,0,1);
    for(let k=0;k<3;k++){const xx=xf-k*26,r=lerp(70,120,f)-k*12;if(xx<x0||fade<=0)continue;X.save();X.globalAlpha=fade*(1-k*.2);LB.matiere.cri(X,xx+r*.35,VY+4-r*.55,0,r*.95,r*.3,r*.13,u+k,'or',k);X.restore()}
    if(v>=0){for(let i=0;i<3;i++){const q=(v-i*.12)/.7,r=24+110*E3(clp(q,0,1));LB.fx.onde(X,ch[0],ch[1],r,r,q,11-i*2,OND_A,i*1.9)}petalsFall(X,ch[0],ch[1]-40,v,77,['#ffe08a','#fffbea','#ffae2a'])}}
  if(C.kind==='boule'){const W0=.1,T0=C.top,A=[D3.CER.ball()[0],D3.CER.ball()[1]+BR*.7],Hh=[ch[0],ch[1]-14];   /* la boule repoussée revient violemment : arrachée de la garde, elle fend l'air au bout de sa chaîne et s'écrase sur la tête du chef, puis rebondit dans le tas */
    let p,r=BR,al=1;
    if(u<W0){p=[A[0]+Math.sin(u*90)*3,A[1]]}
    else if(u<RI){const q=clp((u-W0)/(RI-W0),0,1),e=q*q*q;p=[lerp(A[0],Hh[0],e),lerp(A[1],Hh[1],e)-Math.sin(Math.PI*e)*60];r=BR*(1+.2*e);
      for(let g=1;g<=4;g++){const e2=Math.max(0,(q-g*.07))**3,pg=[lerp(A[0],Hh[0],e2),lerp(A[1],Hh[1],e2)-Math.sin(Math.PI*e2)*60];amberLine(X,[pg,[lerp(pg[0],p[0],.5),lerp(pg[1],p[1],.5)]],5-g,.7*(1-g/5))}}
    else{const w=clp(v/.45,0,1),e=E3(w);p=[lerp(Hh[0],T0[0]-30,e),lerp(Hh[1],T0[1]+40,e)-Math.sin(Math.PI*w)*40];r=BR*(1.2-.5*w);al=1-clp((v-.3)/.35,0,1)}
    X.save();X.globalAlpha=al;const Q=[];for(let j=0;j<=14;j++)Q.push(bz2(T0,[(T0[0]+p[0])/2,Math.max(T0[1],p[1])+(v>=0?30:4)],[p[0],p[1]-r*.6],j/14));chain(X,Q,.7,-u*30);
    ballDraw(p[0],p[1]+r*.3,r,-p[0]/BR*2,t);X.restore();
    if(v>=0){hitStar(X,Hh,v,115);eclats(X,Hh[0],Hh[1],v,26,['#5a3d1c','#2b1e12',AMB[2]],340,53,feet[1]+4);for(let i=0;i<2;i++){const q=(v-i*.1)/.5,r=20+120*E3(clp(q,0,1));LB.fx.onde(X,Hh[0],Hh[1],r,r,q,13-i*4,OND_A,i*2.2)}}}
}
/* ===================== contres des sorts simples (planche c3-contres v3 validée par Kevin, 13 déc. 2026) =====================
   Chaque contre reprend la matière du sort que le Veilleur vient de repousser,
   la teinte d'ambre à la lanterne et la rend au chef, qui chancelle sous le coup porté commun (LB.impact, shared/js/27-impact.js). La Boule garde son contre.
   u : temps de la planche (P2.ctr), u = t - départ du contre + off ; la lanterne se lève à u = off. mid : avant le Veilleur ; over : après lui. */
const CT2=P2.ctr,CA2=CT2.off;
/* départ : un trait d'ambre file de la lanterne à la matière du sort (court, net, aucun anneau) */
function spark2(c,L,p,u){if(u<0||u>.32)return;const q=E3(u/.2),f=1-clp((u-.18)/.14,0,1),e=L2(L,p,q),s=L2(L,p,Math.max(0,q-.35));LB.matiere.file(c,v=>L2(s,e,v),0,1,u*3,'or',5*f)}
/* la bougie du dernier Marcheur repoussé (couché devant le Veilleur, 28-p1-render.js) : sa flamme part au contre */
const candleOf=th=>{if(!th)return[VX+176,VY-17];const w=walkerOf(th,resT(th));return[w.x+46-14*w.s,w.y-17]};
/* les racines plantées devant le bouclier (position des racines du sort, 38-p2-render : x = VX + 46 + j × 22) */
const rootXs=ser=>{const J=ser.th.filter(x=>x.k==='racine').map(x=>x.j||0);return(J.length?[...new Set(J)]:[0,1,2]).map(j=>VX+46+j*22)};
const CTR2={
  /* ---------- Marcheur : « Les liens » (la flamme de sa bougie court au sol, remonte les trois ronces de la masse, qui cassent ; elles repoussent ensuite) ---------- */
  liens:{Q:CT2.liens,hits:()=>{const Z=CT2.liens;return[[Z.cut[0],[715,446],.4],[Z.cut[1],[715,390],.4],[Z.cut[2],[690,220],1]]},
    B:u=>i=>{const Z=CT2.liens,a=Z.amb[0]+i*.15;if(u>Z.grow[0])return{grow:pg(u,Z.grow[0]+i*.12,Z.grow[1])};return{amb:pg(u,a,a+.3)*1.6,cut:pg(u,Z.cut[i],Z.cut[i]+.35)}},
    ms:u=>CT2.liens.cut.reduce((a,h)=>a+bmp(u-h,.02,.35)*3,0),
    over:(c,u,L,cf)=>{const Z=CT2.liens,C0=candleOf(cf.src),B0=bindPts(0)[0],run=pg(u,Z.run[0],Z.run[1]);spark2(c,L,C0,u-CA2);
      const gr=pg(u,CA2+.15,Z.fl);if(u<Z.fl&&gr>0)flame2(c,C0[0],C0[1]+4,6+14*gr,0,1);
      else if(u>=Z.fl&&u<Z.run[1]+.1){const hop=q=>[lerp(C0[0],B0[0],q),lerp(C0[1],B0[1],q)-Math.abs(Math.sin(q*Math.PI*4))*18*(1-q*.5)],q=ez(run),p=hop(q);flame2(c,p[0],p[1],16,-Math.PI/2+.5,1);
        for(let k=1;k<6;k++){const p2=hop(ez(Math.max(0,run-k*.03)));c.fillStyle='rgba(255,214,120,'+(.5-k*.08)+')';c.beginPath();c.arc(p2[0],p2[1],3-k*.4,0,TAU);c.fill()}}
      Z.cut.forEach((h,i)=>{const m=bindPts(i)[8];eclats(c,m[0],m[1],u-h,14,[AMB[2],AMB[1],'#241a10','#3a2b19'],280,40+i,GY+6)});
      const hd=Z.cut[2];if(u>hd&&u<hd+.5)eclats(c,CXc-40,250,u-hd,10,['#2b2014','#3a2b19',AMB[2]],220,77,GY)}},
  /* ---------- Fouet : « Le fouet rendu » (l'ambre remonte le fouet jusqu'à la masse, il se relève et claque en travers de son visage) ---------- */
  fouet:{Q:CT2.fouet,hits:()=>[[CT2.fouet.hit,[652,134],1]],
    /* la ronce reste celle du bâton ; prise dans la garde, l'ambre la remonte, elle s'arrache et lui claque au visage */
    rope:u=>{const Z=CT2.fouet,B=CR.top,H0=[VX+92,VY-60],F=[CR.head[0]-6,CR.head[1]-26];let e,m;
      if(u<Z.up[0]){const tr=Math.sin(u*70)*2*pg(u,Z.amb[0],Z.up[0]);e=[H0[0]+tr,H0[1]];m=[(B[0]+H0[0])/2+30,(B[1]+H0[1])/2+80]}
      else if(u<Z.hit){const q=Math.pow(pg(u,Z.up[0],Z.hit),1.7);e=bz2(H0,[210,40],F,q);m=L2([(B[0]+H0[0])/2+30,(B[1]+H0[1])/2+80],[B[0]-190,B[1]-70],Math.min(1,q*1.3))}
      else{const q=ez(pg(u,Z.hit,Z.fall[1]));e=L2(F,[B[0]-46,B[1]+190],q);m=L2([B[0]-150,B[1]+10],[B[0]-60,B[1]+60],q)}
      const Q=[];for(let j=0;j<=22;j++)Q.push(bz2(B,m,e,j/22));const ret=pg(u,Z.fall[1],Z.fall[1]+.5),P=RAM.k2.sub(Q,Math.max(.06,1-ret));return P.length<2?Q.slice(0,2):P},
    mid:(c,u)=>{const Z=CT2.fouet;whip2(c,CTR2.fouet.rope(u),u<Z.amb[0]?0:u<Z.amb[1]?pg(u,Z.amb[0],Z.amb[1])*.999:1+(1-pg(u,Z.fall[0],Z.fall[1])))},
    over:(c,u,L)=>{const Z=CT2.fouet,F=[652,134],d=u-Z.hit;spark2(c,L,[VX+92,VY-34],u-CA2);
      if(d>=0&&d<.45){const k=1-d/.45;star(c,F[0],F[1],60*k+10,4,.3,'rgba(255,214,120,'+k+')',.18);star(c,F[0],F[1],26*k+4,4,.3+Math.PI/4,'rgba(255,251,234,'+k+')',.25)}   /* le claquement sur la joue */
      eclats(c,F[0]+4,F[1]+6,d,18,['#2b2014','#3a2b19',AMB[2],AMB[1]],300,91,GY)}},
  /* ---------- Racine : « La pluie de lumière » (les racines plantées éclatent en échardes d'ambre qui montent en gerbe, restent suspendues, retombent en pluie serrée sur lui) ---------- */
  pluie:{Q:CT2.pluie,hits:()=>{const h=CT2.pluie.hit;return[[h,[660,170],1],[h+.35,[720,300],.45]]},
    drops:cf=>{if(cf.drops)return cf.drops;const Z=CT2.pluie,X0=rootXs(cf.ser),r=rndS(1717),D=[];
      for(let i=0;i<Z.n;i++)D.push({x0:X0[i%X0.length]+4+(r()-.5)*10,y0:VY-10-r()*36,hx:560+r()*260,hy:20+r()*70,gx:600+r()*190,gy:110+r()*290,dl:r()*.18,rd:r()*.55,sz:.7+r()*.6});return cf.drops=D},
    ms:(u,cf)=>{const Z=CT2.pluie,wet=CTR2.pluie.drops(cf).filter(d=>u>Z.rain[0]+d.rd+.14).length;return Math.min(4,wet*.06)*(1-pg(u,1.9,2.3))},
    mid:(c,u,cf)=>{const Z=CT2.pluie,br=pg(u,Z.up[0]-.02,Z.up[0]+.06);if(br<1)rootXs(cf.ser).forEach(x=>spike2(c,x,VY+2,46*(1-br),9,.12,pg(u,Z.lit[0],Z.lit[1])))},
    over:(c,u,L,cf)=>{const Z=CT2.pluie;spark2(c,L,[VX+74,VY-20],u-CA2);
      CTR2.pluie.drops(cf).forEach((d,i)=>{const t0=Z.up[0]+d.dl*.5,q=pg(u,t0,Z.up[1]+d.dl),tr=Z.rain[0]+d.rd,fall=(u-tr)/.16;let p,an=0,len=6,al=1;
        if(u<t0)return;
        if(u<tr){if(q<1){const e=ez(q),M=[lerp(d.x0,d.hx,.35),-60];p=bz2([d.x0,d.y0],M,[d.hx,d.hy],e);const p2=bz2([d.x0,d.y0],M,[d.hx,d.hy],Math.max(0,e-.05));an=Math.atan2(p[1]-p2[1],p[0]-p2[0]);len=12}
          else{p=[d.hx+Math.sin(u*9+i)*2,d.hy+Math.sin(u*5+i)*2];an=Math.PI/2;len=3}}
        else if(fall<1){p=[lerp(d.hx,d.gx,fall),lerp(d.hy,d.gy,fall*fall)];an=Math.atan2(d.gy-d.hy,d.gx-d.hx);len=18}
        else{const e=u-tr-.16;if(e>.9)return;p=[d.gx,d.gy];al=1-pg(e,.3,.9);   /* la goutte claque sur l'écorce et y reste un moment, allumée */
          if(e<.18){const k=1-e/.18;star(c,p[0],p[1],10*k*d.sz+3,4,.3,'rgba(255,214,120,'+k+')',.25)}
          c.fillStyle='rgba(255,214,120,'+al+')';c.beginPath();c.arc(p[0],p[1],2.2*d.sz,0,TAU);c.fill();return}
        ecl(c,p,an,len,d,al)});
      rootXs(cf.ser).forEach((x,j)=>eclats(c,x+4,VY-20,u-Z.up[0],10,[AMB[2],AMB[1],'#1f160d'],260,80+j,VY+6))}}};
/* temps du contre d'un sort simple, en secondes depuis son départ (20-p1-logic.js) : hit = le coup porté (1 PV), dur = jusqu'à la suite, len = durée du dessin */
function ctrTime(kind){const K=CTR2[kind];if(!K)return null;return{hit:K.Q.hit-CA2,dur:K.Q.hit-CA2+CT2.tail,len:K.Q.d-CA2}}
/* le contre simple en cours : {K, u, cf} ou null */
function ctrNow(t){const cf=S.cfx;if(!cf||S.mode!=='play')return null;const K=CTR2[cf.kind];if(!K)return null;const u=t-cf.t0+CA2;return u<0||u>K.Q.d?null:{K,u,cf}}
/* ---------- la branche maîtresse (contre de décor, principe du creuset du C1) : son état à l'instant t, d'après les contres de rage (S.brk) et l'ultime ----------
   rage 1 : le contre la fend, la partie cassée bascule sur la fourche (lui balaie la tête) et pend ; rage 2 (Difficile) : elle tombe sur lui et reste au sol ;
   Facile et Normal : elle tombe pendant l'ultime, quand la masse se déchire. Elle tombe aussi depuis l'arbre si la rage 1 a été ratée. */
/* ---------- la ramure du chef, blessée par les contres de rage (planche docs/planches/blessures-rages.html) : rage 1, brisée à mi-longueur ; rage 2 (Difficile) ou ultime, tout ce côté arraché ----------
   Les morceaux partent de la tête, tournent, tombent devant la masse ; le bout s'efface, le merrain reste au sol, à la place où la phase III le retrouve. */
const ramureT=(n,ko)=>{const B=S.brk||{},u=ko?S.koT+BIG.hit+.05:null;return n===1?(B.r1!=null?B.r1+BIG.hit:u):B.r2!=null?B.r2+BIG.hit:u};
function ramureN(t,ko){for(const n of[2,1]){const a=ramureT(n,ko);if(a!=null&&t>=a)return n}return 0}
function ramureTombe(t,ko){const Q=P2.ramure;for(const n of[1,2]){const a=ramureT(n,ko),u=t-a;if(a==null||u<0){S.brk['p'+n]=null;continue}
  if(!S.brk['p'+n]){if(!RAM.pointe)continue;const m=X.getTransform().inverse(),p=RAM.pointe[n-1];S.brk['p'+n]=[m.a*p[0]+m.c*p[1]+m.e,m.b*p[0]+m.d*p[1]+m.f]}
  const p=S.brk['p'+n],fin=Q.sol[n-1],q=pg(u,0,Q.chute),al=n===1?1-pg(u,Q.reste,Q.efface):1;if(al<=0)continue;
  const v=u-Q.chute,reb=v>0&&v<Q.rebond?Math.sin(v/Q.rebond*Math.PI)*9:0;X.save();X.globalAlpha*=al;
  CH.morceau(X,n,lerp(p[0],fin[0],E3(q)*.6+q*.4),lerp(p[1],fin[1],q*q)-26*Math.sin(q*Math.PI)-reb,lerp(0,fin[2],q),lerp(Q.ech,1,q));X.restore();
  eclats(X,p[0],p[1],u,16,['#c9a869','#8f6d3c','#5c4a30','#3d5630'],240,140+n,GY+4,600);eclats(X,fin[0]-30,GY,v,9,['#2a1f13','#3a2c1a','#8f6d3c'],150,150+n,GY+5,600)}}
function branchAt(t,ko){const B=S.brk||{},Q=P2.branch,H=BIG.hit;let st={k:'entier'},land=null;
  if(B.r1!=null){const dh=t-B.r1-H;if(dh>=0){const e=pg(dh,0,Q.swing),sw=dh>Q.swing?.32*Math.exp(-(dh-Q.swing)*2)*Math.sin((dh-Q.swing)*6.5):0;st={k:'fendue',a:BRANCH.HANG*e*e+sw+Math.sin(t*1.3)*.02*pg(dh,1,2)}}}
  const fall=t0=>{const dh=t-t0;if(dh<0)return;st={k:'tombe',f:Math.min(1,dh/Q.fall),a0:st.k==='fendue'?BRANCH.HANG:0};land=dh-Q.fall};
  if(B.r2!=null)fall(B.r2+H);
  if(ko&&st.k!=='tombe')fall(S.koT+H+Q.ult);
  BRANCH.set(st);return land}
/* ---------- rages de la phase II (planche validée c3-rages, 13 déc. 2026 ; docs/decisions/2026-12-13-c3-rages-spectaculaires.md) ----------
   La matière du chef prend la lune : la nuit tombe sur le décor (voile), la masse s'assombrit (dim) ; rage 1 : quatre bras-racines montent devant la lune et s'abattent
   tour à tour, plantés ils font une cage ; rages 2 et ultime : la ramure du chef couvre la lune (en entier à l'ultime) ; le grand contre embrase la cage, brise la
   ramure, lève la nuit. Le chef reste assis sur sa masse. Temps : P2.etreinte, P2.glands, P2.finalAt, RGT.v2. Dessin seul. */
/* rage 1 : la brume qui donne de la profondeur à l'arche (Kevin, 22 déc. 2026 ; planche « arche, essai 2 »). Deux nappes en ellipse, plus denses en bas, sous la tête du chef :
   fond (derrière les bras, sur la foule) et pied (devant le départ des racines). e = [x, y, rayon x, rayon y], a = opacité. */
const BRUME_ARCHE={col:'84,112,98',fond:{e:[770,440,470,215],a:.42},pied:{e:[760,420,255,160],a:.5}};
function brumeArche(N,k){if(k<=0)return;const [x,y,rx,ry]=N.e,c=BRUME_ARCHE.col;X.save();X.translate(x,y);X.scale(rx,ry);const g=X.createRadialGradient(0,0,0,0,0,1),a=N.a*Math.min(1,k);
  g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(.55,'rgba('+c+','+a*.72+')');g.addColorStop(1,'rgba('+c+',0)');X.fillStyle=g;X.fillRect(-1,-1,2,2);X.restore()}
const ETR=P2.etreinte,GLD=P2.glands,V2=RGT.v2,SHQ=[VX+82,VY-76],ei3=u=>{u=clp(u,0,1);return u*u*u};
/* rage 1, les bras-racines (planche validée c3-visibles) : liens : les ronces qui ceinturent la masse repassent devant le pied de chaque bras : il en sort, il n'est pas posé dessus */
const SORTIE={cv:null,masse:null,
  /* la terre crevée : des mottes de tailles inégales, face claire et face à l'ombre, jetées par la sortie du bras */
  crever(c,E,t){E.forEach((th,i)=>{const v=t-(th.ti-ETR.sort);if(v<-.04||v>.95)return;const G=RAM.brasPied(ETR.arch[i%ETR.arch.length],i),x0=G.B[0],r=rndS(210+i*9);for(let q=0;q<24;q++){const a=r(),b=r(),s=2.6+7*b*b,d=q*.011,w=v-d,vx=(a-.5)*230,vy=190+210*r()*(1-Math.abs(a-.5)),rt=(r()-.5)*9;if(w<=0)continue;const T1=2*vy/760,e=Math.min(w,T1),x=x0+(a-.5)*46+vx*e,y=GY+7-vy*e+380*e*e,z=1-clp((w-T1)/.35,0,1);if(z<=0)continue;c.save();c.translate(x,y);c.rotate(rt*e);c.scale(z,z);const K=[];for(let j=0;j<7;j++){const g=j/7*TAU+r()*.5,l=s*(.62+.5*r());K.push([Math.cos(g)*l,Math.sin(g)*l*.72])}const F=(k,dx,dy,col)=>{c.fillStyle=col;c.beginPath();K.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0]*k+dx,p[1]*k+dy));c.fill()};F(1,0,0,'#1e190e');F(.8,-s*.08,-s*.12,'#3a2f1b');F(.45,-s*.2,-s*.24,'#64512f');c.restore()}})},
  liens(c,E,t){c.save();c.beginPath();let n=0;E.forEach((th,i)=>{if(t<th.ti-ETR.sort-.06)return;n++;const G=RAM.brasPied(ETR.arch[i%ETR.arch.length],i),m=Math.round(G.F*54),P=G.P.slice(0,m+1);P.forEach((p,j)=>{const w=38+44*(1-j/m);c.moveTo(p[0]+w,p[1]);c.ellipse(p[0],p[1],w,18,0,0,TAU)})});if(n){c.clip();const [g,rg,vk]=SORTIE.masse,m=c.getTransform(),x0=Math.floor(m.a*440+m.e),y0=Math.floor(m.d*290+m.f),W_=Math.ceil(m.a*520)+2,H_=Math.ceil(m.d*225)+2,L=SORTIE.cv||(SORTIE.cv=document.createElement('canvas'));LB.mem.use('c3-liens');if(L.width!==W_||L.height!==H_){L.width=W_;L.height=H_}/* même sève et même ombre que la masse : aucun raccord visible */const l=L.getContext('2d');l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,W_,H_);l.setTransform(m.a,0,0,m.d,m.e-x0,m.f-y0);const X0=X;X=l;RAM.binds(g,t,rg);RAM.volShade(l,GY,vk);X=X0;c.setTransform(1,0,0,1,0,0);c.drawImage(L,x0,y0)}c.restore()}};
LB.mem.set('c3-liens',{uses:['p2'],free:()=>{if(SORTIE.cv)LB.mem.zero(SORTIE.cv);SORTIE.cv=null}});
const TG2=mkTangle(221,[],{depth:2,dur:.34,wig:.32,kidL:100,
  arcs:[[[640,210],[560,40],[700,30],22,0,.7],[[680,190],[720,20],[860,80],22,.1,.7],[[720,200],[880,150],[890,290],20,.18,.7],[[630,230],[520,170],[540,60],18,.26,.6],[[700,190],[640,90],[600,150],14,.3,.5],[[700,190],[800,80],[760,30],14,.36,.5]]});
const TG2o={col:'#20180f',rim:'rgba(214,214,160,.4)'};
/* la rage en cours ou qui vient de finir : sa série, son départ (b0), sa sorte (r1, r2, fin), le départ du contre (cv) et son coup (hit), le voile vk */
function rageOf2(t){if(S.ph!==2)return null;const c=S.cfx,ko=S.mode==='ko'||(S.mode==='card'&&S.cleared);let ser=null,cv=null,hit=null,end=null;
  if(ko&&S.last&&S.last.fin){ser=S.last;cv=S.koT;hit=S.koT+BIG.hit}
  else if(!ko&&c&&c.ser&&c.ser.rage){ser=c.ser;cv=c.t0;hit=c.t0+BIG.hit}
  else if(S.ser&&S.ser.rage)ser=S.ser;
  else if(S.last&&S.last.rage&&S.last.fail){ser=S.last;end=Math.max(...ser.th.map(resT))}
  if(!ser||!ser.th.length||ser.b0==null)return null;const kind=ser.fin?'fin':ser.rage===1?'r1':'r2',V=V2[kind],F=RGT.veil.fail;
  if((hit!=null&&t>hit+V[2]+1.2)||(end!=null&&t>end+F[0]+F[1]))return null;
  const lt=t-ser.b0;let k;
  if(kind==='r1'){const E=ser.th.filter(x=>x.k==='etr'),pl=E.length?E.reduce((a,x)=>a+RGs(RGp(t,x.ti,x.ti+.3)),0)/E.length:0;k=Math.min(1,V2.w[0]*RGs(RGp(lt,V[0],V[1]))+V2.w[1]*pl)}
  else k=RGs(RGp(lt,V[0],V[1]));
  if(hit!=null)k*=1-RGs(RGp(t,hit+.1,hit+.1+V[2]));
  const fade=end==null?1:1-RGs(RGp(t,end+F[0],end+F[0]+F[1]));
  return{ser,kind,lt,cv,hit,fade,vk:Math.min(1,k*fade)*(kind==='fin'?V2.k:1)}}
/* sous la masse : le voile et la ramure (rages 2 et ultime) */
function rageUnder(t){GC3.chef.faite=false;const R=rageOf2(t);if(!R)return;RG.veil(X,R.vk);if(R.kind==='fin'&&R.cv!=null&&t>=R.cv)GC3.chef.lune(X,t-R.cv,t);
  if(R.kind!=='r1'){X.save();X.globalAlpha*=R.fade;drawTangle(X,TG2,R.lt+V2.ram[R.kind],Object.assign({rg:.3+.5*Math.min(1,R.vk)*(.6+.4*beat(t)),fall:R.hit!=null&&t>R.hit?t-R.hit:null},TG2o));X.restore()}}
/* un bras-racine en volume (rubanV, 26-fx.js) : part de la masse, passe devant la lune et s'abat au sol ; la fissure de sève avance vers la pointe ; plantée, trois doigts soulèvent la terre ; fall : brisée en deux, bois clair à la cassure */
/* devant la masse, avant le Veilleur : la nuit sur le chef, la cage de bras de la rage 1 */
function rageMid2(t){const R=rageOf2(t);if(!R)return;RG.dim(X,R.vk);if(R.kind!=='r1')return;
  const E=R.ser.th.filter(x=>x.k==='etr'),v=R.cv==null?-1:t-R.cv;brumeArche(BRUME_ARCHE.fond,R.vk);X.save();X.globalAlpha*=R.fade;
  E.forEach((th,i)=>{const a=ETR.arch[i%ETR.arch.length],ti=th.ti,sl=clp((t-(ti-ETR.grow[1]))/ETR.grow[1],0,1),
    G=RAM.brasPied(a,i),q=(t-ti+ETR.sort)/(ETR.sort-ETR.grow[1]),z=Math.pow(clp(q,0,1),.85),uu0=q<=0?null:q<1?lerp(-G.F+.03,.72,z*z*(3-2*z)):.72+.28*ei3(sl),RT=ti+(ti-R.ser.b0>3?.55:i%2?.55:1.45),rt=RGp(t,RT,RT+.7),uu=rt<=0?uu0:rt>=1?null:lerp(1,-G.F+.03,rt*rt*(3-2*rt)),sap=t<ti?.5+.5*bump(t,ti-.7,ti-.35,ti):.35*(.6+.4*beat(t)),
    burn=v<.3?0:RGc((v-.3-i*.08)/.45,0,1)*(1-RGp(v,BIG.hit+.4,BIG.hit+.9));
    armQ(X,a,i,uu,R.hit!=null&&t>=R.hit?0:sap,burn,R.hit!=null&&t>R.hit?t-R.hit-i*.05:0,t)});X.restore();if(R.cv==null){SORTIE.crever(X,E,t);SORTIE.liens(X,E,t)}brumeArche(BRUME_ARCHE.pied,R.vk*R.fade)}
/* Double Ramure : la ronce-fouet part de la masse et claque sur le bouclier, tour à tour haut et bas (planche c3-rages, whipQ) */
function whipU(th,t){const U=P2.ultWhip,ti=th.ti,q=RGp(t,ti-U.win[0],ti)*(1-RGp(t,ti+U.win[1],ti+U.win[2]));if(q<=0)return;const i=th.ser.th.filter(x=>x.k==='fouet').indexOf(th),s=U.from,
  e=[lerp(s[0],SHQ[0]+18,RGe(q)),lerp(s[1],SHQ[1]+(i%2?-16:12),RGe(q))],Q=[];
  for(let j=0;j<=16;j++){const u=j/16;Q.push([lerp(s[0],e[0],u),lerp(s[1],e[1],u)-Math.sin(u*Math.PI)*(U.arc[0]*(1-q)+U.arc[1])])}whip2(X,Q,0)}
/* ---------- l'image ---------- */
/* ---------- l'entrée du chef (phase II). Vit dans D2 (38-p2-render). Il arrive à pas lourds, voit les siens à terre, rugit, plante son bâton ; ses racines les prennent et il les tire à lui par à-coups,
   la souche le soulève, les ronces se serrent, il rugit. u : temps depuis le début de l'entrée. ---------- */
const ENT2=(()=>{
const {mix,sm,cl}=EG,w=(u,a,b)=>cl((u-a)/(b-a)),A=P2.intro,EA=[sm,x=>Math.pow(cl(x),2.1),x=>1-Math.pow(1-cl(x),2.6)];
/* la marche : le pied posé ne glisse pas. pas = instants où un pied touche (près, loin, près…) */
const PAS=[.45,1.05,1.65,2.27,2.9,3.55],L=88,N0=712-46,F0=712+32,T0=(()=>{const h=CH.toG(IDLE,IDLE.hN);return h[0]-Math.cos(IDLE.sa)*h[1]/Math.sin(IDLE.sa)})();
const SW=.5,av=(u,n)=>sm(w(u,PAS[n]-SW,PAS[n]));   /* n impair : pied de devant ; n pair : pied du fond */
const marche=u=>{let n=N0+L*2*3,f=F0+L*2*3,ln=0,lf=0;for(let i=0;i<6;i++){const q=av(u,i),h=Math.sin(q*Math.PI);if(i%2){n-=2*L*q;ln+=h}else{f-=2*L*q;lf+=h}}const x=(n+f)/2+7;return{n,f,ln,lf,x}};
const place=u=>marche(u).x;
const CR_=A.coups;   /* les trois à-coups */
const tire=fu=>{const a=2,b=4.1;if(fu<=a||fu>=b)return fu;return fu-.7*.62*Math.sin((fu-a)/.7*2*Math.PI)/(2*Math.PI)};
const mP=P=>mk(Object.assign({},IDLE,{dn:150,pl:0,gd:0},P));
const REG=mP({hip:[-4,-138],lean:.36,kN:[-46,-72],kF:[28,-74],eNG:[-104,-186],hNG:[-112,-140],eFG:[58,-150],hFG:[14,-86],hd:.34,jaw:.12}),
 INSP=mP({hip:[8,-140],lean:.3,kN:[-46,-72],kF:[36,-74],eNG:[-104,-190],hNG:[-104,-140],eFG:[86,-190],hFG:[70,-120],hd:.3,jaw:.2}),
 CRIE=mP({hip:[2,-158],lean:-.2,eNG:[-92,-250],hNG:[-150,-272],eFG:[104,-246],hFG:[150,-300],sa:-1.9,hd:-.5,jaw:1,cape:0.38,dn:170}),
 ARME=mP({hip:[6,-162],lean:-.12,eNG:[-98,-262],hNG:[-90,-320],eFG:[84,-276],hFG:[34,-326],sa:-1.6,hd:-.28,jaw:.8,cape:0.23,dn:150}),
 PLANTE=mP({hip:[-10,-108],lean:.56,kN:[-58,-62],kF:[40,-60],eNG:[-128,-184],hNG:[-106,-130],eFG:[24,-146],hFG:[-56,-168],sa:-1.72,hd:.16,jaw:1,cape:0.38,dn:128}),
 AGRIP=mP({hip:[-2,-124],lean:.42,kN:[-54,-68],kF:[40,-66],eNG:[-118,-200],hNG:[-104,-146],eFG:[34,-164],hFG:[-50,-184],sa:-1.72,hd:.02,jaw:.6,cape:0.05,dn:140}),
 TIRE=mP({hip:[26,-134],lean:-.16,kN:[-40,-78],kF:[50,-70],eNG:[-66,-206],hNG:[-84,-160],eFG:[84,-206],hFG:[-26,-196],sa:-1.62,hd:-.3,jaw:.95,cape:0.08,dn:150}),
 MONTE=mP({hip:[4,-142],lean:.2,eNG:[-96,-206],hNG:[-100,-156],eFG:[92,-196],hFG:[116,-134],sa:-1.7,hd:.12,jaw:.35,cape:0.19,dn:150}),
 SERRE=mP({hip:[4,-150],lean:-.14,eNG:[-80,-226],hNG:[-96,-172],eFG:[96,-220],hFG:[84,-150],sa:-1.68,hd:-.34,jaw:.85,cape:0.11,dn:150}),
 RAMASSE=mP({hip:[-2,-136],lean:.4,eNG:[-106,-190],hNG:[-104,-146],eFG:[78,-176],hFG:[36,-104],sa:-1.7,hd:.36,jaw:.15,cape:0.076,dn:150}),
 VAINC=mP({hip:[2,-148],lean:-.14,eNG:[-96,-262],hNG:[-128,-318],eFG:[108,-250],hFG:[156,-312],sa:-1.78,hd:-.34,jaw:1,cape:0.38,dn:150}),REPOS=Object.assign({},IDLE,{dn:150});
const CLE=[[0,REPOS,0],[3.55,REPOS,0],[3.95,REG,0],[4.2,REG,0],[4.46,INSP,0],[A.cri,CRIE,2],[5.12,CRIE,0],[5.6,ARME,0],[5.8,ARME,0],[A.plante,PLANTE,1],[6.4,PLANTE,0],[6.85,AGRIP,0],...CR_.flatMap(c=>[[c-.16,AGRIP,0],[c+.1,TIRE,2],[c+.26,TIRE,0]]),[9.4,MONTE,0],[A.pese-.06,MONTE,0],[A.pese+.1,SERRE,2],[10.7,SERRE,0],[A.rug-.14,RAMASSE,0],[A.rug+.06,VAINC,2],[12.35,VAINC,0],[13.1,REPOS,0],[1e9,REPOS,0]];
function chef(u,Bt){let n=1;while(CLE[n][0]<u)n++;const a=CLE[n-1],b=CLE[n],P=lp(a[1],b[1],EA[b[2]](w(u,a[0],b[0])));
  P.lourde=1;const M=marche(u),x=M.x,s=.88;if(u<A.arrive+2.6){   /* les pieds restent où ils se posent */
    P.fN=[(M.n-x)/s,-22*M.ln];P.fF=[(M.f-x)/s,-20*M.lf];const m=1-sm(w(u,3.4,3.9));if(m>0){P.kN=[mix(P.kN[0],(P.fN[0]+P.hip[0])/2-20,m),mix(P.kN[1],-76-12*M.ln,m)];P.kF=[mix(P.kF[0],(P.fF[0]+P.hip[0])/2-14,m),mix(P.kF[1],-78-12*M.lf,m)]}
    const ch=PAS.reduce((z,p)=>Math.max(z,bmp(u-p,.05,.34)),0),lv=M.ln+M.lf;P.hip=[P.hip[0]-7*lv*m,P.hip[1]+11*ch-5*lv*m];P.lean+=(.1+.07*lv+.05*ch)*m;P.hd+=(.1*ch-.04*lv)*m;P.jaw=mix(P.jaw,.12+.25*ch,m);P.cape=Math.max(P.cape||0,.25*lv*m)}
  /* le bâton : son talon suit la marche, puis reste planté dans la souche */
  const h=CH.toG(P,P.hN);let ap=0,F;if(u<4.5){ap=1-sm(w(u,4.42,4.56));const q=PAS.reduce((z,p,i)=>z+av(u,i),0),lv=PAS.reduce((z,p,i)=>z+Math.sin(av(u,i)*Math.PI),0),tx=712+T0*s+L*(6-q);F=[(tx-x)/s,-14*lv]}else{ap=Math.pow(w(u,A.plante-.1,A.plante),2)*(1-sm(w(u,A.rug-.2,A.rug)));F=[-80,-2]}
  if(ap>0){const dx=h[0]-F[0],dy=h[1]-F[1];P.sa=mix(P.sa,Math.atan2(dy,dx),ap);P.dn=mix(P.dn,Math.hypot(dx,dy),ap)}
  /* la main du fond serre aussi le bâton : il le lève, le plante et tire à deux mains */
  const w2=sm(w(u,5.28,5.5))*(1-sm(w(u,8.95,9.25)));if(w2>0){const h2=CH.toG(P,P.hN),g=[h2[0]+Math.cos(P.sa)*46,h2[1]+Math.sin(P.sa)*46],hF=CH.toG(P,P.hF),eF=CH.toG(P,P.eF),sF=CH.toG(P,[36,-104]);P.hF=loc([mix(hF[0],g[0],w2),mix(hF[1],g[1],w2)],P);P.eF=loc([mix(eF[0],(sF[0]+g[0])/2+6,w2),mix(eF[1],(sF[1]+g[1])/2+26,w2)],P);P.gF=w2>.6?1:0}
  const tr=sm(w(u,5.5,5.62))*(1-w(u,5.8,5.88))*.8+sm(w(u,6.7,7))*(1-w(u,9,9.4))*.8+.9*sm(w(u,A.cri,A.cri+.1))*(1-w(u,5,5.2))+1.1*sm(w(u,A.rug,A.rug+.1))*(1-w(u,12.1,12.5));if(tr>0){P.hip=[P.hip[0]+Math.sin(u*71)*1.6*tr,P.hip[1]+Math.sin(u*53)*1.1*tr];P.hd+=Math.sin(u*47)*.025*tr}
  const li=T=>{let m=1;while(T[m][0]<u)m++;return mix(T[m-1][1],T[m][1],w(u,T[m-1][0],T[m][0]))};
  P.eyes=li([[-1,.25],[3.9,.25],[4.3,.6],[4.62,1.1],[1e9,1.1]]);P.rg=li([[-1,.05],[4.4,.05],[4.7,.5],[5.3,.25],[5.8,.8],[6.3,1],[9.2,.8],[10.2,.4],[11.4,1],[12.3,.8],[13.3,.25],[1e9,.25]]);
  if(u>12.4)P.jaw=mix(P.jaw,.2+.5*Bt,sm(w(u,12.4,13.2)));return P}
const CHOC=[...PAS.map((p,i)=>[p,.3+.06*i]),[A.plante,1.3],...CR_.map(c=>[c,.45]),[A.pese,.75]];
const secousse=u=>CHOC.reduce((a,[c,f])=>a+bmp(u-c,.02,.3+.2*f)*7*f,0)+2.2*sm(w(u,A.cri,A.cri+.08))*(1-sm(w(u,4.95,5.2)))+2.6*sm(w(u,A.rug,A.rug+.08))*(1-sm(w(u,12,12.4)))+.7*sm(w(u,7,7.4))*(1-w(u,9.6,10.2));
/* les corps à terre sursautent sous les coups */
const saut=(i,u)=>{let y=0;const E=RAM.EGT[i],d=Math.abs(E.d[0]-640)/900;for(const [c,f]of CHOC){if(f<.3)continue;const v=u-c-d*.5;if(c<6.2&&v>0&&v<.3)y+=Math.sin(v/.3*Math.PI)*9*f*(1-d*.6)}return y};
const TER=['#5b4a33','#3b2f20','#7c6847'],ECO=['#c9a869','#8f6d3c','#5c4a30'];
function poudre(x,y,v,s,seed){LB.matiere.poussiere(X,x,y+3,v,(s||1)*140,(s||1)*56,(seed|0)%50,{dur:1.5,v:.55,g:14})}
const xPas=i=>i%2?N0+2*L*(2-(i-1)/2):F0+2*L*(2-i/2);
function sol(u){PAS.forEach((p,i)=>{const x=xPas(i),v=u-p;if(x>990)return;if(v>0&&v<.8)eclats(X,x-6,GY+2,v,9,TER,150,30+i,GY+7,620);poudre(x-6,GY+4,v*1.2,.5,i*31)});
  {const v=u-A.plante,x=640;if(v>0&&v<.9)for(let j=0;j<3;j++)eclats(X,x+(j-1)*46,GY+2,v,12,j===1?ECO:TER,230+j*20,60+j,GY+8,640);poudre(x,GY+5,v*.95,1.35,77);
    /* le sol se bombe en s'éloignant du bâton, jusque sous le Veilleur */for(let k=0;k<9;k++){const xx=560-k*42,z=v-k*.055;if(z>0&&z<.6){const h=Math.sin(z/.6*Math.PI);X.fillStyle='#1c160d';X.beginPath();for(const d of[-9,3,13]){X.moveTo(xx+d-8,GY+13);X.lineTo(xx+d,GY+13-(13-k*.7)*h*(d===3?1.3:.8));X.lineTo(xx+d+8,GY+13)}X.fill();if(z<.5)eclats(X,xx,GY+8,z,3,TER,110,90+k,GY+13,600)}}}
  CR_.forEach((c,i)=>{const v=u-c;for(const x of[590,840])poudre(x,GY+4,v*1.1,.6,i*17+x)});{const v=u-A.pese;if(v>0&&v<.8){eclats(X,600,440,v,12,ECO,210,71,GY+6,620);eclats(X,820,430,v,12,ECO,210,72,GY+6,620)}poudre(715,GY+6,v,1.2,91)}
  RAM.leafRain(X,860,110,u-1.05,10,3);RAM.leafRain(X,700,100,u-A.cri,22,5);RAM.leafRain(X,560,90,u-A.plante,26,7);RAM.leafRain(X,700,100,u-A.rug,26,9)}
/* Veilleur : penché vers les siens endormis, il entend les pas, lève la lanterne ; le cri le fait reculer */
const AV=40;function hero(u){const r0=A.cri+.12,r1=r0+.55;if(u<.6)return{pose:'idle',o:{lamp:1},dx:AV};if(u<r0)return{pose:'raise',o:{k:.7*sm(w(u,.6,1.3)),glow:1},dx:AV};
  if(u<r1){const q=w(u,r0,r1);return{pose:'walk',o:{vit:-AV/.55*6*q*(1-q)},dx:AV*(1-sm(q))}}
  const c=bmp(u-A.plante-.35,.1,.7);if(c>.02)return{pose:'hurt',o:{k:.4*c},dx:0};return{pose:'raise',o:{k:.75*sm(w(u,A.plante+1.1,A.plante+1.8))*(1-sm(w(u,12.5,13.3))),glow:1},dx:0}}
const CAM=[[0,1.32,330,390],[.7,1.3,340,386],[2.3,1.12,520,292],[3.55,1.16,590,302],[4.4,1.2,600,308],[A.cri+.12,1.08,540,284],[5.7,1.1,560,280],[5.88,1.1,560,282],[A.plante+.12,1.17,560,318],[6.7,1.15,560,308],[8.8,1.09,540,292],[A.pese,1.06,530,284],[A.rug-.1,1.1,540,290],[A.rug+.12,1,480,270],[1e9,1,480,270]];
function cam(u){let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0]));return[mix(a[1],b[1],q),mix(a[2],b[2],q),mix(a[3],b[3],q)]}
const bandes=u=>{const k=1-sm(w(u,...A.bandes));if(k<=0)return;X.fillStyle='#000';X.fillRect(0,0,W,26*k);X.fillRect(0,H-26*k,W,26*k);if(u<.5){X.fillStyle='rgba(0,0,0,'+(1-u/.5)+')';X.fillRect(0,0,W,H)}};
return{poudre,A,PAS,on:()=>S.mode==='intro'&&S.ph===2,chef,place,secousse,saut,sol,hero,cam,bandes,tire}})();
function draw(t){
  const intro=S.mode==='intro',ko=S.mode==='ko'||(S.mode==='card'&&S.cleared),ci=intro?t-S.cineT0:0,arr=intro&&ci<P2.intro.arrive,fu=intro&&!arr?ENT2.tire(ci-P2.intro.arrive):-1,f=fu>=0,Bt=beat(t);
  const ku=ko?t-S.koT:-1,H0=BIG.hit;
  const TZ=.6,gather=arr?0:f?EIO(win(fu,2.2+TZ*.5,5.0+TZ)):1,bind=arr?0:f?E3(win(fu,4.2+TZ,5.6+TZ)):1,eyes=arr?0:f?win(fu,4.6+TZ,5.4+TZ):1;   /* TZ : la fusion échelonnée dure 0,6 s de plus (RAM.EGK) */
  const rgm=S.rgE;
  /* l'état du chef : arrivée, fusion, combat ou chute */
  let P,fx={},lash=null,shake=0,hurt=0,gr=null;
  if(intro){P=ENT2.chef(ci,Bt);shake=ENT2.secousse(ci)}
  else if(ko){P=FIN2.chef(ku,Bt);shake=ku<H0?Math.max(...BIG.bind.map(b=>bmp(ku-b,.02,.2)*2.5)):FIN2.secousse(ku)}
  else{const o=playPose(t);P=o.P;fx=o.fx;lash=o.lash;shake=o.shake;hurt=o.hurt;gr=o.g;P=DY3.chef(P,t);P.rg=Math.max(rgm,.25)}
  const play=!intro&&!ko;
  P.brk=ramureN(t,ko);const uB=P.brk?t-ramureT(P.brk,ko):-1;if(play)P=RAM.CB.pose(P,t,P.brk,uB>4?-1:uB,!!gr||!!S.roar);else if(ko&&ku<.6&&P.brk)P=lp(RAM.CB.pose(P,t,P.brk,-1,true),P,EIO(win(ku,0,.6)));
  if(play)P=LB.lie(LI2,P,S.roar||S.cnt||(gr?gr.st:0),t,LI2R);   /* d'un geste au suivant, sans saut */
  if(hurt>0){P=lp(P,PO.stagger,.35*hurt);P.eyes=Math.min(P.eyes==null?1:P.eyes,1-.6*hurt)}
  const Pl=ko?FIN2.place(ku):null,lift=gather*(ko?FIN2.pris(ku):1),feetY=Pl?Pl.y:lerp(GY,372,lift),sc=Pl?Pl.s:lerp(.88,.82,lift),cxh=Pl?Pl.x:intro?ENT2.place(ci):CXc;
  const CN=ctrNow(t),Bs=CN&&CN.K.B?CN.K.B(CN.u):null,ms=(CN&&CN.K.ms?CN.K.ms(CN.u,CN.cf):0)+CTN.ms(t);   /* contre d'un sort simple : ronces (liens), masse qui tressaille */
  if(CN)shake+=CN.K.hits().reduce((a,[h,,k])=>a+LB.impact.shake(CN.u-h,k),0);   /* coup porté (LB.impact) */
  const land=branchAt(t,ko);
  X.save();if(shake&&LB.access.get('shake'))X.translate(Math.sin(t*71)*shake,Math.cos(t*53)*shake*.6);
  fondFilm(()=>decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{}),t);CTN.voile();   /* branche maîtresse cassée : le décor la peint en direct (12-da.js) */
  rageUnder(t);RAM.armVide(t);const F3=ko?null:CF3.f();if(F3)CF3.fond(X);   /* rages : le voile, la ramure (au-dessus de la masse) */
  /* racines qui courent du bâton vers chaque égaré (fusion) */
  if(f&&fu>1&&fu<5.8)RAM.cordes(fu,t,feetY);
  const drawEg=i=>RAM.eg(i,{t,f,fu,arr,gather,split:0,rgm,Bt,eyes,rz:raiseOf(i,t),B0:X.getTransform()}),EGS=RAM.EGT.map((E,i)=>i);
  const drawChef=()=>{X.save();
    X.translate(cxh,feetY);X.scale(sc,sc);const o=Object.assign({t},P);
    if(!ko||ku<P2.fin.baton[0]){const h=CH.toG(o,o.hN),sn=Math.sin(o.sa);o.staff={a:o.sa,up:205,air:ko&&ku<P2.fin.sol,bas:ko?30:0,dn:ko||intro?P.dn:play?lerp(150,clp(h[1]/sn,60,260),o.pl==null?1:o.pl):lift>.5?150:lerp(150,clp(h[1]/sn,60,260),1-lift)}}
    if(play)tellRoots(tellNow(t),t);
    if(lash)o.lash={k:lash.k,r:lash.r,d:lash.d,ser:lash.ser,der:lash.der,tgt:[(VX+92-cxh)/sc,(VY-70-feetY)/sc]};
    o.heap=lift;o.clipY=(lerp(GY+40,feetY-92,lift)-feetY)/sc;   /* heap : 0 debout, 1 pris dans la souche (jambes cachées sous clipY) */
    const R=CH.draw(X,o);
    if(ko)FIN2.baton(ku,t);
    if(fx.thud!=null){const p=[CH.toG(o,o.hN)[0]-20,0];groundRings(X,p,fx.thud/.6,2,140);eclats(X,p[0],0,fx.thud,10,EARTH,180,33,4,600)}
    X.restore();
    const sc2=p=>[cxh+p[0]*sc,feetY+p[1]*sc],cc=sc2(CH.toG(o,[-14,-90]));if(FILM)FILM.toW=p=>sc2(CH.toG(o,p));CR={ch:cc,top:sc2(R.top||[-120,-300]),hand:sc2(CH.toG(o,o.hN)),head:sc2(CH.toG(o,[-40,-170]))};return cc};
  const collar=()=>{if(lift>.2)RAM.collar(clp((lift-.2)/.6,0,1),t,rgm)};
  const AC=play?actors(t):[];for(const a of AC)if(a.der)a.fn();   /* encore derrière le flanc : peints avant la masse */
  let ch;
  if(ko){const corps=()=>{FIN2.masse(ku,t,rgm,0);ch=drawChef();FIN2.masse(ku,t,rgm,1);FIN2.eclat(ku,t)};const F=CF3.f();if(FILM&&FILM.seul&&FILM.seul())FILM.corps(corps);else if(ku<CF3_T.ult.chef){if(!GC3.chef.faite)GC3.chef.lune(X,ku,t);F.fond(X,ku);CF3.ens(F,corps)}else{F.sol(X,ku);GC3.chef.corps(corps,ku,t)}}
  else{const corps=()=>{X.save();if(ms)X.translate(Math.sin(t*63)*ms,Math.cos(t*47)*ms*.5);BRU.gonfle(t);
    const vk=TRZ.volK(gather),calme=play&&!Bs&&!ms&&!BRU.actif(t)&&!RAM.EGT.some((E,i)=>raiseOf(i,t)>0);RAM.tasImage(t);
    RAM.tas(0,calme,arr||f,()=>{mound(gather,t,rgm);EGS.forEach(i=>{if(i<7)drawEg(i)});front(gather,t,rgm);RAM.volShade(X,GY,vk)});
    ch=drawChef();
    RAM.tas(1,calme,arr||f,()=>{collar();EGS.forEach(i=>{if(i>6)drawEg(i)});SORTIE.masse=[bind,rgm,vk];TRZ.bindSh(X,bindPts,bind,vk);binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()};FILM&&FILM.corps?FILM.corps(corps):F3?CF3.ens(F3,corps):corps()}
  /* poussière pendant la fusion */
  if(f&&fu>2.2&&fu<5)for(let i=0;i<3;i++)eclats(X,560+i*150,GY,((fu*1.3+i*.27)%.8),8,['#2a1f13','#3a2c1a','#46513c'],150,(fu*1.3|0)+i*5,GY+4,600);
  /* la branche tombée : devant la masse ; à l'atterrissage, éclats d'écorce et de terre */
  ramureTombe(t,ko);RAM.CB.choc(X,t,P.brk,uB,CR.head,GY);
  BRANCH.front(X);if(land!=null)eclats(X,720,GY,land,16,['#2a1f13','#3a2c1a','#46513c'],220,71,GY+6);
  if(CN&&CN.K.mid)CN.K.mid(X,CN.u,CN.cf);
  if(ko)CHEF3.charge(ku);if(intro)ENT2.sol(ci);rageMid2(t);   /* rages : la masse s'assombrit, la cage de bras de la rage 1 */
  const feet=[cxh-20,GY];
  /* les sorts : impacts, sillons, racines, boule, glands */
  if(play){
    for(const th of S.th){if(th.res==='skip')continue;const d=t-th.ti,cols=th.res==='ok'?[VE[3],BK[2],BK[3]]:[VE[3],'#c33',BK[2]];
      if(th.k==='fouet'){if(th.ser.fin)whipU(th,t);if(d>=0&&d<.5){if(th.res==='miss')missFx(X,[VX+86,VY-70],d,cols,40+th.j);else{shieldHit(X,d);impactV(X,[VX+86,VY-70],d,cols,40+th.j)}}}
      else if(th.k==='racine'&&th.ser.fin){const j=th.j||0,x=VX+46+j*22,ti=th.ti;   /* ultime : il plante son bâton, la sève file sous terre jusqu'à la racine (sillon), la poche de sève s'ouvre, la racine jaillit au coup */
        groundTell(X,x,VY+4,t,ti,30);const q=RGp(t,ti-RGT.furrow[0],ti-RGT.furrow[1]),P=[];if(q>0&&t<ti){for(let k=0;k<=10;k++){const v2=k/10*q;P.push([lerp(CXc-120,x,v2),VY+4+Math.sin(v2*14)*2])}strk(X,P,[[5,'rgba(6,10,4,.9)'],[2.4,'rgba(156,194,58,.9)']])}
        spike2(X,x,VY+4,Math.pow(RGp(t,ti-RGT.grow,ti),2)*(1-RGp(t,ti+.4,ti+.9))*130,24,-.18-.17*rateG(th,t),0);solImpact(X,x,VY+4,d,90+j,.9,VY+10);
        if(d>=0&&d<.6){if(th.res==='miss')missFx(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j);else{shieldHit(X,d);impactV(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j)}}}
      else if(th.k==='racine'||th.k==='trap'){const j=th.j||0,rk=rateG(th,t),x=lerp(VX+46+j*22,VX+16+j*12,rk);ronceJet(HAND_EG(th),[lerp(VX+80,HITV[0],rk),lerp(VY-50,HITV[1],rk)],d,3);spike(x,VY,d+.06,1,j*7);if(d>=0&&d<.6){if(th.res==='miss')missFx(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j);else{shieldHit(X,d);impactV(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j)}}}
      else if(th.k==='etr'){if(d>=0&&d<.6){const p=[SHQ[0]+10,SHQ[1]+(th.i%2?-18:14)];if(th.res==='miss')missFx(X,p,d,[cols[0],'#5f8a2a',cols[2]],60+th.i);else{shieldHit(X,d);impactV(X,p,d,[cols[0],'#5f8a2a',cols[2]],60+th.i)}}}   /* le bras plante (rageMid2) et frappe le bouclier */
      else if(th.k==='gland'){const G=GLD,i=th.i,ti=th.ti,p0=[G.from[0]+i*G.dx,G.from[1]],top=[lerp(p0[0],SHQ[0],.35),G.top+i*G.dtop],up=clp((t-(ti-G.up[0]))/(G.up[0]-G.up[1]),0,1),dn=clp((t-(ti-G.up[1]))/G.up[1],0,1);
        if(t>=ti-G.up[0]&&t<ti){const p=dn>0?[lerp(top[0],SHQ[0]+16,dn),lerp(top[1],SHQ[1],dn*dn)]:[lerp(p0[0],top[0],E3(up)),lerp(p0[1],top[1],E3(up))];const T0=ti-G.up[0],vu=v=>{const tt=T0+v*G.up[0],a=E3(clp((tt-T0)/(G.up[0]-G.up[1]),0,1)),b=clp((tt-ti+G.up[1])/G.up[1],0,1);return b>0?[lerp(top[0],SHQ[0]+16,b),lerp(top[1],SHQ[1],b*b)]:[lerp(p0[0],top[0],a),lerp(p0[1],top[1],a)]},q=(t-T0)/G.up[0];RAM.sillage(X,vu,q,G.up[0],i+1);acornQ(X,...versLui(th,t,p,[SHQ[0]+16,SHQ[1]]),1.6,t*5+i,dn>0?.5+.5*dn:.3)}   /* un gland se détache de la ramure, monte, retombe sur le bouclier */
        if(d>=0&&d<.6&&th.res==='miss'){if(d<HITG){const p=hitGlide([SHQ[0]+16,SHQ[1]],d);acornQ(X,p[0],p[1],1.6,t*5+i,1)}missFx(X,[SHQ[0]+16,SHQ[1]],d,cols,70+i)}
        else if(d>=0&&d<.6){shieldHit(X,d);impactV(X,[SHQ[0]+16,SHQ[1]],d,cols,70+i);eclats(X,SHQ[0]+16,SHQ[1],d,18,['#3a2a16','#5a4126','#1f160d',VE[2]],260,80+i,VY+2)}}}
    if(TB.la(gr))TB.dessine(gr,t,CR.top,1);else if(gr&&gr.sp==='boule'){const u=gr.u;let B=ballAt(u,CR.top);
      /* sans dôme, la boule va droit sur le Veilleur, le touche à l'heure du coup et ressort de l'autre côté ; dôme brisé, elle lui tombe dessus et continue. k : ce que le dôme la porte encore */
      const ps=S.th.find(x=>x.k==='pass'&&(!x.res||x.res==='miss')),rate=ps&&ps.res==='miss',h=rate?t-ps.mT-(ps.vu?TENIR.chute:0):-1,corps=[VX+26,VY-34];
      if(rate&&ps.vu){const f=Math.pow(clp((t-ps.mT)/TENIR.chute,0,1),2)*(1-E3(h/.28));B.p=[lerp(B.p[0],corps[0],f),lerp(B.p[1],corps[1],f)]}
      else if(ps&&B.pass){const k=!rate&&S.held?E3((t-S.pressT)/.13):0,p=droit(u);B.p=[lerp(p[0],B.p[0],k),lerp(p[1],B.p[1],k)]}
      if(h>=0)impactV(X,[VX+8,VY-70],h,[VE[3],'#c33',BK[2]],85);
      B=orb(B,u);if(B.r>1){const sag=(1-B.tether)*90,m2=[(CR.top[0]+B.p[0])/2,Math.max(CR.top[1],B.p[1]-B.r)+sag-20],Q=[];for(let j=0;j<=16;j++)Q.push(bz2(CR.top,m2,[B.p[0],B.p[1]-B.r],j/16));chain(X,B.p[0]<VX+40&&TB.survol(CR.top,[B.p[0],B.p[1]-B.r])||Q,.3+.4*B.tether,u*6)}
      ballDraw(B.p[0],B.air?B.p[1]+B.r*.3:B.p[1],B.r,-B.p[0]/BR,t);}
    for(const a of AC)if(!a.der)a.fn()}
  /* le Veilleur, puis l'aide de geste, puis le contre */
  if(play)BRU.peint(t,1,CR);const L=drawHero(t);if(play)BRU.peint(t,0,CR);
  if(play&&TB.la(gr))TB.dessine(gr,t,CR.top,0);if(play){drawGesture(t)}
  if(ko)ctrDraw({kind:'ult',u:ku,top:CR.top},L,ch,feet,t);
  else if(S.cfx&&S.mode==='play'&&!CTR2[S.cfx.kind]&&S.cfx.kind!=='boule'&&S.cfx.kind!=='brume'){const u=t-S.cfx.t0;if(u>=0&&(S.cfx.kind==='rage'||u<=S.cfx.len))ctrDraw({kind:S.cfx.kind,u,top:CR.top,rg:S.cfx.ser.rage,head:CR.head},L,ch,feet,t)}
  if(S.renvoi&&S.mode==='play'){const u=t-S.renvoi.t0;if(u>=0&&u<=P2.fx.len.boule)ctrDraw({kind:'boule',u,top:CR.top,head:CR.head},L,ch,feet,t)}
  if(CN){const H_=CN.K.hits();CN.K.over(X,CN.u,L,CN.cf);H_.forEach(([h,p,k],j)=>LB.impact.draw(X,CN.u-h,p,k,j));
    }
  X.restore();return L}
return{ENT2,draw,mk,bmp,GY,CXc,IDLE,PO,lp,loc,ctrTime,ctrHits:k=>CTR2[k]?CTR2[k].hits():null,veilK:t=>{const R=rageOf2(t);return R?Math.min(1,R.vk):0}}})();   /* veilK : la nuit d'une rage (drawScene : la lueur verte de rage s'éteint dessous, comme sur la planche c3-rages) */
