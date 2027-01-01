/* ---------- Phase III · Le Bois-Sourd : dessin des sorts, des rages, des contres, des blessures, de la transition et de la chute (planche validée c3-boss-p3 v7, 8 déc. 2026) ----------
   Le boss (souche puis cerf de bois) est dans 44-p3-boss.js. Les sorts sont les scènes de la planche, jouées à l'heure du jeu : chaque sort de S.sps (20-p1-logic.js, plan) est une scène
   (SC, temps local lt depuis son départ) qui ne fait que déclarer ses calques (collecteur frame / sceneStump) ; draw() les superpose au décor, au Veilleur du jeu et aux blessures
   qui restent (S.wd). Les temps de jeu viennent de SP.p3a / SP.p3b (06-tables.js). Les contres de rage et d'ultime sont ceux de la planche (29-contres-finaux.js) ;
   le contre d'un sort simple est propre à son sort (planche c3-contres v3, 13 déc. 2026), avec le coup porté commun (LB.impact). ---------- */
const D3=(()=>{const CHB=[46,42,-40];   /* la charge du cerf : où ses bois s'arrêtent, au bord du dôme (en série, en rage 1, au dernier assaut) */

const {stagPose,stumpPose,makeChunks,pg,bump,sm,ez,ei,cl,L2,rnd,bzp}=B3;const {drawStag,drawStump,chunks}=BN;
const W=960,H=540,VX=hx,GYW=HY,SHIELD=[hx+82,HY-76],DOME=LB.DOME_FX.r;   /* position du Veilleur : hx, HY (12-da.js) ; SHIELD en dépend (bouclier) */
const STX=700,STY=474;              /* pied de la souche */
const CX=700,CY=498;                /* sol sous le cerf */
const BELL=[451,136];               /* cloche de la tour (glas) */
const SPLIT_T=3.4;
const DEBRIS=makeChunks(404,26,STX,330,620,452,SPLIT_T,null);
const CLODS=makeChunks(505,18,STX,470,520,440,.9,'#141a10');
const PIECE=()=>[STX+BN.PSOL[0],STY+BN.PSOL[1]];   /* le côté de ramure arraché au chef (P2.ramure) et la couronne arrachée de la souche restent au sol */
const GS=()=>S,T3=Object.assign({},SP.p3a,SP.p3b),VIL={villageois,bougie:VI.bougie};
const SC={};let LY=null,CAV=999,CRV=999,RAGESC=false;
const reg=(nm,d,fn)=>{SC[nm]={d,fn,rage:/^(rage|ult)/.test(nm)}};
const CRX=()=>CRV;   /* tenir raté : départ de la casse du dôme, en secondes depuis le départ de la scène (999 : pas de casse) ; le sort continue son geste sur le Veilleur */
const CA=()=>CAV;                    /* départ du contre de la scène, en secondes depuis son départ (999 : pas de contre) */
function frame(c,T,F){LY={F}}
const heroCombo=()=>null;            /* le Veilleur est celui du jeu (28-p1-render.js) */
/* ---------- effets (aplats du C1, ambre = Veilleur, sève = Bois-Sourd) ---------- */
/* l'issue réelle d'une menace de la scène (posée par layers) : arrêtée sur le bouclier, ou reçue par le Veilleur (les éclats tombent sur lui, pas sur le bouclier) */
const HITG=.09;   /* coup reçu : sans garde levée, il passe le bouclier dans ses HITG dernières secondes et touche le Veilleur à l'instant où la blessure compte (même règle qu'au Chapitre I). Image seule */
let THS=[];const thAt=(b,g)=>THS.find(h=>Math.abs(h.b-b)<.03&&(!g||h.g===g))||null;const gotHit=b=>{const h=thAt(b,'tap');return!!h&&h.res==='miss'},rateH=(b,lt)=>{const h=thAt(b,'tap');return!h?0:h.res==='miss'?1:h.res||S.pl.s==='act'?0:sm(cl((lt-b+HITG)/HITG,0,1))};
function hitFx(c,lt,hits,seed){hits.forEach((ti,i)=>{const d=lt-ti;if(d>=0&&d<.6&&gotHit(ti)){const o=[HB[0],HB[1]+(i%2?-10:8)];shards(c,o[0],o[1],d,12,['#5a4630','#3a2b19','#2c2c1d'],220,seed+i);return}if(d>=0&&d<.6){shards(c,SHIELD[0]+14,SHIELD[1]+(i%2?-20:16),d,12,[B3.AMB[1],B3.AMB[2],B3.AMB[3],'#5a4630'],260,seed+i);
  if(d<.12){c.fillStyle='rgba(255,236,170,'+(.5*(1-d/.12))+')';c.beginPath();c.arc(SHIELD[0]+10,SHIELD[1],22,0,TAU);c.fill()}}})}
function amber(c,pts,w,al){if(al<=0)return;c.lineCap='round';c.lineJoin='round';for(const [k,col] of [[3.2,'rgba(255,190,80,'+.28*al+')'],[1,'rgba(255,214,120,'+.92*al+')'],[.38,'rgba(255,251,234,'+al+')']]){c.strokeStyle=col;c.lineWidth=w*k;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}
/* point continu d'une courbe de Bézier (a, m, b) : un projectile suit sa courbe sans sauts d'un échantillon à l'autre */
const bzAt=(a,m,b,u)=>{u=cl(u,0,1);const v=1-u;return[v*v*a[0]+2*v*u*m[0]+u*u*b[0],v*v*a[1]+2*v*u*m[1]+u*u*b[1]]};
/* trajet d'un projectile : il part, prend de la vitesse et touche pile à l'impact (jamais arrivé avant, puis immobile sur le bouclier) */
const fly=u=>{u=cl(u,0,1);return u*(.55+.45*u)};

/* pointe de racine qui jaillit (racines surgies, en série) : fêlure de sève avant, puis la racine */
/* onde de racines sous la terre (poing) : le sol se soulève et court jusqu'au Veilleur */
/* étau : deux grosses racines sortent de part et d'autre du Veilleur et se referment sur lui */
/* tempête de pétales : un flot pâle qui part de la ramure et passe sur le Veilleur */
function tint(c,a){if(a>0){c.fillStyle='rgba(120,210,90,'+(.08*a)+')';c.fillRect(0,0,W,H)}}
function lift(c,a){if(a>0){c.fillStyle='rgba(255,246,214,'+a*LB.access.voile()+')';c.fillRect(0,0,W,H)}}
function bars(c,k){if(k>0){c.fillStyle='#000';c.fillRect(0,0,W,62*k);c.fillRect(0,H-62*k,W,62*k)}}
function glas(c,u){for(let k=0;k<3;k++){const v=u-k*.22;if(v<=0||v>=1)continue;LB.fx.onde(c,BELL[0],BELL[1],14+v*60,14+v*60,v,4.5,OND_G,k*1.7)}}

/* ---------- forme I : bras au repos et poses ---------- */
const SHL=[-118,-150],SHR=[122,-140];   /* épaule = le nœud de racines au flanc du tronc (pivot du bras) */
function armsRest(T,o){o=o||{};const f=Math.sin(T*1.1)*.15+.55;return{L:{sh:SHL,el:[-220,-100],fi:[-264,-4],dir:[-.3,1],open:f},R:{sh:SHR,el:[224,-92],fi:[268,-4],dir:[.3,1],open:f}}}
function drawArms(c,S,A,vein){return BN.bras2(c,S,A,vein);}
/* le poing vise le bouclier : coordonnées du monde → repère de la souche */
const toS=p=>[p[0]-STX,p[1]-STY];

/* la souche, scène des sorts : les blessures qui restent (couronne, bras) sont ajoutées à la pose du sort */
/* la souche vit (SP.p3a.life) : elle respire, son poids passe d'un poing sur l'autre, elle se penche dans chaque coup (hits) puis se rassied ;
   les poings posés au sol restent plantés dans le monde (le tronc bouge au-dessus d'eux, le coude suit par l'IK) */
function stumpLife(S,A,T,lt,hits){const L=SP.p3a.life,b=Math.sin(T*L.br[0]),H=L.hit,R=L.rec;let dl=Math.sin(T*L.sway[0])*L.sway[1];DY3.souche(S,A,T);
  for(const ti of hits||[])dl+=-H[3]*bump(lt,ti-H[0],ti-H[1],ti+H[2])+R[2]*bump(lt,ti+H[2],ti+R[0],ti+R[1]);
  const bk=1+DY3.souffle(),sx=1+b*L.br[2]*bk,sy=1+b*L.br[1]*bk,lean=(S.lean||0)+dl,c2=Math.cos(lean),s2=Math.sin(lean);
  S.lean=lean;S.bs=[sx,sy];
  for(const k of['L','R']){const a=A[k],pl=a?cl((a.fi[1]+80)/60,0,1):0;if(!pl)continue;   /* poing levé : il suit le corps (passage fondu entre 80 et 20 px du sol) */
    /* point du monde où le poing était posé (sans la vie), ramené dans le repère vivant : rotation inverse puis échelle inverse */
    const w=[a.fi[0]*Math.cos(lean-dl)-a.fi[1]*Math.sin(lean-dl),a.fi[0]*Math.sin(lean-dl)+a.fi[1]*Math.cos(lean-dl)],q=[w[0]*c2+w[1]*s2,-w[0]*s2+w[1]*c2];
    a.fi=L2(a.fi,[q[0]/sx,q[1]/sy],pl)}
  return S}
/* ---- les gestes de la souche, sort par sort : le corps fait le sort. Aucun temps de jeu ici : tout est calé sur les coups de la table (SP.p3a). ----
   mains : écarts depuis la position de repos [instant, x, y, allure 0 douce / 1 chute / 2 élan, ouverture] ; deux sorts qui s'enchaînent se fondent en 0,35 s */
const GES=(()=>{const A_={},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),mix=(a,b,k)=>a+(b-a)*k,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b);
const EA=[sm,x=>x*x*x,x=>1-Math.pow(1-x,3)],su=(T,u)=>{let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=EA[b[3]||0](w(u,a[0],b[0]));return[1,2,4].map(i=>mix(a[i]==null?.5:a[i],b[i]==null?.5:b[i],q))};
const TE=['#453d2d','#26241c','#817757'];
/* chaque geste rend : L, R (x, y, ouverture), penche, tasse (écrasement), choc [instant, x, force], tremble, seve, enfonce (mains en terre) */
const G={
 semis(lt){const Q=DF(T3.semis),h=Q.h.map(q=>q[0]),[a,b]=Q.R,L=[[0,0,0],[.2,24,-96,2,.9],[.33,32,-132,0,1],[.45,0,2,1,.2],[.7,0,0]],R=[[0,0,0],[.23,-24,-96,2,.9],[.36,-32,-132,0,1],[.48,0,2,1,.2],[.66,0,0],[.8,-16,-74,2,.9],[.92,0,2,1,.2],[1.04,0,0]];
   h.forEach((t,i)=>{const M=i%2?R:L,s=i%2?-1:1;if(t-.4>M[M.length-1][0])M.push([t-.42,0,0]);M.push([t-.13,14*s,-58,2,1],[t-.05,14*s,-60,0,1],[t+.03,0,2,1,.15],[t+.2,0,0])});
   for(const [M,s]of[[L,1],[R,-1]]){const z=M[M.length-1][0];M.push([Math.max(z+.05,a-.35),0,0],[a+.25,18*s,-86,0,.8],[b-.2,30*s,-138,0,1],[b-.09,32*s,-142,0,1],[b+.02,0,2,1,.1],[b+.35,0,0],[99,0,0])}
   const c=[[.45,-264,1.2],[.48,268,1.2],[.92,268,.8]].concat(h.map((t,i)=>[t+.03,i%2?268:-264,.6]),[[b+.02,-264,1.1],[b+.02,268,1.1]]);
   return{L:su(L,lt),R:su(R,lt),penche:.035*bmp(lt-.05,.28,.12)-.05*bmp(lt-.42,.06,.35)+.022*Math.sin(lt*40)*bmp(lt-.45,.05,.5)+h.reduce((z,t,i)=>z+(i%2?.028:-.028)*bmp(lt-t+.04,.07,.28),0)+.045*sm(w(lt,a,b-.1))*(1-w(lt,b-.09,b+.02))-.06*bmp(lt-b+.03,.05,.32),
     tasse:.03*bmp(lt,.3,.12)-.045*bmp(lt-.43,.05,.25)+.03*sm(w(lt,a,b-.1))*(1-w(lt,b-.09,b+.02))-.04*bmp(lt-b+.02,.05,.3),choc:c,tremble:1.8*sm(w(lt,a+.2,b-.1))*(1-w(lt,b-.05,b+.05)),seve:.5*sm(w(lt,a,b-.1))*(1-sm(w(lt,b,b+.4)))}},
 ronde(lt){const Q=DF(T3.ronde),[,b]=Q.H[0],z=Q.sw,to=(lt-.9)*6.2,k=sm(w(lt,.75,1))*(1-sm(w(lt,b-.32,b-.12))),sr=1-.45*w(lt,1,b);
   const L=[[0,0,0],[.28,34,-22,0,.6],[.85,-34,-176,2,1],[b-.34,-20,-168,0,1],[b-.06,64,-150,1,.05],[b+.1,-40,-196,2,1],[b+.24,-42,-190,0,1],[b+.52,0,2,1,.4],[b+.75,0,0],[99,0,0]],R=[[0,0,0],[.33,-34,-22,0,.6],[.9,34,-176,2,1],[b-.34,20,-168,0,1],[b-.06,-64,-150,1,.05],[b+.1,40,-196,2,1]].concat(z?[[z-.62,26,-214,0,1],[z-.5,30,-218,0,1],[z-.3,-86,-196,1,1],[z-.16,-96,-150,2,.8],[z+.14,0,2,1,.3],[z+.35,0,0],[99,0,0]]:[[b+.24,42,-190,0,1],[b+.55,0,2,1,.4],[b+.8,0,0],[99,0,0]]);
   const l=su(L,lt),r=su(R,lt);l[0]+=44*k*sr*Math.cos(to);l[1]+=40*k*sr*Math.sin(to);r[0]+=44*k*sr*Math.cos(to+.9);r[1]+=40*k*sr*Math.sin(to+.9);
   return{L:l,R:r,penche:.045*k*Math.sin(to)-.05*bmp(lt-b+.12,.07,.1)+.075*bmp(lt-b-.02,.07,.4)+(z?.05*bmp(lt-z+.75,.22,.12)-.075*bmp(lt-z+.4,.14,.4):0),tasse:.025*sm(w(lt,.3,.9))*(1-sm(w(lt,b,b+.5)))-.035*bmp(lt-b-.5,.05,.25),choc:[[b+.52,-264,1]].concat(z?[[z+.14,268,1]]:[[b+.55,268,1]]),tremble:1.2*bmp(lt-b,.03,.25),seve:.35*k}},
 ves(lt){const Q=DF(T3.ves),t=Q.o.map(o=>o[1]).concat(Q.G?[Q.G[2]]:[]),f=Math.max(...t)+.22,P=(s)=>{return[[0,0,0],[.24+(s<0?.04:0),20*s,-112,2,1],[.3+(s<0?.04:0),22*s,-116,0,1],[.44+(s<0?.04:0),26*s,44,1,.15],[f,26*s,44,0,.15],[f+.22,20*s,-50,2,.9],[f+.42,0,2,1,.4],[f+.55,0,0],[99,0,0]]},l=su(P(1),lt),r=su(P(-1),lt);let pn=0,ta=0,sv=0;
   t.forEach((x,i)=>{const s=i%2?1:-1,p=bmp(lt-x+.36,.3,.08),q=bmp(lt-x,.05,.26);pn+=s*(.042*p-.05*q);ta+=-.035*p+.035*q;sv+=.5*p;(i%2?r:l)[1]+=14*p-10*q});
   return{L:l,R:r,penche:pn+.03*bmp(lt-.04,.25,.12),tasse:ta-.03*bmp(lt-.42,.05,.25),choc:[[.44,-238,1.3],[.48,242,1.3],[f+.1,-242,.9],[f+.1,246,.9]],tremble:1.2*t.reduce((z,x)=>z+bmp(lt-x+.3,.26,.06),0),seve:.25*sm(w(lt,.44,.7))*(1-sm(w(lt,f,f+.3)))+sv,dig:1}},
 seve(lt){const t=SP.p3a.seve,d=sm(w(lt,t-2.6,t-2.1))*(1-sm(w(lt,t,t+.4))),c=bmp(lt-t+2.1,.1,.5),f=bmp(lt-t+2.55,.42,.08);return{L:[26*d,44*d+8*c,0],R:[-26*d,44*d+8*c,0],penche:.02*Math.sin(lt*2.6)*d,tasse:.07*f-.05*c+.02*d,tremble:2*f+1.5*c,seve:.9*d,choc:[[t-2.1,-238,1],[t-2.1,238,1]],dig:1}},
 ports(lt){const Q=DF(T3.ports).map(q=>q[0]),n=Q.length,L=[[0,0,0],[.12,16,-84,2,1],[.17,18,-88,0,1],[.3,26,40,1,.15]],R=[[0,0,0]];let pn=.03*bmp(lt,.14,.12),ta=0;
   Q.forEach((t,i)=>{const d=i?Q[i-1]+.42:.3;L.push([Math.max(d+.01,t-.02),26,48,0,.15],[t+.14,-22,-92,2,1],[t+.24,-24,-94,0,1],i<n-1?[t+.42,26,40,1,.15]:[t+.46,0,2,1,.4]);R.push([d+.2,0,0],[t-.02,-14,2,0,.2],[t+.12,16,-46,2,1],[t+.36,0,2,1,.3]);
     pn+=-.06*sm(w(lt,d,t-.05))*(1-sm(w(lt,t-.02,t+.1)))+.075*bmp(lt-t-.01,.1,.36)-.012*Math.sin((lt-d)*9)*sm(w(lt,d,d+.3))*(1-w(lt,t-.2,t));ta+=-.02*sm(w(lt,d,t-.05))*(1-sm(w(lt,t-.02,t+.1)))+.03*bmp(lt-t-.01,.08,.25)});
   L.push([99,0,0]);R.push([99,0,0]);return{L:su(L,lt),R:su(R,lt),penche:pn,tasse:ta,choc:[[.3,-238,1.2]].concat(Q.map((t,i)=>[i<n-1?t+.42:t+.46,i<n-1?-238:-264,1])),tremble:Q.reduce((z,t)=>z+1.4*bmp(lt-t+.5,.42,.08),0),seve:.3*Q.reduce((z,t)=>z+bmp(lt-t+1,.9,.2),0),dig:1}}};
const melange=(a,b,k)=>{const o={};for(const n of['L','R'])o[n]=a[n].map((v,i)=>mix(v,b[n][i],k));for(const n of['penche','tasse','tremble','seve'])o[n]=mix(a[n]||0,b[n]||0,k);o.dig=k<.5?a.dig:b.dig;o.choc=b.choc;return o};
A_.souche=(nm,lt,T,o)=>{let g=G[nm](lt);const k=sm(w(lt,0,.35));
  if(k<1){const st=T-lt,p=(GS().sps||[]).filter(s=>s.st<st-.05&&G[s.nm]&&T-s.st<SC[s.nm].d&&!(s.cut!=null&&T>s.cut)).pop();if(p)g=melange(G[p.nm](T-p.st),g,k)}
  const A=armsRest(T);for(const n of['L','R']){const a=A[n],q=g[n],s=n==='L'?-1:1,hv=cl(-q[1]/150,0,1);a.fi=[a.fi[0]+q[0],a.fi[1]+q[1]];a.el=[a.el[0]+q[0]*.5+s*26*hv,a.el[1]+q[1]*.62];a.open=q[2];a.dig=q[1]>8&&g.dig?1:0;a.dir=[mix(a.dir[0],s*.25,hv),mix(1,-1,sm(hv*1.6))]}
  const ch=g.choc.reduce((z,[t,,f])=>z+f*bmp(lt-t,.02,.24),0);
  return{A,S:{lean:g.penche*1.6,shake:(g.tremble||0)+1.6*ch,vein:g.seve,jaw:.6*Math.min(1,Math.abs(g.penche)*9)},fin:S=>{S.bs=[S.bs[0]*(1-g.tasse*1.05),S.bs[1]*(1+g.tasse*1.5)]},
    sol:c=>g.choc.forEach(([t,x,f],i)=>{const v=lt-t;if(v<0||v>.8)return;shards(c,STX+x,STY+8,v,Math.round(7*f),TE,130*f,i*7+3);SN.motte(c,STX+x,STY+10,Math.sin(Math.min(1,v/.4)*Math.PI)*.8*f,54,i+5)})}};
/* le cerf du Bois : il soulève la tête et la replante dans la terre à chaque racine ; il hisse la branche, puis l'abat */
A_.bois=(P,lt,H,low)=>{let n=0,h=0,p=0,d=0;for(const [a,b]of H){const k=sm(w(lt,a-.2,a+.6))*(1-w(lt,b-.28,b-.03)),q=bmp(lt-b+.06,.08,.4);n+=.3*k-.12*q;h+=.18*k-.08*q;p+=.07*k-.05*q;d+=-6*k+15*q;P.bx=(P.bx||0)+46*k*low;P.jaw=Math.max(P.jaw||0,.5*k);P.vein=Math.max(P.vein,.8*k)}
  P.neck=(P.neck||0)+n*low;P.head=(P.head||0)+h*low;P.pitch=(P.pitch||0)+p*low;P.drop=(P.drop||0)+d*low;
  const g=lt-.12;if(g>0&&g<.9){const u=(g%.45)/.45;P.feet.fn=[P.feet.fn[0]-18*Math.sin(u*Math.PI)+22*u,-30*Math.sin(u*Math.PI)]}
  const z=H.reduce((m,[,t])=>m+bmp(lt-t+.42,.2,.18),0);if(z>0&&g>=.9)P.feet.fn=[P.feet.fn[0]-6*z,-26*z]};
/* ---- contres de la phase III : la souche se défend, encaisse, retombe ; le cerf perd ses appuis et les retrouve sabot après sabot. Temps du jeu (SP.p3a.ctr, SP.p3b.ctr) ---- */
{const env=(v,a,h,d)=>v<=0?0:v<a?1-Math.pow(1-v/a,3):v<h?1:1-sm(w(v,h,d));
/* le coup reçu : bras arrachés vers le haut, puis lâchés, qui retombent au sol l'un après l'autre */
const chute=(M,s,h,d,x,y)=>{M.push([h-.01,...M.fin],[h+.09,x,y,2,1],[h+.24+d,x*1.05,y*.94,0,1],[h+.52+d,0,2,1,.1],[h+.8+d,0,0],[99,0,0])};
const bras=(L,R,h,o)=>{o=o||{};for(const [M,s]of[[L,1],[R,-1]])chute(M,s,h,s<0?.1:0,-s*(o.x||44),-(o.y||150));return[[h+.52,-264,1.1],[h+.62,268,1.1]]};
const suite=(M,...k)=>{const o=M.concat(k);o.fin=k[k.length-1].slice(1,3);return o};
Object.assign(G,{
 c_ronce(u){const h=CTA.ronce.hit,L=suite([[0,0,0],[.6,0,0]],[.86,-6,-104,2,.9],[.98,-6,-112,0,1],[1.1,40,4,1,.1],[1.22,44,-20,2,.6],[1.5,128,-122,0,.2],[h-.02,120,-128,0,.1]),R=suite([[0,0,0],[1.12,0,0]],[1.42,-122,-96,2,.6],[h-.02,-118,-106,0,.1]),c=bras(L,R,h,{x:52,y:128});
   return{L:su(L,u),R:su(R,u),penche:-.04*bmp(u-.62,.3,.16)+.07*bmp(u-1.02,.09,.4)+.02*Math.sin(u*34)*bmp(u-1.12,.3,.25)-.095*env(u-h,.06,.2,.55)+.06*bmp(u-h-.42,.14,.5),tasse:.085*env(u-h,.05,.24,.5)-.06*bmp(u-h-.44,.1,.36),choc:[[1.1,-224,1]].concat(c),tremble:1.8*bmp(u-1.15,.4,.12)+3*env(u-h,.04,.16,.45),seve:.5*bmp(u-1.2,.4,.3)}},
 c_ronde(u){const h=CTA.ronde.hit,q=u*13,L=suite([[0,0,0],[.7,0,0]],[1.02,70,-150,2,1],[1.2,30,-200,2,1],[1.38,110,-180,2,1],[h-.02,92,-206,2,.6]),R=suite([[0,0,0],[.82,0,0]],[1.14,-60,-166,2,1],[1.3,-110,-190,2,1],[1.46,-50,-204,2,1],[h-.02,-96,-196,2,.6]),c=bras(L,R,h,{x:30,y:176}),e=env(u-h,.06,.26,.7);
   return{L:su(L,u),R:su(R,u),penche:.045*Math.sin(q*.8)*sm(w(u,.9,1.2))*(1-w(u,h-.08,h))-.115*e+.055*bmp(u-h-.5,.16,.5),tasse:.03*bmp(u-.9,.5,.2)-.03*e-.05*bmp(u-h-.5,.08,.34),choc:c,tremble:2.4*env(u-h,.04,.12,.4),seve:0}},
 /* la boule renvoyée : elle la suit des yeux, lève la main pour l'arrêter, trop tard ; la tête part, les bras sautent et retombent */
 c_balle(u){const h=A_.hT,L=suite([[0,0,0],[h-.62,0,0]],[h-.3,-64,-150,2,1],[h-.02,-40,-206,2,1]),R=suite([[0,0,0],[h-.4,0,0]],[h-.02,-34,-70,2,.7]),c=bras(L,R,h,{x:60,y:150}),e=env(u-h,.05,.26,.72);
   return{L:su(L,u),R:su(R,u),penche:.03*bmp(u-h+.75,.35,.3)-.05*bmp(u-h+.2,.16,.06)+.15*e-.07*bmp(u-h-.52,.16,.5),tasse:.05*bmp(u-h+.2,.16,.05)-.05*env(u-h,.05,.2,.42)-.06*bmp(u-h-.5,.08,.36),choc:c,tremble:3.2*env(u-h,.04,.16,.45),seve:0}},
 c_vesse(u){const V=CTA.vesse,h=V.hit,L=suite([[0,0,0],[.85,0,0]],[1.12,-30,-168,2,1],[h-.02,-44,-182,0,1]),R=[[0,0,0],[h,0,0],[h+.12,30,-70,2,1],[h+.4,0,2,1,.2],[h+.6,0,0],[99,0,0]];L.push([h+.1,40,-214,2,1],[h+.3,96,-196,0,.3],[V.echo[0]+.3,92,-188,0,.2],[V.echo[0]+.52,0,2,1,.1],[V.echo[0]+.75,0,0],[99,0,0]);
   const t=V.echo.reduce((z,e,i)=>z+(i?-1:1)*.06*env(u-e,.05,.1,.4),0);
   return{L:su(L,u),R:su(R,u),penche:.03*bmp(u-.9,.35,.15)-.12*env(u-h,.06,.18,.45)+t,tasse:-.035*env(u-h,.05,.14,.4)+.035*V.echo.reduce((z,e)=>z+bmp(u-e+.1,.1,.06)-1.6*bmp(u-e,.05,.24),0),choc:[[h+.4,268,1],[V.echo[0]+.52,-264,1.1]],tremble:2.4*env(u-h,.04,.12,.35)+V.echo.reduce((z,e)=>z+1.6*env(u-e,.04,.08,.3),0),seve:0}},
 c_bougies(u){const B=CTA.bougies,n=bougN()*3,h=CTR.bougies.hit(),t0=B.fly+B.dur,L=suite([[0,0,0],[t0-.3,0,0]],[t0,64,-90,2,.6],[h-.02,96,-128,0,.2]),R=suite([[0,0,0],[t0-.2,0,0]],[t0+.12,-70,-96,2,.6],[h-.02,-100,-120,0,.2]),c=bras(L,R,h,{x:48,y:140});let p=0,ta=0;
   for(let i=0;i<n-1;i++){const e=env(u-t0-i*B.gap,.03,.05,.2);p+=(i%2?.035:-.045)*e;ta-=.02*e}
   return{L:su(L,u),R:su(R,u),penche:p-.12*env(u-h,.05,.24,.62)+.06*bmp(u-h-.44,.15,.5),tasse:ta+.05*env(u-h,.05,.2,.45)-.055*bmp(u-h-.46,.08,.34),choc:c,tremble:1.2*sm(w(u,t0,t0+.1))*(1-w(u,h,h+.1))+2.8*env(u-h,.04,.14,.4),seve:0}}});
/* ---- le cerf ---- */
const F0={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]};
/* appuis : chaque sabot fait ses pas [instant, durée, écart d'arrivée, hauteur] ; entre deux pas il ne glisse jamais */
const appuis=(u,Q)=>{const f={};for(const k in F0){let x=0,y=0;for(const [t,d,X_,H]of Q[k]||[]){const q=w(u,t,t+d);if(q<=0)break;const a=x;x=mix(a,X_,sm(q));y=H*Math.sin(Math.PI*q)}f[k]=[F0[k][0]+x,F0[k][1]-y]}return f};
const RC=(h,d)=>({fn:[[h+.08,.2,d,34],[h+.78,.24,0,22]],ff:[[h+.2,.2,d,30],[h+.94,.24,0,20]],hn:[[h,.16,d*.9,20],[h+.62,.22,0,16]],hf:[[h+.12,.17,d*.9,18],[h+.86,.22,0,16]]});
const CF={
 essaim(u){const h=CTB.essaim.pop[0],v=u-h,e=env(v,.08,.75,1.35),q=v*15,p=bmp(u-1,.36,.1);return{head:.1*p+e*.26*Math.sin(q)-.1*e,neck:.08*p+e*(.16*Math.sin(q*.5+.6)-.1),pitch:.03*p+.05*e*Math.sin(q*.5),bx:8*p+30*e,drop:8*e*Math.abs(Math.sin(q*.5)),ear:e,jaw:.55*e*Math.max(0,Math.sin(q*.5)),eyes:1-.85*env(v,.08,.5,1.1),feet:appuis(u,{fn:[[h,.18,34,40],[h+.36,.16,16,46],[h+.95,.24,0,22]],ff:[[h+.18,.18,30,34],[h+.56,.16,18,38],[h+1.08,.22,0,18]],hn:[[h+.1,.17,26,18],[h+.8,.22,0,14]],hf:[[h+.28,.17,26,16],[h+.98,.22,0,14]]})}},
 arche(u){const h=CTB.arche.hit,v=u-h,a=env(v,.1,.3,.62),l=bmp(v-.52,.1,.34),p=bmp(u-.95,.3,.08),k=Math.sin(v*19)*a;const f=appuis(u,{hn:[[h+.1,.18,26,16],[h+.9,.22,0,16]],hf:[[h+.2,.18,26,14],[h+1.02,.22,0,14]]});
   if(v>0&&v<.62){const z=env(v,.1,.3,.6);f.fn=[F0.fn[0]-26*z+16*k,F0.fn[1]-104*z+18*k];f.ff=[F0.ff[0]-30*z-16*k,F0.ff[1]-90*z-20*k]}
   return{pitch:-.02*p+.3*a-.06*l,neck:-.16*p+.1*a-.2*l,head:-.14*p-.22*a+.22*l,bx:26*env(v,.1,.7,1.25),drop:8*p-16*a+20*l,jaw:.9*a,ear:Math.max(p,a),eyes:1-.85*env(v,.05,.6,1.2),feet:f}},
 fleur(u){const h=CTB.fleur.hit,v=u-h,a=env(v,.07,.24,.6),l=bmp(v-.42,.16,.5),p=bmp(u-1,.36,.09);return{bloom:1-sm(w(v,.02,.7)),pitch:.02*p+.15*a-.09*l,neck:.12*p+.24*a-.34*l,head:.08*p-.3*a+.1*l,bx:-8*p+46*env(v,.08,.62,1.25),drop:-4*p-6*a+20*l,jaw:.8*a,ear:a,eyes:1-.85*env(v,.05,.6,1.2),feet:appuis(u,RC(h,44))}},
 tete(u){return CF.rafale(u-A_.hT+CTB.rafale.hit)},
 rafale(u){const h=CTB.rafale.hit,v=u-h,a=env(v,.06,.4,.72),s=env(v-.62,.1,.35,.75),q=(v-.62)*24,p=bmp(u-.68,.34,.1);return{head:.12*p-.42*a+.2*s*Math.sin(q),neck:-.06*p-.02*a+.2*a+.1*s*Math.sin(q+.8),pitch:-.02*p+.1*a,bx:-10*p+42*env(v,.08,.6,1.2),drop:6*p+4*a+6*s,jaw:.35*p+a,ear:Math.max(a,s),eyes:1-.85*env(v,.05,.55,1.1),feet:appuis(u,RC(h,40))}}};
/* quel corps est peint : celui du contre, dès qu'il part, sauf si le sort suivant a commencé ; le Cerf y glisse depuis la pose de son sort */
const SOUCHE_C={semisC:1,vesC:1},FONDU=.5;   /* un sort repris de la souche s'enchaîne avec un autre : le corps glisse d'une pose à l'autre en FONDU s, sans saut */
A_.corps=(F,g,t)=>{const B=F.filter(f=>f.boss),n=B.find(f=>f.imp),d=B[B.length-1];if(!n||!g.cfx||B.some(f=>f!==n&&f.st>g.cfx.t0)){const a=B[B.length-2],k=d&&d.st!=null?sm(w(t,d.st,d.st+FONDU)):1;return(g.part||1)===2&&a&&!a.imp&&k<1&&(SOUCHE_C[a.nm]||SOUCHE_C[d.nm])?fondu(a,d,k,1):d}
  if((g.part||1)!==2||d===n)return n;const a=g.cfx.kind==='fleur'?CTB.fleur.hit-.42:.28,k=sm(w(n.imp.u,a,a+.34));if(k<=0)return d;if(k>=1)return n;return fondu(d,n,k)};
/* le cerf entre deux poses, de d (k = 0) à n (k = 1) ; arr : sa parure est déjà celle de n */
const fondu=(d,n,k,arr)=>({boss:c=>{let P=[];A_.cap=o=>P.push(o);d.boss(c);n.boss(c);A_.cap=null;const [p,q]=P,o=Object.assign({},arr?q:p),fp=q.feet||{},ff=p.feet||{};
    for(const i of['bx','pitch','neck','head','drop','jaw','ear','vein','y','gal','bloom','open','grow','trail'])if(p[i]!=null||q[i]!=null)o[i]=mix(p[i]||(i==='y'?CY:0),q[i]||(i==='y'?CY:0),k);
    o.x=mix(p.x==null?CX:p.x,q.x==null?CX:q.x,k);o.eyes=mix(p.eyes==null?1:p.eyes,q.eyes==null?1:q.eyes,k);o.feet={};for(const i in F0){const A=ff[i]||[F0[i][0]+(p.bx||0),F0[i][1]],B_=fp[i]||[F0[i][0]+(q.bx||0),F0[i][1]];o.feet[i]=[mix(A[0],B_[0],k),mix(A[1],B_[1],k)]}
    stag(c,o)}});
{const C=A_.corps;A_.corps=(F,g,t)=>{const f=C(F,g,t);A_.cle=f?(f.nm||'')+(f.st||'')+(f.imp?'i':''):'';return f}}   /* le geste à l'écran, pour LB.lie */
A_.cerf=(k,u)=>CF[k](u);
/* le brame : à chaque rafale il se gonfle, puis la crache de tout le corps ; pour la grande, il se cabre et retombe */
A_.brame=(P,lt,Q)=>{let i=0,s=0;for(const t of Q.w){i+=bmp(lt-t+1.08,.24,.1);s+=bmp(lt-t+.78,.1,.36)}const B=Q.big-.75,r=bmp(lt-B+.3,.26,.1),c=env(lt-B+.03,.09,.6,1.05);
  P.bx=(P.bx||0)+18*i-22*s+30*r-30*c;P.neck+=.1*i-.17*s+.16*r-.15*c;P.head+=.1*i+.06*s+.14*r+.02*c;P.pitch+=.02*i-.04*s+.16*r-.1*c;P.drop=(P.drop||0)-5*i+9*s-6*r+11*c;P.jaw=Math.min(1,Math.max(P.jaw*.45,s,c)+.1);P.vein=Math.max(P.vein,.7*i,r);
  P.feet=appuis(lt,{fn:Q.w[0]!=null?[[Q.w[0]-.8,.16,-20,26]]:[],hf:[[Q.w[0]-.7,.18,12,14]]});if(r>0){P.feet.fn=[P.feet.fn[0]-24*r,P.feet.fn[1]-78*r];P.feet.ff=[P.feet.ff[0]-20*r,P.feet.ff[1]-62*r]}
  const z=sm(w(lt,Q.big+.3,Q.big+.9));if(z>0)for(const k in F0)P.feet[k]=[mix(P.feet[k][0],F0[k][0],z),P.feet[k][1]]};
/* les sorts de la souche, repris par le cerf (Kevin, 24 déc. 2026). Semis : il ébroue sa ramure, les glands en tombent ; chaque pousse sort sous un coup de sabot ; la ronce, il la tire de terre de toute l'encolure, puis l'abat.
   Vesses : il se cabre et martèle ; chaque vesse crève sur un coup de sabot. Aucun temps ici : tout suit la table du sort */
A_.pas=(P,f)=>{P.feet=P.feet||{};for(const k in F0){const b=P.feet[k]||[F0[k][0]+(P.bx||0),F0[k][1]];P.feet[k]=[b[0]+f[k][0]-F0[k][0],b[1]+f[k][1]-F0[k][1]]}};
const sab=t=>[t-.42,.42,-14,92];
A_.pietine=S=>({fn:S.filter((t,i)=>!(i%2)).map(sab),ff:S.filter((t,i)=>i%2).map(sab)});
A_.semisC=(P,lt)=>{const Q=DF(T3.semis),h=Q.h.map(q=>q[0]),[a,b]=Q.R,k=bmp(lt-.04,.22,.5),z=Math.sin(lt*21),ti=sm(w(lt,a-.45,a-.05))*(1-w(lt,b-.1,b)),up=sm(w(lt,a+.1,b-.12))*(1-w(lt,b-.1,b)),ch=env(lt-b+.06,.07,.14,.6);
  let n=.2*k+.1*z*k,e=.06*k+.2*Math.sin(lt*21-.7)*k,p=.02*k,d=-4*k,x=6*k,j=.35*k;
  for(const t of h){const A=bmp(lt-t+.42,.26,.12),B=env(lt-t+.05,.05,.07,.3);n+=.2*A-.3*B;e+=.08*A-.02*B;p+=.06*A-.05*B;d+=-4*A+10*B;x+=6*A-10*B}
  n+=-.62*ti+.5*up-.34*ch;e+=-.3*ti+.42*up-.06*ch;p+=-.05*ti+.12*up-.08*ch;d+=10*ti-9*up+15*ch;x+=-20*ti+34*up-24*ch;j=Math.max(j,.35*ti+.4*up,.8*ch);
  P.neck=(P.neck||0)+n;P.head=(P.head||0)+e+.012*Math.sin(lt*46)*up;P.pitch=(P.pitch||0)+p;P.drop=(P.drop||0)+d;P.bx=(P.bx||0)+x;P.jaw=Math.max(P.jaw||0,j);P.ear=Math.max(P.ear||0,k,ti,ch);P.vein=Math.max(P.vein||0,.3*k,.75*ti);
  const f=A_.pietine(h),q=appuis(lt,{fn:f.fn.concat([[a-.36,.3,-18,30],[b+.42,.3,0,24]]),ff:f.ff.concat([[a-.24,.3,-14,24],[b+.62,.28,0,18]]),hf:[[a-.1,.26,18,14],[b+.8,.26,0,12]]});A_.pas(P,q)};
A_.vesC=(P,lt)=>{const Q=DF(T3.ves),t=Q.o.map(o=>o[1]).concat(Q.G?[Q.G[1]]:[]),c=sm(w(lt,.04,.3))*(1-w(lt,.36,.46)),B=env(lt-.44,.05,.1,.42);
  let n=.2*c-.34*B,e=.1*c+.04*B,p=.2*c-.07*B,d=-12*c+16*B,x=26*c-14*B,j=.3*c+.5*B;
  t.forEach((u,i)=>{const A=bmp(lt-u+.42,.28,.12),C=env(lt-u+.04,.05,.08,.32);n+=.13*A-.24*C;e+=.05*A+.03*C;p+=.05*A-.04*C;d+=-5*A+12*C;x+=8*A-10*C;j=Math.max(j,.4*C)});
  P.neck=(P.neck||0)+n;P.head=(P.head||0)+e;P.pitch=(P.pitch||0)+p;P.drop=(P.drop||0)+d;P.bx=(P.bx||0)+x;P.jaw=Math.max(P.jaw||0,j);P.ear=Math.max(P.ear||0,c,B);P.vein=Math.max(P.vein||0,.5*c);
  const f=A_.pietine(t);A_.pas(P,appuis(lt,f));P.feet.fn[0]-=22*c;P.feet.fn[1]-=96*c;P.feet.ff[0]-=26*c;P.feet.ff[1]-=80*c};
/* la terre sous ses sabots : [instant, x, force] */
A_.solC=(c,lt,L)=>L.forEach(([t,x,f],i)=>{const v=lt-t;if(v<0||v>.8)return;shards(c,x,CY+2,v,Math.round(9*f),TE,150*f,i*7+3);SN.motte(c,x,CY+6,Math.sin(Math.min(1,v/.4)*Math.PI)*.7*f,46,i+5)});
A_.sabots=S=>S.map((t,i)=>[t,CX+(i%2?-80:-122)*B3.SC,.8])}
/* ---- rages de la phase III : rugissement, coups portés de tout le corps, coup reçu. Temps du jeu (SP.p3a / SP.p3b, CT) ---- */
{const env=(v,a,h,d)=>v<=0?0:v<a?1-Math.pow(1-v/a,3):v<h?1:1-sm(w(v,h,d)),Zr=(M)=>M.concat([[99,0,0]]);
A_.nm=null;A_.ca=999;
/* la souche rugit : elle se tasse, arrache ses deux poings du sol, les abat, et le cri part avec le choc */
const RUG=(u,D)=>{const c=.4*D,g=sm(w(u,0,.24*D))*(1-w(u,c-.05,c+.02)),e=env(u-c,.06,.5*D,.62*D),M=s=>Zr([[0,0,0],[.07*D,-10*s,2,0,.2],[.27*D,20*s,-104,2,1],[c-.07,24*s,-112,0,1],[c,0,2,1,.15],[c+.02,0,2]]);
  return{L:su(M(1),u),R:su(M(-1),u),penche:.05*g-.085*e+.02*Math.sin(u*27)*e,tasse:.035*g+.03*e-.06*bmp(u-c,.04,.2),choc:[[c,-264,1.5],[c,268,1.5]],tremble:1*g+4.2*e,seve:.3*g+.9*e,jaw:.2*g+e}};
/* un coup : elle se penche du côté opposé, puis tombe dedans */
const COUP=(lt,Q)=>{let p=0,t=0,z=0;for(const [h,s,f]of Q){const a=bmp(lt-h+.5,.36,.12),b=env(lt-h+.03,.06,.12,.46);p+=s*f*(.06*a-.1*b);t+=f*(.035*a-.05*b);z+=2.4*f*env(lt-h,.02,.05,.3)}return{p,t,z}};
/* le coup : bras levés pour se couvrir, puis arrachés vers le ciel, second éclair, et ils retombent */
const FD=(u,s,one)=>{const h=CT.hit,H2=h+CT.b2,M=q=>Zr([[0,0,0],[h-.62,0,0],[h-.24,(q>0?92:-92),-196,2,.9],[h-.02,(q>0?104:-104),-214,0,1],[h+.08,-q*36,-236,2,1],[H2-.02,-q*26,-214,0,1],[H2+.08,-q*64,-250,2,1],[H2+.36,-q*56,-214,0,.7],[H2+.62+(q<0?.12:0),0,2,1,.1],[H2+.9,0,0]]);
  const e=env(u-h,.05,.26,.36),f=env(u-H2,.05,.24,.7),r=bmp(u-H2-.6,.16,.6);
  return{L:su(M(1),u),R:su(M(-1),u),penche:.05*sm(w(u,h-.6,h-.1))*(1-w(u,h-.02,h+.03))+s*(.12*e+.15*f)+.07*r,tasse:-.03*bmp(u-h+.5,.4,.12)+.06*e+.07*f-.075*bmp(u-H2-.6,.07,.4),choc:[[H2+.62,-264,1.5]].concat(one?[]:[[H2+.74,268,1.5]]),tremble:4.5*e+5*f,seve:0,jaw:.7*Math.max(e,f)+.2*r}};
const EV={rage1s:R=>[[R.fists[0],1,1.1],[R.fists[1],-1,1],[R.port[0]-2,1,.9],[R.roots[0],-1,1],[R.roots[1],1,1]].filter(e=>!Number.isNaN(+e[0])),
 rage2s:R=>R.slamL.map(t=>[t,1,1.1]).concat(R.slamR.map(t=>[t,-1,1.1]),[[R.port-2,1,.9],[R.trap,-1,1.2]]),
 ults:R=>[[R.hold[0][1]-.25,1,1.5],[R.port-2,1,1.1]].concat(R.roots.map((t,i)=>[t-.1,i%2?-1:1,.95]),[[R.hold[1][1],1,1.25]])};
/* dernier assaut : il ne lui reste qu'un bras, il s'en sert pour tout : il l'enfonce pour les racines, pousse le porteur, martèle le sol, puis balaie */
const BU=(lt,R)=>{const a=R.hold[0][0],b=R.hold[0][1],p=R.port-1,M=[[0,0,0],[.9,-14,-92,2,1],[1.15,-14,-98,0,1],[1.36,0,2,1,.1],[a,0,4],[b-.5,26,-126,2,1],[b-.2,30,-134,0,1],[b-.06,0,3,1,.1],[b+.3,0,0],[99,0,0]];return su(M,lt)};
/* poing abattu au sol : il descend en arc par-dehors (tout droit, il passait contre l'épaule et le bras se retournait) */
const ARC={rage1s:R=>[[R.fists[1],'R'],[R.roots[0],'R'],[R.roots[1],'L']],rage2s:R=>R.slamR.concat([R.trap]).map(t=>[t,'R'])};
/* o : ce que la scène du jeu demande (bras déjà en mouvement) ; rend ce qu'attend sceneStump */
A_.souR=(lt,T,o,A)=>{const g=GS(),nm=A_.nm,fx=A_.ca<900?lt-A_.ca:-1;let q;
  if(EV[nm]){const R9=dk3(T3[nm]),c=COUP(lt,EV[nm](R9));q={L:nm==='ults'&&lt<R9.port+.2?BU(lt,R9):[0,0],R:[0,0],penche:c.p,tasse:c.t,tremble:c.z,seve:0,jaw:0,choc:nm==='ults'?[[1.36,-264,1.4],[R9.hold[0][1]-.06,-264,1.5]]:[]};
    if(nm!=='ults'&&fx>CT.hit-.7){const d=FD(fx,nm==='rage2s'?-1:1,nm==='rage2s');d.penche+=c.p;d.tasse+=c.t;d.t0=A_.ca;q=d}}
  else if(g.roar&&!nm){lt=T-g.roar.t0;q=RUG(lt,g.roar.t1-g.roar.t0)}else return null;
  if(ARC[nm])for(const [t,n]of ARC[nm](dk3(T3[nm]))){const a=A[n],d=w(lt,t-.65,t-.45),b=Math.sin(Math.PI*d*d)*(n==='L'?-1:1);if(a&&b){a.fi=[a.fi[0]+120*b,a.fi[1]];a.el=[a.el[0]+70*b,a.el[1]-30*Math.abs(b)]}}
  for(const n of['L','R']){const a=A[n];if(!a)continue;const m=q[n],s=n==='L'?-1:1,hv=cl(-m[1]/150,0,1);if(!m[0]&&!m[1])continue;a.fi=[a.fi[0]+m[0],a.fi[1]+m[1]];a.el=[a.el[0]+m[0]*.5+s*26*hv,a.el[1]+m[1]*.62];a.open=m[2]==null?a.open:mix(a.open,m[2],sm(w(hv,0,.2)));a.dir=[mix(a.dir[0],s*.25,hv),mix(a.dir[1],-1,sm(hv*1.6))]}
  const O=o.S||{},u=q.t0!=null?lt-q.t0:lt,vm=Math.max(O.vein||0,q.seve||0),S_={lean:(O.lean||0)*.4+q.penche*1.5,shake:(O.shake||0)+(q.tremble||0),jaw:Math.max(q.jaw||0,Math.min(.6,Math.abs(q.penche)*5))};if(vm)S_.vein=vm;if(q.jaw>.4)S_.trail=Math.max(O.trail||0,.5*q.jaw);
  return{A,S:S_,fin:S=>{S.bs=[S.bs[0]*(1-q.tasse*1.05),S.bs[1]*(1+q.tasse*1.5)]},sol:c=>q.choc.forEach(([t,x,f],i)=>{const v=u-t;if(v<0||v>.8)return;shards(c,STX+x,STY+8,v,Math.round(7*f),TE,130*f,i*7+3);SN.motte(c,STX+x,STY+10,Math.sin(Math.min(1,v/.4)*Math.PI)*.8*f,54,i+5)})}};
/* ---- le Cerf ---- */
const plus=(P,f)=>{P.feet=P.feet||{};for(const k in F0_){const b=P.feet[k]||[F0_[k][0]+(P.bx||0),F0_[k][1]];P.feet[k]=[b[0]+f[k][0]-F0_[k][0],b[1]+f[k][1]-F0_[k][1]]}},
 F0_={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]};
const ap=(u,Q)=>{const f={};for(const k in F0_){let x=0,y=0;for(const [t,d,X_,H]of Q[k]||[]){const q=w(u,t,t+d);if(q<=0)break;const a=x;x=mix(a,X_,sm(q));y=H*Math.sin(Math.PI*q)}f[k]=[F0_[k][0]+x,F0_[k][1]-y]}return f};
const ad=(P,o)=>{for(const k in o)P[k]=(P[k]||0)+o[k]};
/* il brame : tête basse, il gratte la terre, puis se dresse et le cri part vers le ciel */
A_.rugit=(P,T)=>{const r=GS().roar;if(!r)return P;const u=T-r.t0,D=r.t1-r.t0,c=.4*D,g=sm(w(u,0,.26*D))*(1-w(u,c-.1*D,c)),e=env(u-c+.02,.09,.46*D,.6*D),n=Math.sin(u*31)*e;
  ad(P,{neck:-.5*g+.3*e+.012*n,head:-.12*g-.5*e+.03*n,pitch:-.05*g+.09*e,drop:12*g-4*e,bx:16*g-8*e});P.jaw=.25*g+e;P.ear=Math.max(g,e);P.vein=.4*g+.8*e;
  plus(P,ap(u,{fn:[[.04*D,.13*D,-26,30],[.17*D,.1*D,10,3],[c-.06,.12*D,0,20]],hf:[[c-.04,.14*D,12,14],[.84*D,.12*D,0,8]]}));return P};
A_.cerR=(nm,P,lt,ca)=>{const R=dk3(T3[nm]);
  for(const t of R.raf||[]){const a=bmp(lt-t+.34,.2,.1),b=env(lt-t+.05,.06,.09,.3);ad(P,{bx:22*a-26*b,neck:.13*a-.1*b,head:.16*a-.12*b,pitch:.03*a-.045*b,drop:-4*a+9*b});P.jaw=Math.max(P.jaw||0,.5*b);P.ear=Math.max(P.ear||0,b);P.vein=Math.max(P.vein||0,.8*b)}
  for(const t of(R.stomps||[]).concat(R.stomp!=null?[R.stomp]:[])){const a=bmp(lt-t+.95,.34,.16),b=env(lt-t+.45,.06,.14,.5);ad(P,{bx:10*a-14*b,neck:.1*a-.16*b,head:-.08*a+.1*b,pitch:.085*a-.06*b,drop:-6*a+14*b});P.jaw=Math.max(P.jaw||0,.6*b)}
  if(nm!=='rage1c'){const k=bmp(lt-.55,.35,1.2);ad(P,{head:.1*Math.sin(lt*7)*k,neck:.05*Math.sin(lt*7+.7)*k});P.ear=Math.max(P.ear||0,k)}
  if(nm==='ultc')return P;const u=lt-ca,h=CT.hit,H2=h+CT.b2;if(u<h-.45)return P;
  /* il piétine ; le coup le dresse, le second éclair le secoue ; il s'écroule sur les genoux, puis se relève */
  const p=sm(w(u,h-.42,h-.12))*(1-w(u,h-.02,h+.04)),e=env(u-h,.06,.3,.42),f=env(u-H2,.05,.26,.56),l=env(u-H2-.4,.17,.5,1.15),z=Math.sin(u*64)*Math.max(e,f),v=u-h;
  const k0=v>0?1-sm(w(v,0,.12)):1;P.jaw=Math.max((P.jaw||0)*k0,e,f);
  ad(P,{neck:.14*p+.16*e+.24*f-.42*l,head:-.1*p-.36*e-.46*f+.2*l+.02*z,pitch:.02*p+.2*e+.13*f-.13*l,drop:-4*p-12*e-6*f+34*l,bx:8*p+24*e+30*f+16*l+2.5*z});P.ear=Math.max(p,e,f);P.eyes=v>0?1-.85*env(v,.05,1.1,1.75):1;
  plus(P,ap(u,{fn:[[h-.4,.14,8,24],[h-.2,.14,0,26],[h+.04,.2,30,64],[H2+.3,.16,-6,30],[H2+1.05,.24,0,24]],ff:[[h-.3,.14,8,20],[h+.02,.22,26,54],[H2+.34,.16,14,26],[H2+1.22,.24,0,20]],hn:[[h-.34,.14,8,14],[h+.1,.17,30,18],[H2+.9,.22,0,14]],hf:[[h-.24,.14,8,12],[h+.2,.17,30,16],[H2+1.08,.22,0,12]]}));return P}}
return A_})();

