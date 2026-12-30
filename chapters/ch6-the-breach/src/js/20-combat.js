/* ---------- le combat du C6 : il tient l'horloge d'un plan, juge les gestes, choisit la suite ----------
   Un plan (19-plans-pN.js) est une fonction du temps ; ici, on dit où en est son horloge et ce que le joueur a réussi. Commun aux phases : une phase neuve apporte sa table (comme P1T) et ses plans.
   S.f = { T table de la phase, p plan en cours, t0 (horloge du plan = gt - t0), file sorts à venir du combo, bl état du boss (0, 1, 2 : blessures et décor cassé), av plan d'avant qui s'éteint, k contre en cours }
   Une phase peut se jouer en parties : TABLES[n]={sons, dit, restes, parties:[{id, sorts, premier, combo, rages, fin, repos, dernier, bl, mus}]}. Chaque partie a ses PV et ses seuils (LB.BOSS_OVERRIDE.ch6[id]), sa jauge et ses sorts ; entre deux, SC[n].passages[i] (27-p1-scenes.js).
     rages : l'id d'un plan, ou { id, bl } quand la blessure n'est pas celle de son rang. fin : l'ultime ; une partie sans fin se joue jusqu'à 0 PV, dernier : le sort qui finit alors le combo. repos : le plan d'attente s'il n'est pas « repos ». bl : l'état du boss à son début.
     restes(et, id, partie, bl) : le décor et les entailles déjà cassés, sous un plan ; et : les rages gagnées depuis le début de la phase. Chaque casse passe par PLANS.un('nom', fabrique) : faite une fois, son calque est partagé par tous les sorts. facile : les plans qui ont une version courte en Facile.
   Tour du boss : ultime s'il est dû, sinon rage au seuil (LB.rageState), sinon un combo. Tout le combo arrêté : le dernier sort s'ouvre et le contre part ; un raté : il n'y a ni ouverture ni contre. Un contre par combo. */
