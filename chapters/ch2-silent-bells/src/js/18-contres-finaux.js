/* ===== les contres de rage et d'ultime du chapitre II (planche docs/planches/contres-finaux-suite.html, validée le 25 décembre 2026) : l'esprit de lumière du Veilleur (LB.esprit) prend un vrai objet du lieu et le rend au boss.
   RIP : le contre en cours, pour les quatre boss. S.rip = {k : son nom, u : secondes depuis son départ} vit pendant le combat ; u avance même pendant un arrêt sur image. Dans une cinématique, k et u viennent de son horloge (voir) : le dernier coup continue dans la défaite, sans mémoire.
   ar1, ar2 : rages de l'Ancien (33-contres-ancien-rages.js) · anc : son ultime (33-contres-ancien.js) · vr1, vr2, voix : la Voix (33-contres-voix.js) · pr1, pr2, phare : le Phare (33-contres-phare.js) · sf1, sf2, fond : la Sans-Fond (33-contres-fond.js) · naiss : la naissance du Phare (40-phare-bras.js).
   Une scène (RIP[k]) : E l'esprit, C les chocs, GU {E, C, part} si le Veilleur le guide autrement ; sol, fond, corps(c, dessin du boss, u), milieu, avant, dev : les plans, du fond vers l'avant ; bras(u) la pose du Veilleur ; sec(u) la secousse ; zoom : coups de la vue.
   Ce qui est cassé reste : l'état du combat le dit (S.ble, S.woundTs, S.haub, S.epave), jamais le dessin. ===== */
/* H : le dégât tombe · H2, V : le second coup · fin : plus rien ne bouge (s depuis le départ du contre) · suite : où en est le contre quand la défaite prend le relais (arrêt sur image et souffle compris)
   naiss : la scène attend à `attend`, pendant `plus` secondes · dur : le contre occupe le combat (S.cnt.dur) */
const RIP_T={ar1:{H:1.5,H2:2.34,fin:4.25},ar2:{H:1.5,H2:1.95,fin:4.25},anc:{H:3.65,fin:5.4,suite:4.35},vr1:{H:1.8,fin:3.4},vr2:{H:1.8,fin:3.4},voix:{H:2.62,fin:4.6},
 pr1:{H:1.56,fin:4.05},pr2:{H:1.62,fin:4.05},phare:{H:1.25,fin:3.4,suite:1.95},sf1:{H:1.8,V:2.42,fin:3.4},sf2:{H:1.8,V:2.3,fin:3.4},fond:{H:2.7,fin:4.8},naiss:{attend:3.45,plus:1.9},dur:3,guide:.12};
