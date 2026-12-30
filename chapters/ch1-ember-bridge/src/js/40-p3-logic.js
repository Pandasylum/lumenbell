/* ================= PHASE III : le Clocher ================= */
let R=null;
LB.feats.busy=()=>R?R.mode==='finale':Q?Q.mode==='lake'&&!Q.ended:!!G&&G.mode==='won'&&G.endIn>0;   /* cloche de haut fait (31-feats.js) : attend la chute du Colosse, le plongeon (phase II) et le final */
const GUARD=[PX+116,DECK-76];
/* Phase III : lasso = étourdissement du crochet (les autres coups : LB.HERO_T.hurt, comme partout), stun = étourdissement du Colosse (s). Durées de l'action, de la récupération et de la grâce : LB.HERO_T.block. */
const R_T={lasso:1.1,stun:.55,
  queue:.65,fin:.5,fail:.7,vie2:1.1,breath:{easy:.9,normal:.8,hard:.8}};   /* queue : écart avant chaque coup de queue de rage ; fin : du dernier coup à la fin du sort ; fail : pause après un raté ; vie2 : pause après son retour à la vie ; breath : le coup du souffle par difficulté */
/* contres : instant du coup porté et fin (s, depuis le début du contre), ring = la grande cloche sonne ; lu aussi par le rendu (46-p3-boss.js) pour caler les images */
const R_CN={plant:{hit:.85,end:1.5},bat:{hit:.67,end:1.35},bell:{hit:.85,end:1.45,ring:.5},bolt:{hit:1.0,end:1.9,ring:.55}};
const RATK={
  greatsword:{hits:[{k:'gs',at:.75},{k:'gs',at:1.4},{k:'gs',at:2.05}],cn:'plant',get name(){return _('War hammer','Marteau de guerre')}},
  avalanche:{hits:[{k:'ice',at:.9},{k:'ice',at:1.2},{k:'ice',at:1.5},{k:'ice',at:1.8},{k:'ice',at:2.1}],cn:'bat',get name(){return _('Ember hail','Grêle de braise')}},
  charge:{hits:[{k:'ram',at:1.0},{k:'stomp',at:1.75},{k:'geyser',at:2.5}],cn:'bell',get name(){return _('Charge, stomp and geyser','Charge, piétinement et geyser')}},
  whip:{hits:[{k:'whip',at:.75}],cn:'plant',get name(){return _('Ball and Chain','La boule enchaînée')}},
  sword2:{hits:[{k:'gs',at:.75},{k:'gs',at:1.4}],cn:'plant',get name(){return _("Hammer combo","Combo de marteau")}},
  breath:{get hits(){return[{k:'breath',at:DIFF.easy?R_T.breath.easy:DIFF.hard?R_T.breath.hard:R_T.breath.normal}]},hq:true,cn:'bat',get name(){return _('Flame breath','Souffle de flamme')}},
  claws:{hits:[{k:'claw',at:.8},{k:'claw',at:1.3}],cn:'bell',get name(){return _('Claws','Griffes')}},
  rocks:{hits:[{k:'rock',at:1.0},{k:'rock',at:1.7}],cn:'bat',get name(){return _('Falling stones','Chute de pierres')}},
  waves:{hits:[{k:'wave',at:1.0},{k:'wave',at:1.5},{k:'wave',at:2.0}],cn:'bat',get name(){return _("Wing waves","Ondes d'ailes")}},
  /* le dernier coup de l'ultime de la première partie : il tombe de la lune (49-ultime-vol.js) */
  vol:{get hits(){return[{k:'vol',at:VOL_T.choc}]},cn:'bolt',name:''}
};
const BASE=['greatsword','avalanche','charge'],ALLK=BASE.concat(['whip','sword2','breath','claws','rocks','waves']);
function allPool(){return ALLK}
/* les rages s'ouvrent par une vague de feu (pre) ; off : le départ du premier sort */
const ULT={
  rale:{get name(){return _("Death rattle","Râle d'agonie")},off:1.9,pre:[{k:'blast',at:1.1,pre:true}]},
  danse:{get name(){return _('Chain dance','Danse des chaînes')},off:1.9,pre:[{k:'blast',at:1.1,pre:true}]}
};
/* rages fixes (docs/decisions/2026-12-27-c1-ultimes-rages-fixes.md) : RAGE3[partie][palier 1 ou 2][Facile, Normal, Difficile] ; L : les sorts, n = coups du sort ; q = coups de queue, après le dernier sort seulement */
const RAGE3=[
 [[{L:[{k:'sword2'}],q:0},{L:[{k:'greatsword'}],q:1},{L:[{k:'greatsword'}],q:2}],[null,null,{L:[{k:'avalanche'}],q:1}]],
 [[{L:[{k:'waves'}],q:0},{L:[{k:'waves'},{k:'claws'}],q:1},{L:[{k:'waves'},{k:'claws'}],q:2}],[null,null,{ult:'danse',L:[{k:'whip',n:4}],q:3}]]];
