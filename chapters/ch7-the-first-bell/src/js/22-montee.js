/* ---------- la montée (phase I) : le combat en direct dans les six salles ----------
   Le dessin (10-montee.js) est une fonction du temps : une salle est une suite Q (le fantôme sort, son géant se lève, des passes d'un combo, notre esprit, le salut), un combo est une table m de gestes g.
   Sur la planche tout est connu d'avance ; ici la même table est VIVANTE : le joueur appuie, on écrit dans le geste ce qui s'est passé (réussi, raté, quand), et le dessin suit. Rien d'autre n'est dessiné.
   Ce qu'on écrit dans un geste est ce que la planche y écrivait (docs/planches/src-c7-montee-combos/suite6.js) : g.rate raté, g.tt quand il est touché, g.casse quand le dôme cède, g.nu sans dôme, g.t1 quand il relâche.
   S.m = { k salle, v combos tirés (un par salle), Q, p passe en cours, t0 (heure de la salle = gt - t0), L gestes du Veilleur à montrer (gardes, sauts, dômes), gagne : il est percé, leurre : le geste qui le touchera, sons à venir }
   Règles : un raté coûte 1 PV, le combo va au bout, le géant ne s'ouvre pas, le même combo repart ; tout arrêté, il s'ouvre, un appui le perce ; percer manqué ne coûte rien. Six contres, une lanterne chacun. Défaite : tout en bas, mêmes combos. */
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats, teinte du chapitre */
const secoue=n=>{S.shake=Math.max(S.shake,n)};
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>S.ph===1?[650,260]:S.p&&S.p.F?cibleP():C7P.GARDE,fixe:()=>LB.motion.reduced()});
const MO=C7M.MOTEUR,LOIN=1e6,TENU=g=>g.k==='tenir'||g.k==='relâcher';
/* ---------- la partie ---------- */
let tirage=null;   /* un combo par salle, tiré au départ (0 à 1), gardé après une défaite */
const tire7=()=>{tirage=Array.from({length:M7T.salles},()=>Math.random())};
const vues=k=>+LB.store.get(LB.key(k),0)||0,note7=(k,n)=>LB.store.set(LB.key(k),String(Math.max(vues(k),n)));   /* « salles » : apparitions déjà vues ; « lanternes » : salles déjà gagnées. Elles sont plus courtes la fois d'après */
const neufM=()=>({k:-1,Q:null,p:null,t0:0,L:[],sons:[],noir:gt,gagne:false,prem:false});
const heureM=()=>gt-S.m.t0;
/* une salle neuve ; elle commence quand son image est là */
function salle(k){const M=S.m;Object.assign(M,{k,Q:null,p:null,L:[],gagne:false,leurre:null,sons:[],fin:null});S.dome.t0=S.dome.brise=null;S.held=false;M.leve=null;IMAGES.garde([k+1,k+2]);IMAGES.charge(k+1);if(k+2<=M7T.salles)IMAGES.charge(k+2);else SOMMET.charge();batis7(k)}
function ouvreSalle(){const M=S.m,k=M.k,A=M.arrive?M7T.arrive:null,d=M.prem&&!k?M7T.attend:A?A.d:0,revu=vues('salles')>k&&!(M.prem&&!k),vite=A&&revu,so=vite?A.sort:[.9+d,3.1+d],le=vite?A.leve:[3.1+d,6.5+d];M.arrive=false;
  C7M.ET.n={easy:0,normal:1,hard:2}[S.dk];C7M.ET.rate=0;C7M.ET.six=LB.choixVharos()!=='sacrifier';C7M.entre(k);
  /* son géant se cuit pendant que le Veilleur entre, une pièce par image ; celui de la première salle sous le texte, sinon (Réessayer, Épreuve) ici, d'un trait, avant sa première image */M.tiede=k?C7M.pretG(k):null;if(!k&&!M.filme)for(const _ of C7M.pretG(0));
  const L=C7M.SO7[k],v=Math.floor(tirage[k]*L.length);M.v=v;LB.feats.vu('7-musee',k+'.'+v,C7M.SO7.flatMap((l,i)=>l.map((c,j)=>i+'.'+j)));M.t0=gt-(A?A.t:revu?M7T.revu:0);M.court=vues('lanternes')>k;M.fait=false;
  M.Q={k,v,S:L[v],sort:so,leve:le,passes:[],coups:[],pv:[],chocs:[],sols:[]};fins7(LOIN);M.noir=A||M.filme?-9:gt;/* le film l'a mené à sa place : il y est déjà */if(M.filme){M.filme=false;M.t0=gt-M7T.carte}M.der=0;M.parf=M.taps=0;
  note7('salles',k+1);if(!revu||A)sonne7('fantome',so[0]);sonne7(P1V[k][0],le[0]+.2);passe7(le[1]+.05)}