const RIP=(()=>{const T=RIP_T,RIEN={k:'',u:-1},EL=LB.elements,SOL=[150,424,900,110],FINI=60;let SO=null;LB.mem.set('c2-restes',{uses:['p1','p2','p3'],free(){LB.mem.zero(SO);SO=null}});
const voir=()=>{const c=S&&S.cine,p=S&&S.phase;if(c){const t=gt-c.t0;if(c.k==='out')return p===2?{k:'voix',u:t}:p===1?{k:'anc',u:T.anc.suite+t}:{k:'fond',u:t};if(p===3&&c.k==='p2')return{k:'phare',u:T.phare.suite+t};return p===3&&c.k==='in'?{k:'naiss',u:t}:RIEN}return S&&S.rip||RIEN};
const RIP={get k(){return voir().k},get u(){return voir().u},K:{},
 /* la scène qui se joue, ou null */
 f(){const v=voir(),F=RIP[v.k];return F&&F.dev&&v.u<F.fin?F:null},
 /* sa scène de fin de vie : ce qu'elle a laissé au sol se dessine tant qu'on y est */
 lieu(){const F=RIP[voir().k];return F&&F.dev?F:null},
 etat:()=>({cu:gt-S.bossFlash,occupe:!!(S.cnt||S.cine||S.threats.some(h=>!h.done))}),
 /* le contre qui part : rage 1 ou 2, ultime du Phare, de l'Ancien ; règle le dégât et la pause sur sa scène */
 lance(k,u=0){const F=RIP[k],c=S.cnt;S.rip={k,u};c.hitAt=T[k].H;if(k!=='anc'){c.dur=Math.max(T.dur,c.hitAt+.4);if(F.sort)c.spell=F.sort}},
 rage:(ph,form,n)=>[['ar1','ar2'],['vr1','vr2'],form===2?['sf1','sf2']:['pr1','pr2']][ph-1][Math.min(2,n)-1],
 /* chaque pas du combat : u avance, ce qu'on entend et ce qui change part à son heure */
 pas(dt){const r=S.rip;if(!r||S.cine||S.paused||S.mode!=='play'&&S.mode!=='ko')return;const a=r.u;r.u+=dt;for(const[t,f]of RIP_SON[r.k]||[])if(a<=t&&r.u>t)f();
  if(r.k!=='anc'&&r.k!=='phare'&&r.u>=T[r.k].fin){S.restes.push(r.k);S.rip=null;S.heroPose=null}},
 /* dans une cinématique, les sons suivent son horloge ; la naissance du Phare attend que la bête s'extirpe */
 pasCine(dt){const c=S.cine;if(!c||S.mode!=='cine')return;if(S.phase===3&&c.k==='in'&&gt-c.t0>=T.naiss.attend-1e-6&&(c.att||0)<T.naiss.plus){const d=Math.min(dt,T.naiss.plus-(c.att||0));c.att=(c.att||0)+d;c.t0+=d}
  const v=voir(),L=RIP_SON[v.k];if(!L||v.k==='naiss')return;const a=c.ripU==null?v.u-dt:c.ripU;c.ripU=v.u;for(const[t,f]of L)if(a<=t&&v.u>t)f()},
 /* juste avant de dessiner : la secousse, la pose du Veilleur, ce que l'ancre a déjà pris à l'Ancien */
 avant(){const F=RIP.f();if(!F)return null;const u=RIP.u;S.shake=LB.motion.reduced()?0:F.sec(u);S.parts=[];if(!S.cine){S.heroAnim=null;S.heroPose=F.bras?F.bras(u):null;if(RIP.k==='anc'){const O=RIP.arr();S.omit=O;S.noAnchor=!!O.anc}}return F},
 /* ce que les contres passés ont laissé au sol : leur scène, finie, cuite une fois en un calque [x, y, l, h] ; reposée à chaque image */
 reste(c){const v=voir(),L=S.phase===3||!S.cine?[...(S.restes||[])]:S.restes||[];if(v.k==='phare'&&v.u>=T.phare.fin)L.push('phare');const T_=S.phase===3&&!(S.cine&&S.cine.k==='in');if(!L.length&&!T_)return;const k=T_+L.join()+c.getTransform().d.toFixed(1)*(S.cine?0:1),[x,y,l,h]=SOL;
  if(!SO||SO.k!==k||!SO.width){const z=Math.min(2,SC*1.1),o=SO||(SO=document.createElement('canvas')),e=S.rip;LB.mem.use('c2-restes');o.width=l*z;o.height=h*z;o.k=k;const g=o.getContext('2d'),m=ctx;g.setTransform(z,0,0,z,-x*z,-y*z);ctx=g;try{/* deux morceaux de l'Ancien, tombés du quai de son combat */if(T_)RIP.restes(g,LX+14,GY);for(const n of L){const F=RIP[n];if(F.sol)F.sol(g,FINI);F.dev(g,FINI)}}finally{ctx=m;S.rip=e}}
  c.drawImage(SO,x,y,l,h)},
 /* la verrière garde les fentes de la rage 1 */
 verriere(c){if(S.phase===2&&S.ble&&S.ble[0]!=null&&RIP.k!=='vr1')RIP.vitre(c,9)},
 /* l'approche de la vue, sur le boss */
 cadre(c,F){if(!F||!F.zoom||LB.motion.reduced())return;const z=EL.camera(RIP.u,F.zoom);if(z>1.0005){c.translate(W*.66,H*.6);c.scale(z,z);c.translate(-W*.66,-H*.6)}},
 /* le boss, dessiné par f, dans la pose et la lumière du coup */
 boite(F,u,f){if(!F.corps){f();return}const o=ctx;F.corps(o,g=>{ctx=g;try{f()}finally{ctx=o}},u)}};
LB.esprit.guide(()=>{const F=RIP.f();if(!F||!F.E)return null;const g=F.GU||F,u=RIP.u;return u>(g.part||g.E.part)[1]+T.guide?null:{E:g.E,C:g.C,part:g.part,u}});
return RIP})();

