/* ---------- l'image de la phase II (planche docs/planches/c4-p2-da.html) : même déroulé, tout est tiré de S.g (32-p2-logic.js) ---------- */
const FD2=LB.foudre.make('255,232,170');   /* foudre d'or des contres de rage : la lumière de la lanterne */
/* le Veilleur : une pose à la fois, d'après ce que fait le joueur */
function etatP2(T){const G=S.g,{S01}=O2,v={pose:'idle',k:1,o:{},bloc:-1,dome:0,x:VX},p=S.pl,s=scene(),t=s?heureP2(s):0,D=P2T.geste;
  if(S.hp<=0)return Object.assign(v,{pose:'fall',k:T-S.t0});
  if(s&&s.k==='entree')return SE4.ENT2.heros(v,t);
  const h=T-G.touche;if(h<.6){const k=1-S01(h,0,.6);v.pose='hurt';v.k=k;v.x=VX-P2T.recul*k;return v}
  if(T-G.garde<.6&&(p.s==='act'||p.s==='ready'||T-G.garde<LB.hero.dur('block').act)){v.pose='block';v.k=S01(T,G.garde,D.leve);v.bloc=T-G.garde}
  if(T-G.lache<D.cast)v.pose='cast';
  for(const a of G.act){const d=T-a.t0;if(a.k==='saut'){const u=d/P2T.saut[0];if(u<1){v.pose='idle';v.k=1;v.o={dy:-P2T.saut[1]*Math.sin(Math.PI*u),rot:-.07*Math.sin(TAU*u)}}}
    else if(a.rel==null){v.pose='hold';v.k=1}
    if(a.k==='tenir')v.dome=Math.max(v.dome,LB.domeAlpha(d)*(a.rel==null?1:1-S01(T,a.rel,.22)))}
  if(s&&s.c){const Tc=s.c.t,Th=s.th,k=s.c.k;let q=null;
    if(k==='lance'&&t>Tc&&t<Th+.5)q=['counter',es(S01(t,Tc,.14))*(1-es(S01(t,Th+.2,.3)))];
    else if((k==='couronne'||k==='eclats')&&t>Tc&&t<Th+.5)q=['raise',es(S01(t,Tc,.25))*(1-es(S01(t,Th+.2,.3)))];
    else if(k==='orbe'&&t>Tc&&t<Th+.2)q=['cast',1];
    else if(k==='talon'&&t>Tc&&t<Tc+.3)q=['raise',es(S01(t,Tc,.2))*(1-S01(t,Tc+.22,.08))];
    else if((k==='foudre'||k==='fin')&&t>Tc&&t<Th+1)q=['raise',es(S01(t,Tc,.4))*(1-es(S01(t,Th+.6,.4)))];
    if(q&&v.pose==='idle'){v.pose=q[0];v.k=q[1]}}
  return v}
