/* ================= PHASE III : le Colosse du Clocher (rendu et poses seulement) =================
   Poses et effets de la maquette validée colosse-clocher.js (27/11) : le Colosse de la phase I (COLOSSE, 26-boss-body.js) remplace l'ancienne silhouette ;
   marteau à deux mains, boule enchaînée, griffes, charge-piétinement-geyser, souffle et vagues d'ailes en tornades de feu.
   Les images clés sont calées sur les instants d'impact du jeu (R.atk.hits) : timings, dégâts et positions de jeu ne bougent pas.
   Lot 2 (même maquette, scènes 1 à 9) : contres (rayon du sceptre, comètes, cloche et KO auditif, cloche et foudre), cri de rage, ailes rongées, corne brisée.
   Le reste (grêle, pierres, entrée, soin, final) suit les mains de l'ancienne pose (col3Fb). Aucun texte, aucun canvas créé,
   ni filtre ni ombre portée ; mouvement réduit : plus d'éclats, plus de vacillement, plus de mouvements de vie. */
const C3=1.1;        /* unités de pose -> monde (comme la phase I) */
const C3X=-20;       /* le repère du Colosse est à R.bx-20 : son cœur reste là où visent les contres */
const K3TAU=6.283185307179586;
const k3cl=clamp01,k3ez=u=>es(clamp01(u)),k3l=(a,b,u)=>a+(b-a)*u;
const k3poly=COLFX.poly,k3star=COLFX.etoile,k3shards=COLFX.eclats,k3flame=COLFX.flamme;
const k3rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const k3mix=(p,q,u)=>{const o={};for(const k in p){const a=p[k],b=k in q?q[k]:a;o[k]=Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*u):typeof a==='number'?a+(b-a)*u:b}return o};
/* images clés : [temps, pose, accélération?] ; 'i' = le segment qui finit à cette clé accélère (coup, élan), 'o' = il ralentit sans s'arrêter (arrivée) ; sinon doux aux deux bouts */
const k3ease={i:u=>Math.pow(u,1.35),o:u=>1-Math.pow(1-u,1.5),l:u=>u};
const k3keys=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const u=k3cl((t-K[i-1][0])/(K[i][0]-K[i-1][0]));return k3mix(K[i-1][1],K[i][1],K[i][2]?k3ease[K[i][2]](u):k3ez(u))}return K[K.length-1][1]};
const k3val=(t,K)=>k3keys(t,K.map(([a,v])=>[a,{v}])).v;
const k3bump=(t,a,b,m=.12)=>k3ez((t-a)/m)*(1-k3ez((t-b)/m));
/* poses (unités de pose) : lean/drop/sx/dF/dN = buste, off/nn = mains lointaine et proche, P/a/g/wN/wF/s/r = marteau et boule (voir COLOSSE.draw),
   dx = décalage du corps (px), fx/fl/fa et nx/nl/na = jambes lointaine et proche (x, levée, angle), tx/ty = bout de la chaîne, wa/ws = ailes */
const K3B={lean:0,drop:0,sx:1,dF:0,dN:0,off:[-62,92],nn:[0,0],plie:0,tete:0,P:[24,-192],a:150,g:200,wN:1,wF:1,s:1,r:0,dx:0,jaw:0,wa:0,ws:1,griffe:0,yeux:.25,fx:0,fl:0,fa:0,nx:0,nl:0,na:0,tx:-34,ty:-128,heat:0,flash:0,eteint:0,fissure:0,rage:0,flm:0};   /* flash, eteint, fissure, rage : teinte et fissures du COLOSSE ; flm : flammes de rage */
const K3_ARME={...K3B,lean:.22,sx:.92,dF:16,dN:-40,P:[-5,-285],a:50,g:205},
  K3_FRAPPE={...K3B,dx:56,lean:-.45,drop:22,sx:1.04,dF:16,dN:-60,P:[-135,-126],a:-201,g:205},
  K3_FRAPPE2={...K3B,dx:50,lean:-.38,drop:16,sx:1.03,dF:16,dN:-56,P:[-128,-118],a:-197,g:205},
  K3_DOS={...K3B,P:[94,-256],a:-62,g:50,wN:0,wF:0,r:1};
const K3_SAISIE={...K3_DOS,wN:1,lean:.1,dN:-10};   /* main proche sur le manche, marteau encore dans le dos */     /* marteau rangé dans le dos, boule en bandoulière, mains libres */
const K3_SONNE={...K3_DOS,off:[18,-52],nn:[-112,-176],plie:.85,lean:.1,tete:.34,drop:4};   /* étourdi par le son : mains sur la tête */
const K3_CRI={...K3_DOS,off:[-92,40],nn:[48,-60],lean:.17,tete:.32,sx:1.08,jaw:15,yeux:1};   /* le cri de rage */
const COL3={rf:0,rfT:-9,ko:0,last:null,lastT:-9,f:{x0:0,y0:DECK,bx:0,flip:false},k:null,m:{},mouth:null};
/* pose -> monde (le Colosse retourné pour la charge Difficile se reflète autour de R.bx, comme l'ancien corps) */
const col3W=p=>{const f=COL3.f;return f.flip?[2*f.bx-(f.x0+p[0]*C3),f.y0+p[1]*C3]:[f.x0+p[0]*C3,f.y0+p[1]*C3]};
/* ---- coup raté : rien n'arrête le sort à la garde (PX+118 environ), l'image va jusqu'au Veilleur au moment exact où la blessure compte. Image seule : temps et fenêtres inchangés. ----
   monte : fin de l'élan (s) ; tenu, fuit : le corps reste sur lui, puis revient ; x : où tombe l'impact ; corps, bras : allonge du Colosse (px, unités de pose) ; queue : allonge de la queue (px) */
const RATE3={monte:.09,tenu:.14,fuit:.2,x:PX+30,corps:{gs:-66,stab:-66,claw:-54,ram:-46},bras:-16,queue:78};
/* part (0 à 1) du chemin « raté » (phases II et III). Avant l'impact, seulement si plus aucun appui ne peut arrêter le coup (le Veilleur récupère ou est touché) : tant qu'un appui compte, le sort garde sa course, sans bond ni retour.
   Sinon le sort arrive à la garde puis glisse jusqu'à lui après le coup (R.time avance encore quand il tombe). Image seule. */
function partRate(S,h,monte){
  if(h.ok===true)return 0;
  /* à l'horloge du sort, figée avec le reste pendant l'arrêt du choc ; le coup mortel fige le sort : là seulement, à l'horloge du combat */
  if(h.ok===false){if(h.perdu)return 1;if(S.mode!=='lost')return k3ez((S.atk.t-h.at)/monte);if(h.tr==null)h.tr=S.time;return k3ez((S.time-h.tr)/monte)}
  const p=S.pl,reste=h.at-S.atk.t;
  if(reste<monte&&(p.s==='recover'||p.s==='hurt')&&p.rd-p.t>reste&&!(p.rk==='act'&&p.t+reste<LB.hero.dur(p.g).grace))h.perdu=true;
  return h.perdu?k3ez((monte-reste)/monte):0;
}
const rate3=h=>partRate(R,h,RATE3.monte);
const garde3=(h,x)=>k3l(x,RATE3.x,rate3(h));
const allonge3=h=>rate3(h)*(1-k3ez((R.atk.t-h.at-RATE3.tenu)/RATE3.fuit));
function col3Rate(a,o){let d=0,b=0;a.hits.forEach(h=>{const m=RATE3.corps[h.k];if(!m)return;const k=allonge3(h);d=Math.min(d,m*k);if(h.k==='gs'||h.k==='stab')b=Math.max(b,k)});
  if(d){o.dx+=d;if(b){o.P=[o.P[0]+RATE3.bras*b,o.P[1]];o.nx-=d/C3*.6}}   /* marteau : il se fend, le pied d'appui reste derrière */
  return o}