const TF=LB.fx.temps([[128,78],[180,140],255]);
/* la matière qui vole au contre simple : la bure et la pierre du Doyen, le fer du roi, l'obsidienne */
const MAT6=[null,['#7d6f8e','#2e2440','#ffc98a'],['#7a7590','#262038','#ffc98a'],['#6a5c94','#1d1636','#e8c8ff']];LB.impact.T.mat=()=>MAT6[S.ph]||MAT6[1];
LB.parfait.init({son:(k,v,r)=>son(k==='cloche'?'claire':k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>[BX,HY-120],fixe:()=>LB.motion.reduced()});
const secoue=n=>{S.shake=Math.max(S.shake,n)};
const borne=v=>v<0?0:v>1?1:v,doux=v=>{v=borne(v);return v*v*(3-2*v)};
const partieT=(T,i)=>T.parties?Object.assign({},T,T.parties[i]):T,bdDe=(dk,ph,i)=>{const P=TABLES[ph]&&TABLES[ph].parties;return LB.bossDiff(dk,'ch6',P?P[i].id:undefined)};
const neufC=T0=>({T:partieT(T0,0),et:[],p:null,t0:0,file:[],bl:partieT(T0,0).bl||0,av:null,k:null,der:null,n:0,rate:false,ok:0,parf:0,vises:0,nu:0,saut:-9,cast:-9,dos:-9,mart:null,frappe:null,tr:null,fini:0});
/* ---------- les plans : un exemplaire par sort et par état du décor, refait seulement quand il change ---------- */
const PLANS=(()=>{let L=new Map(),pret=0,sc=0,lege=0,demi=0;/* demi : phase dont la cuisson pièce à pièce n'est pas finie */
  const vide=()=>{L=new Map();C6.oublie()},libere=()=>{if(sc)C6.rend(pret);vide();uns.clear();pret=sc=lege=demi=0;C6.libere()};
  for(const n of [1,2,3])LB.mem.set('plans6-'+n,{uses:['p'+n],free(){if(pret===n||demi===n)libere()}});
  /* une même casse, un même calque : chaque reste a son numéro */
  const num=new WeakMap();let N=0;const cle=R=>R.map(r=>num.get(r)||(num.set(r,++N),N)).join('.'),uns=new Map(),un=(k,f)=>uns.get(k)||(uns.set(k,f()),uns.get(k)),restes=(F,id)=>F.T.restes?F.T.restes(F.et,id,S.part,F.bl):[];
  const base=ph=>{LB.mem.use('plans6-'+ph);if(pret!==ph){if(pret||demi)libere();C6.init(ph);pret=ph;sc=0}},baseP=function*(ph){LB.mem.use('plans6-'+ph);if(pret===ph)return;if(pret||demi)libere();demi=ph;const L0=L;yield*C6.initP(ph);if(demi===ph&&L===L0){pret=ph;demi=sc=0}},
  /* ce qui ne sert qu'aux scènes : cuit pour l'entrée, rendu au combat, refait d'avance pendant l'ultime (n : le plan qui vient) */
    scenes=(ph,X)=>{if(lege&&lege!==X)libere();base(ph);if(sc!==ph){for(const _ of C6.scenes(ph,X&&X.lieux));sc=ph}},rend=ph=>{if(lege)libere();else if(sc){sc=0;C6.rend(ph)}},
    /* une scène de fin qui change de lieu : dès sa première image, le combat ne sert plus, ses calques sont rendus */allege=X=>{if(lege===X||!X.lieux)return;lege=X;vide();uns.clear();if(S.f)S.f.av=null;C6.quitte(pret)},
    /* les pièces des scènes, une étape par image */cuit=function*(ph,X){yield*baseP(ph);base(ph);yield;if(sc!==ph){yield*C6.scenes(ph,X.lieux);sc=ph}},
    avance=(ph,X)=>{if(!sc&&LB.mem.screen()==='p'+ph)LB.prep.lance('p'+ph,[function*(){yield*cuit(ph,X);yield;if(X.n===14||X.n===10)yield*C6.scene.coques(X.n);C6.scene.draw(LB.prep.toile(),X.n,X.de||0,X.d)}],COMBAT.prep)};
  return{base,baseP,scenes,rend,allege,avance,cuit,vide,un,get(ph,nom,F){base(ph);const id=nom==='repos'&&F.T.repos||nom,f=S.dk==='easy'&&(F.T.facile||[]).includes(id),R=restes(F,id),q=cle(R),c=id+'|'+q+(f?'f':'');let p=L.get(c);
    if(!p){p=C6.PLANS[ph][id](f);const R0=p.restes||[];p.restes=[...R0,...R];p.cleR=!R0.length&&q?ph+'-'+q:null;p.nuit0=p.nuit;p.bl0=p.bl;C6.prepare(p);p.jeu=HEROS;p.nuit=()=>S.f?S.f.nu:0;p.bl=t=>{const b=S.f?S.f.bl:0;return p.contre&&p.bl0?Math.max(b,p.bl0(t)):b};L.set(c,p)}
    return p}}})();
const hor=()=>gt-S.f.t0;
/* temps que met le sort d'avant à s'effacer : plus long quand un grand contre a jonché le sol */
const dureeR=p=>p.contre&&p.contre.scene?COMBAT.resteG:COMBAT.reste;
/* met un plan à l'heure t ; la pose du boss vient de là où elle était */
function plan(id,t){const F=S.f,o=F.p,P=o&&o.f?copie(o.f(hor())):null;if(o&&o.id!=='repos')F.av={p:o,t0:F.t0,a:gt};
  const p=PLANS.get(S.ph,id,F);p.contre=null;p.guide=false;p.perdu=false;p.beats=[];if(p.K0)p.K0.im=null;if(p.vif){p.vif.L.length=0;LB.marteler.arme(p.vif);p.vif.x=null}p.chute=p.lache=null;p.serre=0;p.sans=false;
  p.lie=P?{P,t0:t,d:COMBAT.lie}:null;F.p=p;F.t0=gt-t;F.G=p.tous.map(b=>Object.assign({b},b,{res:null}));F.sons=(F.T.sons[id]||[]).filter(s=>s[1]>=t-.05&&!(s[4]&&S.dk==='easy')).sort((a,b)=>a[1]-b[1]);F.mart=null;F.tr=null;return p}
const copie=P=>{const Q={};for(const n in P)if(typeof P[n]==='number')Q[n]=P[n];return Q};
/* fait sauter l'horloge du plan à t (un appui ouvre le contre, le dernier coup de marteau repousse le jet) : la pose suit en fondu */
function saute(t,d){const F=S.f,p=F.p,P=copie(p.f(hor())),d0=gt-t-F.t0;F.t0+=d0;for(const g of F.G)if(g.h){g.h.a+=d0;g.h.b+=d0}/* les tenirs suivent l'horloge */p.lie={P,t0:t,d:d||.12};F.sons=F.sons.filter(s=>s[1]>=t-.05)}
/* ---------- tour du boss ---------- */
function tour(){const F=S.f,T=F.T,fin=!!T.fin,n=LB.rageState.check(S,seuils(),fin);F.ok=F.parf=F.vises=0;F.rate=false;
  if(LB.rageState.isFinal(S,fin)){S.finalDone=true;S.rageNext=0;F.file=[];F.grand=3;crie();return lance(T.fin)}
  const r=n||S.rageNext;S.rageNext=0;F.file=[];if(r){F.grand=r;crie();return lance(rageDe(T,r).id)}
  F.grand=0;F.file=combo();lance(F.file.shift())}
const rageDe=(T,r)=>{const x=T.rages[r-1];return x.id?x:{id:x,bl:r}};
const crie=()=>{son('rage');TF.rage();secoue(CHOC.rage)};
const tire=L=>L[Math.floor(Math.random()*L.length)];
function combo(){const F=S.f,T=F.T,ap=S.rageN>0?1:0,mem=S.tir;if(!F.n&&T.premier){F.n++;return[mem.der=T.premier]}F.n++;
  const ids=Object.keys(T.sorts).filter(k=>{const s=T.sorts[k];return(!s.dur||S.dk==='hard')&&(!s.apres||ap)}),tient=k=>T.sorts[k].tient,
    o={fin:k=>T.sorts[k].seul,va:(L,k)=>!(tient(k)&&L.some(tient))};   /* un sort « seul » porte son contre dans le geste : il conclut ; jamais deux sorts à tenir */
  if(!(T.dernier&&LB.rageState.isFinal(S,true)))return LB.combo.suite(mem,ids,S.dk,S.rageN,T.seconde,o);
  /* le dernier PV : le sort « dernier » conclut, précédé du reste du tirage */
  const d=T.dernier,n=mem.der?LB.combo.taille(S.dk,S.rageN,T.seconde):1,avant=ids.filter(k=>k!==d&&!T.sorts[k].seul&&!(tient(d)&&tient(k)));
  const L=(n>1?LB.combo.tire(avant,n-1,Object.assign({der:mem.der,sac:mem.sac||(mem.sac=[])},o)):[]).concat(d);mem.der=d;return L}
function lance(id){const F=S.f;F.id=id;plan(id,F.grand?0:COMBAT.signe);for(const g of F.G)if(g.k==='tap'||g.k==='saut')F.vises++}
/* ---------- juger ---------- */
const dernier=()=>!S.f.file.length;
const suivant=()=>{const F=S.f;return F.G&&F.G.find(g=>!g.res&&!(g.k==='ouv'&&!g.ouvert))};
const tenus=()=>{const F=S.f;return F&&F.G?F.G.filter(g=>g.k==='tenir').map(g=>g.h||(g.h={a:F.t0+g.a,b:F.t0+g.t,autour:!!g.autour,vortex:!!g.rel,res:null,g})):[]};
function reussi(g,parf){const F=S.f,p=F.p;g.res='ok';F.ok++;if(parf)F.parf++;p.beats.push(g.k==='tenir'?Object.assign({},g.b,{from:Math.max(g.a-.3,g.leve-F.t0)}):g.b)}
function rateC(g,v){const F=S.f,t=hor(),y=F.G.find(x=>!x.res&&x!==g&&x.t>t&&x.k!=='ouv');g.res='rate';g.fin=t;if(g.rel&&F.p.chute==null){F.p.chute=t-LB.TENIR_T.boule+.03;F.p.sans=true}/* sans dôme : c'est déjà sur lui */F.rate=true;if(g.k==='tenir')F.p.perdu=true;LB.parfait.fin();LB.hero.hurt(S.pl,y?(y.a||y.from||y.t)-t:99);S.held=false;S.hp--;S.hits++;S.hurtT=gt;F.dos=v||0;son('touche');secoue(CHOC.touche);LB.feats.hit({tenir:'hold',rien:'bouge',mart:'mou'}[g.k]||'tap');LB.feats.spoil('s-'+F.id);vies();if(S.hp<=0)meurt()}
function juger(){const F=S.f,t=hor(),pl=S.pl;
  const x=suivant();if(S.held&&x&&x.k==='tenir'&&gt>=F.t0/* pas avant que son sort commence */)LB.tenir.leve(S.dome,gt),x.leve=x.leve||gt;
  for(const h of LB.tenir.pas(S.dome,tenus(),gt)){const g=h.g;if(h.res==='ok'){LB.hero.stopped(pl,g.rel?'release':true);son('arret');reussi(g,false);if(g.rel){F.cast=gt;F.p.lache=t}}else{rateC(g);if(S.mode!=='play')return}}
  if(S.held&&S.dome.brise===gt)S.held=false;
  for(const g of F.G){if(g.res)continue;
    if((g.k==='tap'||g.k==='saut')&&t>=g.t){if(LB.hero.stops(pl)&&(pl.g==='dodge')===(g.k==='saut')){const parf=LB.hero.perfect(pl,gt);LB.hero.stopped(pl);if(g.k==='saut')LB.hero.saute();if(parf)S.perfects++;reussi(g,parf);if(g.k==='tap')son('arret');LB.parfait.arret(HX+84,HY-76,HY+2,parf,F.parf===F.ok&&!F.rate)}else rateC(g);if(S.mode!=='play')return}
    else if(g.k==='rien'&&(g.tombe!=null?t>=g.tombe:t>=g.t)){if(g.tombe!=null){rateC(g,1);if(S.mode!=='play')return}else{g.res='ok';immobile()}}
    else if(g.k==='mart'&&t>=g.from){martele(g,t);if(S.mode!=='play')return}
    else if(g.k==='ouv'&&g.ouvert&&t>=g.fin){g.res='rate';F.manque=true}
    else if(g.k==='ouv'&&!g.ouvert&&t>=g.from){if(F.rate||!dernier())g.res='passe';else{g.ouvert=1;g.fin=g.from+COMBAT.ouvre[S.dk]}}}}
const immobile=()=>LB.feats.gesture('still');
/* leçon (Marteler) : phase I, Facile et Normal, jamais en Épreuve ; le jet reste contre le bouclier sans le briser, jusqu'à la première réussite (LB.lecon) */
const enLecon=()=>S.ph===1&&S.dk!=='hard'&&!S.d.trial&&!LB.lecon.faite();
/* la phrase et le bouton qui bat ; en Difficile rien n'attend, la phrase précède chaque jet jusqu'au premier repoussé */
function lecon6(){const F=S.f,g=S.mode==='play'&&F.G&&!F.k?F.G.find(g=>g.k==='mart'&&!g.res):null,d=g?hor()-g.from:0,att=!!g&&enLecon()&&d>-LB.CONSIGNE_T.juste;
  if(att||g&&S.dk==='hard'&&!S.d.trial&&LB.consigne.neuf('hammer')&&d>-LB.CONSIGNE_T.avant)LB.consigne('hammer'+(F.mart&&F.mart.echec||''));LB.leconBouton(att,LB.marteler.BRAS.bat)}
/* un appui du martèlement */
function pousse(g,t){const F=S.f,M=COMBAT.mart,m=F.mart;m.but+=(1+M.dr*(m.n-1)/M.cad)/m.n;m.der=gt;F.p.vif.L.push(t);son('pousse',.7+.3*borne(m.but))}
/* marteler : chaque appui repousse d'un coup, elle regagne entre deux ; sans appui elle revient cran par cran (LB.marteler.bras, l'image seule), le bouclier se fend puis se brise */
function martele(g,t){const F=S.f,V=F.p.vif,M=COMBAT.mart,m=F.mart||(F.mart={but:0,der:gt,n:g.n||M[F.grand?'fin':'base'][S.dk]}),dt=S.dt;V.L.n=m.n;/* appui donné juste avant le contact : le premier (Kevin, 26 déc.) */if(g.tot){g.tot=0;pousse(g,t)}const rep=gt-m.der;
  m.but=Math.max(0,m.but-dt*(rep>M.souple?M.retour:M.dr));if(LB.marteler.bras(V,V.L.length,m.but,rep)&&gt-(m.sec||-9)>.2){m.sec=gt;secoue(CHOC.cran)}
  if(enLecon()){/* un seul appui, ou un appui maintenu, vient d'échouer sous ses yeux : la phrase le dit */if(V.L.length&&rep>M.dit&&m.vu!==V.L.length){m.vu=V.L.length;m.echec=S.bas?3:2}/* le plan ne dure pas sans fin : il attend en revenant sur ses pas */if(rep>M.brise&&!m.but&&t>g.from+M.attend){V.L.length=0;saute(t-M.attend/2,.4)}}else
  if(rep>=M.brise){S.dome.brise=gt;S.dome.bleu=true;son('casse');V.x=t;rateC(g);g.fin=t+.2/* le temps qu'il déferle */;return}
  if(m.but>=1){g.res='ok';F.ok++;V.L.push(V.z);F.p.beats.push(g.b);V.k=1;saute(V.z,.1);LB.hero.stopped(S.pl);LB.tuto.note('hammer');LB.feats.unlock('6-marteler');if(enLecon())LB.lecon.reussie()}}
/* ---------- fin d'un sort, contre ---------- */
function suite(){const F=S.f,p=F.p,t=hor();if(F.k)return contre();
  if(F.grand===0&&!F.rate&&dernier()){const o=F.G.find(g=>g.k==='ouv');if(o&&o.res==='rate'){F.p.manque=1;repos(LB.recup('rate',F.T.sorts[F.id].poids),.4);return}}
  const reste=F.G.filter(g=>!g.res&&(g.k!=='ouv'||!F.rate&&dernier()));if(reste.length)return;
  const fin=Math.max(...F.G.filter(g=>g.k!=='ouv').map(g=>g.k==='mart'?g.fin||0:g.t));
  if(!F.rate&&dernier()){const K=p.K0;if(!F.G.some(g=>g.k==='ouv')&&t>=K.t-.02)riposte();return}
  const Q=p.queue||0;/* queue : temps que le sort met à se retirer après son dernier coup */if(!dernier()){if(t>=fin+Math.max(COMBAT.souffle,Q))lance(F.file.shift());return}
  const R=Math.max(COMBAT.rate,Q);if(t>=fin+R)repos(LB.recup('rate',F.grand?null:F.T.sorts[F.id].poids)-R)}
function repos(d){S.suite=gt+Math.max(0,d-0);plan('repos',0)}
function riposte(){const F=S.f,p=F.p,K=p.K0;p.contre=K;K.im=null;p.guide=true;F.k={t0:F.t0,coup:F.t0+K.hit+(F.grand===3?K.scene.use||0:0),n:LB.hitDmg(1,LB.perfSeries(F.vises,F.parf)),fait:false,grand:F.grand};son('riposte');const X=F.grand===3?SC[S.ph]&&SC[S.ph].fin:LB.bossDmg(S.bossHp,seuils(),F.k.n)>=S.bossHp?passage6():null;if(X&&X.n!=null&&!S.d.trial)PLANS.avance(S.ph,X);LB.feats.unlock('k-riposte')}
function contre(){const F=S.f,k=F.k;if(!k.fait&&gt>=k.coup)frappe(k);
  if(S.mode!=='play'||!k.fait)return;const K=F.p.K0,fin=K.scene?K.hit+(K.scene.fin||1.6)+.2:K.hit+1.3;
  if(F.grand===3)return;if(hor()>=fin&&gt>=k.suite-.35){F.k=null;F.p.guide=false;let s=k.suite;if(F.grand){const r=rageDe(F.T,F.grand);F.bl=Math.max(F.bl,r.bl);if(!F.et.includes(r.id))F.et.push(r.id)}repos(0);const D=F.T.dit;if(D&&!F.dit&&!S.d.trial){F.dit={a:gt+D.apres,b:gt+D.apres+D.dure};s=Math.max(s,F.dit.b+COMBAT.souffle)}S.suite=s}}
function frappe(k){const F=S.f;k.fait=true;const n=LB.bossDmg(S.bossHp,seuils(),k.n);LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);k.suite=gt+LB.recup('ok',F.grand?null:F.T.sorts[F.id].poids);
  if(!k.grand)son('impact');LB.impact.stop();vies();if(S.bossHp<=0)tombe()}