/* les signes au sol, les lames et les ondes d'une scène ; dev : ce qui passe devant les personnages */
function coupsP2(c,s,t,T,st,nuit,dev){const G=S.g,{S01}=O2,fl=VY+8,part=s.part;
  for(const b of s.b){const U=b.t,k=b.k,u=t-U;if(u<-3||u>2.4)continue;
    if(k==='estoc'||k==='ras'||k==='taille'){const d=P2S[k].a,p=S01(t,U-(b.long||0)-d,d),a=1-S01(t,U,.3);
      if(part===1){if(k==='estoc')SO4.ombreLame(c,p,a);else if(k==='ras')SO4.ombreArc(c,p,a);else SO4.flaque(c,p,a)}
      else if(p>0){const leve=S01(t,U,.06)*(1-S01(t,U+.06,.3)),a2=1-S01(t,U+.2,.35);
        if(k==='ras')SO4.ombreArc(c,p,a2,1);else if(k==='taille')SO4.flaque(c,p,a2,1,b.big,leve);
        else if(a2>0){c.save();c.globalAlpha=a2;if(nuit>0)SO4.etire(c,nuit);SO4.givreOmbre(c,p,leve);c.restore()}}}
    if(k==='ras'){const x=S01(t,U-.13,.26),a=t>U-.13?1-S01(t,U+.16,.45):0;if(a>0){SO4.fauche(c,x,a,false);if(x>.5)dev.push(()=>SO4.fauche(c,x,a,true))}dev.push(()=>SO4.eclats(c,VX-20,VY+2,u-.13,{n:10,v:200,s:6,seed:17,sol:fl,a0:-2.9,da:1.2}))}
    if(k==='onde'){const w=(t-(U-P2T.onde))/P2T.onde,o={h:s.k==='ultime'?1.35:1};if(w>0&&w<1.3){SO4.onde(c,w,false,o);dev.push(()=>SO4.onde(c,w,true,o))}dev.push(()=>SO4.eclats(c,P2G.motte[0]-40,VY-4,w*P2T.onde,{n:12,v:260,s:8,seed:23,sol:fl}))}
    if(k==='rsaut'){const w=(t-(U-P2S.rsaut.a))/P2S.rsaut.a,o={O:[VX,VY+6],R:rondeR(s,U)-10,inv:1,tour:1};if(w>0&&w<1.25){SO4.onde(c,w,false,o);dev.push(()=>SO4.onde(c,w,true,o))}}
    if(k==='ombre'){const act=LB.hero.dur('dodge').act,f=U-act,pied=P2G.boule[0]-6,B=G.act.find(a=>a.k==='boule'&&a.n===b.n),w=B?es((T-B.t0)/.3):0,x=t<f?lerp(648,pied,es((t-(U-P2S.ombre.a))/(P2S.ombre.a-act))):lerp(pied,VX,cl((t-f)/act)),a=S01(t,U-P2S.ombre.a,.25)*(1-S01(t,B?f:U,B?.06:.3)),rel=B&&B.rel!=null;
      /* elle rampe jusque sous la boule et y monte tout entière ; relâché trop tôt, elle continue vers lui */
      if(a>0&&!(rel&&b.res==='ok'))SE4.rampe(c,x,a,w>0&&!rel?lerp(x-200,P2G.boule[0]-14,w):null);
      if(w>0&&!rel&&t<f+.06)dev.push(()=>SO4.colonne(c,T,w,1-S01(t,f-.25,.29)))}
    if(k==='leurre'&&b.eclat==null||k==='leurre'&&!b.eclat){if(part===2){const d=P2S.leurre.a,a=S01(t,U-d-.35,.35)*(1-S01(t,U+.1,.3));SO4.ombreLaissee(c,S01(t,U-d,d),a,S01(t,U,.06)*(1-S01(t,U+.06,.3)),120*es(S01(t,U-d-.35,.4)))}}
    if(k==='leurre'&&part===2&&b.res!=='renvoye')dev.push(()=>SO4.eclats(c,P2G.lame[0],P2G.lame[1],u,{n:12,v:220,s:7,seed:29,sol:fl}))}}
/* d'où part un éclat renvoyé : la vitre visée, ou l'éclat de la rosace au sol */
const sourceP2=b=>b.v!=null?P2D.PANES[b.v].c:[P2D.SOL[P2D.VISE].p.x,P2D.SOL[P2D.VISE].p.y];
/* la grande taille pèse sur le dôme : contact, puis de petits éclats jusqu'à ce que sa glace cède */
function racleP2(c,t,b,sol){const e=t-b.t+b.long,P=[VX+104,VY-90];SO4.choc(c,e,P);SO4.eclats(c,P[0],P[1],e,{n:8,v:220,s:6,seed:51,a0:-2.4,da:2.2,sol,vie:.6});
  for(let i=1;i<6;i++)SO4.eclats(c,P[0]-2*i,P[1]+3*i,e-i*.1,{n:3+(i>3?2:0),v:150+20*i,s:4+i*.5,seed:51+i,a0:-2.2,da:2.4,sol,vie:.5})}
