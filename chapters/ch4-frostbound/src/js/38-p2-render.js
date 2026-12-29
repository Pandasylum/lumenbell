/* ---------- l'image de la phase II (planche docs/planches/c4-p2-da.html) : même déroulé, tout est tiré de S.g (32-p2-logic.js) ---------- */
/* le Veilleur : une pose à la fois, d'après ce que fait le joueur */
function etatP2(T){const G=S.g,{S01}=O2,v={pose:'idle',k:1,o:{},bloc:-1,dome:0,x:VX},p=S.pl,s=scene(),t=s?heureP2(s):0,D=P2T.geste;
  if(S.hp<=0)return Object.assign(v,{pose:'chute'});
  if(s&&s.k==='entree')return SE4.ENT2.heros(v,t);
  const h=T-G.touche;if(h<.6){const k=1-S01(h,0,.6);v.pose='hurt';v.k=k;v.x=VX-P2T.recul*k;return v}
  if(T-G.garde<.6&&(p.s==='act'||p.s==='ready'||T-G.garde<LB.hero.dur('block').act)){v.pose='block';v.k=S01(T,G.garde,D.leve);v.bloc=T-G.garde}
  if(T-G.lache<D.cast)v.pose='cast';
  for(const a of G.act){const d=T-a.t0;if(a.k==='saut'){const s=LB.saut(d,...P2T.saut);if(s){if(d<P2T.saut[0]){v.pose='idle';v.k=1;v.o={}}v.o.saut=s}}
    else if(a.rel==null){v.pose='hold';v.k=1}
    if(a.k==='tenir'||a.k==='boule')v.dome=Math.max(v.dome,LB.domeAlpha(d)*(a.rel==null?1:1-S01(T,a.rel,.22)))}
  if(s&&s.c){const Tc=s.c.t,Th=s.th,k=s.c.k;let q=null;
    if(k==='lance'&&t>Tc&&t<Th+.5)q=['counter',es(S01(t,Tc,.14))*(1-es(S01(t,Th+.2,.3)))];
    else if((k==='couronne'||k==='eclats')&&t>Tc&&t<Th+.5)q=['raise',es(S01(t,Tc,.25))*(1-es(S01(t,Th+.2,.3)))];
    else if(k==='orbe'&&t>Tc&&t<Th+.2)q=['cast',1];
    else if(k==='talon'&&t>Tc&&t<Tc+.3)q=['raise',es(S01(t,Tc,.2))*(1-S01(t,Tc+.22,.08))];
    else if((k==='foudre'||k==='fin')&&t>Tc&&t<Th+1)q=['raise',es(S01(t,Tc,.4))*(1-es(S01(t,Th+.6,.4)))];
    if(q&&v.pose==='idle'){v.pose=q[0];v.k=q[1];const D=P2T.tir[k];if(D&&!LB.motion.reduced()&&t>Tc-D[0])v.o.anim=LB.contre.corpsTir(t-Tc+D[0],D[0]+D[1],Th-Tc+D[0])}}
  return v}