/* les instants d'après le percer ; T : départ de notre esprit */
function fins7(T){const Q=S.m.Q,dl=MO.GS.DL!=null?MO.GS.DL:Q.k<5?1.65:2.4,c=T+C7M.DC();Object.assign(Q,{contre:T,choc:c,libre:[c+1.48+dl,c+2.48+dl],valide:[c+2.58+dl,c+4.58+dl],rentre:[c+4.78+dl,c+6.98+dl]});const M=S.m;
  if(LB.motion.reduced()){Q.pars=M.court?LOIN:Q.rentre[1]+.5;M.fin=M.court?Q.valide[1]+M7T.revuFin:Q.pars+M7T.sort;return}
  /* le passage (29-passage.js) l'emmène ; déjà vue, le fantôme rentre plus vite */if(M.court)Q.rentre=[Q.valide[1]+.1,Q.valide[1]+1.3];Q.pars=LOIN;M.fin=Q.rentre[1]+M7T.pose}
/* ---------- une passe : le combo du début ---------- */
/* le début visible du sort tenu : la première pose de son géant ; salle I (combos écrits à la main) : 1,3 s avant, comme les autres */
function debut7(g,m){const a=g.a;return a&&a.geste?a.geste(a,m)[0][0]:g.a0-1.3}
function passe7(t){const M=S.m,Q=M.Q,N=C7M.NIV[C7M.ET.n],m=Q.S.mk(N.pas,C7M.ET.n);
  m.per=m.g.filter(g=>g.k==='percer');m.op=m.per[0].op;if(m.op2)m.op2=LOIN+3;m.dur=LOIN;
  for(const g of m.g){g.pl=g.t;   /* pl : l'instant prévu par la planche */
    if(g.k==='percer'){g.t=LOIN;if(g.deux)g.op=LOIN+3}
    else if(g.k==='sauter')g.t=LOIN;
    else if(g.k==='tenir'){g.sans=1;g.kv=0;g.a0=g.f==null?m.f:g.f;g.deb=debut7(g,m)}
    else if(g.k==='relâcher'){g.sans=1;g.kv=0;g.a0=g.t;g.pl=g.t1;g.t1=LOIN;g.re=0;g.deb=debut7(g,m)}
    else if(g.k==='marteler'){g.nb=g.tc.length;g.tc=[];g.pl=g.t1;g.t1=LOIN;g.but=0}}
  /* avant le marteler gagné, il ne s'ouvre pas et rien ne suit */
  if(m.g[m.g.length-2].k==='marteler')m.op=m.per[0].op=LOIN+1;
  m.gv=m.g;m.liens=m.g.slice();M.p={t,m,fin:LOIN};Q.passes.push(M.p);M.leurre=null;M.mart=null;M.rate=false;M.parf=M.taps=0;listes();bruits();return M.p}