/* Final (planche docs/planches/c1-colosse-fin.html, validée le 23/12 ; plan de la statue : maquette du 28/11) : tous les instants, en secondes depuis le début du final ; dessin : 49-p3-fin.js (la mort), 49-p3-end.js (statue).
   debut : le final démarre à la foudre du contre ultime (la cloche et le Colosse sonné sont ceux du contre) · foudre · pas : il recule · lache, masse : la masse se décroche de son dos, touche les dalles · genou · saut : le Veilleur saute sur lui · coupe : la lame à chaque aile · epaule, elan, coup : le bond, le coup au cœur
   sursaut : cinq fissures cèdent · vide : le feu rentre et s'éteint · plie, main, cede, choc, claque, tete, queue : la chute · chute : la musique de la chute · pousse, prend, ouvre : il serre sa masse puis la laisse · pied, dresse, salut, regard : il se redresse à genoux, baisse la tête, lève les yeux
   tour, marche, feu : le Veilleur se tourne, va au fanal, l'allume · lueur, pierre, braise : la lumière l'atteint, la pierre monte, le cœur s'éteint · glas · approche : la caméra va jusqu'à l'anneau dans sa main · doux : temps pris par image pour elle (ms) · pont : le dernier accord, tenu · pret : l'image suivante se prépare (la statue, puis le décor) · fin : le jour (outro) ou le plan final se lève sur la même main, en `fondu` s, sans noir · carte : carte de fin sans outro, en s après `fin`
   sort : dernier carton de l'outro (s) : l'image reprend la place de l'arène, s'efface sur la même image, puis la carte (planche docs/planches/c1-fin-continue.html, validée le 24/12) */
const FIN={debut:1.72,foudre:1.7,pas:2.2,lache:2.36,masse:2.98,genou:3.16,saut:[3.62,4.02],coupe:[4.36,5.0],epaule:5.2,elan:5.5,coup:6.16,
  sursaut:[6.42,6.62,6.8,6.96,7.1],vide:7.38,plie:7.72,main:8.08,cede:8.34,choc:8.52,claque:8.58,tete:8.68,queue:8.98,
  pousse:9.62,prend:9.98,ouvre:10.5,pied:10.98,dresse:11.3,salut:11.86,regard:12.95,braise:13.45,
  tour:9.9,marche:10.5,feu:11.55,lueur:[11.75,12.55],pierre:[12.25,13.4],glas:13.9,pret:[13.6,14.3],doux:6,approche:[14.35,16.3],pont:15.2,fin:16,fondu:1.25,carte:7,sort:[4.6,5.6,6.2],chute:7.72,
  echo:[.8,.35]};   /* écart du premier écho du glas et entre deux échos */
function rNew(){LB.feats.phase(1,3,featRun());
  return{mode:'intro',t:0,time:0,php:startHP(),bhp:DIFF.bd.hp3,blocks:0,taken:0,
    pl:LB.hero.create(),boss:{s:'idle',t:0,wait:.9},atk:null,cn:null,last:'',n:0,
    sparks:[],floats:[],rings:[],exps:[],fbs:[],melts:[],steam:[],
    shake:0,flash:0,hurt:0,hitstop:0,recoil:0,endIn:0,bx:BX,
    rage:0,u5:false,u55:false,u1:false,healed:false,fin:null,st:0,ibn:-1,
    rip:null,bl:{},deg:0};   /* contre de rage en cours (RIP, 49-contres-clocher.js), ses plaies (27-plaies.js), l'état du sommet (43-p3-degats.js) */
}
/* le Clocher abîmé qui vient se cuit pendant le combat, jamais à l'instant du choc */
const abime3=()=>{if(!LB.prep.reste())LB.prep.lance(LB.mem.screen(),[BEL3.abimer])};
function combat3(){abime3();R.mode='play';R.boss.wait=T.calme;R.bx=BX}
function finEntree3(){LB.scene.fin();combat3()}
function beginP3(noLore){
  if(RUN.on&&Q&&Q.mode==='lake'){RUN.cur=LB.healFor(DIFF.heal,RUN.max,Q.php);RUN.st[2]={p:Q.dodges,h:Q.taken,f:Q.pfs||0}}
  Q=null;R=rNew();BEL3.build();el.ov.classList.remove('clear');setPhaseUI(3);lastP=-1;lastB=-1;
  el.ov.hidden=true;if(noLore||!LB.scene.joue('p3in',finEntree3,RUN.on))combat3();
  say(_('Phase III. The Bell Tower. The button raises your guard to block.','Phase III. Le Clocher. Le bouton lève ta garde pour bloquer.'));
  hud();
}
function rPress(){
  if(R.mode!=='play')return;
  ensureAudio();
  if(LB.hero.press(R.pl,'block'))sBlockUp()
}
function rPickFrom(pool){
  let k=pool[Math.floor(Math.random()*pool.length)];
  if(k===R.last&&R.n>=2){const o=pool.filter(x=>x!==k);k=o[Math.floor(Math.random()*o.length)]}
  R.n=(k===R.last)?R.n+1:1;R.last=k;
  return k;
}
/* Difficile, seconde vie : mêmes séries que le Normal. Seuls ajouts : le double lancer du pont (une fois sur deux ; quatre lancers pour la rage « danse »)
   et la bombe de braise qui conclut un sort à distance (BOMBE, rLaunch). */