/* ---- poses d'attaque : chacune rend une pose complète d'après R.atk, calée sur les impacts ---- */
function col3Hammer(a){
  /* garde, armé, frappe, combo : 2 coups (combo) ou 3 coups */
  const two=a.kind==='sword2',H=two||a.hits.filter(h=>h.k==='gs').length<3?[.75,1.4]:[.75,1.4,2.05],q=a.pt;
  /* il dégaine du dos directement vers la pose armée (plus de passage par la garde, marteau tête en bas, qui ressemblait à un coup avant le combo) */
  /* la main proche saisit d'abord le manche dans le dos (le marteau ne flotte jamais seul), puis le marteau suit la main jusqu'à la pose armée */
  const ks=[[0,K3_DOS],[.2,K3_SAISIE],[.32,K3_SAISIE]];
  H.forEach((T,i)=>{const F=i%2?K3_FRAPPE2:K3_FRAPPE;ks.push([T-.14,K3_ARME,i?'l':'o'],[T,F,'i'],[T+.14,F])});
  ks.push([H[H.length-1]+.5,K3_ARME]);
  return {...k3keys(q,ks)};
}
const K3_BSOL={...K3_DOS,s:0,off:[-60,60],tx:-150,ty:-40,lean:-.1};   /* boule au sol devant lui (contre de la boule) */
function col3Whip(a){
  /* il décroche la boule de sa bandoulière, la fait tournoyer au-dessus de lui, puis la lance ; elle rebondit et revient à la bandoulière.
     Temps canonique : le coup tombe à .75 (recalé par aq en Difficile, comme l'ancienne pose). */
  const q=DIFF.hard?aq(a,'whip',.75):a.pt,D=K3_DOS,TX=(PX+6-(R.bx+C3X))/C3,TY=-72/C3;
  const tirer={...D,lean:.16,off:[34,-74],tx:46,ty:-300,s:0},jet={...D,lean:-.3,drop:10,off:[-120,20],tx:TX,ty:TY,s:0,dN:-20};
  /* lancer paré, contre à suivre (ni enchaînement ni rage) : la boule retombe devant lui et y reste, le rayon du sceptre viendra la cueillir */
  const pare=a.miss===0&&!a.ult&&!(a.chain&&a.chain.length)&&q>=.75;
  const o={...k3keys(q,[[0,{...D,s:1}],[.15,{...D,s:0,off:[-40,10],tx:-90,ty:-110}],[.45,tirer],[.75,jet],[1,{...jet,off:[-60,60],tx:-100,ty:-250,lean:-.1}],[1.25,pare?K3_BSOL:{...D,s:1}]])};
  if(q>.1&&q<.5){const an=(q-.1)*15,k=k3bump(q,.12,.45,.08);o.tx=k3l(o.tx,30+Math.cos(an)*130,k);o.ty=k3l(o.ty,-285+Math.sin(an)*46,k)}
  if(q>=.45&&q<.76){const u=k3ez((q-.45)/.3);o.tx=k3l(46,TX,u);o.ty=k3l(-300,TY,u)-90*Math.sin(u*Math.PI)}
  if(q>=.75&&q<1){const u=k3ez((q-.75)/.25);o.tx=k3l(TX,-100,u);o.ty=k3l(TY,-250,u)-50*Math.sin(u*Math.PI)}
  o.heat=q>.1&&q<.8?1:0;
  return o;
}
const col3BreathQ=a=>(a.hq||a.cf!=null)?aq(a,'breath',1.0):a.pt;
function col3Breath(a){
  const q=col3BreathQ(a),D=K3_DOS,asp={...D,lean:.2,tete:.3,off:[-40,70]},cra={...D,lean:-.24,tete:-.16,jaw:12,off:[-84,60],nn:[20,-10]};
  return {...k3keys(q,[[0,D],[.4,asp],[.65,cra],[1.4,cra],[1.9,D]])};
}
function col3Claws(a){
  /* griffes sorties, il avance d'un pas, lève la patte puis tranche : une levée juste avant chaque coup */
  const t=a.t,C=a.hits.filter(h=>h.k==='claw').map(h=>h.at),C0=C[0],Cl=C[C.length-1],D=K3_DOS,
    leve={...D,lean:.2,off:[14,-100],nn:[-34,-214],tete:.1,jaw:8},coupe={...D,lean:-.38,drop:16,off:[-128,50],nn:[-158,-34],tete:-.12,jaw:12};
  const ks=[[0,D]];C.forEach(T=>ks.push([T-.25,leve],[T,coupe]));ks.push([Cl+.45,{...D,lean:-.1,off:[-90,60],nn:[-50,10]}]);
  const o={...k3keys(t,ks)};
  o.dx=-168*k3val(t,[[0,0],[C0-.25,0],[C0,1],[Cl+.2,1],[Cl+.5,0]]);
  o.griffe=k3val(t,[[0,0],[C0-.62,0],[C0-.46,1.3],[C0-.35,1],[Cl+.35,1],[Cl+.5,0]]);
  o.yeux=.25+.6*k3bump(t,C0-.6,Cl+.2,.12);
  return o;
}
function col3Waves(a){
  const W=a.hits.filter(h=>h.k==='wave').map(h=>h.at-(a.off||0)),base={...K3_DOS,off:[-30,62],nn:[44,-44]};
  return {...k3keys(a.pt,[[0,K3_DOS],[W[0]-.65,base],[W[W.length-1]+.2,base],[W[W.length-1]+.5,K3_DOS]])};
}
/* battement des ailes à chaque tornade (superposé à toute pose) : le buste se renverse ailes levées et plonge au coup d'aile */
function col3WaveFlap(a){
  const W=a.hits.filter(h=>h.k==='wave');if(!W.length)return null;
  const t=a.t,first=W[0].at,last=W[W.length-1].at;let w=0;
  W.forEach(h=>{const v=k3val(t-h.at,[[-.91,0],[-.68,-1],[-.47,1.1],[-.25,0]]);if(Math.abs(v)>Math.abs(w))w=v});
  const act=k3bump(t,first-.95,last+.15,.25);
  return {wa:w*.3,ws:1+.4*act,lean:.16*Math.max(0,-w)-.2*Math.max(0,w),tete:-.1*act,jaw:10*act,drop:8*Math.max(0,w)};
}
function col3Charge(a){
  /* il gratte la pierre, court (vraie course : jambes, bras), pied levé haut puis écrasé ; 
     Sa position vient de R.bx (chargeX) : seuls les membres bougent ici. */
  const q=a.pt,off=a.off||0,D=K3_DOS,m=COL3.m;
  const PREP={...D,lean:-.18,drop:14,off:[-30,86],nn:[26,6],tete:-.2,jaw:7},CORS={...D,lean:-.42,drop:6,tete:-.24,jaw:12,sx:1.04},DOSUP={...D,lean:.05},
    REAR={...D,lean:.2,off:[-90,20],nn:[10,-60],tete:.1},SLAM={...D,lean:-.2,drop:18,off:[-96,60],nn:[-30,0]},
    PRESSE={...D,lean:-.27,drop:23,plie:.3,off:[-98,70],nn:[-34,10],tete:-.18,jaw:8,yeux:.8},LEVE={...D,lean:.2,off:[-94,-6],nn:[34,-78],tete:.3,jaw:15,sx:1.05,yeux:1},GY=DYN_T.geyser;   /* pied enfoncé, il pousse la braise sous les dalles ; bras levés quand la colonne jaillit */
  const winds=[[0,.35]],runs=[[.35,1.02]];
  const hq=k=>a.hits.filter(h=>h.k===k).map(h=>h.at-off),stomps=hq('stomp'),gey=hq('geyser'),sl=stomps.map(x=>x-.34);
  gey.forEach(g=>{if(!stomps.some(s=>g-s>0&&g-s<1))sl.push(g-.34)});sl.sort((x,y)=>x-y);
  const pr=[],ev=[...winds.map(w=>[w[0],'w',w]),...runs.map(r=>[r[0],'r',r]),...sl.map(s=>[s-.3,'s',s])].sort((x,y)=>x[0]-y[0]),ks=[[0,D]];let last=0;
  ev.forEach(([,k,v])=>{
    if(k==='w'){ks.push([Math.max(last+.05,v[0]+.1),PREP],[v[1],PREP]);last=v[1]}
    else if(k==='r'){ks.push([Math.max(last+.05,v[0]+.08),CORS],[v[1],CORS]);last=v[1]}
    else{const g=GY.k>0?gey.find(g=>g-v>.2&&g-v<1.4):null;ks.push([Math.max(last+.08,v-.3),REAR],[v,SLAM]);
      if(g!=null){ks.push([Math.min(v+.3,g-GY.avant-.05),PRESSE],[g-GY.avant,PRESSE],[g+GY.apres,LEVE],[g+GY.tenue,LEVE]);last=g+GY.tenue;pr.push([v,g])}
      else{ks.push([v+.35,DOSUP]);last=v+.35}}
  });
  const o={...k3keys(q,ks)};
  /* il pousse : le buste et les mains tremblent de plus en plus jusqu'au geyser */
  pr.forEach(([v,g])=>{if(q>v&&q<g&&!reduce){const u=(q-v)/(g-v),s=Math.sin(q*46)*GY.tremble*u;o.off=[o.off[0]+s,o.off[1]];o.nn=[o.nn[0]-s,o.nn[1]];o.drop+=Math.abs(s)*.5}});
  /* il gratte la pierre avant de partir */
  winds.forEach(w=>{if(q>w[0]+.05&&q<w[1]){const s=Math.sin((q-w[0])*21);o.na=.3*s;o.nl=Math.max(0,s)*26}});
  /* course : jambes et bras en opposition, le buste rebondit */
  let court=0,rs=0;runs.forEach(([r0,r1])=>{const c=k3bump(q,r0+.08,r1,.08);if(c>court){court=c;rs=r0+.08}});
  if(court>0){const p=(q-rs)*K3TAU*2.9,s=Math.sin(p),cs=Math.cos(p);
    o.na=.62*s*court;o.fa=-.62*s*court;o.nl=Math.max(0,cs)*52*court;o.fl=Math.max(0,-cs)*52*court;o.drop+=(Math.abs(cs)*-13+9)*court;
    o.off=[k3l(o.off[0],-66+92*s,court),k3l(o.off[1],52-34*cs,court)];o.nn=[k3l(o.nn[0],-70-92*s,court),k3l(o.nn[1],-52+34*cs,court)]}
  /* recul à petits pas après le choc (Normal : il revient à sa place) */
  {const bk=k3bump(q,1.02,1.5,.08);if(bk>0){const p=(q-1.02)*K3TAU*2.2,s=Math.sin(p),cs=Math.cos(p);o.na+=.25*s*bk;o.fa-=.25*s*bk;o.nl+=Math.max(0,cs)*14*bk;o.fl+=Math.max(0,-cs)*14*bk}}
  /* le pied levé très haut, puis écrasé */
  sl.forEach(T=>{const lev=k3val(q,[[T-.36,0],[T-.14,1],[T-.06,1],[T,0]]);o.nl+=96*lev;o.na+=.42*lev});
  m.court=court;m.winds=winds;m.runs=runs;m.sl=sl;m.q=q;
  return o;
}
/* ===== rage : coup de queue en pivot (maquette validée colosse-queue-onde.js, 27/11) =====
   Coups 'blast' avec flap (espacés de .65 s, 1 à 3) : il se ramasse, se retourne en passant face à nous (Q3D, dessin dans COLOSSE) et frappe avec sa vraie queue,
   ras du sol puis de haut en bas, en alternance ; après le dernier il se retourne et retombe lourdement. Tout est calé sur les impacts (F). */
