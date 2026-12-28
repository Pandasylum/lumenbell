/* ---------- phase III, troisième partie : le final en direct ----------
   Une attaque est une scène de la planche, lue sur sa propre horloge u : elle avance avec le jeu, s'arrête juste avant l'instant qui attend notre geste, court un peu quand on martèle vite. Rien n'est redessiné ici, un geste réussi laisse la scène aller à notre contre.
   Raté : 1 PV, la planche joue la suite du raté, puis la même attaque revient. Réussi : le gardien arrive et rend tous les PV (docs/C7-FICHE.md, 9). La jauge de l'Umbryn ne bouge pas avant la huitième.
   S.p.fx = { k l'attaque (0 à 7), A sa table, sc sa scène, u, h l'instant de notre contre, mar le marteler en cours, rate vrai pendant la suite d'un raté, fin où elle s'arrête, im la dernière image de l'attaque d'avant, choix } ; S.p.G : les gestes à venir, à l'heure du jeu. */
let C7F=null;const TOILES_F=[];
/* le dessin de la partie : fabriqué et cuit pièce par pièce, une par image, dans le noir ; tout est rendu en quittant la phase */
const SOMMETF=(()=>{let L=null,i=0,n0=0,n=0,fin=0;
  const vide=X=>{const V=Object.entries(X).map(([j,z])=>[TOILES_F[n0+ +j],z]);if(V.every(([e,z])=>{const [a,b]=z.split('x');return e&&e.width&&Math.abs(e.width/e.height*b/a-1)<.02}))for(const [e] of V)LB.mem.zero(e)};
  const ouvre=()=>{SOMMET3.rend();n++;n0=TOILES_F.length;C7F=C7F_(TOILES_F);L=[...C7F.initF,()=>{const e=C7F.FINAL,c=document.createElement('canvas');c.width=96;c.height=54;const g=c.getContext('2d'),s=e.scene(e.A[0]('N',0,0),{d:'N',rate:0});g.setTransform(.1,0,0,.1,0,0);for(const t of [.05,4.4,9])s.f(g,t,t);LB.mem.zero(c)},()=>{fin=TOILES_F.length-n0;vide(P3V)}];i=0};
  return{n:()=>C7F?n:-1,ouvert:()=>!!C7F,charge(){},pret(){if(!C7F){ouvre();return false}if(i<L.length){L[i++]();return i>=L.length}return true},
    /* une attaque commence : ce que les précédentes ont peint pour elles seules est rendu */
    passe(k){if(k>1)vide(P3V1);for(let j=TOILES_F.length;j-->n0+fin;){const e=TOILES_F[j];if(e.__k<k&&!e.__g)LB.mem.zero(e)}TOILES_F.k=k},
    rend(){for(const e of TOILES_F)LB.mem.zero(e);TOILES_F.length=TOILES_F.k=0;C7F=null;L=null}}})();
LB.mem.set('final',{uses:['p3'],free:()=>SOMMETF.rend()});
LB.esprit.guide(()=>C7F&&C7F.guide?C7F.guide():null);
const niveauF=()=>({easy:'F',normal:'N',hard:'D'})[S.dk],DIRECT0={tot:null,mal:null,n:null};
/* ---------- une attaque ---------- */
function sceneF(k,rate,o){const f=C7F.FINAL,d=niveauF(),D=f.DIRECT;Object.assign(D,DIRECT0,o||{},{perdu:LB.choixVharos()==='sacrifier'?1:0,jauge:0,calme:LB.motion.reduced()||!LB.access.get('shake')?1:0,tient:null,ailes:LB.ailes.E||0});
  const A=f.A[k](d,rate,D.perdu);if(!rate){A.viv=vivF;for(const b of A.beats)if(b.k==='mart')duelF(b)}return{A,sc:f.scene(A,{d,rate})}}