const RATKH_T={whip:[.92,1.52],whip4:[.92,1.52,2.32,2.92]};   /* instants des coups de la seconde vie en Difficile */
const RATKH={
  whip:{cn:'plant',gen(opts){
    const four=opts&&opts.n===4;
    if(!four&&Math.random()<.5)return RATK.whip;
    const hits=(four?RATKH_T.whip4:RATKH_T.whip).map(t=>({k:'whip',at:t}));
    dblTell(); /* alerte sonore comme en P1 (+ « !! » à l'écran) */
    return{hits,dbl:true,tn:hits.length,name:four?_('Four Throws','Quatre lancers'):_('Double Throw','Double lancer')};
  }}
};
/* temps de pose recalé : le coup actif tombe à « canon », la préparation est comprimée si le coup arrive plus tôt */
function aq(a,kind,canon){
  const off=a.off||0,pt=a.pt,hs=a.hits.filter(h=>h.k===kind);
  let prev=(kind==='breath'&&a.cf!=null)?a.cf:0,hit=null;
  for(let i=0;i<hs.length;i++){
    const base=hs[i].at-off;
    if(pt<base+.25||i===hs.length-1){hit=base;break}
    prev=base;
  }
  if(hit==null)return pt;
  const lead=Math.max(.3,hit-prev);
  return pt>=hit?canon+(pt-hit):canon-(hit-pt)*canon/lead;
}
function rPick(){
  if(R.last===''){R.last='greatsword';R.n=1;return 'greatsword'}
  return rPickFrom(R.healed?allPool():BASE);
}
/* rage du palier lv (5, puis 55 en Difficile) ou ultime (1) : toujours la même suite ; ratée, elle recommence à l'identique */
function rUlt(lv){
  if(lv===1){
    if(R.healed)return rTour();
    R.boss.s='cri';R.boss.t=0;RIP.lance(R,'cri3a');say(_('Final assault.','Dernier assaut.'));return;
  }
  if(R.healed)LB.prep.ajoute(()=>LB.matiere.dresseCuit());   /* comme aux phases I et II (MARQUES.rage) : l'ultime vient après */
  const o=RAGE3[R.healed?1:0][lv===55?1:0][ULTN()];
  R.rage=Math.max(R.rage,lv===55?2:1);   /* ensuite, chaque sort garde son coup de queue ; deux après la rage 2 du Difficile */
  rSuite(o.L,{ult:o.ult||'rale',lv,q:o.q});
}
/* une suite fixe : ses sorts l'un après l'autre ; q : les coups de queue du dernier */
const rSuite=(L,o)=>rLaunch(L[0].k,{...o,fixe:true,n:L[0].n,qs:L[0].q||0,chain:L.slice(1)});
/* l'ultime de la seconde partie : 49-ultime-tour.js. La scène porte le cri, les coups et leur image */
function rTour(){
  const m=departU(TOUR.coups());m.prend(m);R.tour=m;
  R.atk={kind:'tour',t:0,pt:0,off:0,hits:m.hits.map(([k,at])=>({k,at,ok:null,done:false})),end:m.fin,miss:0,chain:null,ult:'dernier',lv:1,tn:0,cf:null,m};
  R.boss.s='atk';R.boss.t=0;say(_('Final blaze','Embrasement final')+'.');
}
function rNext(){
  PF.n=PF.p=0;LB.parfait.fin();
  if(R.bhp<=LB.BOSS_RULES.finalHp&&!R.u1)return rUlt(1);
  if(R.bhp<=DIFF.bd.rages3[0]&&!R.u5)return rUlt(5);
  if(DIFF.bd.rages3[1]&&R.u5&&!R.u55&&R.bhp<=DIFF.bd.rages3[1])return rUlt(55);
  rLaunch(rPick());
}
function rLaunch(kind,opts){
  let d=(DIFF.hard&&R.healed&&RATKH[kind])||RATK[kind];if(d.gen)d=Object.assign({},d,d.gen(opts));
  const b=R.boss,u=opts&&opts.ult?ULT[opts.ult]:null,off=u?u.off:0,hits=[];
  if(u)u.pre.forEach(h=>hits.push({k:h.k,at:h.at,pre:!!h.pre,ok:null,done:false}));
  /* Facile : séries raccourcies (DIFFS.easy.cut3 : grêle à 3 blocs, charge sans geyser, 2 ondes) */
  const fixe=!!(opts&&opts.fixe),court=!fixe&&DIFF.court&&DIFF.court[kind],cut=court||DIFF.cut3&&DIFF.cut3[kind];
  const nb=opts&&!d.gen&&opts.n||cut,src=nb?d.hits.slice(0,nb):d.hits;
  src.forEach(h=>hits.push({k:h.k,at:h.at+off,ok:null,done:false}));
  /* Difficile, seconde vie : une bombe de braise peut conclure un sort à distance (BOMBE), elle compte dans la série ; jamais dans une rage, jamais deux sorts de suite */
  const bo=DIFF.hard&&R.healed&&!fixe&&BOMBE.apres[kind]!=null&&!R.bombe&&Math.random()<BOMBE.p;if(!fixe)R.bombe=bo;
  if(bo)hits.push({k:'bomb',at:hits[hits.length-1].at+BOMBE.apres[kind]-bombeT().t0,ok:null,done:false});
  const more=!!(opts&&opts.chain&&opts.chain.length);
  /* coups de queue : un sort ordinaire garde ceux de ses rages ; une suite fixe dit les siens */
  const nq=fixe?(more?0:opts.q||0)+(opts.qs||0):DIFF.easy?0:R.rage;   /* Facile : 2 coups au plus par sort */
  if(nq>0){let t=hits[hits.length-1].at;for(let i=0;i<nq;i++){t+=R_T.queue;hits.push({k:'blast',at:t,flap:true,ok:null,done:false})}}
  R.atk={kind,t:0,pt:-off,off,hits,end:hits[hits.length-1].at+R_T.fin,miss:(opts&&opts.carry?opts.carry.miss:0),chain:more?opts.chain:null,q:fixe?opts.q||0:0,ult:u?opts.ult:(opts&&opts.carry?opts.carry.ult:null),lv:u?opts.lv:(opts&&opts.carry?opts.carry.lv:0),tn:d.tn||0,cf:d.cf!=null?d.cf:null,hq:!!d.hq,dbl:!!d.dbl,hard3:!!d.hard3};
  b.s='atk';b.t=0;
  if(kind==='vol'){RIP.lance(R,'vol');R.atk.end=VOL_T.fin;return}
  say((u?u.name+'. ':'')+d.name+'.');
}
function rMelt(x){
  R.melts.push({x,t:0});

}
function rResolve(h){
  const p=R.pl,a=R.atk;
  const ok=h.k==='breath'?stopsSouffle(R):stopsPf(p);
  h.ok=ok;sSpell(h.k);
  const gx=GUARD[0];
  const px=h.k==='ice'?PX+110:h.k==='geyser'?PX+20:gx;
  if(h.k==='gs'||h.k==='stab'){anvil();forgeSparks(R,ok?gx:PX+20,ok?GUARD[1]:DECK-70,ok?16:10)}
  if(ok){
    R.blocks++;R.hitstop=(h.k==='gs'||h.k==='stab')?.04:.08;R.flash=.3;R.shake=Math.max(R.shake,reduce?0:5);
    qRing(gx,GUARD[1]);qBurst(gx,GUARD[1],26,['#bfeaff','#6fd3ff','#ffffff','#ffc15a']);
    
    sBlock();
    if(stoppedPf(p,undefined,R))pfFx(gx,GUARD[1],DECK);
    rMelt(px);
    for(let i=0;i<8;i++)R.steam.push({x:px+rand(-24,24),y:DECK-4,vx:rand(-20,20),vy:-rand(40,110),life:rand(.6,1.1),max:1.1,s:rand(8,20)});
  }else{
    a.miss++;
    R.php=Math.max(0,R.php-1);R.taken++;LB.feats.hit(h.k);R.shake=reduce?0:15;R.hurt=.35;R.hitstop=.07;sHurt();
    qBurst(PX+20,DECK-70,26,['#ff8a4a','#ffc15a','#ff5252']);
    rMelt(px);
    /* enchaînement : l'étourdissement s'arrête assez tôt pour pouvoir bloquer le coup suivant */
    const nx=a.hits.find(x=>!x.done&&x!==h),gap=nx?nx.at-a.t:99;
    LB.hero.hurt(p,gap,{dur:h.k==='whip'?R_T.lasso:undefined});p.lasso=h.k==='whip';
    if(R.php<=0){p.s='down';R.mode='lost';tombe();R.endIn=LB.CHUTE_T.ecran;say(_('Struck down at the top of the tower. Defeat.','Terrassé au sommet du Clocher. Défaite.'))}
    else say(_('Hit.','Touché.'));
  }
}
function rAtkEnd(){
  const a=R.atk,b=R.boss;R.atk=null;
  if(a.m&&a.miss){a.m.rend(a.m);R.tour=null}
  if(a.chain&&a.chain.length&&R.mode==='play'){rSuite(a.chain,{q:a.q,carry:{miss:a.miss,ult:a.ult,lv:a.lv}});return}
  if(a.miss===0){
    if(a.ult)LB.feats.award({dernier:'1-flames',danse:'1-chain'}[a.ult]);   /* rage traversée sans coup (le dernier sort d'un enchaînement compris) */
    const k=a.lv?contreRage(a.lv):RATK[a.kind].cn;R.cn={sort:a.lv?null:a.kind,k,t:0,hit:false,lv:a.lv||0};if(RIP_T[k])RIP.lance(R,k);b.s='cn';b.t=0;R.pl.s='counter';R.pl.t=0;LB.feats.unlock('k-riposte');
    snd('riposte');if(a.lv)say(_('Combo blocked. The Watcher rings the great bell!','Combo bloqué. Le Veilleur fait sonner la grande cloche !'));else if(PF.n>0&&PF.p===PF.n)say(_('Perfect block. Counterattack!','Blocage parfait. Riposte !'));   /* annoncé seulement si la série est vraiment parfaite */
  }else{repart(R,'rate',a.t-a.hits[a.hits.length-1].at,a.lv?null:a.kind);b.s='fail';b.t=0}
}
function startFinale(){
  if(!R.apercu)LB.feats.won(1,3,{hp:R.php,final:true});   /* le Colosse est tombé : phase, chapitre et Épreuve (accès par URL : rien d'écrit) */
  LB.fx.efface(null,{d:.6});RACCORD.prend();R.mode='finale';R.fin={t:FIN.debut};LB.scene.joue('p3out',()=>finFinale(false),RUN.on||R.apercu);R.cn=null;R.atk=null;R.boss.s='final';R.pl.s='ready';R.pl.t=0;   /* la cloche et sa dernière vibration viennent d'avoir lieu (contre), la scène les continue */
}
/* Accès par URL (?fin=1) : lance directement la cinématique de fin, sans menu, bouton ni texte ; rien n'est écrit (ni fin vue, ni outro, ni record). Seconde vie par défaut hors Facile, comme la maquette. */
function apercuFin(){
  el.go2.hidden=true;hideMenu();el.ov.classList.remove('clear');
  Q=null;R=rNew();R.apercu=true;R.healed=true;R.u1=true;R.bhp=0;R.deg=2;R.bl.pl=[2,3,4,5,6];BEL3.build();setPhaseUI(3);lastP=-1;lastB=-1;el.ov.hidden=true;
  startFinale();hud()}
