/* ---------- phase II : les suites de la Sentinelle, un seul bouton, le contre, les rages ----------
   Tout vit dans S.g. Une scène = une suite de coups (ou une rage) : {t0, k, part, b: [coups], c: {k, t} contre, th: son impact, K: poses de l'armure}, instants comptés depuis t0.
   Toute la suite arrêtée = un contre, celui de la dernière figure ; toute parfaite = 2 PV. Une rage ratée reprend. L'image (38-p2-render.js) se tire entièrement de ces scènes. */
const neufP2=()=>({sc:[],pret:false,etat:'attend',part:1,bl:0,tS:1e9,tB:1e9,tF:1e9,rang:0,tire:neufTir(),vitre:0,act:[],charge:null,garde:-9,lache:-9,touche:-9,sec:[],fi:[],nuit:0,serre:0,pied:0});
const cuitP2=()=>P2D.prepare()||SE4.prepare()||(G4.init(),false);                              /* une pièce par image, écran noir : aucun à-coup */
const scene=()=>S.g.sc[S.g.sc.length-1],heureP2=s=>gt-s.t0,finiP2=b=>b.res&&b.res!=='tient';
const poseP2=vif=>{const s=scene();return SE4.pose(s,s?heureP2(s):0,vif)};   /* vif : elle respire, les chocs la secouent, ses blessures la plient */
/* une scène de plus ; elle part de la pose où se trouve l'armure. d0 : la scène reprend à cet instant (rage 1 relancée) */
function ouvre(k,b,o){const G=S.g,s=Object.assign({t0:gt,k,part:G.part,b,c:null,th:null,ok:0,parf:0,rate:false,de:G.sc.length?poseP2():null,d0:0},o);s.t0=gt-s.d0;s.K=SE4.cles(s,s.de);G.sc.push(s);return s}
/* ---------- les scènes ---------- */
function coupP2(k,t,o){const G=S.g,b=Object.assign({k,g:P2S[k].g,t,res:null,n:G.pied++,son:0},P2S[k].long?{long:P2S[k].long}:null,o);if(k==='leurre'){if(G.part===1)b.v=P2D.vitreA(P2G.vitres[G.vitre++%3])}else if(k==='renvoi'&&G.part===1)b.v=P2D.vitreA(P2G.voisine);return b}
/* d'une figure à la suivante : son écart, et jamais un signe avant le dernier coup de la précédente ; un éclat renvoyé finit de voler pendant ce temps */
const suiteP2=(p,k)=>{const Q=P2S[k];return Math.max(p.t+Q.suit,p.t+LB.combo.SOUFFLE+(Q.long||0)+Math.max(Q.a,Q.arme))};
function suite(){const G=S.g,b=[];let c='lance',der='';
  for(const f of tirage(G.tire,P2R[S.dk][G.part],G.rang++,{suit:x=>x==='r',va:P2SUIT})){const F=P2F[f],k=F.b[0][0],t=b.length?suiteP2(b[b.length-1],k):P2S[k].tete;F.b.forEach(([k,d])=>b.push(coupP2(k,t+d)));c=F.c;der=f}
  ouvre('serie',b,{fc:c==='couronne'&&G.part===2?'eclats':c,lourd:LOURD2.includes(der)?LB.repitLourd():0});G.etat='serie'}
function rage1P2(){const G=S.g,R=P2T.r1,a=scene(),re=a&&a.k==='rage1';crie(1);let o={fc:'foudre',r0:R.terre,p0:0};
  if(re){const t=heureP2(a);o={fc:'foudre',d0:R.reprise,repris:true,r0:rondeR(a,t),p0:RON.rot(a,t)-RON.rot({p0:0},R.reprise)}}
  const long=R.tenue[S.dk],b=[coupP2('ronde',R.h1,{long})].concat(R.coups[S.dk].map(([k,t])=>coupP2(k,t)));ouvre('rage1',b,o);if(re)G.sc.splice(G.sc.indexOf(a),1);G.etat='serie'}