/* les chocs, au premier plan ; un coup arrêté ou reçu casse au même endroit */
function chocsP2(c,s,t){const {S01}=O2,fl=VY+8,B=P2G.bouclier,X=(u,p,o)=>SO4.eclats(c,p[0],p[1],u,Object.assign({a0:-1.9,da:2.6,sol:fl},o));
  for(const b of s.b){const U=b.t,u=t-U,k=b.k;if(u<-1.6||u>1.2)continue;
    if(k==='estoc'){SO4.choc(c,u,[B[0]+26,B[1]-8]);X(u,[B[0]+30,B[1]-8],{n:12,v:240,s:7,seed:11})}
    else if(k==='taille'){if(b.long)racleP2(c,t,b,fl);SO4.choc(c,u,[VX+104,VY-88]);X(u,[VX+100,VY-90],{n:b.big?34:22,v:b.big?420:320,s:b.big?14:10,seed:13,a0:-2.7,da:2.9,vie:1})}
    else if(k==='rtap'){SO4.choc(c,u,[B[0]+22,B[1]]);X(u,[B[0]+26,B[1]],{n:9,v:200,s:6,seed:43})}
    else if(k==='leurre'&&b.v!=null&&b.res!=='renvoye')X(u,sourceP2(b),{n:14,v:150,s:6,seed:31,a0:0,da:TAU,sol:VY+4,vie:.9});
    else if(k==='retour'){const A=sourceP2(b.src),d=(t-b.de)/(U-b.de),Z=[VX+70,VY-70];if(d>0&&d<1){const q=es(d);SO4.glacon(c,lerp(A[0],Z[0],q),lerp(A[1],Z[1],q)-50*Math.sin(Math.PI*q),t*7,16+20*q)}SO4.choc(c,u,Z);X(u,Z,{n:12,v:220,s:7,seed:37,a0:0,da:TAU,sol:VY+6})}
    else if(k==='renvoi'){const P=sourceP2(b),z=b.v!=null?6:30,t0=U-P2S.renvoi.a-.22,d=(t-t0)/.22,e=(t-(U-.16))/.16;
      if(d>0&&d<1)SO4.glacon(c,lerp(B[0]+30,P[0],d),lerp(B[1]-8,P[1],d)-30*Math.sin(Math.PI*d),t*12,13);
      if(e>0&&e<1)SO4.glacon(c,lerp(P[0],B[0]+22,e),lerp(P[1],B[1]+z,e),Math.atan2(B[1]-P[1],B[0]-P[0]),20+26*e);
      SO4.choc(c,u,[B[0]+24,B[1]+z]);X(u,[B[0]+26,B[1]+10],{n:10,v:220,s:6,seed:19})}}}
/* les douze reflets de la rage 1, à leur place ; réussie, ils tombent en éclats */
function rondeP2(s,t,T){const {S01}=O2,D=P2T.r1.part,L=[],mort=s.th!=null&&t>s.th?t-s.th-.1:0;if(!s.repris&&t<D-.05||mort>2.2)return L;
  const e=mort>.6?null:SO4.reflet(0,'idle',1,T,0);let jf=-1,k=0,U=0;
  for(const b of s.b)if(b.k==='rtap'&&t>b.t-P2S.rtap.a&&t<b.t+.45){jf=frappeur(s,b);U=b.t;k=S01(t,b.t-P2S.rtap.a,P2S.rtap.a)}
  const f=jf<0?null:SO4.reflet(1,t>U-.14?'counter':'idle',es(S01(t,U-.14,.14))*(1-S01(t,U+.15,.3)),T,t<U?es(k):1-S01(t,U,.3));
  for(let j=0;j<12;j++){const a=s.repris||t>P2T.r1.h1?null:RON.arrive(s,j,t),u=a?a.u:1;if(u<=0)continue;const q=a||RON.reflet(s,j,mort?s.th:t),V=P2D.PANES[P2D.RONDE[j]],P=V.c,o={j,e,z:u*q.z,f:q.f,vit:mort?0:RON.vit(t),flip:q.flip,x:lerp(P[0],q.x,u),y:lerp(P[1],q.y,u)-60*Math.sin(Math.PI*u)*(1-u),s:lerp(.26,q.s,u),a:lerp(.5,.86,u),rot:(1-u)*(V.a+Math.PI/2),mort};
    if(j===jf){const z=es(k)*(1-es(S01(t,U+.2,.25)));o.x=lerp(o.x,VX+136,z);o.y=lerp(o.y,VY+8,z);o.s=lerp(o.s,.9,z);o.e=f;o.flip=true;o.net=true}
    if(t>P2T.r1.h1-P2T.r1.tenue[S.dk]&&t<P2T.r1.h1)o.x+=Math.sin(t*14+j*2)*1.6;   /* pendant la tenue, la ronde presse le dôme */
    o.dev=o.z>0||j===jf;L.push(o)}
  return L.sort((a,b)=>a.y-b.y)}