/* la grande corne cède au premier contre de rage de la seconde vie */
function corneCede(){if(R.healed&&R.hornAt==null){R.hornAt=R.time;snd('corne-c1',1);const hp=cn3Point('corne',[R.bx+105,DECK-340]);qBurst(hp[0],hp[1],16,['#ffc15a','#ff7a2b','#ffffff'])}}
/* la rage du palier lv est payée */
function ragePayee(c){R.bhp=Math.max(1,R.bhp-pfDmg(1,R.bhp,LB.rageHp(DIFF.bd,3)));if(c&&c.lv===5)R.u5=true;if(c&&c.lv===55)R.u55=true}
function rDamage(k,c){
  if(RIP_T[k]){   /* contres de rage et d'ultime : le coup, sa secousse et ses éclats sont dans la scène */
    R.recoil=1;corneCede();
    if(k==='cloche'){R.u1=true;R.bhp=0;R.rip=null;startFinale();return}
    R.hitstop=.12;R.rep=Math.max(R.rep,R.time+RIP_T[k].pose-RIP_T[k].choc);ragePayee(c);
    say(_('Counterattack landed.','Riposte réussie.'));return;
  }
  if(k==='bolt'){   /* la foudre : la dernière rage de sa première vie, celle qui le ramène à la vie */
    const tg=cn3Point(R.healed&&R.hornAt==null?'corne':'tete',[R.bx-20,DECK-230]);   /* là où la foudre frappe : la tête, ou la grande corne à la première foudre de la seconde vie (rendu : 48-p3-render.js) */
    R.recoil=1;R.shake=reduce?0:16;R.hitstop=.12;R.flash=.5;sHit();sOrbHit();
    qBurst(tg[0],tg[1],40,['#ffffff','#fff0b0','#ffd966','#ffc15a']);
    qFlameBurst(tg[0],tg[1],1.5,true);R.shake=reduce?0:20;
    snd('impact-lourd-c1',.9,{rate:.8});
    corneCede();
    if(R.bhp<=LB.BOSS_RULES.finalHp){
      if(!R.healed){ /* seconde vie dans tous les modes (Facile : raccourcie, DIFFS.easy.cut3) */
        R.healed=true;R.wdAt=R.time;R.u5=false;
        qBurst(R.bx-110,DECK-300,24,['#ffc15a','#ff7a2b','#ffffff']);qBurst(R.bx+110,DECK-300,24,['#ffc15a','#ff7a2b','#ffffff']);snd('souffle-c1',.9);R.u55=false;R.u1=false;R.cn=null;R.pl.s='ready';R.pl.t=0;
        R.boss.s='heal';R.boss.t=0;R.atk=null;RACCORD.prend(.12);say(_("With a dying cry, the Colossus gets all his health back.","Ultime cri d'agonie : le Colosse récupère toute sa vie."));
      }else{R.u1=true;R.bhp=0;startFinale()}
      return;
    }
    ragePayee(c);
    say(_('The bell calls lightning down on the Colossus.','La cloche appelle la foudre sur le Colosse.'));
    return;
  }
  R.bhp=Math.max(0,R.bhp-pfDmg(1,R.bhp,LB.rageHp(DIFF.bd,3)));R.recoil=1;R.shake=reduce?0:13;R.hitstop=.11;R.flash=.4;sHit();
  if(k==='bell')R.dizzy=R.time+1.3;
  /* Pas de mot : l'effet se voit et s'entend, propre à chaque contre. Le rayon et les comètes frappent le torse, là où le rendu les dessine ;
     l'onde de la cloche étourdit, elle ne fait ni éclats ni anneau d'impact (rendu : 48-p3-render.js). */
  const tg=(k==='plant'&&typeof col3CibleCn==='function'&&col3CibleCn())||cn3Point('coeur',[R.bx-30,DECK-170]);   /* contre du marteau : au torse */
  if(k!=='bell'){qBurst(tg[0],tg[1],32,['#ffffff','#fff0b0','#ffc15a']);qRing(tg[0],tg[1]);R.flash=.6;qRing(tg[0],tg[1])}else R.flash=Math.max(R.flash,.2);
  if(k==='bell'){ringBell(.55);snd('grondement-c1',.5,{layer:true})}
  else stoneHit();   /* contre du marteau (modèle) et de la chauve-souris : même recette de pierre */
  if(k!=='bell')qFlameBurst(tg[0],tg[1],1.2);
  if(R.bhp<=0){
    R.boss.s='dead';R.boss.t=0;R.mode='won';R.endIn=3.2;R.cn=null;
    say(_('The Colossus collapses. Victory.','Le Colosse s\'effondre. Victoire.'));
  }else say(_('Counterattack landed.','Riposte réussie.'));
}
/* point du corps du Colosse tel que le rendu l'a dessiné à la dernière image (COL3.k : coeur, tete, corne…), sinon la valeur par défaut */
function cn3Point(n,def){const k=typeof COL3!=='undefined'&&COL3.k;return k&&k[n]?k[n].slice():def}
function rCnStep(dt){
  const c=R.cn,b=R.boss,p=R.pl;c.t=RIP_T[c.k]&&R.rip?R.rip.u:c.t+dt;
  const sp=R_CN[c.k];
  if(c.k==='bell'){
    if(!c.d2&&c.t>=sp.ring){c.d2=true;ringBell(.55);R.flash=.2}
  }
  if(c.k==='plant'&&!c.pl&&c.t>=.3){c.pl=true;snd('impact-lourd-c1',.7,{rate:.9});R.flash=.2}
  if(c.k==='bolt'&&!c.rz&&c.t>=.25){c.rz=true;snd('orbe',1,{rate:.85});R.flash=.2;const L=lant3();qRing(L[0],L[1])}
  if(c.k==='bolt'&&!c.rb&&c.t>=sp.ring){c.rb=true;ringBell(.32)}
  if(c.k==='bolt'&&!c.rm&&c.t>=.6){c.rm=true;snd('grondement-c1',.9)}
  if(!c.hit&&c.t>=sp.hit){c.hit=true;repart(R,'ok',0,c.sort);rDamage(c.k,c);if(R.mode!=='play'||R.cn!==c)return}
  if(c.t>=sp.end){R.cn=null;p.s='ready';p.t=0;b.s='hurt';b.t=0}
}
function rBoss(dt){
  const b=R.boss;b.t+=dt;
  switch(b.s){
    case 'idle':if(b.t>=b.wait)rNext();break;
    case 'atk':{
      const a=R.atk,t0=a.t;a.t=a.kind==='vol'&&R.rip?R.rip.u:a.t+dt;a.pt=a.t-a.off;if(a.m)finPas(a.m.sons,t0,a.t);else sortSon(a);
      for(const h of a.hits){feuTell(a,h);elanSon(a,h);if(!h.done&&a.t>=h.at){h.done=true;rResolve(h);if(R.mode!=='play')return}}
      if(a.t>=(a.m&&a.miss?a.m.rate:a.end))rAtkEnd();
      break;}
    case 'cri':if(!R.rip)rSuite(ULT3A[ULTN()],{carry:{miss:0,ult:null,lv:1}});break;   /* le cri de l'ultime, puis ses sorts (49-ultime-vol.js) */
    case 'cn':rCnStep(dt);break;
    case 'heal':{
      const t=VT.hit+b.t;finPas(VIE_SON,t-dt,t);   /* la scène : 49-p3-vie.js */
      R.bhp=Math.max(R.bhp,1+Math.round((DIFF.bd.hp3-1)*clamp01((t-VT.barre[0])/(VT.barre[1]-VT.barre[0]))));   /* la barre se remplit avec le feu qui remonte */
      if(t>=VT.fin){VIE3.rend();SCN.libere();b.s='idle';b.t=0;b.wait=R_T.vie2;say(_('The Colossus is back, fiercer than ever.','Le Colosse est de retour, plus féroce encore.'))}
      break;}
    case 'fail':if(b.t>=R_T.fail){b.s='idle';b.t=0;b.wait=reprise(R)}break;
    case 'hurt':if(b.t>=R_T.stun){b.s='idle';b.t=0;b.wait=reprise(R)}break;
  }
}
function fmtT(t){const m=Math.floor(t/60),r=t-m*60;return m+':'+(r<10?'0':'')+r.toFixed(1)}
function runTable(){
  const tot=RUN.t,key=LB.key('best-'+RUN.name);let best=parseFloat(LB.store.get(key,'0'))||0,rec=false;
  if(!best||tot<best){rec=true;best=tot;LB.store.set(key,String(tot))}
  const a=RUN.st[1]||{p:0,h:0,f:0},b=RUN.st[2]||{p:0,h:0,f:0};
  const C=[[_('Total time','Temps total'),fmtT(tot)],[_('Hits taken','Coups subis'),a.h+b.h+R.taken],[_('Attempts','Essais'),RUN.n],
    [_('Phase I','Phase I'),fmtT(RUN.pt[0])],[_('Phase II','Phase II'),fmtT(RUN.pt[1])],[_('Phase III','Phase III'),fmtT(RUN.pt[2])],
    [_('Blocks','Blocages'),a.p+R.blocks],[_('Dodges','Esquives'),b.p],[_('Perfects','Parfaits'),(a.f||0)+(b.f||0)+(R.pfs||0)],[rec?_('New record!','Nouveau record !'):_('Best time','Meilleur temps'),fmtT(best),rec]];
  return C;   /* lignes [libellé, valeur, record] : LB.card */
}
function rEnd(){
  const sp=R.mode==='space',win=R.mode==='won'||sp;
  if(sp&&!R.apercu){LB.store.set(LB.key('end'),'1');LB.menu.update()}   /* accès par URL : aucune progression écrite */
  const o={onGo:start,onMenu:sp?null:toMenu,clear:sp,eye:sp?_('End of Chapter I · Next: Silent Bells','Fin du chapitre I · À suivre : Silent Bells'):win?_('Victory · Phase III','Victoire · Phase III'):_('Defeat · Phase III','Défaite · Phase III'),
  title:sp?_(`The fire has gone out.`,`Le feu s'est éteint.`):win?_(`The Colossus collapses.`,`Le Colosse s'effondre.`):_('Struck down at the top of the tower.','Terrassé au sommet du Clocher.'),
  stats:_('Blocks ','Blocages ')+R.blocks+_(' · Perfects ',' · Parfaits ')+(R.pfs||0)+_(' · Hits taken ',' · Coups subis ')+R.taken+trStr(3),
  desc:sp?_(`The Colossus has turned to black stone, facing the bell. In his open hand lies a link of chain, carved with a name that has been erased. In the light of the beacon, the Watcher looks at him for a long time.`,`Le Colosse est figé dans la pierre noire, face à la cloche. Dans sa main ouverte, un anneau de chaîne gravé d'un nom effacé. Sous la lumière du fanal, le Veilleur le contemple longtemps.`):win?_(`The Colossus collapses in the snow. On the Bell Tower, the Watcher's lantern still keeps watch.`,`Le Colosse s'effondre dans la neige. Sur le Clocher, la lanterne du Veilleur veille encore.`):_(`Snow covers the Watcher. At the top of the Bell Tower, the Colossus rules alone, and his fire will never go out again.`,`La neige recouvre le Veilleur. Sur le Clocher, le Colosse règne seul, et son feu ne s'éteindra plus.`),
  go:sp?_('Back to menu','Retour au menu'):win?_('Play again','Rejouer'):_('Retry phase','Réessayer la phase')};
  if(R.apres!=null){o.desc='';o.bas=true}   /* l'outro vient de tout raconter : carte allégée, posée sur sa dernière image */
  if(sp&&RUN.on){o.eye=_('Trial by Fire · Complete','Épreuve du feu · Terminée');o.stats='';o.table=runTable()}
  if(sp)LB.hubEnd(o,1,RUN.on,R.outroAgain,toMenu);   /* ouvert depuis le hub, hors Épreuve : « Chapitres » ramène au hub */
  LB.card.show(win?o:deathCard(o));
}
function chargeX(t){
  if(t<.35)return BX-5*Math.sin(t*50);
  if(t<1.0){const u=(t-.35)/.65;return BX+(PX+215-BX)*u*u}
  const e=es(clamp01((t-1.0)/.5));
  return PX+215+(BX-110-PX-215)*e;
}
function rStep(dt){
  R.time+=dt;R.t+=dt;RIP.pas(R,dt);
  for(let i=R.sparks.length-1;i>=0;i--){const s=R.sparks[i];s.life-=dt;if(s.life<=0){R.sparks.splice(i,1);continue}s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt}
  for(let i=R.steam.length-1;i>=0;i--){const s=R.steam[i];s.life-=dt;if(s.life<=0){R.steam.splice(i,1);continue}s.x+=s.vx*dt;s.y+=s.vy*dt;s.s+=14*dt}
  for(let i=R.rings.length-1;i>=0;i--){R.rings[i].life-=dt;if(R.rings[i].life<=0)R.rings.splice(i,1)}
  for(let i=R.floats.length-1;i>=0;i--){R.floats[i].life-=dt;if(R.floats[i].life<=0)R.floats.splice(i,1)}
  for(let i=R.fbs.length-1;i>=0;i--){R.fbs[i].t+=dt;if(R.fbs[i].t>.7)R.fbs.splice(i,1)}
  for(const m of R.melts)m.t+=dt;
  for(let i=R.exps.length-1;i>=0;i--){R.exps[i].t+=dt;if(R.exps[i].t>.9)R.exps.splice(i,1)}
  R.shake=Math.max(0,R.shake-dt*45);R.flash=Math.max(0,R.flash-dt*2.2);R.hurt=Math.max(0,R.hurt-dt*1.6);R.recoil=Math.max(0,R.recoil-dt*3.5);
  if(R.endIn>0){R.endIn-=dt;if(R.endIn<=0){R.cardShown=true;rEnd()}}
  if(R.atk&&R.atk.kind==='charge')R.bx=chargeX(Math.max(0,R.atk.pt));
  else R.bx+=(BX-R.bx)*Math.min(1,dt*3);
  if(R.hitstop>0){R.hitstop-=dt;hud();return}
  if(R.mode==='finale'){rFinale(dt);hud();return}
  if(R.mode==='space'){R.st=(R.st||0)+dt;
    /* outro (première vraie fin) : la carte se pose sur sa dernière image, qui vit encore (R.apres, en s) ; sans outro : le plan final, la carte à FIN.carte ; tout de suite si l'on arrive ici sans la cinématique (R.cardAt absent) */
    if(R.apres!=null)R.apres+=dt;
    if(!R.cardShown&&!R.outro&&R.st>=(R.cardAt||0)){R.cardShown=true;rEnd()}hud();return}
  const p=R.pl;LB.hero.part=R.atk&&R.atk.kind==='breath'?T.flpart:1;LB.hero.step(p,dt,{gesture:'block'});
  if(R.mode==='intro'){finPas(E3_SON,R.t-dt,R.t);if(R.t>=E3.fin)finEntree3();hud();return}   /* 49-entrees.js */
  if(R.mode==='play'||R.mode==='won')rBoss(dt);else ultPerdu(R,dt);
  hud();
}

