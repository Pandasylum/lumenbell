/* Sauvegarde et langue : communes à la série (shared/, clés lb-…). Anciennes clés du Chapitre I (eb-…) lues si la nouvelle manque :
   eb-lang (langue, avec pn-lang : LB.OLD_KEYS), eb-intro, eb-end, eb-best-<mode>. */
LB.setup({id:'ch1',old:{'lb-ch1-intro':['eb-intro'],'lb-ch1-end':['eb-end']},oldPrefix:[['lb-ch1-best-','eb-best-']],audio:{sfx:1.62,teinte:{grave:[220,2],aigu:[3500,-2],lp:7500}}});   /* sfx : bruitages relevés de 1,5 dB face à la musique (21 déc. ; et de l'écart avec les musiques du 22 déc. : relief(ch), tools/son/fonte/releve.py) ; teinte des bruitages (shared/js/12-audio.js) : forge, chaude */
const _=LB._;
const W=960,H=540,DECK=410,PX=250,BX=730;
/* Difficulté. m : multiplicateur des fenêtres de blocage et d'esquive ; bd : PV du Colosse et PV où partent ses rages, de LB.BOSS_DIFF (shared/js/18-boss-diff.js : hp, hp3, rages, rages3) ;
   jets : jets de feu de la Fureur ; fury : PV du Colosse → type de fureur en phase I ; les repères de la jauge du Colosse sont calculés
   depuis les rages (LB.rageHp, LB.hud.marks) ; l'aide visuelle est disponible partout sauf en Épreuve (LB.help) ;
   easy : aides et allègements, repères en cercle, seconde vie de la phase III raccourcie (PV communs de la phase III ; cut3 : coups gardés par sort au Clocher ; une seule rage, sans coup de queue en plus) ;
   hard : rythme, pauses et séries du Normal (docs/decisions/2026-12-19-difficile-c1.md) ; un ajout par boss : double lancer de chaîne (pont), boule de feu qui conclut un sort à distance (Fonderie : FEU), bombe de braise qui conclut un sort à distance (seconde vie du Clocher : BOMBE), rages propres à la seconde vie du Clocher ;
   fury2 : séquence de la 2e rage du pont (j = jet, b = souffle) ; q2 : phase II Difficile (cri avec éboulement à chaque rage, second coup de queue à la 2e rage). */
const DIFFS={
  easy:{jets:2,easy:true,fury:{4:5,1:1},cut3:{avalanche:3,charge:2,waves:2},court:{wings:2,greatsword:2,avalanche:2}},   /* court : coups par série ordinaire, ni au dernier assaut ni enchaînée */
  normal:{jets:4,easy:false,fury:{5:5,1:1}},
  hard:{jets:4,easy:false,hard:true,q2:true,fury:{10:5,5:6,1:1},fury2:'jjbjj'}
};
/* Boule de feu du Difficile (Fonderie) : elle conclut un sort à distance et fait partie de sa série. gap : s après le dernier coup du sort ; tell : annonce à la gueule (s) ; fly : vol (s) ;
   p : chance par sort, jamais deux sorts de suite ; p2 : sorts qu'elle peut suivre. */
const FEU={gap:1.05,tell:.75,fly:.3,p:.5,p2:['rocks','wings']};
/* Bombe de braise du Difficile (seconde vie du Clocher, planche docs/planches/c1-bombes.html) : elle conclut un sort à distance et fait partie de sa série.
   apres : départ du geste après le dernier coup du sort, par sort qu'elle peut suivre ; prend, tire, arme, lance : main au poitrail, cœur arraché, bras armé, lâcher ;
   vol, rebond, pose : en l'air, rebond, posée jusqu'à l'explosion (le temps de se préparer) ; p : chance par sort, jamais deux sorts de suite ; L1, L : premier contact et point où elle se pose (px). */