function rage2P2(){crie(2);ouvre('rage2',P2T.r2.b.map(([k,t])=>coupP2(k,t)),{fc:'foudre'});S.g.etat='serie'}
function ultimeP2(){crie(2);S.finalDone=true;ouvre('ultime',P2T.ult[S.dk].map(([k,t],i)=>coupP2(k,t,{big:!i,eclat:k==='leurre'})),{fc:'fin'});S.g.etat='serie'}
/* la ronde des douze reflets : rayon (place des reflets : 33-p2-ronde), et celui qui frappe (il passe devant le bouclier quand le signe commence) */
const rondeR=(s,t)=>rondeLibre(s,t)*pinceC4();   /* le dôme se brise : elle se referme sur lui, puis se rouvre */
function rondeLibre(s,t){const R=P2T.r1,h=R.tenue[S.dk],a=R.h1-h-R.ferme,m=s.r0;return t<a+R.ferme?lerp(m,R.presse,es((t-a)/R.ferme)):t<R.h1?R.presse-4+4*Math.sin((t-a-R.ferme)*9+Math.PI/2):lerp(R.presse,R.large,es((t-R.h1)/R.ouvre))}
function frappeur(s,b){let m=0,d=9;for(let j=0;j<12;j++){const f=RON.reflet(s,j,b.t-P2S.rtap.a).f-.5,e=Math.abs(Math.atan2(Math.sin(f),Math.cos(f)));if(e<d){d=e;m=j}}return m}
/* ---------- tour de jeu ---------- */
function tourP2(){const n=LB.rageState.check(S,seuils(),true);if(LB.rageState.isFinal(S,true))return ultimeP2();const r=n||S.rageNext;S.rageNext=0;if(r===1)rage1P2();else if(r)rage2P2();else suite()}
function frappeP2(s){const G=S.g,rage=s.k!=='serie',n=LB.bossDmg(S.bossHp,seuils(),LB.hitDmg(1,LB.perfSeries(visees(s.b),s.parf))),p=['couronne','orbe','foudre'].includes(s.c.k)?P2G.heaume:s.c.k==='talon'?P2G.motte:P2G.cuirasse;
  s.fait=true;LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);son('impact');if(!rage)son('flamme');son('plaque');LB.impact.stop();secoue(CHOC.contre*(s.k==='ultime'?1.5:1));if(!rage||s.k==='rage2')TF.coup(p[0],p[1],LB.motion.reduced());vies();
  if(s.k==='rage1'){LB.feats.award('4-douze');G.bl=1;G.part=2;G.rang=0;G.tire=neufTir((G.tire.L[G.tire.L.length-1]||[]).slice(-1)[0]);G.tS=gt}else if(s.k==='rage2'||S.bossHp<=0&&G.bl<2){G.bl=2;G.tB=gt}   /* sans rage 2, l'ultime laisse la même blessure */
  if(S.bossHp<=0){G.tF=gt+P2T.fin.brise;G.etat='fin';tombe();return}
  G.etat='pause';S.suite=gt+(rage?P2T.apres:P2T.pause[G.part]+LB.repit()+s.lourd)}