function sceneStump(c,lt,T,o){o=o||{};const wd=GS().wd||{},A0=o.A||armsRest(T),G=o.nm?GES.souche(o.nm,lt,T,o):GES.souR(lt,T,o,A0),A=G?G.A:A0;if(wd.armR)delete A.R;
  const S=stumpLife(stumpPose(Object.assign({t:T},wd.crown?{crown:1,crownFall:1}:{},wd.armR?{sh:{R:'torn'}}:{},o.S||{},G?G.S:{})),A,T,lt,G?null:o.hits);if(G)G.fin(S);
  frame(c,T,Object.assign({piece:!!wd.crown||undefined,under:wd.armR?c=>armDown(c,1):null,boss:c=>{lieS(S,A);drawStump(c,S);drawArms(c,S,A,o.vein);if(G)G.sol(c)}},o.F||{}))}

/* ---------- forme II : marche, galop, poses ---------- */

/* le cerf : les blessures déjà reçues (poitrail ouvert, ramure fleurie puis brisée) s'ajoutent à la pose, sauf dans les rages et l'ultime qui les jouent eux-mêmes */
const LIC={},LIS={},cle3=()=>GES.cle+'|'+(S.roar?S.roar.t0:0);   /* d'un sort au suivant, le corps glisse (LB.lie) */
/* la souche : son tronc et ses deux bras */
function lieS(Z,A){if(S.mode!=='play')return;const M={lean:Z.lean||0,bs:Z.bs||[1,1]},rep={lean:0,bs:[1,1]},bras={el:[0,0],fi:[0,0],dir:[0,1],open:.5};for(const n of['L','R'])if(A[n]){M[n]=A[n];rep[n]=bras}LB.lie(LIS,M,cle3(),gt,rep);Z.lean=M.lean;Z.bs=M.bs;for(const n of['L','R'])if(A[n])A[n]=M[n]}
function stag(c,o){if(GES.cap){GES.cap(o);return}o=DY3.cerf(o);if(S.mode==='play'){const b=o.bx||0,f=(x,y)=>[x+b,y];o=LB.lie(LIC,Object.assign({},o),cle3(),gt,{x:CX,bx:0,drop:0,pitch:0,neck:0,head:0,jaw:0,ear:0,eyes:1,feet:{fn:f(-122,0),ff:f(-80,-9),hn:f(118,0),hf:f(154,-9)}})}if(!RAGESC){const wd=GS().wd||{},p3=!!wd.open,p4=!!wd.ant;
    o=Object.assign({},o,{pal:Math.max(o.pal||2,p4?4:p3?3:2),bloom:Math.max(o.bloom||0,p3?1:0)*(o.bloomK==null?1:o.bloomK),open:Math.max(o.open||0,p3?1:0),grow:Math.max(o.grow||0,p4?1:0),trail:Math.max(o.trail||0,p4?.6:0),antN:o.antN||(p4?ANT_REST:null)})}
  const P=stagPose(o);drawStag(c,FILM&&FILM.cerf&&!RAGESC?FILM.cerf(P,TN):P)}

/* ===================== combos : outils communs ===================== */
/* le relâcher se lit sur le sort : le vortex du tenir (plus bas, « le tenir et son vortex ») ; ici les porteurs (own 1) gardent leur arc d'ambre au relâcher, les autres tenues passent par le vortex */
const BALL=[VX+DOME+14,GYW-82];
function releaseFx(c,lt,holds,own){holds.forEach(([a,b])=>{if(own!==1){vortex(c,lt,'g'+own+b,{mat:own,N:30,seed:b*10|0,a,b});return}
  /* porteur : les flammes de sa bougie sont attirées et se condensent en petite boule de feu devant le Veilleur ; relâcher = elle éclate en braises (planche c3-vortex-relachers, 21 déc. 2026) */
  vortex(c,lt,'pf'+b,{mat:'flame',N:12,seed:b*10|0,a,b,soft:1,small:1,birth:i=>a+.05+i*.03,nat(i,t,V){const st=vstOf(b);if(!st||st.ch==null||t<st.ch)return null;
    const x=lerp(PORT.x0,SHIELD[0]+34,pg(Math.min(t,st.res==='ok'&&st.rt!=null?st.rt:b),b-PORT.walk,b)),R=V.rr[i];return[x-22*PORT.s+(R[0]-.5)*10,GYW-64+(R[1]-.5)*12-Math.sin(t*9+i)*2,R[2]*6,2.2+R[3]*1.4,1]}})})}
const wound=(lt,ca)=>ca==null?0:ez(pg(lt,ca+CT.hit,ca+CT.hit+.25));
/* ===================== contres des rages et des ultimes : instants du coup, secousse, boss sonné ; le dessin est dans 29-contres-finaux.js ===================== */
const CT={charge:.55,hit:.9,b2:.34,dur:2.9};
const star=(c,x,y,r,n,rot,col,ins)=>{if(r>1)LB.fx.etoile(c,x,y,r,n,rot,col,ins)};
/* le contre d'une rage ou d'un ultime : secousse (u = temps depuis son départ) ; ce qu'on voit : CF3 (29-contres-finaux.js), dessiné par draw */
const cShake=(u,big)=>u==null?0:bump(u,CT.hit-.01,CT.hit+.02,CT.hit+.8)*(big?11:8)+bump(u,CT.hit+CT.b2,CT.hit+CT.b2+.02,CT.hit+CT.b2+.4)*4;
/* stun du boss : sonné, il plie, puis se reprend */
const cStun=u=>u==null?0:bump(u,CT.hit,CT.hit+.15,CT.hit+1.6);
const contreShake=(lt,ca)=>cShake(ca==null?null:lt-ca);
const contreFlash=(lt,ca)=>0;

/* bras de la souche : poing direct (gauche, sur le bouclier) ; poing au sol (droit) qui fait jaillir une racine sous le Veilleur */
function slamL(a,lt,ti){const up=ez(pg(lt,ti-.9,ti-.3)),dn=ei(pg(lt,ti-.25,ti)),bk=sm(pg(lt,ti+.3,ti+.9));if(lt<ti-.9||lt>ti+.9)return 0;
  const R={el:a.el,fi:a.fi},hiE=[-150,-262],hiF=[-212,-330],hF=toS([344,392]),hE=[-262,-196];let el=L2(R.el,hiE,up),fi=L2(R.fi,hiF,up);if(dn>0){el=L2(hiE,hE,dn);fi=L2(hiF,hF,dn)}if(bk>0){el=L2(hE,R.el,bk);fi=L2(hF,R.fi,bk)}
  a.el=el;a.fi=fi;a.dir=dn>0&&bk<1?[-1,.2]:[-.3,1];a.open=dn>0&&bk<1?.15:lerp(.55,1,up);return 1}
function slamR(a,lt,ti){const t0=ti-.45;if(lt<t0-.8||lt>t0+.9)return 0;const up=ez(pg(lt,t0-.8,t0-.25)),dn=ei(pg(lt,t0-.2,t0)),bk=sm(pg(lt,t0+.3,t0+.9));
  const hiE=[200,-250],hiF=[150,-330],gF=[110,-4],gE=[190,-120];let el=L2(a.el,hiE,up),fi=L2(a.fi,hiF,up);if(dn>0){el=L2(hiE,gE,dn);fi=L2(hiF,gF,dn)}if(bk>0){el=L2(gE,a.el,bk);fi=L2(gF,a.fi,bk)}
  a.el=el;a.fi=fi;a.dir=dn>0&&bk<1?[0,1]:[.3,1];a.open=dn>0&&bk<1?1:a.open;return 1}
/* bras arraché : il tombe et reste au sol */
/* le bras de la souche, tombé au sol ; le contre de la rage 1 du cerf le prend et le brûle */
function armDown(c,k){if(S.part===2&&(S.wd&&S.wd.open||CF3.k==='cerf1'&&CF3.u>=.3))return;return BN.armDown(c,k,STX,STY);}
/* pas du cerf : sabot levé puis frappé (ti-0,45), l'onde court jusqu'au Veilleur (ti) */
const stompLift=(lt,ti)=>bump(lt,ti-.85,ti-.62,ti-.45);
function stompOnde(c,lt,ti,x0){if(lt>ti-.45&&lt<ti)onde(c,lerp(x0,SHIELD[0]+10,pg(lt,ti-.45,ti)))}
const jabOf=(lt,hits)=>hits.reduce((m,ti)=>Math.max(m,bump(lt,ti-.22,ti,ti+.2)),0);
const LOWER=(low,jab)=>({bx:-100*low-26*jab,pitch:-.07*low,neck:-.92*low-.06*jab,head:-.42*low-.12*jab});
/* repères du monde */
const TRUNK=[STX+6,STY-170];
const CHEST=[CX-72*B3.SC,CY-218*B3.SC],ANTW=[CX-182,CY-312];
const ANT_REST={x:478,y:494,rot:-1.42};
const breakAnt=(lt,ti)=>{if(ti==null||lt<ti)return null;const k=pg(lt,ti,ti+.8);return{x:lerp(ANTW[0],ANT_REST.x,ez(k)),y:lerp(ANTW[1],ANT_REST.y,ei(k)),rot:lerp(0,ANT_REST.rot,ez(k))}};

/* ===================== sorts : la forêt elle-même (graines, feuilles, champignons, lierre, lucioles, branches) ===================== */
const LEAF=['#9a6a2c','#b8823a','#cf9c4c','#7a5424'];        /* feuilles mortes : bruns chauds éteints */
const LEAFV=['#4f7a32','#6a9440','#86ad52'];                   /* feuilles vives */
/* jeune pousse qui jaillit d'une graine et fouette (g : croissance 0-1, wh : fouet 0-1 vers la gauche) */
/* vesse-de-loup : elle sort de terre, enfle, crève en nuage de spores (b : éclatement en s) */
/* luciole : petit point de sève, lueur courte (sprite ≤ 18 px) */

/* difficulté : Facile / Normal / Difficile (aucune accélération : nombre d'éléments, pièges, maintiens) */
const DF=o=>o[S.dk];

const IVY=[-1,1].map(s=>{const P=[];for(let i=0;i<=30;i++){const v=i/30;if(v<.45){const u=v/.45;P.push([lerp(STX-150,VX+s*DOME*.95,u)+Math.sin(u*9)*8,GYW+6-Math.sin(u*Math.PI)*6])}else{const u=(v-.45)/.55,a=s<0?Math.PI-u*Math.PI*.5:u*Math.PI*.5;P.push([VX+Math.cos(a)*DOME,GYW-Math.sin(a)*DOME])}}return P});
/* ronce : brins épineux qui s'enroulent sur le dôme (u : pousse) */

/* ===================== le tenir et son vortex (planche validée c3-tenir-vortex, Kevin 13 déc. 2026 ; docs/decisions/2026-12-13-tenir-vortex.md) =====================
   Le vortex n'existe que pendant le tenir chargé : th.vx (20-p1-logic.js) est posé dès que la tenue atteint LB.HERO_T.release.min, pas avant le début de la tenue du sort (th.hs).
   Les éléments du sort quittent leur chemin, aspirés en spirale (un sens, trois bras), et se rangent un à un sur une boule nette devant le Veilleur (BALL).
   Boule pleine (fenêtre de parade avant le contact, dgv().act) : elle se tasse, tremble, se fend et crépite (le signal, image ; le son : 84-sfx.js).
   Issues : relâcher dans la fenêtre = la boule éclate, le sort est dissipé (pas de renvoi au boss) ; trop tôt = le vortex se défait, la boule éclate sur lui ;
   pas tenu = le sort suit son chemin et frappe ; trop tard ou fatigue = la boule retombe sur le dôme qui cède (LB.domeCrush, 28-p1-render.js). Aucun repère sur le Veilleur ni sa lanterne.
   VT : durées et mesures du dessin (s, px) : inn = entrée d'un élément dans la spirale, spin = tours par seconde, R0 / Rs / Rr = rayons de départ, rb = rayon de la boule,
   rb = grosse boule des tenir qui absorbent les éléments (lisible) ; sm = échelle des petits vortex des renvois d'ennemis (porteurs : o.small) ;
   full = tassement de la boule pleine, tr = son tremblement (x, y, gonflement), tot / tard = trajet de la boule jusqu'au Veilleur / au dôme. */
const VT={inn:.45,spin:3.4,R0:105,Rs:38,Rr:24,rb:30,sm:NOY.r.p3/30,full:.08,tr:[5.5,4,.05],tot:TENIR.boule,tard:.26};   /* tot, tard : le trajet glisse (départ et arrivée en douceur), jamais d'à-coup */
const HB=[VX+18,GYW-80];   /* là où le sort touche le Veilleur */
const VMAT={
  thorn:{cols:['#c9bd94','#22200f','#a89a6e','#3a3320'],sh:'tri',core:'#22200f',mid:'#3a3320',sz:8},
  leaf:{cols:LEAF,sh:'leaf',core:'#4a3418',mid:'#7a5424',sz:8},
  spore:{cols:['#d8cfa8','#b8ac84','#e2dcaa','#8a7f61'],sh:'dot',core:'#8a7f61',mid:'#b8ac84',sz:6},
  fly:{cols:['#ebfaaa'],sh:'fly',core:'#4a5a20',mid:'#7a9436',sz:4},
  bark:{cols:['#3a2b19',LEAFV[0],'#6a5a34',LEAFV[1]],sh:'mix',core:'#2a1f12',mid:'#4a3a22',sz:7},
  gust:{cols:LEAF.concat(['#dce2c8']),sh:'leaf',core:'#4a3418',mid:'#7a5424',sz:8},
  dust:{cols:['#8a7f61','#5a4630','#b8ac84'],sh:'dot',core:'#3a2f1e',mid:'#5a4630',sz:6},
  flame:{cols:['#ffd070','#ff9a35','#ffe08a'],sh:'flame',core:'#3a1a08',mid:'#a2481a',sz:5},   /* porteurs : les flammes des bougies (planche c3-vortex-relachers) */
  feu:{cols:['#ffd070','#ff9a35','#ffe08a'],sh:'feu',core:'#3a1a08',mid:'#a2481a',sz:7.6},
  seve:{cols:['#5f8a2a','#9cc23a','#ecfaaa','#9cc23a'],sh:'seve',core:'#2c4016',mid:'#5f8a2a',sz:6},
  brume:{cols:['#b9c6b4','#8fa398','#d6ddc8'],sh:'bouffe',core:'#3c4c46',mid:'#7d9188',sz:6},
  petal:{cols:['#ece08c','#d8a85a','#f2e8b0'],sh:'petal',core:'#4a3a18',mid:'#8a7a38',sz:6}};   /* charge fleurie : les fleurs semées par ses sabots */
const BGR=()=>VK>1?[BALL[0]+(VK-1)*40,BALL[1]-(VK-1)*16]:BALL;
const RB=()=>VT.rb*(VK>=1?1.2:1);let VXS=[],VK=1;   /* VK : échelle du vortex en cours (1, ou VT.sm pour un renvoi d'ennemi) */   /* tenues de la scène en cours (posées par layers) : {b, ch, res, rt} en secondes depuis le départ de la scène */
const vstOf=b=>VXS.find(h=>Math.abs(h.b-b)<.03)||null;
/* personne sous le dôme : ce qui tourne se referme sur lui et l'atteint quand la marge est passée, à l'heure du coup (0 à sa place, 1 sur lui) ; un dôme levé à temps le repousse */
const ferme=(st,t)=>!st||st.hs==null||st.ch!=null?0:ez(cl((t-st.hs-TENIR.grace+.2)/.2))*(!st.res&&S.held?1-ez(cl((gt-S.pressT)/.13)):1);
/* fin de l'objet du sort (ronce, branche) : cassé net au bon relâcher, il frappe sinon */
const vEnd=st=>!st||!st.res?99:st.res==='tot'?st.rt+VT.tot:st.res==='tard'?st.rt+VT.tard:st.rt;
const vAct=()=>dgv().act,vGrace=()=>LB.hero.dur('block').grace;
/* une bouffée de brume, cuite une fois par forme : la matière de fumée du jeu */
const BFC=[];function bouffeC(k){if(BFC[k])return BFC[k];const e=document.createElement('canvas');e.width=e.height=96;const g=e.getContext('2d'),r=rndS(61+k*7),L=[];for(let i=0;i<7;i++){const a=r()*6.283,d=16*r();L.push([48+Math.cos(a)*d,48+Math.sin(a)*d*.8,15+9*r()])}for(const [x,y,q]of L){const G=g.createRadialGradient(x-q*.2,y-q*.3,0,x,y,q*1.25),h=['214,222,202','176,192,174','150,170,156','198,208,188','164,182,166'][k];G.addColorStop(0,'rgba('+h+',.5)');G.addColorStop(.5,'rgba('+h+',.3)');G.addColorStop(1,'rgba('+h+',0)');g.fillStyle=G;g.beginPath();g.arc(x,y,q*1.25,0,7);g.fill()}return BFC[k]=e}
function vchip(c,M,i,x,y,s,rot,al){if(al<=0)return;const col=M.cols[i%M.cols.length],sh=M.sh==='mix'?(i%2?'leaf':'tri'):M.sh;c.save();c.globalAlpha*=Math.min(1,al);
  if(sh==='feu')LB.matiere.flammeche(c,x,y,rot+Math.PI,s*2.7,s*5+i,gt);else if(sh==='bouffe'){const z=s*2.5+4,e=bouffeC(i%5);c.globalAlpha*=.72;c.drawImage(e,x-z,y-z,z*2,z*2)}else if(sh==='seve'){c.fillStyle=col;LB.fx.perle(c,x,y,Math.cos(rot)*95,Math.sin(rot)*95,s*.68)}else if(sh==='petal')SN.petale(c,x,y,s,rot,i);else if(sh==='leaf'||sh==='petal')leaf(c,x,y,s,rot,col);else if(sh==='fly')firefly(c,x,y,1,false,Math.max(1,s/4.3));else if(sh==='dot'||sh==='tri')SN.chip(c,sh,col,x,y,s,rot);else if(sh==='flame')flammeA(c,x,y+s*.9,s*.9,s*3,Math.sin(rot*3)*.25,rot*2+i,1);
  else{c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();if(sh==='dot')c.arc(0,0,s*.5,0,TAU);else{c.moveTo(-s,s*.5);c.lineTo(s*1.2,0);c.lineTo(-s,-s*.5)}c.fill()}
  c.restore()}
