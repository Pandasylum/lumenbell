/* ---------- phase III : le déroulé ----------
   Tout vit dans S.g3. Un tour (sg) est une figure de la planche : ses coups (beats), chacun jugé à son instant b.t, puis le contre si tous sont arrêtés. P3.render dessine le même tour, au même instant.
   Un coup manqué coûte un PV et le contre ; la figure va au bout, puis le boss enchaîne. */
const {GEST}=P3;
const neufP3=dk=>({part:1,bd:LB.bossDiff(dk,'ch4',PARTIES[1].boss),dk,pret:false,sg:null,t0:0,n:0,tire:neufTir(),act:[],charge:null,touche:-9,soin:null,bl:[],lecon:false,recu:0,cf:null,qN:0,souvN:0,passage:null,plein:null,fin:0,frappe:-9});
const temps3=()=>gt-S.g3.t0;
/* une partie : ses PV, ses seuils, ses rages neuves */
function partie3(n){const G=S.g3,P=PARTIES[n];G.part=n;G.n=0;G.tire=neufTir();G.bd=LB.bossDiff(S.dk,'ch4',P.boss);S.bossHp=S.bossMax=G.bd.hp3;Object.assign(S,LB.rageState.fresh())}
/* ---------- fabriquer un tour ---------- */
function coups3(mots){const G=S.g3,n={},M=mots.split(' ').filter((k,i,L)=>k!=='|'),neufs=mots.split(' ').reduce((L,k,i,A)=>{if(k!=='|')L.push(A[i-1]==='|');return L},[]);return M.map((k,i,A)=>{const b={k};if(neufs[i])b.neuf=1;   /* '|' : un autre sort commence */n[k]=(n[k]||0)+1;if(['dard','livre','lune'].includes(k))b.i=n[k]-1;if(k==='fauche')b.i=2;if(k==='surgit'&&i===A.length-1)b.keep=2.8;
  if(P3T.de[k]){b.t=0;b.from=-(P3T.de[k][S.dk]||P3T.de[k])}if(k==='souv'||k==='arrache')b.im=DESSINS[G.souvN++%DESSINS.length];return b})}
const mots3=o=>S.dk==='easy'&&o.f||o.b;
/* sans deuxième rage (Facile, Normal), ce qu'elle lui aurait arraché part avec l'ultime de la partie */
const PLUS3={2:'nag',3:'queue'};
function lance3(o,rage,mots,poids){const G=S.g3,P=PARTIES[G.part],start=G.sg&&G.sg.w===P.w?P3.depart(G.sg,temps3(),gt):null;
  const sg=P3.seg(P.w,coups3(mots||mots3(o)),o.c,Object.assign({start:start||undefined,bl:G.bl.slice(),gain:o.bl||null},o.o));
  /* contre de la lune : elle finit de s'éteindre avant qu'il file vers elle, la scène suit sans coupe */
  if(sg.contre&&o.c!=='eclat')sg.len=sg.th+LB.recup('ok',poids)-P3T.suite.signe;sg.poids=poids;sg.rage=rage||0;if(rage===3&&!G.bl.includes(PLUS3[G.part]))sg.plus=PLUS3[G.part];if(S.dk==='easy'&&o.f)sg.entier=o.b.split(' ').pop();   /* Facile raccourcit la figure : après un raté, son répit reste au moins celui de la figure entière (P3.perdu) */
  if(o.im)sg.beats.forEach(b=>{if(b.k==='souv')b.im=o.im});sg.ok=sg.parf=0;
  pose3(sg);return sg}
function pose3(sg){const G=S.g3;G.sg=sg;G.t0=gt;G.act=G.act.filter(a=>gt-a.t0<1);G.charge=null}
/* ---------- tour du boss ---------- */
function tour3(){const G=S.g3,P=PARTIES[G.part];if(G.part===1&&S.bossHp<=2&&lecon3())return;
  const n=LB.rageState.check(S,seuils(),true);
  if(LB.rageState.isFinal(S,true)){S.finalDone=true;S.rageNext=0;colere3(2);return lance3(P.ult,3)}
  const r=n||S.rageNext;S.rageNext=0;if(r){colere3(r);return lance3(P.rages[r-1],r)}
  const N=tirage(G.tire,P.sorts,G.n),L=N.map(k=>SORTS3[k]),o=L[L.length-1];let m=L.map(mots3).join(' | ');   /* le contre est celui du dernier sort */
  if((SOUV3[S.dk][G.part]||[]).includes(G.n)&&G.vuSouv!==G.part+'-'+G.n){G.vuSouv=G.part+'-'+G.n;m='souv '+m}
  if(S.dk==='hard'&&G.part>1&&GEST[m.split(' ').pop()]==='tap'&&(G.part===3||G.n%3===2))m+=' arrache';
  lance3(o,0,m,POIDS3[N[N.length-1]])}