/* les signes au sol, les lames et les ondes d'une scène ; dev : ce qui passe devant les personnages */
function coupsP2(c,s,t,T,st,nuit,dev){const {S01}=O2,fl=VY+8,part=s.part;
  for(const b of s.b){const U=b.t,k=b.k,u=t-U;if(u<-3||u>2.4)continue;
    if(k==='estoc'||k==='ras'||k==='taille'){const d=P2S[k].a,p=S01(t,U-(b.long||0)-d,d),a=1-S01(t,U,.3);
      if(part===1){if(k==='estoc')SO4.ombreLame(c,p,a);else if(k==='ras')SO4.ombreArc(c,p,a);else NS2.flaque(c,p,a)}
      else if(p>0){const leve=S01(t,U,.06)*(1-S01(t,U+.06,.3)),a2=1-S01(t,U+.2,.35);
        if(k==='ras')SO4.ombreArc(c,p,a2,1);else if(k==='taille')SO4.flaque(c,p,a2,b.big,leve);
        else if(a2>0){c.save();c.globalAlpha=a2;if(nuit>0)SO4.etire(c,nuit);SO4.givreOmbre(c,p,leve);c.restore()}}}
    if(k==='ras'){const x=S01(t,U-.13,.26),a=t>U-.13?1-S01(t,U+.16,.45):0;if(a>0){SO4.fauche(c,x,a,false);if(x>.5)dev.push(()=>SO4.fauche(c,x,a,true))}dev.push(()=>SO4.eclats(c,VX-20,VY+2,u-.13,{n:10,v:200,s:6,seed:17,sol:fl,a0:-2.9,da:1.2}))}
    if(k==='onde'){const w=(t-(U-P2T.onde))/P2T.onde,o={h:s.k==='ultime'?1.35:1};if(w>0&&w<1.3){SO4.onde(c,w,false,o);dev.push(()=>SO4.onde(c,w,true,o))}dev.push(()=>SO4.eclats(c,P2G.motte[0]-40,VY-4,w*P2T.onde,{n:12,v:260,s:8,seed:23,sol:fl}))}
    if(k==='rsaut'){const w=(t-(U-P2S.rsaut.a))/P2S.rsaut.a,o={O:[VX,VY+6],R:rondeR(s,U)-10,inv:1,tour:1};if(w>0&&w<1.25){SO4.onde(c,w,false,o);dev.push(()=>SO4.onde(c,w,true,o))}}
    if(k==='ombre')VTX4.p2(c,b,s,t,dev);
    if(k==='leurre'&&b.eclat==null||k==='leurre'&&!b.eclat){if(part===2){const d=P2S.leurre.a,a=S01(t,U-d-.35,.35)*(1-S01(t,U+.1,.3));SO4.ombreLaissee(c,S01(t,U-d,d),a,S01(t,U,.06)*(1-S01(t,U+.06,.3)),120*es(S01(t,U-d-.35,.4)))}}
    if(k==='leurre'&&part===2&&b.res!=='renvoye')dev.push(()=>SO4.eclats(c,P2G.lame[0],P2G.lame[1],u,{n:12,v:220,s:7,seed:29,sol:fl}))}}
/* d'où part un éclat renvoyé : la vitre visée, ou l'éclat de la rosace au sol */
const sourceP2=b=>b.v!=null?P2D.PANES[b.v].c:[P2D.SOL[P2D.VISE].p.x,P2D.SOL[P2D.VISE].p.y];
/* tant qu'elle pèse, sa glace râpée passe par-dessus le dôme et retombe derrière lui (LB.flot, comme l'encre et le brame) ; dôme brisé, elle le traverse */
const hz=FEU4.HZ,TAI={D:[.06,.28,.34],filets:13,puces:46,ep:58},FT=LB.flot(VX,VY,LB.DOME_FX.r,TAI.D);
function coulee(c,t,b){const t0=b.t-b.long,t1=b.t,kd=porteC4(b,t>=t1),S0=[VX+132,VY-122],T=FT.fin;if(t<t0||t>t1+T)return;const at=(l,a)=>FT.chemin(S0,l,TAI.ep,a,kd);
  for(let i=0;i<TAI.filets;i++){const pe=.34+.2*hz(i,31),l=hz(i,32);for(let n=0;;n++){const de=t0+pe*(n+hz(i,33))-.1;if(de>t||de>t1-.02)break;const a=t-Math.max(t0,de),P=[];if(a>T+.24)continue;
      for(let j=0;j<=12;j++){const e=a-.22*(1-j/12);if(e<0||e>T)continue;const p=at(l,e);P.push([p[0],p[1],(1.4+4*hz(i,34))*Math.sin(Math.PI*j/12)*Math.min(1,(T-e)*6)])}
      if(P.length>3){FT.lame(c,P,1.6,'rgba(120,196,226,.3)');FT.lame(c,P,.8,'rgba(226,246,252,.8)')}}}
  for(let i=0;i<TAI.puces;i++){const de=t0+(t1-t0)*(i+hz(i,35))/TAI.puces,a=t-de;if(a<0||a>T)continue;const p=at(hz(i,36),a),s=(2.4+4.6*hz(i,37))*Math.min(1,(T-a)*5),r=a*9+i;c.fillStyle=i%3?'#d9f1f8':'#8fcfe4';c.beginPath();c.moveTo(p[0]+Math.cos(r)*s*1.7,p[1]+Math.sin(r)*s*1.7);c.lineTo(p[0]+Math.cos(r+2)*s,p[1]+Math.sin(r+2)*s);c.lineTo(p[0]+Math.cos(r+3.9)*s*.8,p[1]+Math.sin(r+3.9)*s*.8);c.fill()}}