/* la boule : le noyau commun (26-fx.js, NOY), fait de la matière du sort ; fentes quand elle est pleine */
function vball(c,m,x,y,r,cr,seed,lt){noyau(c,m,x,y,r,{seed,time:lt,gy:GYW});noyauDessus(c,m,x,y,r,cr,seed)}
/* tirages fixes de chaque tenue (clé : scène, difficulté, tenue) ; tb = naissance de chaque élément, te = au-delà, il n'est plus aspiré (rafale déjà passée) */
const VC={};
function vset(key,o){const k=key+'|'+S.dk;let V=VC[k];if(V)return V;const r=rnd(o.seed|0),M=VMAT[o.mat]||VMAT.dust;V=VC[k]={r:[],rr:[],sz:[],tb:[],te:o.te?[]:null};
  for(let i=0;i<o.N;i++){V.r.push(r());V.rr.push([r(),r(),r(),r()]);V.sz.push(M.sz*(.8+r()*.5))}
  for(let i=0;i<o.N;i++){V.tb.push(o.birth?o.birth(i):-99);if(V.te)V.te.push(o.te(i))}return V}
/* remplissage de la boule (0 à 1) : du début du sort (o.a) jusqu'à la boule pleine, seulement depuis que le vortex tourne */
/* entrée dans la spirale : VT.inn, raccourcie si la tenue commence tard, pour que la boule soit toujours pleine à l'ouverture de la fenêtre (jamais d'éclatement avant d'avoir pu charger) */
const vInn=(o,st)=>Math.max(.12,Math.min(VT.inn,o.b-vAct()-st.ch));
function vk(o,st,t){if(!st||st.ch==null||t<st.ch)return 0;if(st.rt!=null)t=Math.min(t,st.rt);return pg(t,o.a,o.b-vAct())*ez(pg(t,st.ch,st.ch+vInn(o,st)))}
function vballC(o,t){const BALL=BGR();const f=o.b-vAct(),full=t>=f;return{C:full?[BALL[0]+Math.sin(t*70)*VT.tr[0],BALL[1]+Math.cos(t*83)*VT.tr[1]]:BALL,sc:1-.14*ez(pg(t,f,f+VT.full))+(full?VT.tr[2]*Math.sin(t*38):0),cr:full?.45+.55*pg(t,f,o.b+vGrace()):0,full}}
function vpos(V,N,i,t,k,C,sc){const q=sm(cl((k-(i/N)*.5)/.5)),   /* chaque élément se range à son tour ; le dernier pile quand la fenêtre s'ouvre (boule pleine = on peut relâcher, jamais avant) */
  rr=RB()*VK*.88*sc*Math.sqrt((i+.5)/N),a0=i*2.39996,R0=(VT.R0+(i%3)*VT.Rs+V.r[i]*VT.Rr)*(VK<1?.65:1),R_=lerp(R0,rr,q),an=a0+(1-q)*(t*VT.spin+(R_-rr)/42);
  return[C[0]+Math.cos(an)*R_,C[1]+Math.sin(an)*R_*.8,q,an]}
/* position d'un élément avant l'issue : son chemin naturel (o.nat), aspiré par le vortex pendant le tenir ; sans chemin, il n'existe que dans le vortex */
function vposA(o,V,st,i,t){if(o.cer)return t<V.tb[i]?null:o.cer(i,t,V,st);const n=o.nat?o.nat(i,t,V):null;if(t<V.tb[i])return null;if(!st||st.ch==null||t<st.ch)return n;
  const cs=Math.max(st.ch,V.tb[i]);if(V.te&&cs>V.te[i])return n;
  const w=ez(pg(t,cs,cs+vInn(o,st))),k=vk(o,st,t),B=vballC(o,t),v=vpos(V,o.N,i,t,k,B.C,B.sc),s=V.sz[i];
  if(!n)return[v[0],v[1],v[3]*2,s*(!o.small?1.3:.8),1];
  return[lerp(n[0],v[0],w),lerp(n[1],v[1],w),lerp(n[2],v[3]*2+i,w),lerp(n[3],s*(!o.small?1.2+.2*v[2]:1-.25*v[2]),w),lerp(n[4],1,w),n[5]!=null&&w<.5?n[5]:1]}
/* une tenue : o = {mat, N, seed, a, b, birth(i), nat(i,t,V), te(i)} ; renvoie son état (vstOf) */
function vortex(c,lt,key,o){const st=vstOf(o.b);if(!st&&!o.nat)return null;if(LEC.dos){if(st&&st.res)return st;const V=vset(key,o),M=SN.VM[o.mat]?Object.assign({},VMAT[o.mat],SN.VM[o.mat]):VMAT[o.mat];VK=o.gros||1;for(let i=0;i<o.N;i++){const p=vposA(o,V,st,i,lt);if(p&&p[5]<0){c.save();c.globalAlpha*=.78;vchip(c,M,i,p[0],p[1],p[3],p[2],p[4]);c.restore()}}return st}VK=o.small?VT.sm:o.gros||1;const V=vset(key,o),M=SN.VM[o.mat]?Object.assign({},VMAT[o.mat],SN.VM[o.mat]):VMAT[o.mat]||VMAT.dust,N=o.N,res=st&&st.res,d=res?lt-st.rt:-1;
  if(!res){/* avant l'issue */
    const k=vk(o,st,lt),on=!!st&&st.ch!=null&&lt>=st.ch,B=vballC(o,lt);
    const nv=!o.small,rk=RB()*VK*B.sc*(nv?.22+.78*k:.3+.7*k),nk=nv&&on?sm(pg(lt,st.ch,st.ch+.22)):0;if(nk>0)SN.tourbillon(c,o.mat,M.cols,B.C,rk,k,nk,lt,B.full?1:0,VT.spin);if(on&&k>0)vball(c,o.mat,B.C[0],B.C[1],rk,0,o.seed,lt);   /* le cœur mat, puis les éléments rangés par-dessus : la boule se lit faite d'eux */
    for(let i=0;i<N;i++){const p=vposA(o,V,st,i,lt);if(p&&!(p[5]<0))vchip(c,M,i,p[0],p[1],p[3],p[2],p[4])}
    if(on&&k>0)noyauDessus(c,o.mat,B.C[0],B.C[1],rk,B.full?B.cr:0,o.seed);
    return st}
  if(res==='ok'&&o.rv)return st;if(res==='ok'&&!o.small&&RVT.kind(o)){const g=GS(),z=g.cfx,k=RVT.kind(o);if(!z||z.t0<gt-d-.01||gt<z.t0-.25){RVT.sort(c,k,d,gt);g.rv={k,t0:gt-d,im:gt}}return st}   /* z : un contre parti après ce relâcher, pas celui d'une série d'avant ; rv : la boule en vol, que draw() finit si sa scène s'arrête */
  if(d>1)return st;
  const t0=st.rt,k0=vk(o,st,t0),B0=vballC(o,t0),r0=RB()*VK*B0.sc*(!o.small?.22+.78*k0:.3+.7*k0),q=rnd((o.seed|0)+7),dm=[VX+40,GYW-DOME+14];
  for(let i=0;i<N;i++){const p=vposA(o,V,st,i,t0),rv=q(),ra=q();if(!p)continue;
    if(res==='ok'){const a=Math.atan2(p[1]-HB[1],p[0]-HB[0])+(ra-.5)*1.4,v=260+rv*300;   /* dissipé : les éléments partent loin du Veilleur, jamais sur lui */
      vchip(c,M,i,p[0]+Math.cos(a)*v*d,p[1]+Math.sin(a)*v*d*.8+380*d*d,p[3],p[2]+d*9*(rv-.5),1-pg(d,.45,.9))}
    else if(p[5]<1){const u=ez(pg(d,0,.2)),e=Math.max(0,d-.2),a=Math.atan2((p[1]-HB[1])*2,p[0]-HB[0])+d*7,R0=Math.hypot(p[0]-HB[0],(p[1]-HB[1])*2),R=lerp(R0,20+ra*16,u)+150*rv*e;   /* il tournait encore autour du Veilleur : il se referme sur lui en vrille, puis s'éparpille */
      vchip(c,M,i,HB[0]+Math.cos(a)*R,HB[1]+Math.sin(a)*R*.5+lerp(0,(rv-.5)*70,u)+230*e*e,p[3],p[2]+d*8,1-pg(d,.45,.95))}
    else if(res==='tot'){if(d<VT.tot){const u=sm(d/VT.tot);vchip(c,M,i,lerp(p[0],HB[0]+(ra-.5)*30,u),lerp(p[1],HB[1]+(rv-.5)*50,u),p[3],p[2],1)}
      else{const e=d-VT.tot,a=-Math.PI*.5+(ra-.5)*3.2,v=160+rv*220;vchip(c,M,i,HB[0]+Math.cos(a)*v*e,HB[1]+Math.sin(a)*v*e+420*e*e,p[3],p[2]+e*8,1-pg(e,.3,.6))}}
    else if(res==='tard'){const tg=[VX+(p[0]-VX)*.35,GYW-DOME*.75+(rv-.5)*30];if(d<VT.tard){const u=sm(d/VT.tard);vchip(c,M,i,lerp(p[0],tg[0],u),lerp(p[1],tg[1],u),p[3],p[2],1)}
      else{const e=d-VT.tard;vchip(c,M,i,tg[0]+(ra-.5)*160*e,tg[1]+520*e*e,p[3],p[2]+e*6,1-pg(e,.35,.7))}}
    else{const a=-Math.PI*.5+(ra-.5)*3.4,v=140+rv*200;vchip(c,M,i,p[0]+Math.cos(a)*v*d,p[1]+Math.sin(a)*v*d+420*d*d,p[3],p[2]+d*8,1-pg(d,.3,.6))}}
  /* la boule elle-même */
  if(st.ch!=null){const cs=[M.core,M.mid,M.cols[0]];if(res==='ok')shards(c,BALL[0],BALL[1],d,16,cs,320,o.seed|0,-.45,2.2);
    else if(res==='tot'){if(d<VT.tot){const u=sm(d/VT.tot);vball(c,o.mat,lerp(BALL[0],HB[0],u),lerp(BALL[1],HB[1],u),r0*(1-u*.5),0,o.seed,lt)}else shards(c,HB[0],HB[1],d-VT.tot,16,cs,260,o.seed|0)}
    else if(res==='tard'){if(d<VT.tard){const u=sm(d/VT.tard);vball(c,o.mat,lerp(BALL[0],dm[0],u),lerp(BALL[1],dm[1],u),r0,B0.cr,o.seed,lt)}else shards(c,dm[0],dm[1],d-VT.tard,18,cs,260,o.seed|0)}}
  if(res==='none'&&o.nat&&!o.soft)shards(c,HB[0],HB[1],d,18,[M.core,M.mid].concat(M.cols),240,(o.seed|0)+3);
  return st}

/* --- forme I · 1 : Semis (angles variés, puis la ronce à tenir) --- */

function semisSc(c,lt,T,cerf){
  const G0=cerf?[ANTC[0]-6,ANTC[1]+46]:[STX-80,STY-300],Q=DF(T3.semis),hits=Q.h.map(h=>h[0]),H_=[Q.R],sh=bump(lt,.1,.35,.9),A=armsRest(T);if(sh>0)for(const k of['L','R']){const a=A[k];a.fi=L2(a.fi,[a.fi[0]*.9,-240],sh*.6);a.dir=[a.dir[0],-1];a.open=1}
  const X=Q.h.map(([ti,k],i)=>k==='bas'?SHIELD[0]+44+(i%2)*22:430-(i%2)*20),R0=Q.R[0],R1=Q.R[1],gr=t=>ez(pg(t,R0-.5,R0)),rg=gr(lt);
  /* la ronce : ses épines sont les éléments du sort (vortex) ; la tige nue reste, cassée net au bon relâcher */
  const VS={mat:'thorn',N:26,seed:11,a:R0-.45,b:R1,birth:i=>R0-.5+(i/26)*.5,
    nat(i,t,V){const R=V.rr[i],P=IVY[i%2],p=P[Math.max(2,Math.round(30*gr(V.tb[i])))],sq=ferme(vstOf(R1),t);
      return[lerp(p[0]+(R[0]-.5)*10,HB[0]+(R[1]-.5)*40,sq),lerp(p[1]-6+(R[2]-.5)*10,HB[1]+(R[3]-.5)*60,sq),R[0]*6,V.sz[i],ez(pg(t,V.tb[i],V.tb[i]+.12))]}},
    end=vEnd(vstOf(R1)),rb=lt-end;
  const F={hero:heroCombo(lt,hits,H_),
    mid:c=>{Q.h.forEach(([ti,k],i)=>{   /* Semis : la pousse grandit depuis son gland sur 0,55 s, comme avant la PR 332 (retour APK de Kevin : « c'était mieux quand elles grandissaient ») */
      const fall=pg(lt,.4+i*.1,.85+i*.1),g=pg(lt,ti-.7,ti-.15),wh=bump(lt,ti-.12,ti,ti+.25),dry=sm(pg(lt,ti+.4,ti+1.2)),x=X[i];
      if(fall>0&&fall<1)acorn(c,lerp(G0[0]+i*20,x,fall),lerp(G0[1],GYW+4,fall*fall)-Math.sin(fall*Math.PI)*60,7,fall*8);if(fall>=1&&g<=0)acorn(c,x,GYW+2,7,.4);
      c.save();if(dry>0)c.globalAlpha=1-dry*.8;const rk=rateH(ti,lt)*(1-sm(pg(lt,ti+.12,ti+.4)));   /* sans garde, elle s'allonge et cingle jusqu'à lui */if(k==='bas')sapling(c,x-26*rk,GYW+6,g*(1-dry*.4),Math.max(wh*1.1,dry*.6,1.05*rk),T,i+3,120+48*rk);else sapling(c,x,GYW+6,g,Math.max(sm(pg(lt,ti-.25,ti))*1.55,dry*1.5),T,i+7,300);c.restore()});
      /* le gland noir de la ronce */const fr=pg(lt,.9,1.3);if(fr>0&&lt<Q.R[0])acorn(c,lerp(G0[0]+20,VX+40,fr),lerp(G0[1],GYW+4,fr*fr)-Math.sin(fr*Math.PI)*50,8,fr*6);
      const st=vstOf(R1),cv=CRX();   /* tenir raté : la ronce ne se dénoue pas, le dôme casse et elle se referme sur le Veilleur, à l'heure du coup ; sans dôme, de même quand la marge est passée */
      if(cv<99&&!(st&&st.res==='none')){if(lt<cv+.9){c.save();c.globalAlpha=1-pg(lt,cv+.6,cv+.9);bramble(c,lt<cv?rg:1,T,2*sm(pg(lt,cv,cv+TENIR.boule)),1);c.restore()}}else if(rb<(st&&st.res==='none'?.45:0)){c.save();c.globalAlpha*=1-pg(rb,.15,.45);bramble(c,rg,T,2*ferme(st,lt),1);c.restore()}},
    over:c=>{if(sh>0)shards(c,cerf?ANTC[0]:STX-20,cerf?ANTC[1]:STY-330,lt-.2,10,LEAF,200,9);if(cerf)GES.solC(c,lt,GES.sabots(hits).concat([[R1,CX-104*B3.SC,1.3]]));
      if(rb>=0&&rb<.6&&(CRX()>=99||(vstOf(R1)||{}).res==='none'))shards(c,VX,GYW-80,rb,22,['#22200f','#3a3320','#c9bd94'],300,19);hitFx(c,lt,hits,53);vortex(c,lt,'semis',VS)}};
  if(cerf)sceneCerf(c,lt,T,'semisC',F);else sceneStump(c,lt,T,{nm:'semis',S:{shake:sh*2.5},A,hits:hits.concat(R1),F})}
/* un sort de la souche porté par le cerf : la même scène, son corps à lui */
function sceneCerf(c,lt,T,nm,F){const P=stagCombo(lt,T,{pal:2});GES[nm](P,lt);frame(c,T,Object.assign({shell:1,debris:99,under:c=>armDown(c,1),boss:c=>stag(c,P)},F))}
reg('semis',5.85,(c,lt,T)=>semisSc(c,lt,T,0));
reg('semisC',5.85,(c,lt,T)=>semisSc(c,lt,T,1));

/* --- forme I · 2 : Ronde de feuilles (tenir, relâcher ; elle se reforme) --- */

reg('ronde',5.6,(c,lt,T)=>{
  const Q=DF(T3.ronde),H_=Q.H,sw=sm(pg(lt,.2,.9))*(1-sm(pg(lt,1.2,1.8))),A=armsRest(T);A.L.fi=L2(A.L.fi,[-300,-30],sw);A.R.fi=L2(A.R.fi,[290,-30],sw);
  if(H_[1]){const s2=bump(lt,H_[1][0]-.8,H_[1][0]-.4,H_[1][0]);A.R.fi=L2(A.R.fi,[300,-60],s2)}
  const VO=c=>{LEC.vents(c,lt,H_,LEC.dos);H_.forEach(([a,b],w)=>vortex(c,lt,'ronde'+w+('+'),{mat:'leaf',N:66,seed:12+w*5,a:a-.45,b,birth:i=>(w?a-.8:.3)+(i%8)*.045,
      nat(i,t,V){return LEC.ronde(i,t,V,w,a,b);}}));};
  sceneStump(c,lt,T,{nm:'ronde',A,hits:H_.map(h=>h[1]).concat(Q.sw?[Q.sw]:[]),F:{hero:heroCombo(lt,Q.sw?[Q.sw]:[],H_),mid:c=>{LEC.dos=1;VO(c);LEC.dos=0;},over:c=>{
    /* les feuilles mortes se lèvent et tournent autour du Veilleur en se resserrant ; tenir : la ronde quitte son cercle et s'enroule en boule (vortex) */
    VO(c);
    /* l'essaim serré qui revient de derrière la souche */
    if(Q.sw){const ti=Q.sw,v=pg(lt,ti-1.1,ti),r2=rnd(33);if(v>0&&v<1){const q=bzAt([STX+60,STY-260],[STX-120,-40],[SHIELD[0]+14,SHIELD[1]-6],fly(v));for(let i=0;i<34;i++)leaf(c,q[0]+(r2()-.5)*60*(1-v*.6),q[1]+(r2()-.5)*40*(1-v*.6),8+r2()*5,T*6+i,LEAF[i%4])}
      if(lt>ti&&lt<ti+.5){if(gotHit(ti)){const d=lt-ti,q=HB,r3=rnd(33);if(d<HITG)for(let i=0;i<34;i++)leaf(c,q[0]+(r3()-.5)*24,q[1]+(r3()-.5)*16,8+r3()*5,T*6+i,LEAF[i%4]);shards(c,q[0],q[1],d,16,LEAF,220,44)}else shards(c,SHIELD[0]+14,SHIELD[1],lt-ti,16,LEAF,260,44,-.35,2.6)}}
    hitFx(c,lt,Q.sw?[Q.sw]:[],45)}}})});

/* --- forme I · 3 : Vesses-de-loup (ordre à lire : celle qui enfle le plus crève la première ; une en retard ; la géante à tenir en Difficile) --- */

const VES_J=.09;   /* sans garde, la vesse crève VES_J plus tôt à l'image et son nuage est sur lui quand la blessure compte */
function vesSc(c,lt,T,cerf){
  const Q=DF(T3.ves),taps=Q.o.map(o=>o[1]),H_=Q.G?[[Q.G[1],Q.G[2]]]:[],A=armsRest(T),dig=sm(pg(lt,.2,.7))*(1-sm(pg(lt,3.8,4.6)));for(const k of['L','R']){const a=A[k];a.fi=[a.fi[0]*.9,a.fi[1]+44*dig];a.open=lerp(a.open,.15,dig);a.dig=1}
  const burst=i=>{const o=Q.o.find(o=>o[0]===i);return o?o[1]:Q.G&&Q.G[0]===i?Q.G[1]:99};
  const VO=(c,x,G1,G2)=>{LEC.fumee(c,lt,x,G1,G2,LEC.dos);   /* la géante crève : le nuage de spores roule sur le Veilleur ; tenir : il est aspiré et se tasse en boule (vortex) */
        vortex(c,lt,'ves+',{mat:'spore',N:46,seed:13,a:Q.G[3]||G1,b:G2,birth:()=>G1,nat(k,t,V){return LEC.spore(k,t,V,x,G1,G2);}})};
  const F={hero:heroCombo(lt,taps,H_),mid:c=>Q.X.forEach((x,i)=>{if(Q.G&&Q.G[0]===i&&lt>=Q.G[1]){LEC.dos=1;VO(c,x,Q.G[1],Q.G[2]);LEC.dos=0}const ti=burst(i),g=pg(lt,.6+i*.08,1.0+i*.08),giant=Q.G&&Q.G[0]===i,sw=pg(lt,ti-(ti>3?.9:.5),ti)*(giant?1.6:1)*(1+.08*Math.sin(lt*30)*(ti-lt<.45?1:0));puffball(c,x,GYW+6,g,sw,lt-ti+VES_J*(rateH(ti,lt)>0))}),
    over:c=>{Q.X.forEach((x,i)=>{const ti=burst(i),giant=Q.G&&Q.G[0]===i;if(giant){const G1=Q.G[1],G2=Q.G[2];VO(c,x,G1,G2)}
      else{const rk=rateH(ti,lt)>0;spores(c,x,GYW-14,lt-ti+VES_J*rk,rk?HB[0]-6:SHIELD[0]+10,rk?VES_J:0)}});if(cerf)GES.solC(c,lt,[[.44,CX-122*B3.SC,1.3],[.46,CX-80*B3.SC,1.1]].concat(GES.sabots(taps.concat(H_.map(h=>h[0])))));hitFx(c,lt,taps,57)}};
  if(cerf)sceneCerf(c,lt,T,'vesC',F);else sceneStump(c,lt,T,{nm:'ves',S:{vein:dig*.4},A,vein:dig*.5,hits:taps.concat(H_.map(h=>h[1])),F})}
reg('ves',6.35,(c,lt,T)=>vesSc(c,lt,T,0));
reg('vesC',6.35,(c,lt,T)=>vesSc(c,lt,T,1));

/* ===================== le Porteur : villageois envoûté (dessin du jeu, 26-fx.js), à relâcher ===================== */
/* il marche 1,8 s jusqu'au contact (ti) ; on maintient pendant l'approche, on relâche au contact : repoussé, il se couche et y reste.
   o.root : une racine de la souche le pousse dans le dos (forme I) ; o.crown : couronne de fleurs (forme II) ; o.egare : égaré caché, ses racines jaillissent (tap) ; o.k : manteau */
const PORT={walk:1.8,x0:575,s:.95};
const portHold=ti=>[ti-1.0,ti];
/* comme aux phases I et II (28-p1-render.js, drawWalker) : il réagit au geste du joueur, au moment du geste (th.okT), pas à l'heure prévue du contact.
   Repoussé : il s'arrête là où il était au relâcher et se couche ; égaré bloqué : rejeté en arrière, ses racines se rétractent ; manqué : il saisit le Veilleur. */
function porteur(c,lt,T,ti,o){o=o||{};const st=ti-PORT.walk;if(lt<st-.1)return;const h=thAt(ti,o.egare?'tap':'rel'),res=h&&h.res,rt=res?Math.min(h.rt,ti+.2):ti,
    v=pg(Math.min(lt,res==='ok'?rt:ti),st,ti),x=lerp(PORT.x0,SHIELD[0]+34,v),a=Math.min(1,(lt-st+.1)/.3),y=GYW+2;
  let px=x,lie=0,fall=0,rt_=0,lit=0,still=false,grab=lt<ti?pg(lt,ti-.5,ti)*.6:0,rot=0,al=a;
  if(o.egare){rt_=pg(lt,ti-.8,ti-.35);
    if(lt>ti){still=true;const d=lt-ti;
      if(res==='ok'){const q=ez(cl(d/.7,0,1));px=x+60*q;rot=.9*q;rt_=1-q;grab=0;al=a*(1-cl((d-.4)/.3,0,1))}
      else{grab=bump(d,0,.2,.8);if(d>.7){fall=ez(pg(d,.7,1.15));px=x+18*fall}}}}
  else{const L=res==='ok'?rt:ti;lit=lt<L?(S.held&&gt-S.pressT>=REL.min?pg(lt,ti-1.0,ti-.3):0):1-pg(lt,L,L+.6);   /* la lumière vient du Veilleur qui tient, jamais du temps seul (aucune aide à l'écran) */
    if(res==='ok'&&lt>rt){const k=ez(pg(lt,rt,rt+.5));px=x+80*k;lie=ez(pg(lt,rt+.08,rt+.7));still=true}   /* repoussé dès le relâcher, là où il était */
    else if(lt>ti){still=true;if(res==='bad')fall=ez(pg(lt,ti,ti+.4))*.5;else if(res==='miss')grab=bump(lt,ti,ti+.2,ti+.8)}}   /* tap : il tombe mal ; manqué : il saisit le Veilleur */
  if(rot){c.save();c.translate(px,y);c.rotate(rot);c.translate(-px,-y)}
  /* la racine de la souche qui le pousse */
  if(o.root){const rk=lt<ti?Math.min(1,(lt-st+.1)/.4):1-pg(lt,ti,ti+.5);if(rk>0)SN.pousse(c,[px+16,y-40],[STX-160,STY+4],rk,T);}
  VIL.villageois(c,px,y,PORT.s,T,{k:o.k||0,ph:lt*7,still,lie,fall,roots:rt_,lit,a:al,grab});if(rot)c.restore();
  if(o.crown&&lie<.5&&fall<.5){for(let i=0;i<5;i++){const an=-2.6+i*.32;blossom(c,px-8*PORT.s+Math.cos(an)*12,y-98*PORT.s+Math.sin(an)*6,3.4,1-lie*2)}}}   /* aucun anneau d'aide : seul le geste du sort enseigne */

/* --- forme I · 4 : Les Porteurs (relâcher) --- */
/* tenir raté : la flamme de la bougie du porteur (celle qui s'allumait au tenir) part sur le Veilleur et lèche le sol autour de lui pendant que le dôme casse */
function portFlame(c,lt,H_){const cv=CRX();if(cv>=99||!H_.length)return;const e=lt-cv;if(e<0||e>1)return;
  const h=H_.reduce((m,q)=>Math.abs(q[1]-cv)<Math.abs(m[1]-cv)?q:m,H_[0]);if(Math.abs(h[1]-cv)>1.2)return;
  const C=[SHIELD[0]+22,GYW-62],Tg=[VX+24,GYW-84],k=ez(clp(e/.3,0,1)),p=[lerp(C[0],Tg[0],k),lerp(C[1],Tg[1],k)-Math.sin(k*Math.PI)*34],al=1-pg(e,.7,1);
  if(e<.34)flammeA(c,p[0],p[1]+10,16+8*k,40-10*k,-.5*(1-k),T3x(e),1);
  else for(let i=0;i<7;i++){const x=VX-78+i*27+Math.sin(i*7)*11,g=ez(clp((e-.3-i*.03)/.2,0,1)),hh=(14+(i*13%9)*3)*g*(1+.2*Math.sin(e*30+i));flammeA(c,x,GYW+3+(i%2)*3,5+(i%3)*2,hh,Math.sin(e*14+i)*.2,e*9+i,al*.9)}}
const T3x=e=>e*12;

reg('ports',6.4,(c,lt,T)=>{
  const Q=DF(T3.ports),H_=Q.filter(q=>!q[1].egare).map(q=>portHold(q[0])),taps=Q.filter(q=>q[1].egare).map(q=>q[0]),A=armsRest(T),dig=sm(pg(lt,.0,.4))*(1-sm(pg(lt,Q[Q.length-1][0],Q[Q.length-1][0]+.6)));A.L.fi=[A.L.fi[0]*.9,A.L.fi[1]+40*dig];A.L.dig=1;
  sceneStump(c,lt,T,{nm:'ports',A,hits:taps.concat(H_.map(h=>h[1])),F:{hero:heroCombo(lt,taps,H_),mid:c=>Q.forEach(([ti,o])=>porteur(c,lt,T,ti,Object.assign({root:1},o))),over:c=>{releaseFx(c,lt,H_,1);hitFx(c,lt,taps,77);portFlame(c,lt,H_)}}})});

/* ---- la sève (remplace les villageois de la souche) : elle se tasse, se fend de haut en bas, et la sève qui la tient quitte la fente, fait le tour du Veilleur et remplit le vortex ---- */
const SVE=(()=>{const A={H:.95},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),h=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
A.k=(lt,ti)=>ez(w(lt,ti-2.1,ti-1.7))*(1-sm(w(lt,ti+.1,ti+.65)));
/* le corps : il prend son souffle, force, puis cède d'un coup */
A.S=(lt,ti,S)=>{const k=A.k(lt,ti),f=sm(w(lt,ti-2.5,ti-2.1))*(1-w(lt,ti-2.05,ti-1.85)),c=bump(lt,ti-2.1,ti-1.98,ti-1.6);const st=RAGESC?vstOf(ti):null,z=st&&st.res==='ok'?lt-st.rt-A.H:-1;if(z>0&&z<.7){const b=bump(z,0,.07,.6);S.shake=(S.shake||0)+4*b;S.lean=(S.lean||0)+.075*b;S.eyes=1-.85*b}return Object.assign(S,{fend:k,vein:Math.max(S.vein||0,.95*k,.6*f),trail:Math.max(S.trail||0,.5*c),shake:(S.shake||0)+2.2*f+3*c+.5*k,jaw:Math.max(S.jaw||0,.8*c,.35*k)})};
const O=ti=>({key:'seve'+ti,mat:'seve',N:74,seed:44,a:ti-SP.p3a.seveT,b:ti,f0:ti-1.28,fe:.55,fin:ti-vAct()-.1,D:.55,dir:1,M:0,src:i=>{const y=h(i,1);return[STX+8+(h(i,2)-.5)*13,STY-186+130*y]}});
/* au bord de la fente, elle perle puis coule le long du bois */
A.coule=(c,lt,ti)=>{const k=A.k(lt,ti);if(k<=0)return;c.save();c.globalAlpha*=Math.min(1,k*1.4);for(let i=0;i<9;i++){const x0=STX+8+(h(i,5)-.5)*26,y0=STY-92+30*h(i,6),v=((lt*(.7+.5*h(i,7))+h(i,8))%1),y=y0+v*v*(STY-8-y0);c.fillStyle=VMAT.seve.cols[i%4%VMAT.seve.cols.length];LB.fx.perle(c,x0+3*Math.sin(v*5+i),y,0,170*v+20,(2.1+1.3*h(i,9))*Math.sin(Math.min(1,v*5)*Math.PI/2)*(1-w(v,.9,1)))}c.restore()};
A.passe=(c,lt,T,ti,dos)=>{if(!dos)A.coule(c,lt,ti);const o=O(ti);if(RAGESC){o.rv=1;const st=vstOf(ti);if(st&&st.res==='ok'){const d=lt-st.rt;if(d<A.H+1.8){RVT.vise('seve',FACE);RVT.passe(c,'seve',d,A.H,T,dos);if(!dos&&d>=A.H)SO.frappe(c,FACE,d-A.H,104,79,STY)}return}}if(dos)CER.dos(()=>CER.anneau(c,lt,o));else CER.anneau(c,lt,o)};
A.der=()=>S.ph===3?S.th.filter(x=>x.sv&&x.res==='ok'&&S.sps.some(p=>p.ser===(x.ser||p.ser)&&/^(rage|ult)/.test(p.nm||p.sp||''))).pop():null;
return A})();
reg('seve',6,(c,lt,T)=>{const ti=SP.p3a.seve,A=armsRest(T);sceneStump(c,lt,T,{nm:'seve',A,S:SVE.S(lt,ti,{}),vein:.8*SVE.k(lt,ti),hits:[ti],F:{mid:c=>SVE.passe(c,lt,T,ti,1),over:c=>SVE.passe(c,lt,T,ti,0)}})});
/* 7 · Rage 1 de la souche « La souche se réveille » (planche c3-rages, 13 déc. 2026) : un geste net par coup (poing levé puis abattu sur le bouclier ; poing au sol, sève sous terre, racine sous le Veilleur ;
   main plantée qui pousse le Porteur ; deux poings au sol), la souche respire, se penche dans chaque coup, craque et lâche des éclats de couronne ; la nuit tombe sur le décor seulement ; contre (cloche) : la couronne est arrachée */
/* poing gauche enfoncé dans le sol (miroir de slamR), élan court */
function slamGL(a,lt,ti){const t0=ti-.45;if(lt<t0-.65||lt>t0+.9)return 0;const up=ez(pg(lt,t0-.65,t0-.2)),dn=ei(pg(lt,t0-.2,t0)),bk=sm(pg(lt,t0+.3,t0+.9));
  const hiE=[-200,-250],hiF=[-150,-330],gF=[-110,-4],gE=[-190,-120];let el=L2(a.el,hiE,up),fi=L2(a.fi,hiF,up);if(dn>0){el=L2(hiE,gE,dn);fi=L2(hiF,gF,dn)}if(bk>0){el=L2(gE,a.el,bk);fi=L2(gF,a.fi,bk)}
  a.el=el;a.fi=fi;a.dir=dn>0&&bk<1?[0,1]:[-.3,1];a.open=dn>0&&bk<1?1:a.open;return 1}
/* la sève court sous terre du poing planté jusqu'au Veilleur */
reg('rage1s',12.4,(c,lt,T)=>{
  const R=dk3(T3.rage1s),[sh,gr]=R.fists,RT=R.roots,taps=R.fists.concat(RT),PT=R.port,H_=PT.map(t=>[t-SP.p3a.seveT,t]),ca=CA(),hit=ca+CT.hit,roar=bump(lt,0,.35,.8),V=RGT.v3.r1;
  const A=armsRest(T);if(roar>0)for(const k of['L','R']){const a=A[k];a.el=L2(a.el,[a.el[0]*1.05,-210],roar*.8);a.fi=L2(a.fi,[a.fi[0]*1.2,-310],roar*.9);a.dir=[a.dir[0]*3,-1];a.open=1}
  slamL(A.L,lt,sh);slamR(A.R,lt,gr);
  const dig=sm(pg(lt,PT[0]-2.5,PT[0]-2.1))*(1-sm(pg(lt,PT[0]-.1,PT[0]+.25)));A.L.fi=[A.L.fi[0]*.92,A.L.fi[1]+40*dig];A.L.dig=dig>0?1:0;
  if(RT.length){slamR(A.R,lt,RT[0]);slamGL(A.L,lt,RT[1])}
  const vk=RG.k(lt,V[0],V[1],hit,V[2])*RG.fade('rage1s',T),sap=Math.max(...taps.map(ti=>bump(lt,ti-.75,ti-.2,ti+.1)));   /* la sève descend le bras avant le coup, puis court sous terre (seveSol) */
  const w=wound(lt,ca),rg=lt<hit?Math.max(roar,.55,vk*(.6+.4*sap)):.55*(1-pg(lt,hit,ca+2.2));
  const cu=lt-ca,stn=cStun(cu);
  /* vie : respiration, il se penche dans chaque coup, craque à chaque poing planté */
  const gp=[gr-.45].concat(RT.map(t=>t-.45)),breath=lt<hit?Math.sin(lt*2.4)*3:0,
    lean=-.06*bump(lt,sh-.25,sh,sh+.5)-.05*Math.max(...gp.map(t=>bump(lt,t-.2,t,t+.45)))-.07*stn+.03*roar,
    jolt=Math.max(...gp.map(t=>bump(lt,t-.02,t,t+.3)))*4+bump(lt,sh-.02,sh,sh+.3)*4;
  sceneStump(c,lt,T,{S:SVE.S(lt,PT[0],{vein:rg,trail:rg,crown:w>0?1:0,crownFall:pg(lt,hit,hit+.9),lean,lift:breath+10*roar,eyes:1-.8*stn,shake:roar*3+stn*2+jolt*.5}),A,vein:rg,
   F:{cu,piece:lt>hit+.9,rage:rg*.6,shake:roar*3+contreShake(lt,ca)+jolt,flash:contreFlash(lt,ca),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk)},
    mid:c=>{seveSol(c,STX+110,SHIELD[0]-6,lt,gp[0],gr);if(RT.length){seveSol(c,STX+110,SHIELD[0]-6,lt,gp[1],RT[0]);seveSol(c,STX-110,SHIELD[0]-6,lt,gp[2],RT[1])}   /* le sillon de sève court du poing planté jusqu'au Veilleur (remis le 14 déc. 2026) */
      const G=[gr].concat(RT);G.forEach(ti=>groundTell(c,SHIELD[0]-6,GYW+8,lt,ti,34,RG.lead(ti,G)));
      SVE.passe(c,lt,T,PT[0],1)},
    over:(c,L)=>{spike(c,SHIELD[0]+14,lt-gr,130);RT.forEach((ti,i)=>spike(c,SHIELD[0]+14,lt-ti,120+i*10));SVE.passe(c,lt,T,PT[0],0);hitFx(c,lt,taps,71);
     /* chaque poing planté fait tomber des éclats de la couronne */
     gp.forEach((t,i)=>shards(c,STX+(i%2?40:-30),STY-360,lt-t,8,['#c9bd94','#8a7f61','#5e5536'],140,90+i))}}})});