/* ---------- un coup est jugé à son impact ---------- */
function reussiP2(s,b,parf,tenu){b.res='ok';LB.hero.stopped(S.pl,tenu);if(tenu===true)return S.fat0=gt,arretC4(...P2G.bouclier);if(b.g==='saut')LB.hero.saute();s.ok++;if(parf){s.parf++;S.perfects++}son('arret');LB.parfait.arret(P2G.bouclier[0],P2G.bouclier[1],VY+4,parf,s.parf===s.ok&&!s.rate)}
function rateP2(s,b){if(b.long)passeC4(b.k==='taille'?gt+CASSE.abat:s.t0+b.t);const G=S.g,y=s.b.find(x=>!x.res&&x!==b&&x.t>b.t);b.res='rate';s.rate=true;LB.parfait.fin();LB.hero.hurt(S.pl,y?y.t-(y.long||0)-b.t:99);if(b.k==='taille'){b.t=heureP2(s);b.long=0;b.perce=true;s.K=SE4.cles(s,s.de)};S.hp--;S.hits++;G.touche=gt;lacheBoule();son('touche');secoue(CHOC.touche);LB.feats.hit(b.g==='tenir'?'hold':'tap');vies();if(S.hp<=0){G.etat='mort';meurt()}}
function jugeP2(s){const p=S.pl,t=heureP2(s),n=s.b.find(b=>!b.res);if(n&&n.g==='tenir')leveC4(S.g,P2T.saut[0]);else if(n&&n.g==='lacher'&&n===cibleP2()&&leveC4(S.g,P2T.saut[0],'boule'))absorbeP2(n);
  for(const b of s.b.slice()){if(finiP2(b))continue;if(b.tot){if(gt>=b.tot){rateP2(s,b);if(S.mode!=='play')return}continue}const de=b.t-(b.long||0);
    if(b.res==='tient'){if(lacheC4(b,s.t0+b.t-CASSE.fin)){if(briseC4(b))rateP2(s,b)}else if(t>=b.t)reussiP2(s,b,false,true)}
    else if(t<de){if(b.g==='lacher'&&!b.pris)perduC4(b,VTX4.TV.ombre,s.t0+b.t);continue}
    else if(b.g==='rien')b.res='rien';
    else if(b.long){if(tenuC4())b.res='tient';else if(b.k!=='ronde'||t>=de+CASSE.grace)rateP2(s,b);else if(!b.pince&&t>=de+CASSE.grace-CASSE.chute){b.pince=true;S.serre=gt}}   /* personne sous le dôme : la ronde se referme, puis touche */
    else if(b.g==='lacher'&&S.g.charge&&S.g.charge.b===b){cedeC4(S.g);S.g.charge=null;romptP2(b)}   /* boule jamais relâchée */
    else if(LB.hero.stops(p))reussiP2(s,b,LB.hero.perfect(p,gt),b.g==='lacher'?'release':false);
    else rateP2(s,b);
    if(S.mode!=='play')return}}
/* ---------- un seul bouton : le prochain danger décide du geste ---------- */
const lacheBoule=()=>{const G=S.g;G.charge=null;for(const a of G.act)if(a.rel==null)a.rel=gt};
function cibleP2(){const s=scene();if(!s||S.g.etat!=='serie')return null;const t=heureP2(s);let m=null;for(const b of s.b){const de=b.t-(b.long||0);if(!b.res&&!b.tot&&b.t>t-.03&&de-t<P2T.vue[b.g]&&(!m||b.t<m.t))m=b}return m}
const absorbeP2=b=>{const G=S.g;G.charge={t0:gt,b};G.act[G.act.length-1].n=b.n;b.pris=true;son('charge')};
function appuieP2(){const G=S.g,p=S.pl,b=cibleP2(),g=b?b.g:'tap';if(p.s!=='ready'){LB.hero.press(p,p.g,gt);return}
  S.held=true;S.pressT=gt;
  if(g==='lacher'){G.act.push({k:'boule',t0:gt,rel:null});absorbeP2(b);return}
  if(!LB.hero.press(p,g==='saut'?'dodge':'block',gt))return;
  if(g==='saut'){G.act.push({k:'saut',t0:gt,rel:gt});son('elan')}else if(g==='tenir')G.act.push({k:'tenir',t0:gt,rel:null});else G.garde=gt;
  if(g==='rien'&&b.t-heureP2(scene())<P2S.leurre.a)renvoie(b)}