const BOMBE={apres:{rocks:.1,avalanche:.25,waves:.15,breath:.55},prend:.2,tire:.16,arme:.24,lance:.1,vol:.5,rebond:.16,pose:.6,p:.5,L1:[PX+150,DECK-16],L:[PX+96,DECK-18]};
/* instants du geste, en s avant l'explosion : t0 début, t1 main au poitrail, t2 cœur arraché, t3 bras armé, t4 lâcher, t5 premier contact, t6 posée */
function bombeT(){const B=BOMBE,t6=-B.pose,t5=t6-B.rebond,t4=t5-B.vol,t3=t4-B.lance,t2=t3-B.arme,t1=t2-B.tire;return{t0:t1-B.prend,t1,t2,t3,t4,t5,t6}}
/* son de l'annonce : au début de l'étoile à la gueule (boule de feu), au lâcher (bombe) */
function feuTell(a,h){if(h.tl)return;if(h.k==='fire'&&a.t>=h.at-FEU.tell-FEU.fly||h.k==='bomb'&&a.t>=h.at+bombeT().t4){h.tl=true;sLaunch(h.k)}}
for(const k of ['easy','normal','hard'])DIFFS[k].bd=LB.bossDiff(k,'ch1','colossus');
DIFFS.tn=Object.assign({},DIFFS.normal,{trial:true});DIFFS.th=Object.assign({},DIFFS.hard,{trial:true});
/* PV du Veilleur (hp), multiplicateurs m et rm : LB.HERO_DIFF (shared/js/16-hero.js), fusionnés ici ; l'Épreuve (tn, th) prend 4 PV au départ et tous ses PV entre les phases (heal:true) */
for(const k of Object.keys(DIFFS))DIFFS[k]=LB.diff.apply({tn:'normal',th:'hard'}[k]||k,DIFFS[k]);
/* Épreuve du feu ouverte pendant les tests (décision du 28 octobre) ; false rétablit le verrou par la vraie fin (96-loop.js) */
const TRIAL_OPEN=true;
const endSeen=LB.endSeen; /* vraie fin vue : shared/js/04-store.js */
/* Table du chapitre pour le cadre commun (menu, écran de démarrage, cartes, HUD : shared/js/28-ui.js, docs/PRINCIPES.md) */
const CHAPTER={n:1,id:'ch1',
  title:'Ember Bridge',
  color:'#ff7a2b',color2:'#ffc15a',rgb:'255,122,43',
  menu:{bg:'#08060d',glowA:.38,titleA:.45,particles:'embers'},
  trial:{name:()=>_('Trial by Fire','Épreuve du feu')},
  lieux:n=>(n===1?CARD1:LORE[n]).eye.split(' · ')[1],   /* nom de la phase au menu des phases : celui de sa carte */
  player:()=>_('The Watcher','Le Veilleur'),boss:()=>_('Ember Colossus','Colosse de braise'),
  help:{offer:()=>_(` Visual cues can help you find the right moment to block.`,` Des repères visuels peuvent t'aider à choisir le bon moment pour bloquer.`)},
  trialOpen:()=>trialOpen(),endSeen:()=>endSeen(),best:n=>parseFloat(LB.store.get(LB.key('best-'+n),'0'))||0,fmt:t=>fmtT(t)
};
/* Épreuve du feu : les 3 phases d'affilée, 4 PV au départ, tous les PV rendus entre les phases, une mort = retour à la phase I. */
const RUN={on:false,max:4,cur:4,n:1,t:0,pt:[0,0,0],st:{},name:'tn'};
function startHP(){return RUN.on?RUN.cur:DIFF.hp}
let DIFF=LB.diff.use(DIFFS.normal);
/* hauts faits (shared/js/31-feats.js) : difficulté et Épreuve de l'essai, passées à LB.feats.phase au départ de chaque phase */
const featRun=()=>({dk:DIFF.easy?'easy':DIFF.hard?'hard':'normal',trial:RUN.on});
const RKX=[PX+330,PX+190,PX+440];
const T={windup:.75,strike:0.5,rebound:0.42,stagger:.75,sw1w:.9,sw1:.3,swgap:.2,sw2w:.4,sw2:.3,swrec:.8,cast:.5,orb:.45,fli:.55,flo:.25,flpart:.9,flrec:.8,dash:.28,back:.5,ringAt:.5,wait:[.8,1.4],calme:1};   /* calme : avant la première attaque des phases II et III ; wait : pause entre deux attaques du pont en Facile et Normal (celle de la Fonderie et du Clocher), Difficile compris */
T.fyt=.45;T.fyg=.15; /* fureur : annonce d'un jet, pause entre deux jets */
/* phase I, le reste des temps (réunis ici le 24 déc. 2026, valeurs inchangées) : sk = le second lancer de la chaîne double, rewind = il réarme entre les deux, release = la chaîne revient après un coup reçu,
   fyr = cri de rage, fyj = vol d'un jet, rkt, rkj = annonce et vol du rocher, fyfail = pause après une rage ratée, fysol = il se redresse avant sa défaite, down = le Veilleur à terre après la chaîne,
   coup = l'estoc des comètes après l'élan (dash), stab = durée de l'estoc, anneau = fin du halo après ringAt, hOrbe, hEstoc, hHalo = le Colosse sonné après l'orbe, les comètes, le halo */