/* les coups et les chocs de toutes les passes, pour les secousses et les marques au sol */
function listes(){const Q=S.m.Q;Q.coups=[];Q.chocs=[];Q.sols=[];for(const {t,m} of Q.passes){for(const c of m.coups)Q.coups.push(t+c);for(const [c,f] of m.chocs)Q.chocs.push([t+c,f]);for(const c of m.sols)Q.sols.push(t+c)}}
/* la suite du combo vient de changer : la pose du géant repart de là où elle était */
function refait(){const M=S.m,m=M.p.m,s=heureM()-M.p.t,old=m.kp;listes();if(!old)return;m.kp=null;M.Q.S.corps(s,m);const n=m.kp;if(!n)return;
  const w=x=>{const u=(x-s)/M7T.lie,B=n(x);if(u>=1){if(m.kp===w)m.kp=n;return B}const A=Object.assign({},old(x)),q=doux(u),R=Object.assign({},B);for(const i in R)if(typeof R[i]==='number'&&typeof A[i]==='number')R[i]=A[i]+(R[i]-A[i])*q;return R};m.kp=w}
/* tout ce qui suit le geste g glisse de d secondes (marteler dure ce que le joueur le fait durer) */
function glisse7(m,g,d){const i=m.L.indexOf(g.a),av=g.a.f1,un=(o,K)=>{for(const n of K)if(typeof o[n]==='number'&&o[n]<LOIN)o[n]+=d};
  for(const a of m.L.slice(i+1)){un(a,['t','f','f1','nb','v','v0','plein','vr','vh','fin']);if(a.e)a.e=a.e.map(x=>x+d);const h=a.g;un(h,['t','t1','f','v0','plein','imp','fe','a0','pl','deb']);if(h.tc)h.tc=h.tc.map(x=>x+d)}
  m.coups=m.coups.map(c=>c>av?c+d:c);m.chocs=m.chocs.map(([c,f])=>[c>av?c+d:c,f]);g.a.f1+=d;for(const s of S.m.sons)if(s.t-S.m.p.t>av)s.t+=d;
  if(m.g.some(h=>h.k==='percer')&&i<m.L.length-1){m.op+=d;m.per[0].op=m.op}}
/* ---------- les bruits ---------- */
const sonne7=(n,t,v)=>{S.m.sons.push({n,t,v:v==null?1:v})};
function bruits(){const M=S.m,{t,m}=M.p;for(const [n,q,d,v] of P1S[M.k][M.v]||[]){const nait=q.endsWith('n'),a=m.L&&m.L.find(a=>a.no===parseInt(q));const x=m.L?a&&(nait?a.nb:a.k==='marteler'||a.k==='tenir'?a.f:a.t):m[q];if(x)sonne7(n,t+x+d,v)}}
/* ---------- juger ---------- */
const suivant7=()=>{const M=S.m,p=M.p;if(!p||M.gagne)return null;const s=heureM()-p.t;return p.m.g.find(g=>!g.res&&(g.k!=='percer'||s>=g.op))||null};
const tenus7=()=>{const M=S.m,p=M&&M.p;if(!p||M.gagne)return[];const N=C7M.NIV[C7M.ET.n],o=M.t0+p.t;return p.m.g.filter(TENU).map(g=>{const v=g.k==='relâcher',h=g.h||(g.h={g,autour:v,vortex:v,res:null});h.a=o+g.a0;h.b=o+(v?(g.plein==null?p.m.plein:g.plein)+N.fen:g.t1);return h})};
function reussi7(g){g.res='ok';if(g.k==='relâcher'){/* il est parti : la suite de son vol se compte de là */const M=S.m,m=M.p.m,s=heureM()-M.p.t,A=g.a||m,av=A.vh;g.t1=A.vr=s;A.vh=s+av-g.pl;m.chocs=m.chocs.map(q=>q[0]===av?[A.vh,q[1]]:q);if(m.g[m.g.length-1].k==='percer'&&m.per[0]===m.g[m.g.indexOf(g)+1])m.op=m.per[0].op=A.vh+.8;refait();sonne7('explose',M.p.t+A.vh,.8)}}
/* touché : g le geste raté, dt : quand le coup le plie, à partir de maintenant */
function rate7(g,dt){const M=S.m,p=M.p,m=p.m,s=heureM()-p.t;g.res='rate';g.rate=g.rate||1;if(g.tt==null)g.tt=s+(dt||0);
  if(!M.rate){M.rate=true;m.rv=1;m.g=m.g.filter(q=>q.k!=='percer')}M.leurre=null;M.mart=null;finRate();refait();
  const y=m.g.find(q=>!q.res&&q!==g&&q.k!=='ne rien faire');LB.parfait.fin();LB.contre.reset();LB.hero.hurt(S.pl,y?(TENU(y)?y.a0:y.imp||y.pl)-s:99);S.held=false;M.L=M.L.filter(l=>TENU(l));
  S.hp--;S.hits++;S.hurtT=gt;son('touche');secoue(CHOC.touche);LB.feats.hit({tenir:'hold','relâcher':'hold','ne rien faire':'bouge',marteler:'mou'}[g.k]||'tap');vies();if(S.hp<=0)meurt()}
