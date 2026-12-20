/* Planche « sorts restants » · C2, phase I (la Voix, salle des miroirs). Glissé dans l'IIFE du vrai Chapitre II : Avant = jeu actuel, Après = ces fonctions.
   Les éclats de miroir se dessinent comme le grand miroir et la salle (décors PR 384) : du verre peint en aplats, pas un losange arc-en-ciel dans un halo.
   - l'éclat : une lame de verre à trois faces (tranche sombre, face aux tons du grand miroir, facette tournée vers la lune), liseré clair ; le reflet violet de la Voix sur une facette ;
     le danger est porté par l'éclat lui-même : son fil s'allume en violet de la queue à la pointe pendant qu'il vise, un éclat taillé à la pointe quand il part ; plus de halo ;
   - le vol : l'éclat sort du miroir en tournoyant, se pose, vise ; il part avec un sillage taillé (deux aplats effilés et trois paillettes), plus de trait ni de lueur ;
   - esquivé : il ne s'efface plus sur place, il file et plonge dans l'eau devant le Veilleur (là où le plouf existant se produit) ;
   - le miroir qui éclate : des fêlures qui courent du centre et culminent à l'éclatement (plus de traits blancs dans un halo violet), puis des morceaux de verre taillés qui retombent (plus de points ronds) ;
   - les miroirs de la salle et les éclats qui tournent autour de la Voix : même verre (option « Miroirs de la salle » pour comparer) ; le miroir traversé par la danse se teinte de violet au lieu d'un halo.
   Aucune durée, aucune position de jeu, aucune fenêtre ne change. Réglages dans VDT. */
const VDT={verre:['#0e2f38','#25666c','#5fa6a4','#a6e3cc','#e4fff4'],tranche:'#06161c',voix:['#3a2a66','#7a5ab0','#c9a2ff','#f1e6ff'],
  lame:[[0,-1.3],[.44,-.22],[.22,.72],[-.06,1.05],[-.4,.3],[-.3,-.38]],          /* contour de l'éclat (pointe en haut), en unités de taille */
  unite:1.3,vrille:7,                                                           /* taille de l'éclat ; tours (rad) de vrille à la sortie du miroir */
  sillage:{long:3.1,large:.3,paillettes:3},                                      /* sillage : longueur et largeur (en tailles) */
  plonge:{dx:58,dur:.3},                                                         /* esquivé : plonge devant le Veilleur (dx depuis le point visé), en dur s (= le plouf du jeu) */
  bris:{n:14,v:230,g:420,vie:.95,miroir:[5,11]},                                 /* morceaux d'un miroir qui éclate */
  felure:[[[0,0],[6,-14],[2,-26],[9,-38]],[[0,0],[13,-3],[22,-10],[34,-8]],[[0,0],[9,11],[12,24],[20,34]],[[0,0],[-11,7],[-24,12],[-30,22]],[[0,0],[-10,-9],[-17,-22],[-28,-26]]],
  salle:{a:[.42,.16,.2,.14,.5]}};                                                 /* miroirs de la salle : alpha tranche, face, facette, reflet, liseré */
const VD={on:true,garde:true,salle:true,B:[]};
function vdP(P,col,k){k=k||1;ctx.fillStyle=col;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0]*k,p[1]*k):ctx.moveTo(p[0]*k,p[1]*k));ctx.closePath();ctx.fill()}
function vdL(P,col,w,k){k=k||1;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0]*k,p[1]*k):ctx.moveTo(p[0]*k,p[1]*k));ctx.stroke()}
/* l'éclat, dans son repère (pointe vers -y) ; u = taille ; fil = 0..1 le tranchant s'allume (queue vers pointe) */
VD.lame=function(u,fil){const T=VDT,L=T.lame,V=T.verre;
  vdL(L.concat([L[0]]),T.tranche,3.2,u);vdP(L.map(p=>[p[0]+.1,p[1]+.11]),T.tranche,u);vdP(L,V[2],u);
  vdP([L[0],L[5],L[4],L[3],[.03,.12]],V[3],u);vdP([L[0],L[5],[-.02,-.3]],V[4],u);                 /* facettes tournées vers la lune */
  vdP([L[1],L[2],[.05,.2]],T.voix[fil>0?1:0],u);vdP([L[2],L[3],[.03,.12],[.05,.2]],V[1],u);       /* le reflet de la Voix, la facette dans l'ombre */
  vdL([L[4],L[5],L[0]],V[4],1.2,u);
  if(fil>0){const a=L[2],b=L[1],c=L[0],q=Math.min(1,fil)*2,P=[a,q<1?[lerp(a[0],b[0],q),lerp(a[1],b[1],q)]:b];if(q>1)P.push([lerp(b[0],c[0],q-1),lerp(b[1],c[1],q-1)]);
    vdL(P,T.voix[2],2,u);vdL(P,T.voix[3],.8,u);
    if(fil>=1){const e=u*.34,g=e*.22,y=c[1]*u;vdP([[0,y-e],[g,y-g],[e,y],[g,y+g],[0,y+e],[-g,y+g],[-e,y],[-g,y-g]],T.voix[3])}}};