const Q3T={gath:.16,piv:.26,lead:.21,back:.18,piv2:.26};   /* ramassé, pivot, fin du pivot avant le 1er impact, départ du retour après le dernier, retour */
/* queue retournée : repère de pose, x positif = vers le Veilleur (le corps est en miroir) ; A = ras du sol, B = de haut en bas */
const Q3F=[[40,-120],[80,10],[10,10],[-80,-30]],
  Q3A=[[-.33,[[40,-130],[-120,-110],[-180,-180],[-170,-250]]],[-.17,[[40,-110],[-110,-30],[-170,-20],[-215,-60]]],[0,[[40,-110],[110,40],[220,20],[305,-44]],1],[.19,[[40,-130],[130,-60],[170,-110],[215,-170]]]],
  Q3B=[[-.45,[[40,-150],[-40,-240],[-90,-330],[-30,-390]]],[-.2,[[40,-160],[20,-330],[90,-430],[150,-390]]],[0,[[40,-180],[170,-300],[270,-210],[302,-62]],1],[.2,[[40,-130],[150,-110],[250,10],[270,-10]]]];
function col3QZ(a){
  const F=a.hits.filter(h=>h.flap).map(h=>h.at);if(!F.length)return null;
  const P1=F[0]-Q3T.lead,P0=P1-Q3T.piv,HL=F[F.length-1],R0=HL+Q3T.back,R1=R0+Q3T.piv2;
  const ks=[[P1,Q3A[0][1]]];
  F.forEach((H,i)=>{const K=i%2?Q3B:Q3A;K.forEach(([d,p,imp])=>{if(i===0&&d<-.3)return;ks.push([H+(i===0&&d<0?Math.max(d,-.12):d),p,imp])})});
  ks.push([R0+.08,Q3F]);
  return {F,P0,P1,HL,R0,R1,s0:P0-Q3T.gath,ks};
}
/* points de la queue retournée à l'instant t ; fx : facteur qui pose la pointe sur la garde au moment de l'impact */
function col3QPts(Z,t,fx){const K=Z.ks;let P=K[K.length-1][1];
  if(t<=K[0][0])P=K[0][1];else for(let i=1;i<K.length;i++)if(t<=K[i][0]){let u=k3cl((t-K[i-1][0])/(K[i][0]-K[i-1][0]));u=K[i][2]?u*u:k3ez(u);P=K[i-1][1].map((p,j)=>[k3l(p[0],K[i][1][j][0],u),k3l(p[1],K[i][1][j][1],u)]);break}
  return P.map((p,i)=>i?[p[0]*fx,p[1]]:p)}
const col3QFx=x0=>{const a=R.atk;let k=0;if(a)a.hits.forEach(h=>{if(h.flap)k=Math.max(k,allonge3(h))});return Math.max(.6,(x0-(GUARD[0]+4)+RATE3.queue*k)/C3/304)};
/* ---- demi-tour du coup de queue, face à nous : début et durée de chaque pièce, en s ; d = 0 au début du pivot (Z.P0 à l'aller, Z.R0 au retour). Les impacts ne bougent pas. ---- */
const Q3D={tete:[-.12,.25],buste:[-.05,.27],bassin:[0,.26],pied1:[0,.15],pied2:[.1,.16],leve:34,ailes:.0123,ouvre:.3,fin:.3};
const q3u=(t,d,[a,l])=>{const u=k3cl((t-d-a)/l);return .45*u+.55*u*u*(3-2*u)};
/* a de chaque pièce : -1 trois quarts gauche, 1 trois quarts droit ; le pied vers lequel il tourne part d'abord, les genoux s'ouvrent */
function col3Tour(Z,t){const f=(k,k2)=>-1+2*(q3u(t,Z.P0,Q3D[k])-q3u(t,Z.R0,Q3D[k2||k])),pied=(k,k2)=>{const a=f(k,k2),b=Math.sin(Math.PI*(a+1)/2);return{a,x:0,y:Q3D.leve*b}};
  const b=f('buste'),e=.012,v=(q3u(t+e,Z.P0,Q3D.buste)-q3u(t-e,Z.P0,Q3D.buste)-q3u(t+e,Z.R0,Q3D.buste)+q3u(t-e,Z.R0,Q3D.buste))/e;
  return{h:f('tete'),b,s:f('bassin'),fr:pied('pied2','pied1'),fl:pied('pied1','pied2'),v}}
/* la queue, à l'écran : elle reste en arrière pendant qu'il tourne, puis passe derrière lui et claque à l'impact ; au retour elle suit le bassin */
function col3TourQ(Z,t,x0,lean,A){const M=P=>P.map(p=>[-p[0],p[1]]),R0=[[30,-130],[30+(120-lean*40)*.82,-56],[103.8,18],[195.6,-26]],mx=(A,B,u)=>A.map((p,i)=>[k3l(p[0],B[i][0],u),k3l(p[1],B[i][1],u)]),fx=col3QFx(x0),S0=Z.P0-Q3T.gath;
  if(t<Z.P1){const D1=[[30,-130],[150,-110],[190,-92],[205,-190]],A=M(col3QPts(Z,Z.P1,fx)),u=k3ez((t-S0)/Q3T.gath),w=k3ez((t-Z.P0)/(Z.P1-Z.P0));return mx(mx(R0,D1,u),A,w)}
  if(t<Z.R0)return M(col3QPts(Z,t,fx));
  A=A||M(col3QPts(Z,Z.R0,fx));const u=k3ez((t-Z.R0-.02)/.27),C=[[0,-128],[10,-60],[20,-4],[30,-46]];return u<.5?mx(A,C,u*2):mx(C,R0,u*2-1)}
/* attaque interrompue ou finie en plein demi-tour : il revient de là où il est (l : dernière pose, d : temps écoulé depuis) */
function col3TourFin(l,d){const t=l.tz+d,Z={...l.Z,R0:Math.min(l.Z.R0,l.tz)};if(t>Z.R0+Q3D.fin)return null;
  const T=col3Tour(Z,t);T.q=l.tz>l.Z.R0?col3TourQ(Z,t,R.bx+C3X,0):col3TourQ(Z,t,R.bx+C3X,0,l.tour.q);return T}
function col3Queue(a,base,ob){
  const Z=col3QZ(a);if(!Z||COL3.f.flip)return null;
  const t=a.t;if(t<Z.s0)return null;
  const D=K3_DOS,ram={...D,lean:.14,plie:.65,drop:10,sx:.96,off:[-100,40],nn:[40,-20],tete:.12},tou={...D,lean:-.2,plie:.45,drop:8,off:[-90,10],nn:[-10,-70],tete:-.1,jaw:9},
    hau={...D,lean:.1,plie:.2,off:[-80,0],nn:[20,-90],jaw:6},cou={...D,lean:-.34,plie:.8,drop:20,off:[-110,70],nn:[-30,10],tete:-.14,jaw:13},atr={...D,plie:.9,drop:22,lean:-.1};
  const ks=[[Z.P0,ram],[Z.P1,tou]];
  Z.F.forEach((H,i)=>{if(i%2)ks.push([H-.38,hau],[H-.2,hau]);else if(i)ks.push([H-.3,tou]);ks.push([H,cou,'i'],[H+.18,cou])});
  ks.push([Z.R0+.06,ram],[Z.R1,atr,'i'],[Z.R1+.4,D]);
  let o=k3keys(t,ks);const w=k3ez((t-Z.s0)/Q3T.gath);if(w<1)o=k3mix(base,o,w);
  o={...o,wa:ob.wa,ws:ob.ws};
  /* petits élans du corps : il recule en se ramassant, se jette vers le Veilleur à chaque impact */
  o.dx=(o.dx||0)*(1-w)+12*k3bump(t,Z.s0,Z.P0+.1,.1)-Z.F.reduce((m,H)=>m+12*k3val(t-H,[[-.2,0],[0,1],[.3,0]]),0);
  /* demi-tour : pièce par pièce (col3Tour) ; avant lui, la queue se dresse */
  const x0=R.bx+C3X+o.dx;o.tour=null;o.qP=null;o.nl=o.fl=0;
  if(t<=Z.P0+Q3D.tete[0])o.qP=col3TourQ(Z,t,x0,o.lean);
  else if(t<Z.R0+Q3D.fin){const T=o.tour=col3Tour(Z,t);T.q=col3TourQ(Z,t,x0,o.lean);o.tz=t;o.fl=T.fr.y;o.nl=T.fl.y}
  o.Z=Z;return o;
}
/* le feu de la queue, dans le monde : de son dernier tiers à la pointe, chaque point un peu en retard sur la pièce ; rien tant qu'elle est derrière lui */
const Q3FEU={bout:.5,retard:.012,n:12,corps:70};
function col3QFeu(Z,t,x0){const L=[];for(let j=0;j<=Q3FEU.n;j++){const v=j/Q3FEU.n,s=1-Q3FEU.bout*(1-v),P=col3QPts(Z,t-Q3FEU.retard*(1-v),col3QFx(x0)),a=1-s,q=i=>a*a*a*P[0][i]+3*a*a*s*P[1][i]+3*a*s*s*P[2][i]+s*s*s*P[3][i],X=q(0)*C3;if(X>Q3FEU.corps)L.push([x0-X,DECK+q(1)*C3])}return L}
/* ===== onde de flammes (maquette validée) : il aspire le feu, abat ses poings, la vague court sur les dalles jusqu'à la garde =====
   Coups 'blast' sans flap (et pré-coups des ultimes). Temps de la maquette m : aspiration .25, poings abattus 1.65 (IMP), vague à la garde 2.1 (VG) = l'impact du jeu.
   Préparation raccourcie quand le coup précédent est proche (trajet de la vague raccourci sous 1,2 s de marge). */