/* un combo raté finit de se jouer ; la même pause que sur la planche, puis il recommence */
function finRate(){const {m,t}=S.m.p,N=C7M.NIV[C7M.ET.n],der=m.g[m.g.length-1],L=m.g.reduce((n,q)=>Math.max(n,q.casse||0,q.t1<LOIN?q.t1:q.pl,q.k==='sauter'?q.imp:q.t<LOIN?q.t:0),0);m.fin=der.k==='relâcher'&&der.rate&&der.tt!=null?der.tt+LB.recup('rate'):L+LB.recup('rate');S.m.p.fin=t+m.fin}
function juger7(){const M=S.m,p=M.p,m=p.m,pl=S.pl,s=heureM()-p.t,x=suivant7();
  if(S.held&&x&&TENU(x)&&x!==M.leurre)LB.tenir.leve(S.dome,gt,M.t0+p.t+x.deb);
  for(const h of LB.tenir.pas(S.dome,tenus7(),gt)){const g=h.g;if(h.res==='ok'){LB.hero.stopped(pl,g.k==='relâcher'?'release':true);LB.contre.reset();son('arret');reussi7(g)}else{if(h.pris==null)g.nu=1;rate7(g);if(S.mode!=='play')return}}
  for(const h of tenus7())if(h.tombe!=null&&h.g.casse==null){/* le dôme vient de céder : ce qu'il tenait retombe */const g=h.g;g.casse=s;g.rate=1;g.tt=h.tombe-M.t0-p.t;g.amb=!S.dome.bleu;if(!M.rate){M.rate=true;m.rv=1;m.g=m.g.filter(q=>q.k!=='percer');M.leurre=null}finRate();refait()}
  if(S.held&&S.dome.brise===gt)S.held=false;
  for(const g of m.g.slice()){if(g.res)continue;
    if(g.k==='bloquer'||g.k==='sauter'){const q=g.k==='sauter'?g.imp:g.t;if(s<q)continue;M.taps++;
      if(g!==M.leurre&&LB.hero.stops(pl)&&(pl.g==='dodge')===(g.k==='sauter')){const parf=LB.hero.perfect(pl,gt);LB.hero.stopped(pl);if(g.k==='sauter')LB.hero.saute();else{const G=M.L.find(l=>l.k==='bloquer');g.ap=G?G.ap-p.t:s-.11;M.L=M.L.filter(l=>l!==G);son('arret');if(parf)g.pf=1;else g.pf=0}
        if(parf){S.perfects++;M.parf++}g.res='ok';LB.parfait.arret(C7M.HX+100,C7M.ZV-88,C7M.ZV+2,parf,M.parf===M.taps&&!M.rate);LB.contre.reset()}
      else rate7(g,g.k==='sauter'?0:.03);if(S.mode!=='play')return}
    else if(g.k==='ne rien faire'){if(s>=g.t1){g.res='ok';LB.feats.gesture('still')}}
    else if(g.k==='marteler'){if(s>=g.a.f-LB.marteler.BRAS.tot)martele7(g,s);if(S.mode!=='play')return}
    else if(g.k==='percer'&&s>=g.op+MO.FEN[C7M.ET.n]){/* manqué : il se referme, rien d'autre */g.res='rate';g.rate=1;g.t1=g.op+MO.FEN[C7M.ET.n];if(g.deux)m.rp2=1;else m.rp=1;m.fin=g.t1+LB.recup('rate');p.fin=p.t+m.fin;LB.parfait.fin();refait()}}}