function meurt(){S.mode='dead';S.t0=gt;S.held=false;LB.feats.lost(CHAPTER.n,S.ph,{bossHp:S.bossHp})}
/* le dernier contre finit de se jouer, puis la scène de fin le reprend sur la même image */
/* une partie est finie, une autre suit : sa scène, puis partie() ; jauge pleine, sorts et décor de la suivante */
const passage6=()=>{const P=(TABLES[S.ph]||{}).parties,L=SC[S.ph]&&SC[S.ph].passages;return P&&S.part<P.length-1?L&&L[S.part]||{d:COMBAT.passe,de:COMBAT.passe,dit:[],sons:[]}:null};
function partie(n){const F=S.f,T=partieT(TABLES[S.ph],n);S.part=n;S.recu=LB.feats.hits();/* coups déjà reçus quand la partie commence */S.bd=bdDe(S.dk,S.ph,n);S.bossHp=S.bossMax=S.ph===3?S.bd.hp3:S.bd.hp;Object.assign(S,LB.rageState.fresh());Object.assign(F,{T,bl:Math.max(T.bl||0,0),p:null,av:null,k:null,der:null,n:0,grand:0,id:null,file:[],G:null,nu:0});PLANS.vide();LB.parfait.reset()}
/* parties gagnées sans être touché : phase:partie */const PROPRE={'3:2':'6-peur'};
function tombe(){const X=passage6(),propre=LB.feats.hits()===(S.recu||0);if(propre&&PROPRE[S.ph+':'+(S.part||0)])LB.feats.award(PROPRE[S.ph+':'+(S.part||0)]);if(X){S.mode='ko';S.t0=gt;S.held=false;LB.scene.joue('p'+S.ph+'mid'+(S.part+1),suitePartie,S.d.trial);joueScene(X,'passage'+(S.part+1),suitePartie);return}
  S.mode='ko';S.t0=gt;S.held=false;LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);lanceScene('fin');LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