/* la leçon : un souvenir seul, avant le dernier sort du Scribe */
function lecon3(){const G=S.g3;if(G.lecon||S.d.trial||S.dk==='hard')return false;G.lecon=true;const sg=P3.seg('arch',coups3('souv'),null,{});sg.rage=0;sg.ok=sg.parf=0;pose3(sg);return true}
function colere3(){son(S.g3.part===1?'scribe':'hurle');TF.rage();secoue(CHOC.rage)}
/* ---------- juger un coup ---------- */
const suiv3=b=>{const L=S.g3.sg.beats,x=L.slice(L.indexOf(b)+1).find(q=>!['rien','libre'].includes(GEST[q.k]));return x?x.t-temps3():99};
function arrete3(b,parf,tenu){const sg=S.g3.sg;b.res='ok';b.tr=temps3();LB.hero.stopped(S.pl,tenu);if(tenu===true)return S.fat0=gt,arretC4(P3.VX+70,P3.HY-90);if(GEST[b.k]==='saut')LB.hero.saute();sg.ok++;if(parf){sg.parf++;S.perfects++}son('arret');LB.parfait.arret(P3.VX+70,P3.HY-90,P3.HY+4,parf,sg.parf===sg.ok&&!sg.rate)}
function rate3(b){if(b.from!=null)passeC4(b.k==='feuillet'?gt+CASSE.abat:S.g3.t0+b.t);const G=S.g3,sg=G.sg;b.res='rate';b.tr=temps3();sg.rate=true;LB.parfait.fin();LB.hero.hurt(S.pl,suiv3(b));if(b.k==='feuillet'&&b.from!=null){b.from=null;b.t=temps3();P3.refait(sg)}   /* plus de dôme : la page s'abat tout de suite */
  S.hp--;S.hits++;G.touche=gt;G.charge=null;lache3();son('touche');secoue(CHOC.touche);LB.feats.hit(GEST[b.k]==='tenir'?'hold':'tap');vies();
  P3.perdu(sg,LB.recup('rate',sg.poids)-P3T.suite.signe);if(S.hp<=0)meurt()}
const lache3=()=>S.g3.act.forEach(a=>{if(a.rel==null)a.rel=gt});
function juger3(){const G=S.g3,sg=G.sg,t=temps3(),p=S.pl,n=sg.beats.find(b=>!b.res||b.res==='tient');if(n&&GEST[n.k]==='tenir')leveC4(G,P3T.saut);else if(n&&GEST[n.k]==='relache'&&n===cible3()&&leveC4(G,P3T.saut,'charge'))absorbe3(n);
  for(const b of sg.beats){if(b.res==='ok'||b.res==='rate')continue;const g=GEST[b.k];
    if(b.res==='tient'){if(lacheC4(b,G.t0+b.t-CASSE.fin)){if(briseC4(b))rate3(b)}else if(t>=b.t)arrete3(b,false,true);if(S.mode!=='play')return;continue}
    if(g==='tenir'&&b.from!=null){if(b.k!=='feuillet'&&t<b.from+CASSE.grace)serreC4(b,t,b.from+CASSE.grace);if(t<b.from+(b.k==='feuillet'?0:CASSE.grace))break;if(tenuC4())b.res='tient';else rate3(b);if(S.mode!=='play')return;continue}
    if(t<b.t){if(g!=='relache'||b.tot||b.h0!=null)break;if(b.k!=='larme'){perduC4(b,VTX4.TV[b.k],G.t0+b.t);break}
      if(t<b.t-VTX4.TV.encre.ferme+VTX4.EN.passe)break;passeC4(G.t0+b.t);rate3(b);if(S.mode!=='play')return;continue}   /* l'encre passe sur lui : sans dôme au contact, il est touché tout de suite */
    if(g==='libre'){b.res='ok';continue}
    if(g==='rien'){if(t<b.t+P3T.souv.apres)break;b.res='ok';son('souvenir');continue}
    if(g==='tenir')tenuC4()?arrete3(b,false,true):rate3(b);
    else if(g==='relache'){if(G.charge&&G.charge.b===b){cedeC4(G);G.charge=null;rompt3(b)}else rate3(b)}   /* boule jamais relâchée : elle cède */
    else LB.hero.stops(p)?arrete3(b,LB.hero.perfect(p,gt),false):rate3(b);
    if(S.mode!=='play')return}}
