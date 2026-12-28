/* Chapitre I : ce que le tableau des temps sait lancer. Évalué dans la page du chapitre (construit.js), jamais dans le jeu. Un sort : [id, phase, geste, nom, difficultés, lancer]. */
window.__A=(()=>{
  const S_=()=>R||Q||G,FL=['easy','normal','hard'],NH=['normal','hard'],H=['hard'];let tour=0,avant='idle',t0=0,sens=null;
  LB.scene.joue=()=>true;hideMenu();LEARN_BLOCK=()=>false;
  /* tirages forcés le temps d'un lancement */
  const tire=(L,f)=>{const r=Math.random;let i=0;Math.random=()=>L[Math.min(i++,L.length-1)];try{f()}finally{Math.random=r}};
  const pont=(...L)=>()=>tire(L,()=>{G.atk.last='-';G.atk.n=0;G.atk.plain=0;startAttack()}),fureur=n=>()=>startFury(n);
  const fond=(k,o={})=>()=>tire([o.feu?0:.99],()=>{Q.enraged=!!o.rage;Q.rend=9;Q.rage2=o.rage>1;Q.feu=0;qLaunch(k)});
  const rage2=n=>()=>{Q.bhp=n<0?1:DIFF.bd.rages[n];Q.rend=Math.max(0,n);qTurn()},rage3=(v2,lv)=>()=>{R.healed=!!v2;R.rage=0;R.bombe=0;rUlt(lv)};   /* rages fixes et ultimes, lancés par le jeu lui-même */
  const tour3=(k,o,r)=>()=>tire([r==null?.99:r],()=>{R.healed=r!=='un';R.rage=o?1:0;R.bombe=0;rLaunch(k,o)});
  const sorts=[
    ['chaine',1,'tap','Boule enchaînée',FL,pont(.1,.9)],['chaine2',1,'tap','Boule enchaînée, double',H,pont(.1,.1)],['marteau',1,'tap','Marteau',FL,pont(.5)],['souffle',1,'tap','Souffle de flamme',FL,pont(.9)],
    ['fureur1',1,'rage','Fureur, rage 1',FL,fureur(5)],['fureur2',1,'rage','Fureur, rage 2',H,fureur(6)],['fureur3',1,'ultime','Fureur, dernier assaut',FL,fureur(1),1],
    ['griffes',2,'tap','Coups de griffe',FL,fond('claws')],['ailes',2,'tap',"Coup d'ailes",FL,fond('wings')],['debris',2,'tap','Lancer de débris',FL,fond('rocks')],['debrisfeu',2,'tap','Débris et boule de feu',H,fond('rocks',{feu:1})],
    ['griffesqueue',2,'rage','Griffes et coup de queue',FL,fond('claws',{rage:1})],['griffesqueue2',2,'rage','Griffes et deux coups de queue',H,fond('claws',{rage:2})],['cri',2,'rage','Cri : les débris pleuvent',H,()=>qRoar(1)],
    ['rage2a',2,'rage','Rage 1',FL,rage2(0)],['rage2b',2,'rage','Rage 2',H,rage2(1)],['lac',2,'ultime','Le lac se lève, dernier assaut',FL,rage2(-1),1],
    ['guerre',3,'tap','Marteau de guerre',FL,tour3('greatsword',null,'un')],['grele',3,'tap','Grêle de braise',FL,tour3('avalanche',null,'un')],['charge',3,'tap','Charge, piétinement et geyser',FL,tour3('charge',null,'un')],
    ['boule',3,'tap','Boule enchaînée (seconde vie)',FL,tour3('whip')],['boule2',3,'tap','Double lancer (seconde vie)',H,()=>tire([.9,.9],()=>{R.healed=true;R.rage=0;R.bombe=0;rLaunch('whip')})],['combo',3,'tap','Combo de marteau',FL,tour3('sword2')],['souffle3',3,'tap','Souffle de flamme',FL,tour3('breath')],
    ['griffes3',3,'tap','Griffes',FL,tour3('claws')],['pierres',3,'tap','Chute de pierres',FL,tour3('rocks')],['ondes',3,'tap',"Ondes d'ailes",FL,tour3('waves')],['bombe',3,'tap','Pierres et bombe de braise',H,tour3('rocks',null,.1)],
    ['rale',3,'rage','Rage 1, première partie',FL,rage3(0,5)],['rale2',3,'rage','Rage 2, première partie',H,rage3(0,55)],['vol',3,'ultime','Le vol, dernier assaut',FL,rage3(0,1),1],
    ['rage3',3,'rage','Rage 1, seconde partie',FL,rage3(1,5)],['danse',3,'rage','Danse des chaînes, rage 2',H,rage3(1,55)],['dernier',3,'ultime','Embrasement final, dernier assaut',FL,rage3(1,1),1]];
  /* la double boule de la seconde vie se tire à une chance sur deux : sans elle, la simple */
  sorts.find(s=>s[0]==='boule')[5]=()=>tire([.1],()=>{R.healed=true;R.rage=0;R.bombe=0;rLaunch('whip')});
  /* Les gestes du Colosse sont dessinés sur les temps du jeu : ils sont étirés pour suivre un temps changé. Le fil qui applique le changement recale le dessin de la même façon. */
  const B0=JSON.parse(JSON.stringify(T)),DU={windup:['windup'],strike:['strike'],rewind:['rewind'],rebound:['rebound'],stagger:['stagger'],release:['release'],sw1w:['sw1w'],sw1:['sw1'],swgap:['swgap'],sw2w:['sw2w'],sw2:['sw2'],swrec:['swrec'],orb:['cast','orb'],fl_in:['fli'],fl_out:['flo'],fl_rec:['flrec'],fl_stab:['dash','coup'],fy_roar:['fyr'],fy_gap:['fyg'],fy_t:['fyt'],fy_j:['fyj'],rk_t:['rkt'],rk_j:['rkj'],fy_cast:['ringAt','anneau'],fy_fail:['fyfail']};
  window.__PONT=(f,b)=>{const d=DU[b.s],v=T,w={};if(d){const a=d.reduce((s,k)=>s+B0[k],0),c=d.reduce((s,k)=>s+T[k],0);if(a>0&&c>0&&a!==c)b=Object.assign({},b,{t:b.t*a/c})}
    for(const k of Object.keys(B0))if(typeof v[k]==='number'){w[k]=v[k];v[k]=B0[k]}try{return f(b)}finally{for(const k in w)v[k]=w[k]}};
  const H0={wings:QA.wings,rocks:QA.rocks,waves:RATK.waves},HB={};for(const k in H0)HB[k]=H0[k].hits.map(h=>h.at);
  window.__GESTE=(ph,r)=>{const a=ph===2?Q.atk:ph===3?R.atk:null;if(!r||!a||!HB[a.kind]||Q&&a.hits.some(h=>h.k==='tail'&&a.t>=h.at-.6))return r;const L=a.hits.filter(h=>!h.pre&&!h.flap&&['wave','rock'].includes(h.k)).map(h=>h.at-(a.off||0)),B=HB[a.kind];let x=0,y=0;
    for(let i=0;i<L.length&&i<B.length;i++){if(r[1]<=L[i])return[r[0],y+(r[1]-x)*(B[i]-y)/Math.max(.01,L[i]-x)];x=L[i];y=B[i]}return[r[0],y+r[1]-x]};
  const adv=()=>{const S=S_();S.hitstop=0;pfStop=0;if(R)rStep(1/60);else if(Q)qStep(1/60);else{step(1/60);rpStep()}const s=S_().boss.s;if(avant==='idle'&&s!=='idle'){tour++;sens=S_().time}avant=s};
  /* applyDiff repart de BASET à chaque partie : un temps changé y est recopié */
  return{apres(p,v){const k=p.split('/');if(k[0]==='T'&&k.length===2)BASET[k[1]]=v},sorts,phases:{1:'Le pont',2:'La Fonderie',3:'Le Clocher'},
    tables:{RECUP:[LB.RECUP,'shared/js/18-boss-diff.js'],T:[T,'02-core.js'],FEU:[FEU,'02-core.js'],BOMBE:[BOMBE,'02-core.js'],QA:[QA,'30-p2-logic.js'],Q_T:[Q_T,'30-p2-logic.js'],Q_CN:[Q_CN,'30-p2-logic.js'],DG:[DG,'30-p2-logic.js'],R_T:[R_T,'40-p3-logic.js'],R_CN:[R_CN,'40-p3-logic.js'],RATK:[RATK,'40-p3-logic.js'],RATKH_T:[RATKH_T,'40-p3-logic.js'],ULT:[ULT,'40-p3-logic.js'],'LB.BOSS_RULES':[LB.BOSS_RULES,'shared/js/18-boss-diff.js']},
    neuf(ph,dk){RUN.on=false;applyDiff(dk);R=Q=null;newGame();if(ph===1){G.mode='play'}else if(ph===2)beginP2(true);else beginP3(true);el.ov.hidden=true;paused=false;S_().boss.wait=1e9;avant='idle';for(let k=0;k<20;k++)this.pas();t0=S_().time},
    calme(ph,dk){this.neuf(ph,dk);const w=ph===1?null:T.calme;return w},
    lance(s){S_().boss.t=0;s[5]();tour++;avant='x';sens=S_().time;t0=S_().time},
    pas:adv,tour:()=>tour,signe:()=>sens,t:()=>S_().time,
    coups(){const S=S_();if(S===G){if(G.mode!=='play')return[];const n=G.blocks+G.grabs;return coupsP1().map((c,i)=>({q:'p'+(n+i),k:'coup',g:'tap',s:G.time+c.a,e:G.time+c.a,fini:false}))}
      const a=S.atk;return a?a.hits.map(h=>({q:h,k:h.k,g:'tap',s:S.time+h.at-a.t,e:S.time+h.at-a.t,fini:h.done})):[]},
    bas(){LB.hero.press(S_().pl,Q&&!R?'dodge':'block')},haut(){},touches:()=>{const S=S_();return S.grabs||S.taken||0},
    vie(){const S=S_();S.php=99;if(!(Q&&(Q.chain||Q.atk&&Q.atk.m)))S.bhp=S===R?DIFF.bd.hp3:DIFF.bd.hp},
    dessine(){R?renderR():Q?renderQ():render()},cv:()=>cv}})();