const ONDE={imp:1.65,vg:2.1,prep:1.4,trav:.45,full:1.85};
function col3OndeM(a,h){
  let prev=0;for(const x of a.hits){if(x===h)break;prev=x.at}
  const A=Math.min(ONDE.full,h.at-prev-.05),tr=A>=1.2?ONDE.trav:Math.max(.22,A*.38),Lp=Math.max(.1,A-tr),d=a.t-h.at;
  return d>=0?ONDE.vg+d:d>=-tr?ONDE.vg+d*(ONDE.vg-ONDE.imp)/tr:ONDE.imp+(d+tr)*ONDE.prep/Lp;
}
const col3IsOnde=(a,h)=>h.k==='blast'&&!h.flap&&true;
function col3Onde(a){
  let h=null,m=-9,pn=false;
  for(const x of a.hits){if(!col3IsOnde(a,x))continue;const mm=col3OndeM(a,x);if(mm>=.15&&mm<3.3){pn=h!=null&&m>=ONDE.imp;h=x;m=mm}}   /* le dernier coup entamé ; s'il suit un coup déjà abattu, il repart de la pose basse */
  if(!h)return null;
  const D=K3_DOS,haut={...D,lean:.22,plie:0,sx:.95,off:[-20,-110],nn:[-60,-230],tete:.28,jaw:12},bas={...D,lean:-.46,plie:1,drop:30,sx:1.06,off:[-118,150],nn:[-118,92],tete:-.1,jaw:15};
  const o={...k3keys(m,[[0,pn?bas:D],[.3,{...D,plie:.5,drop:8,lean:-.12,off:[-40,80]}],[1.1,haut],[1.45,haut],[ONDE.imp,bas,'i'],[2.5,bas],[3.3,D]])};
  o.wa=-.3*k3bump(m,1,1.45)+.35*k3bump(m,ONDE.imp,2,.08);o.ws=1+.28*k3bump(m,.8,1.6);o.yeux=.5+.5*k3bump(m,.3,1.9);
  o.m=m;
  if(!reduce&&m>.3&&m<1.45)o.dx=Math.sin(R.time*60)*3*k3ez((m-.3)/1);   /* il tremble en aspirant le feu */
  return o;
}
/* pose d'après l'ancienne pose (mains, rugissement, entrée, chute) : attaques absentes de la maquette, mêmes mains qu'avant */
function col3Fb(ob){
  const loc=h=>[h[0]-ob.x,h[1]-DECK];
  const h0=loc(ob.hands[0]),h1=loc(ob.hands[1]);
  const o={...K3_DOS,off:[-62+(h0[0]+128)/C3,92+(h0[1]+66)/C3],nn:[(h1[0]-128)/C3,(h1[1]+66)/C3],lean:ob.lean,jaw:ob.jaw,wa:ob.wa,ws:ob.ws,yeux:ob.jaw>8?.6:.25,warm:ob.warm};
  return o;
}
/* préchauffage (entrée de la phase III) : chaque pose du marteau, de la boule, du demi-tour et les effets des coups sont dessinés une fois,
   quasi invisibles, À LA TAILLE ET À LA PLACE DU JEU (une pose par image pendant l'entrée, derrière le Colosse qui se pose) : le premier coup ne paie plus ni l'envoi
   des calques au processeur graphique ni la compilation du dessin à cette échelle (un dessin réduit ne suffit pas : le marteau figeait le jeu au premier combo). */
const COL3_WARM=[
  ...[K3_ARME,K3_FRAPPE,K3_FRAPPE2,K3_DOS].map(o=>({o})),
  {o:{...K3_DOS,s:0,tx:46,ty:-300}},                       /* boule au bout de sa chaîne */
  ...[0,1,2,3,4,5,6,7,8,9].map(tv=>({tv})),...[-.75,-.5,-.25,0,.25,.5,.75,1].map(ta=>({o:K3_DOS,ta})),   /* demi-tour du coup de queue : une vue peinte par image, puis chaque pose */
  {fx:1},{fx:2},{o:{...K3_SONNE,flash:.02}},{o:K3_DOS,brise:1}];   /* effets du lot 2 ; teinte (calque de teinte créé ici, pas en combat) ; corne et enclume brisées */
/* sous le texte de la phase : tout, une pièce à la fois ; l'entrée n'a plus rien à cuire (elle reste le secours, une pièce par image, si le texte a été passé avant) */
const col3Chauffe=()=>{COL3.warm=0;return COL3_WARM.map((_,i)=>()=>{if(COL3.warm>i)return;const r=R;if(!R)R={bx:BX,time:0};COL3.warm=i;try{LB.prep.sans(ctx,()=>{ctx.setTransform(dpr,0,0,dpr,0,0);col3Warm(ctx)})}catch(e){COL3.warm=i;throw e}finally{R=r}})};
function col3Warm(c){
  const i=COL3.warm|0;if(i>=COL3_WARM.length)return;COL3.warm=i+1;
  const w=COL3_WARM[i];if(w.tv!=null){COLOSSE.cuireTour(w.tv);return}
  c.save();c.globalAlpha=.01;
  if(w.fx){const x=R.bx-200,tm=R.time;   /* effets : jet, vague, éclats, traînée de la queue */
    COLFX.jet(c,[x,DECK-220],[PX+110,DECK-80],58,tm,1);k3vague(c,x,PX+122,.6,-1,tm);k3contact(c,[PX+118,DECK-62],.05,96,63);k3fente(c,x,PX+122,1,1);
    if(w.fx===2){const p=[x,DECK-260],L=[PX+104,DECK-88];k3foudre(c,.1,p);k3ondesCloche(c,.3,p,1);k3acouphene(c,p,1,tm);k3cometes(c,L,-.3,0,p,tm);k3rayon(c,L,p,.3,1);k3solFendu(c,x,.2,1);k3orage(c,tm,1);k3corne(c,x,DECK,1)}
    else{k3sillage(c,[[x,DECK-200],[x-60,DECK-120],[x-120,DECK-70],[x-180,DECK-50]],1);k3aspire(c,[x+120,DECK-200],.8,tm)}}
  else{const o=w.o;c.translate(R.bx+C3X,DECK);c.scale(C3,C3);const pd={a:w.ta,y:0};
    COLOSSE.draw(c,{tour:w.ta==null?null:{h:w.ta,b:w.ta,s:w.ta,fr:pd,fl:pd,v:0,q:[[30,-130],[120,-60],[104,18],[196,-26]]},brise:!!w.brise,enclume:!!w.brise,flash:o.flash||0,lean:o.lean,drop:o.drop,sx:o.sx,dF:o.dF,dN:o.dN,off:o.off,nn:o.nn,plie:0,tete:0,jaw:0,t:0,warm:1,eyes:.25,legs:{f:[0,0,0],n:[0,0,0]},
      tip:[o.tx,o.ty],heat:0,sag:20,ham:{P:o.P,a:o.a,g:o.g,wN:o.wN,wF:o.wF,s:o.s,r:o.r}})}
  c.restore();
}
/* mouvements de vie : respiration, poids qui passe d'une épaule à l'autre, mains qui flottent, tête qui cherche, yeux qui palpitent */
function col3Life(o,t){
  if(reduce)return;
  const s=Math.sin;
  o.lean+=.01*s(t*.7);o.sx+=.006*s(t*2.2);o.dF+=2*s(t*.9);o.dN+=2*s(t*.9+1.3);
  o.off=[o.off[0]+2*s(t*1.3),o.off[1]+3*s(t*1.7+1)];o.nn=[o.nn[0]+2*s(t*1.1+2),o.nn[1]+3*s(t*1.5)];
  o.tete+=.06*s(t*.8)+.03*s(t*2.3);o.jaw+=Math.max(0,s(t*2.2))*2.5;o.yeux+=.06*s(t*3.1);o.wa+=.05*s(t*1.3);
}
/* ===== grêle de braise, chute de pierres et boule de feu, cri (maquette validée clocher-pluie.js, 28/11) =====
   Poses calées sur les coups du jeu en temps de pose (a.pt, h.at - a.off ; ). Seuls les coups ice, rock et fall comptent :
   le cri et les coups de queue d'une rage gardent leur propre pose, et la fin de l'attaque ne les compte pas. */