/* un souvenir bloqué ou esquivé rebondit : le boss l'avale, un PV rendu, jamais au-dessus du départ de la partie ; la suite de la figure se décale */
function renvoie3(b){const G=S.g3;P3.renvoie(G.sg,b,temps3());b.res='ok';G.soin=gt+P3T.souv.gain;son('renvoi');LB.feats.spoil('souvenir')}
/* ---------- un seul bouton : le prochain danger décide du geste ---------- */
function cible3(){const G=S.g3,sg=G.sg,t=temps3();if(!sg||G.passage)return null;
  for(const b of sg.beats){if(b.res==='tient')return b;if(b.res)continue;const g=GEST[b.k];if(g==='libre')continue;
    if(g==='rien'){if(t>b.t-P3T.souv.avant)return b;if(t<b.t)return null;continue}
    return b.t-t<P3T.vue[g]+(b.from!=null?b.t-b.from-1:0)?b:null}
  return null}
const absorbe3=b=>{S.g3.charge={t0:gt,b};b.h0=b.h1=temps3();b.T0=b.t;son('charge')};
function appuieP3(){const G=S.g3,p=S.pl,b=cible3(),g=b?GEST[b.k]:'tap';
  if(p.s!=='ready'){LB.hero.press(p,p.g,gt);return}
  S.held=true;S.pressT=gt;
  if(g==='relache'){G.act.push({k:'charge',t0:gt,rel:null});absorbe3(b);return}
  if(!LB.hero.press(p,g==='saut'?'dodge':'block',gt))return;
  if(g==='rien')renvoie3(b);
  G.act.push(g==='saut'?{k:'saut',t0:gt,rel:gt}:{k:g==='tenir'?'tenir':'block',t0:gt,rel:null});if(g==='saut')son('elan')}
function relacheP3(){const G=S.g3,c=G.charge;lache3();if(!c)return;G.charge=null;const b=c.b,t=temps3();if(b.res)return;
  if(LB.hero.judgeRelease(gt-S.pressT,S.dk)==='ok'&&t>=b.t-LB.hero.dur('dodge').act){const parf=b.t-t<=LB.HERO_T.block.perf;b.t=t;G.act.push({k:'cast',t0:gt,rel:gt});son('bond');arrete3(b,parf,'release')}
  else rompt3(b)}
/* le vortex cède : relâché trop tôt, jamais relâché, ou à bout de fatigue ; le dôme se brise, la boule tombe sur lui */
function rompt3(b){b.t=temps3()+CASSE.boule;b.tot=S.g3.t0+b.t;b.h0=null;S.g3.act=S.g3.act.filter(a=>a.k!=='charge');domeBrise()}
/* ---------- le contre touche ---------- */
function frappe3(){const G=S.g3,sg=G.sg;sg.frappe=true;G.frappe=gt;const n=sg.rage===3?P3T.ultime:LB.bossDmg(S.bossHp,seuils(),LB.hitDmg(1,LB.perfSeries(sg.ok,sg.parf)));   /* le contre de l'ultime : assez pour achever le boss même s'il vient de reprendre un PV sur un souvenir renvoyé */
  LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);
  son(sg.contre.k==='delie'?'lettres':'impact');if(sg.contre.k==='delie'||!sg.rage)son('flamme');LB.impact.stop();if(sg.rage)TF.coup(...P3.cible(sg),LB.motion.reduced());if(sg.gain&&!G.bl.includes(sg.gain)){G.bl.push(sg.gain);son('casse');son('gronde')}if(sg.plus&&!G.bl.includes(sg.plus)){G.bl.push(sg.plus);G.qN=sg.plus==='queue'?1:0;son('casse')}
  if(!sg.rage)G.n++;LB.feats.unlock('k-riposte');vies();
  if(S.bossHp<=0&&G.part===3){const tard=temps3()-sg.th;if(sg.contre.k==='fin')CF4.finPrend(cx);S.mode='ko';S.t0=gt;passage3('fin');G.t0-=tard;LB.scene.joue('p3out',()=>{G.fin=1;saute3();cartePhase()},S.d.trial);if(LB.feats.hits()===G.recu)LB.feats.award('4-mordu');LB.feats.won(CHAPTER.n,3,{hp:S.hp,final:true})}}