const refletP2=(c,q)=>q.mort>0?SO4.refletBrise(c,q,q.mort):RON.poser(c,q);
/* la rosace entière : reflets, vitres visées, vitres allumées par le contre */
function rosaceP2(c,v,T,vu){const {S01}=O2,G=S.g,o={vu,pose:v.pose==='fall'?'idle':v.pose,k:v.pose==='fall'?1:v.k,vise:[],feu:[],fend:S01(T,G.tS+.02,.3)};
  for(const s of G.sc){const t=heureP2(s);for(const b of s.b){const U=b.t;if(b.v==null)continue;
      if(b.k==='leurre'){const d=P2S.leurre.a,k=S01(t,U-d,d);if(t>U-d)o.vise.push({i:b.v,k:t<U?k:1,a:t<U?lerp(.4,1,k):1-.8*S01(t,U,3),w:t<U?es(k):1-S01(t,U,.25),trou:t>=U?1-S01(t,U+.6,2):0})}
      else{const a=U-P2S.renvoi.a,k=S01(t,a,P2S.renvoi.a-.16);if(t>a)o.vise.push({i:b.v,k,a:t<U?1:1-.8*S01(t,U,2),w:t<U-.16?es(k):1-S01(t,U-.16,.2),trou:t>U-.16?1-S01(t,U+.4,1.5):0})}}
    if(s.k==='entree'){o.dx=0;o.cache=P2D.PANES.map((q,i)=>1-S01(v.x,40+((i*5)%13)*12,60))}
    if(s.k==='rage1'){o.cache=P2D.PANES.map(()=>0);const z=s.rate&&s.b.every(finiP2)&&s!==scene();P2D.RONDE.forEach((i,j)=>{o.cache[i]=z?0:s.repris||t>P2T.r1.h1?1:S01(t,RON.arrive(s,j,t).t0,.2)})}
    if(s.c&&s.c.k==='couronne')P2D.RONDE.forEach((i,j)=>o.feu.push([i,S01(t,s.c.t+.12+j*.04,.14)*(1-S01(t,s.th+.15,.5))]))}
  P2D.rosace(c,T,o)}
/* les éclats de la rosace au sol s'allument : en cascade à la rage 2 et à l'ultime, seuls pour un leurre ou un renvoi, ambre au contre */
function lueursP2(c){const {S01}=O2,N=P2D.SOL.length,f=(d,w)=>d>0&&d<w?Math.sin(Math.PI*d/w):0;for(const s of S.g.sc){if(s.part!==2)continue;const t=heureP2(s),A=new Float32Array(N);
    if(s.k==='rage2')for(const i of [0,2,4]){const d=t-s.b[i].t+1.2;if(d>0&&d<1.1)for(let j=0;j<N;j++)A[j]=Math.max(A[j],f(d-(1-j/N)*.6,.4))}
    if(s.k==='ultime')for(const b of s.b){const d=t-b.t;if(d>0&&d<.9)for(let j=0;j<N;j++)A[j]=Math.max(A[j],f(d-j/N*.45,.35))}
    for(const b of s.b){const m=b.k==='leurre'&&b.eclat?0:b.k==='renvoi'?.16:-1;if(m<0)continue;const a=P2S[b.k].a,k=S01(t,b.t-a,a-m);A[P2D.VISE]=Math.max(A[P2D.VISE],t<b.t-m?es(k):1-S01(t,b.t-m,.2))}
    for(let j=0;j<N;j++)P2D.lueur(c,j,A[j]);
    if(s.c&&s.c.k==='eclats')P2D.SOURCE.forEach((i,j)=>P2D.lueur(c,i,S01(t,s.c.t+.12+j*.05,.14)*(1-S01(t,s.th+.15,.5)),1))}}