function attaqueF(k){const p=S.p,x=p.fx,avant=x.sc?x:null;if(avant)x.im=imageF();SOMMETF.passe(k);
  Object.assign(x,sceneF(k,0),{k,n:SOMMETF.n(),u:0,mar:null,rate:false,rend:false,dit:false,t0:gt,remis:null,fin:null});x.h=x.A.h;p.F=x.sc.F;p.sons=C7F.FINAL.sons(p.F);p.coups=[];S.dome.t0=null;S.dome.brise=null;S.pl=LB.hero.create();LB.parfait.fin();LB.contre.reset();
  p.G=x.A.beats.map((b,i)=>{const g={k:b.k,b,i,res:null,t:0};if(b.k==='tenir')Object.assign(g,{ta:b.coups[0],tb:b.t,vortex:!!b.rel,autour:k!==3});if(b.k==='mart')g.m={n:b.tc.length,but:0};return g});heuresF();syncF()}
/* les gestes à l'heure du jeu : la scène peut s'être arrêtée ou avoir couru */
function heuresF(){const p=S.p,u=p.fx.u;for(const g of p.G){if(g.res)continue;g.t=gt+g.b.t-u;if(g.k==='tenir'){g.a=gt+g.ta-u;g.b1=gt+g.tb-u}if(g.k==='percer'){g.o=g.t-P3F.percer[0];g.fin=LOIN}}}
/* une toile à la taille vraie de l'écran, ailes comprises : la planche y pose ses calques pleine image, qui sinon s'arrêteraient au bord de l'arène */
function largeF(e){const w=LB.ailes.rw(toile),h=toile.height,k=toile.width/W,E=LB.ailes.E||0;if(e.width!==w||e.height!==h){e.width=w;e.height=h}const g=e.getContext('2d');return{g,f(d){g.setTransform(k,0,0,k,E*k,0);g.globalAlpha=1;d(g)}}}
/* la dernière image, qui se fond dans l'attaque suivante */
function imageF(){const p=S.p,x=p.fx,e=x.toile||(x.toile=document.createElement('canvas'));if(!TOILES_F.includes(e)){e.__g=1;TOILES_F.push(e)}largeF(e).f(g=>x.sc.f(g,x.u,gt));return{e,t:gt}}
/* ---------- raté ---------- la planche a un raté par geste, sauf pour quelques-uns : ceux-là plient et recommencent */
const RATES=[{mart:[1]},{tap:[1],saut:[2,3]},{tenir:[1,2]},{tenir:[1,2],mart:[3]},{tap:[1],saut:[2],mart:[3]},{saut:[1],tap:[2],mart:[3]},{tenir:[1,2]},{tenir:[1,2],mart:[4]}];
function rateF(g,cas){const p=S.p,x=p.fx,R=(RATES[x.k][g.k]||[])[g.k==='tenir'?(cas==='tot'?1:0):p.G.filter(q=>q.k===g.k).indexOf(g)];g.res='rate';g.mal=gt;S.held=false;
  if(R!=null){const u=x.u,o=g.k==='mart'?{n:x.mar?x.mar.L.length:0}:g.k==='tenir'?(cas==='tot'?{tot:u}:{mal:u}):{};Object.assign(x,sceneF(x.k,R,o));p.F=x.sc.F;if(g.k==='mart')x.u=x.A.beats.find(b=>b.k==='mart').t1;p.sons=C7F.FINAL.sons(p.F).filter(s=>s[0]>=x.u);x.fin=x.sc.len-P3F.fini}
  else{x.A.viv=null;p.F.mal=x.u;x.fin=Math.min(x.sc.len-P3F.fini,x.u+P3F.remis)}
  x.rate=true;for(const q of p.G)if(!q.res)q.res='passe';if(cas!=='tot')blesseF(g)}
