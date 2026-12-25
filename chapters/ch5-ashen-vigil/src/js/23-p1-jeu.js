/* ---------- la phase I en combat : les plans de la planche, joués par le joueur ----------
   Une attaque Q = un plan (22-p1-plans.js) monté à la cadence du jeu (16-rythme.js), à partir de l'heure Q.t0. On ne sait pas d'avance ce que fera le joueur : le plan est monté comme si rien ne touchait le boss,
   puis remonté à chaque chose qu'il fait (Q.iss, voir ISSUE). Rien ne bouge dans ce qui est déjà joué : les pas reprennent où ils en étaient, l'horloge du dessin rattrape son écart en TPS.recale s.
   Q.L : un état par geste, dans l'ordre {k, g, ti contact, a et b d'un sort à tenir, res 'ok' ou 'rate'}, au format de LB.tenir. */
const JEU1=(()=>{
  const SORTS={baton:{f:pBaton},chaine:{f:pChaine},vague:{f:pVague,tenir:1},rassemblee:{f:pRass,tenir:1}},NOM={easy:'facile',normal:'normal',hard:'difficile'};
  const lit=lecteur();let Q=null,der=null,filme=null,pret=false,bul=1,passe=null,passeT=-9;
  LB.mem.set('p1-passe',{uses:['p1'],free(){LB.mem.zero(passe);passe=null}});
  const plaies=()=>FAITS.rage2?2:FAITS.rage1?1:0,monteP=p=>{p.type=p.type||TYPE.p1[p.id];if(!p.bl){const n=plaies();if(n)p.bl=()=>n}return p};
  function monte(q){ISSUE=q.iss;BRAS=q.bras;q.p=monteP(q.fab());q.C=cadence(q.p);ISSUE={};BRAS=0;
    q.L=q.C.beats.map((b,i)=>{const x=q.L&&q.L[i]||{k:b.k,g:b.k==='tenir'?b.rel?'rel':'hold':'tap',vortex:!!b.rel,n:b.b.n,prot:b.prot,res:b.k==='rien'?'ok':null};if(!x.res){x.ti=q.t0+(b.c!=null?b.c:b.t);if(x.g!=='tap'){x.a=x.ti;x.b=q.t0+b.t}}b.b.x=x;return x})}
  /* l'instant du plan à l'heure t du jeu */
  const heure=(q,t)=>q.C.vers(t-q.t0)-(q.dec?q.dec.d*(1-ez(cl((t-q.dec.t)/TPS.recale))):0);
  function remonte(){const v=Q.p,u=heure(Q,gt);monte(Q);Q.p.av=v.m?{de:v.m,t:u}:null;Q.p.vieux=v.vieux;Q.dec={d:Q.C.vers(gt-Q.t0)-u,t:gt}}
  /* une attaque succède à une autre : les pieds et les traces restent, ce qui traînait dans l'air s'efface */
  function lance(fab,o){const v=Q,q=Object.assign({fab,iss:{},bras:0,t0:gt,L:null},o);monte(q);
    if(v&&v.p.m){const u=heure(v,gt),u0=q.C.vers(0);q.p.av=v.p.m.fin(Math.max(0,u));q.p.vieux=(v.p.vieux||[]).concat(v.p.pasA).filter(z=>u-z.t<9).map(z=>Object.assign({},z,{t:z.t-u+u0}));garde()}
    Q=q;S.serie=q.rage||q.combo?q:null}
  function garde(){const s={width:LB.ailes.rw(toile),height:toile.height};LB.mem.use('p1-passe');if(!passe)passe=document.createElement('canvas');if(passe.width!==s.width||passe.height!==s.height){passe.width=s.width;passe.height=s.height}const x=passe.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(toile,0,0);passeT=gt}
  /* rien à faire : il attend en garde, ou il y revient, sans attaque */
  const attend=()=>({id:'attente',K:[[0,{...PO.garde,x:GX}],[1,{}]],beats:[],len:LOIN}),
    repli=()=>{const P=Q.p.brut?Q.p.brut(heure(Q,gt)):null;return()=>({id:'attente',K:[[0,Object.assign({},P,{pose2:0})],[TPS.repli.dure,{...PO.garde,x:GX,deux:0}]],beats:[],len:LOIN})};
  const combo=ids=>()=>enchaine(ids.map(id=>rythmer(SORTS[id].f(),'p1')),'p1',{id:'combo',g:'Combos'},protege),seul=f=>()=>rythmer(f(),'p1');
  /* le tour du boss : dernier assaut s'il est dû, sinon rage au seuil, sinon un combo ; en Difficile, une rage passée, parfois le relais */
  function tour(){const n=LB.rageState.check(S,seuils(),true);
    if(LB.rageState.isFinal(S,true)){S.finalDone=true;S.rageNext=0;son('rage');return lance(seul(pUltime),{rage:3})}
    if(n||S.rageNext){const r=n||S.rageNext;S.rageNext=0;son('rage');return lance(seul(r>1&&NIV==='difficile'?pRage2:pRage1),{rage:r})}
    const r=S.rageN>0?1:0;if(r&&NIV==='difficile'&&der!=='relais'&&Math.random()<RELAIS){der='relais';return lance(seul(pRelais),{combo:['relais']})}
    const L=tire(SORTS,r,der);der=L[L.length-1];lance(combo(L),{combo:L,bras:r&&NIV==='difficile'?1:0})}
  const gestes=()=>Q.L.filter(x=>x.k!=='rien'),apres=x=>{const G=gestes(),y=G[G.indexOf(x)+1];return y?y.ti-gt:99};
  function rate(x){x.res='rate';Q.iss.rate=1;if(x.n)Q.iss[x.n]=1;if(x.prot)Q.iss.prot=1;remonte();blesse(apres(x),x.g==='tap'?'tap':'hold')}
  function juge(x){const p=S.pl;if(!LB.hero.stops(p))return rate(x);const parf=LB.hero.perfect(p,gt),G=gestes();LB.hero.stopped(p);x.res='ok';x.parf=parf;if(parf)S.perfects++;
    if(x.k==='saut'){if(LB.tuto)LB.tuto.note('jump')}else son('arret');
    LB.parfait.arret(x.k==='saut'?HX+30:HX+94,HY-80,HY+4,parf,G.every(y=>!y.res||y.g!=='tap'||y.parf))}
  const ouvert=()=>{const o=Q.C.ouv,t=gt-Q.t0;return o&&!Q.iss.rate&&!Q.perce&&o.op!=null&&t>=o.op&&t<=o.fe};
  /* l'appui au bon moment : sa lumière entre par la garde ouverte */
  function perce(){Q.perce=true;Q.iss={touche:heure(Q,gt)-Q.p.ouv.op,e:gt-Q.t0,lache:Q.iss.lache};remonte();son('riposte');if(LB.tuto)LB.tuto.note('pierce');LB.feats.unlock('k-riposte')}
  function touche(){Q.fait=true;const T=gestes().filter(x=>x.g==='tap');son('impact');if(Q.rage&&Q.rage<3)FAITS['rage'+(Q.p.id==='rage2'?2:1)]=1;frappe(LB.hitDmg(1,LB.perfSeries(T.length,T.filter(x=>x.parf).length)))}
  function pas(){const G=gestes(),n=G.find(x=>!x.res);
    for(const x of dome(n,G.filter(x=>x.g!=='tap')))if(x.res==='ok'){LB.hero.stopped(S.pl,x.vortex?'release':true);son('arret');if(x.vortex){Q.iss.lache=gt-Q.t0;remonte()}}else{if(x.vortex&&!Q.iss.perdu)Q.iss.perdu=[0,0];rate(x);if(S.hp<=0)return}
    for(const x of G)if(x.vortex&&x.tombe!=null&&!x.vu){x.vu=true;const u=heure(Q,gt);Q.iss.rate=1;Q.iss.perdu=[u,heure(Q,x.tombe)];remonte()}
    for(const x of G)if(x.g==='tap'&&!x.res&&gt>=x.ti){juge(x);if(S.hp<=0)return}
    const o=Q.C.ouv,t=gt-Q.t0;if(!o)return;
    if(Q.perce&&!Q.fait&&t>=o.hit){touche();if(S.mode!=='play')return}
    if(!Q.perce&&!Q.ferme&&o.fe!=null&&t>o.fe){Q.ferme=true;LB.parfait.fin()}
    if(o.suite!=null&&t>=o.suite-CAD.debut)tour()}
  /* l'attaque en cours, dans le repère de la planche */
  const combat5=(c,t)=>{const q=Q,u=heure(q,gt),x=q.C.ouv&&gestes().find(x=>x.g!=='tap'&&gt>=x.a-.1&&gt<x.b+1);
      /* ce que le sort rencontre : son dôme, ou lui */{const but=!x||gt<x.a||x.res==='ok'||x.pris!=null&&x.tombe==null&&!x.res?1:LB.tenir.force(S.dome,gt);bul+=(but-bul)*Math.min(1,TPS.bulle/60)}bulle(bul);rendre(c,q.p,u,t)};
  const prepare=()=>{if(pret)return;pret=true;DZ.casse=1;DZ.init();AG.init();AV.init();DV.init();S1.init();GT.init();FILM1.prepare()};
  LB.mem.onLost(()=>{if(pret){pret=false;for(const k in DOR)delete DOR[k];for(const k in FERTS)delete FERTS[k];C5F.chaine.sol=null;tas=null;prepare()}});
  return{prepare,SORTS,seul,combo,lance,plaies,film:FILM1.dure,get Q(){return Q},heure:()=>heure(Q,gt),
    debut(){prepare();NIV=NOM[S.dk];FAITS.rage1=FAITS.rage2=FAITS.ultime=0;Q=null;der=null;bul=1;passeT=-9;S.sautT=null;filme=null;lance(attend)},
    avance(){if(Q.C.ouv)pas();else if(gt>=S.suite)tour()},
    /* le Veilleur est tombé : ce qui arrivait sur lui passe, puis le vieil homme se remet en garde */
    meurt(){if(!Q.C.ouv)return;const L=gestes(),en=L.some(x=>x.g!=='tap'&&gt>=x.a&&gt<x.b),n=L.find(x=>!x.res&&x.ti>gt);if(!en&&(!n||n.ti-gt>TPS.repli.marge))lance(repli())},
    sons(){const f=S.mode==='intro'?'entree':S.mode==='ko'?'fin':null;if(f&&!S.d.trial)return lit(f+S.t0,gt-S.t0,FILM1.SON[f],([n,,v])=>LB.audio.play(n,{vol:v}));if(Q)lit(Q,heure(Q,gt),Q.p.son||[],([k,,v,r])=>son(k,v,r))},
    tenus:()=>gestes().filter(x=>x.g!=='tap'),
    appuie(){if(ouvert()&&S.pl.s==='ready'){perce();return null}const n=gestes().find(x=>!x.res);return n&&n.k==='saut'?'dodge':'block'},
    appuye(){if(S.pl.g==='dodge')S.sautT=gt},
    cible:()=>AV.geo(Q.p.f(heure(Q,gt))).poitrine,
    marques(){if(!Q.C.ouv)return null;const M=gestes().filter(x=>!x.res).map(x=>({a:x.ti-gt,b:(x.g==='tap'?x.ti:x.b)-gt,g:x.g})),o=Q.C.ouv;if(!Q.iss.rate&&!Q.perce&&o.op!=null){const a=Q.t0+o.op-gt;if(a+o.fe-o.op>0)M.push({a:Math.max(0,a),b:Math.max(0,a),g:'tap',w:o.fe-o.op})}return M},
    peint(c,t){/* les deux scènes ; la fin reste à l'image sous sa carte, l'entrée rend la main au combat en un fondu */
      if(S.mode==='intro'){filme='entree';FILM1.entree(c,gt-S.t0,t);return}
      if(S.mode==='ko'){filme='fin';FILM1.fin(c,gt-S.t0,t,c=>combat5(c,t));return}
      if(filme==='fin'&&S.mode==='card'){FILM1.fin(c,1e3,t);return}
      if(filme){filme=null;if(!S.d.trial)garde()}
      c.save();c.translate(SCENE.dx,SCENE.dy);combat5(c,t);LB.parfait.draw(c);frise(c,HX,HY);c.restore();
      const d=(gt-passeT)/TPS.fondu;if(passe&&passe.width===brut.l(c)&&d<1){c.save();brut.id(c);c.globalAlpha=1-d;c.drawImage(passe,0,0);c.restore()}}}})();
COMBAT[1]=JEU1;