/* ---------- une image du combat ---------- */
function avanceC(dt){const F=S.f;S.dt=dt;const p=F.p;
  if(!p)return;
  /* bond : [de, à, de, à…], ce que la version Facile d'une rage saute ; laisse : [instant, casse], ce qui est détruit même si la rage est ratée */
  if(F.id&&p.bond)for(let i=0;i<p.bond.length;i+=2)if(hor()>=p.bond[i]&&hor()<p.bond[i+1]-.01)saute(p.bond[i+1],.5);
  if(p.laisse&&hor()>=p.laisse[0]&&!F.et.includes(p.laisse[1]))F.et.push(p.laisse[1]);
  const v=p.nuit0&&!F.rate?p.nuit0(hor()):0;F.nu+=(v-F.nu)*Math.min(1,dt*COMBAT.nuit*2);
  while(F.sons&&F.sons.length&&hor()>=F.sons[0][1]){const s=F.sons.shift();if(!s[3]||F.k)son(s[0],s[2])}
  if(F.av&&gt-F.av.a>dureeR(F.av.p))F.av=null;
  if(F.dit&&!F.dit.fait&&gt>=F.dit.a){F.dit.fait=1;son(F.T.dit.son)}
  /* le Veilleur à terre, le boss finit son geste et se remet en garde */if(S.mode==='dead'&&p.id!=='repos'&&gt-S.t0>.7){F.k=null;plan('repos',0)}
  if(S.mode!=='play')return;
  S.runT+=dt;LB.hero.step(S.pl,dt);if(p.id==='repos'){if(gt>=S.suite)tour();return}
  if(!F.k)juger();if(S.mode==='play')suite()}