function blesseF(g){const p=S.p;p.fx.blesse=null;LB.parfait.fin();LB.contre.reset();S.dome.t0=null;S.hp--;S.hits++;S.hurtT=gt;son('touche');secoue(CHOC.touche);LB.feats.hit({tenir:'hold',mart:'mou'}[g.k]||'tap');vies();if(S.hp<=0){meurt();p.mort=p.fx.u;p.fx.A.viv=vivF}}
/* ---------- juger ---------- */
function jugeF(){const p=S.p,x=p.fx,g=suivantP();heuresF();if(!g)return;const u=x.u,b=g.b;
  if(g.k==='tenir'){if(S.held&&u>=g.ta-P3F.vue)LB.tenir.leve(S.dome,gt);
    const q=g.q||(g.q={autour:g.autour,vortex:g.vortex});q.a=g.a;q.b=g.b1;const F=LB.tenir.pas(S.dome,[q],gt);
    if(q.tombe!=null&&!g.casse){g.casse=gt;rateF(g,'tot');x.blesse={g,t:q.tombe};return}
    if(F.length){if(q.res==='ok'){g.res='ok';g.fini=gt;S.dome.t0=null;LB.hero.stopped(S.pl,g.vortex?'release':true);LB.contre.reset();son('arret');syncF()}else rateF(g,'sans')}return}
  if(g.k==='mart'){if(u<b.t)return;const M=x.mar||(x.mar={t0:gt,L:[],vu:gt,att:x.app!=null&&gt-x.app<P3F.tot?1:0});if(M.att)M.vu=Math.max(M.vu,x.app);
    while(M.L.length<b.tc.length&&u>=b.tc[M.L.length]){M.L.push(gt);M.att=0;g.m.but=M.L.length/b.tc.length;son('arret')}
    if(M.L.length>=b.tc.length){g.res='ok';LB.hero.stopped(S.pl);syncF();return}
    if(gt-M.vu>P3F.brise[S.dk])rateF(g);return}
  if(g.k==='percer')return;
  if(u<b.t)return;
  if(g.app!=null){const parf=Math.abs(gt-(u-b.t)-g.app)<=LB.hero.dur('block').perf;LB.hero.stopped(S.pl);g.res='ok';g.fini=gt;if(g.k==='saut')LB.hero.saute();else son('arret');if(parf)S.perfects++;LB.parfait.arret(C7F.GARDE[0],C7F.GARDE[1],C7F.GY+3,parf,parf);LB.contre.reset();return}
  if(u>=b.t+P3F.grace)rateF(g)}
/* ---------- l'horloge de la scène ---------- */
function pasF(dt){const p=S.p,x=p.fx,g=x.rate?null:suivantP();let v=dt,lim=x.fin!=null?x.fin:x.sc.len-P3F.fini;
  if(g){const b=g.b;if(g.k==='mart'){const M=x.mar,n=M?M.L.length:0;if(M&&M.att&&x.u<b.tc[n])v=dt*P3F.vite;if(!(M&&M.att))lim=Math.min(lim,b.tc[n]-P3F.avant)}
    else if(g.k==='tenir'&&g.vortex)lim=Math.min(lim,S.dome.t0!=null?b.t-P3F.avant:LOIN);
    else if(g.k==='percer')lim=Math.min(lim,b.t-P3F.percer[1])}
  x.u=Math.max(x.u,Math.min(lim,x.u+v))}
/* ---------- un seul bouton ---------- */
function appuieF(){const p=S.p,x=p.fx;if(!x||!C7F)return;if(x.choix)return appuieC();S.held=true;S.pressT=gt;x.app=gt;if(x.rate||!x.sc)return;const g=suivantP(),u=x.u;
  if(g&&g.k==='tenir'&&LB.tenir.tard(S.dome,g.q?[g.q]:[],gt))return;
  if(g&&g.k==='percer'){if(u>=g.b.t-P3F.percer[0]){g.res='ok';g.fini=gt;x.perce=gt;x.u=Math.max(u,g.b.t-P3F.percer[1]);LB.hero.stopped(S.pl);syncF()}return}
  if(g&&g.k==='mart'&&u>=g.b.t-P3F.tot){if(x.mar){x.mar.att=1;x.mar.vu=gt}return}
  if(g&&(g.k==='saut'||g.k==='tap')&&g.b.t-u<=P3F.fen[S.dk]){if(g.app!=null)return;g.app=gt;S.pl=LB.hero.create();LB.hero.press(S.pl,g.k==='saut'?'dodge':'block',gt);if(g.k==='saut'){p.saut=gt;son('elan');S.held=false}return}
  if(g&&g.k==='tenir'&&g.ta-u<=P3F.vue)return;
  LB.hero.press(S.pl,'block',gt)}