/* ---------- passages, sans arrêt ni carton : la plume quitte la main ; la lune est avalée ; la salle revient ---------- */
function passage3(k){const G=S.g3,C=G.sg&&G.sg.contre,casse=k==='lune'&&C?Math.max(0,temps3()-C.t-GC4_T.ponton.bout):0;pose3(k==='naissance'?P3.trSeg():{w:'void',beats:[],len:k==='lune'?P3.LU.len:P3.finLen,draw:k==='lune'?P3.luneDraw:P3.finDraw,bl:G.bl.slice()});G.passage=k;G.sg.casse=casse;G.sg.ok=G.sg.parf=0;S.held=false;G.act=[];
  if(k==='naissance'){$('live').textContent=TXT[3].naissance();if(!LB.feats.hits())LB.feats.award('4-copie');G.recu=LB.feats.hits();partie3(2);S.bossHp=0;G.plein=[P3.NAIT[0],P3.NAIT[1]]}
  if(k==='lune'){partie3(3);S.bossHp=0;G.plein=P3.LU.fill}
  if(k!=='fin'&&!LB.scene.joue('p3'+k,saute3,S.d.trial))saute3();
  vies()}
/* la scène d'un passage menée à sa dernière image (passée, ou Épreuve) */
function saute3(){const G=S.g3;G.t0=gt-G.sg.len}
/* la barre repart à pleine, PV après PV */
function remplit3(){const G=S.g3,F=G.plein;if(!F)return;const n=Math.min(S.bossMax,Math.floor(S.bossMax*cl((temps3()-F[0])/(F[1]-F[0]))+1e-6));if(n!==S.bossHp){S.bossHp=n;vies();if(G.passage==='lune')son('ting',.6,.8+.05*n)}if(n>=S.bossMax)G.plein=null}
/* ---------- calques : cuits d'avance, un par image, dans les moments sans coup ---------- */
function cuit3(){const G=S.g3,sg=G.sg,t=temps3();if(!sg)return;
  const calme=S.mode!=='play'||G.passage||t<.35||sg.contre&&t>sg.contre.t+.9*(sg.th-sg.contre.t)+.5||!sg.contre&&t>sg.len-.6;if(!calme)return;
    if(P3.prepare(G.part>1||S.bossHp<=P3T.avance?'requin':'sorts'))return;   /* le vide et le requin n'attendent en mémoire qu'à la fin du Scribe */
  if(G.passage==='lune'){P3.BLW.prevoir(1,{mus:1,dos:1});return}
  /* le corps blessé de la rage qui vient : prêt avant qu'elle commence */
  if(G.part>1){const P=PARTIES[G.part],k=seuils().indexOf(S.bossHp),o=S.bossHp<=LB.BOSS_RULES.finalHp?P.ult:k>=0?P.rages[k]:null,b=sac3(G.bl);if(o&&o.bl)b[o.bl]=1;if(o===P.ult)b[PLUS3[G.part]]=1;if(P3.BLW.prevoir(G.part===3?1:0,b))return}
  if(G.part===3&&S.bossHp<=P3T.avance)P3.prepare('salle')}