/* marteler : les règles du Chapitre VI ; chaque appui le repousse, il regagne entre deux, sans appui le bouclier cède */
function pousse7(g,s){const m=S.m.mart,M=M7M;m.but+=(1+M.dr*(g.nb-1)/M.cad)/g.nb;m.der=gt;g.tc=g.tc.concat(s);g.but=Math.min(1,m.but);son('pousse',.7+.3*borne(m.but));refait()}
function martele7(g,s){const M=S.m,p=M.p,m=p.m,o=g.a.f;if(s<o)return;const r=M.mart||(M.mart={but:0,der:gt});if(g.tot&&M.leurre!==g){g.tot=0;pousse7(g,s)}
  const rep=gt-r.der;r.but=Math.max(0,r.but-S.dt*(rep>M7M.souple?M7M.retour:M7M.dr));g.but=Math.min(1,r.but);
  if(rep>=LB.marteler.BRAS.brise){g.casse=g.t1=s;m.chocs=m.chocs.filter(q=>q[0]!==g.a.f1+.3).concat([[s+.1,.9]]);S.dome.brise=gt;S.dome.bleu=true;son('casse');M.mart=null;rate7(g,.1);return}
  if(r.but>=1){glisse7(m,g,s-g.a.f1);g.t1=s;g.res='ok';if(m.g[m.g.length-1].k==='percer'&&m.per[0]===m.g[m.g.indexOf(g)+1])m.op=m.per[0].op=s+.75;M.mart=null;LB.hero.stopped(S.pl);LB.tuto.note('hammer');LB.feats.unlock('6-marteler');sonne7('explose',p.t+s+.3,.9);refait();return}
  /* tant qu'il dure, la suite attend */if(s+.3>g.a.f1)glisse7(m,g,s+.3-g.a.f1)}
/* ---------- un seul bouton ---------- */
function appuieM(){const M=S.m,pl=S.pl;S.bas=1;if(!M.p||M.gagne)return;const s=heureM()-M.p.t,g=suivant7(),geste=()=>LB.hero.press(pl,'block',gt),garde=()=>{M.L=M.L.filter(l=>l.k!=='bloquer');M.L.push({k:'bloquer',vide:1,ap:heureM()})};
  if(M.leurre){geste();if(g===M.leurre&&TENU(g))LB.tenir.tard(S.dome,tenus7(),gt);return}
  if(g&&g.k==='ne rien faire'&&s>=g.t&&s<g.t1){if(!geste())return;/* il a gardé pour rien : le vrai coup passera */garde();g.res='leurre';g.rate=1;LB.feats.spoil('feinte');M.leurre=M.p.m.g[M.p.m.g.indexOf(g)+1];LB.parfait.fin();return}
  if(g&&g.k==='percer'){perce7(g,s);return}
  if(g&&g.k==='marteler'&&s>=g.a.f-LB.marteler.BRAS.tot){if(s<g.a.f||!M.mart)g.tot=1;else pousse7(g,s);return}
  if(LB.tenir.tard(S.dome,tenus7(),gt)){/* trop tard : il est déjà touché, le dôme éclate dès l'appui */M.L.push({k:'tenir',t:heureM(),tp:heureM(),casse:heureM(),amb:0});return}
  const saut=g&&g.k==='sauter'&&g.imp-s<M7T.vue;if(!LB.hero.press(pl,saut?'dodge':'block',gt))return;S.pressT=gt;
  if(saut){M.L=M.L.filter(l=>l.k==='tenir');M.L.push({k:'sauter',t:heureM(),hs:g.hs});son('elan')}else{S.held=true;if(!(g&&TENU(g)))garde()}}