/* ---------- notre contre : la couleur arrive, tous les PV reviennent ; la huitième achève ---------- */
function contreF(){const p=S.p,x=p.fx;x.rend=true;LB.parfait.contre(false);LB.feats.unlock('k-riposte');if(!LB.motion.reduced()&&!x.A.fige)LB.impact.stop();
  if(x.k<7){if(S.hp<S.hpMax){S.hp=S.hpMax;vies()}syncF();return}
  x.jauge=gt;S.gagne=true;if(LB.feats.hits()===x.recu)LB.feats.award('7-mal');LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:true});syncF()}
/* ---------- la partie ---------- */
function ouvreF(){S.p=neufP();S.p.fx={k:-1,sc:null,u:0,jauge:null,choix:null,recu:LB.feats.hits()};S.p.noir=gt;S.bossHp=S.bossMax;S.gagne=false;S.bd=Object.assign({},S.bd,{rages3:[]});S.dome=LB.tenir.neuf({fatigue:()=>LOIN,bris:()=>son('casse')});vies()}
/* revenu du menu : le dessin a été rendu puis refait ; l'attaque en cours recommence, le choix se retrouve où il était */
function reprendF(){const p=S.p,x=p.fx,C=x.choix,k=x.k;x.sc=x.im=x.toile=x.large=null;p.noir=gt;attaqueF(k);if(C){x.u=x.sc.len-P3F.fini;p.G=[];p.sons=[]}else x.jauge=null}
function avanceF(dt){S.dt=dt;if(!S.p.fx)ouvreF();/* on recommence plus tôt : ce qui a été rendu en route se recuit */if(!S.p.fx.sc&&TOILES_F.k>(S.p.depart||0))SOMMETF.rend();if(!SOMMETF.pret()){gt-=dt;return}const p=S.p,x=p.fx,e=gt-S.t0;
  if(S.mode==='intro')return carteEntree();if(S.mode==='card'&&!x.sc)return;
  if(x.sc&&x.n!==SOMMETF.n())reprendF();
  if(!x.sc){p.noir=gt;attaqueF(p.depart||0)}
  if(S.mode==='dead'){x.u=Math.min(x.fin,x.u+dt);sonneP(x.u);if(e>=TPS.mort)carteDefaite();return}
  if(S.mode!=='play')return;S.runT+=dt;LB.hero.step(S.pl,dt);if(x.choix)return avanceC(dt);
  pasF(dt);sonneP(x.u);if(x.blesse&&gt>=x.blesse.t)blesseF(x.blesse.g);if(S.mode!=='play')return;
  if(!x.rate){jugeF();if(S.mode!=='play')return;if(!x.rend&&!x.rate&&!suivantP()&&x.u>=x.h)contreF()}
  if(x.rend&&!x.dit&&x.k===P3F.voix.k&&x.u>=x.h+P3F.voix.t){x.dit=true;son('premier2')}
  if(x.u>=(x.fin!=null?x.fin:x.sc.len-P3F.fini)-1e-6)x.rate?attaqueF(x.k):x.k<7?attaqueF(x.k+1):S.d.trial?bilan():ouvreC()}
/* ---------- le choix ---------- la lumière passe d'une chose à l'autre ; la souris et le doigt l'appellent ; garder confirme. Rien ne répond avant que le bouton soit relâché depuis le dernier coup */
let visee=null;
{const ec=$('c'),ou=e=>{const r=ec.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*W,Y=(e.clientY-r.top)/r.height*H;return P3C.zones.findIndex(([x,y,a,b])=>Math.hypot((X-x)/a,(Y-y)/b)<=1)};
  $('stage').addEventListener('pointerdown',e=>{visee=S.p&&S.p.fx&&S.p.fx.choix&&e.target===ec?{j:ou(e),t:performance.now()}:null},true);
  ec.addEventListener('pointermove',e=>{const C=S&&S.p&&S.p.fx&&S.p.fx.choix;if(!C||C.fait!=null||C.garde||e.pointerType!=='mouse')return;const j=ou(e);C.sur=j;if(j>=0&&j!==lumC(C))vaC(C,j)})}