/* un appui sur un leurre : l'éclat visé se détache et lui revient. On peut encore l'arrêter ; la suite attend que ce soit fait */
function renvoie(b){const s=scene(),d=LB.hero.dur('block'),t=heureP2(s),r=coupP2('retour',t+d.act+d.rec+P2T.retour,{de:t,src:b});b.res='renvoye';b.appui=t;s.parf=-9;LB.feats.spoil('feinte');const y=s.b.filter(x=>x.t>b.t).sort((x,z)=>x.t-z.t)[0];
  if(y){const pas=r.t+P2T.recule+P2S[y.k].a+(y.long||0)-y.t;if(pas>0)s.b.forEach(x=>{if(x.t>b.t)x.t+=pas})}
  s.b.push(r);s.b.sort((x,z)=>x.t-z.t);s.K=SE4.cles(s,s.de);son('fend',1,1.2)}
/* le vortex cède : relâché trop tôt, jamais relâché, ou à bout de fatigue ; le dôme se brise, l'ombre tombe sur lui */
const romptP2=b=>{b.tot=gt+CASSE.boule;domeBrise()};
function relacheP2(){const G=S.g,c=G.charge,d=gt-S.pressT;if(!c){lacheBoule();return}const a=G.act.find(x=>x.k==='boule'&&x.t0===c.t0);G.charge=null;
  if(a)a.rel=gt;const b=c.b;if(!b.res&&heureP2(scene())<b.t-LB.hero.dur('dodge').act){romptP2(b);return}
  if(LB.hero.judgeRelease(d,S.dk)!=='ok'||!LB.hero.press(S.pl,'dodge',gt))return;G.lache=gt;son('bond')}
/* ---------- les bruits suivent l'image ---------- */
function bruitsC4(o,t0,L){for(let i=o.nC||0;i<L.length&&gt>=t0+L[i][1];i++){o.nC=i+1;if(gt<t0+L[i][1]+.3)son(L[i][0],1,L[i][2])}}
function bruitsP2(){const G=S.g;for(const s of G.sc){const t=heureP2(s);if(s.k==='entree'){while(S.mode==='intro'&&s.son<P2E.length&&t>=P2E[s.son][1]){const [k,x,r]=P2E[s.son++];if(t<x+.3)son(k,1,r)}if(S.mode==='intro'&&t<P2T.entree.marche){const n=Math.floor(t/BRUIT.pas);if(n!==s.pas){s.pas=n;son('pasNeige',.7,n%2?1:.93)}}continue}
    if(S.mode==='play')for(const b of s.b){const L=P2B[b.k];while(b.son<L.length&&t>=b.t+L[b.son][1]){const [k,d,r]=L[b.son++];if(t<b.t+d+.3&&b.res!=='renvoye')son(k,b.big?1.2:1,r)}}}
  /* le contre de rage 1 et celui de l'ultime : bougies, chaîne, coups, eau sur le fer */
  for(const x of G.sc)if(x.c&&GC4S[x.k])bruitsC4(x,x.t0+x.c.t,GC4S[x.k]);
  const joue=(n,t0,L)=>{for(let i=G[n]||0;i<L.length&&gt>=t0+L[i][1];i++){G[n]=i+1;if(gt<t0+L[i][1]+.3)son(L[i][0],1,L[i][2])}};joue('nS',G.tS,P2C.fend);joue('nB',G.tB,P2C.epaule);joue('nF',G.tF,P2C.brise)}
/* entre deux figures : les pièces de la prochaine blessure, une par image ; puis on rend celles qui ne serviront plus */
function cuisineP2(){const G=S.g,P=SE4.PL4;if(S.mode==='intro')return;const calme=S.mode!=='play'||G.etat==='pause',L=!calme?null:S.bossHp<=2?P.L2:G.bl?gt>G.tS+P2T.casse.pose+.2?P.L2:null:S.bossHp<S.bossMax?P.L1:null;
  if(G.bl&&gt>G.tS+P2T.r1.part+1.5)RON.vide();else if(!G.bl&&calme&&L&&!SE4.prepare(L)&&RON.prepare())return;
  if(calme&&S.bossHp<=2&&FS4.prepare())return;
  if(calme&&S.bossHp<=2&&SE4.PL4.Q.buste2&&CF4.tole.prepare())return;
  if(!(L&&SE4.prepare(L))&&G.bl&&gt>(G.bl>1?G.tB:G.tS)+.1)P.allege(G.bl)}