Object.assign(T,{sk:.32,rewind:.18,release:.6,fyr:1.0,fyj:.3,rkt:.5,rkj:.55,fyfail:.9,fysol:.55,down:.9,coup:.1,stab:.3,anneau:.55,hOrbe:1.1,hEstoc:1,hHalo:1.25});
const HD=g=>LB.hero.dur(g); /* durées du Veilleur (action, récupération, grâce) pour la difficulté en cours */
/* Série en cours (arrêts, parfaits) : un parfait = arrêt dans la fenêtre perf du geste ; un critique (série entière parfaite) fait 2 au contre (LB.hitDmg), jamais sous le PV d'une rage (LB.bossDmg). Remise à zéro au début de chaque tour du Colosse. */
const PF={n:0,p:0};
function stopsPf(p,o){const ok=LB.hero.stops(p,o);p.pfq=ok&&LB.hero.perfect(p);return ok}
function stoppedPf(p,h,S){const pf=!!p.pfq;PF.n++;if(pf){p.pfq=false;PF.p++;LB.feats.perfect();if(S)S.pfs=(S.pfs||0)+1}   /* S : l'état de la phase (G, Q, R), pour la ligne « Parfaits » de fin */
  if(!pf)LB.parfait.arret(0,0,0,false);LB.hero.stopped(p,h);return pf}   /* renvoie vrai si l'arrêt est parfait (retour visuel : pfFx) */
/* Retour visuel du parfait (planche c-parfait validée le 14 déc., même base qu'aux Chapitres II et III) : la garde d'or commune (LB.contre), puis la signature du chapitre,
   une braise qui reste au sol sous le point d'impact. Aplats nets, aucun halo ; rien sur le Veilleur ni la lanterne. */
const PFX=[],PF_T={dur:1.6,ember:{t0:.2,t1:1.4}};
function pfFx(px,py,gy){PFX.push({t:performance.now(),px,gy});LB.parfait.arret(px,py,gy,true,PF.n===PF.p)}
/* Parfait et critique lisibles (commun : LB.parfait, shared/js/29-parfait.js). PF_C : sons, secousse et voile du Chapitre I ; le point visé est le visage du Colosse. */
const PF_C={ting:['tintement-c1',1.5],cloche:['cloche-c1',1.2],flash:.6,shake:15};let pfStop=0;
LB.parfait.init({son:(n,v,r)=>{const s=PF_C[n];snd(s[0],v,{rate:s[1]*r,layer:true})},stop:d=>{pfStop=Math.max(pfStop,d)},
  choc:k=>{const s=R||Q||G;if(!s)return;s.flash=Math.max(s.flash||0,PF_C.flash*k);if(!reduce)s.shake=Math.max(s.shake||0,PF_C.shake*k)},
  cible:()=>R?[R.bx-10,DECK-235]:Q?[Q.bx,Q.by+20]:[colFace()[0],colFace()[1]],fixe:()=>reduce});
function drawPfx(){
  if(pfStop){const s=R||Q||G;if(s)s.hitstop=Math.max(s.hitstop||0,pfStop);pfStop=0}
  const now=performance.now();
  for(let i=PFX.length-1;i>=0;i--){const f=PFX[i],u=(now-f.t)/1000;if(u>PF_T.dur){PFX.splice(i,1);continue}
    if(u>PF_T.ember.t0&&u<PF_T.ember.t1){const a=1-(u-PF_T.ember.t0)/(PF_T.ember.t1-PF_T.ember.t0);ctx.fillStyle='rgba(255,122,43,'+a+')';ctx.fillRect(f.px-5,f.gy-3,10,3);ctx.fillStyle='rgba(255,217,138,'+a+')';ctx.fillRect(f.px-2,f.gy-3,4,2)}}
  LB.parfait.draw(ctx);
}
function pfDmg(base,hp,rages){const c=LB.perfSeries(PF.n,PF.p),n=LB.bossDmg(hp,rages,LB.hitDmg(base,c));PF.n=PF.p=0;LB.parfait.contre(c&&n>=2);return n}   /* critique montré seulement si 2 PV tombent vraiment */
const DMG_GRAB=1,DMG_BLOCK=1,DMG_SWORD=1,DMG_ORB=1,DMG_FLAME=1,DMG_STAB=1,LIFT_MAX=170;
const DISPLAY=LB.FONT.display;