/* il est ouvert : le trait entre ; au dernier point faible, notre esprit part */
function perce7(g,s){const M=S.m,p=M.p,m=p.m;g.res='ok';g.t=s;LB.tuto.note('pierce');LB.feats.unlock('5-percer');son('perce');const y=m.per[m.per.indexOf(g)+1];
  if(y){m.op2=y.op=s+1.15;refait();return}
  m.dur=s+.17;M.gagne=true;M.L=M.L.filter(TENU);fins7(p.t+s+.17+M7T.percer);refait();sonne7('riposte',M.Q.contre);for(const [n,d,v] of P1C[M.k])sonne7(n,M.Q.choc+d,v);sonne7('fantome',M.Q.libre[0],.7);sonne7('lanterne',M.Q.valide[0]);LB.feats.unlock('k-riposte')}
/* ---------- le choc de notre esprit, la salle suivante, la défaite ---------- */
function frappe7(){const M=S.m;M.fait=true;LB.parfait.contre(M.taps>0&&M.parf===M.taps);S.bossHp=Math.max(0,S.bossHp-1);son(P1V[M.k][1]);LB.impact.stop();vies();
  note7('lanternes',M.k+1);if(S.bossHp<=0){S.mode='ko';S.t0=gt;S.held=false;if(!LB.motion.reduced()){LB.prep.lance(LB.mem.screen(),[prepare7]);LB.mem.attend(LB.mem.screen(),'p2')}/* le sommet reste bâti jusqu'à la carte */LB.scene.joue('p1out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,1,{hp:S.hp,final:false})}}
function quitte(){const M=S.m,k=M.k;if(!LB.motion.reduced()){part7();return}if(k>=M7T.salles-1){cartePhase();return}M.Q=null;M.p=null;salle(k+1)}
/* ---------- un pas ---------- */
function avanceM(dt){const M=S.m;S.dt=dt;if(!M)return;const e=gt-S.t0;
  if(M.k<0)return;if(M.film){avanceFilm(dt);return}if(M.pas){avancePas(dt);return}if(!IMAGES.pret(M.k+1)){IMAGES.charge(M.k+1);gt-=dt;return}if(!M.Q)ouvreSalle();if(M.tiede&&M.tiede.next().done)M.tiede=null;if(!M.tiede)batit7();
  if(S.mode==='intro'||S.mode==='card'&&!M.p.vu){/* la carte est devant lui : il attend */const la=heureM()>=M7T.carte;/* lu avant de retenir l'heure : après, l'arrondi pouvait la laisser juste dessous, et la carte ne venait jamais */if(la)M.t0=gt-M7T.carte;if(S.mode==='intro'&&(S.d.trial||la&&!filmFond()))carteEntree();return}
  M.p.vu=1;while(M.sons.some(s=>heureM()>=s.t)){const i=M.sons.findIndex(s=>heureM()>=s.t),s=M.sons.splice(i,1)[0];if(heureM()-s.t<.3)son(s.n,s.v)}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(M.gagne){if(!M.fait&&heureM()>=M.Q.choc)frappe7();if(M.fait&&!LB.motion.reduced())avantPart7();if(heureM()>=M.fin&&(S.mode==='play'||S.mode==='ko'))quitte();if(S.mode==='play')S.runT+=dt;return}
  if(S.mode!=='play')return;
  S.runT+=dt;LB.hero.step(S.pl,dt);
  if(M.leurre){/* il ne se remet pas avant le vrai coup */const q=M.leurre,r=(TENU(q)?q.a0:q.imp||q.pl)-(heureM()-M.p.t);if(S.pl.s==='ready'||S.pl.s==='recover'&&S.pl.rk==='act'){S.pl.s='recover';S.pl.t=0;S.pl.rk='leurre';S.pl.rd=Math.max(.1,r*M7T.mord)}}
  juger7();if(S.mode==='play'&&heureM()>=M.p.fin)passe7(M.p.fin)}
function meurt(){S.mode='dead';S.t0=gt;S.held=false;LB.feats.lost(CHAPTER.n,S.ph,{bossHp:S.bossHp})}