/* 8 · Rage 2 de la souche (Difficile) : bras alternés, balayage, poing ; contre (éclats) : le bras droit est arraché */
reg('rage2s',12.4,(c,lt,T)=>{
  const R=T3.rage2s,taps=R.slamL.concat(R.slamR,[R.trap]).sort((a,b)=>a-b),H_=[[R.port-SP.p3a.seveT,R.port]],ca=CA(),w=wound(lt,ca);
  const A=armsRest(T);R.slamL.forEach(t=>slamL(A.L,lt,t));R.slamR.concat([R.trap]).forEach(t=>slamR(A.R,lt,t));if(w>0)delete A.R;
  const rg=lt<ca+CT.hit?.6:.6*(1-pg(lt,ca+CT.hit,ca+2.2)),V=RGT.v3.r2,vk=RG.k(lt,V[0],V[1],ca+CT.hit,V[2])*RG.fade('rage2s',T),gnd=R.slamR.concat([R.trap]);   /* la nuit tombe sur le décor seulement ; le sol s'annonce (27-rages.js) */
  const cu=lt-ca,stn=cStun(cu);sceneStump(c,lt,T,{S:SVE.S(lt,R.port,{crown:1,crownFall:1,sh:{R:w>0?'torn':1},vein:rg,trail:rg,lean:.07*stn,eyes:1-.8*stn,shake:stn*2}),A,vein:rg,F:{cu,piece:1,rage:rg,shake:contreShake(lt,ca)+taps.reduce((s,ti)=>s+bump(lt,ti-.02,ti,ti+.2)*1.2,0),flash:contreFlash(lt,ca),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk);if(w>0)armDown(c,pg(lt,ca+CT.hit,ca+CT.hit+.5))},mid:c=>{RG.dim(c,vk);gnd.forEach(t=>groundTell(c,SHIELD[0]-6,GYW+8,lt,t,34,RG.lead(t,gnd)));gnd.forEach(t=>spike(c,SHIELD[0]-6,lt-t,120));SVE.passe(c,lt,T,R.port,1)},
    over:(c,L)=>{SVE.passe(c,lt,T,R.port,0);hitFx(c,lt,taps,91);}}})});
/* 9 · Dernier assaut de la souche « Il s'arrache » ; contre (tir de lanterne) : la souche se fend, le cerf en sort */
/* ---- la naissance animée : caméra, secousses, poussière, Veilleur (dessin de la bête : BN.naitre) ---- */
const NAI=(()=>{const N=BN.NB,w=(u,a,b)=>cl((u-a)/(b-a),0,1),mix=(a,b,k)=>a+(b-a)*k,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b),A={},W_=['#594834','#28221b','#a77f50','#76694e'],TE=['#453d2d','#26241c','#817757'];
const poudre=(c,x,v,s,sd)=>{if(v<=0||v>=1.5)return;LB.matiere.poussiere(c,x,GYW+11,v,(s||1)*140,(s||1)*56,(sd|0)%50,{dur:1.5,v:.55,g:14})};
const HIT=[[N.bras,5],[N.bat[0],2],[N.bat[1],3],[N.bat[2],4],[N.fente[0],7],[N.fente[1],9],[N.fn[1],5],[N.ff[1],5],[N.saut[0]+.04,4],[N.saut[1],10],[N.cabre[4],11]];
A.secousse=u=>HIT.reduce((z,[t,f])=>z+f*bmp(u-t,.02,.34),0)+2.2*sm(w(u,N.cabre[2]-.1,N.cabre[2]))*(1-sm(w(u,N.cabre[3]-.1,N.cabre[3])));
const CAM=[[0,1,480,270],[.45,1,480,270],[1.3,1.2,610,318],[1.49,1.2,610,318],[1.57,1.27,632,322],[1.94,1.26,632,322],[2.02,1.35,655,325],[2.29,1.34,655,325],[2.37,1.44,680,328],[2.51,1.46,684,328],[2.6,1.36,670,322],[2.95,1.42,680,310],[3.1,1.32,668,312],[3.5,1.3,655,285],[4.1,1.2,630,256],[4.5,1.05,560,262],[4.9,1.05,560,262],[5.16,1.07,560,268],[5.34,1,500,270],[5.76,1,490,270],[5.84,1.05,530,276],[6.1,1.03,530,264],[6.65,1.03,530,266],[7.05,1,480,270],[1e9,1,480,270]];
A.cam=u=>{let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0])),z=mix(a[1],b[1],q);return z<1.002?null:[z,Math.max(480/z,Math.min(W-480/z,mix(a[2],b[2],q))),Math.max(270/z,Math.min(H-270/z,mix(a[3],b[3],q)))]};
A.bars=u=>.42*sm(w(u,.9,1.3))*(1-sm(w(u,4.3,5)));
/* le Veilleur baisse sa garde et s'approche ; un battement l'arrête, l'éclatement le repousse ; il tient bon, recule sous le bond, puis reprend sa place */
const RC=[[1.02,30,.42],[2.58,-48,.44],[5.84,-30,.42],[6.3,48,.75]];
A.hero=u=>{let dx=0;for(const [t,d,l]of RC){const q=w(u,t,t+l);if(q>0&&q<1)return{pose:'walk',o:{vit:d/l*6*q*(1-q)*(d>0?.8:1)},dx:dx+d*sm(q)};if(q>=1)dx+=d}
  const c=u<.9?ez(1-w(u,.1,.7)):0;if(c>.01)return{pose:'counter',o:{k:c},dx};
  const h=.3*bmp(u-1.53,.07,.3)+.3*bmp(u-3.06,.06,.3)+.6*bmp(u-N.saut[1]-.02,.04,.3)+.65*bmp(u-N.cabre[4]-.03,.07,.38);if(h>.02)return{pose:'hurt',o:{k:h},dx};
  const l=Math.max(.75*sm(w(u,1.96,2.3))*(1-sm(w(u,2.5,2.57))),.85*sm(w(u,3.4,3.8))*(1-sm(w(u,5.5,5.7))),.7*sm(w(u,7.08,7.25))*(1-sm(w(u,7.55,7.66))));return l>.01?{pose:'raise',o:{k:l,glow:1},dx}:{pose:'idle',o:{},dx}};
A.boss=(c,u,T,K)=>{
  {const v=u-N.bras;poudre(c,STX-310,v,.9,3);shards(c,STX-310,STY+4,v,12,TE,200,4)}
  N.bat.forEach((b,i)=>{for(const s of[-1,1])poudre(c,STX+s*170,u-b,.45+.2*i,11+i*2+s)});
  N.fente.forEach((b,i)=>{poudre(c,STX-60,u-b,.9+.3*i,21+i);poudre(c,STX+110,u-b,.9+.3*i,31+i)});
  BN.naitre(c,u,T,K);
  const sh=(x,y,t,n,col,v,sd)=>shards(c,x,y,u-t,n,col,v,sd);
  N.bat.forEach((b,i)=>{sh(STX-70,STY-185,b,7+i*4,W_,140+i*50,301+i);sh(STX+90,STY-175,b+.03,7+i*4,W_,140+i*50,311+i)});
  sh(STX+4,STY-205,N.fente[0],20,W_,330,321);sh(STX+4,STY-110,N.fente[0]+.03,12,W_,260,322);sh(STX+4,STY-190,N.fente[1],22,W_,380,323);sh(STX+4,STY-60,N.fente[1]+.03,14,W_,280,324);
  for(const [t,x,s]of[[N.fn[1],-102,.8],[N.ff[1],-67,.7]]){sh(STX+x,STY+16,t,12,TE,190,330+x);poudre(c,STX+x,(u-t)*1.1,s,41+x)}
  sh(STX-40,STY-120,N.saut[0]+.06,16,W_,360,341);sh(STX+90,STY-150,N.saut[0]+.2,26,W_,400,342);
  {const t=N.saut[1];poudre(c,STX-90,u-t,1.5,51);poudre(c,STX+110,u-t-.06,1.3,52);sh(STX-90,STY+18,t,18,TE,260,343);sh(STX+110,STY+18,t+.06,14,TE,230,344)}
  for(let i=0;i<4;i++)sh(CX-170+i*80,CY-310+i*20,N.ebr[0]+.05+i*.13,8,['#3f6d35','#71a749','#594834'],200,350+i);
  {const t=N.cabre[4],v=u-t;poudre(c,STX-100,v*1.85,1.7,61);poudre(c,STX-30,v*1.85,1.3,62);sh(STX-100,STY+18,t,24,TE,300,361);for(let k=0;k<7;k++){const z=v-.02-k*.04;if(z>0&&z<.55)SN.motte(c,560-k*42,STY-2,Math.sin(z/.55*Math.PI)*(1-k*.09),46,k+3)}}
  RAM.leafRain(c,700,120,u-N.fente[1],16,5);RAM.leafRain(c,620,90,u-N.cabre[2],24,7)};
return A})();
reg('ults',20.5,(c,lt,T)=>{
  const R=dk3(T3.ults),lf=26*ez(pg(lt,0,1.6)),tear=pg(lt,.8,1.8),RT=R.roots,taps=RT,H_=[R.hold[0],[R.port-SP.p3a.seveT,R.port],R.hold[1]],ca=CA(),X=R.x,V=RGT.v3.fin,vk=Math.min(1,RG.k(lt,V[0],V[1],ca+CT.hit,V[2]))*RG.fade('ults',T)*RGT.v3.finK,nr=S.cfx&&S.cfx.nrm,tk=!nr&&GS().wd&&GS().wd.armR?1:nr?CF3.bras(lt-ca):0;   /* nr : la rage 2 n'a pas eu lieu, son bras part au premier coup de hache */
  const A=armsRest(T);if(tk>0)delete A.R;const dig=sm(pg(lt,1.4,1.8))*(1-sm(pg(lt,2.9,3.2)));A.L.fi=[A.L.fi[0],A.L.fi[1]+40*dig];RT.forEach(ti=>{const q=bump(lt,ti-.4,ti-.12,ti+.15);if(q>0){A.L.fi=[A.L.fi[0],A.L.fi[1]-80*(1-Math.abs(q*2-1))];A.L.open=.2}});CER.bras(A.L,lt,R.hold[1]);
  const e1=R.hold[0][1],rg=.6;
  const SV=SVE.S(lt,R.port,{vein:rg,trail:rg}),G=GES.souR(lt,T,{S:SV},A);
  const nu=lt-ca-CT.hit;frame(c,T,{cu:lt-ca,big:1,net:1,piece:1,cam:nu>0?NAI.cam(nu):null,bars:nu>0?NAI.bars(nu):0,rage:lt<ca?rg:0,shake:(lt<1.6?2:0)+cShake(lt-ca,1)+(nu>0?NAI.secousse(nu):0),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk);if(tk>0)armDown(c,tk);chunks(c,CLODS,lt+2);CER.etau(c,lt,T,e1)},
    boss:c=>{const corps=c=>{if(lt>=ca+CT.hit){NAI.boss(c,nu,T,{stumpPose,armsRest,STX,STY,CX,CY});return}const S=stumpPose({t:T,antRise:0,lift:lf,tear,crown:1,crownFall:1,sh:{R:tk>0?'torn':1},vein:Math.max(rg,SV.vein),fend:SV.fend,trail:SV.trail,shake:1.2+cStun(lt-ca)*2+(SV.shake||0)});if(G){S.lean=(S.lean||0)+G.S.lean;S.shake+=G.S.shake;S.jaw=G.S.jaw;S.bs=S.bs||[1,1];G.fin(S)}lieS(S,A);drawStump(c,S);drawArms(c,S,A,rg);if(G)G.sol(c)};if(lt>ca)GC3.souche.derriere(c,lt-ca,T);corps(c)},
    mid:c=>{RG.dim(c,vk);CER.dos(()=>CER.debris(c,lt,H_[2],CER.main(A.L)));SVE.passe(c,lt,T,R.port,1);RT.forEach((ti,i)=>groundTell(c,X[i],GYW+8,lt,ti,30,RG.lead(ti,RT)));RT.forEach((ti,i)=>spike(c,X[i],lt-ti,104+i*8))},
    over:(c,L)=>{CER.etau(c,lt,T,e1,1);hitFx(c,lt,taps,101);CER.serres(c,lt,H_[0]);SVE.passe(c,lt,T,R.port,0);CER.debris(c,lt,H_[2],CER.main(A.L));if(lt>ca)GC3.souche.devant(c,lt-ca)}})});   /* la hache : 29-contres-ultimes.js ; le cerf naît dans la braise : 29-contres-rage.js */

/* --- forme II · 1 : Lucioles (droites, puis par-dessus ; en Difficile l'essaim à tenir) --- */
const ANTC=[CX-170,CY-330],ANTB=k=>[lerp(430,330,k),lerp(120,185,k)];   /* ANTB : la ramure de devant, tête haute (0) à tête baissée (1) */

/* une volée de lucioles : posées çà et là sur la ramure, elles s'allument (LUCV.amas s avant le départ), puis s'envolent l'une derrière l'autre, chacune son battement et son écart. Toujours séparées : jamais de tas, de filet ni de lueur commune.
   La première porte le coup, aux mêmes instants qu'avant ; les suivantes s'éparpillent devant la garde (fuite s). lag : retard de chacune, en part du trajet [droite, par-dessus] ; perche : [écart, creux] sur la ramure ; ecart : largeur du vol */
const LUCV={amas:.45,n:7,lag:[.06,.036],perche:[19,13],ecart:15,tete:2.3,z:1.6,fuite:.4};
function vol3(c,lt,ti,D,P,i,over){const L=LUCV,a=pg(lt,ti-D-L.amas,ti-D),u=lt-ti;if(a<=0||u>=L.fuite)return;
  for(let k=L.n-1;k>=0;k--){if(!k&&u>=0)continue;const w=cl((D+Math.min(0,u))/D-k*L.lag[over?1:0],0,1),h=(k*.618+i*.37)%1,on=sm(cl(a*1.6-h*.6,0,1)),pose=1-sm(cl(w/.4,0,1)),p=P(w),sd=k%2?1:-1,
      px=(k?(k%2?-1:1)*Math.ceil(k/2):0)*L.perche[0],py=(h-.5)*2*L.perche[1]+Math.abs(px)*.12,vol=(1-pose)*(k?1:.35),f=u>0?u/L.fuite:0,
      x=p[0]+px*pose+vol*(sd*L.ecart*(.6+.6*h)+Math.sin(lt*7+k*2.1)*5)+f*sd*(26+40*h),y=p[1]+py*pose+vol*Math.cos(lt*6+k*1.7)*7-f*(18+34*h);
    firefly(c,x,y,on*(.8+.2*Math.sin(lt*9+k*2.3))*(1-f),false,k?L.z-.05*k:L.tete)}}
reg('luc',6.55,(c,lt,T)=>{
  const Q=DF(T3.luc),taps=Q.s.concat(Q.a),H_=Q.E?[Q.E]:[],bas=t=>ez(pg(t,.8,1.2)),low=bas(lt)*(1-sm(pg(lt,2.4,2.8))),up=Q.a.length?bump(lt,2.5,2.8,3.8):0,jab=jabOf(lt,Q.s),P=Object.assign(stagCombo(lt,T,{pal:2}),LOWER(low*.5,jab*.6));P.head+=.25*up;P.vein=.4;if(Q.E){const r=bump(lt,Q.E[0]-1.25,Q.E[0]-.8,Q.E[0]-.1),z=bump(lt,Q.E[0]-.25,Q.E[0]+.15,Q.E[1]+.3);P.neck+=.2*r-.12*z;P.head+=.1*r-.06*z;P.pitch=(P.pitch||0)+.07*r-.03*z;P.jaw=.9*r;P.ear=Math.max(r,z)}
  const path=(ti,i,v,over,A=ANTB(bas(Math.min(lt,ti-.45))))=>over?bzAt(ANTC,[ANTC[0]-120,-80],[VX+30,GYW-150],fly(v)):[lerp(A[0],SHIELD[0]+12,fly(v)),lerp(A[1],SHIELD[1]-10+(i%2?16:-12),fly(v))-Math.sin(v*Math.PI)*24];
  const VO=c=>{if(Q.E)LEC.trainee(c,lt,Q.E[0],Q.E[1],LEC.dos);if(Q.E){const E0=Q.E[0],E1=Q.E[1];vortex(c,lt,'luc',{mat:'fly',N:30,seed:14,a:E0,b:E1,birth:()=>0,nat(i,t,V){const R=V.rr[i],g=pg(t,R[0]*.6,.6+R[1]*.5),a=t*(1+R[2])+i,Rr=40+R[3]*50,hx=ANTC[0]+Math.cos(a)*Rr,hy=ANTC[1]+Math.sin(a*1.3)*Rr*.5-low*20,sx=200+R[1]*700,sy=60+R[2]*300;
        let x=lerp(sx,hx,ez(g)),y=lerp(sy,hy,ez(g));return LEC.essaim(i,t,V,[x,y,g],E0,E1);}})}};
  frame(c,T,{shell:1,debris:99,under:c=>armDown(c,1),hero:heroCombo(lt,taps,H_),mid:c=>{if(Q.E){LEC.dos=1;VO(c);LEC.dos=0}},boss:c=>stag(c,P),
    over:c=>{const r=rnd(5),swarm=0,scat=0,cd=-1;   /* hors Difficile : l'essaim reste dans la ramure (pas de tenue) */
      /* Difficile : l'essaim se rassemble dans la ramure puis fond sur le Veilleur ; tenir : il tourne et se serre en boule de lucioles (vortex) */
      if(Q.E)VO(c);
      else for(let i=0;i<26;i++){const g=pg(lt,r()*.6,.6+r()*.5),a=T*(1+r())+i,R_=40+r()*50,hx=ANTC[0]+Math.cos(a)*R_,hy=ANTC[1]+Math.sin(a*1.3)*R_*.5-low*20,sx=200+r()*700,sy=60+r()*300;
        let x=lerp(sx,hx,ez(g)),y=lerp(sy,hy,ez(g));if(swarm>0){const ad=a*2,dd=lerp(DOME+30,DOME+4,swarm);x=lerp(x,VX+Math.cos(ad)*dd,ez(swarm));y=lerp(y,GYW-50+Math.sin(ad)*dd*.6,ez(swarm))}let sc=scat,fa=1-scat;if(cd>=0){sc=0;x=lerp(x,VX+Math.cos(a*2)*30,ez(pg(cd,0,.4)));y=lerp(y,GYW-50+Math.sin(a*2)*25,ez(pg(cd,0,.4)))+cd*cd*120;fa=1-pg(cd,.4,.8)}if(sc>0){x+=Math.cos(a)*sc*400;y-=sc*200}firefly(c,x,y,g*(.6+.4*Math.sin(T*6+i))*fa)}
      Q.s.forEach((ti,i)=>{vol3(c,lt,ti,.45,w=>path(ti,i,w,0),i,0)});
      Q.a.forEach((ti,i)=>{vol3(c,lt,ti,.9,w=>path(ti,i,w,1),i+3,1)});
      hitFx(c,lt,taps,81)}})});

/* --- forme II · 2 : Bois-racines : la liane sort de terre, se cabre et claque ; chaque claquement se tape (LEC.liane) --- */


reg('bois',5.6,(c,lt,T)=>{
  const E=DF(T3.bois),low=ez(pg(lt,.3,.9))*(1-sm(pg(lt,4.7,5.4))),P=Object.assign(stagCombo(lt,T,{pal:2}),LOWER(low*1.15,0));P.vein=low*.5;P.x+=84*low;GES.bois(P,lt,E.map((t,i)=>[t-(i>1?.35:.7),t]),low);
  frame(c,T,{shell:1,debris:99,under:c=>armDown(c,1),hero:heroCombo(lt,E,[]),boss:c=>stag(c,P),shake:bump(lt,.85,.9,1.2)*3,
    mid:c=>{chunks(c,CLODS,lt-.9);if(lt<CA())LEC.liane(c,lt,T,E,5)},
    over:c=>hitFx(c,lt,E,93)})});

/* --- forme II · 3 : Charge fleurie : il recule, charge, s'écrase sur le dôme (tenir jusqu'au choc), puis se cabre et abat ses bois (tap) --- */

reg('chg',5.6,(c,lt,T)=>{
  const Q=DF(T3.chg),H_=Q.C;let gR=false,gP=0,x=CX,low=0,pitch=0,feet={fn:[-128-bump(lt,0,.2,.5)*16,-bump(lt,0,.2,.5)*20]},amp=0;
  Q.C.forEach(([a,b],j)=>{const run=pg(lt,a,b),rec=lt>b?ez(pg(lt,b,b+.5)):0,nx=Q.C[j+1],retEnd=nx?nx[0]-.1:b+2.6,ret=sm(pg(lt,b+.9,retEnd)),x0=j?CX-120:CX+58+CER.recul,XB=CX-72+CHB[0],XR=XB+66;if(!j&&lt<a){const e=sm(pg(lt,0,a-.08));x=lerp(CX,x0,e);if(e>0&&e<1){amp=16;gP=.1+(x-CX)/.84/72;gR=true}}
    if(lt>=a-.5&&lt<retEnd+.01){if(lt>=a||j)x=lt<b?lerp(x0,XB,ei(run)):lerp(lerp(XB,XR,rec),nx?CX-120:CX,ret);low=Math.min(1,ez(pg(lt,a-.4,a)))*(1-sm(pg(lt,b+.4,b+1.1)));pitch=rec*(1-ret)*.12;
      amp=lt<b?36*Math.min(1,run*4):lt>b+.9&&ret<1?18:0;if(lt<a){amp=16;gR=true;gP=.1+(x-CX)/.84/72}else gR=lt>=b,gP=lt<b?.42+Math.abs(x-x0)/.84/190:.1+Math.abs(x-(CX-170))/.84/72;}});
  const steps=[];Q.C.forEach(([a,b],j)=>{for(let i=0;i<7;i++){const tt=a+.1+i*.16;steps.push([tt,lerp(j?CX-180:CX-60,CX-232-60,ei(pg(tt,a,b)))+(i%2?10:-8),i])}});
  frame(c,T,{shell:1,debris:99,under:c=>{armDown(c,1);steps.forEach(([tt,fx,i])=>{if(lt<tt)return;const wl=pg(lt,tt+1.6,tt+2.6);blossom(c,fx,CY+2-(i%3)*3,4+ez(Math.min(1,(lt-tt)/.2))*3,1-wl*.6)})},
    hero:heroCombo(lt,Q.f,H_),shake:Q.C.reduce((s,[a,b])=>s+bump(lt,b-.02,b,b+.3)*5,0)+(Q.f.reduce((s,f)=>s+bump(lt,f-.02,f,f+.3)*6,0)),boss:c=>stag(c,LEC.coup(lt,Q,{t:T,x,pal:3,bloom:1,bloomK:chgBloom(lt,H_),pitch:-.06*low+pitch,neck:-.9*low,head:-.45*low,feet:amp>0?(BN.foulee(gP,(gR?22:40)*Math.min(1,amp/(gR?18:30)),1,gR)):feet,gal:amp>0&&!gR?Math.min(1,amp/30):0,gp:gP,run:amp>0})),
    mid:c=>CER.dos(()=>CER.tempete(c,lt,H_[0])),over:c=>{CER.tempete(c,lt,H_[0]);
      hitFx(c,lt,Q.f,97);LEC.choc(c,lt,H_[0][1])}})});

/* ---- le geste que l'image donne envie de faire (Kevin, 23 déc. 2026) : la liane se tape, la charge se tient jusqu'au choc, ce qui entoure le Veilleur se tient puis se relâche ---- */
const LEC=(()=>{const A={},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),bz=(P,n)=>{const R=[];for(let i=0;i<=22&&i<=n;i++)R.push(bzAt(P[0],P[1],P[2],i/22));if(n<22)R.push(bzAt(P[0],P[1],P[2],n/22));return R};
/* la liane : base, courbure, pointe. Elle sort droite, se cabre loin en arrière, claque sur le bouclier, rebondit et reste dressée */
const B=[CX-250,GYW+8],PO={pousse:[[448,250],[372,176]],arme:[[352,206],[548,128]],vol:[[404,40],[420,196]],coup:[[404,120],[SHIELD[0]+14,SHIELD[1]-4]],saut:[[440,60],[392,150]],repos:[[436,110],[352,196]]};
const mel=(a,b,k)=>[L2(a[0],b[0],k),L2(a[1],b[1],k)];
/* b manqué : elle passe le bouclier et cingle le Veilleur avant de rebondir */
const PASSE=[[380,150],[HB[0]+6,HB[1]-8]];
const apres=(d,b)=>{const m=gotHit(b);let p=mel(m?mel(PO.coup,PASSE,Math.pow(w(d,0,.09),.6)):PO.coup,PO.saut,ez(w(d,m?.13:.05,m?.34:.24)));if(d>(m?.34:.24))p=mel(PO.saut,PO.repos,sm(w(d,m?.34:.24,.62)));const z=Math.sin(d*22)*16*Math.exp(-d*4.5);return[p[0],[p[1][0]+z,p[1][1]+z*.4]]};
/* S = les instants des coups : chaque coup se lit pareil, elle se cabre en arrière puis claque */
A.pose=(lt,S,T)=>{let n=0;while(n<S.length&&lt>S[n])n++;const pr=n?S[n-1]:null,b=S[n],o=Math.sin(T*1.6)*5;let p=pr==null?mel(PO.pousse,PO.pousse,0):apres(lt-pr,pr);
  if(b==null)return[B,p[0],[p[1][0]+(lt-pr<.05?0:o),p[1][1]]];
  const arm=ez(w(lt,Math.max(b-.5,pr==null?0:pr+.12),b-.16)),v=w(lt,b-.13,b);if(lt>=b-.13){const q=v*v;p=q<.5?mel(PO.arme,PO.vol,q*2):mel(PO.vol,PO.coup,q*2-1);return[B,p[0],p[1]]}
  p=mel(p,PO.arme,sm(arm));if(arm>=1)p=[p[0],[p[1][0]+Math.sin(lt*60)*2.5,p[1][1]]];return[B,p[0],[p[1][0]+o*(1-arm),p[1][1]]]};
A.repos=(T,n)=>bz([B,PO.repos[0],[PO.repos[1][0]+Math.sin(T*1.6)*5,PO.repos[1][1]]],22*n);
A.pointe=PO.repos[1];
A.liane=(c,lt,T,S,fin)=>{const g=ez(w(lt,S[0]-.95,S[0]-.5)),s=sm(w(lt,fin,fin+.5));if(g<=0||s>=1)return;const P=A.pose(lt,S,T);
  /* la traînée du claquement : trois positions passées, de plus en plus pâles */
  for(const b of S)if(lt-b>-.1&&lt-b<.06)for(let k=3;k>0;k--){const q=bz(A.pose(Math.min(lt,b)-k*.022,S,T),22);c.save();c.globalAlpha*=.13*(4-k);BN.rub(c,q,[12,10,7,4.5,1],BN.EO,{n:1,seed:52,li:.4});c.restore()}
  SN.rameau(c,bz(P,22*g*(1-s)),1,T,0);SN.motte(c,B[0],GYW+7,Math.min(1,g*4)*(1-s),70,17);
  S.forEach((b,j)=>{const d=lt-b;if(d>=0&&d<.7)for(let i=0;i<9;i++){const r=rnd(300+i+j*20),x=r(),y=r(),z=r();leaf(c,SHIELD[0]+14+(x-.35)*250*d,SHIELD[1]-10-y*170*d+330*d*d,8+z*4,z*6+d*9,LEAF[i%4])}})};
/* la charge : après le choc il reste contre le Veilleur, se cabre, puis abat ses bois ; c'est ce coup que l'on tape */
A.coup=(lt,Q,o)=>{const b=Q.C[0][1],f=Q.f[0];if(f==null||lt<b+.28)return o;const arm=ez(w(lt,b+.28,f-.2)),fr=Math.pow(w(lt,f-.14,f),2),le=arm*(1-fr),mo=sm(w(lt,f+.16,f+.7)),re=sm(w(lt,f+.35,f+1.5)),k=w(lt,b+.28,b+.42);
  const low=lt<f?Math.max(1-sm(w(lt,b+.28,b+.6)),fr):1-mo,x=lt<f?lerp(lerp(CX+36,CX+44,arm),CX-86,fr):lerp(CX-86,CX,re),hop=Math.sin(fr*Math.PI);let feet;
  if(lt<f+.35)feet={fn:[-122-30*le,-112*le],ff:[-80-34*le,-90*le],hn:[118-14*le,-20*hop],hf:[154-14*le,-9-14*hop]};else feet=re<1?BN.foulee(.1+Math.abs(x-(CX-170))/.84/72,22*Math.min(1,re*8,(1-re)*8),1,true):{};
  return Object.assign(o,{x:lerp(o.x,x,k),neck:lerp(o.neck,-.9*low+.3*le,k),head:lerp(o.head,-.45*low+.26*le,k),pitch:lerp(o.pitch,-.06*low+.3*le-.05*bump(lt,f-.02,f+.05,f+.4),k),jaw:.75*le,ear:le,feet,gal:0,run:false})};
/* ---- ce qui nous entoure tourne vraiment (Kevin, 23 déc., 15 h 55) : une orbite vue un peu d'en haut. z = -1 au plus loin (plus petit, plus sombre, peint AVANT le Veilleur), 1 au plus près (plus grand, peint APRÈS) ---- */
const AP=.3,orb=(a,R,h)=>{const z=Math.sin(a);return[VX+6+Math.cos(a)*R*(1+.07*z),GYW-h+z*R*AP,z]},prof=z=>1+.42*z;A.dos=0;
/* la fumée de la vesse géante : crachée d'un jet, elle fait le tour du Veilleur et roule en anneau, haute derrière lui, basse devant. Tenue : la boule avale ce qui passe à sa portée */
const TON=[.36,.48,.58];   /* loin derrière, sur les côtés, devant */
A.mat=null;const banc=(c,L,v)=>LB.matiere.masse(c,A.mat||'spore',L.map(b=>[b[0],b[1],b[2]*.56,b[3]]),v,.95);
const tour=u=>4.4*u+3.6*(1-Math.exp(-4.2*u));
/* manquée (f = s depuis la faute) : l'anneau se referme sur lui et le roule, puis la fumée s'effiloche */
A.fumee=(c,t0_,x0,G1,ti,dos)=>{const st=vstOf(ti),ch=st&&st.ch!=null?st.ch:99,ko=st&&st.res&&st.res!=='ok'?st.rt:null,f=ko!=null?t0_-ko:-1,lt=ko!=null?Math.min(t0_,ko):t0_,se=Math.max(ferme(st,t0_),f>0?ez(w(f,0,.2)):0),fin=f>0?sm(w(f,.3,1)):0;if(t0_<G1||fin>=1||(ko==null&&(st&&st.res||t0_>=ti+.2)))return;const N_=132,G=[[],[],[]],sr=ch<99?0:sm(w(lt,G1+.85,ti));
  if(dos){const k=sm(w(lt,G1+.1,G1+.6))*(1-sm(w(lt,ch+.2,ch+.7)))*(1-fin);if(k>0){c.fillStyle='rgba(6,10,14,'+.34*k+')';c.beginPath();c.ellipse(VX+6,GYW+7,DOME+52,(DOME+52)*AP,0,0,TAU);c.fill()}}
  /* un serpent de fumée qui sort de la vesse : la tête mène, le reste suit à distance fixe, l'anneau se ferme quand elle a fait le tour. Trois sortes de bouffées : le gros du banc, les bourrelets du dessus, les flocons qui s'échappent */
  const tete=tour(lt-G1);
  for(let i=0;i<N_;i++){const r=rnd(820+i*3),e=r(),q=r(),y=r(),m=i%6===5,g=i%3===0;let a=tete-TAU*i/N_,av=0;if(ch<99){const a0=tour(ch-G1)-TAU*i/N_;if(a0<=0)continue;const d=((TAU*8-a0)%TAU)/TAU,D=.1+.46*d,v=(lt-ch)/D;a=a0+d*TAU*Math.min(1,v);av=w(lt,ch+D-.03,ch+D+.13)}if(a<=0||av>=1)continue;const u=a/7;a+=(q-.5)*.16+Math.max(0,f)*5+(e-.5)*5*se;const paq=.5+.5*Math.sin(TAU*i/N_*5+1.3),R=(m?DOME+46+e*34:DOME+22+e*32)*(1-.3*sr)*(1-.72*se),z0=Math.sin(a),hh=((m?46+y*90:g?y*26:14+y*(44+62*paq))*lerp(.42,1.25,Math.pow((1-z0)/2,.8))+5*Math.sin(lt*2.6+i))*sm(w(u,0,.35)),O=orb(a,R,hh),s=sm(w(u,0,.2));
    let p=[lerp(x0,O[0],s),lerp(GYW-38,O[1],s)],rr=(m?3+q*6:g?15+q*7+7*paq:9+q*9+7*paq)*(1+.26*O[2])*(m||O[2]>0?1:1+.55*-O[2])*Math.min(1,u*7)*(1+.07*Math.sin(lt*3+i*1.7)),z=O[2];
    if(av>0){const k=ez(av);p=[lerp(p[0],BALL[0],k),lerp(p[1],BALL[1],k)];rr*=(1-.8*k)*(1-w(f,0,.22));z=1}
    if(se>0){p[1]=lerp(p[1],Math.min(p[1],GYW-20-e*80),se)-46*fin*q;rr*=1-fin}if((z<0)!==!!dos||rr<1)continue;G[z<-.3?0:z<.3?1:2].push([p[0],p[1],rr,i])}
  if(dos){banc(c,G[0],TON[0]);banc(c,G[1],TON[1])}else{banc(c,G[1],TON[1]);banc(c,G[2],TON[2])}};
A.spore=(i,t,V,x0,G1,ti)=>{const R=V.rr[i],u=t-G1-.5*R[0];if(u<=0)return[x0,GYW-38,0,V.sz[i],0,1];const a=tour(u)*1.12+R[1],z0=Math.sin(a),O=orb(a,(DOME+34+R[2]*46)*(1-.3*sm(w(t,G1+.9,ti)))*(1-.62*ferme(vstOf(ti),t)),(12+R[3]*165)*sm(w(u,0,.4))*lerp(.3,1,(1-z0)/2)),s=sm(w(u,0,.2));return[lerp(x0,O[0],s),lerp(GYW-38,O[1],s),0,V.sz[i]*prof(O[2])*.9,.95*Math.min(1,u*6),O[2]]};
/* l'essaim : il quitte la ramure en ruban, passe devant le Veilleur, file derrière lui, et tourne sur trois étages ; il se resserre en accélérant */
const vol=(i,t,V,E0,E1)=>{const R=V.rr[i],b=i%3,n=Math.floor(i/3)/10,fe=sm(w(t,E0+.15,E1)),d=t-E0+1.05,a=-.15+(n+(R[2]-.5)*.05)*TAU+b*.7+3.5*d+1.1*Math.max(0,d-.9)*Math.max(0,d-.9);
  return orb(a,([140,128,106][b]+R[0]*20+Math.sin(t*3.1+i*2.3)*6)*(1-.34*fe)*(1-.62*ferme(vstOf(E1),t)),[24,82,142][b]+(R[1]-.5)*30+Math.sin(t*2.4+i)*6)};
const pris=(i,t,E0)=>{const n=((i*7)%30)/30;return sm(w(t,E0-1.05+n*.42,E0-.5+n*.42))};
A.essaim=(i,t,V,h,E0,E1)=>{const v=pris(i,t,E0),q=vol(i,t,V,E0,E1),m=Math.sin(v*Math.PI),z=v>.55?q[2]:1;
  return[lerp(h[0],q[0],v)-14*m,lerp(h[1],q[1],v)-46*m,0,lerp(4.3,8.6*prof(q[2]*.95),v),h[2]*(.85+.15*Math.sin(t*6+i))*lerp(1,.86+.14*q[2],v),z]};
/* la traînée de chaque luciole le long de son orbite : c'est elle qui fait lire le tour */
A.trainee=(c,lt,E0,E1,dos)=>{const V=vset('luc+',{mat:'fly',N:30,seed:14}),st=vstOf(E1),ch=st&&st.ch!=null?st.ch:99,f=1-sm(w(lt,ch,ch+.22));if(f<=0||lt<E0-.8||lt>=E1)return;c.lineCap='round';
  for(let i=0;i<30;i++){const v=pris(i,lt,E0);if(v<.9)continue;const P=[0,1,2,3].map(k=>vol(i,lt-k*.03,V,E0,E1)),z=P[0][2];if((z<0)!==!!dos)continue;const k=prof(z);
    for(let j=0;j<3;j++){c.strokeStyle='rgba(203,231,102,'+(.34-.1*j)*f*(z<0?.6:1)*(v-.9)*10+')';c.lineWidth=(2.6-.7*j)*k;c.beginPath();c.moveTo(P[j][0],P[j][1]);c.lineTo(P[j+1][0],P[j+1][1]);c.stroke()}}};
/* le vent qui porte les feuilles : de longs traits effilés couchés sur l'orbite */
A.vents=(c,lt,H,dos)=>{H.forEach(([a,b],w2)=>{const st=vstOf(b),ch=st&&st.ch!=null?st.ch:99,fe=ferme(st,lt),f=sm(w(lt,a-.55,a-.1))*(st&&st.res==='none'?1-w(lt,st.rt,st.rt+.25):1)*(1-sm(w(lt,ch+.1,ch+.55)))*(1-w(lt,b-.05,b+.1));if(f<=0)return;
  for(let i=0;i<11;i++){const r=rnd(77+i*5+w2),e=r(),q=r(),y=r(),a0=i/11*TAU+e*.5+lt*(4.6+q),R=(DOME+34+e*34)*(1-.62*fe),h=10+((i*4)%11)/11*160,L=.75+q*.5,n=9,up=[],dn=[];
    for(let k=0;k<=n;k++){const g=a0-L*k/n,O=orb(g,R,h+k*1.5);if((O[2]<0)!==!!dos){if(up.length)break;continue}const t=Math.sin(Math.PI*Math.min(1,k/n*1.15+.02))*(2+2.2*prof(O[2]));up.push([O[0],O[1]-t*.5]);dn.push([O[0],O[1]+t*.5])}
    if(up.length<2)continue;c.fillStyle='rgba('+(dos?'122,128,104,':'232,204,142,')+(dos?.42:.72)*f+')';c.beginPath();up.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));dn.reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill()}})};