/* les contres : la lumière prend le chemin que la figure lui a ouvert */
function contreP2(c,s,t,L,hw){if(!s.c)return;const {S01}=O2,Tc=s.c.t,k=s.c.k,Th=s.th,e=t-Th,CU=P2G.cuirasse,M=P2G.motte;if(t<Tc)return;
  if(k==='lance'){const u=S01(t,Tc+.12,Th-Tc-.12);if(e<0)SO4.lance(c,[VX+96,VY-70],CU,u);SO4.touche(c,e,CU,1,1)}
  else if(k==='couronne'){const R=Th-.24,o=[P2G.RO.x,P2G.RO.y];if(t>R)P2D.RONDE.forEach(i=>SO4.rayon(c,P2D.PANES[i].c,hw,S01(t,R,.2),1-S01(t,Th+.05,.3)));if(t>Tc+.1&&t<R)SO4.rayon(c,L,o,S01(t,Tc+.1,.12),1-S01(t,R-.15,.15));SO4.touche(c,e,hw,1,2)}
  else if(k==='eclats'){const R=Th-.24;if(t>R)P2D.SOURCE.forEach(i=>SO4.rayon(c,[P2D.SOL[i].p.x,P2D.SOL[i].p.y-4],CU,S01(t,R,.2),1-S01(t,Th+.05,.3)));SO4.touche(c,e,CU,1,3)}
  else if(k==='orbe'){const l=Tc+.25,A=[L[0],L[1]-26];if(t<l){const q=S01(t,Tc,.25);SO4.orbe(c,L[0],L[1]-26*es(q),4+12*q)}
    else if(e<0){const at=u=>{const q=1-u,x=(A[0]+hw[0])/2,y=Math.min(A[1],hw[1])-150;return[q*q*A[0]+2*q*u*x+u*u*hw[0],q*q*A[1]+2*q*u*y+u*u*hw[1]]},u=S01(t,l,Th-l),p=at(u);LB.fx.ruban(c,v=>at(v)[0],v=>at(v)[1],Math.max(0,u-.34),u,1,gt,LB.fx.RUBAN.or);SO4.orbe(c,p[0],p[1],16)}
    SO4.touche(c,e,hw,1,4);if(e>0&&e<.6){const g=c.globalAlpha;c.globalAlpha=g*(1-e/.6);for(let i=0;i<9;i++){const a=i*.7+.2;SO4.lambeau(c,hw[0]+Math.cos(a)*e*220,hw[1]+Math.sin(a)*e*176+300*e*e,a+e*6,.35)}c.globalAlpha=g}}
  else if(k==='talon'){SO4.touche(c,e,[M[0]-30,M[1]-8],.85,5);SO4.eclats(c,M[0]-20,M[1]-6,e,{n:30,v:460,s:15,seed:47,a0:-2.9,da:2.6,sol:VY+8,vie:1.1})}
  else{const tt=t-Tc,H=P2T.contre[k],p=k==='fin'?CU:hw;if(tt<H+1.6){FD2.charge(c,tt,L,P2T.charge);if(k==='fin')FD2.apotheose(c,tt,H,p,VY);FD2.foudre(c,tt,H,p,k==='fin',VY)}if(k==='fin')SO4.eclats(c,p[0],p[1],e,{n:40,v:520,s:13,seed:53,a0:0,da:TAU,sol:VY+8,vie:1.2,feu:1})}}
/* aide visuelle : la frise commune ; un leurre n'y paraît pas, il n'y a rien à faire */
function friseP2(c){if(S.mode!=='play'||!LB.help.on())return;const s=scene();if(!s||S.g.etat!=='serie')return;const t=heureP2(s),hr=LB.HERO_T.release.min,sg={tenir:'hold',lacher:'rel'};
  LB.cue.track(c,VX,VY-LB.CUE_T.y,s.b.filter(b=>!finiP2(b)&&b.g!=='rien').map(b=>({a:b.t-(b.long||0)-t-(sg[b.g]?hr:0),b:b.t-t,g:sg[b.g]||'tap'})),LB.hero.dur('block').act,S.held)}