/* ---------- une image du monde ---------- */
function mondeP2(dt){const G=S.g;if(!G.pret){if(cuitP2()){S.t0=gt;S.suite+=dt;return false}G.pret=true;S.t0=gt;if(S.mode==='intro')ouvre('entree',[],{son:0})}
  const s=scene(),t=s?heureP2(s):0,R=P2T.r1,vers=(v,o,d)=>cl(v+(o?dt:-dt)/d),actif=s&&S.mode==='play',N=P2T.r2.nuit;
  G.nuit=vers(G.nuit,actif&&s.k==='rage2'&&t>N[0]&&(s.th==null||t<s.th+N[2]),s&&s.k==='rage2'&&s.th==null?N[1]:N[3]);
  G.serre=vers(G.serre,actif&&(s.k==='rage1'?t>R.h1-R.tenue[S.dk]-R.ferme&&t<R.h1:s.k==='rage2'&&t<2.2),.8);
  G.sc=G.sc.filter(x=>x===s||gt-x.t0<(x.th||(x.b.length?x.b[x.b.length-1].t:0))+P2T.traine);G.act=G.act.filter(a=>a.rel==null||gt-a.rel<1.4);
  for(const x of G.sc){const u=gt-x.t0;for(const b of x.b){if(!b.choc&&u>=b.t&&b.g!=='rien'&&b.k!=='ronde'){b.choc=1;G.sec.push([gt,b.k==='taille'?b.big?9:6:3])}}
    /* la salle se fend : une fissure par figure à la rage 2, une par temps à l'ultime ; elles restent */
    if(x.k==='rage2')[0,2,4].forEach((i,j)=>{if(G.fi[j]==null&&u>=x.b[i].t-1.1)G.fi[j]=gt});if(x.k==='ultime')x.b.filter(b=>b.k!=='retour').forEach((b,j)=>{if(j<6&&G.fi[j]==null&&u>=b.t)G.fi[j]=gt})}
  G.sec=G.sec.filter(e=>gt-e[0]<.4);
  cuisineP2();
  bruitsP2();return true}
function departP2(){const G=S.g;SE4.PL4.allege(0);G.sc=[];G.etat='pause';S.suite=gt+P2T.debut}
function avanceP2(dt){const G=S.g,p=S.pl;S.runT+=dt;LB.hero.step(p,dt);const s=scene();
  if(S.held&&(G.charge||G.act.some(a=>a.k==='tenir'&&a.rel==null))&&gt-ft0()>fat()){const c=G.charge;cedeC4(G);G.charge=null;if(c&&!c.b.res)romptP2(c.b)}   /* fatigue commune : la tenue cède */
  if(G.etat==='serie'){jugeP2(s);if(S.mode!=='play'||!s.b.every(finiP2))return;
    if(s.rate){G.etat='pause';S.suite=gt+P2T.rate+LB.repit()+(s.lourd||0);return}
    s.c={k:s.fc,t:heureP2(s)+P2T.avant};s.th=s.c.t+P2T.contre[s.fc];s.K=SE4.cles(s,s.de);G.etat='contre'}
  else if(G.etat==='contre'){const t=heureP2(s);if(!s.parti&&t>=s.c.t){s.parti=1;if(s.k==='rage2'||s.k==='ultime')G.cf=Object.assign({},G.cf,{[s.k==='rage2'?'sent2':'forge']:s.t0+s.c.t});son('riposte');if(s.k!=='serie')son('charge',1,.85);LB.feats.unlock('k-riposte')}if(t>=s.th)frappeP2(s)}
  else if(G.etat==='pause'&&gt>=S.suite)tourP2()}