const cv=document.getElementById('c');let ctx=cv.getContext('2d');
const dpr=LB.dpr;
cv.width=W*dpr;cv.height=H*dpr;
/* Qualité adaptative des lueurs (shadowBlur) : LB.quality (shared/js/14-quality.js), réduite d'emblée sur tactile puis coupée si la cadence reste basse. */
LB.quality.attach(ctx);
const perfWatch=raw=>LB.quality.watch(raw,paused);
const $=LB.$;
/* carte et pause communes (LB.card, LB.pause), créées avant `el` ; le menu et l'écran de démarrage le sont dans 60-menu.js */
LB.card.mount($('stage'),$('menu'));LB.pause.mount($('stage'),$('menu'));
const el={hpP:$('hpP'),hpB:$('hpB'),ov:$('ov'),eye:$('ovEye'),title:$('ovTitle'),stats:$('ovStats'),table:$('ovTable'),desc:$('ovDesc'),go:$('go'),go2:$('go2'),ward:$('ward'),live:$('live')};
/* Aide : LB.help (lb-help, décochée par défaut) ; Son et Musique : LB.audio.sound / LB.audio.music (lb-snd, lb-mus) */
let paused=true,pendingLore=false;
const LORE={
  2:{get eye(){return _('Phase II · The Foundry','Phase II · La Fonderie')},get title(){return _('Into the Foundry.','Dans la Fonderie.')},get desc(){return _(`The forge shaft plunges endlessly down. Chains too large for a man's hand hang from the walls, rusted by centuries.`,`Le puits des forges s'enfonce sans fin. Aux parois pendent des chaînes trop grandes pour une main d'homme, rouillées de siècles.`)}},
  3:{get eye(){return _('Phase III · The Bell Tower','Phase III · Le Clocher')},get title(){return _(`The Watchers' Bell Tower.`,`Le Clocher des Veilleurs.`)},get desc(){return _('Atop the Bell Tower, snow falls on the embers. Somewhere, an echo of the past awakens.',"Au sommet du Clocher, la neige tombe sur la braise. Quelque part, un écho du passé s'éveille.")}}
};
function showLore(n){
  const L=LORE[n];
  paused=true;pendingLore=true;LB.card.show({eye:L.eye,title:L.title,desc:L.desc,go:_('Start','Commencer'),onGo:start});
}
const reduce=LB.motion.reduced();   /* mouvement réduit : réglage du hub (lb-pref-motion), sinon le système */

const rand=(a,b)=>a+Math.random()*(b-a);
const clamp01=v=>v<0?0:v>1?1:v;
const eo=t=>1-(1-t)*(1-t),ei=t=>t*t,es=t=>t*t*(3-2*t);
const lerp2=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
/* halo de lumière commun (décors, Colosse, effets des trois phases) : dégradé radial en mode écran, (x, y) centre, r rayon, rgb « r,g,b », a intensité */
function colGlow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(.35,'rgba('+rgb+','+a*.4+')');g.addColorStop(1,'rgba('+rgb+',0)');c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}

const IDLE_HAND=[BX-135,288],UP_HAND=[BX-114,128],FWD_HAND=[BX-150,258],TIP_BACK=[BX+70,78];
const BAR=[PX+116,DECK-76],CHEST=[PX+14,DECK-72];
const VHIT=[352,244],ORB_T=[BX-30,DECK-190];
const MOUTH=[BX-14,DECK-236];
const JET_O=[[BX-30,DECK-215],[BX-100,DECK-250],[BX-110,DECK-110],[BX-60,DECK-150]];
const RK=[PX+70,DECK-165],RK_S=[PX+330,-70];

let G=null;