/* ---------- un seul bouton : le prochain geste décide ---------- */
function appuieC(){const F=S.f,pl=S.pl,t=hor(),g=F.p&&F.p.id!=='repos'&&!F.k?suivant():null;S.bas=1;/* le bouton est tenu ; relache() le lève (74-flow.js) */
  if(F.k)return;
  if(g&&g.k==='rien'&&t>=g.from&&g.tombe==null){g.tombe=t+COMBAT.silence.coup;LB.hero.press(pl,'block',gt);return}
  if(g&&g.k==='ouv'){g.res='ok';LB.tuto.note('pierce');LB.feats.unlock('5-percer');F.p.beats.push(g.b);saute(F.p.K0.t,.1);riposte();return}
  if(g&&g.k==='mart'&&t>=g.from-LB.marteler.BRAS.tot){if(t<g.from||!F.mart)g.tot=1;else pousse(g,t);return}
  if(LB.tenir.tard(S.dome,tenus(),gt))return;
  const s=g&&g.k==='saut'&&g.t-t<COMBAT.vue;if(!LB.hero.press(pl,s?'dodge':'block',gt))return;
  S.pressT=gt;if(s){F.saut=gt;son('elan')}else S.held=true}
/* sans dôme (jamais levé, ou brisé), le sort tenu passe à travers lui ; un tenir réussi garde son tour du dôme jusqu'au bout. La bascule prend .12 s : un dôme levé tout juste repousse la masse */
/* p.chute : le dôme cède, la boule tombe et le touche à l'instant où le coup compte. p.serre, 0 à 1 : sans dôme, ce qui tourne autour de lui se referme et le touche à la fin de la grâce ; un dôme levé à temps le repousse */
function sansDome(){const F=S.f,g=F.G&&!F.k?F.G.filter(g=>g.k==='tenir'&&hor()>g.a-.5).pop():null,v=g&&g.res!=='ok'&&(S.dome.t0==null||g.res)?1:0,D=C6.DOM,e=borne((gt-(F.nuT||0))/.12);F.nuT=gt;D.nu=e>=1?v:D.nu+(v-D.nu>0?1:-1)*Math.min(Math.abs(v-D.nu),e);
  const p=F.p,h=g&&g.rel&&g.h;if(!h)return;if(h.tombe!=null&&p.chute==null)p.chute=h.tombe-LB.TENIR_T.boule-F.t0;p.serre=h.tombe==null&&g.res!=='ok'?Math.pow(borne((hor()-g.a)/LB.TENIR_T.grace),1.5)*D.nu:0}
