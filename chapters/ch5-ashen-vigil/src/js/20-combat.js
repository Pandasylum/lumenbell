/* ---------- le combat, joué sur les plans des planches : commun aux trois phases ----------
   Un plan (21-p1-plans.js) est une chorégraphie écrite dans son temps de dessin : poses K, coups beats, ouverture ouv, effets sol / dos / mil / dev. cadence() (17-rythme.js) le recale sur le rythme du jeu et rend vers(temps de jeu) = temps de dessin.
   Un tour T = { p plan, C sa cadence, t0 départ, L ses coups à juger }. Le dessin suit l'horloge du tour et ne décide de rien ; le joueur, lui, change trois choses :
   - un coup raté est noté sur le coup du plan (src.res) : ni éclat de garde, ni recul du boss ; le dôme absent laisse passer ce qui devait l'envelopper (TENU5) ;
   - un sort raté n'ouvre rien : le boss se reprend (echec) ; une ouverture manquée se referme et il revient en garde ;
   - l'ouverture attend l'appui : le dessin retient son élan, puis file au coup quand le joueur frappe.
   Chaque phase s'inscrit : PHASES[n] = {debut(), avance(dt), appuie(), relache(), tenue(), dessine(c), reperes(), entree(), sortie(ultime)} ; une scène = {len, dec heure où elle commence, nom heure du nom, sons, cam(t), noir(t), bandes(t), dessine(c, t)}. Les phases jouées sur des plans s'écrivent avec combat5(D) :
   D = { ph clé de RY et TYPE, SORTS {id : {f, tenir}}, rages [plan, plan], ultime, reprise [temps, pose] où l'ultime reprend après un échec, relais, protege, noms des contres dans etat5, rendre(c, p, t, amb), garde pose de repos, pose(p) prépare p.f ;
         en option : echoue(p, t, d) le plan s'arrête en t, le corps revient en d secondes ; retour(p, t, P, but, d) les poses de ce retour ; reste(P) sa durée la plus courte }
   Une ouverture double (ouv.op2, ts2, hit2) veut un second appui : un seul contre, au second coup.
   Une phase à plusieurs corps ou en deux parties (la III) ajoute, sans rien changer aux autres :
   corps noms de ses pistes (['f'] par défaut) ; attente() plan de la garde ; revient(p, x) plan qui ramène chacun en garde après un échec, x = {P poses, t, ferme, ult, reste} ; fente(p, P, t, n) corps qui va au bout d'un coup que rien n'arrête ;
   depart() ce qui est déjà cassé (etat5) ; note(p) contre qui vient de toucher ; vaincu(T) ce qui suit le dernier PV, à la place de la fin. Tout D peut être lu par des accesseurs : la partie en cours décide */
const PHASES={},NIVEAU={easy:'facile',normal:'normal',hard:'difficile'};
const VIT=.26,VITK=3.8;   /* l'ouverture attend l'appui : part de l'élan que le dessin s'autorise, et sa vitesse */
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>tremble(CHOC.parfait*k),cible:()=>S.cible||[GX,HY-110],fixe:()=>LB.motion.reduced()});
const FORTS=LB.fx.temps([[201,206,211],[240,243,248],255]);   /* temps forts : la caméra se resserre, teinte du chapitre */
/* le dernier coup taille d'un seul trait tout ce qu'il casse : ces instants de la scène de fin sont dessinés à blanc pendant l'ultime, un à la fois, espacés (docs/decisions/2026-12-30-premier-lancement.md).
   apres : s après le début de la scène ; bord : s autour de la fin du coup, quand la suite prend sa place. Phase II, la plus lourde : une seule pièce cuite par image (PIECE5) ; ms sous zéro : LB.prep.point arrête à la deuxième,
   quelle que soit la machine, temps simulé compris. Ailleurs : un instant entier toutes les « pause » images */