/* l'éclat du sort, déjà placé et tourné par le jeu (pointe vers le Veilleur) */
VD.dard=function(th,s){const T=VDT,u=s*T.unite,parti=gt>=th.tl;
  if(th.fly&&!parti){const kf=clamp((gt-th.t0)/th.fd,0,1);ctx.rotate((1-kf)*(1-kf)*T.vrille*(th.fi%2?-1:1))}   /* sort du miroir en vrille, se pose */
  if(parti&&!(th.done&&th.res==='hit')){const Z=T.sillage,p=clamp((gt-th.tl)/(th.ti-th.tl),0,1),l=u*(1+Z.long*Math.min(1,p*1.6)),w=u*Z.large;
    vdP([[-w,u*.5],[w*.8,u*.6],[0,l]],'rgba(95,166,164,.42)');vdP([[-w*.5,u*.5],[w*.2,u*.6],[-w*.2,l*.78]],'rgba(228,255,244,.62)');
    for(let i=0;i<Z.paillettes;i++){const q=((gt*2.6+i/Z.paillettes+th.fi*.37)%1),y=u*.8+(l-u*.4)*q,x=(i%2?1:-1)*w*(1.1+q),e=2.6*(1-q);vdP([[x,y-e],[x+e*.6,y],[x,y+e],[x-e*.6,y]],'rgba(228,255,244,'+(.8*(1-q))+')')}}
  VD.lame(u,parti?1:(th.vk||0))};
/* esquivé : l'éclat file et plonge dans l'eau devant le Veilleur */
VD.plonge=function(th,o,tx,ty){const Z=VDT.plonge;if(th.vp==null){const p=clamp((th.okT-th.tl)/(th.ti-th.tl),0,1);th.vp=[lerp(o.x,tx,ein(p)),lerp(o.y,ty,ein(p))];th.vlx=tx+Z.dx}
  const u=clamp((gt-th.okT)/Z.dur,0,1),x=lerp(th.vp[0],th.vlx,u),y=lerp(th.vp[1],GY+3,u*u);
  return{x,y,a:u<1?1:0,ang:Math.atan2((GY+3-th.vp[1])*2*u+1e-3,th.vlx-th.vp[0])}};
/* morceaux de verre d'un miroir qui éclate */
VD.casse=function(x,y,n,v){let s=(x*13+y*7|0)+11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<(n||VDT.bris.n);i++)VD.B.push({x,y,t:gt,a:r()*Math.PI*2,v:(v||VDT.bris.v)*(.35+r()*.65),s:VDT.bris.miroir[0]+r()*(VDT.bris.miroir[1]-VDT.bris.miroir[0]),w:(r()-.5)*14,c:i%4})};
VD.morceaux=function(){const Z=VDT.bris,V=VDT.verre;VD.B=VD.B.filter(q=>gt-q.t<Z.vie&&gt>=q.t);
  for(const q of VD.B){const u=gt-q.t,x=q.x+Math.cos(q.a)*q.v*u*(1-.45*u),y=q.y+Math.sin(q.a)*q.v*u*(1-.45*u)+Z.g*u*u;if(y>GY+2)continue;
    ctx.save();ctx.globalAlpha*=clamp((Z.vie-u)/.25,0,1);ctx.translate(x,y);ctx.rotate(q.a+q.w*u);const s=q.s*(1-.3*u),P=[[0,-s],[s*.55,s*.5],[-s*.5,s*.35]];
    vdP(P.map(p=>[p[0]+1,p[1]+1.2]),VDT.tranche);vdP(P,q.c===3?VDT.voix[1]:V[1+q.c]);vdP([P[0],P[2],[0,s*.1]],V[3]);vdL([P[2],P[0]],V[4],1);ctx.restore()}};