/* ---------- une image de jeu ---------- */
function entree3(){const E=P3T.entree,sg=P3.seg('arch',[],null,{walk:true});sg.len=E.len;sg.ok=sg.parf=0;pose3(sg);S.g3.passage='entree'}
function depart3(){const G=S.g3;G.passage=null;const sg=P3.seg(PARTIES[G.part].w,[],null,{bl:G.bl.slice()});sg.len=P3T.debut;sg.ok=sg.parf=0;pose3(sg)}
/* reprise après une défaite contre le requin, avant ou après la lune : au début du Grand Blanc */
function reprend3(){const G=S.g3;G.bl=[];G.lecon=true;partie3(P3T.reprise)}
/* avant la première image, la salle (ou l'île) se cuit pièce par pièce derrière un noir court ; l'horloge de la phase attend */
function pret3(){const G=S.g3;if(G.pret)return true;const n=G.part===1?'salle':'requin';if(P3.prepare(n)||G.part>1&&P3.BLW.prevoir(G.part===3?1:0,sac3(G.bl))){S.t0=gt;G.t0=gt;return false}G.pret=true;G.clair=gt;return true}
const sac3=L=>{const b={};L.forEach(x=>{b[x]=1});return b};
function monde3(){const G=S.g3;if(S.mode==='intro'&&!G.sg)entree3();cuit3();bruits3();if(G.soin!=null&&gt>=G.soin){G.soin=null;if(S.bossHp>0&&S.bossHp<S.bossMax&&S.mode==='play'){S.bossHp++;son('avale');vies()}}}
function avance3(dt){const G=S.g3;if(!pret3())return;monde3();
  if(S.mode==='intro'){if(S.d.trial||temps3()>=P3T.entree.len)carteEntree();return}
  if(S.mode==='dead'){if(gt-S.t0>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){const t=temps3();if(S.d.trial){if(gt-S.t0>=LB.scene.chute())cartePhase();return}if(t>=P3T.fin.musique)G.fin=1;if(t>=G.sg.len)cartePhase();return}
  if(S.mode!=='play')return;
  S.runT+=dt;LB.hero.step(S.pl,dt);
  if(S.held&&gt-ft0()>LB.HERO_T.release.fatigue[S.dk]){const c=G.charge;cedeC4(G);G.charge=null;if(c&&!c.b.res)rompt3(c.b)}   /* fatigue commune : la tenue cède */
  G.act=G.act.filter(a=>a.rel==null||gt-a.rel<1.2);
  const sg=G.sg,t=temps3();
  if(G.passage){remplit3();if(t>=sg.len){LB.scene.fin();G.passage=null;if(sg.w==='arch')P3.vide('salle');const s=P3.seg(PARTIES[G.part].w,[],null,{bl:G.bl.slice()});s.len=.1;s.ok=s.parf=0;pose3(s)}return}
  juger3();if(S.mode!=='play')return;
  if(sg.contre&&!sg.rate&&!sg.frappe){if(!sg.riposte&&t>=sg.contre.t){sg.riposte=1;{const k=CF4_T.rage[sg.script];if(sg.rage&&k)G.cf={k,t0:G.t0+sg.contre.t}}son('riposte');if(sg.rage&&sg.contre.k!=='delie')son('charge',1,.85)}if(!sg.matiere&&CONTRE3[sg.contre.k]&&t>=sg.th+CONTRE3[sg.contre.k][1]){sg.matiere=1;son(CONTRE3[sg.contre.k][0])}if(t>=sg.th)frappe3()}
  if(S.mode==='play'&&t>=sg.len){if(S.bossHp<=0)passage3(G.part===1?'naissance':'lune');else tour3()}}
/* ---------- les bruits suivent l'image : chacun sonne à son instant, une fois ---------- */
function bruits3(){const G=S.g3,sg=G.sg;if(!sg)return;const t=temps3();
  for(const b of sg.beats){const L=BRUIT3[b.k];if(!L)continue;b.sons=b.sons||0;while(b.sons<L.length&&t>=(b.from!=null&&L[b.sons][2]?b.from:b.t)+L[b.sons][1]){const x=L[b.sons++];if(t<(b.from!=null&&x[2]?b.from:b.t)+x[1]+.3)son(x[0])}}
  {const L=sg.contre&&!sg.rate&&GC4S[sg.rage&&CF4_T.rage[sg.script]||sg.contre.k];if(L)bruitsC4(sg,G.t0+sg.contre.t,L)}
  const L=BRUIT3['_'+(G.passage||'')];if(L){sg.sons=sg.sons||0;while(sg.sons<L.length&&t>=L[sg.sons][1]){const x=L[sg.sons++];if(t<x[1]+.3)son(x[0])}}}