const BLANC5={apres:[.04,.12,.3,.45,.7,1],bord:[-.1,.05,.6],pause:9,ms:-1};
function finABlanc(F){const d=F.dec||0,a=F.E&&F.E.av,parPiece=S.ph===2,pose=t=>{if(S.sortie!==F||S.mode!=='play')return;const s=S;S=Object.assign({},s,{mode:'ko',film:F,t0:gt+d-t});try{LB.prep.sans(cx,()=>peint(cx))}finally{S=s}};
  /* la tâche par pièces s'arrête en plein dessin et sera rejouée : tout ce qu'un film pose en passant est remis, le combat se dessine entre deux */
  const vue=t=>parPiece?()=>{try{PIECE5.une(()=>pose(t))}finally{CJ=ARGCJ=null;LITCJ=DANS=SANSCH=FILM5=0;POUS.y=70;POUS.l=310;POUS.ici=1}}:function*(){for(let i=0;i<BLANC5.pause;i++)yield 'attend';pose(t)};
  LB.prep.lance(LB.mem.screen(),[...BLANC5.apres.map(t=>d+t),...a?BLANC5.bord.map(t=>a.fin+t):[]].map(vue),parPiece?BLANC5.ms:1)}
/* fin d'une phase, gagnée ou perdue. La scène de fin (sortie) a été préparée avec l'ultime */
function gagne(){const T=S.jeu.T;S.mode='ko';S.t0=gt;S.film=S.d.trial?null:S.sortie||PHASES[S.ph].sortie(T&&T.p);if(S.film)S.film.i=0;LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
function perd(){S.mode='dead';S.t0=gt;LB.feats.lost(CHAPTER.n,S.ph,{bossHp:S.bossHp})}
const tremble=n=>{S.shake=Math.max(S.shake,n)};
/* ---- les poses : d'une pose à une autre, sans saut ; un pied qui change de place se lève ---- */
const ANGLES5=['ba','la','st'],melePose=(A,B,u)=>{if(u>=1)return B;if(u<=0)u=0;const R=Object.assign({},B);for(const k in B){const a=A[k],b=B[k];if(typeof a!=='number'||typeof b!=='number')continue;R[k]=ANGLES5.includes(k)?b+Math.atan2(Math.sin(a-b),Math.cos(a-b))*(1-u):lp(a,b,u)}
  if(A.pieds&&B.pieds)R.pieds=B.pieds.map((q,i)=>{const p=A.pieds[i],d=Math.abs(p.x-q.x);return{x:lp(p.x,q.x,u),h:lp(p.h,q.h,u)+Math.min(9,d*.25)*Math.sin(PI*u),r:lp(p.r,q.r,u)}});return R};
/* l'inverse de vers() : à quel temps de jeu le dessin est-il en t ? */
const tempsJeu=(C,t)=>{let a=0,b=C.len;for(let i=0;i<30;i++){const m=(a+b)/2;if(C.vers(m)<t)a=m;else b=m}return a};
/* ---- les bruits des plans : SONS5[plan](B gestes) et FIN5[contre](départ, choc), remplis par chaque phase (25-p1-sons.js ; une phase dont les plans portent les mêmes noms range les siens dans SONS5.p2) ; p.bruit remplace SONS5 pour un plan sans nom ---- */
const SONS5={},FIN5={};
function sonsDe(p){const L=[],un=(q,d,to)=>{const f=q.bruit||(SONS5['p'+S.ph]||SONS5)[q.id];if(f)for(const s of f(q.beats||[]))if(s[1]>=0&&present(s[1])&&s[1]<to)L.push([s[1]+d,s[0],s[2],s[3]])},pose=F=>F.forEach(s=>L.push([s[1],s[0],s[2],s[3]]));
  if(p.sorts){p.sorts.forEach(({q,D},i)=>un(q,D,i<p.sorts.length-1?q.ouv.to:LOIN));for(const b of p.beats)if(b.prot)pose(BRAS5(b.t))}else un(p,0,LOIN);
  const o=p.ouv;if(o&&FIN5[o.fin])pose(FIN5[o.fin](o.ts,o.hit));return L.sort((a,b)=>a[0]-b[0])}
function combat5(D){
  const CORPS=()=>D.corps||['f'],fente=D.fente||fente5,enveloppe=p=>{for(const n of CORPS()){const f=p[n];if(f)p[n]=p[n+'0']=s=>fente(p,f(s),s,n)}};
  const J=()=>S.jeu,N=()=>NORMES[NIV];
  /* ---- fabrique : le prochain tour est prêt avant qu'on en ait besoin, sa pose comprise ---- */
  const habille=(p,x)=>{const n=S.blesse;p.jeu=1;if(!p.bl||x)p.bl=()=>n;p.etat5=S.etat5;return p};
  const seul=(f)=>rythmer(f(),D.ph);
  function tire(){const rage=!!S.etat5[D.noms[0]],ids=Object.keys(D.SORTS),tenir=id=>D.SORTS[id].tenir;
    if(rage&&D.relais&&NIV==='difficile'&&J().dernier!=='relais'&&Math.random()<.25)return['relais'];
    return LB.combo.suite(S.tir,ids,S.dk,S.rageN,D.ph==='p3'&&S.part===2,{va:(L,id)=>!(tenir(id)&&L.some(tenir))})}
  function combo(L){if(L[0]==='relais')return habille(seul(D.relais),1);
    BRAS=S.etat5[D.noms[0]]&&NIV==='difficile'&&D.protege?1:0;const p=enchaine(L.map(id=>{const x=seul(D.SORTS[id].f);for(const b of x.beats||[])b.sort=id;return x}),D.ph,{id:'combo'},D.protege);BRAS=0;return habille(p,1)}
  function choisit(){const R=LB.rageState,n=R.check(S,seuils(),true);let p,g='sort',L=null;
    if(R.isFinal(S,true)){S.finalDone=true;S.rageNext=0;p=habille(seul(D.ultime));g='ultime'}
    else if(n||S.rageNext){const r=n||S.rageNext;S.rageNext=0;p=habille(seul(D.rages[r-1]));g='rage'}
    else{L=J().force||tire();J().force=null;p=combo(L)}
    return prepare(p,{g,ids:L||[p.id],pv:S.bossHp})}
  function prepare(p,x){const C=cadence(p),B=(p.beats||[]).filter(b=>present(b.t));D.pose(p);enveloppe(p);p.sons=sonsDe(p);
    return Object.assign({p,C,L:C.beats.map((q,i)=>q.k==='tenir'?{k:q.k,g:q.rel?'rel':'hold',a:q.c,b:q.t,vortex:!!q.rel,res:null,src:B[i]}:{k:q.k,g:q.k==='rien'?'still':'tap',a:q.t,b:q.t,res:null,src:B[i]}),
      t0:0,rate:false,ok:0,parf:0,perce:null,perce2:null,coup1:false,ferme:null,fait:false,fin:null,td0:0},x)}
  /* ---- le temps de dessin d'un tour ---- */
  const tg=T=>T.perce2!=null?T.C.ouv.ts2+gt-T.perce2:T.perce!=null?T.C.ouv.ts+gt-T.perce:gt-T.t0;
  function temps5(T){if(T.arret)return T.arret.t+gt-T.arret.gt;const g=tg(T),o=T.p.ouv,O=T.C.ouv;
    const attend=(op,Op)=>op+VIT*(1-Math.exp(-VITK*(g-Op)));
    if(T.perce!=null){if(O.ts2&&T.perce2==null&&g>O.op2)return attend(o.op2,O.op2);const u=S01(gt,T.perce2!=null?T.perce2:T.perce,TPS.appui),v=T.C.vers(g);return u<1?lp(T.tp,v,ez(u)):v}
    return O&&g>O.op?attend(o.op,O.op):T.C.vers(g)}
  /* ---- un tour commence : la pose d'avant se fond dans la sienne ---- */
  function lance(T){const j=J(),av=j.T,P=pose();T.t0=gt;if(T.g==='ultime'&&j.reprise){T.t0=gt-tempsJeu(T.C,D.reprise[0]);j.reprise=false}
    if(av)j.prec={p:av.p,t:temps5(av),gt};T.td0=T.C.vers(gt-T.t0);fondDe(T,P,TPS.raccord);T.son=T.td0;if(T.g==='rage'&&S.rage1==null)S.rage1=S.hits;/* coups déjà reçus à la première rage */for(const q of T.L){q.a+=T.t0;q.b+=T.t0;/* le début visible de son sort, dans un combo */const s=(T.p.sorts||[]).filter(s=>s.D<=q.src.t).pop();q.deb=T.t0+(s?tempsJeu(T.C,s.D):0)}/* désormais à l'horloge du jeu */j.T=T;j.dernier=T.ids[T.ids.length-1]}
  const fondDe=(T,A,d0)=>{for(const n of CORPS()){const f=T.p[n+'0'],P=A[n],t0=T.td0;if(!f||!P)continue;const d=Math.min(.7,Math.max(d0,Math.abs(P.x-f(t0).x)/110));T.p[n]=s=>s>=t0+d?f(s):mele(P,f(s),ez((s-t0)/d))}};
  /* une forme de lumière (av) ne glisse pas d'une place à l'autre : elle s'efface, puis revient */
  const mele=(P,Q,u)=>P.av==null||Math.abs(P.x-Q.x)<30&&(P.av<.5)===(Q.av<.5)?melePose(P,Q,u):u<.5?Object.assign({},P,{a:P.a*(1-2*u)}):Object.assign({},Q,{a:Q.a*(2*u-1)});
  const pose=()=>{const T=J().T,p=T?T.p:J().garde,t=T?temps5(T):1,A={};for(const n of CORPS())if(p[n])A[n]=p[n](t);return A};
  /* ---- le sort n'ouvre rien, ou l'ouverture est manquée : ses effets s'achèvent, son corps revient en garde ---- */
  function echec(T,w){const t=temps5(T),p=T.p,A=pose(),P=A.f,o=p.ouv,ferme=T.ferme!=null,ult=T.g==='ultime',reste0=Math.max(w-CAD.debut,p.rate||p.BG?TPS.bras:0,D.reste?D.reste(P):0);p.sec=(p.sec||[]).filter(s=>s[0]<=t);
    if(p.rate)p.rate(t);if(ferme)LB.feats.unlock('5-ferme');else LB.parfait.fin();if(p.chocs)p.chocs=p.chocs.filter(e=>e.t<=t);
    /* plus rien ne s'ouvre : ces instants n'arrivent jamais */
    const loin=(q,d)=>{q.manque=1;(ferme?['ts','hit']:['to','tc','op','ts','hit','fe']).forEach((n,i)=>{q[n]=LOIN+i});if(ferme)q.fe=t-d;q.gu=t-d+.9};
    if(T.perce!=null){o.ts2=LOIN;o.hit2=LOIN+1;o.fe2=t}else loin(o,0);if(p.sorts)p.sorts.forEach(({q,D:d})=>loin(q.ouv,d));p.tb=null;{const n=S.blesse;p.bl=()=>n}
    if(p.nuit&&!ult){const n0=p.nuit(t);p.nuit=s=>n0*(1-ez(S01(s,t,.9)))}
    const r0=D.revient&&D.revient(p,{P:A,t,ferme,ult,reste:reste0}),reste=r0?r0.dure:reste0,rr=r0||(()=>{const base=Object.assign({},P);delete base.pieds;const but=ult?D.reprise[1]:Object.assign({},D.garde,{pose2:0}),d=Math.min(reste,Math.max(TPS.retour*.6,Math.abs(P.x-but.x)/110,/* le Veilleur tombe : rien ne presse son demi-tour */S.hp<=0&&D.reste&&D.reste(P)?TPS.demiTour:0));if(D.echoue)D.echoue(p,t,d);return{K:D.retour?D.retour(p,t,base,but,d):[[0,base],[.12,{}],[d,but]],len:d+.6}})(),r=Object.assign({bl:p.bl,chocs:[],jeu:1,etat5:p.etat5},rr);D.pose(r);while(r.pousse&&!r.pousse(1e4));
    for(const n of CORPS()){const f0=p[n],g=r[n],Pn=A[n];if(f0&&g)p[n]=p[n+'0']=s=>s<=t?f0(s):mele(Pn,g(s-t),ez((s-t)/.3))}
    for(const n of ['pasA','pasG'])if(p[n]||r[n])p[n]=(p[n]||[]).filter(z=>z.t<t).concat((r[n]||[]).map(z=>Object.assign({},z,{t:z.t+t})));
    T.arret={t,gt};T.fin=gt+reste;if(ult)J().reprise=true}
  /* ---- jugement ---- */
  const tenus=()=>J().T?J().T.L.filter(q=>q.k==='tenir'):[],prochain=T=>T&&!T.arret&&T.L.find(q=>!q.res&&q.k!=='rien');
  function reussi(T,q,parf){q.res=q.src.res='ok';T.ok++;if(parf){T.parf++;S.perfects++}}
  function rate(T,q){const y=T.L[T.L.indexOf(q)+1];q.res=q.src.res='rate';T.rate=true;LB.parfait.fin();LB.hero.hurt(S.pl,y?y.a-gt:99);S.hp--;S.hits++;S.hurtT=gt;son('touche');tremble(CHOC.touche);LB.feats.hit(q.k==='tenir'?'hold':q.k==='saut'?'saut':q.src.baton?'baton':'tap');if(q.src.sort)LB.feats.spoil('s-'+q.src.sort);vies();
    if(S.hp<=0){echec(T,9);perd()}}
  function juge(T,q){const p=S.pl;if(!LB.hero.stops(p))return rate(T,q);
    const parf=LB.hero.perfect(p,gt),saut=q.k==='saut';LB.hero.stopped(p);if(saut)LB.hero.saute();reussi(T,q,parf);
    if(!saut)son('arret');LB.parfait.arret(HX+84,HY-76,HY+4,parf,T.parf===T.ok)}
  function tient(T){const x=prochain(T),d=S.dome;
    if(S.held&&x&&x.k==='tenir')LB.tenir.leve(d,gt,x.deb);
    for(const q of LB.tenir.pas(d,tenus(),gt)){if(q.res==='ok'){LB.hero.stopped(S.pl,q.vortex?'release':true);q.src.res='ok';son('arret');if(q.vortex)S.lance=gt}else{q.res=null;rate(T,q)}if(S.mode!=='play')return}
    if(S.held&&d.brise===gt)S.held=false}
  /* ---- frapper : l'ouverture est là, un appui suffit ---- */
  /* leçon (Percer) : phase I, Facile et Normal, jamais en Épreuve ; l'ouverture attend l'appui sans limite, jusqu'à la première réussite (LB.lecon) */
  const enLecon=()=>S.ph===1&&S.dk!=='hard'&&!S.d.trial&&!LB.lecon.faite(),delai=()=>enLecon()?LOIN:N().percer;
  const ouverte=T=>{const O=T&&T.C.ouv;if(!O||T.rate||T.perce!=null||T.arret||T.L.some(q=>!q.res&&q.k!=='rien'))return false;const g=gt-T.t0;return g>=O.op-.02&&g<=O.op+delai()};
  /* la seconde plaque d'une ouverture double */
  const ouverte2=T=>{const O=T&&T.C.ouv;if(!O||!O.ts2||T.perce==null||T.perce2!=null||T.arret)return false;const g=tg(T);return g>=O.op2-.02&&g<=O.op2+N().percer};
  function perce(T){T.tp=temps5(T);if(T.perce!=null)T.perce2=gt;else T.perce=gt;LB.tuto.note('pierce');if(enLecon())LB.lecon.reussie();S.lanceT=gt;const o=T.p.ouv;son('riposte',o.gros?.6:1);LB.feats.unlock('k-riposte');LB.feats.unlock('5-percer')}
  function frappe(T){T.fait=true;const p=T.p,o=p.ouv,taps=T.L.filter(q=>q.k==='tap'||q.k==='saut').length,n=LB.bossDmg(S.bossHp,seuils(),LB.hitDmg(1,LB.perfSeries(taps,T.parf)));T.coup=gt;S.cible=D.cible(p,o.hit);LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);
    son('impact');LB.impact.stop();tremble(CHOC.contre);
    if(D.note)D.note(p);if(T.g==='rage'){const i=D.noms.indexOf(p.id);S.etat5=Object.assign({},S.etat5,{[p.id]:true});S.blesse=Math.max(S.blesse,i+1);if(S.ph===1&&i===0&&S.hits===S.rage1)LB.feats.award('5-main')}
    vies();if(S.bossHp<=0)(D.vaincu||gagne)(T)}
  return{
    debut(){NIV=NIVEAU[S.dk];S.etat5=D.depart?D.depart():{};S.blesse=0;S.cible=null;const g=Object.assign({id:'attente',K:[[0,Object.assign({},D.garde)],[2,{}]],len:1,beats:[],sec:[],jeu:1},D.attente&&D.attente());S.jeu={T:null,prec:null,suiv:null,dernier:null,garde:g};habille(g,1);D.pose(g)},
    pret(){const j=J();if(S.mode==='menu')return;if(!j.suiv)j.suiv=choisit();else if(j.suiv.p.pousse)j.suiv.p.pousse(TPS.avance)},
    avance(dt){const j=J(),T=j.T;
      if(!T||T.fin!=null&&gt>=T.fin){if(!T&&gt<S.suite){this.pret();return}if(!j.suiv||j.suiv.pv!==S.bossHp)j.suiv=choisit();const n=j.suiv;j.suiv=null;lance(n);return}
      const g=tg(T),O=T.C.ouv;
      if(!T.arret&&T.perce==null){
        tient(T);if(S.mode!=='play')return;
        for(const q of T.L)if(q.k!=='tenir'&&!q.res&&gt>=q.a){if(q.k==='rien')q.res='rien';else juge(T,q);if(S.mode!=='play')return}
        if(T.L.every(q=>q.res)){const der=T.L[T.L.length-1].b;
          if(T.rate){if(gt>=der+TPS.echec)echec(T,pause(T.p.type,'rate')-(gt-der))}
          else if(g>O.op+delai()){T.ferme=gt;LB.parfait.fin();echec(T,pause(T.p.type,'rate'))}}}
      else if(T.perce!=null){if(O.ts2&&T.perce2==null){/* le premier coup d'une double porte sans rien ôter */if(!T.coup1&&g>=O.hit){T.coup1=true;son('impact',.7);tremble(CHOC.contre*.6)}if(!T.arret&&g>O.op2+N().percer){T.ferme=gt;LB.parfait.fin();echec(T,pause(T.p.type,'rate'))}}
        else{if(!T.fait&&g>=(O.hit2||O.hit))frappe(T);if(S.mode==='play'&&T.fait&&T.fin==null)T.fin=T.perce2!=null?T.perce2+(T.C.len-O.ts2):T.perce+(T.C.len-O.ts)}}
      /* le prochain sort se prépare pendant un temps calme, sa marche un peu à chaque image ; puis la scène de fin, pendant l'ultime */
      if(T.fin!=null&&!j.suiv){if(gt>(T.fait?T.coup+.9:T.arret.gt+.3))j.suiv=choisit()}
      else if(j.suiv&&j.suiv.p.pousse)j.suiv.p.pousse(TPS.avance);
      else if(T.g==='ultime'&&!S.d.trial&&!S.sortie&&gt>T.t0+.5){S.sortieDe=T.p;S.sortie=PHASES[S.ph].sortie(T.p);finABlanc(S.sortie)}
      if(T.g==='ultime'&&S.sortie)LB.mem.use('toiles5')},   /* les toiles du dernier coup restent là jusqu'à lui */
    appuie(){const T=J().T;if(ouverte(T)||ouverte2(T)){perce(T);S.held=true;return}
      if(LB.tenir.tard(S.dome,tenus(),gt))return;const x=prochain(T),g=x&&x.k==='saut'?'dodge':'block';
      if(LB.hero.press(S.pl,g,gt)){S.held=true;if(x&&x.k==='tenir')LB.tenir.leve(S.dome,gt,x.deb);S.pressT=gt;if(g==='dodge'){S.saut={t0:gt,d:LB.saut.duree()};son('saut')}}},
    relache(){LB.tenir.relache(S.dome,gt)},
    tenue(){const x=prochain(J().T);return!!x&&x.k==='tenir'},
    sons(){const T=J().T;if(!T)return;const t=temps5(T);for(const [a,n,v,r] of T.p.sons)if(a>T.son&&a<=t)son(n,v,r);T.son=Math.max(T.son,t)},
    /* ce que le dessin doit savoir du vrai dôme et de la vraie boule */
    etatTenir(T){const q=T&&T.L.find(q=>q.k==='tenir'),f=LB.tenir.force(S.dome,gt);TENU5.k=1;TENU5.tombe=TENU5.perdu=0;TENU5.choc=null;if(!q)return;
      TENU5.k=q.res==='ok'||q.pris!=null&&q.tombe==null&&!q.res?1:q.res==='rate'?0:f;
      if(q.vortex){TENU5.tombe=q.tombe!=null&&!q.res?S01(gt,q.tombe-LB.TENIR_T.boule,LB.TENIR_T.boule):0;TENU5.perdu=q.res==='rate'||q.pris==null&&gt>q.a+LB.TENIR_T.grace?1:0;if(q.res==='rate'&&q.tombe!=null)TENU5.choc=gt-q.tombe}},
    dessine(c){const j=J(),T=j.T;this.etatTenir(T);if(S.mode==='play'&&!S.paused)this.sons();
      const p=T?T.p:j.garde,t=T?temps5(T):gt-S.t0+1;p.prec=j.prec&&gt-j.prec.gt<1?j.prec:null;D.rendre(c,p,t,gt);TENU5.k=1;TENU5.tombe=TENU5.perdu=0;TENU5.choc=null},
    reperes(){const T=J().T;if(!T||T.arret)return[];if(T.perce!=null){const O=T.C.ouv;if(!O.ts2||T.perce2!=null)return[];const d=O.op2+.12-tg(T);return d>-N().percer?[{a:d,b:d,g:'tap',w:N().percer}]:[]}const g=gt-T.t0,m=T.L.filter(q=>!q.res).map(q=>({a:q.a-gt,b:q.b-gt,g:q.g})),O=T.C.ouv;if(O&&!T.rate&&g<O.op+delai()){const d=Math.max(O.op+.12-g,enLecon()?0:-LOIN);m.push({a:d,b:d,g:'tap',w:N().percer})}return m},
    /* la phrase de la leçon et le bouton qui bat ; en Difficile rien n'attend, la phrase précède chaque ouverture jusqu'à la première réussie */
    lecon(){const T=J().T,O=T&&S.mode==='play'&&T.C.ouv,g=O?gt-T.t0-O.op:0,vient=!!O&&!T.rate&&T.perce==null&&!T.arret,att=vient&&enLecon()&&g>-LB.CONSIGNE_T.juste;
      if(att||vient&&S.dk==='hard'&&!S.d.trial&&LB.consigne.neuf('pierce')&&g>-LB.CONSIGNE_T.avant&&g<=N().percer)LB.consigne('pierce');LB.leconBouton(att)},
    get T(){return J().T},temps:()=>J().T?temps5(J().T):0,ouverte:()=>ouverte(J().T)||ouverte2(J().T),
    ultime:()=>J().T.p}}
/* la trace d'un plan d'avant s'efface, elle ne disparaît pas d'un coup */
function efface5(c,p){const q=p.prec;if(!q)return;const u=gt-q.gt,k=1-ez(S01(u,.2,.8)),t=q.t+u,o=q.p;if(k<=0||!o.f)return;const X={t,p:o,L:[HX+48,HY-142],Gt:s=>AV.geo(o.f(s)),bout:s=>AV.geo(o.f(s)).crosse};X.P=o.f(t);X.G=AV.geo(X.P);c.save();c.globalAlpha*=k;if(o.pasA)traces(c,t,o.pasA);if(o.sol)o.sol(c,t,X);c.restore()}