/* fêlures d'un miroir qui va éclater : elles courent du centre et culminent à l'éclatement */
VD.felures=function(x,y,k){if(k<=0)return;const T=VDT;ctx.save();ctx.translate(x,y);
  T.felure.forEach((F,i)=>{const q=clamp(k*1.25-i*.06,0,1)*(F.length-1),P=[F[0]];for(let j=1;j<F.length;j++){const w=clamp(q-(j-1),0,1);if(w<=0)break;P.push([lerp(F[j-1][0],F[j][0],w),lerp(F[j-1][1],F[j][1],w)])}
    if(P.length<2)return;vdL(P,T.tranche,3.2);vdL(P,T.voix[1],1.8);vdL(P,T.verre[4],.9);
    if(q>1.4){const a=F[1],b=F[2],w=clamp(q-1.4,0,1),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],e=[m[0]+(b[1]-a[1])*.5*w,m[1]-(b[0]-a[0])*.5*w];vdL([m,e],T.tranche,2.4);vdL([m,e],T.verre[4],.8)}});
  const e=5*k;vdP([[0,-e],[e*.7,0],[0,e],[-e*.7,0]],T.voix[2]);ctx.restore()};
/* un miroir de la salle, dans son repère (taille s) */
VD.FORME=[[0,-1],[.62,-.15],[.28,.8],[-.3,.62],[-.55,.05]];
VD.miroir=function(s){const F=VD.FORME,A=VDT.salle.a;
  vdP(F.map(p=>[p[0]+.06,p[1]+.08]),'rgba(6,22,28,'+A[0]+')',s);vdP(F,'rgba(95,166,164,'+A[1]+')',s);
  vdP([F[0],F[4],F[3],[.02,.12]],'rgba(166,227,204,'+A[2]+')',s);vdP([[-.2,-.62],[.02,-.78],[-.22,.5],[-.4,.36]],'rgba(228,255,244,'+A[3]+')',s);
  vdL([F[3],F[4],F[0]],'rgba(228,255,244,'+A[4]+')',1.2,s);vdL([F[0],F[1],F[2]],'rgba(6,22,28,.4)',1,s)};
/* le miroir traversé par la danse (ou qui va l'être) se teinte de violet : remplace le halo et l'ovale */
VD.allume=function(si,m,a){if(a<=0)return;const s=SHARDS[si],F=VD.salle?VD.FORME:[[0,-1],[.6,0],[.1,.8],[-.5,.1]];ctx.save();ctx.globalAlpha*=a;ctx.translate(m.x,m.y);ctx.rotate(s.r+rt*s.v);
  vdP(F,'rgba(122,90,176,.55)',s.s);vdP([F[0],F[F.length-1],[.02,.1]],'rgba(201,162,255,.5)',s.s);vdL(F.concat([F[0]]),VDT.voix[3],1.6,s.s);ctx.restore()};
/* éclats qui tournent autour de la Voix */
VD.petit=function(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a*1.5);VD.lame(s*.8,0);ctx.restore()};
window.__vd=VD;
/* comparateur (planche seule) : entrée en phase I affichée (id interne 2), sorts forcés par VD.force */
{const f=n=>()=>{S.threats.length=0;VD.force=n;S.nextAt=gt};
VD.cfg={titre:"C2 · Phase I · la Voix",opts:[['salle','Miroirs de la salle']],
  pret:()=>S.mode==='play'&&S.phase===2&&!S.paused,
  pas:()=>{if(S.mode==='menu')startRun('normal',true);else if(S.phase!==2)jumpPhase(1);else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false},
  calme:()=>!S.pat&&!S.cnt&&!S.threats.length,
  soin:()=>{S.hp=S.hpMax;S.bossHp=S.bossMax},
  tenir:()=>{S.nextAt=gt+99},reprise:()=>{S.nextAt=gt+1.2},
  sorts:[['pluie',"Pluie d'éclats",f('rain')],['danse','Danse des miroirs',f('dance')],['echos','Rage · échos brisés',f('echo')]]}}