/* fin du final : l'outro (première vraie fin) ou le plan final, puis la carte. entier : la scène a été vue jusqu'au bout, la suite s'enchaîne en fondu (passée ou Épreuve : tout de suite) */
const avecOutro=()=>!(RUN.on||R.apercu||LB.hubAgain(RUN.on,OUTRO));   /* l'outro ne se joue qu'à la première vraie fin hors Épreuve ; en Épreuve, ni outro ni drapeau ; accès par URL : jamais (l'outro écrirait son drapeau) */
function finFinale(entier){
  if(R.mode!=='finale')return;LB.scene.fin();if(!RUN.on)document.documentElement.classList.add('lb-scene');   /* barres et boutons restent cachés jusqu'à la carte (comprise) ; la scène suivante les rend */
  R.mode='space';R.st=0;R.lie=entier;R.cardAt=entier?FIN.carte:0;say(_('Far out at sea, the Drowned Lighthouse stays silent. End of Chapter I.','Au large, le Phare Noyé reste muet. Fin du chapitre I.'));
  R.outroAgain=R.apercu||LB.hubAgain(RUN.on,OUTRO);
  if(!avecOutro()){FINCINE.bake();return}   /* la carte vient à R.cardAt */
  const r=R;R.outro=true;OUTRO.play(()=>{r.outro=false;r.apres=FIN.sort[2]},{place:()=>LB.$('c').getBoundingClientRect(),entre:entier?FIN.fondu:0,sort:FIN.sort});
}
/* Sons du final, aux instants de FIN ; le dessin est une fonction de R.fin.t (49-p3-fin.js, 49-p3-end.js) */
function rFinale(dt){
  const f=R.fin,av=f.t;f.t+=dt;const t=f.t,at=(T,k,fn)=>{if(t>=T&&!f[k]){f[k]=1;fn()}};
  finPas(FIN_SON,av,t);   /* la mort du Colosse : 49-p3-fin.js */
  if(!RUN.on){const o=avecOutro();at(FIN.pret[0],'bk',()=>o?OUTRO.taille():FINCINE.bake());if(o)at(FIN.pret[1],'pl',()=>OUTRO.prepare(FIN.doux));if(o)at(FIN.pont,'po',()=>ACCORD.start())}   /* la statue est calculée une seule fois, avant que la caméra s'approche */
  if(RUN.on?t>=FIN.debut+LB.scene.chute():t>=FIN.fin)finFinale(!RUN.on);
}