/* la ronde de feuilles : le grand cercle se referme en tourbillon autour de lui */
A.ronde=(i,t,V,w2,a,b)=>{const R=V.rr[i],lift=w(t,V.tb[i],V.tb[i]+.55),tg=ez(w(t,w2?a-.5:.55,a-.02)),an=i*2.39996+R[0]*.5+3.1*t+1.6*Math.max(0,t-a+.5),z=Math.sin(an),fe=1-.62*ferme(vstOf(b),t),Q=lerp(300,DOME+30+R[3]*34,tg)*fe,h=(14+R[2]*165)*lerp(1,.86,tg),l=Math.min(1,lift*1.3),
  x=lerp(w2?VX+Math.cos(an)*360:STX-200+R[3]*300,VX+6+Math.cos(an)*Q,sm(l)),y=lerp(GYW+4,GYW-h+z*Q*lerp(.1,AP,tg),sm(l));return[x,y,an*2+i,V.sz[i]*1.5*lerp(1,prof(z),l*(.4+.6*tg)),1,l>.6?z:1]};
/* la charge : les bois s'écrasent sur le dôme, toutes les fleurs sautent d'un coup ; elles roulent par-dessus le dôme ou retombent devant lui */
A.fleurs=(lt,b)=>1-.88*ez(w(lt,b,b+.1))*(1-sm(w(lt,b+1,b+2.5)));
A.choc=(c,lt,b)=>{const d=lt-b;if(d<0||d>1.5)return;const P=[VX+DOME+4,GYW-62];shards(c,P[0],P[1],d,16,['#c9bd94','#8a7f61','#5a4630'],300,31,-.5,2.6);if(d<.12&&gt-S.hurtT>=.3){c.fillStyle='rgba(255,236,170,'+.5*(1-d/.12)+')';c.beginPath();c.arc(P[0],P[1],30,0,TAU);c.fill()}
  for(let i=0;i<46;i++){const r=rnd(600+i),a=r(),b1=r(),z=5.5+r()*3.5,t=r();let p,al=i%2?1-w(d,TENIR.reste*(.5+.5*t),TENIR.reste*(1+.4*t)):1-w(d,.95+.4*t,1.1+.4*t);   /* celles qui roulent sur le dôme s'en vont avec lui */if(al<=0)continue;
    if(i%2){const u=ez(w(d,0,.9+.4*t)),an=lerp(-.35-.3*a,-1.15-1.75*b1,u),R=DOME+8+a*34+10*Math.sin(d*7+i),h=Math.max(0,d-.45-.4*t);p=[VX+Math.cos(an)*R-60*h,GYW+Math.sin(an)*R+150*h*h+Math.sin(d*5+i)*8*h]}
    else{const an=-1.25+(a-.5)*2.2,v=130+b1*230;p=[P[0]+Math.cos(an)*v*Math.min(d,.5)*1.2+Math.sin(d*5+i)*10*d,Math.min(GYW+16+t*14,P[1]+Math.sin(an)*v*d+260*d*d)]}
    c.save();c.globalAlpha*=al;SN.petale(c,p[0],p[1],z,d*(4+t*5)+i,i);c.restore()}};
return A})();
/* part de la floraison de la ramure qui reste : les fleurs sautent au choc, puis repoussent */
/* C3 : ce qui se tient entoure d'abord le Veilleur, sur la même orbite que la ronde de feuilles (petit et sombre derrière, grand devant). La garde levée, chaque élément finit son tour, sort par la droite et se range sur la boule :
   rien ne traverse le dôme. Lu aussi par la boule du chef (TB, 38-p2-render.js). Planche docs/planches/audit-c3-tenirs.html ; docs/decisions/2026-12-23-c3-tenirs.md. */
const CER=(()=>{const A={},W3=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),AP=.3,D_=.32,V0=4.6,NB=20,PAS=.011,ENT=.7;   /* ENT : angle d'entrée sur l'orbite, devant lui à droite : le souffle y arrive déjà couché dans le sens du tour */
const orb=(a,R,h)=>{const z=Math.sin(a);return[VX+6+Math.cos(a)*R*(1+.07*z),GYW-h+z*R*AP,z]},prof=z=>1+.42*z;
/* chemin de la tête du souffle, u s après son entrée à droite du Veilleur : elle ferme l'anneau en fe s, puis il tourne d'un pas égal */
const tour=(u,fe)=>V0*u+(TAU-V0*fe)/(1-Math.exp(-5))*(1-Math.exp(-5*u/fe));
const quand=(a,fe)=>{let x=0,y=6;for(let i=0;i<26;i++){const m=(x+y)/2;tour(m,fe)<a?x=m:y=m}return x};
/* o = {key, mat, N, seed, a, b : tenue, f0 : entrée de la tête, fe, fin : dernier élément nourri, src(i) : d'où il part, M, W : rubans d'air, ar, av : leurs couleurs} */
const SET={};
const jeu=o=>{const k=o.key+'|'+S.dk;if(SET[k])return SET[k];const r=rnd(o.seed+5),L=(n,part)=>{const E=[],nr=Math.round(n*part);for(let i=0;i<n;i++){const an=i<nr,lag=an?TAU*((i*.618034)%1):0,tb=an?o.f0+quand(lag,o.fe):lerp(o.f0+o.fe,o.fin,(i-nr+.5)/Math.max(1,n-nr));E.push({i,tb,lag:an?lag:tour(tb-o.f0,o.fe),R:DOME+30+r()*36,h:12+158*((i*.755)%1),q:r(),n:i})}return E};
  return SET[k]={E:L(o.N,o.part||.72),V:L(o.M,.6)}};
const boule=(o,st,t)=>{const k=vk(o,st,t),B=vballC(o,t);return{C:B.C,r:RB()*VK*B.sc*(.22+.78*k)}};
/* où est l'élément e à l'instant t : [x, y, z, étape] (0 il arrive, 1 il tourne, 2 il est sur la boule) */
A.place=(o,e,st,t)=>{const ch=st&&st.ch!=null?st.ch:1e9,fr=ferme(st,t),R=e.R*(1-.2*sm(W3(t,o.f0+o.fe,o.b)))*(1-.62*fr),H=lerp(e.h,76,.45*fr),   /* pas tenu : l'anneau se referme sur lui, et c'est là qu'il est touché */
   ang=x=>ENT+(o.spin||0)+tour(x-o.f0,o.fe)-e.lag,E0=()=>orb(ENT,R,e.h);
  const au=()=>{const B=boule(o,st,t),a=e.n*2.39996,q=B.r*.86*Math.sqrt((e.n+.5)/o.N);return[B.C[0]+Math.cos(a)*q,B.C[1]+Math.sin(a)*q]};
  if(t<e.tb){let u=1-(e.tb-t)/(o.D||D_);if(u<0)return null;if(o.mat==='seve')u=u*(.25+.75*u);const s=o.src(e.i,e),E=E0(),m=[E[0]+Math.max(30,(s[0]-E[0])*.75),E[1]-(E[1]-s[1])*.16-8],p=bzAt(s,m,E,u);
    const z=E[2]*u*u*u;if(t<=ch)return[p[0],p[1],z,0];const g=au(),k=sm(W3(t,ch,ch+.16))*u*u;return[lerp(p[0],g[0],k),lerp(p[1],g[1],k),.01,0]}
  if(t<=ch)return[...orb(ang(t),R,H),1];
  let tc=e.tb,d=0;if(e.tb<ch){const a0=ang(ch);d=(TAU*9-a0)%TAU;tc=ch+.03+Math.max(.2,o.b-vAct()-ch-.22)*d/TAU;if(t<tc){const v=(t-ch)/(tc-ch);return[...orb(a0+d*v,R,e.h),1]}}
  else if(e.tb>ch+.16){const g=au();return[g[0],g[1],1,2]}
  const k=ez(W3(t,tc,tc+.16)),E=orb(0,R,e.h),g=au();return[lerp(E[0],g[0],k),lerp(E[1],g[1],k)-18*Math.sin(k*Math.PI),lerp(.01,1,k),k<1?1.5:2]};
/* les rubans d'air : larges au milieu, effilés aux bouts ; ils suivent le même chemin, passent derrière lui puis devant */
const rubans=(c,o,st,t,dos)=>{const ok=st&&st.res==='ok',f=st&&st.res&&!ok?t-st.rt:-1,tt=f>=0?st.rt:t;if(ok||f>.3||t<o.f0-(o.D||D_))return;
  const B=boule(o,st,tt);for(const e of jeu(o).V){const P=[];let sur=0;for(let k=0;k<=NB;k++){const p=A.place(o,e,st,tt-k*PAS*(o.L||1));if(!p||o.nu&&!p[3])break;if(p[3]===2||tt>=(st&&st.ch!=null?st.ch:1e9)&&Math.hypot(p[0]-B.C[0],p[1]-B.C[1])<B.r*.9){if(P.length)break;sur++;continue}if(f>=0){const s=ez(W3(f,0,.2));p[0]=lerp(p[0],HB[0],s*.8);p[1]=lerp(p[1],HB[1],s*.8)}P.push(p)}
    const n=P.length;if(n<4)continue;const W=(o.W||8)*(e.gros||1)*(.7+.6*e.q)*(1-.7*sur/NB),w=P.map((p,k)=>{const a=P[Math.max(0,k-1)],b=P[Math.min(n-1,k+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,s=Math.pow(Math.sin(Math.PI*(k+.35)/(n-.3)),.8)*W*prof(p[2])*.5;return[-(b[1]-a[1])/l*s,(b[0]-a[0])/l*s]});
    let i=0;while(i<n){while(i<n&&(P[i][2]<0)!==!!dos)i++;const a=Math.max(0,i-1);while(i<n&&(P[i][2]<0)===!!dos)i++;const b=Math.min(n-1,i);if(b-a<2)continue;const al=(f>=0?1-W3(f,.12,.3):1)*(e.q>.5?1:.72);
      for(const [q,col]of dos?[[1,o.ar]]:[[1,o.av],[.4,o.fil]]){c.fillStyle=col;c.save();c.globalAlpha*=al;c.beginPath();for(let k=a;k<=b;k++)k>a?c.lineTo(P[k][0]+w[k][0]*q,P[k][1]+w[k][1]*q):c.moveTo(P[k][0]+w[k][0]*q,P[k][1]+w[k][1]*q);for(let k=b;k>=a;k--)c.lineTo(P[k][0]-w[k][0]*q,P[k][1]-w[k][1]*q);c.closePath();c.fill();c.restore()}}}};
const sens=(o,e,s,x,p)=>{if(p[3]===2)return-x*3.4-e.n*2.4;const q=A.place(o,e,s,x-.02);return q?Math.atan2(p[1]-q[1],p[0]-q[0]):2.6};
/* un sort qui l'entoure, une passe : LEC.dos, derrière lui ; sinon devant */
A.anneau=(c,t,o)=>{const st=vstOf(o.b);VK=o.gros||1;if(t<o.f0-(o.D||D_))return;const J=jeu(o);
  if(LEC.dos){const f=st&&st.res?1-W3(t,st.rt,st.rt+.3):1,k=sm(W3(t,o.f0+.05,o.f0+o.fe))*(st&&st.ch!=null?1-sm(W3(t,st.ch+.2,o.b-vAct())):1)*f*(1-W3(t,o.b,o.b+.2));if(k>0){c.fillStyle='rgba(6,10,14,'+.36*k+')';c.beginPath();c.ellipse(VX+6,GYW+7,DOME+52,(DOME+52)*AP,0,0,TAU);c.fill()}}
  if(LEC.dos)rubans(c,o,st,t,1);
  vortex(c,t,o.key,Object.assign({nat:()=>null,birth:i=>J.E[i].tb-(o.D||D_),cer(i,x,V,s){const e=J.E[i],p=A.place(o,e,s,x);if(!p)return null;const z=p[3]===2?0:p[2],a=x*(5+e.q*4)+i*1.7;return[p[0],p[1],o.dir?sens(o,e,s,x,p):p[3]===2?e.n*5.8:a,V.sz[i]*1.45*(p[3]===2?(o.dir?.44:.9):prof(z))*Math.min(1,p[3]?1:(o.mat==='seve'?.62:.35)+W3(x,e.tb-(o.D||D_),e.tb)),1,p[3]===2?1:p[3]===0||p[3]===1.5?.01:p[2]]}},o));
  if(!LEC.dos)rubans(c,o,st,t,0)};
A.dos=f=>{LEC.dos=1;f();LEC.dos=0};
/* ---- ce qui passe par-dessus (Kevin, 23 déc., 22 h 33) : le brame et la tempête de fleurs de la charge. Le flot touche le bord du dôme, l'épouse, s'en va derrière ; sans dôme il traverse le Veilleur (LB.flot, shared/js/39-flot.js) ----
   o = {key, mat, hs : contact, f0, f1 : le boss souffle, b : fin de la tenue, D : durées du flot, ep : épaisseur, NP éléments, NR rubans, W largeur, L longueur en s, monte : le flot forcit, vtx : NB éléments vont dans la boule, src(i), cols} */
const FS={},leve=(st,vtx,lt,o)=>{const C=GS().crush;if(st&&st.res==='ok')return 1;
  if(!vtx&&C){const x=C.t0-gt+lt;if(x>=o.hs-.3&&x<=o.b+.05&&lt>=x)return 1-Math.pow(cl((lt-x)/Math.max(TENIR.chute,o.b-x)),2.2)}   /* la charge, dôme brisé : la tempête s'abat peu à peu et l'atteint avec les bois, à l'heure du coup */
  if(vtx&&st&&st.res&&st.ch==null)return 0;if(C&&gt>=C.t0&&gt-C.t0<1)return 1-ez(W3(gt,C.t0,C.t0+.16));return S.held?ez(W3(gt,S.pressT,S.pressT+.13)):0};
const semer=o=>{const k=o.key+'|'+S.dk;if(FS[k])return FS[k];const r=rnd(o.seed),q=x=>o.monte?Math.pow(x,.8):x,L=n=>Array.from({length:n},(_,i)=>({i,tb:lerp(o.f0,o.f1,q((i+.5*r())/n)),l:Math.pow((i*.618034+.13)%1,1.15),q:r(),z:r(),e:r()}));
  return FS[k]={P:L(o.NP),R:L(o.NR),B:Array.from({length:o.NB||0},(_,i)=>({i,tb:lerp(o.hs,o.b-vAct()-.17,(i+.5)/o.NB)-o.D[0]*.9,l:((i*.618034)%1)*.55,q:r()}))}};
A.flot=(c,lt,o)=>{const st=o.vtx?vstOf(o.b):THS.find(h=>Math.abs(h.b-o.b)<.03&&h.g==='pass'),F=o.F||(o.F=LB.flot(VX,GYW,DOME,o.D,o.vtx?TENIR.passe:null)),J=semer(o),ok=st&&st.res==='ok',al=ok?1-W3(lt,st.rt+(o.reste||0),st.rt+(o.reste||0)+.22):1;if(al<=0||lt<o.f0||lt>o.f1+F.fin+.4||!st&&lt>o.b+.3)return;   /* tenue finie et rangée : il ne reste rien à dessiner */
  const k=leve(st,o.vtx,lt,o),dos=!!LEC.dos,on=i=>k>=.5?!dos:(i%2===0)===dos,G0=o.src(0),remous=(a,l,s)=>Math.sin(a*17-lt*5+s*6.3)*(.05+.05*l);c.save();c.globalAlpha*=al;
  /* la nappe : tout l'air qu'il pousse, d'un seul tenant */
  if(!dos){const a0=Math.max(0,lt-o.f1),a1=Math.min(F.fin,lt-o.f0);if(a1-a0>.05)for(const [l0,l1,w]of o.nappe){const U=[],V=[],n=26;for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n),m=(l0+l1)/2,h=(l1-l0)/2*sm(W3(a,a0,a0+.16))*sm(W3(a1,a,a+.2))*lerp(.35,1,W3(a,0,D_));U.push(F.chemin(G0,Math.max(0,m-h+remous(a,m,1)*.4),o.ep,a,k));V.push(F.chemin(G0,m+h+remous(a,m,2),o.ep,a,k))}c.fillStyle='rgba('+o.air+','+w+')';c.beginPath();U.concat(V.reverse()).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}}
  /* les lames d'air */
  for(const e of J.R){const a=lt-e.tb;if(a<0||a-o.L>F.fin||!on(e.i))continue;const P=[],n=15;for(let j=0;j<=n;j++){const x=a-o.L*(1+.5*e.q)*j/n;if(x<0||x>F.fin)continue;const p=F.chemin(o.src(e.i),Math.max(0,e.l+remous(x,e.l,e.q)),o.ep,x,k);P.push([p[0],p[1],0])}
    const m=P.length;if(m<4)continue;P.forEach((p,j)=>p[2]=Math.pow(Math.sin(Math.PI*(j+.3)/(m-.4)),.8)*o.W*(.5+.8*e.z)*.5);c.save();c.globalAlpha*=(e.z>.5?1:.7)*(1-W3(a,F.fin-.1,F.fin+o.L));F.lame(c,P,1,dos?o.ar:o.av);F.lame(c,P,.4,o.fil);c.restore()}
  /* ce que le souffle emporte */
  const M=Object.assign({},VMAT[o.mat],SN.VM[o.mat]);for(const e of J.P){const a=lt-e.tb;if(a<0||a>F.fin||!on(e.i))continue;const p=F.chemin(o.src(e.i),Math.max(0,e.l*1.08+.06+remous(a,e.l,e.q)),o.ep,a,k);vchip(c,M,e.i,p[0],p[1]+Math.sin(a*19+e.i)*5-3,(o.z+o.zz*e.z)*Math.min(1,.3+a*5),a*(7+6*e.q)+e.i,1-W3(a,F.fin-.12,F.fin))}
  c.restore();
  /* sous le dôme, une part est happée au passage : la boule */
  if(o.vtx)vortex(c,lt,o.key,{mat:o.mat,N:o.NB,seed:o.seed,a:o.hs,b:o.b,nat:()=>null,birth:i=>J.B[i].tb,cer(i,x,V,s){const e=J.B[i],a=x-e.tb;if(a<0)return null;const ch=s&&s.ch!=null?s.ch:1e9,tc=Math.max(e.tb+o.D[0]*.9,ch+.1*e.q),kk=x<tc||ch>1e8?0:W3(x,tc,tc+.17);if(a>F.fin)return kk<1&&ch>1e8?null:cible(o,e,i,s,x,a);
    if(kk<=0){const p=F.chemin(o.src(i),e.l,o.ep,a,k);return[p[0],p[1],a*9+i,V.sz[i]*1.3*Math.min(1,.3+a*5),1,i%2&&k<.5?-.2:1]}return cible(o,e,i,s,x,tc-e.tb,kk)}})};
const cible=(o,e,i,st,x,a,kk=1)=>{const B=vballC(o,x),r=RB()*B.sc*(.22+.78*vk(o,st,x))*.86*Math.sqrt((i+.5)/o.NB),g=i*2.39996,c=[B.C[0]+Math.cos(g)*r,B.C[1]+Math.sin(g)*r],p=kk>=1?c:o.F.happe(o.F.chemin(o.src(i),e.l,o.ep,a,1),B.C,c,kk);return[p[0],p[1],kk>=1?i*5.8:x*12+i,VMAT.gust.sz*1.3,1,1]};
/* le brame, et le même souffle au début de la rage 1 et du dernier assaut du cerf */
const G=()=>CTN.gueule||MOUTH,FO={};
A.souffle=(c,lt,Q,from)=>{const k='souf'+from+Q.big+S.dk,b=Q.big,D=[.4,.42,.44];
  A.flot(c,lt,FO[k]||(FO[k]={key:k,mat:'gust',seed:16,hs:from,b,D,f0:from-D[0],f1:b-vAct()*.6-D[0],ep:74,NP:70,NR:44,NB:56,vtx:1,W:19,L:.2,z:7,zz:5,src:()=>G(),air:'214,226,204',nappe:[[0,1,.13],[.08,.62,.13]],ar:'rgba(150,170,158,.4)',av:'rgba(214,226,206,.36)',fil:'rgba(244,250,234,.4)'}))};
/* la charge : la tempête sort de sa ramure, forcit jusqu'au choc, et c'est elle qui dit de tenir ; elle cesse avec le coup */
const TF_={};A.tempete=(c,lt,[a,b],nu)=>{const k='temp'+a+b+S.dk+(nu?1:0),D=[.36,.34,.36],L=()=>nu?[]:BN.BM.list;
  A.flot(c,lt,TF_[k]||(TF_[k]={key:k,mat:nu?'gust':'petal',seed:23,hs:a,b,D,f0:a-D[0],f1:b-.06,ep:150,NP:260,NR:64,monte:1,reste:.12,W:15,L:.17,z:6,zz:6.5,src:i=>{const F=L(),q=F[(i*7)%Math.max(1,F.length)];if(q)return[q.x,q.y];const m=G();return[m[0]-8-((i*.618)%1)*78,m[1]-24-((i*.382)%1)*84]},air:nu?'206,218,196':'236,214,222',nappe:[[0,1,.1],[.02,.5,.12]],ar:nu?'rgba(130,150,132,.42)':'rgba(158,138,156,.42)',av:nu?'rgba(206,220,196,.32)':'rgba(240,216,226,.34)',fil:nu?'rgba(240,248,228,.4)':'rgba(255,246,248,.45)'}))};
/* rage 2 du cerf : les fleurs de sa ramure s'envolent et tournent autour du Veilleur */
A.petales=(c,lt,[a,b])=>{const F=BN.BM.list;A.anneau(c,lt,{key:'petales',mat:'petal',N:96,seed:31,a:a-.05,b,f0:a-.38,fe:.52,fin:b-vAct()-.12,src:i=>F.length?[F[(i*5)%F.length].x,F[(i*5)%F.length].y]:[530+((i*.37)%1-.5)*80,170+((i*.61)%1-.5)*60],M:12,W:9,nu:1,ar:'rgba(120,108,124,.35)',av:'rgba(236,212,220,.3)',fil:'rgba(255,244,244,.3)'})};
/* dernier assaut de la souche. Premier tenir : les deux racines qui se referment donnent leur écorce à la boule, de la pointe au pied, et rentrent sous terre ; second : le bras fauche, terre, écorce et feuilles se lèvent et tournent */
const griffe=(s,v)=>bzAt([VX+s*100,GYW+10],[VX+s*150,GYW-120],[VX+s*34,GYW-150],v);
A.etau=(c,lt,T,b,dv)=>{const st=vstOf(b),rate=st&&st.res&&st.res!=='ok',tx=rate?Math.min(lt,st.rt):lt,pris=st&&st.ch!=null?ez(W3(tx,st.ch+.04,b-vAct()-.06)):0,rentre=rate?ez(W3(lt,Math.max(b,st.rt)+.2,Math.max(b,st.rt)+.6)):0,u=ez(pg(lt,1.6,2.4))*(1-pris)*(1-rentre);
  const z=st&&st.hs!=null?st.hs+TENIR.grace:b;const sq=pris?0:pg(lt,z-.6,z)*.6+3.4*ferme(st,lt);if(u>.01&&sq>1===!!dv)etau(c,u,sq,T)};   /* pas tenu : elles se referment d'un coup sur lui, puis rentrent */
A.serres=(c,lt,[a,b])=>vortex(c,lt,'serres'+b,{mat:'bark',N:44,seed:29,a,b,nat:()=>null,soft:1,cer(i,t,V,st){if(!st||st.ch==null||t<st.ch)return null;const s=i%2?1:-1,v=.12+.86*((i*.618)%1),T=Math.max(.2,b-vAct()-st.ch-.34),tl=st.ch+.03+T*(1-v),u=W3(t,tl,tl+.3);if(u<=0)return null;
  const P=griffe(s,v),B=vballC({b},t),kk=RB()*B.sc*(.22+.78*vk({a,b},st,t)),an=i*2.39996,q=kk*.86*Math.sqrt((i+.5)/44),g=[B.C[0]+Math.cos(an)*q,B.C[1]+Math.sin(an)*q],k=sm(u),p1=Math.atan2(P[1]-GYW,P[0]-VX),p2=Math.atan2(g[1]-GYW,g[0]-VX),r1=Math.hypot(P[0]-VX,P[1]-GYW),r2=Math.hypot(g[0]-VX,g[1]-GYW),f=lerp(p1<-Math.PI/2*0-3.3?p1+TAU:p1,p2,k),r=lerp(r1,r2,k)+34*Math.sin(k*Math.PI);
  return u>=1?[g[0],g[1],an*2,V.sz[i]*1.3,1,1]:[VX+Math.cos(f)*r,GYW+Math.sin(f)*r,t*7+i,V.sz[i]*1.45*Math.min(1,.4+u*3),1,1]}});
A.debris=(c,lt,[a,b],B)=>A.anneau(c,lt,{key:'debris',mat:'bark',N:92,seed:41,a:a-.05,b,f0:a-.36,fe:.5,fin:b-vAct()-.12,src:i=>[B[0]+((i*.37)%1-.5)*90,GYW+6-((i*.61)%1)*20],M:14,W:14,nu:1,ar:'rgba(84,80,60,.4)',av:'rgba(176,166,126,.3)',fil:'rgba(232,224,184,.25)'});
/* son bras : il part en arrière, fauche le sol vers le Veilleur juste avant, puis reste levé et tourne avec le sort ; il retombe au contact */
A.bras=(L,lt,[a,b])=>{const mx=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)],av=sm(W3(lt,a-.66,a-.48))*(1-W3(lt,a-.48,a-.44)),fa=ez(W3(lt,a-.48,a-.3)),le=sm(W3(lt,a-.26,a+.08)),re=sm(W3(lt,b-.02,b+.5)),w=(lt-a)*6.2;let f=mx(L.fi,[-210,-120],av),e=mx(L.el,[-190,-170],av);if(fa>0){f=mx([-210,-120],[-330,-16],fa);e=mx([-190,-170],[-250,-120],fa)}
  if(le>0){f=mx(f,[-282+34*Math.cos(w),-196+30*Math.sin(w)],le);e=mx(e,[-226,-206],le)}if(re>0){f=mx(f,L.fi,re);e=mx(e,L.el,re)}if(lt<a-.66)return;L.fi=f;L.el=e;L.dir=le>.5&&re<.5?[-.6,-1]:fa>0&&re<.5?[-1,.3]:[-.3,1];L.open=le>0&&re<1?1:fa>0?.6:L.open};
A.main=L=>[STX+L.fi[0]-20,STY+L.fi[1]];
/* la charge du cerf : il recule plus loin, et ce sont ses bois qui touchent le bord du dôme, au choc, jamais avant ; il est repoussé d'autant */
A.recul=150;
/* la boule du chef (phase II) prête sa tenue et son heure à l'anneau */
A.jeu=jeu;A.brume=(c,t,Q,st,dos)=>{const L0=LEC.dos;LEC.dos=dos?1:0;LEC.mat=Q.ton;A.pour(st,()=>{LEC.fumee(c,t,Q.x0,Q.g1,Q.b,LEC.dos);vortex(c,t,Q.key,{mat:'brume',N:46,seed:53,a:Q.g1+.1,b:Q.b,rv:1,gros:Q.gros||1,birth:()=>Q.g1,nat:(k,x,V)=>LEC.spore(k,x,V,Q.x0,Q.g1,Q.b)})});LEC.mat=null;LEC.dos=L0};A.pour=(st,f)=>{const x=VXS;VXS=[st];f();VXS=x};A.vb=vballC;A.ferme=ferme;A.vk=vk;A.bord=(c,C,r,on,full)=>{const g=c.globalAlpha;c.globalAlpha=g*on;noyauDessus(c,'bark',C[0],C[1],r,full,5);c.globalAlpha=g};A.tour=tour;A.orb=orb;A.prof=prof;A.D=D_;A.ENT=ENT;A.ball=()=>BALL;
return A})();
const chgBloom=(lt,H_)=>LEC.fleurs(lt,H_[0][1]);

/* --- forme II · 4 : Brame de la forêt : le souffle ne cesse pas (tenir), la boule pleine se renvoie (relâcher) --- */
const MOUTH=[CX-218,CY-232];

reg('brame',5.6,(c,lt,T)=>{
  const Q=DF(T3.brame),H_=[[T3.brameFrom[S.dk],Q.big]],up=bump(lt,.3,.9,Q.big+.8),P=stagCombo(lt,T,{pal:2});P.pitch+=.12*up;P.head+=.22*up;P.neck+=.08*up;P.jaw=Math.max(up,bump(lt,Q.big-.6,Q.big-.3,Q.big+.2));P.vein=.5*up;GES.brame(P,lt,Q);
  const bend=Q.w.reduce((s,ti)=>s+bump(lt,ti-.3,ti,ti+.3)*.5,0)+bump(lt,Q.big-.3,Q.big,Q.big+.6);
  frame(c,T,{shell:1,debris:99,under:c=>armDown(c,1),hero:heroCombo(lt,[],H_),shake:bump(lt,Q.big-.32,Q.big-.3,Q.big)*5+bend*1.5,boss:c=>stag(c,P),
    mid:c=>CER.dos(()=>CER.souffle(c,lt,Q,H_[0][0])),over:c=>CER.souffle(c,lt,Q,H_[0][0])})});

/* poses du cerf pendant un combo : cabrage, pas, bois, charge */
function stagCombo(lt,T,o){const P={t:T,x:CX,pal:o.pal,bloom:o.bloom||0,open:o.open||0,grow:o.grow||0,antN:o.antN||null,trail:o.trail||0,vein:o.vein||0,feet:{}};
  let low=0,jab=0;if(o.low)low=o.low(lt);if(o.jabs)jab=jabOf(lt,o.jabs);Object.assign(P,LOWER(low,jab));
  P.feet.fn=[-120-100*low-20*jab,0];P.feet.ff=[-78-90*low,-9];
  for(const ti of o.stomps||[]){const k=stompLift(lt,ti);if(k>0)P.feet.fn=[P.feet.fn[0]-10*k,-46*k]}
  if(o.rear){const [a,b]=o.rear,r=bump(lt,a,a+.6,b);if(r>0){P.pitch+=.32*r;P.neck+=.04*r;P.head+=.12*r;P.jaw=r;P.feet.fn=[-150,-110*r];P.feet.ff=[-112,-96*r]}}
  if(o.charge){const [a,b,r0=.9,r1=2.4,xb=CX-72]=o.charge,run=pg(lt,a,b),rec=lt>b?ez(pg(lt,b,b+.5)):0,ret=sm(pg(lt,b+r0,b+r1)),X0=lerp(CX,CX+58+CER.recul,sm(pg(lt,a-.4,a-.03))),XB=xb+CHB[o.charge[4]?2:1],XR=XB+46;if(lt>a-.4&&lt<b+2.4){const l2=Math.min(1,ez(pg(lt,a-.4,a)))*(1-sm(pg(lt,b+.4,b+1.1)));
    P.x=lt<b?lerp(X0,XB,ei(run)):lerp(lerp(XB,XR,rec),CX,ret);P.neck=-.9*l2;P.head=-.45*l2;P.pitch=-.06*l2+rec*(1-ret)*.12;P.bx=0;
    const amp=lt<b?36*Math.min(1,run*4):lt>b+.9&&ret<1?18:0;if(amp>0){{const gR=lt>=b,gP=gR?.1+Math.abs(P.x-(CX-170))/.84/72:.42+Math.abs(P.x-X0)/.84/190;P.feet=BN.foulee(gP,(gR?22:40)*Math.min(1,amp/(gR?18:30)),1,gR);P.gal=gR?0:Math.min(1,amp/30);P.gp=gP}}else P.feet={}}}
  return P}