/* C6.DOM.serre, 0 à 1 : ce qui entoure le Veilleur se referme sur son corps ; sans dôme, à l'instant où le coup compte ; dôme brisé, le temps que le coup arrive ; puis il le tient jusqu'à la fin du sort */
function serreDome(){const F=S.f,D=C6.DOM,V=LB.TENIR_T,g=F&&F.G&&!F.k?F.G.filter(g=>g.k==='tenir'&&hor()>g.a-.5).pop():null,h=g&&g.h;D.serre=0;if(!h||g.res==='ok')return;if(g.res){D.serre=1;return}
  if(h.tombe!=null){D.serre=Math.pow(borne(1-(h.tombe-gt)/V.chute),1.6);return}const m=h.autour?0:.12,d=h.autour?V.grace:V.passe+m;D.serre=Math.pow(borne((hor()-g.a+m)/d),1.6)*D.nu}
/* ---------- le Veilleur en direct : sa pose vient de l'état du jeu, jamais du plan (sauf pendant un contre, où il guide) ---------- */
const HEROS={dome(c,x,y){const F=S.f,V=F.p&&F.p.vif,M=V&&F.G?F.G.find(g=>g.k==='mart'):null,B=LB.marteler;if(gt-S.hurtT>.42)F.dxV=0;
    /* le bouclier du marteler porte le choc, se fend, puis se brise là où le sort l'avait repoussé (bg : [quand, où]) */
    if(M&&!M.tire&&V.x!=null&&F.bg==null)F.bg=[gt-hor()+V.x,V.dx||0];
    if(F.bg&&gt-F.bg[0]<LB.DOME_CRUSH){c.save();c.translate(F.bg[1]-(F.dxV||0),0);B.bouclier(c,x,y,hor(),{casse:gt-F.bg[0]});c.restore();return}F.bg=null;
    if(M&&!M.tire&&(!M.res||M.res==='ok'&&!F.k)&&hor()>M.from-B.BRAS.ouvre&&S.mode==='play'){B.bouclier(c,x,y,hor(),{u:hor()-M.from+B.BRAS.ouvre,rep:enLecon()||M.res?null:V.rep});return}
    if(!F.k)LB.tenir.dessine(c,x,y,S.dome,gt,-.4)},
  pose(t,p){const F=S.f,pl=S.pl,v={pose:'idle',k:1,o:{},bl:-1,dome:0,saut:0},T=COMBAT.saut;if(pl.deny>0||pl.s==='recover')v.o.lanternCol=LB.watcherLanternCol(pl);
    if(S.hp<=0){v.pose='chute';return v}
    const M=F.mart&&!F.k&&S.mode==='play'?F.G.find(g=>g.k==='mart'):null;
    if(gt-S.hurtT<.42){v.pose='hurt';v.k=1-borne((gt-S.hurtT-.1)/.32);/* il part de là où le sort l'avait repoussé, puis reprend sa place */if(F.bg)v.dx=F.dxV=F.bg[1]*(1-doux((gt-S.hurtT-.12)/.3));return v}
    if(M&&(!M.res||M.res==='ok')){v.pose='hold';v.dome=.5+.5*puissance(F.p.vif.L,t);v.o.rot=M.tire?-.13-.07*puissance(F.p.vif.L,t):-.035+.075*puissance(F.p.vif.L,t);LB.marteler.pose(v,t,M,F.p.vif,doux((t-M.from+.02)/.16));F.p.vif.dx=v.dx;return v}
    if(gt-F.cast<.55){v.pose='cast';v.k=1-doux((gt-F.cast-.3)/.25);return v}
    if(S.dome.t0!=null&&gt-S.dome.t0>=.06){v.pose='hold';return v}
    if(pl.s==='act'&&pl.g!=='dodge'){v.pose='block';v.k=Math.min(1,pl.t/LB.WATCHER_T.raise);v.bl=pl.t;v.act=LB.hero.dur('block').act;v.ba=1}
    const s=LB.saut(gt-F.saut,LB.saut.duree(),T[2]);if(s){v.o.saut=s;v.saut=s.y}
    return v}};
const puissance=(L,t)=>{let q=0;for(const a of L)if(t>=a&&t<a+.24)q=Math.max(q,1-doux((t-a)/.24));return q};