const K3_PLUIE=['ice','rock','fall'];
const col3PluieA=a=>!!a&&(a.kind==='avalanche'||a.kind==='rocks');
const col3PluieH=a=>a.hits.filter(h=>K3_PLUIE.includes(h.k));
const k3keysL=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0])return k3mix(K[i-1][1],K[i][1],k3ez((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1]};
const K3_APPEL={...K3_DOS,lean:.24,tete:.46,jaw:16,off:[-96,34],nn:[52,-70],sx:1.07,yeux:1,ws:1.34,wa:-.35},   /* il appelle le feu au ciel */
  K3_INSPIRE={...K3_DOS,lean:-.2,drop:18,tete:-.18,jaw:3,off:[-40,60],nn:[-20,10],ws:.92},
  K3_PLONGE={...K3_DOS,lean:-.46,drop:30,plie:.7,tete:-.22,off:[-118,150],nn:[-196,62],jaw:6,yeux:.6},   /* il arrache un bloc du dallage */
  K3_HAUT={...K3_DOS,lean:.24,tete:.14,off:[8,-118],nn:[-56,-222],jaw:12,yeux:.8,ws:1.2},                   /* le bloc hissé à deux mains */
  K3_JETTE={...K3_DOS,lean:-.36,drop:14,tete:-.1,off:[-150,6],nn:[-218,-92],jaw:9,yeux:.8},
  K3_ARC={...K3_DOS,lean:-.34,drop:26,plie:.55,tete:-.3,jaw:5,off:[-70,96],nn:[-34,26],yeux:.9,ws:.9},       /* il se ramasse avant le cri */
  K3_CRIP={...K3_DOS,lean:-.2,drop:10,tete:.06,jaw:17,off:[-116,10],nn:[66,-40],sx:1.08,yeux:1,ws:1.42,wa:-.5};
function col3Pluie(a){
  const q=a.pt,off=a.off||0,H=col3PluieH(a),D=K3_DOS;if(!H.length)return null;
  const fin=H[H.length-1].at-off;let o;
  if(a.kind==='avalanche')o=k3keysL(q,[[0,D],[.14,K3_INSPIRE],[.36,K3_APPEL],[fin-.15,K3_APPEL],[fin+.45,D]]);
  else if(a.kind==='rocks'){const K=[[0,D]];H.forEach(h=>{const at=h.at-off;
      K.push([at-.82,K3_PLONGE],[at-.72,K3_PLONGE],[at-.52,K3_HAUT],[at-.45,K3_HAUT],[at-.3,K3_JETTE],[at-.14,K3_JETTE])});
    K.push([fin+.45,D]);o=k3keysL(q,K)}
  else{o=k3keysL(q,[[0,D],[.12,K3_ARC],[.24,K3_ARC],[.38,K3_CRIP],[fin-.1,K3_CRIP],[fin+.45,D]]);
    const cri=k3bump(q,.32,fin,.14);if(!reduce&&cri>0){o.dx=(o.dx||0)+Math.sin(R.time*61)*3.5*cri;o.tete+=Math.sin(R.time*37)*.05*cri}}   /* la voix le secoue */
  return o;
}
/* bombe de braise (Difficile, BOMBE) : geste propre, sans feu craché ; il plonge la main proche dans son poitrail, en arrache le cœur de braise,
   arme le bras au-dessus de l'épaule (l'autre main vise) et le lance en cloche, tout le buste suit ; il reprend la pose du sort en cours */
const K3B_POI={...K3_DOS,lean:.1,tete:.16,jaw:2,yeux:.8,off:[-74,64],nn:[-126,-72]},
  K3B_TIRE={...K3_DOS,lean:.18,tete:.06,jaw:3,yeux:1,off:[-96,44],nn:[-30,-70],sx:1.02},
  K3B_ARME={...K3_DOS,lean:.3,drop:4,tete:-.04,jaw:3,yeux:1,off:[-160,-14],nn:[52,-250],sx:1.05,ws:1.14,wa:-.12},
  K3B_LANCE={...K3_DOS,lean:-.4,drop:18,tete:-.12,jaw:5,yeux:1,off:[-20,96],nn:[-262,-150],sx:1.03};
function col3Bombe(a,o){const h=a.hits.find(x=>x.k==='bomb');if(!h)return o;
  const r=a.t-h.at,T=bombeT();if(r<T.t0)return o;
  const g=k3keys(r,[[T.t0,o||K3_DOS],[T.t1,K3B_POI],[T.t1+.05,K3B_POI],[T.t2,K3B_TIRE],[T.t3,K3B_ARME,'o'],[T.t3+.04,K3B_ARME],[T.t4,K3B_LANCE,'i'],[T.t4+.2,K3B_LANCE],[T.t4+.65,K3_DOS]]);
  if(!reduce&&r>T.t3-.1&&r<T.t3+.04)g.dx=(g.dx||0)+Math.sin(R.time*50)*2;   /* il bande le bras */
  return g}
function col3Atk(a){return a.pt<0?null:col3Bombe(a,col3AtkSort(a))}
function col3AtkSort(a){
  const q=a.pt,K=(a.cf!=null&&q>=a.cf)?'breath':a.kind;
  if(K==='charge')return col3Charge(a);
  if(K==='greatsword'||K==='sword2')return col3Hammer(a);
  if(K==='whip')return col3Whip(a);
  if(K==='breath')return col3Breath(a);
  if(a.kind==='claws')return col3Claws(a);
  if(a.kind==='waves')return col3Waves(a);
  if(col3PluieA(a))return col3Pluie(a);
  return null;
}
/* pose finale du Colosse pour cette image : { o: paramètres COLOSSE, ported: pose de la maquette } */
function col3Pose(ob){
  const a=R.atk,t=R.time;
  COL3.m={};
  if(COL3.jeu!==R||t<COL3.lastT||(COL3.foudre1!=null&&t<COL3.foudre1)){COL3.jeu=R;COL3.last=null;COL3.lastT=-9;COL3.cs=null;COL3.foudre1=null;COL3.rf=0;COL3.rfT=-9;COL3.atk=null;COL3.ko=0;COL3.hp=null;COL3.ep=null}   /* nouvelle partie (Réessayer) : l'horloge repart de 0, on oublie la dernière pose, le contre, la rage et l'enclume brisée de la partie précédente */
  col3Suivi(a);
  const fb=col3Fb(ob);
  let po=a?col3Atk(a):null;
  const idle=!a&&R.mode==='play'&&R.boss.s!=='heal'&&R.boss.s!=='dead';
  if(idle)col3Life(fb,t);
  let rk=0;
  if(a)a.hits.forEach(h=>{if(h.pre)rk=Math.max(rk,k3cl(a.t/.5)*(1-k3ez((a.t-h.at-.15)/.5)))});   /* le rugissement avant une rage : mains levées, gueule ouverte */
  let o;
  const cp=!a?col3Contre(fb):null;COL3.occupe=!!cp;   /* contre et coup encaissé : poses de la maquette (scènes 1 à 8) */
  if(po){COL3.last=po;COL3.lastT=t;o=rk>.02?k3mix(po,col3Cri(fb,a),rk):po}
  else if(cp){o=cp;COL3.last=cp;COL3.lastT=t;po=cp}
  else if(!a&&COL3.last&&R.mode==='play'&&t>=COL3.lastT&&t-COL3.lastT<.5){o=k3mix(COL3.last,fb,k3ez((t-COL3.lastT)/.45));if(COL3.last.tour)o.tour=col3TourFin(COL3.last,t-COL3.lastT)}   /* fin d'attaque : retour doux à la garde */
  else o=fb;
  if(po&&!(a&&(a.hits.some(h=>h.k==='wave')||(col3PluieA(a)&&a.pt>=0)))){o.wa=ob.wa;o.ws=ob.ws}   /* grêle, pierres et cri : les ailes de la maquette */
  const on=a?col3Onde(a):null;
  if(on){const pw=po?k3ez((on.m-2.25)/.35):0;o=rk>.02?k3mix(on,col3Cri(fb,a),rk*.35):on;if(pw>0)o=k3mix(o,po,pw);COL3.last=o;COL3.lastT=t;po=o}   /* l'attaque qui suit reprend la main en douceur */   /* onde de flammes : il aspire le feu, abat ses poings */
  const qz=a?col3Queue(a,o,ob):null;
  if(qz){o=qz;COL3.last=qz;COL3.lastT=t;po=qz}   /* coup de queue en pivot (rage) */
  const wv=a?col3WaveFlap(a):null;
  if(wv){o.wa=wv.wa;o.ws=wv.ws;o.lean+=wv.lean;o.tete+=wv.tete;o.jaw=Math.max(o.jaw,wv.jaw);o.drop+=wv.drop}
  /* rage : fissures de braise et flammes, de son cri jusqu'à la foudre (scènes 7 et 8) */
  const rf=col3RageF(a);
  if(rf>0){o.rage=Math.max(o.rage||0,rf);o.flm=Math.max(o.flm||0,rf*(col3CriA(a)?k3ez((a.t-CN3.rage.cri)/.25)*(1-.45*k3ez((a.t-CN3.rage.cri-.75)/.6)):.55*(1-.55*(COL3.ko||0))));if(rf>.5&&col3CriA(a))o.yeux=Math.max(o.yeux,1)}
  if(col3CriA(a)&&rk>0)o.plie=(o.plie||0)+.5*k3ez(a.t/.5)*(1-k3ez((a.t-.45)/.15));   /* il se ramasse avant le cri */
  if(a&&po)o=col3Rate(a,{...o});
  o.ported=!!po;
  return o;
}
/* ===== lot 2 : contres, cri de rage, ailes rongées, corne brisée (maquette validée colosse-clocher.js, scènes 1 à 9) =====
   Les instants viennent du jeu : R_CN (40-p3-logic.js) pour le coup porté et la cloche, R.dizzy pour la fin du KO, R.hornAt pour la corne. */
const CN3={
  charge:.45,                 /* la lanterne se charge, avant le coup (s) */
  rayon:.07,rayonD:.46,       /* le rayon part avant le coup, durée (s) */
  boule:.35,                  /* boule enchaînée : le rayon la cueille, avant le coup (s) */
  comete:.5,                  /* départ des comètes avant le coup (s) */
  apres:{plant:1.3,whip:1.55,bat:1.2,bolt:2.2},   /* pose après le coup, retour à la garde compris (s) */
  ko:{in:.22,out:.35,foudre:.12},                 /* KO auditif : entrée, sortie ; contre de rage : après la cloche (s) */
  foudre2:.2,                 /* seconde foudre (cœur) après la première (tête) */
  ronge:.12,tombe:[.9,.9],    /* ailes rongées juste après la foudre qui le ramène à la vie (depuis R.wdAt) ; elles retombent (départ, durée) */
  feinte:{arme:.3,mi:.55,recul:.25},   /* marteau : faux coup (armé avant le coup, part de l'élan atteinte au coup, recul sous le rayon) */
  rage1:.12,                  /* la rage s'éteint après la foudre (s) */
  enclume:.1,                 /* la grande enclume de l'épaule cède après la première foudre (s) */
  brise:.08,chute:.68,sol:2.4,/* corne et enclume : brisées après la foudre, chute, restent au sol puis s'effacent (s) */
  rage:{in:.9,cri:.5,out:.4}  /* fissures de rage (montée), éclat du cri (instant du rugissement), extinction après un échec (s) */
};
const col3CriA=a=>!!(a&&a.ult&&a.hits.some(h=>h.pre));   /* attaque de rage qui commence par le cri (les attaques enchaînées gardent la rage, sans nouveau cri) */
const col3Cri=(fb,a)=>col3CriA(a)?K3_CRI:fb;
/* mémoire du rendu : dernière attaque, contre en cours (début, instant du coup), première foudre (enclume brisée), intensité de la rage */
function col3Suivi(a){
  const t=R.time,c=R.cn;
  if(a){COL3.atk={kind:a.kind};COL3.cs=null;COL3.ko=0}
  if(c&&R_CN[c.k]){
    if(!COL3.cs||COL3.cs.c!==c)COL3.cs={c,k:c.k,t0:t-c.t,T:R_CN[c.k].hit,kind:COL3.atk?COL3.atk.kind:'',from:COL3.last};
    else COL3.cs.t0=t-c.t;
  }
  const S=COL3.cs;
  if(S&&cnRage(S.k)&&S.c.hit&&COL3.foudre1==null)COL3.foudre1=S.t0+S.T-(S.k==='bolt'?0:CN3.enclume);   /* premier contre de rage : la grande enclume de l'épaule cède */
}
function col3RageF(a){
  const t=R.time,S=COL3.cs;
  if(a&&a.ult){COL3.rf=col3CriA(a)?k3ez((a.t-.1)/CN3.rage.in):1;COL3.rfT=t}
  else if(S&&cnRage(S.k)&&t-S.t0<S.T+CN3.rage1&&R.mode==='play'){COL3.rf=Math.max(COL3.rf||0,1);COL3.rfT=t}
  else if(S&&cnRage(S.k))COL3.rf=0;   /* le contre éteint la rage d'un coup */
  return (COL3.rf||0)*(1-k3ez((t-COL3.rfT)/CN3.rage.out));
}
/* coup encaissé (comme en phases I et II) ; s = secondes depuis le coup */
function k3enc(o,s,f){if(s<=0)return 0;const h=COLFX.choc(s,0,.8,.25);o.lean+=.26*h*f;o.dx+=30*h*f;o.tete+=.28*h*f;o.flash=s<.07?.45:0;o.fissure=Math.max(o.fissure||0,COLFX.choc(s,0,1.1,.35));return h}
/* KO auditif (k : 0 à 1) : mains sur la tête, il vacille (pas en mouvement réduit) */
function k3sonne(o,k){if(k<=0)return 0;Object.assign(o,k3mix(o,K3_SONNE,k));const tt=reduce?0:R.time;
  o.tete+=Math.sin(tt*13)*.13*k;o.lean+=Math.sin(tt*6.5)*.07*k;o.dx+=Math.sin(tt*5)*9*k;o.eteint=.45*k;o.yeux=.25*(1-k);o.jaw=11*k;o.griffe=(o.griffe||0)*(1-k);return k}
/* contre des armes, marteau : il ré-arme et abat un faux coup de plus ; le rayon frappe le marteau qui retombe et le repousse par-dessus lui,
   il encaisse, puis il range le marteau */
const col3CnMarteau=(...a)=>RET.cnMarteau(...a);
/* point d'impact du contre en cours, pour les éclats du coup porté (40-p3-logic.js) : le marteau pour les contres du marteau */
function col3CibleCn(){const S=COL3.cs,k=COL3.k;if(!k)return null;return S&&S.k==='plant'&&S.kind!=='whip'?k.torse.slice():null}
/* contre des armes, boule enchaînée : le rayon cueille la boule au sol et la lui plante en plein torse ; elle retombe, il la raccroche */
const col3CnBoule=(...a)=>RET.cnBoule(...a);
/* contre de rage : la cloche l'étourdit dans sa furie, la foudre s'abat, il s'affaisse puis se redresse */
function col3CnFoudre(u,T){
  const R0=R_CN.bolt.ring;let o;
  if(u<T){/* il se débat dans sa rage et rugit au Veilleur ; la cloche le frappe de plein fouet (elle est à gauche : tout le corps part en arrière), ses mains montent à sa tête */
    const D=K3_DOS,elan={...D,lean:.17,tete:.2,drop:9,plie:.5,off:[-34,-6],nn:[40,-34],jaw:7,dN:8},cri={...D,lean:-.2,tete:-.06,drop:7,sx:1.05,off:[-112,2],nn:[62,-74],jaw:17,yeux:1,dF:-16},
      heurt={...D,lean:.32,tete:.5,drop:10,plie:.6,sx:.97,off:[-84,-34],nn:[-34,-104],jaw:19,yeux:1,dF:-16,dN:26};
    o={...k3keys(u,[[0,D],[.17,elan],[.31,cri],[R0-.05,{...cri,lean:-.25,tete:.08,nn:[70,-60]}],[R0+.09,heurt],[R0+.18,{...heurt,lean:.24}],[R0+.32,{...K3_SONNE,dF:-16,dN:14}]])};
    if(!reduce)o.dx+=Math.sin(u*52)*4*k3bump(u,.24,R0,.08);
    const k=k3ez((u-R0-CN3.ko.foudre)/CN3.ko.in)*(1-k3ez((u-T)/.06)),j=o.jaw;COL3.ko=k3sonne(o,k);o.jaw=Math.max(o.jaw,j*(1-k));o.fissure=.4+.35*k3bump(u,.2,R0,.12)}
  else{const s=u-T,cho={...K3_SONNE,lean:.34,tete:.62,plie:1,drop:14,off:[-96,40],nn:[70,-40],jaw:16},ab={...K3_DOS,lean:-.34,plie:1,drop:20,tete:-.28,off:[-84,96],nn:[-20,24],eteint:.6},fin={...K3_DOS,lean:-.06,tete:-.06,fissure:.55};
    o={...k3keys(s,[[0,cho],[.4,cho],[.8,ab],[1.5,ab],[2.2,fin]])};COL3.ko=0;
    o.flash=s<.5?(reduce||LB.access.get('flash')?.3:Math.sin(s*46)>0?.75:.12):0;o.fissure=1-.45*k3ez((s-1.5)/.7);if(s<.5&&!reduce)o.dx+=Math.sin(R.time*70)*7}
  return o}
/* pose du contre en cours (et du coup encaissé qui suit) ; null hors contre */
function col3Contre(fb){
  const S=COL3.cs;COL3.ko=0;if(!S||R.mode!=='play'||R.boss.s==='heal'||R.boss.s==='dead')return null;
  const t=R.time,u=t-S.t0,T=S.T,s=u-T;let o,end;
  if(S.k==='plant'){const wh=S.kind==='whip';end=T+(wh?CN3.apres.whip:CN3.apres.plant);if(u>end)return null;o=wh?col3CnBoule(u,T):col3CnMarteau(u,T)}
  else if(S.k==='bat'){end=T+CN3.apres.bat;if(u>end)return null;o={...K3_DOS};k3enc(o,s,1)}
  else if(S.k==='bell'){const fin=(R.dizzy!=null&&R.dizzy>S.t0?R.dizzy:S.t0+T+1.3)-CN3.ko.out;end=fin+CN3.ko.out-S.t0;if(u>end)return null;
    o={...K3_DOS};COL3.ko=k3sonne(o,k3ez(s/CN3.ko.in)*(1-k3ez((t-fin)/CN3.ko.out)))}
  else if(cnRage(S.k)){end=T+CN3.apres.bolt;if(u>end)return null;o=S.k==='bolt'?col3CnFoudre(u,T):RIP.scenes[S.k].pose(u)}
  else return null;
  const d0=RIP_T[S.k]?.2*T:.2;if(S.from&&u<d0)o=k3mix(S.from,o,k3ez(u/d0));   /* il part de la dernière image de l'attaque */
  if(S.k!=='bell')o=k3mix(o,fb,k3ez((u-(end-.3))/.3));   /* retour à la garde */
  return o}
/* ---- effets portés de la maquette (aplats nets : ni flou ni ombre portée ; mouvement réduit : plus d'éclats ni de vacillement) ---- */
function k3contact(c,p,u,r,seed,cols){if(u<0)return;cols=cols||['#ffe9a0','#dcae5c','#fff6d8'];
  if(u<.2){k3star(c,p[0],p[1],r*(1-u*3),8,.3,'#ffe9a0',.4);k3star(c,p[0],p[1],r*.5*(1-u*4),8,.7,'#fffbea',.4)}
  if(!reduce)k3shards(c,p[0],p[1],u,18,cols,250,seed,DECK+5)}
const k3pas=(c,x,u,force,seed)=>{if(u<0||u>.95)return;force=force||1;FXN.poussiere(c,x,DECK+3,u,seed,8,.7*force);if(!reduce)FXN.eclats(c,x,DECK-4,u,Math.round(9*force),['#9a9cc8','#4a4a74','#d5dcf6'],210*force,seed,DECK+6)};
const k3slash=(...a)=>FXN.fuseau(...a);
const k3trois=(c,x,y,s,u)=>FXN.trois(c,x,y,s,u,205,23);
/* le jet découpé commun (phases I et III). JET3, en temps canonique du souffle (1 = le coup) : il sort de la gueule ouverte à part, son front touche la garde au coup, il se retire à fin en ferme ; l0, l1 : demi-largeur au départ et à l'arrivée */
const JET3={part:.64,coup:1,fin:1.35,ferme:.2,l0:16,l1:70};
function k3souffle(c,t,g,bout,q){const v=k3ez((q-JET3.part)/(JET3.coup-JET3.part)),k=v*(1-k3ez((q-JET3.fin)/JET3.ferme));if(k<=.02)return;COLFX.jet(c,g,[k3l(g[0],bout[0],k),k3l(g[1],bout[1],k)],k3l(JET3.l0,JET3.l1,v),t,1)}
/* tornade de feu : la même qu'à la Fonderie */
const k3tornade=(...a)=>FXN.tornade(...a);
/* geyser : colonne de feu qui crève les dalles (u : 0 à 1 sur toute sa vie) */
const k3geyser=(c,x,u,t)=>{if(u>0&&u<1)colGlow(c,x,DECK-90,230,'255,130,50',.4*(1-u));FXN.geyser(c,x,u,t,DECK+4)};
/* annonce du geyser : une tache de braise qui bouillonne sous les pieds du Veilleur (u : 0 à 1, de plus en plus large, vive et agitée) */
const k3boue=(...a)=>RET.bosse(...a);
/* fente de braise qui court dans le dallage, du pied du Colosse vers le Veilleur */
const k3fente=(...a)=>RET.sillon(...a);
const k3fumee=(c,x,y,u,n,seed)=>FXN.fumee(c,x,y,u,n,seed,{l:46,vent:16,h:96,r0:8,r1:30,c:'#4a3f66',k:'#74688f',pas:.08});
/* ---- effets du lot 2 (maquette colosse-clocher.js) : aplats nets, ni flou ni ombre portée ; mouvement réduit : ni éclats, ni scintillement ---- */
const CN3_COUPS=['#ffe58a','#6a3a50','#ff9a35','#2c1534','#fffbea'];
/* rayon du sceptre, de la lanterne vers la cible ; u : 0 à 1 sur sa vie */
const k3rayon=(c,a,b,u,big)=>FXN.rayon(c,a,b,u,24*big);
/* la lanterne se charge avant le rayon */
const k3charge=(...a)=>FXN.charge(...a);
/* cinq comètes de lumière, de la lanterne au cœur ; t0 = départ, t = temps du contre */
const k3cometes=(c,A,t0,t,cible,tm)=>{for(let i=0;i<5;i++){const u=(t-t0-i*.09)/.42;if(u<0)continue;const arc=[-150,-84,-18,-118,-52][i],px=v=>k3l(A[0],cible[0]+(i-2)*9,v*v*(3-2*v)),py=v=>k3l(A[1],cible[1]+(i%3-1)*18,v)+arc*Math.sin(v*Math.PI);
    LB.fx.ruban(c,px,py,Math.max(0,u-.42),Math.min(1,u),u>1?Math.max(0,1-(u-1)*2.6):1,tm);
    if(u<1){FXN.etoile(c,px(u),py(u),22,6,tm*6,'#f2b640',.6);FXN.etoile(c,px(u),py(u),13,6,-tm*5,'#fffbea',.7)}
    else{const q=t-t0-i*.09-.42;if(q<.2)FXN.etoile(c,px(1),py(1),54*(1-q*5),8,i,'#fff3b0',.45);if(!reduce)FXN.eclats(c,px(1),py(1),q,9,['#ffe58a','#ff9a35','#6a3a50'],230,30+i,DECK+5)}}};
/* la grande cloche sonne : de larges ondes qui roulent du beffroi jusqu'à sa tête (du son, jamais de choc) ; u = secondes depuis la cloche */
const K3SON=['rgba(240,186,88,.75)','#fff0bc'];
function k3ondesCloche(c,u,cible,force){if(u<0||u>1.7)return;const b=[BELL[0],BELL[1]+60],g=c.globalAlpha;
  /* la cloche et le sol dessous prennent la lumière quand elle sonne */
  {const q=Math.exp(-u*3.2);LB.matiere.eclaire(c,b[0],b[1],215,.5*q*Math.min(1,force));LB.matiere.eclaire(c,b[0],DECK+8,260,.5*q,.14)}
  for(let i=0;i<4;i++){const v=(u-i*.13)/.75;if(v>0)LB.fx.onde(c,b[0],b[1],46+v*430,46+v*430,v,14*force,K3SON,i*1.6)}
  const a=Math.atan2(cible[1]-b[1],cible[0]-b[0]),D=Math.hypot(cible[0]-b[0],cible[1]-b[1]);
  for(let i=0;i<6;i++){const v=(u-.1-i*.1)/.5;if(v>0&&v<1){const d=30+v*(D-30);LB.matiere.pousse(c,b[0]+Math.cos(a)*d,b[1]+Math.sin(a)*d,a,2.2*(26+60*v),(1-v)*force)}}}
/* sonné : l'air vibre autour de son crâne, des arcs de son tournent (k : 0 à 1) */
function k3acouphene(c,p,k,tm){if(k<=.02)return;const M=LB.matiere,T=M.rampe(K3SON);
  for(let i=0;i<3;i++){const v=(tm*1.5+i/3)%1,r=54+58*v;M.cercle(c,p[0]+2*Math.sin(tm*40+i),p[1],r,r*.96,.12+.82*v,11*k,T,i*2.1)}
  const v=(tm*1.7)%1;M.cercle(c,p[0],p[1]-62,44+26*v,12+7*v,.12+.8*v,16*k,T,tm)}
/* la foudre : un tronc épais, des branches ; u = secondes depuis l'éclair (0,75 s de vie) */
const k3eclair=LB.fx.orage;
function k3foudre(c,u,p){if(u<0||u>.75)return;const s=reduce?61:61+((u*22)|0),a=u<.42?1:1-(u-.42)/.33;c.save();c.globalAlpha=a;
  colGlow(c,p[0],p[1],300,'170,190,255',.7*a);
  const tr=k3eclair(c,[p[0]+46,-30],p,s,9,84,17*(u<.3?1:.6));
  [2,3,5,6].forEach((i,j)=>{const d=tr[i],sens=j%2?1:-1;k3eclair(c,d,[d[0]+sens*(90+j*28),d[1]+70+j*14],s+7+j,5,34,3.6)});
  k3eclair(c,[p[0]-120,-30],[p[0]-26,p[1]+30],s+31,8,70,5);
  const r=k3rnd(s+3);for(let i=0;i<5;i++){const x=p[0]+(r()-.5)*260;k3eclair(c,p,[x,DECK+4],s+50+i,6,52,3)}
  k3star(c,p[0],p[1],115*(1-k3cl(u/.45)),12,u*3,'#e8eeff',.3);k3star(c,p[0],p[1],60*(1-k3cl(u/.4)),10,-u*4,'#ffffff',.4);c.restore()}
/* le sol se fend en étoile sous lui ; u = secondes depuis l'éclair, al = opacité */
function k3solFendu(c,x,u,al){if(u<0)return;if(R&&R.fendu==null)R.fendu=R.time-u;   /* la fente reste au sol : TRACES (27-casse.js), posée par le décor */
  if(al>0){const q=TRACES.ouvre(u);TRACES.pose(c,'f3',q);TRACES.brule(c,'f3',q,al*(reduce?.8:.8+.2*Math.sin(u*47)));colGlow(c,x,DECK+8,150,'130,160,255',.32*al)}
  if(u<.6){const v=u/.6;c.save();if(v>0)LB.fx.onde(c,x,DECK+6,40+v*430,(40+v*430)*.11,v,22,K3FR,.6);
    if(!reduce)for(let i=0;i<9;i++){const s=i-4,px=x+s*(20+v*60),py=DECK-Math.sin(v*Math.PI)*(60+(i*37)%70),R_=9+(i%3)*4,q=v*7+i;k3poly(c,[[px+Math.cos(q)*R_,py+Math.sin(q)*R_],[px+Math.cos(q+1.6)*R_,py+Math.sin(q+1.6)*R_],[px+Math.cos(q+3.2)*R_,py+Math.sin(q+3.2)*R_*.6],[px+Math.cos(q+4.7)*R_,py+Math.sin(q+4.7)*R_]],i%2?'#5d6092':'#8d90bc')}
    c.restore()}}
const K3FR=['#8ea2f4','#eef2ff'];
/* arcs électriques sur son corps (pts : points du corps dans le monde) */
function k3arcs(c,pts,al,tm){if(al<=.02)return;c.save();c.globalAlpha=al;const r=k3rnd(5+(reduce?0:(tm*16)|0));
  for(let i=0;i<5;i++){const A=pts[(r()*pts.length)|0],B_=pts[(r()*pts.length)|0];if(A!==B_)k3eclair(c,A,B_,(r()*900|0)+1,5,38,1.8)}c.restore()}
/* l'orage : la nuit tombe, des nuées roulent au-dessus du Colosse (k : 0 à 1) */
function k3orage(c,tm,k){if(k<=.01)return;c.save();c.fillStyle='rgba(6,6,30,'+.6*k+')';c.fillRect(-40,-40,W+80,H+80);const x0=R.bx-170;
  for(let i=0;i<9;i++){const r=k3rnd(140+i),x=x0+Math.cos(tm*1.8+i*.7)*(90+i*22),y=-6+i%3*22+Math.sin(tm*2.4+i)*6,w=110+r()*90;k3poly(c,[[x-w,y],[x-w*.6,y-26],[x-w*.1,y-18],[x+w*.3,y-34],[x+w*.8,y-12],[x+w,y+4],[x+w*.4,y+24],[x-w*.3,y+14],[x-w*.7,y+22]],'rgba('+(i%2?'28,24,60':'48,40,86')+','+.85*k+')')}
  if(!reduce&&Math.sin(tm*31)>.7)colGlow(c,x0+40,20,170,'170,190,255',.4*k);c.restore()}
/* la grande corne brisée qui tombe et roule au sol (x, y : son point ; rot : rotation) */
const k3corne=(c,x,y,r)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(C3,C3);COLOSSE.eclatCorne(c);c.restore()};
/* effets des coups portés, dans le monde ; appelé avec le reste des coups (drawHits3), après le dessin du Colosse */
function col3Fx(){
  const a=R.atk,k=COL3.k;if(!a||!k)return;
  const c=ctx,t=a.t,tm=reduce?0:R.time,f=COL3.f,m=COL3.m,G3=[PX+118,DECK-66],dir=f.flip?-1:1,ox=f.flip?2*f.bx-f.x0:f.x0;
  if(col3CriA(a)&&!reduce)k3shards(c,ox,DECK-4,t-CN3.rage.cri,34,['#ff9a35','#6a3a50','#d4501f'],380,21,DECK+6);   /* l'éclat du cri : la pierre vole sous lui */
  let wi=0,ci=0;
  a.hits.forEach(h=>{
    const d=t-h.at;
    if(h.k==='gs'||h.k==='stab'){k3contact(c,[garde3(h,G3[0]),G3[1]],d,56,5+wi);k3pas(c,garde3(h,PX+128),d,1.1,8+wi);wi++}
    else if(h.k==='wave'){
      const dep=h.at-.5,u=(t-dep)/.5,v=(t-h.at)/.4,j=wi++;if(u<0||v>1)return;
      const rt=rate3(h),gx=k3l(PX+128,PX+14,rt),x=t<h.at?k3l(f.x0-150,gx,u*u*.4+u*.6):k3l(gx,gx+k3l(40,-90,rt),v);   /* parée, elle recule ; ratée, elle lui passe dessus */
      k3tornade(c,x,DECK+6,t<h.at?170*k3ez(u*1.7):170*(1-v),34*(t<h.at?k3ez(u*1.8):1-v*.6),tm+j,t<h.at?1:1-v*v);
      if(!reduce)k3shards(c,x+16,DECK,(R.time*2.2+j*.3)%.5,7,['#ff9a35','#ffe08a'],170,60+j,DECK+6);
      k3contact(c,[garde3(h,PX+118),DECK-70],d,70,30+j,['#ff9a35','#ffe08a','#fff6d8']);
    }else if(h.k==='claw'){
      const j=ci++,gx=garde3(h,PX+128)-PX-128;k3trois(c,PX+128+gx,DECK-80,j%2?-1:1,(d+.07)/.5);k3contact(c,[PX+116+gx,DECK-70],d,50,21+j);
      if(d>0&&d<1.4){c.save();c.globalAlpha=1-d/1.4;[0,1,2].forEach(i=>k3slash(c,PX+108+gx+i*24+j*8,DECK+4,PX+86+gx+i*24+j*8,DECK+30,4.5,'#ff9a35'));c.restore()}
    }else if(h.k==='whip'){k3contact(c,[PX+10,DECK-72],d,60,5+wi);wi++}
    else if(h.k==='breath'){k3contact(c,[garde3(h,PX+104),DECK-80],d,60,9)}
    else if(h.k==='ram'){k3contact(c,[garde3(h,PX+122),DECK-84],d,110,23)}
    else if(h.k==='geyser'){
      const g=d+.1,x=PX+14;
      if(d<0)k3boue(c,x,(d+.7)/.6,tm);
      k3geyser(c,x,g/.62,tm);
      if(g>0){if(!reduce){k3shards(c,x,DECK-6,g,24,['#8d90bc','#37375f','#ff9a35','#ffe08a'],380,24,DECK+6);k3shards(c,x,DECK-6,g-.25,18,['#8d90bc','#ff9a35','#ffe08a'],330,25,DECK+6)}k3fumee(c,x,DECK-150,(d-.1)/.7,8,26)}
    }
  });
  /* souffle : le jet part de la gueule vers le Veilleur (temps canonique du souffle) */
  if((a.kind==='breath'||a.cf!=null&&a.pt>=a.cf)&&a.pt>=0){const h=a.hits.find(h=>h.k==='breath');k3souffle(c,tm,k.gueule,[h?garde3(h,PX+96):PX+96,DECK-82],col3BreathQ(a))}
  /* charge : fente de braise, poussière des pas, traits de vitesse, coup de pied */
  if(a.kind==='charge'&&m.sl){
    const q=m.q,st=a.hits.filter(h=>h.k==='stomp'),ge=a.hits.filter(h=>h.k==='geyser');
    const fs=st.map(s=>{const g=ge.find(g=>g.at-s.at>0&&g.at-s.at<1);return {s:s.at-.34,e:g?g.at+.45:s.at+.35}});
    ge.forEach(g=>{if(!st.some(s=>g.at-s.at>0&&g.at-s.at<1))fs.push({s:g.at-.34,e:g.at+.45})});
    const foot=col3W([50,0])[0];
    fs.forEach(F=>{const u=(t-F.s)/.34;if(u>0)k3fente(c,foot,PX+8,u,1-k3ez((t-(F.e-.3))/.3))});
    m.sl.forEach((Ts,i)=>{const s=q-Ts;if(s>0){k3pas(c,ox+70*dir,s,1.8,70+i);
      }});
    m.winds.forEach((w,i)=>{[.1,.27].forEach((dt,j)=>{if(!reduce)k3shards(c,ox+70*dir,DECK-2,q-(w[0]+dt),9,['#ff9a35','#ffe08a','#9a9cc8'],190,40+i*2+j,DECK+6)})});
    m.runs.forEach(([r0,r1],i)=>{
      for(let n=0;;n++){const ts=r0+.16+n*.17;if(ts>r1)break;const xs=chargeX(ts)+(f.flip?20:-20)+(n%2?-1:1)*50*dir;k3pas(c,xs,q-ts,1.1,50+n+i*9)}});
    if(m.court>.05){c.save();c.globalAlpha=m.court;
      for(let i=0;i<9;i++){const y=DECK-270+i*31,x=ox+80*dir+(i*37)%60*dir;k3poly(c,[[x,y],[x+(120+(i*29)%110)*dir,y+3],[x,y+6]],i%2?'rgba(255,150,70,.75)':'rgba(214,214,255,.5)')}
      c.restore();if(!reduce)k3shards(c,ox+120*dir,DECK-90,(R.time*2.6)%.5,10,['#ff9a35','#ffe08a'],200,60,DECK+6)}
  }
  /* seconde vie, Difficile : le marteau chargé avant l'explosion */
}