/* ---------- la harde (rages du cerf, planche c3-rages) : cerfs de brume et de feuilles, silhouettes mates du cerf avec un liseré clair côté lune ;
   un calque par foulée, peint une fois (pré-rendu). Ils galopent sur l'horizon, devant la lune ; au contre ils se défont en feuilles qui montent ---------- */

/* un cerf de la harde : pieds au sol en (x, y), échelle s ; ph : phase du galop */
/* les feuilles d'un cerf de la harde qui se défait (sur le dôme, ou vers le ciel au contre) */
function leafBurst(c,x,y,d,n,seed,up){if(d<0||d>1.1)return;const r=rnd(seed);for(let i=0;i<n;i++){const a=up?-Math.PI/2+(r()-.5)*2.2:-Math.PI*(.2+r()*1.1),v=(120+r()*260),px=x+Math.cos(a)*v*d+Math.sin(d*6+i)*8,py=y+Math.sin(a)*v*d+(up?-40*d:300*d*d),al=1-RGp(d,.6,1.1);
  c.save();c.globalAlpha*=al;leaf(c,px,py,6+r()*5,d*7+i,LEAF[i%4]);c.restore()}}
/* la harde : position sur l'horizon (y, échelle s, arrivée de x0 à x1 à partir de t s, phase du galop) */
const HARDE=[{y:GYW-40,s:.4,x0:1060,x1:640,t:.5,ph:.1},{y:GYW-26,s:.46,x0:1100,x1:800,t:.75,ph:.6},{y:GYW-52,s:.34,x0:1040,x1:520,t:1.0,ph:.35},{y:GYW-18,s:.5,x0:1120,x1:900,t:1.2,ph:.85},{y:GYW-60,s:.3,x0:1020,x1:420,t:1.4,ph:.2}];
/* la harde en toile de fond (rage 2 et ultime) ; k : présence */
function hardeBack(c,lt,T,k){if(k<=0)return;hardeVient();HARDE.forEach((g,i)=>{const inn=RGe(RGp(lt,g.t*.6,g.t*.6+1)),x=lerp(g.x0,g.x1,inn)+Math.sin(T*1.3+i)*10;ghost(c,x,g.y,g.s,T*1.9+g.ph,.72*inn*k)})}
/* au contre, la harde se défait en feuilles qui montent ; d : s depuis le coup du contre */
function hardeLeaves(c,d,seed,far){HARDE.forEach((g,i)=>{leafBurst(c,g.x1,g.y-60*g.s*3,d-i*.06,18,seed+i,true);if(far)leafBurst(c,g.x1-260-i*40,g.y-50,d-.1-i*.05,14,seed+50+i,true)})}
/* 12 · Rage 1 du cerf « La harde » (temps inchangés) : il se cabre et brame, la harde sort du fond ; l'onde (tenir) ; à chaque coup de sabot un cerf de la harde bondit et se brise
   en feuilles sur le bouclier ; le villageois couronné ; il charge, la harde entière avec lui. Contre (tornade) : le poitrail s'ouvre, la harde se défait en feuilles ; la ramure fleurit → palier 3 */
reg('rage1c',11,(c,lt,T)=>{
  const R=dk3(T3.rage1c),H_=R.hold,taps=R.stomps,ca=CA(),hit=ca+CT.hit,w=wound(lt,ca),bl=ez(pg(lt,ca+1.2,ca+2.2)),rg=lt<hit?.6:.6*(1-pg(lt,hit,ca+2.4));
  const ch=R.hold[1],P=stagCombo(lt,T,{pal:bl>0?3:2,bloom:bl,open:w,vein:rg,trail:rg*.5,rear:[.05,1.8],stomps:taps,charge:ch});
  GES.cerR('rage1c',P,lt,ca);
  const V=RGT.vc,vk=RG.k(lt,V.r1[0],V.r1[1],hit,V.r1[2])*RG.fade('rage1c',T),gone=lt>hit?lt-hit:-1,e1=R.hold[0][1];
  frame(c,T,{cu:lt-ca,rage:rg,shake:bump(lt,e1-.47,e1-.45,e1-.05)*5+contreShake(lt,ca)+bump(lt,ch[1]-.02,ch[1],ch[1]+.4)*6+taps.reduce((s,ti)=>s+bump(lt,ti-.02,ti,ti+.25)*3,0),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk);armDown(c,1);hardeVient();
      /* la harde sur l'horizon ; elle fond sur le dôme avec la charge ; les deux premiers cerfs partent aux coups de sabot */
      if(lt<ch[1]-.02&&gone<0)HARDE.forEach((g,i)=>{const inn=RGe(RGp(lt,g.t,g.t+1.1)),run=RGp(lt,ch[0]+.1*i,ch[1]),pre=lt<ch[0],x=pre?lerp(g.x0,g.x1,inn)+Math.sin(T*1.3+i)*10:lerp(g.x1,SHIELD[0]+60,ei(run)),y=pre?g.y:lerp(g.y,GYW+4,run*run),s=pre?g.s:lerp(g.s,.5,run*run);
        if(i<2&&lt>taps[i]-V.bond)return;ghost(c,x,y,s,T*1.9+g.ph,.78*inn)});
      chunks(c,makeChunks(1201,14,CHEST[0],CHEST[1],420,480,hit,'#2a2a1a'),lt)},
    boss:c=>stag(c,P),
    mid:c=>{RG.dim(c,vk);CER.dos(()=>{CER.souffle(c,lt,{big:e1},R.hold[0][0]);CER.tempete(c,lt,R.hold[1],1)});
      taps.forEach((ti,j)=>{const g=HARDE[j],v=RGp(lt,ti-V.bond,ti);const pr=pg(lt,ti-V.bond-V.eveil,ti-V.bond);if(v<=0&&pr>0)ghost(c,g.x1+Math.sin(T*1.3+j)*10,g.y,g.s,T*1.9+g.ph,.85*pr,1);
        if(v>0&&v<1){const px=w=>lerp(g.x1,SHIELD[0]+40,ei(w)),py=w=>lerp(g.y,SHIELD[1]+70,w)-Math.sin(w*Math.PI)*120;for(let n=0;n<9;n++){const w=v-.05-n*.045;if(w>0)leaf(c,px(w)+60*g.s+Math.sin(n*2.3+T*7)*13,py(w)-110*g.s+Math.cos(n*1.7+T*5)*20,8.5-n*.5,T*6+n,LEAFV[n%3])}ghost(c,px(v),py(v),lerp(g.s,.46,v),T*2.4,1,1)}
        leafBurst(c,SHIELD[0]+20,SHIELD[1],lt-ti,26,300+j,false)});
      if(lt>=ch[1]-.02&&lt<ch[1]+1.2)leafBurst(c,VX+DOME*.6,GYW-80,lt-ch[1],60,333,false)},
    over:(c,L)=>{hitFx(c,lt,taps,121);CER.souffle(c,lt,{big:e1},R.hold[0][0]);CER.tempete(c,lt,R.hold[1],1);
      if(gone>0)HARDE.forEach((g,i)=>leafBurst(c,lerp(g.x1,g.x0,.2),g.y-40*g.s*3,gone-i*.06,18,400+i,true));
      if(lt>ca+1.2&&lt<ca+2.6)petals(c,T*2,0,.25,[520,140],0)}})});
/* 13 · Rage 2 du cerf (Difficile) : pétales (tenir), rafale de 6, un pas ; contre (éclats) : un bois se brise et reste au sol → palier 4 */
reg('rage2c',10,(c,lt,T)=>{
  const R=T3.rage2c,H_=R.hold,raf=R.raf,taps=raf.concat([R.stomp]),ca=CA(),p4=lt>ca+CT.hit,rg=lt<ca+CT.hit?.6:.6*(1-pg(lt,ca+CT.hit,ca+2.4));
  const P=stagCombo(lt,T,{pal:p4?4:3,bloom:1,open:1,grow:p4?1:0,trail:p4?.6:.2,vein:rg,antN:breakAnt(lt,p4?ca+CT.hit:null),jabs:raf,stomps:[R.stomp],low:lt=>ez(pg(lt,2.4,3.0))*(1-sm(pg(lt,5.5,5.9)))});
  if(lt<2.3){const r=bump(lt,.2,.6,2.2);P.head+=.15*r;P.jaw=r*.6}GES.cerR('rage2c',P,lt,ca);
  const V=RGT.vc,hit=ca+CT.hit,vk=RG.k(lt,V.r2[0],V.r2[1],hit,V.r2[2])*RG.fade('rage2c',T);   /* la nuit tombe, la harde revient sur l'horizon ; au contre elle se défait en feuilles */
  frame(c,T,{cu:lt-ca,mute:p4,rage:rg,shake:contreShake(lt,ca),hero:heroCombo(lt,taps,H_,ca),under:c=>{RG.veil(c,vk);armDown(c,1);if(lt<hit)hardeBack(c,lt,T,1)},boss:c=>stag(c,P),
    mid:c=>{RG.dim(c,vk);stompOnde(c,lt,R.stomp,CX-140);CER.dos(()=>CER.petales(c,lt,H_[0]))},
    over:(c,L)=>{if(lt>hit)hardeLeaves(c,lt-hit,500,false);hitFx(c,lt,taps,131);CER.petales(c,lt,H_[0]);if(p4&&lt<ca+2)shards(c,ANTW[0],ANTW[1],lt-ca-CT.hit,16,['#c9bd94','#7a7052'],220,137);if(p4)petals(c,T,0,.25,[520,150],1)}})});
/* 14 · Dernier assaut du cerf « Le chant s'arrête » ; contre (trois flèches de feu) ; chute ; la lanterne tombe ; plan final */
/* ================= La fin du Cerf : la scène ================= */
const FIN_=(()=>{const FC=BN.FC,T=FC.T,osc=FC.osc,B=.84,wx=p=>[700+p[0]*B,498+p[1]*B];
const D=T.fin;   /* durée de la scène, depuis le contre */
const L0=FC.lanterneTient(T.l3),LR=[446,503];   /* la lanterne : d'où elle part, où elle s'arrête */
const lx=FC.piste([[T.l3,L0[0]],[T.lant,L0[0]-22],[5.9,L0[0]-74],[6.3,560],[6.75,482],[7.25,LR[0]-8],[7.55,LR[0]]]);
function lanterne(c,v){if(v<T.l3)return;const f=cl((v-T.l3)/(T.lant-T.l3),0,1),b1=v>T.lant&&v<5.91?Math.sin((v-T.lant)/.28*Math.PI)*17:0,b2=v>5.91&&v<6.07?Math.sin((v-5.91)/.16*Math.PI)*6:0,x=lx(v),y=(f<1?lerp(L0[1],LR[1]-13,f*f):LR[1]-13)-b1-b2+osc(v,T.flanc,-5,18,.3);
  /* elle roule : l'angle suit la distance ; puis elle se redresse et se balance sur son socle */
  const ro=-(L0[0]-22-Math.min(L0[0]-22,x))/17,set=sm(pg(v,6.9,7.5)),tr=Math.round(ro/TAU)*TAU-.3,a=f<1?-.3-.5*f:lerp(ro-.8,tr,set)+osc(v,7.45,.22,11,.12);
  const h=cl((LR[1]-13-y)/170,0,1);c.fillStyle='rgba(6,18,26,'+(.55-.4*h)+')';c.beginPath();c.ellipse(x,LR[1]+3,15+10*h,3.6,0,0,TAU);c.fill();LB.drawLantern(c,x,y,0,null,a,0);
  /* la flamme du Veilleur se reflète sur le laiton quand il approche */const w=sm(pg(v,9.7,10.9));if(w>0){c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=.75*w;c.strokeStyle='#ffd58a';c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(-10,-8);c.lineTo(-8.4,10);c.stroke();c.lineWidth=1;c.beginPath();c.moveTo(-11,-10);c.lineTo(-4,-15);c.stroke();c.restore()}}
/* le bois brisé qui gisait au sol : la tornade du contre l'emporte et le repose plus près de nous */
const AX=FC.piste([[.9,478],[1.12,520],[1.38,480],[1.95,404],[2.2,394]]),AY=FC.piste([[.9,494],[1.14,350],[1.36,300],[1.95,490,'c'],[2.07,482],[2.2,490,'c']]),AR=FC.piste([[.9,-1.42],[1.95,-1.1-TAU],[2.2,-1.16-TAU]]);
function boisTombe(v){if(S.cfx&&S.cfx.nrm)return CF3.boisN(v,ANTW,{x:AX(v),y:AY(v),rot:AR(v)});/* en Difficile il est déjà à terre depuis la rage 2 : le dernier coup le fait glisser, il ne se casse ni ne vole une seconde fois */const g=sm(cl((v-1.72)/.55,0,1));return{x:lerp(ANT_REST.x,AX(9),g),y:lerp(ANT_REST.y,AY(9),g),rot:lerp(ANT_REST.rot,AR(9)+TAU,g)}}
function morceau(c,v){const a=boisTombe(v),S=BN.SP();c.save();if(v>1.8){c.fillStyle='rgba(8,24,34,.4)';c.beginPath();c.ellipse(a.x-60,a.y+13,120,7,0,0,TAU);c.fill()}c.translate(a.x,a.y);c.rotate(a.rot);c.scale(B*1.22,B*1.22);c.translate(12,14);const e=S.rN2;c.drawImage(e.e,e.x0,e.y0,e.w,e.h);c.restore()}
/* poussière de sous-bois : volutes en trois tons plats, sans halo */
let BF=null;   /* refait quand la mémoire de la phase a été libérée (toile rendue à 0) */
const bf=()=>BF&&BF[0].e.width?BF:(BF=[0,1,2,3].map(k=>BN.spr(-46,-40,46,40,c=>{const r=rnd(60+k*17),bl=(x,y,R,col,a)=>{const g=c.createRadialGradient(x,y,R*.15,x,y,R);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.55,'rgba('+col+','+a*.62+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,TAU);c.fill()};
  for(let i=0;i<6;i++){const a=i/6*TAU+r();bl(Math.cos(a)*15,Math.sin(a)*11+4,15+r()*6,'62,86,90',.5)}for(let i=0;i<5;i++)bl(-14+r()*30,-10+r()*12,11+r()*6,'116,138,134',.4);for(let i=0;i<3;i++)bl(-4+r()*20,-13+r()*7,7+r()*4,'170,180,160',.34)},1.4)));
function volute(c,x,y,R,a,al,k){if(al<=.01)return;const s=bf()[k&3];c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(Math.sin(a)*.5);c.scale(R/27,R/27);c.drawImage(s.e,s.x0,s.y0,s.w,s.h);c.restore()}
function nuage(c,x,y,d,w,h,n,seed,o){o=o||{};LB.matiere.poussiere(c,x,y+4,d,w*1.05,h*1.25,seed%60,{dur:o.d||1.5,vx:o.vx||0,v:.5,a:o.a==null?1:Math.min(1,o.a*1.15)})}
/* feuilles que le choc décroche de la voûte, et vague de feuilles qui passe quand il s'éteint */
function voute(c,v,t0,n,seed){const d=v-t0;if(d<0||d>6)return;const r=rnd(seed);for(let i=0;i<n;i++){const x0=r()*W*1.1-30,dl=r()*.7,sp=70+r()*60,yS=452+r()*84,y0=20+r()*70,e=d-dl,ph=r()*6,s=5+r()*5;if(e<0)continue;const y=y0+e*sp,al=y<yS?1:1-pg((y-yS)/sp,.6,2);if(al<=0)continue;c.save();c.globalAlpha=al*Math.min(1,e*6);leafA(c,x0+Math.sin(Math.min(y,yS)*.03+ph)*22-e*8,Math.min(y,yS),s,ph+(y<yS?e*2.2:(yS-y0)/sp*2.2),LEAF[i%4]);c.restore()}}
function souffle(c,v){const t0=7.35,d=v-t0;if(d<0||d>4.6)return;const r=rnd(77);for(let i=0;i<46;i++){const dl=r()*1.1,e=d-dl,sp=150+r()*150,x0=760-r()*230,y0=486-r()*70,ph=r()*6,s=4+r()*5,am=20+r()*40;if(e<0)continue;const u=e/3.2;if(u>1)continue;const x=x0-ez(u)*sp*2.6+Math.sin(e*2+ph)*14,y=y0-Math.sin(u*2.4)*am*2.6-u*u*120+Math.sin(e*3+ph)*8;c.save();c.globalAlpha=Math.min(1,e*4)*(1-sm(pg(u,.7,1)));if(i%4)leafA(c,x,y,s,ph+e*3,LEAF[i%4]);else SN.petale(c,x,y,s*.9,ph+e*3,i,1);c.restore()}}
/* le sève quitte le corps : gouttes lentes qui suivent les racines, rentrent en terre et y dessinent un réseau */
const RES=[[610,506,430,520],[640,508,560,534],[720,510,700,538],[800,508,860,534],[840,504,948,516]];
function sevSol(c,v){const g=v-7.25;if(g<=0)return;const a=sm(pg(g,0,1.2))*(1-.72*sm(pg(g,3.2,5.6)));RES.forEach(([x0,y0,x1,y1],i)=>{const k=ez(cl((g-i*.14)/2,0,1)),P=[];for(let j=0;j<=16*k;j++){const u=j/16;P.push([lerp(x0,x1,u),lerp(y0,y1,u)+Math.sin(u*9+i*2)*4*(1-u*.4)])}if(P.length>2){c.globalAlpha=1;BN.tr(c,P,'rgba(150,190,86,'+.42*a+')',1.7);const h=P[P.length-1];if(k<1){c.fillStyle='rgba(214,236,142,'+.9*a+')';c.beginPath();c.ellipse(h[0],h[1],4,1.6,0,0,TAU);c.fill()}}})}
/* pousses qui lèvent autour de lui */
function pousses(c,v,t){const r=rnd(31);for(let i=0;i<15;i++){const x=606+r()*330,y=503+r()*26,g=v-8.6-r()*2,h=8+r()*11,q=r();if(g<=0)continue;const k=ez(cl(g/1.1,0,1)),w=Math.sin(t*1.4+i)*1.4;c.strokeStyle='#5f8a3c';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.4,y-h*k*.6,x+w,y-h*k);c.stroke();FC.feuille(c,x+w*.6,y-h*k*.6,4.6*k,-.5,i);FC.feuille(c,x+w*.6,y-h*k*.7,4.6*k,-2.6,i+1);if(q>.66)BN.poser(c,x+w,y-h*k-1,.42*cl((g-.7)/.6,0,1),i,i%3,0)}}
/* lucioles qui montent du corps, une à une */
function lucioles(c,v,t){const r=rnd(91);for(let i=0;i<14;i++){const x=600+r()*300,g=v-7.95-r()*3.1,sp=16+r()*18;if(g<=0)continue;const y=470-g*sp,bl=.45+.55*Math.max(0,Math.sin(t*2.1+i*1.9)),al=Math.min(1,g*2)*bl*(1-pg(g,3.6,5));if(al>.02)SN.firefly(c,x+Math.sin(t*.8+i)*16,y,al)}}
/* éclats de bois : poitrail, sabots qui retombent, flanc */
let ECL=null;const eclats=(c,v)=>{ECL=ECL||[[makeChunks(811,11,650,330,360,506,0),T.hit],[makeChunks(821,9,640,470,260,508,0),T.pose],[makeChunks(831,6,740,470,460,512,0),T.flanc]];for(const [L,t0] of ECL)if(v>=t0){c.save();const k=1-.0;c.globalAlpha=k;BN.chunks(c,L,v-t0);c.restore()}};
/* le Brame muet : la gueule s'ouvre, il ne sort qu'une haleine */
function haleine(c,v){const r=rnd(12);for(let i=0;i<10;i++){const g=v-T.brame-.32-i*.085;if(g<0||g>1.5)continue;const P=FC.pose(T.brame+.32+i*.085,0),q=wx(P.hp([-92,60])),u=g/1.5;volute(c,q[0]-60*ez(u)-10*r(),q[1]-34*u+(r()-.5)*16,6+20*ez(u),i+g,.5*Math.min(1,g*8)*(1-u),i)}}
const secousse=v=>bump(v,T.pose-.01,T.pose+.03,T.pose+.5)*6+bump(v,T.genou-.01,T.genou+.03,T.genou+.35)*4+bump(v,T.flanc-.01,T.flanc+.03,T.flanc+.8)*11+bump(v,T.tete-.01,T.tete+.03,T.tete+.4)*5;
/* la secousse ne doit jamais découvrir le bord du décor : on garde une marge */const borne=(p,L,z)=>{const m=(L-L/z)/2,g=Math.min(14,m*.9),h=L/2/z;return Math.max(h+g,Math.min(L-h-g,p))};
/* caméra : un seul trajet, sans coupe. Elle se serre pendant qu'il lutte, s'ouvre pour la chute, descend sur la lanterne morte, puis recule */
const cz=FC.piste([[2.05,1],[2.5,1.035],[4.45,1.16],[5.55,1.14],[6.5,1.06],[7.4,1.07],[9.5,1.9],[10,1.92],[12.8,1.08],[D,1.07]]),cx=FC.piste([[2.2,480],[4.45,548],[5.55,560],[6.5,507],[7.4,507],[9.5,560],[10,556],[12.8,500],[D,499]]),cy=FC.piste([[2.2,270],[4.45,290],[5.55,304],[6.5,286],[7.4,288],[9.5,432],[10,430],[12.8,290],[D,289]]);
/* le Veilleur : il se campe à chaque choc, protège sa flamme, puis marche jusqu'à la lanterne morte */
const PAS=T.marche,dxH=FC.piste([[PAS[0],0],[PAS[0]+.25,8],[PAS[1]-.25,104],[PAS[1],112]]);
function hero(v){if(v<1.8)return null;
  if(v>=PAS[0]&&v<PAS[1])return{pose:'walk',o:{vit:52},dx:dxH(v)};
  const dx=v>=PAS[1]?112:0;
  if(v>T.flanc-.12&&v<7.9)return{pose:'block',o:{k:sm(pg(v,T.flanc-.12,T.flanc+.02))*(1-sm(pg(v,7.35,7.85)))},dx};
  return{pose:'idle',o:{},dx}}
/* le villageois du dernier assaut : là où porteur() l'a laissé (délivré : couché ; sinon debout ou tombé), il se relève et file derrière le Veilleur */
let VF=null;const vilDepart=ti=>{const h=thAt(ti,'rel'),ok=h&&h.res==='ok',w=pg(ok?Math.min(h.rt,ti):ti,ti-PORT.walk,ti);return{x:lerp(PORT.x0,SHIELD[0]+34,w)+(ok?80:0),lie:ok?1:0,fall:h&&h.res==='bad'?.5:0}};
function villageoisF(c,v,T_){if(v<1||!VF)VF=vilDepart(dk3(T3.ultc).hold[0][1]);const up=1-sm(pg(v,2.9,3.7)),w=pg(v,3.75,5.9),x=lerp(VF.x,128,w),m=w>0&&w<1;VIL.villageois(c,x,GYW+(m?4:2),PORT.s,T_,{k:1,ph:x*.11,still:!m,lie:VF.lie*up,fall:VF.fall*up,a:1})}
function scene(c,u,T_,v){FC.choc.v=osc(v,T.hit,1,20,.12)+osc(v,T.pose,.5,20,.14)+osc(v,T.flanc,1.3,18,.1)+osc(v,T.tete,.5,20,.14);
  DEC.envol(v>=T.pose-.1?T_-v+T.pose-.1:-99);
  const gl=T.glas,gp=T.glasP,ag=Array.from({length:T.glasN},(_,n)=>v-gl-n*gp);DEC.ringBell(v>=gl?ag:[]);
  const k=v-T.hit,VV=RGT.vc,ca=u-v,imp=ca+CT.hit,vk=Math.min(1,RG.k(u,VV.fin[0],VV.fin[1],imp,VV.fin[2]))*RG.fade('ultc',T_)*VV.finK,z=cz(v);
  frame(c,T_,{mute:1,cu:v,big:1,net:1,shake:cShake(v,1)+secousse(v),bars:.38*sm(pg(v,2.3,3.2)),glas:v>gl&&v<gl+gp*T.glasN?(v-gl)%gp/gp:null,post:v>D?c=>{c.fillStyle='rgba(2,10,8,'+.32*sm(pg(v,D,D+.8))+')';c.fillRect(0,0,W,H)}:null,cam:z>1.001?[z,borne(cx(v),W,z),borne(cy(v),H,z)]:null,
    hero:null,under:c=>{RG.veil(c,vk);armDown(c,1);sevSol(c,v)},
    boss:c=>{villageoisF(c,v,T_);eclats(c,v);
      /* derrière lui, la poussière du flanc */nuage(c,770,500,v-T.flanc,230,96,20,41,{d:2.1});
      {const P=FC.pose(v,T_);FC.cerf(c,v,T_)}lanterne(c,v);morceau(c,v);pousses(c,v,T_);lucioles(c,v,T_);
      /* devant lui */nuage(c,650,506,v-T.pose,90,44,10,42,{d:1.1});nuage(c,660,508,v-T.genou,80,34,9,43,{d:1});nuage(c,730,520,v-T.flanc,250,58,20,44,{d:1.7});nuage(c,540,512,v-T.tete,90,40,10,45,{d:1.3});nuage(c,L0[0]-22,508,v-T.lant,24,14,5,46,{d:.6});haleine(c,v)},
    mid:c=>RG.dim(c,vk),
    over:(c,L)=>{const P=v>=.9?FC.pose(v,T_):null,p=P?wx(P.tb([-66,-220])):CHEST;
      [[T.hit,26,9,340],[T.b2,14,19,280],[T.b3,16,29,300]].forEach(([a,n,s,q])=>{if(v>=a&&v<a+.6)shards(c,p[0],p[1],v-a,n,['#a77f50','#dccba4','#42372b','#2c2621'],q,s)});
      [T.l1,T.l2,T.l3].forEach((a,i)=>shards(c,p[0]-6+i*8,p[1]+8,v-a,7,['#a77f50','#826f50','#42372b'],120,51+i));shards(c,L0[0]-24,504,v-T.lant,7,['#8f855f','#504532'],110,61);
      voute(c,v,T.hit,18,301);voute(c,v,T.flanc+.05,34,302);souffle(c,v)}})}
/* le bois du chef, resté au sol depuis la phase II : aspiré, puis jeté hors du champ */
function bois2(c,e){const P0=P2.ramure.sol[1],q=cl((e-.6)/1.4,0,1),x=q<.35?lerp(P0[0],690,sm(q/.35)):lerp(690,1330,(q-.35)/.65),y=P0[1]-Math.sin(Math.min(1,q*1.25)*Math.PI*.62)*330;CH.morceau(c,2,x,y,P0[2]+q*9,1)}
/* cuit pendant la préparation de la phase : poussière et éclats ne se fabriquent pas en pleine scène */
const prepare=()=>{bf();eclats(null,-1)};
return{scene,hero,bois2,prepare}})();
reg('ultc',1e9,(c,lt,T)=>{   /* sans fin : le cerf reste couché derrière la carte de fin */
  const R=dk3(T3.ultc),u=lt,H_=R.hold,raf=R.raf,taps=raf,ca=CA(),imp=ca+CT.hit;
  if(u>=imp){FIN_.scene(c,u,T,u-ca);return}
  const base=stagCombo(Math.min(u,imp),T,{pal:4,bloom:1,open:1,grow:1,trail:.6,vein:.4,antN:GS().wd&&GS().wd.ant&&!(S.cfx&&S.cfx.nrm)?ANT_REST:null,jabs:raf,low:lt=>ez(pg(lt,2.4,3.0))*(1-sm(pg(lt,5.0,5.3))),charge:[...R.hold[1],.35,1.4,CX-120]});
  if(u<2.3){const r=bump(u,.2,.6,2.2);base.head+=.15*r;base.jaw=r*.6}GES.cerR('ultc',base,Math.min(u,imp),ca);
  const V=RGT.vc,vk=Math.min(1,RG.k(u,V.fin[0],V.fin[1],imp,V.fin[2]))*RG.fade('ultc',T)*V.finK;   /* la harde entière couvre l'horizon, la nuit plus noire ; au contre elle se défait en feuilles, la lune revient pour la chute */
  frame(c,T,{mute:1,cu:u-ca,big:1,net:1,rage:u<ca?.55:0,flash:bump(u,imp-.01,imp,imp+.45)*.2,shake:cShake(u-ca,1),hero:heroCombo(u,taps,H_,ca),
    under:c=>{RG.veil(c,vk);armDown(c,1);if(u>ca)GC3.harde(c,u-ca,T,HARDE,ghost);else{hardeBack(c,u,T,1);HARDE.forEach((g,i)=>ghost(c,g.x1-260-i*40,g.y+6,g.s*.85,T*1.7+g.ph+.4,.6*RGe(RGp(u,.8+i*.15,1.8+i*.15))))}},boss:c=>stag(c,base),
    mid:c=>{RG.dim(c,vk);CER.dos(()=>{CER.souffle(c,u,{big:H_[0][1]},H_[0][0]);CER.tempete(c,u,H_[1])})},
    over:(c,L)=>{hitFx(c,u,taps,141);CER.souffle(c,u,{big:H_[0][1]},H_[0][0]);releaseFx(c,u,H_.slice(1),1);CER.tempete(c,u,H_[1]);leafBurst(c,VX+DOME*.8,GYW-70,u-H_[1][1],60,333,false)}})});

/* ---------- le chef aux ramures (P2) : à genoux, bâton planté, au fond à droite, toute la P3 ---------- */
const CHX=700,CHY=474;            /* il est tombé à x 700 (fin de la P2) */
const STAFF_L=390;
/* le chef de la phase II (34-p2-boss.js, poses de 38-p2-render.js) */
const CHEF={IDLE:D2.IDLE,PO:D2.PO,lp:D2.lp,loc:D2.loc,toG:CH.toG,staffAt:(c,x,y,b,tp,t)=>{c.save();c.translate(x,y);CH.staffDown(c,b,tp,t);c.restore()},
  draw:(c,x,y,o)=>{c.save();c.translate(x,y);const r=CH.draw(c,o);c.restore();return r}};
const kneelP=CHEF.PO.kneel;
const KH=CHEF.toG(kneelP,kneelP.hN),GB=[KH[0]-20,-2];       /* le bâton lâché à la fin de la P2 : pied près de sa main, tête vers la gauche */
const dir=a=>[Math.cos(a),Math.sin(a)];
/* pose finale : à genoux contre son bâton planté, éteint */
function drawChef(c,x,y,T,P,st,o){return CHEF.draw(c,x,y,Object.assign({t:T,staff:st,whip:{tip:[-160,0],mid:[-90,0],amp:4,ph:0}},P,o||{}))}
/* le cercle : le sol se fend autour du pied de la tour, la sève y brille par-dessous (n : part ouverte 0 à 1, fl : éclat). La fente commune, sa lueur, des grains qui en montent */
const SIG=['#10200c','#2f5220','#5f9038','#9ccf66','#d2f2a6','#fbffe8'];
function sigil(c,n,fl,T){if(n<=.02)return;const cx=STX,cy=STY+2,rx=210,ry=28,N=48,m=Math.max(2,Math.round(N*Math.min(1,n))),B=[],A=c.globalAlpha;for(let i=0;i<=m;i++){const u=i/N,a=Math.PI*.5+u*TAU,w=u>0&&u<1?6*LB.matiere.H(i,31)-3:0;B.push([cx+Math.cos(a)*(rx+w),cy+Math.sin(a)*(ry+w*.5)])}
  const ouv=(P,l,sd)=>{const Q=LB.fx.casse(P,9,2.2,sd),f=z=>(i,u)=>l*z*(LB.matiere.H(i>>1,sd+9)<.3?.3:.45+.85*LB.matiere.H(i,sd))*Math.min(1,(1-u)*9+(n>=1?1:.1));LB.fx.fente(c,Q,f(1),['#0a1307','#1c2f10','rgba(150,186,100,.35)'],sd,1);c.globalAlpha=A*(.35+.4*fl)*(.85+.15*Math.sin(T*7+sd));LB.fx.fente(c,Q,f(.24),['#c9ec92','#78ad48','#e6f8c4'],sd,1);c.globalAlpha=A};
  c.save();LB.matiere.coule(c,B,u=>7+5*fl,.1+.16*fl,T,SIG);ouv(B,1.8+1.1*fl,31);
  for(let i=3;i<m;i+=7){const p=B[i],k=16+16*LB.matiere.H(i,33),s=p[0]<cx?-1:1,d=p[1]<cy?-1:1;ouv([p,[p[0]+s*k*.6,p[1]+d*3+1],[p[0]+s*k,p[1]+d*(4+5*LB.matiere.H(i,34))]],1.1+.7*fl,40+i)}
  const G=[];for(let i=0;i<16;i++){const q=(T*.55+LB.matiere.H(i,35))%1,p=B[Math.floor(LB.matiere.H(i,36)*m)];G.push([p[0]+6*Math.sin(T*2+i),p[1]-46*q,(1+1.6*LB.matiere.H(i,37))*(1-q),i+T*3])}LB.matiere.grains(c,SIG,G,.86,A*(.3+.6*fl));c.restore()}

/* ---------- l'image ---------- */
/* les tenues d'une scène, vues par le dessin du vortex : ch = départ du vortex, res = ok (relâché à temps), tot (trop tôt), tard (le dôme cède), none (pas tenu) */
/* ---------- le réveil (phase III). Vit dans D3 (48-p3-fx). Le chef brisé rouvre les yeux, rampe jusqu'à son bâton, se relève en deux fois, recule, fait sonner la cloche fêlée et plante :
   la ramure perce la terre, deux mains de racines sortent et la souche se hisse dehors en trois efforts pendant qu'il s'éloigne. lt : temps depuis le début. ---------- */