function peintP2(c,T){const G=S.g,fixe=LB.motion.reduced(),kx=c.canvas.width/W,X0=P2D.X0,WW=P2D.WW,{S01}=O2;c.setTransform(kx,0,0,kx,0,0);if(!G.pret){c.fillStyle='#000';c.fillRect(X0,0,WW,H);return}
  const nuit=es(G.nuit),v=SE4.FIN2.heros(T-G.tF,etatP2(T)),st=poseP2(),lune=es(S01(T,G.tS+P2T.casse.lune[0]+P2T.casse.eclats,P2T.casse.lune[1])),bris=T-G.tF,U=T-G.tS-P2T.casse.eclats,s1=scene(),t1=s1?heureP2(s1):0,ent=s1&&s1.k==='entree';
  let sh=0;if(!fixe){for(const e of G.sec){const d=T-e[0];if(d<.3)sh+=e[1]*(1-d/.3)*Math.sin(d*60)}sh+=S.shake*.35*Math.sin(T*71);if(!LB.access.get('shake'))sh=0}
  let z=1+.045*es(G.serre);if(bris>=0&&!fixe){z+=SE4.FIN2.zoom(bris);if(LB.access.get('shake'))sh+=SE4.FIN2.sec(bris)*Math.sin(T*71)}
  c.save();TF.cam(c,455,300,fixe);c.translate(455,300);c.scale(z,z);c.translate(sh-455,sh*.5-300);if(ent)SE4.ENT2.cam(c,t1);const vu=ent&&cadreX(c);
  /* la salle */
  P2D.fond(c);SO4.fend(c,SO4.MUR,S01(T,G.tS,.4),2.8);G.fi.forEach((a,i)=>SO4.fend(c,SO4.FISS[i],S01(T,a,.35),i>2?3.4:2.8));P2D.vie(c,T);
  const ronde=[];for(const s of G.sc)if(s.k==='rage1')ronde.push(...rondeP2(s,heureP2(s),T));
  if(s1&&s1.k==='rage1'){const a=(s1.repris?1:es(S01(t1,1.2,1.2)))*(s1.th==null?1:1-S01(t1,s1.th,.25));if(a>0){const e=SO4.reflet(0,'idle',1,T,0),y=P2G.WB;c.save();c.beginPath();c.rect(X0,60,WW,y-60);c.clip();for(const [x,q,f] of [[578,1.5,1],[168,.9,0],[800,1.2,1],[916,1,1]])SO4.poseReflet(c,e,x,y,q,f,.34*a);c.restore()}}
  P2D.clair(c,.75*lune+.25*nuit);
  if(nuit>0){const R=P2G.RO;c.fillStyle='rgba(3,12,40,'+.5*nuit+')';c.fillRect(X0-20,-20,WW+40,H+40);c.save();c.clip(P2D.ROSEP);c.fillStyle='rgba(226,238,247,'+.75*nuit+')';c.beginPath();c.arc(R.x+10,R.y-6,104+8*nuit,0,TAU);c.fill();c.restore();P2D.clair(c,.6*nuit)}
  /* ombres et signes au sol */
  SE4.sol(c);if(v.pose!=='fall')P2D.chaleur(c,v.x+46);
  c.save();c.translate(v.x-VX,0);SO4.ombreVeilleur(c,lune);if(nuit>0){c.globalAlpha=nuit;SO4.etire(c,nuit);SO4.ombreVeilleur(c,1)}c.restore();
  if(ent)SE4.ENT2.ombre(c,t1);
  const dev=[];for(const s of G.sc)coupsP2(c,s,heureP2(s),T,st,nuit,dev);
  for(const s of G.sc)if(s.c&&s.c.k==='talon'){const t=heureP2(s),a=s.c.t+.3;if(t>a)SO4.talon(c,[VX+38,VY+4],S01(t,a,s.th-a),1-S01(t,s.th,.25))}
  /* la rosace : entière, puis en éclats au sol */
  let vole=[];if(U<0)rosaceP2(c,v,T,vu);else vole=P2D.chute(c,U);P2D.pierre(c);
  /* l'anneau : son ombre, et le vent qu'il lève quand il accélère, moitié derrière, moitié devant */
  const vr=s1&&s1.k==='rage1'&&s1.th==null?RON.vit(t1):0,anneau=(H,dos)=>{const R=rondeR(s1,t1)+14;if(dos)ORB.ombre(c,VX,VY,R,.3*vr);ORB.vents(c,VX,VY+4,t1,{n:7,R,H,a:RON.rot(s1,t1),al:vr*.8},dos)};
  if(vr>0)anneau(70,true);for(const q of ronde)if(!q.dev)refletP2(c,q);
  /* la Sentinelle */
  if(G.bl>1)SE4.arrachee(c,T-G.tB);
  if(bris>=0)SE4.FIN2.dessine(c,bris,T);
  else if(ent)SE4.ENT2.dessine(c,t1,T);
  else{SE4.cape(c,T,G.bl);SE4.armure(c,st,G.bl,true);
    if(nuit>0)SE4.nocturne(c,st,G.bl,.72*nuit);
    for(const s of G.sc){const t=heureP2(s);for(const b of s.b){const d=b.t-t;if(d<0)continue;if(b.k==='estoc'||b.k==='leurre'&&s.part===1)SO4.pointeLame(c,st,es(S01(-d,-.8,.6)));if(b.k==='taille')SO4.couperet(c,st,es(S01(-d,-1-(b.long||0),.6)),b.big)}}}
  SE4.PL4.vole(c,G.bl,T-G.tS,T-G.tB);
  /* le Veilleur */
  const o=Object.assign({k:v.k},v.o);if(S.pl.deny>0)o.lanternCol=LB.watcherLanternCol(S.pl);const r=vu&&v.x+90<vu[0]?null:LB.drawWatcher(c,v.x,VY,v.pose,T,o),L=r&&r.lx!=null?[r.lx,r.ly]:[VX+60,VY-140],hw=[P2G.heaume[0],P2G.heaume[1]];
  if(v.bloc>=0)LB.drawBlock(c,VX,VY,v.bloc,.9);if(v.dome>0)LB.drawDome(c,VX,VY,{a:v.dome,t:T});if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,VX,VY,S.pl);
  for(const [f,p] of vole)P2D.eclat(c,f,p);if(U>P2T.casse.pose)lueursP2(c);
  for(const q of ronde)if(q.dev)refletP2(c,q);if(vr>0)anneau(60,false);for(const f of dev)f();
  /* le vortex du tenir : les lambeaux de son ombre se rangent dans la boule ; relâchée, elle éclate (LB.vortex) */
  for(const a of G.act)if(a.k==='boule'&&T>=a.t0+.06){const f=a.T-LB.hero.dur('dodge').act;RON.boule(c,T,{t0:a.t0,tp:Math.max(f,a.t0+.35),tr:a.rel==null?1e9:a.rel,C:P2G.boule})}
  for(const s of G.sc)chocsP2(c,s,heureP2(s));for(const s of G.sc)contreP2(c,s,heureP2(s),L,hw);
  if(T-G.touche<.3)SO4.choc(c,T-G.touche,[VX+22,VY-70]);
  LB.parfait.draw(c);TF.braises(c);c.restore();
  /* premier plan : du décor fixe, il ne suit ni la caméra ni les secousses */
  G4.neigeAir(c,T*.6,0);P2D.avant(c,T,nuit);friseP2(c);
  if(S.mode==='intro'){const E=P2T.entree,X=TXT[2];if(t1<.6){c.fillStyle='rgba(0,0,0,'+(1-es(t1/.6))+')';c.fillRect(X0,0,WW,H)}LB.nomPhase(c,t1-E.titre,X.eye(),X.boss(),CHAPTER.color)}}