const lumC=C=>C.t<P3C.T0?-1:Math.floor((C.t-P3C.T0)/P3C.D)%3,resteC=C=>(C.t-P3C.T0)%P3C.D;
const vaC=(C,j)=>{C.t=P3C.T0+j*P3C.D;C.vu=true};
function ouvreC(){const p=S.p;p.fx.choix={o:gt,t:0,k:0,garde:false,libre:!S.held,i:-1,sur:-1,vu:false,fait:null};p.G=[];LB.parfait.fin();syncF('choix');/* les images des fins viennent pendant qu'il choisit */FILMS7.charge('fins')}
function appuieC(){const C=S.p.fx.choix,v=visee&&performance.now()-visee.t<50?visee:null;visee=null;S.held=true;if(!C.libre||C.fait!=null)return;let i=lumC(C);if(v&&v.j>=0&&v.j!==i){vaC(C,v.j);return}if(i<0||resteC(C)<P3C.lit*.4&&!C.vu)return;C.garde=true;C.i=i}
function avanceC(dt){const C=S.p.fx.choix;if(!S.held)C.libre=true;
  if(C.fait!=null){if(gt-C.fait>=P3F.noirS&&!C.parti){C.parti=true;finitC(P3C.noms[C.i])}return}
  if(C.garde&&!S.held)C.garde=false;
  if(gt-C.o>=P3C.hesite&&!C.hesite){C.hesite=true;LB.feats.unlock('7-hesite')}
  if(C.garde){C.k=Math.min(1,C.k+dt/P3C.tient);if(C.k>=1){C.fait=gt;C.garde=false;son('riposte')}}else C.k=Math.max(0,C.k-dt/P3C.vide);
  /* la phrase reste lisible tant qu'on garde, ou que la souris est dessus */const r=resteC(C),tient=C.garde||C.k>0||C.sur>=0&&C.sur===lumC(C);
  const T=P3C.texte[0]-P3C.T0;if(!C.vu&&gt-C.o<T){C.t=Math.min(P3C.T0-.01,C.t+dt);return}C.vu=true;
  if(tient&&C.t>=P3C.T0){if(r<P3C.lit)C.t+=dt;else if(r>P3C.D-.8)C.t+=P3C.lit-r}else{C.t+=dt;if(C.t>=P3C.T0+3*P3C.D)C.t-=3*P3C.D}}
/* le choix est fait : la fin choisie est gardée (finChoisie, lue par la fin ; clé « fin » du chapitre), puis l'outro */
const finChoisie=v=>{const k=LB.key('fin');if(v)LB.store.set(k,v);return LB.store.get(k,'')};
/* chaque fin vue débloque son hub, la dernière s'y affiche (clés « fins » et « hub », lues par site/src/js/09-hub-fins.js) */
function hubFin(v){const k=LB.key('fins');let L=[];try{L=JSON.parse(LB.store.get(k,'[]'))}catch(e){}L=P3C.noms.filter(n=>n===v||n===LB.store.get(LB.key('fin'),'')||Array.isArray(L)&&L.includes(n));LB.store.set(k,JSON.stringify(L));LB.store.set(LB.key('hub'),v)}
function finitC(v){hubFin(v);finChoisie(v);LB.feats.vu('7-fins',v,P3C.noms);LB.store.set(LB.key('unl'),'3');LB.store.set(LB.key('end'),'1');jaugeF(true);fin()}
/* la musique suit l'image (64-music.js) */
const syncF=o=>MUSIQUE.final(o);
/* la partie s'inscrit (40-parties.js) : elle se joue sans le moteur du Premier */
PARTIES[3]={...PARTIES[1],kit:()=>C7F,lieu:()=>SOMMETF,mem:'final',avance:avanceF,peint:(c,t)=>peintF(c,t),bouton:appuieF};