const ENT3=(()=>{
const R_=T3.reveil;
const w=(u,a,b)=>cl((u-a)/(b-a),0,1),mix=(a,b,k)=>a+(b-a)*k,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b),EA=[sm,x=>Math.pow(cl(x,0,1),2.2),x=>1-Math.pow(1-cl(x,0,1),2.6)];
const suit=(T,u,E)=>{let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=EA[b[b.length-1]===a.length?0:0](w(u,a[0],b[0]));return a.slice(1).map((v,i)=>mix(v,b[i+1],(E||(x=>x))(q)))};
/* ---- le chef ---- */
const K0=Object.assign({},kneelP,{brk:2}),k_=o=>Object.assign({},K0,D2.mk(Object.assign({hip:K0.hip,lean:K0.lean},o))),d_=o=>D2.mk(Object.assign({},CHEF.IDLE,{brk:2,pl:0},o));
const EVEIL=k_({hip:[14,-86],lean:.34,eNG:[-62,-92],hNG:[-88,-8],eFG:[44,-78],hFG:[34,-10],hd:.12,jaw:.3}),
 RAMPE=k_({hip:[8,-74],lean:.72,eNG:[-96,-66],hNG:[GB[0]-40,-6],eFG:[14,-62],hFG:[-8,-8],hd:.1,jaw:.45}),
 HALE=k_({hip:[24,-84],lean:.24,eNG:[-60,-120],hNG:[-90,-60],eFG:[52,-84],hFG:[20,-60],hd:.2,jaw:.6}),
 BUTE=k_({hip:[8,-76],lean:.62,eNG:[-90,-120],hNG:[-120,-100],eFG:[10,-90],hFG:[-60,-120],hd:.62,jaw:.35}),
 GENOU=k_({hip:[8,-92],lean:.52,kN:[-72,-70],fN:[-52,0],kF:[44,-12],fF:[98,-2],eNG:[-90,-140],hNG:[-120,-120],eFG:[20,-120],hFG:[-60,-150],hd:.42,jaw:.55}),
 PLOIE=k_({hip:[14,-82],lean:.64,kN:[-72,-66],fN:[-52,0],kF:[44,-12],fF:[98,-2],eNG:[-90,-130],hNG:[-120,-110],eFG:[20,-110],hFG:[-60,-140],hd:.6,jaw:.2}),
 LEVE=d_({hip:[-6,-134],lean:.4,kN:[-54,-72],fN:[-52,0],kF:[34,-74],fF:[44,0],eNG:[-100,-180],hNG:[-108,-140],eFG:[40,-160],hFG:[-50,-180],hd:.1,jaw:.95}),
 DEBOUT=d_({hip:[0,-144],lean:.26,kN:[-46,-76],fN:[-52,0],kF:[32,-78],fF:[44,0],eNG:[-98,-190],hNG:[-104,-146],eFG:[86,-184],hFG:[74,-118],hd:.22,jaw:.4}),
 BOITE=d_({hip:[4,-134],lean:.4,kN:[-46,-74],fN:[-52,0],kF:[32,-76],fF:[44,0],eNG:[-104,-186],hNG:[-106,-142],eFG:[70,-160],hFG:[44,-100],hd:.3,jaw:.35}),
 TOISE=d_({hip:[2,-150],lean:.12,eNG:[-92,-202],hNG:[-100,-150],eFG:[92,-196],hFG:[96,-128],hd:-.06,jaw:.25}),
 PLIE=d_({hip:[2,-126],lean:.36,kN:[-54,-68],kF:[40,-68],eNG:[-104,-170],hNG:[-96,-128],eFG:[70,-160],hFG:[60,-96],hd:.36,jaw:.3,sa:-1.72}),
 BRANDIT=d_({hip:[4,-143],lean:.04,eNG:[-100,-222],hNG:[-108,-262],eFG:[100,-206],hFG:[138,-220],hd:-.16,jaw:.8,sa:-1.86,cape:.12}),
 SECOUE=d_({hip:[0,-162],lean:-.2,eNG:[-96,-262],hNG:[-100,-318],eFG:[108,-250],hFG:[158,-302],hd:-.5,jaw:1,sa:-1.8,cape:.2}),
 ARME=d_({hip:[8,-164],lean:-.18,eNG:[-92,-270],hNG:[-76,-326],eFG:[82,-280],hFG:[26,-330],sa:-1.62,hd:-.36,jaw:.8,cape:.12}),
 PLANTE=d_({hip:[-10,-106],lean:.58,kN:[-58,-62],kF:[40,-60],eNG:[-128,-184],hNG:[-106,-128],eFG:[24,-146],hFG:[-56,-168],sa:-1.72,hd:.18,jaw:1,cape:.04}),
 PESE=d_({hip:[-6,-112],lean:.52,kN:[-56,-64],kF:[40,-62],eNG:[-124,-186],hNG:[-106,-132],eFG:[28,-150],hFG:[-54,-172],sa:-1.72,hd:-.05,jaw:.7,cape:.02}),
 CHOC=d_({hip:[20,-138],lean:-.06,kN:[-40,-78],kF:[50,-72],eNG:[-78,-206],hNG:[-90,-156],eFG:[112,-216],hFG:[150,-190],sa:-1.72,hd:-.3,jaw:.8,cape:.15});
const CLE=[[0,K0,0],[R_.yeux+.1,K0,0],[1.3,EVEIL,2],[1.46,EVEIL,0],[R_.main,RAMPE,0],[R_.tire-.05,RAMPE,0],[2.55,HALE,0],[R_.bute,BUTE,1],[3.12,BUTE,0],[R_.genou,GENOU,2],[3.66,GENOU,0],[3.92,PLOIE,0],[4.02,PLOIE,0],[R_.debout-.06,LEVE,2],[4.5,DEBOUT,0],[4.62,BOITE,0],[5.36,BOITE,0],[5.66,TOISE,0],[5.92,TOISE,0],[6.16,PLIE,0],[6.38,BRANDIT,2],...R_.r.flatMap(r=>[[r-.1,BRANDIT,0],[r+.03,SECOUE,2],[r+.16,SECOUE,0]]),[7.9,ARME,0],[8.01,ARME,0],[R_.plante,PLANTE,1],[8.5,PESE,0],[R_.perce,PESE,0],[R_.perce+.26,CHOC,2],[9.06,CHOC,0],[9.34,BOITE,0],[1e9,BOITE,0]];
/* pieds et bâton : posés, ils ne glissent pas. [instant où il touche, écart] */
const PF=[[4.86,96],[9.62,92],[10.4,92],[11.18,92],[11.96,92]],PN=[[5.3,96],[10.02,92],[10.8,92],[11.58,92],[12.36,92]],PB=[[5.08,96],[9.84,92],[10.62,92],[11.4,92],[12.18,92]],SW=.4;
const pas=(L,u)=>{let x=0,h=0;for(const [t,d]of L){const q=sm(w(u,t-SW,t));x+=d*q;h+=Math.sin(q*Math.PI)}return[x,h]};
const BAT=[[0,-3.1,40],[R_.tire,-3.1,40],[2.62,-2.5,64],[R_.bute,-2.02,92],[R_.genou,-1.94,112],[3.92,-2,104],[R_.debout,-1.74,146],[8.1,-1.74,146],[R_.plante+.01,-1.72,130],[8.7,-1.72,138],[9.3,-1.74,146],[1e9,-1.74,146]];
function chef(u,T){let n=1;while(CLE[n][0]<u)n++;const a=CLE[n-1],b=CLE[n],P=CHEF.lp(a[1],b[1],EA[b[2]](w(u,a[0],b[0])));P.brk=2;P.lourde=1;
  const F=pas(PF,u),N=pas(PN,u),B=pas(PB,u),x=CHX+(F[0]+N[0])/2;
  const m=Math.max(sm(w(u,4.42,4.6))*(1-sm(w(u,5.3,5.6))),sm(w(u,9.1,9.4))),deb=w(u,R_.debout-.1,R_.debout);
  if(deb>0){const dN=N[0]-(x-CHX),dF=F[0]-(x-CHX);P.fN=[P.fN[0]+dN,P.fN[1]-10*N[1]];P.fF=[P.fF[0]+dF,P.fF[1]-18*F[1]];   /* la jambe de devant traîne : elle se lève moins */
    if(m>0){P.kN=[mix(P.kN[0],(P.fN[0]+P.hip[0])/2-20,m),mix(P.kN[1],-74-7*N[1],m)];P.kF=[mix(P.kF[0],(P.fF[0]+P.hip[0])/2-10,m),mix(P.kF[1],-76-10*F[1],m)];
      const ch=PF.concat(PN).reduce((z,p)=>Math.max(z,bmp(u-p[0],.05,.3)*(p[0]>9||u<6?1:0)),0);P.hip=[P.hip[0]+6*F[1]-4*N[1],P.hip[1]+9*ch*m-4*F[1]];P.lean+=(.07*N[1]+.05*ch)*m;P.hd+=(.08*ch-.05*N[1])*m}}
  /* tremblements d'effort */
  const tr=1.1*bmp(u-3.05,.2,.5)+1.3*sm(w(u,4.02,4.1))*(1-w(u,4.36,4.5))+.7*sm(w(u,6.4,6.5))*(1-w(u,7.9,8))+1.2*sm(w(u,8.18,8.25))*(1-w(u,8.55,8.65));if(tr>0){P.hip=[P.hip[0]+Math.sin(u*71)*1.4*tr,P.hip[1]+Math.sin(u*53)*tr];P.hd+=Math.sin(u*47)*.022*tr}
  P.eyes=u<R_.yeux?.12:Math.min(1.1,.12+.75*bmp(u-R_.yeux,.05,.16)+.8*sm(w(u,1.02,1.2))+.25*sm(w(u,6.2,6.5)));P.rg=.25*sm(w(u,1.1,1.3))+.75*sm(w(u,6.2,6.6))*(1-.6*sm(w(u,9,9.6)));P.jaw=P.jaw==null?.3:P.jaw;
  /* le bâton : au sol, puis tenu par son pied posé, puis en l'air, puis planté */
  let st=null;if(u>=R_.tire-.08){const [an,s]=suit(BAT,u),f=[CHX+GB[0]+B[0]-x,GB[1]-14*B[1]],d=dir(an),h=[f[0]+d[0]*s,f[1]+d[1]*s],q=sm(w(u,6.1,6.32))*(1-Math.pow(w(u,8.02,R_.plante),2)),k=sm(w(u,R_.tire-.08,R_.tire+.05)),hp=CHEF.toG(P,P.hN),sh=CHEF.toG(P,[-30,-104]),mi=L2(sh,h,.5),dx=h[0]-sh[0],dy=h[1]-sh[1],l=Math.hypot(dx,dy)||1,ep=CHEF.toG(P,P.eN),kp=k*(1-q);
      P.hN=CHEF.loc(L2(hp,h,kp),P);P.eN=CHEF.loc(L2(ep,[mi[0]+dy/l*16,mi[1]-dx/l*16],kp),P);
      const w2=(1-q)*Math.max(sm(w(u,2.6,2.95))*(1-sm(w(u,4.4,4.7))),w(u,8.05,R_.plante)*(1-sm(w(u,R_.perce,R_.perce+.12))));if(w2>0){const g=[f[0]+d[0]*(s+48),f[1]+d[1]*(s+48)],hF=CHEF.toG(P,P.hF),s2=CHEF.toG(P,[36,-104]),eF=CHEF.toG(P,P.eF),m2=L2(s2,g,.5);P.hF=CHEF.loc(L2(hF,g,w2),P);P.eF=CHEF.loc(L2(eF,[m2[0]+6,m2[1]+26],w2),P)}
      const dn=mix(s,205,q);P.gF=w2>.55?1:0;st={bas:40,a:mix(an,P.sa,q),dn,up:STAFF_L-dn,swing:R_.r.reduce((z,r)=>z+bmp(u-r,.04,.4)*.5,0)}}
  return{P,st,x}}
/* ---- la souche ---- */
const MONTE=[[0,430],[R_.perce,430],[R_.perce+.12,392],[8.86,388],[8.98,336],[9.1,332],[9.24,268],[R_.efforts[0][0],266],[R_.efforts[0][1],178],[R_.efforts[1][0],176],[R_.efforts[1][1],88],[R_.efforts[2][0],86],[R_.efforts[2][1],0],[1e9,0]];
const PENCHE=[[0,0],[9.3,0],[9.5,.03],[9.8,-.03],[10.2,.02],[10.36,.035],[10.6,-.07],[10.95,-.03],[11.2,.075],[11.55,.03],[11.8,-.06],[12.02,-.02],[12.2,.02],[12.45,.0],[12.68,-.05],[R_.cri+.1,.05],[13.6,.045],[13.76,.06],[R_.abat,-.055],[14.2,-.04],[14.9,0],[1e9,0]];
const TASSE=[[0,1],[10.3,1],[10.4,.965],[10.6,1.03],[10.9,1],[11,.965],[11.2,1.03],[11.5,1],[11.6,.96],[11.85,1.03],[12.06,.95],[12.3,1],[12.68,.95],[R_.cri+.1,1.06],[13.7,1.045],[R_.abat,.94],[14.25,1.012],[14.7,1],[1e9,1]];
/* mains, dans le monde (origine : pied de la souche) */
const MG=[[0,-214,70],[9.22,-196,70],[9.3,-196,30],[9.41,-200,-92],[9.7,-210,-104],[9.84,-264,-4],[12.55,-264,-4],[R_.cri+.08,-238,-330],[13.05,-240,-338],[13.7,-226,-346],[R_.abat,-264,-4],[1e9,-264,-4]],
 MD=[[0,216,70],[9.64,198,70],[9.72,198,30],[9.83,202,-84],[10.1,212,-96],[10.24,268,-4],[12.5,268,-4],[R_.cri+.04,262,-318],[13.05,264,-326],[13.68,246,-338],[R_.abat+.02,268,-4],[1e9,268,-4]];
function souche(u,T){const L=SP.p3a.life,vie=sm(w(u,14.1,15.1)),b=Math.sin(T*L.br[0]),bk=1+DY3.souffle(),rise=suit(MONTE,u)[0],lean=suit(PENCHE,u)[0]+Math.sin(T*L.sway[0])*L.sway[1]*vie,t0=suit(TASSE,u)[0],sy=t0*(1+b*L.br[1]*bk*vie),sx=(2-t0)*(1+b*L.br[2]*bk*vie);
  const c2=Math.cos(lean),s2=Math.sin(lean),loc=(x,y)=>{y-=rise;return[(x*c2+y*s2)/sx,(-x*s2+y*c2)/sy]};
  const cri=sm(w(u,R_.cri,R_.cri+.1))*(1-sm(w(u,13.62,R_.abat))),ef=R_.efforts.reduce((z,[a,e])=>z+sm(w(u,a-.05,a+.04))*(1-sm(w(u,e,e+.1))),0);
  const S=stumpPose({t:T,rise,lean,eyes:Math.min(1,.7*bmp(u-R_.eveil,.05,.14)+sm(w(u,R_.eveil+.24,R_.eveil+.4))),shake:2*ef+2.6*cri+1.2*sm(w(u,R_.perce,8.7))*(1-w(u,9.2,9.4)),vein:Math.max(cri,.5*ef),trail:cri,jaw:.35*ef});S.bs=[sx,sy];{const v=w(u,R_.perce-.1,R_.perce+.16);S.ouv=v<1?Math.sin(v*Math.PI*.62)/Math.sin(Math.PI*.62)*(v<.05?v*20:1):1}
  const A=armsRest(T);if(u<R_.mains[0][0]-.08)delete A.L;if(u<R_.mains[1][0]-.08)delete A.R;for(const [k,M,sd]of[['L',MG,-1],['R',MD,1]]){if(!A[k])continue;const [x,y]=suit(M,u),a=A[k],hx_=k==='L'?-1:1,lv=cl((-y-20)/120,0,1),g=loc(x,0);a.fi=loc(x,y);a.gl=g[1];a.el=rise>0||lv>0?loc(mix(hx_*310,hx_*300,lv),mix(-110,-200,lv)):a.el;a.dig=y>8||rise>0?1:0;a.dir=[mix(a.dir[0],hx_*.25,lv),mix(1,-1,lv)];a.open=mix(a.open,.82+.18*Math.sin(u*19+sd),Math.max(lv,ef*.6))}
  return{S,A,cri,ef}}
/* ---- le sol, la poussière, les feuilles ---- */
const TER=['#3a2f22','#231c14','#6b5638'],PO3=(x,v,s,sd)=>D2.ENT2.poudre(x,CHY+6,v,s,sd);
function dessous(c,u,T){const rn=R_.r.reduce((z,r)=>z+ez(w(u,r,r+.35))/3,0),v=u-R_.plante;sigil(c,rn*(1-sm(w(u,13.9,14.6))),bump(u,R_.plante,R_.plante+.08,9.6),T);
  if(u<R_.tire-.08)CHEF.staffAt(c,CHX,CHY,GB,[GB[0]-STAFF_L,-6],T);
  PO3(CHX-20,(u-R_.bute)*1.1,.5,3);eclats(c,CHX+GB[0],CHY,u-R_.bute,8,TER,150,5,CHY+4);
  for(const [t,,]of PF.concat(PN)){const i=PF.findIndex(p=>p[0]===t),x=CHX+(i>=0?44+92*(i+1):-52+92*(PN.findIndex(p=>p[0]===t)+1));if(x<980)PO3(x,(u-t)*1.2,.35,t*9|0)}
  if(v>0&&v<1.6){const f=CHX+GB[0]+96;if(v<.5)LB.fx.onde(c,f,CHY,20+v*480,(20+v*480)*.12,v*2,9,OND_V,1);PO3(f,v,1.1,21);for(let j=0;j<2;j++)eclats(c,f+j*30-15,CHY,v,12,TER,240,11+j,CHY+4,640)}}
function devant(c,u){const CH_=[[R_.perce,.8],[8.86,.6],[9.1,.7]];CH_.forEach(([t,s],i)=>{for(const x of[STX-70,STX+80])eclats(c,x,CHY,u-t,9,TER,230*s,40+i,CHY+8,620);PO3(STX,(u-t)*1.1,s,50+i)});
  R_.mains.forEach(([a,b],i)=>{const sd=i?1:-1;eclats(c,STX+sd*216,CHY+4,u-a-.02,16,TER,300,61+i,CHY+12,640);PO3(STX+sd*216,(u-a)*1.1,.7,63+i);PO3(STX+sd*264,(u-b)*1,.9,65+i);eclats(c,STX+sd*264,CHY+4,u-b,10,TER,190,67+i,CHY+12,640)});
  R_.efforts.forEach(([a,b],i)=>{for(const x of[-190,-60,90,200])eclats(c,STX+x,CHY+4,u-a-.06-Math.abs(x)*.0004,8,TER,230,70+i*5+x,CHY+14,620);PO3(STX-120,(u-a-.05),1,81+i);PO3(STX+130,(u-a-.05),1,85+i)});
  {const v=u-R_.efforts[2][1];PO3(STX-60,v,1.5,91);PO3(STX+90,v,1.4,92)}
  {const v=u-R_.abat;for(const x of[-264,268]){PO3(STX+x,v,1.3,95+x);eclats(c,STX+x,CHY+6,v,16,TER,290,96+x,CHY+14,640)}for(let k=0;k<6;k++){const xx=395-k*40,z=v-.03-k*.05;if(z>0&&z<.6)SN.motte(c,xx,CHY-4,Math.sin(z/.6*Math.PI)*(1-k*.1),44,k+3)}}
  RAM.leafRain(c,680,90,u-R_.plante,20,3);RAM.leafRain(c,700,100,u-R_.efforts[1][0],18,5);RAM.leafRain(c,620,70,u-R_.cri,26,7);RAM.leafRain(c,520,90,u-R_.abat,26,9)}
const HIT=[[R_.bute,2],[R_.plante,7],[R_.perce,3],[8.86,2],[9.1,3],[R_.mains[0][1],5],[R_.mains[1][1],5],[R_.efforts[0][0]+.1,3],[R_.efforts[1][0]+.1,3.5],[R_.efforts[2][0]+.1,3.5],[R_.efforts[2][1],6],[R_.abat,8],...PF.map(p=>[p[0],1.2])];
const secousse=u=>HIT.reduce((z,[t,f])=>z+f*bmp(u-t,.02,.36),0)+.8*sm(w(u,8.25,8.6))*(1-sm(w(u,12,12.2)))+2.4*sm(w(u,R_.cri,R_.cri+.08))*(1-sm(w(u,13.4,13.7)));
const CAM=[[0,1,480,270],[.35,1,480,270],[1.5,1.34,590,338],[2.1,1.34,560,338],[2.7,1.26,560,320],[R_.genou,1.26,570,318],[4.5,1.13,530,290],[5.6,1.1,524,284],[6.2,1.1,524,290],[6.42,1.02,480,262],[6.72,1.04,490,258],[7.17,1.06,494,254],[7.62,1.08,496,250],[8.02,1.05,500,256],[R_.plante+.1,1.24,570,322],[8.6,1.22,570,320],[9.2,1.2,560,315],[9.55,1.05,498,280],[10.4,1.07,506,284],[10.8,1.09,515,290],[11.4,1.06,505,284],[12.05,1.02,490,275],[12.62,1.16,560,290],[R_.cri+.12,1,480,270],[1e9,1,480,270]];
const cam=u=>{let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0])),z=mix(a[1],b[1],q);return[z,Math.max(480/z,Math.min(W-480/z,mix(a[2],b[2],q))),Math.max(270/z,Math.min(H-270/z,mix(a[3],b[3],q)))]};
/* Veilleur : il voit les yeux se rallumer, lève la lanterne ; le bâton passe devant lui, il recule ; la main s'abat, il recule encore, puis reprend sa place */
const RC=[[2.1,-34],[9.82,-30],[13.1,64]];
function hero(u){let dx=0;for(const [t,d]of RC){const l=d>0?.75:.42,q=w(u,t,t+l);if(q>0&&q<1)return{pose:'walk',o:{vit:d/l*6*q*(1-q)*(d>0?.6:1)},dx:dx+d*sm(q)};if(q>=1)dx+=d}
  const c=.5*bmp(u-R_.plante-.12,.08,.5)+.55*bmp(u-R_.cri-.1,.1,.24)+.6*bmp(u-R_.abat-.12,.08,.6);if(c>.02)return{pose:'hurt',o:{k:c},dx};
  const l=Math.max(.8*sm(w(u,.95,1.5))*(1-sm(w(u,1.9,2.1))),.75*sm(w(u,2.6,3.1))*(1-sm(w(u,7.9,8.1))),.8*sm(w(u,10.2,10.7))*(1-sm(w(u,12.5,12.8))));return l>.01?{pose:'raise',o:{k:l,glow:1},dx}:{pose:'idle',o:{},dx}}
function scene(c,u,T){const C=chef(u,T),Z=u>R_.perce-.1?souche(u,T):null,bk=.42*sm(w(u,0,.5))*(1-sm(w(u,12.7,13.4)));
  frame(c,T,{noChef:1,cam:cam(u),bars:bk,shake:secousse(u),rage:Z?Z.cri:0,under:c=>{dessous(c,u,T);if(C.x<1140)drawChef(c,C.x,CHY,T,C.P,C.st);DEC.ringBell(R_.r.map(r=>u-r))},boss:c=>{if(Z&&Z.S.ouv>.02){drawStump(c,Z.S);drawArms(c,Z.S,Z.A,Z.cri*.6+Z.ef*.4)}devant(c,u)}})}
reg('reveil',R_.d,scene);
return{on:()=>S.mode==='intro'&&S.ph===3,hero,PF,PN}})();
function vHolds(g,sp){const out=[];for(const th of g.th||[]){if(th.g!=='rel'||th.ser!==sp.ser||th.sp!==sp.nm||Math.abs(th.st-sp.st)>1e-6)continue;
  const vv=th.vx!=null?th.vx:th.vy,ch=vv!=null?vv-sp.st:null;let res=null,rt=null;
  if(th.tot!=null){res='tot';rt=totC3(th)-sp.st}else if(th.res==='ok'){res='ok';rt=th.okT-sp.st}
  else if(ch!=null&&CRV<99&&CRV>=ch-.01){res='tard';rt=CRV}else if(th.res){res='none';rt=(th.mT!=null?th.mT:th.okT!=null?th.okT:th.ti)-sp.st}
  out.push({b:th.ti-sp.st,hs:th.hs!=null&&th.vtx===1&&!th.pa?th.hs-sp.st:null,ch,res,rt})}return out}
function thList(g,sp){const out=[];for(const th of g.th||[]){if(th.ser!==sp.ser||th.sp!==sp.nm||Math.abs(th.st-sp.st)>1e-6)continue;
  out.push({b:th.ti-sp.st,g:th.g,res:th.res,rt:(th.okT!=null?th.okT:th.mT!=null?th.mT:th.ti)-sp.st})}return out}
const DOS3=[238,238];   /* où la flamme du Veilleur quitte sa lanterne au dernier coup */
function layers(t){const g=GS(),out=[],ct=ctrLayer(t);if(ct)out.push(ct);   /* le contre d'un sort simple, sous la scène suivante si elle commence (son boss l'emporte) */
  for(const sp of g.sps||[]){const Z=SC[sp.nm],ca=g.cfx&&g.cfx.ser===sp.ser?g.cfx.t0-sp.st:999,l0=t-sp.st,lt=sp.nm==='rage2c'&&l0>ca?ca+CF3.tempsCerf(l0-ca):l0;if(!Z||lt<-.05||lt>Z.d)continue;
    CAV=ca;CRV=S.crush&&S.crush.ser===sp.ser?S.crush.t0-sp.st:999;VXS=vHolds(g,sp);THS=thList(g,sp);RAGESC=Z.rage;LY=null;GES.nm=sp.nm;GES.ca=CAV;Z.fn(null,lt,t);GES.nm=null;GES.ca=999;if(LY){LY.F.vxs=VXS;LY.F.st=sp.st;LY.F.nm=sp.nm;out.push(LY)}}
  if(!out.some(l=>l.F.boss)){RAGESC=false;LY=null;CAV=999;
    if((g.part||1)===2)frame(null,t,{shell:1,debris:99,under:c=>armDown(c,1),boss:c=>stag(c,Object.assign({t,neck:Math.sin(t*.8)*.02,head:Math.sin(t*.6+1)*.03},{pal:2},GES.rugit({neck:Math.sin(t*.8)*.02,head:Math.sin(t*.6+1)*.03},t)))});
    else sceneStump(null,0,t,{});
    out.unshift(LY)}
  return out}
let LAST=[],LT=-1;
const Fs=t=>{if(t!==LT){LAST=layers(t);LT=t}return LAST.map(l=>l.F)};
/* ===================== contres des sorts simples (planche c3-contres v3 validée, 13 déc. 2026) =====================
   Chaque contre reprend la matière du sort que le Veilleur
   vient de repousser, la teinte d'ambre à la lanterne et la rend au boss, qui plie sous le coup porté (LB.impact, shared/js/27-impact.js).
   u : temps de la planche (SP.p3a.ctr / SP.p3b.ctr), u = t - départ du contre + off ; la lanterne se lève à u = off. */