/* ce qu'on entend, à son heure (s depuis le départ du contre) */
const RIP_SON=(()=>{const f=(...n)=>()=>n.forEach(x=>MUSIC.fx(x)),L=o=>Object.keys(o).map(t=>[+t,f(...[].concat(o[t]))]).sort((a,b)=>a[0]-b[0]);const R={
 ar1:L({.42:'crackRun',.9:'crackRun',1.3:'whoosh',[RIP_T.ar1.H]:'plant',2.2:'whoosh',[RIP_T.ar1.H2]:['clank','crackRun'],3:'chunk'}),
 ar2:L({.5:'waveBig',[RIP_T.ar2.H]:'waveHit',1.66:'clank',[RIP_T.ar2.H2]:['waveHit','foamBurst']}),
 anc:L({.32:'chainSlip',.66:'chainSlip',1.13:'clank',1.48:'clank',1.78:'bellHit',2.03:'clank',2.25:'bellHit',2.47:['bellBig','chunk'],3.3:'whooshDown',[RIP_T.anc.H]:['plant','chunk'],4.27:'land'}),
 vr1:L({1.28:'bellHit',[RIP_T.vr1.H]:'glassRain'}),vr2:L({.6:'glints',1.36:'whoosh',[RIP_T.vr2.H]:'shatter'}),
 voix:L({.9:'glints',1.4:'crackGlass',1.7:'crackGlass',2:'crackGlass',[RIP_T.voix.H]:['shatter','glassRain']}),
 pr1:L({1.04:'thunder',1.14:'plant',1.27:'plant',1.4:'plant',[RIP_T.pr1.H]:['plant','chunk']}),
 pr2:L({.56:'whoosh',.98:'clank',1.36:'zap',[RIP_T.pr2.H]:'thunder'}),
 phare:L({.5:'zap',[RIP_T.phare.H]:'thunder',1.52:'thunder',1.9:'zap'}),
 sf1:L({.62:'foamBurst',1.18:'foamBurst',1.36:'foamBurst',1.54:'foamBurst',[RIP_T.sf1.H]:['explosion','waveBig'],[RIP_T.sf1.V]:['jellyHit','waveHit']}),
 sf2:L({.5:'chainSlip',.78:'crackRun',1.14:'waveBig',1.7:'whoosh',[RIP_T.sf2.H]:['jellyHit','crackRun'],[RIP_T.sf2.V]:'chunk'}),
 fond:L({.5:'zap',1.16:'zap',1.8:'zap',[RIP_T.fond.H]:'thunder'})};
/* le torse cède au dernier tour de l'ancre : sa seconde plaie s'ouvre là si aucune rage ne l'a ouverte */R.anc.push([2.47,()=>{if(S.ble[1]==null)S.ble[1]=gt}]);
/* le hauban arraché et la grande épave du fond ne reviennent pas */R.pr2.push([.3,()=>{S.haub=1}]);R.sf2.push([.78,()=>{S.epave=1}]);return R})();
/* les outils que les scènes partagent */
{const Z=LB.grands,ESP=LB.esprit,EL=LB.elements,{TAU,cl,sm,eo,w,lp,HZ,sec,braises,bois,corps,brume,charge}=Z,PI=Math.PI;
const ROU=['#2a120e','#5a2a1e','#8f4a30','#d08a58'],VER=['#23405a','#6f9fb4','#bfe6ea','#ffffff'];
const poudre=(c,x,y,u,k,sd,T)=>{if(u<=0||u>1.4)return;T=T||['214,196,170','150,132,112','70,62,60'];const q=u/1.4,l=300*k,h=200*k;brume(c,[x-l,y-h,x+l,y+70*k],g=>{for(let i=0;i<22;i++){const s=i%2?1:-1,v=HZ(i,sd+1),d=(10+200*v)*k*eo(q*1.6),R=(30+34*HZ(i,sd+2))*k*(.4+.8*eo(q*1.5))*(1.15-.55*v),a=.34*Math.min(1,u*9)*(1-sm(w(q,.12,1)))*(1-.4*v),X=x+s*d,Y=y-(6+(70-40*v)*HZ(i,sd+3))*k*eo(q*1.3),G=g.createRadialGradient(X-R*.2,Y-R*.3,R*.08,X,Y,R);G.addColorStop(0,'rgba('+T[0]+','+a+')');G.addColorStop(.55,'rgba('+T[1]+','+a*.8+')');G.addColorStop(1,'rgba('+T[2]+',0)');g.fillStyle=G;g.fillRect(X-R,Y-R,2*R,2*R)}})};
const plie=(E,C,P,o)=>(c,fn,u)=>{const v=ESP.vie(E,u),e=cl(sec(u,C,1));let pl=0,x=0,y=0;C.forEach((h,n)=>{const d=u-h;if(d<0)return;const s=P[n];pl-=s*Math.min(1,d/.04)*Math.exp(-d*3.4);y+=Math.abs(s)*60*Math.min(1,d/.04)*Math.exp(-d*4);x+=60*Math.abs(s)*Math.exp(-d*7)*Math.sin(d*80)});EL.corps(c,g=>{g.save();g.transform(1,0,pl,1,-pl*430+x,y*(o&&o.y||0));fn(g);g.restore()},{sombre:.3*v,nuit:'10,10,14',bord:[6,-2,'#ffcf7a',Math.max(.8*v,e)],z:ZB})};

/* ---- l'éclair : une ligne brisée qui s'affine, cœur blanc, bord d'or, branches qui meurent en pointe ---- */
const brise=(A,B,am,sd,n)=>{let P=[A,B];for(let k=0;k<(n||6);k++){const Q=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,o=(HZ(i*7+k*31,sd)-.5)*am*l;Q.push([(a[0]+b[0])/2-dy/l*o,(a[1]+b[1])/2+dx/l*o],b)}P=Q}return P};
const ruban=(c,P,l0,l1,col)=>{const n=P.length-1,A=[],B=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,l=lp(l0,l1,i/n)*(.8+.4*HZ(i,3));A.push([P[i][0]-dy/d*l,P[i][1]+dx/d*l]);B.unshift([P[i][0]+dy/d*l,P[i][1]-dx/d*l])}c.fillStyle=col;c.beginPath();A.concat(B).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()};
const eclair=(c,A,B,l,sd,al,br,fi)=>{if(al<=.01)return;const g=c.globalAlpha,P=brise(A,B,.42,sd),L=[[P,l,fi==null?l*.8:fi]];for(let i=0;i<(br||0);i++){const j=Math.floor(P.length*(.12+.7*HZ(i,sd+1))),p=P[j],q=P[Math.min(P.length-1,j+3)],an=Math.atan2(q[1]-p[1],q[0]-p[0])+(i%2?1:-1)*(.45+.6*HZ(i,sd+2)),r=(60+150*HZ(i,sd+3))*(.6+l*.06),e=[p[0]+Math.cos(an)*r,p[1]+Math.sin(an)*r],R=brise(p,e,.5,sd+i*5+9,5);L.push([R,l*.42,.2]);if(HZ(i,sd+4)>.4){const m=R[R.length>>1],b=an+(i%2?-.7:.7);L.push([brise(m,[m[0]+Math.cos(b)*r*.45,m[1]+Math.sin(b)*r*.45],.5,sd+i*3+77,4),l*.24,.15])}}
 for(const[k,col,a]of[[3.6,'#c9601a',.16],[2.1,'#f09a34',.34],[1.25,'#ffcf6e',.95],[.62,'#fffbe8',1]]){c.globalAlpha=g*al*a;for(const[Q,x,y]of L)ruban(c,Q,x*k,y*k,col)}c.globalAlpha=g};
/* le boss tient dans cette zone : seule repeinte à chaque image */
const ZB=[280,-160,980,720];
Object.assign(RIP.K,{Z,ESP,EL,TAU,cl,sm,eo,w,lp,HZ,sec,braises,bois,corps,brume,charge,PI,ROU,VER,poudre,plie,brise,ruban,eclair,ZB});}