/* la grande taille pèse sur le dôme : contact, puis de petits éclats jusqu'à ce que sa glace cède */
function racleP2(c,t,b,sol,dos){const e=t-b.t+b.long,P=[VX+104,VY-90];if(!dos)return SO4.choc(c,e,P);SO4.eclats(c,P[0],P[1],e,{n:8,v:220,s:6,seed:51,a0:-2.4,da:2.2,sol,vie:.6});
  for(let i=1;i<6;i++)SO4.eclats(c,P[0]-2*i,P[1]+3*i,e-i*.1,{n:3+(i>3?2:0),v:150+20*i,s:4+i*.5,seed:51+i,a0:-2.2,da:2.4,sol,vie:.5})}
/* les chocs ; un coup arrêté ou reçu casse au même endroit. dos : la glace qui éclate passe derrière le Veilleur, sa lanterne reste nette et allumée ; l'étoile du choc est devant */
function chocsP2(c,s,t,dos){const fl=VY+8,B=P2G.bouclier,K=(u,p)=>dos||SO4.choc(c,u,p),X=(u,p,o)=>dos&&SO4.eclats(c,p[0],p[1],u,Object.assign({a0:-1.9,da:2.6,sol:fl},o));
  for(const b of s.b){const U=b.t,u=t-U,k=b.k;if(u<-1.6||u>1.2)continue;
    if(k==='estoc'){K(u,[B[0]+26,B[1]-8]);X(u,[B[0]+30,B[1]-8],{n:12,v:240,s:7,seed:11})}
    else if(k==='taille'&&b.perce){const Q=[VX+8,VY-62],Z=[VX-46,fl];K(u,Q);X(u,Q,{n:16,v:300,s:9,seed:13,a0:Math.PI,da:2.2,vie:1});K(u-.08,Z);X(u-.08,Z,{n:18,v:300,s:11,seed:57,a0:-2,da:2.4,vie:1})}
    else if(k==='taille'){if(b.long){if(!dos)coulee(c,t,b);racleP2(c,t,b,fl,dos)}K(u,[VX+104,VY-88]);X(u,[VX+100,VY-90],{n:b.big?34:22,v:b.big?420:320,s:b.big?14:10,seed:13,a0:-2.7,da:2.9,vie:1})}
    else if(k==='rtap'){K(u,[B[0]+22,B[1]]);X(u,[B[0]+26,B[1]],{n:9,v:200,s:6,seed:43})}
    else if(k==='leurre'&&b.v!=null&&b.res!=='renvoye')X(u,sourceP2(b),{n:14,v:150,s:6,seed:31,a0:0,da:TAU,sol:VY+4,vie:.9});
    else if(k==='retour'){const A=sourceP2(b.src),d=(t-b.de)/(U-b.de),Z=[VX+70,VY-70];if(!dos&&d>0&&d<1)NS2.vol(c,q=>[lerp(A[0],Z[0],q),lerp(A[1],Z[1],q)-50*Math.sin(Math.PI*q)],es(d),9,26+18*es(d),t,t*11);K(u,Z);X(u,Z,{n:12,v:220,s:7,seed:37,a0:0,da:TAU,sol:VY+6})}
    else if(k==='renvoi'){const P=sourceP2(b),z=b.v!=null?6:30,t0=U-P2S.renvoi.a-.22,d=(t-t0)/.22,e=(t-(U-.16))/.16;
      if(!dos&&d>0&&d<1)NS2.vol(c,q=>[lerp(B[0]+30,P[0],q),lerp(B[1]-8,P[1],q)-30*Math.sin(Math.PI*q)],d,6,20,t,t*14);
      if(!dos&&e>0&&e<1)NS2.vol(c,q=>[lerp(P[0],B[0]+22,q),lerp(P[1],B[1]+z,q)],e,11,30+14*e,t);
      K(u,[B[0]+24,B[1]+z]);X(u,[B[0]+26,B[1]+10],{n:10,v:220,s:6,seed:19})}}}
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
function rosaceP2(c,v,T,vu){const {S01}=O2,G=S.g,o={vu,pose:v.pose,k:v.k,vise:[],feu:[],fend:S01(T,G.tS+.02,.3)};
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
function contreP2(c,s,t,L,hw){if(!s.c||t<s.c.t)return;const Tc=s.c.t,k=s.c.k,Th=s.th,CU=P2G.cuirasse;
  if(NS2[k]){NS2[k](c,s,t,Tc,Th,t-Th,...k==='lance'?[L,CU]:k==='eclats'?[CU]:[L,hw]);return}
  }   /* rages et ultime : GC4 et CF4, posés après les autres */
/* aide visuelle : la frise commune ; un leurre y est un éclat creux : ne rien faire */
function friseP2(c){if(S.mode!=='play'||!LB.help.on())return;const s=scene();if(!s||S.g.etat!=='serie')return;const t=heureP2(s),hr=LB.HERO_T.release.min,sg={tenir:'hold',lacher:'rel',rien:'still'};
  LB.cue.track(c,VX,VY-LB.CUE_T.y,s.b.filter(b=>!finiP2(b)).map(b=>({a:b.t-(b.long||0)-t-(sg[b.g]&&b.g!=='rien'?hr:0),b:b.t-t,g:sg[b.g]||'tap'})),LB.hero.dur('block').act,S.held)}
function peintP2(c,T){const G=S.g,fixe=LB.motion.reduced(),kx=c.canvas.width/W,X0=P2D.X0,WW=P2D.WW,{S01}=O2;c.setTransform(kx,0,0,kx,0,0);if(!G.pret){c.fillStyle='#000';c.fillRect(X0,0,WW,H);return}
  const nuit=es(G.nuit),v=SE4.FIN2.heros(T-G.tF,etatP2(T)),st=poseP2(true),lune=es(S01(T,G.tS+P2T.casse.lune[0]+P2T.casse.eclats,P2T.casse.lune[1])),bris=T-G.tF,U=T-G.tS-P2T.casse.eclats,s1=scene(),t1=s1?heureP2(s1):0,ent=s1&&s1.k==='entree';
  let sh=0;if(!fixe){for(const e of G.sec){const d=T-e[0];if(d<.3)sh+=e[1]*(1-d/.3)*Math.sin(d*60)}sh+=S.shake*.35*Math.sin(T*71);if(!LB.access.get('shake'))sh=0}
  CF4.maj(T);GC4.pose2(G,T);SCN4.suis(G,ent?'e2':bris>=-P2T.fin.brise?'f2':null,ent?t1:bris,T);
  let z=1+.045*es(G.serre);if(GC4.on&&!fixe){z*=GC4.z(GC4.k,GC4.u);if(LB.access.get('shake'))sh+=GC4.sec(GC4.k,GC4.u)*.5*Math.sin(T*71)}
  c.save();if(!SCN4.cam(c))TF.cam(c,455,300,fixe);c.translate(455,300);c.scale(z,z);c.translate(sh-455,sh*.5-300);const vu=ent&&cadreX(c);
  /* la salle */
  LUX.note(c);P2D.fond(c);if(GC4.on)GC4.P2.fond(c,T);FS4.trace(c,[[FS4.MUR,S01(T,G.tS+P2T.casse.eclats,.4)],[FS4.CHOC,S01(T,G.tS+GC4_T.lustre.coups[2]-P2T.contre.foudre,.16),2.5],...G.fi.map((a,i)=>[FS4.FISS[i],S01(T,a,.35)])]);
  if(GC4.brise()){FS4.dalles(c,GC4.forge.vif(GC4.u));FS4.breche(c)}P2D.vie(c,T,GC4.on);CF4.sent2.plafond(c,T);
  const ronde=[];for(const s of G.sc)if(s.k==='rage1')ronde.push(...rondeP2(s,heureP2(s),T));
  if(s1&&s1.k==='rage1'){const a=(s1.repris?1:es(S01(t1,1.2,1.2)))*(s1.th==null?1:1-S01(t1,s1.th,.25));if(a>0){const e=SO4.reflet(0,'idle',1,T,0),y=P2G.WB;c.save();c.beginPath();c.rect(X0,60,WW,y-60);c.clip();for(const [x,q,f] of [[578,1.5,1],[168,.9,0],[800,1.2,1],[916,1,1]])SO4.poseReflet(c,e,x,y,q,f,.34*a);c.restore()}}
  P2D.clair(c,.75*lune+.25*nuit);
  if(nuit>0){const R=P2G.RO;c.fillStyle='rgba(3,12,40,'+.5*nuit+')';c.fillRect(X0-20,-20,WW+40,H+40);c.save();c.clip(P2D.ROSEP);c.fillStyle='rgba(226,238,247,'+.75*nuit+')';c.beginPath();c.arc(R.x+10,R.y-6,104+8*nuit,0,TAU);c.fill();c.restore();P2D.clair(c,.6*nuit)}
  /* ombres et signes au sol */
  SE4.sol(c);if(v.pose!=='chute')P2D.chaleur(c,v.x+46);
  c.save();c.translate(v.x-VX,0);SO4.ombreVeilleur(c,lune);if(nuit>0){c.globalAlpha=nuit;SO4.etire(c,nuit);SO4.ombreVeilleur(c,1)}c.restore();
  if(ent)SE4.ENT2.ombre(c,t1);
  const dev=[];for(const s of G.sc)coupsP2(c,s,heureP2(s),T,st,nuit,dev);
  for(const s of G.sc)if(s.c&&s.c.k==='talon'){const t=heureP2(s),a=s.c.t+.3;if(t>a)NS2.talonSol(c,[VX+38,VY+4],S01(t,a,s.th-a),1-S01(t,s.th,.25))}
  /* la rosace : entière, puis en éclats au sol */
  let vole=[];if(U<0)rosaceP2(c,v,T,vu);else vole=P2D.chute(c,U);if(U>P2T.casse.pose)lueursP2(c);/* au sol, donc derrière les jambes */GC4.brise()?FS4.rosace(c):P2D.pierre(c);SCN4.dos(c);
  /* l'anneau : son ombre, et le vent qu'il lève quand il accélère, moitié derrière, moitié devant */
  const vr=s1&&s1.k==='rage1'&&s1.th==null?RON.vit(t1):0,anneau=(H,dos)=>{const R=rondeR(s1,t1)+14;if(dos)ORB.ombre(c,VX,VY,R,.3*vr);ORB.vents(c,VX,VY+4,t1,{n:7,R,H,a:RON.rot(s1,t1),al:vr*.8},dos)};
  for(const f of VTX4.DOS.splice(0))f();if(vr>0)anneau(70,true);for(const q of ronde)if(!q.dev)refletP2(c,q);
  /* la Sentinelle */
  if(GC4.on)GC4.P2.derriere(c,T);if(CF4.est('forge'))CF4.forge.derriere(c,CF4.u);if(G.bl>1)GC4.sol(c,1,z=>SE4.arrachee(z,T-G.tB));
  const corps=(z,f)=>GC4.on?GC4.P2.corps(z,f):f(z);   /* éclairé par le contre, poussé par ses coups */
  if(bris>=0)corps(c,g=>SCN4.eclaire(g,z=>SE4.FIN2.dessine(z,bris,T)));
  else if(ent)SCN4.eclaire(c,z=>SE4.ENT2.dessine(z,t1,T));
  else{for(const s of G.sc)SO4.gelLame(st,s,heureP2(s));corps(c,g=>SCN4.eclaire(g,z=>{SE4.drape(z,st,T,G.bl);SE4.armure(z,st,G.bl,true)}));SE4.effets(c);
    if(nuit>0){SE4.nocturne(c,st,G.bl,.72*nuit);if(st.gl>0){/* dans le noir, la glace garde son éclat : c'est elle qui annonce le coup */c.save();c.globalAlpha*=nuit;c.translate(...SE4.poing(st));c.rotate(st.A);SE4.glaceLame(c,st.A,st.gl);c.restore()}}
    SO4.pointeLame(c,st)}
  GC4.sol(c,0,z=>SE4.PL4.vole(z,G.bl,T-G.tS,T-G.tB));if(CF4.est('forge'))GC4.sol(c,1,z=>CF4.tole.vole(z,CF4.u));if(CF4.est('sent2'))CF4.sent2.derriere(c,CF4.u);
  for(const s of G.sc)chocsP2(c,s,heureP2(s),true);
  /* le Veilleur */
  const o=Object.assign({k:v.k},v.o);if(S.pl.deny>0||S.pl.s==='recover')o.lanternCol=LB.watcherLanternCol(S.pl);const r=vu&&v.x+90<vu[0]?null:LB.drawWatcher(c,v.x,VY,v.pose,T,o),L=r&&r.lx!=null?[r.lx,r.ly]:[VX+60,VY-140],hw=[P2G.heaume[0],P2G.heaume[1]];
  if(v.bloc>=0)LB.drawBlock(c,VX,VY,v.bloc,.9);domeC4(c,VX,VY,v.dome,T);if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,VX,VY,S.pl);
  for(const [f,p] of vole)P2D.eclat(c,f,p);
  for(const q of ronde)if(q.dev)refletP2(c,q);if(vr>0)anneau(60,false);for(const f of dev)f();
  for(const s of G.sc)chocsP2(c,s,heureP2(s));for(const s of G.sc)contreP2(c,s,heureP2(s),L,hw);if(GC4.on&&GC4.u<GC4_T.trace)GC4.P2.devant(c,GC4.u,T,L);if(CF4.est('forge'))CF4.forge.devant(c,CF4.u,T,L);if(CF4.est('sent2'))CF4.sent2.devant(c,CF4.u,L);
  if(T-G.touche<.3)SO4.choc(c,T-G.touche,[VX+22,VY-70]);
  LB.parfait.draw(c);SCN4.dev(c);TF.braises(c);c.restore();
  /* premier plan : il suit la caméra, plus vite que le décor */
  G4.neigeAir(c,T*.6,0);LUX.premier(c,()=>P2D.avant(c,T,nuit));LB.fx.touche(c,T-G.touche);friseP2(c);
  if(S.mode==='intro'){const E=P2T.entree,X=TXT[2];if(t1<.6){c.fillStyle='rgba(0,0,0,'+(1-es(t1/.6))+')';c.fillRect(X0,0,WW,H)}LB.nomPhase(c,t1-E.titre,X.eye(),X.boss(),CHAPTER.color)}}