const CTA=SP.p3a.ctr,CTB=SP.p3b.ctr,CA3=CTA.off;
const bz2=(a,m,b,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]];
/* départ : un trait d'ambre file de la lanterne à la matière du sort */
function spark3(c,L,p,u){if(u<0||u>.32)return;const q=ez(u/.2),f=1-cl((u-.18)/.14),e=L2(L,p,q),s=L2(L,p,Math.max(0,q-.35));amber(c,[s,e],2.6,f)}
/* sonné : il plie sous le coup, puis se reprend */
const stun3=(u,h)=>bump(u,h,h+.06,h+1.5);
function flame3(c,x,y,h,an,al){if(h<3||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate((an==null?-Math.PI/2:an)+Math.PI/2);LB.matiere.foyer(c,0,h*.12,h*.36,h*1.1,LB.matiere.now,5,0,'seve');c.restore()}
/* feuille reprise par la lanterne : la feuille, puis un liseré d'ambre */
/* petite étoile d'ambre à quatre branches, aplats */
function pop3(c,x,y,d,r){if(d<0||d>.35)return;const k=1-d/.35;star(c,x,y,r*(.4+.6*k),4,.3,'rgba(255,214,120,'+k+')',.2);star(c,x,y,r*.45*k,4,.3+Math.PI/4,'rgba(255,251,234,'+k+')',.3)}
const BARKC=['#1e2116','#3a3a26','#2c2c1d',B3.AMB[2]];
const stumpS=(u,h)=>{const s=stun3(u,h);return{lean:-.13*s,lift:-10*s,eyes:1-.9*s,shake:s*6}};
const FACE=[TRUNK[0],TRUNK[1]-8];
const stagIdle=(T,o)=>Object.assign({t:T,neck:Math.sin(T*.8)*.02,head:Math.sin(T*.6+1)*.03},o);
function sceneS(u,T,h,F,nm){sceneStump(null,u,T,{nm,S:stumpS(u,h),A:armsRest(T),F})}
function sceneC(T,pose,F,nm,u){frame(null,T,Object.assign({shell:1,debris:99,under:c=>armDown(c,1),boss:c=>stag(c,stagIdle(T,Object.assign({pal:2},nm?GES.cerf(nm,u):pose)))},F))}
const CTR={};
/* ---------- souche 1 · Semis : « La ronce rendue » (les morceaux de ronce se ressoudent, filent au sol, s'enroulent sur le tronc et serrent) ---------- */
const SEMIS_BITS=[[150,-.2],[205,.3],[262,-.1],[318,.25]];
function helix(s){const an=s*TAU*2.6,r=lerp(118,80,s);return[STX+6+Math.cos(an)*r,GYW+2-s*200+Math.sin(an)*16,Math.sin(an)]}
CTR.ronce={Q:CTA.ronce,hits:()=>[[CTA.ronce.hit,[STX+6,GYW-100],1]],fn:(u,T)=>{const SE=CTA.ronce,ig=pg(u,CA3+.12,CA3+.32),gat=ez(pg(u,.42,SE.run[0])),run=ez(pg(u,...SE.run)),cl_=pg(u,...SE.climb),sq=bump(u,SE.hit-.06,SE.hit,SE.hit+.25),ash=pg(u,...SE.ash);
  const head=[lerp(340,STX-112,run),GYW+3];
  sceneS(u,T,SE.hit,{over:(c,L)=>{spark3(c,L,[262,GYW+2],u-CA3);
    if(u<SE.run[0]){SEMIS_BITS.forEach(([x,a])=>{const p=[lerp(x,340,gat),GYW+3],P=[[p[0]-22,p[1]+Math.sin(a)*6],[p[0],p[1]-4],[p[0]+22,p[1]-Math.sin(a)*6]];SN.ronce(c,BN.sp(P,4),5,T,{seed:x|0,nu:1});amber(c,P,1.6,ig);return;})}
    else{/* la ronce rampe en boucles, sombre ; seules ses épines prennent l'ambre */const path=[[340,GYW+3]],nG=22;for(let i=1;i<=nG;i++){const x=lerp(340,head[0],i/nG);path.push([x,GYW+3-Math.abs(Math.sin(i/nG*Math.PI*3.5+.3))*26*(1-pg(u,SE.climb[0],SE.climb[1])*.6)])}
      const hx=[];if(cl_>0){const n=Math.round(60*cl_);for(let i=0;i<=n;i++)hx.push(helix(i/60*Math.min(1,cl_)))}
      const k=1-ash,tight=1-.1*sq,ta=1-pg(u,SE.hit+.2,SE.ash[1]);
      const drawSeg=(Q,back)=>{if(Q.length<2)return;c.save();c.globalAlpha=k;SN.ronce(c,Q,back?3.4:5.6,T,{seed:7,p:back?BN.EO:SN.RON,nu:1,warm:back?0:.9*ta});if(!back&&ta>0){c.globalAlpha=k*ta;BN.tr(c,Q.map(q=>[q[0],q[1]-1.5]),'rgba(255,222,140,.9)',1.6)}c.restore();return;};
      drawSeg(path,false);if(cl_<=0&&u<SE.run[1]){const hp=path[path.length-1];pop3(c,hp[0],hp[1],.12,18)}else if(cl_>0&&cl_<1){const hp=helix(cl_);pop3(c,hp[0],hp[1],.12,18)}
      if(hx.length>1){const H2=hx.map(p=>[STX+6+(p[0]-STX-6)*tight,p[1]]);let seg=[],bk=hx[0][2]<0;for(let i=0;i<H2.length;i++){const b=hx[i][2]<0;if(b!==bk){drawSeg(seg,bk);seg=[seg[seg.length-1]];bk=b}seg.push(H2[i])}drawSeg(seg,bk)}
      if(ash>0){const r=rnd(4);for(let i=0;i<26;i++){const p=helix(r());c.fillStyle='rgba(60,56,40,'+(.8*(1-ash))+')';c.fillRect(p[0]+(r()-.5)*10,p[1]+ash*60*r(),3,3)}}}
    /* le serrage : l'écorce éclate aux nœuds */
    [.18,.42,.66,.9].forEach((s,i)=>{const p=helix(s);if(p[2]>=-.2){shards(c,p[0],p[1],u-SE.hit-i*.03,10,BARKC,240,30+i);pop3(c,p[0],p[1],u-SE.hit-i*.03,34)}})}},'c_ronce')}};
/* ---------- souche 2 · Ronde de feuilles : « La ronde rendue » (les feuilles se relèvent, refont leur ronde autour de sa tête et se referment sur son visage) ---------- */
CTR.ronde={Q:CTA.ronde,hits:()=>[[CTA.ronde.hit,FACE,1]],fn:(u,T)=>{const RO=CTA.ronde;sceneS(u,T,RO.hit,{over:(c,L)=>{spark3(c,L,[260,GYW],u-CA3);const r=rnd(21),N=46,am=pg(u,CA3+.12,.5);
  for(let i=0;i<N;i++){const x0=110+r()*330,y0=GYW-2+r()*10,rot0=r()*6,s=7+r()*5,col=LEAF[i%4],a0=r()*TAU,sp=4+r()*2,hh=(r()-.5)*90,dl=r()*.12,rr=r();
    const u2=u-dl;let p,rot=rot0,al=1;
    if(u2<RO.rise[0])p=[x0,y0];
    else if(u2<RO.fly[0]){const q=ez(pg(u2,...RO.rise)),C=[300,GYW-90],an=a0+u2*sp;p=[lerp(x0,C[0]+Math.cos(an)*70,q),lerp(y0,C[1]+hh*.6+Math.sin(an)*14,q)];rot=an*2}
    else if(u2<RO.ring[0]){const q=ez(pg(u2,...RO.fly)),C=bzAt([300,GYW-90],[470,60],FACE,q),an=a0+u2*sp*1.3,R=lerp(70,140,q);p=[C[0]+Math.cos(an)*R,C[1]+hh*lerp(.6,.35,q)+Math.sin(an)*R*.25];rot=an*2}
    else if(u2<RO.hit+.02){const q=ez(pg(u2,RO.ring[0],RO.hit)),an=a0+u2*sp*(1.6+q),R=lerp(140,30,q);p=[FACE[0]+Math.cos(an)*R,FACE[1]+hh*.35*(1-q)+Math.sin(an)*R*.28];rot=an*2;al=Math.sin(an)<-.3&&q<.8?.55:1}
    else{const d=u2-RO.hit,an=a0,v=180+rr*260;p=[FACE[0]+Math.cos(an)*v*Math.min(d,.5)+Math.sin(d*4+i)*12*d,FACE[1]+Math.sin(an)*v*.5*Math.min(d,.5)+120*d*d*(.4+rr)];rot=rot0+d*6;al=1-pg(d,1.2,2)}
    if(al<=0)continue;c.save();c.globalAlpha=al;leafA(c,p[0],p[1],s,rot,col,u2<RO.rise[0]?am:1-pg(u2,RO.hit+.3,RO.hit+1));c.restore()}
  pop3(c,FACE[0],FACE[1],u-RO.hit,70);shards(c,FACE[0],FACE[1],u-RO.hit,14,BARKC,260,23)}},'c_ronde')}};
/* ---------- souche 3 · Vesses-de-loup : « La vesse de lumière » (les spores s'agglomèrent en une vesse d'ambre qui crève sur son visage) ---------- */
const BL=[SHIELD[0]+46,SHIELD[1]-10];
function sporesA(c,x,y,d,n,R,seed,stick){if(d<0||d>1.6)return;const r=rnd(seed);for(let i=0;i<n;i++){const a=r()*TAU,rr=R*(.2+r()*.8)*ez(Math.min(1,d*3)),st=stick&&r()<.35,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.7+(st?0:d*18),al=(st?1-pg(d,1,1.6):1-pg(d,.3,1))*(Math.sin(d*20+i)>-.6?1:.4);
  if(al<=0)continue;c.fillStyle=i%3?'rgba(255,224,138,'+al+')':'rgba(255,251,234,'+al+')';c.beginPath();c.arc(px,py,1.6+r()*2.2,0,TAU);c.fill()}}
const TETEC=[MOUTH[0]-12,MOUTH[1]-14],echoV=F=>[[F[0]-60,F[1]+40],[F[0]+50,F[1]-30]];
/* la même vesse d'ambre pour la souche et pour le cerf : F0 = où elle crève */
const ctrVesse=(Q,F0,sc)=>{const VPATH=u=>bzAt(BL,[(BL[0]+F0[0])/2,40],[F0[0]-6,F0[1]],u),VECHO=echoV(F0);return{Q,hits:()=>{const VS=Q;return[[VS.hit,F0,1],[VS.echo[0],VECHO[0],.4],[VS.echo[1],VECHO[1],.4]]},fn:(u,T)=>{const VS=Q,g=ez(pg(u,...VS.grow)),fq=pg(u,...VS.fly),P=VPATH(ez(fq));
  sc(u,T,VS.hit,{mid:c=>{DF(T3.ves).X.forEach(x=>puffball(c,x,GYW+6,1,0,.2))},over:(c,L)=>{spark3(c,L,[BL[0]-20,BL[1]-10],u-CA3);const r=rnd(8);
    /* spores pâles aspirées vers la vesse qui naît */
    if(u<VS.fly[0])for(let i=0;i<34;i++){const x0=300+r()*180,y0=GYW-90+r()*80,q=ez(pg(u,VS.grow[0]+r()*.15,VS.grow[1])),an=i+u*6,R=(1-q)*30;c.fillStyle=q>.2?'rgba(255,224,138,.9)':'rgba(226,220,170,.8)';c.beginPath();c.arc(lerp(x0,BL[0],q)+Math.cos(an)*R,lerp(y0,BL[1],q)+Math.sin(an)*R*.6,2+r()*2,0,TAU);c.fill()}
    if(u<VS.hit){const rr=u<VS.fly[0]?24*g:24;vesseL(c,u<VS.fly[0]?BL[0]:P[0],u<VS.fly[0]?BL[1]+Math.sin(u*9)*1.5:P[1],rr,u<VS.fly[0]?0:fq*8);
      if(u>VS.fly[0])for(let k=1;k<6;k++){const Q=VPATH(ez(Math.max(0,fq-k*.04)));c.fillStyle='rgba(255,224,138,'+(.6-k*.1)+')';c.beginPath();c.arc(Q[0],Q[1],3,0,TAU);c.fill()}}
    sporesA(c,F0[0]-6,F0[1],u-VS.hit,70,110,5,true);pop3(c,F0[0]-6,F0[1],u-VS.hit,60);
    VECHO.forEach((p,i)=>{const e=VS.echo[i];if(u>e-.25&&u<e)vesseL(c,p[0],p[1],12*ez(pg(u,e-.25,e)),0);sporesA(c,p[0],p[1],u-e,26,46,9+i,false)})}})}}};
CTR.vesse=ctrVesse(CTA.vesse,FACE,(u,T,h,F)=>sceneS(u,T,h,F,'c_vesse'));
CTR.vesseC=ctrVesse(CTB.vesseC,TETEC,(u,T,h,F)=>{GES.hT=h;sceneC(T,{},F,'tete',u)});
CTR.seve={Q:CTA.seve,hits:()=>[[CTA.seve.hit,FACE,1]],fn:(u,T)=>sceneS(u,T,CTA.seve.hit,{},'c_balle')};
CTR.ronceC={Q:CTB.ronceC,hits:()=>[[CTB.ronceC.hit,TETEC,1]],fn:(u,T)=>{GES.hT=CTB.ronceC.hit;sceneC(T,{},{},'tete',u)}};   /* la ronce finit toujours par un vortex : sa boule est renvoyée (RVT) */
/* ---------- souche 4 · Les Porteurs : « Les bougies » (chaque flamme se divise en trois comètes d'ambre qui filent dans le tronc) ---------- */
const bougN=()=>CTA.bougies.n[S.dk]||2;
function bougFlights(){const PB=CTA.bougies,n=bougN(),V=Array.from({length:n},(_,i)=>[SHIELD[0]+114+i*70,GYW+2]),/* leurs bougies, posées droites côte à côte aux pieds du premier : aucune flamme contre un corps ; ici, les mèches */C0=V.map((v,i)=>[V[0][0]-15-21*i,v[1]-13.3]),fl=[];
  C0.forEach((p,i)=>{for(let k=0;k<3;k++)fl.push({p,t0:PB.fly+(i*3+k)*PB.gap,tg:[TRUNK[0]-50+k*30+i*12,TRUNK[1]+30+((k*37+i*13)%50)],k:i*3+k})});return{V,C0,fl}}
CTR.bougies={Q:CTA.bougies,hit:()=>{const PB=CTA.bougies;return PB.fly+(bougN()*3-1)*PB.gap+PB.dur},hits:()=>{const PB=CTA.bougies;return[[PB.fly+PB.dur,TRUNK,.45],[CTR.bougies.hit(),TRUNK,1]]},fn:(u,T)=>{const PB=CTA.bougies,{V,C0,fl}=bougFlights();
  sceneS(u,T,fl[0].t0+PB.dur,{mid:c=>V.forEach((v,i)=>{VIL.villageois(c,v[0],v[1],.95,T,{k:i,lie:1,still:true,noCandle:true});VIL.bougie(c,C0[i][0],C0[i][1]+15,T,1,.3,i,null,.95)}),over:(c,L)=>{spark3(c,L,C0[0],u-CA3);
    C0.forEach(p=>{const g=pg(u,...PB.grow);flame3(c,p[0]+3,p[1],u<PB.fly?6+12*g:6,0,1)});
    fl.forEach(f=>{const q=pg(u,f.t0,f.t0+PB.dur);if(q<=0||q>=1)return;const A=[f.p[0]+6,f.p[1]],M=[lerp(A[0],f.tg[0],.45),Math.min(A[1],f.tg[1])-170-(f.k%3)*40],e=ez(q),P0=bz2(A,M,f.tg,e),P1=bz2(A,M,f.tg,Math.max(0,e-.06)),an=Math.atan2(P0[1]-P1[1],P0[0]-P1[0]);
      const tr=[];for(let k=0;k<8;k++)tr.push(bz2(A,M,f.tg,Math.max(0,e-k*.035)));amber(c,tr,2.4,.8);flame3(c,P0[0],P0[1],16,an,1)});
    fl.forEach((f,i)=>{const d=u-f.t0-PB.dur,big=i===fl.length-1;pop3(c,f.tg[0],f.tg[1],d,big?64:34);shards(c,f.tg[0],f.tg[1],d,big?16:8,BARKC,big?280:200,50+i)})}},'c_bougies')}};
/* ---------- cerf 1 · Lucioles : « L'essaim rendu » (les lucioles rallumées montent en S, se posent sur la ramure et éclatent) ---------- */
const ANTP=[[452,20],[466,62],[448,98],[476,128],[462,160],[500,112],[538,150],[560,116],[584,92],[606,60],[628,34],[640,10],[598,128],[518,88]];
CTR.essaim={Q:CTB.essaim,hits:()=>[[CTB.essaim.hit,[520,90],.8]],fn:(u,T)=>{const LU=CTB.essaim,r=rnd(31),N=ANTP.length,sh=bump(u,LU.pop[0],LU.pop[0]+.1,LU.pop[1]+.5);
  sceneC(T,{head:Math.sin(u*22)*.14*sh,neck:-.1*sh,bx:14*sh,eyes:1-.85*sh},{over:(c,L)=>{spark3(c,L,[SHIELD[0]+20,SHIELD[1]-20],u-CA3);
    for(let i=0;i<N;i++){const x0=SHIELD[0]-10+r()*70,y0=SHIELD[1]-60+r()*80,dl=i*.025,q1=ez(pg(u-dl,...LU.gath)),q2=pg(u-dl,...LU.fly),tg=ANTP[i],tp=LU.pop[0]+i*.035;
      let p;if(q2<=0){const C=[SHIELD[0]+30,SHIELD[1]-40],an=i*.9+u*5;p=[lerp(x0,C[0]+Math.cos(an)*24,q1),lerp(y0,C[1]+Math.sin(an)*14,q1)+Math.sin(u*7+i)*3]}
      else{const e=ez(q2),A=[SHIELD[0]+30,SHIELD[1]-40],M1=[380,120],M2=[400+i*6,-20],a=bz2(A,M1,M2,Math.min(1,e*1.4));p=e<.7?a:L2(a,tg,ez((e-.7)/.3))}
      if(u>tp)continue;const am=pg(u,CA3+.12,.45);
      if(am<1)firefly(c,p[0],p[1],.6*(1-am));
      c.fillStyle='rgba(255,190,80,'+(.28*am)+')';c.beginPath();c.arc(p[0],p[1],8,0,TAU);c.fill();c.fillStyle='rgba(255,224,138,'+am+')';c.beginPath();c.arc(p[0],p[1],3.2,0,TAU);c.fill();c.fillStyle='rgba(255,251,234,'+am+')';c.beginPath();c.arc(p[0]-.8,p[1]-.8,1.4,0,TAU);c.fill()}
    ANTP.forEach((p,i)=>{const d=u-(LU.pop[0]+i*.035);pop3(c,p[0],p[1],d,26);shards(c,p[0],p[1],d,5,['#c9bd94','#8a7f61',B3.AMB[2]],160,70+i)})}},'essaim',u)}};
/* ---------- cerf 2 · Bois-racines : « Le bois planté » (le grand bois rentre sous terre et ressort sous le poitrail en arche d'ambre) ---------- */
const ARCH_B=[CX-70,CY-4];
let ARCH_CL=null;
CTR.arche={Q:CTB.arche,hits:()=>[[CTB.arche.hit,[CX-80,CY-90],1]],fn:(u,T)=>{const BO=CTB.arche,d=u-BO.hit,up=d<0?0:d<.12?ez(d/.12):1-pg(d,.7,1.2),hit=bump(d,0,.08,.9),amb=pg(u,...BO.run),sink=ez(pg(u,...BO.sink)),base=ARCH_B;
  ARCH_CL=ARCH_CL||makeChunks(611,16,base[0],CY-20,300,CY-6,BO.hit,'#141a10');
  sceneC(T,{y:CY-46*hit,pitch:-.18*hit,bx:22*hit,head:-.2*hit,eyes:1-.85*hit},{mid:c=>{
    /* le bois qui rentre sous terre (de sa pointe vers sa base) */
    if(sink<1){const Q=LEC.repos(T,1-sink);SN.rameau(c,Q,1,T,amb);SN.motte(c,CX-250,GYW+7,1-sink*.6,70,17)}
    /* l'arche sous le cerf */
    if(up>0){const A=[base[0]-100,CY+4],B=[base[0]+80,CY+4],M=[base[0]-10,CY-190*up],P=bzp(A,M,B,20);{const al=1-pg(d,.4,1);BN.rub(c,P.map((q,i)=>[q[0]+7*Math.cos(i*.7),q[1]+6]),[17,14,12,14,17],BN.EO,{n:2,seed:4,li:.6,sec:1});BN.rub(c,P,[20,16,13,15,19],BN.EC,{n:3,seed:5,nl:1,li:.7,rim:1.3,warm:.8*al,sec:1});for(let i=3;i<18;i+=3)BN.rub(c,BN.sp([P[i],[P[i][0]-3,P[i][1]-10*up],[P[i][0]+4,P[i][1]-22*up]],3),[5,3.4,.4],BN.EC,{li:.8});BN.tr(c,P.slice(1,12).map(q=>[q[0]-6,q[1]-4]),'rgba(255,222,140,'+al+')',2.4);SN.motte(c,A[0],CY+4,1,70,3);SN.motte(c,B[0],CY+4,1,70,4)}}
    if(d>0&&d<.5){c.fillStyle='#141a10';c.beginPath();c.ellipse(base[0],CY+2,100,10,0,0,TAU);c.fill()}},
   over:(c,L)=>{spark3(c,L,LEC.pointe,u-CA3);chunks(c,ARCH_CL,u);pop3(c,base[0],CY-120,d,70);shards(c,base[0],CY-40,d,16,['#1e2116','#3a3a26',B3.AMB[2]],300,61)}},'arche',u)}};
/* ---------- cerf 3 · Charge fleurie : « La floraison » (les pétales tournent autour du poitrail, une grande fleur d'ambre s'ouvre sur sa poitrine) ---------- */
CTR.fleur={Q:CTB.fleur,hits:()=>[[CTB.fleur.hit,CHEST,1]],fn:(u,T)=>{const CF=CTB.fleur,r=rnd(41),N=40,d=u-CF.hit,hit=bump(d,0,.1,1);
  sceneC(T,{pitch:-.2*hit,bx:30*hit,head:-.2*hit,eyes:1-.85*hit},{over:(c,L)=>{spark3(c,L,[330,GYW],u-CA3);const am=pg(u,CA3+.12,.5);
    for(let i=0;i<N;i++){const x0=250+r()*320,y0=GYW-4+r()*14,rot0=r()*6,s=5+r()*3,a0=r()*TAU,dl=r()*.1,rr=r(),u2=u-dl;let p,rot=rot0,al=1;
      if(u2<CF.lift[0])p=[x0,y0];
      else if(u2<CF.fly[0]){const q=ez(pg(u2,...CF.lift));p=[x0+Math.sin(u2*5+i)*8*q,y0-q*(50+rr*60)];rot=rot0+u2*4}
      else if(u2<CF.ring[0]){const q=ez(pg(u2,...CF.fly)),an=a0+u2*7,A=[x0,y0-80],R=lerp(20,120,q);p=[lerp(A[0],CHEST[0],q)+Math.cos(an)*R,lerp(A[1],CHEST[1],q)+Math.sin(an)*R*.35];rot=an}
      else if(u2<CF.hit){const q=ez(pg(u2,...CF.ring)),an=a0+u2*12,R=lerp(120,36,q);p=[CHEST[0]+Math.cos(an)*R,CHEST[1]+Math.sin(an)*R*.35];rot=an}
      else{const e=u2-CF.hit,an=a0,v=140+rr*200;p=[CHEST[0]+Math.cos(an)*v*Math.min(e,.45)+Math.sin(e*4+i)*10*e,CHEST[1]+Math.sin(an)*v*.5*Math.min(e,.45)+90*e*e*(.5+rr)];rot=rot0+e*5;al=1-pg(e,1.1,1.8)}
      if(al<=0)continue;c.save();c.globalAlpha=al;c.translate(p[0],p[1]);c.rotate(rot);SN.petale(c,0,0,s*1.1,u*3+i,i,0,u2<CF.lift[0]?am:1-pg(u2,CF.hit+.2,CF.hit+.9));c.fillStyle=B3.PET[i%3];c.beginPath();c.ellipse(0,0,s,s*.55,0,0,TAU);const a=u2<CF.lift[0]?am:1-pg(u2,CF.hit+.2,CF.hit+.9);if(a>0&&!BN.on){c.strokeStyle='rgba(255,214,120,'+a+')';c.lineWidth=1.4;c.stroke()}c.restore()}
    if(d>=0&&d<1.1){const k=d<.16?ez(d/.16):1,f=1-pg(d,.55,1.1);flowerA(c,CHEST[0],CHEST[1],50*k*(1+.15*pg(d,.55,1.1)),d*.6,f)}
    shards(c,CHEST[0],CHEST[1],d,14,['#1e2116','#3a3a26',B3.AMB[2]],260,47)}},'fleur',u)}};
/* ---------- cerf 4 · Brame de la forêt : « Le brame rendu » (les feuilles des rafales repartent d'un bloc, en rafale d'ambre, dans sa gueule) ---------- */
CTR.rafale={Q:CTB.rafale,hits:()=>[[CTB.rafale.hit,[MOUTH[0]+20,MOUTH[1]-10],1]],fn:(u,T)=>{const BM=CTB.rafale,r=rnd(53),N=64,d=u-BM.hit,hit=bump(d,0,.08,1),front=lerp(SHIELD[0]+20,MOUTH[0]+10,ez(pg(u,...BM.go)));
  sceneC(T,{head:-.34*hit,neck:-.2*hit,bx:28*hit,ear:hit,eyes:1-.85*hit,jaw:.8*hit},{over:(c,L)=>{spark3(c,L,[SHIELD[0]+10,SHIELD[1]],u-CA3);const am=pg(u,CA3+.12,.5);
    for(let i=0;i<N;i++){const x0=SHIELD[0]-30+r()*60,y0=GYW-6-r()*70*r(),s=7+r()*5,col=LEAF[i%4],lane=r(),dl=r()*.1,rr=r(),u2=u-dl;let p,rot=r()*6,al=1;
      if(u2<BM.suck[0])p=[x0,y0];
      else if(u2<BM.go[0]){const q=ez(pg(u2,...BM.suck));p=[lerp(x0,SHIELD[0]+40+Math.sin(u2*12+i)*16,q),lerp(y0,MOUTH[1]+60+(lane-.5)*90,q)];rot+=u2*9}
      else if(u2<BM.hit){const x=front-lane*120;p=[Math.max(SHIELD[0]+20,x),lerp(MOUTH[1]+60,MOUTH[1],ez(pg(u2,...BM.go)))+(lane-.5)*lerp(90,50,pg(u2,...BM.go))+Math.sin(u2*20+i)*4];rot=u2*14+i}
      else{const e=u2-BM.hit;p=[MOUTH[0]+40+e*(500+rr*300),MOUTH[1]+(lane-.5)*60-e*(120+rr*160)+Math.sin(e*8+i)*10];rot=e*12+i;al=1-pg(e,.5,1.1)}
      if(al<=0)continue;c.save();c.globalAlpha=al;leafA(c,p[0],p[1],s,rot,col,u2<BM.suck[0]?am:1-pg(u2,BM.hit+.2,BM.hit+.7));c.restore()}
    /* traits de vent : courts, ambrés, devant la bande */
    if(u>BM.go[0]&&u<BM.hit+.15){const f=1-pg(u,BM.hit,BM.hit+.15);for(let k=0;k<5;k++){const y=MOUTH[1]+20+(k-2)*22,x=front-20-k*14;amber(c,[[x-60,y+4],[x,y]],2,.7*f)}}
    pop3(c,MOUTH[0]+20,MOUTH[1]-10,d,60);
    /* la mousse arrachée de la ramure */
    if(d>0&&d<1.2){const r2=rnd(9);for(let i=0;i<10;i++){const p0=ANTP[i%ANTP.length],e=d-r2()*.15;if(e<0)continue;c.fillStyle=i%2?'#3d5630':'#2b3f24';c.save();c.globalAlpha=Math.max(0,1-pg(e,.6,1.1));c.translate(p0[0]+e*(260+r2()*200),p0[1]+20-e*60+e*e*140);c.rotate(e*8);c.fillRect(-5,-1.5,10,3);c.restore()}}}},'rafale',u)}};
/* temps du contre d'un sort simple, en secondes depuis son départ (40-p3-logic.js) : hit = le coup porté (1 PV), dur = jusqu'à la suite */
/* ---- la boule du vortex renvoyée dans la tête (Kevin, 23 déc. 2026, 14 h 19) : quand le dernier geste d'un sort est un relâcher, le contre lance la boule déjà pleine au lieu de ramasser le sort au sol.
   fronde : elle tournoie au-dessus du Veilleur, de plus en plus vite, puis file. Le coup touche à l'instant du contre d'aujourd'hui. ---- */
const RVT=(()=>{const A={TF:.36},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),TF=A.TF,TETE=[MOUTH[0]-12,MOUTH[1]-14];
const D={ronce:{mat:'thorn',N:26,seed:11},ronde:{mat:'leaf',N:40,seed:12},vesse:{mat:'spore',N:46,seed:13},essaim:{mat:'fly',N:30,seed:14},rafale:{mat:'gust',N:56,seed:16}};D.feu={mat:'feu',N:34,seed:21};D.feuG={mat:'feu',N:60,seed:22,gros:1.4};D.brume={mat:'brume',N:44,seed:23,gros:1.15};D.seve={mat:'seve',N:40,seed:24};D.ronceC=D.ronce;D.vesseC=D.vesse;const kB=k=>k.replace(/C$/,''),DEM={thorn:'ronce',leaf:'ronde',spore:'vesse',fly:'essaim',gust:'rafale',seve:'seve'};
const Z=k=>CTA[k]||CTB[k],cible=k=>D[k].c||(CTA[k]?FACE:TETE);A.vise=(k,p)=>{D[k].c=p};const B0=k=>{const g=D[k].gros||1;return[BALL[0]+(g-1)*40,BALL[1]-(g-1)*16]};A.passe=(c,k,d,H,T,dos)=>{const s=H-TF,q=d/s,b=d>.42*Math.min(1,s)&&q<1&&Math.sin((H>1.6?5:3)*Math.PI*(.42*q+.58*q*q))<0;if(b===!!dos)A.boule(c,k,d,H,T)};
/* le dernier geste de la série, s'il est un relâcher à vortex réussi */
A.der=ser=>{const d=ser.th.reduce((a,b)=>b.ti>a.ti?b:a);return!ser.rage&&!ser.fin&&!ser.fail&&d.vtx&&d.g==='rel'&&d.res==='ok'?d:null};
A.kind=o=>!RAGESC&&THS.every(h=>h.b<=o.b+.01&&h.res!=='bad')?(k=>GS().part===2&&D[k+'C']?k+'C':k)(DEM[o.mat]):null;
/* où est la boule, x s après le relâcher (3e valeur : sa taille, plus grande quand elle passe devant) ; H = instant du coup */
const pos=(k,x,H)=>{const F=cible(k),s=H-TF;
  if(x>s){const v=w(x,s,H),z=.3*v+.7*Math.pow(v,2.4),S=pos(k,s,H),p=bzAt(S,[VX-20,GYW-400],F,z);return[p[0],p[1],lerp(S[2],1.05,v)]}
  const q=w(x,0,s);
  const n=H>1.6?5:3,a=n*Math.PI*(.42*q+.58*q*q),e=ez(w(x,0,.42)),R=88+14*q,E=[VX+6+Math.cos(a)*R,GYW-220+Math.sin(a)*R*.36];const B=B0(k);return[lerp(B[0],E[0],e),lerp(B[1],E[1],e),1+.16*Math.sin(a)*e]};
/* le Veilleur : lanterne levée tant que la boule tournoie, il la lance vers le boss au moment où elle part */
A.heros=t=>{const cf=GS().cfx;if(!cf||!D[cf.kind])return null;const l=A.der(cf.ser);if(!l)return null;const d=t-l.okT,H=cf.t0-l.okT+Z(cf.kind).hit-.25,s=H-TF;if(d<0||d>H+1)return null;
  const e=d-s+TIR.boule,anim=e>0?LB.contre.corpsTir(e,TIR.boule,TIR.boule+TF):undefined;
  return d<s-.03?{pose:'raise',o:{k:ez(w(d,0,.22)),anim}}:{pose:'counter',o:{k:Math.sin(w(d,s-.03,s+.11)*Math.PI/2)*(1-sm(w(d,H+.45,H+1))),anim}}};
const mat=m=>SN.VM[m]?Object.assign({},VMAT[m],SN.VM[m]):VMAT[m];
const brin=(c,M,i,p,s,rot,al,am)=>{if(M.sh==='leaf'){c.save();c.globalAlpha*=al;leafA(c,p[0],p[1],s,rot,M.cols[i%4],am);c.restore()}else vchip(c,M,i,p[0],p[1],s,rot,al)};
A.boule=(c,k,x,H,T)=>{const o=D[k],M=mat(o.mat),N=o.N,F=cible(k),V=vset('rv'+k,{mat:o.mat,N,seed:o.seed}),sz=i=>V.sz[i]*1.35,s=H-TF;
  if(x<H){const P=pos(k,x,H),Q=pos(k,Math.max(0,x-.02),H),v=x>s?w(x,s,H):0,an=Math.atan2(P[1]-Q[1],P[0]-Q[0]),am=sm(w(x,.25,.75)),arm=sm(w(x,s-.3,s)),r=31*(1+.1*bump(x,0,.1,.3)-.06*arm+.06*v)*P[2]*(o.gros||1),kx=1+.42*v,ky=1-.2*v,sp=(x*3.2+(x>s?(x-s)*14:0)+arm*1.2);
    const ca=Math.cos(an),sa=Math.sin(an),et=(a,R)=>{const u=Math.cos(a-an)*R*kx,h=Math.sin(a-an)*R*ky;return[P[0]+ca*u-sa*h,P[1]+sa*u+ca*h]};
    /* le sillage : des éléments arrachés à la boule, sur le chemin qu'elle vient de prendre */
    const vit=Math.hypot(P[0]-Q[0],P[1]-Q[1])/.02;if(vit>160&&x>.05){const g=Math.min(1,vit/900);for(let i=0;i<16;i++){const R=V.rr[i],lag=.02+.12*(i+R[0])/16,xx=x-lag;if(xx<0)continue;const p=pos(k,xx,H);brin(c,M,i,[p[0]+(R[1]-.5)*44*(.4+lag*6),p[1]+(R[2]-.5)*44*(.4+lag*6)],sz(i)*(1-lag*4),x*9+i,g*(1-lag/.15),am)}
      if(v>0&&!/feu|brume|seve/.test(k)){const tr=[];for(let i=0;i<9;i++)tr.push(pos(k,Math.max(s,x-i*.016),H));amber(c,tr,3,.75*sm(v*2))}}
    noyau(c,o.mat,P[0],P[1],r,{seed:o.seed,time:T,gy:GYW});
    for(let i=0;i<N;i++){const p=et(i*2.39996+sp,r*.92*Math.sqrt((i+.5)/N));brin(c,M,i,p,sz(i),i*2.4*2+i+sp,1,am)}
    noyauDessus(c,o.mat,P[0],P[1],r,.45+.55*am,o.seed);return}
  /* le coup : la boule éclate sur sa tête, ses éléments passent derrière lui et retombent */
  const d=x-H;if(kB(k)==='essaim'){for(let i=0;i<N;i++){const R=V.rr[i],tg=ANTP[i%ANTP.length],tp=.22+(i%ANTP.length)*.035,j=i>=ANTP.length;if(!j&&d>tp)continue;const e=ez(w(d,0,j?.6:tp)),a=R[0]*TAU,al=j?1-w(d,.35,.9):1;if(al<=0)continue;
      firefly(c,j?F[0]+Math.cos(a)*(60+190*R[1])*e:lerp(F[0],tg[0],e)+Math.cos(a)*50*Math.sin(e*Math.PI),j?F[1]+Math.sin(a)*(40+110*R[1])*e-30*e:lerp(F[1],tg[1],e)+Math.sin(a)*40*Math.sin(e*Math.PI),al,false,1.15)}
    ANTP.forEach((p,i)=>{const z=d-.22-i*.035;pop3(c,p[0],p[1],z,26);shards(c,p[0],p[1],z,5,['#c9bd94','#8a7f61',B3.AMB[2]],160,70+i)})}
  else if(kB(k)==='vesse'){sporesA(c,F[0]-6,F[1],d,90,125,5,true);echoV(F).forEach((p,i)=>{const e=Z(k).echo[i]-Z(k).hit;if(d>e-.25&&d<e)vesseL(c,p[0],p[1],12*ez(w(d,e-.25,e)),0);sporesA(c,p[0],p[1],d-e,26,46,9+i,false)})}
  else if(d<1.7)for(let i=0;i<N;i++){const R=V.rr[i],a=-.5+(R[0]-.5)*3.6,vv=(kB(k)==='ronce'?230:190)+R[1]*330,f=1-Math.exp(-d*3.4),lo=kB(k)==='ronce'?560:150,p=[F[0]+Math.cos(a)*vv*f*.62+(kB(k)==='ronce'?0:Math.sin(d*5+i)*16*d),Math.min(GYW+6+R[2]*22,F[1]+Math.sin(a)*vv*f*.55+lo*d*d*(.35+.5*R[3]))],al=k==='brume'?.7*(1-w(d,.15+R[2]*.3,.6+R[2]*.35)):1-w(d,.9+R[2]*.4,1.25+R[2]*.4);if(al>0)brin(c,M,i,p,sz(i),i+d*(4+R[3]*7)*(i%2?1:-1),al,1-w(d,.2,.8))}
  shards(c,F[0],F[1],d,16,BARKC,290,60);pop3(c,F[0],F[1],d,72)};
/* avant le départ du contre : la scène du sort tient encore la boule */
A.vol=k=>(CTA[k]?SP.p3a:SP.p3b).lag.n+Z(k).hit-.25;A.sort=(c,k,d,T)=>A.boule(c,k,d,A.vol(k),T);
A.contre=(cf,u,T)=>{const k=cf.kind,t=A.der(cf.ser),h=Z(k).hit,F={over:c=>{const d=T-t.okT,H=h-u+d;if(!dos(d,H))A.boule(c,k,d,H,T)}},dos=(d,H)=>{const s=H-TF,q=d/s;return d>.42&&q<1&&Math.sin((H>1.6?5:3)*Math.PI*(.42*q+.58*q*q))<0},B=c=>{const d=T-t.okT,H=h-u+d;if(dos(d,H))A.boule(c,k,d,H,T)};GES.hT=h;
  if(CTA[k])sceneS(u,T,h,Object.assign({mid:c=>{if(kB(k)==='vesse')DF(T3.ves).X.forEach(x=>puffball(c,x,GYW+6,1,0,.2));B(c)}},F),'c_balle');else sceneC(T,{},Object.assign({mid:c=>{if(k==='vesseC')DF(T3.ves).X.forEach(x=>puffball(c,x,GYW+6,1,0,.2));B(c)}},F),k==='rafale'?k:'tete',u)};
A.hits=k=>{const h=Z(k).hit,F=cible(k);return kB(k)==='vesse'?[[h,F,1],[Z(k).echo[0],echoV(F)[0],.4],[Z(k).echo[1],echoV(F)[1],.4]]:[[h,F,1]]};
GES.heros=A.heros;return A})();
function ctrTime(kind){const K=CTR[kind];if(!K)return null;const h=(K.hit?K.hit():K.Q.hit),Z=K.Q===CTA[kind]?CTA:CTB;return{hit:h-Z.off,dur:h-Z.off+Z.tail}}
/* le calque du contre en cours (sorts simples seulement : rages et ultime sont dans leur scène) ; u = temps de la planche */
function ctrLayer(t){const g=GS(),cf=g.cfx;if(!cf||cf.ser.rage||cf.ser.fin)return null;const K=CTR[cf.kind];if(!K)return null;
  const Z=K.Q===CTA[cf.kind]?CTA:CTB,u=t-cf.t0+Z.off,rv=RVT.der(cf.ser);if(u<0||u>K.Q.d)return null;
  RAGESC=false;LY=null;CAV=999;THS=[];if(rv)RVT.contre(cf,u,t);else K.fn(u,t);if(!LY)return null;LY.F.vxs=[];LY.F.imp={u,hits:rv?RVT.hits(cf.kind):K.hits()};return LY}
/* mort du cerf : secondes depuis le départ du dernier contre (-1 : elle ne joue pas) ; la carte de fin s'ouvre par-dessus */
const finU=t=>S.ph===3&&S.part===2&&(S.mode==='ko'||S.mode==='card'&&S.cleared)?t-S.koT:-1;
function draw(c,t){BN.FC.choc.v=0;const g=GS(),F=Fs(t);
  const IM=F.filter(f=>f.imp),imp=(fn)=>IM.reduce((m,f)=>m+f.imp.hits.reduce((a,[h,,k])=>a+fn(f.imp.u-h,k),0),0);   /* coup porté des contres simples (LB.impact) */
  const sh=F.reduce((m,f)=>Math.max(m,f.shake||0),0)+imp(LB.impact.shake),mute=F.some(f=>f.mute)||!!(g.wd&&g.wd.ant);
  c.save();if(sh&&LB.access.get('shake'))c.translate(Math.sin(t*83)*sh,Math.cos(t*71)*sh*.6);
  BRANCH.set({k:'sol'});decor(c,W,H,t,{noCortege:true,noSonneur:mute,branch:BRANCH.back});BRANCH.ground(c);CTN.voile();   /* la branche maîtresse cassée en phase II : moignon sur l'arbre, couchée à son pied, derrière le boss */
  for(const f of F)if(f.glas!=null)glas(c,f.glas);
  {const e=finU(t);if(e<.6)CH.morceau(c,2,...P2.ramure.sol[1],1);else if(e<2)FIN_.bois2(c,e)}   /* la tornade du dernier contre l'emporte */
  /* la souche a éclaté à la naissance (53-scene-naissance.js) ; en Épreuve, où cette scène est coupée court, elle s'enfonce dans la brume au début de la partie 2 (SP.p3b.sink) */
  const sk=(g.part||1)===2?(g.p2T==null||!g.d.trial?1:sm(pg(t-g.p2T,SP.p3b.sink[0],SP.p3b.sink[1]))):0;
  if(sk<1){const pc=F.some(f=>f.piece||f.shell),sh_=F.find(f=>f.shell),db=F.find(f=>f.debris);if(pc||db){c.save();if(sk>0){c.beginPath();c.rect(-60,-60,W+120,STY+66);c.clip();c.globalAlpha=1-sk;c.translate(0,160*sk)}
    if(pc)BN.stumpPiece(c,...PIECE());if(sh_)drawStump(c,stumpPose({t,split:1,noAnt:true,fog:1}));if(db)chunks(c,DEBRIS,db.debris);c.restore();if(sh_&&sk>0)SN.enfouir(c,sk,1-sm(pg(sk,.75,1)))}}
  for(const f of F)if(f.under){VXS=f.vxs||[];f.under(c)}
  /* perspective : tout ce qui est au niveau du Veilleur (y 432) est derrière les bras de la souche, posés au sol à y 474 : en forme I, Porteurs, racines et champignons passent derrière le bras (retour de Kevin, 8 déc.) */
  /* contre d'une rage ou d'un ultime : l'esprit derrière le boss, le boss sous le coup, puis ce qui vole devant ; après CF3_T.ult, la fin de phase reprend le boss */
  const F3=CF3.f(),u3=CF3.u;if(F3)CF3.fond(c);
  const bf=GES.corps(F,g,t),behind=(g.part||1)!==2;
  if(behind)for(const f of F)if(f.mid){VXS=f.vxs||[];f.mid(c)}
  if(bf){if(F3&&!(u3>=CF3_T.ult[CF3.k]))F3.corps(c,x=>bf.boss(x),u3);else bf.boss(c)}
  if(!behind)for(const f of F)if(f.mid){VXS=f.vxs||[];f.mid(c)}
  if(CF3.k==='cerf')CF3.dev(c,DOS3);   /* le dernier coup part derrière le Veilleur */
  const L=drawHero(t);
  if(F3&&CF3.k!=='cerf')CF3.dev(c,L);
  for(const f of F)if(f.over){VXS=f.vxs||[];f.over(c,L)}   /* chaque scène dessine avec ses propres tenues (vortex) */
  {const r=g.rv,z=g.cfx;if(r&&r.im!==t&&g.mode==='play'&&!(z&&z.t0>=r.t0-.01&&t>=z.t0-.25)&&t-r.t0<RVT.vol(r.k)+1.7)RVT.sort(c,r.k,t-r.t0,t)}   /* sa scène est finie (combo, ou série ratée) : la boule renvoyée va quand même jusqu'au boss */
  for(const f of IM)f.imp.hits.forEach(([h,p,k],j)=>LB.impact.draw(c,f.imp.u-h,p,k,j));
  const rg=F.reduce((m,f)=>Math.max(m,f.rage||0),0);tint(c,rg);
  const fl=0;if(fl>0){c.fillStyle='rgba(255,240,205,'+Math.min(LB.impact.T.flashMax,fl)+')';c.fillRect(-60,-60,W+120,H+120)}
  c.restore()}
/* par-dessus la caméra : fondu au noir, bandes, éclat (plan final de la chute) */
function over(c,t){const F=Fs(t);for(const f of F){if(f.post)f.post(c);if(f.bars)bars(c,f.bars);if(f.flash)lift(c,f.flash)}}
const cam=t=>{const f=Fs(t).find(f=>f.cam);return f?f.cam:null};
/* secousse du sol des contres et des coups : ajoutée à celle du jeu */
const SN=SORTS3({LEAF,LEAFV,IVY,VX,GYW,DOME,MOUTH,STX,STY,CX,CY,RGp,RGe,bzAt}),{shards,spike,onde,etau,petals,leaf,blossom,sapling,acorn,puffball,spores,firefly,bramble,seveSol,ghost,hardeVient,leaf:leafA,vesseL,flowerA}=SN;
return{SVE,RVT,BALL,VX,GYW,armsRest,ENT3,NAI,GES,CER,LEC,finHero:t=>FIN_.hero(finU(t)),draw,over,cam,SC,ctrTime,vol:k=>CTA[k]||CTB[k]?RVT.vol(k):0,ctrHits:(k,ser)=>{const K=CTR[k],rv=K&&ser&&RVT.der(ser),H=rv?RVT.hits(k):K&&K.hits();return K?{off:(K.Q===CTA[k]?CTA:CTB).off,hits:H,part:rv?H[0][0]-RVT.TF:null}:null},build:()=>BN.build(),*prepare(){GC3.cuire(3);yield;yield*BN.prepare();yield;SN.pieces();yield;FIN_.prepare()}}})();
