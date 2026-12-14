// Etats du Veilleur (LB.hero), les deux chapitres : ready -> action -> recover -> ready, appui refuse (deny), coup recu, arret a l'impact.
// Usage : node tests/input.js [ch1|ch2|all]   (all par defaut). Sortie attendue : errs []
// Chapitre I (copie de test a crochets, pas fixe, voir ch1-bot.js ; CH1_TEST=<fichier> pour une autre copie) :
//  0. regles, phases I, II et III, Normal, sans attaque : un appui en ready lance l'action ; un appui pendant l'action ou la
//     recuperation ne relance rien (etat et temps inchanges) et met deny = 0,25 s ; action 0,333 s puis recuperation 0,7 s puis ready ;
//     coup recu : etourdissement raccourci pour pouvoir arreter l'attaque suivante (phases II et III) ;
//  1. phase I : un coup simple bloque renvoie a ready (le Colosse part en rebond), comme partout ailleurs ;
//  1b. Epreuve : PV rendus en entier entre les phases (4 PV) ;
//  2. spam a l'aveugle (un appui toutes les 0,25 / 0,5 / 0,75 / 1 s) : le Veilleur meurt, Normal, phases I a III ;
//  3. joueur parfait (appui au milieu de la fenetre d'arret, erreur nulle) : aucun coup recu en phases II et III, Normal et Difficile ;
//     phase I : le bot ne joue pas les fureurs a la perfection, on verifie seulement qu'il bloque.
// Chapitre II (copie de test a crochets, voir ch2-bot.js ; memes regles, memes mesures) :
//  0. regles, phases I, II et III en Normal, sans attaque : un appui en ready lance l'action et date l'animation ; un appui
//     pendant l'action ou la recuperation ne relance rien (etat, duree et date d'animation inchanges) et met deny = 0,25 s ;
//     action 0,333 s puis recuperation 0,7 s puis ready ; phase III : la garde dure tant que le bouton est tenu, puis
//     recuperation au relachement ; reflet esquive : pas de recuperation rallongee, le reflet revient comme une vraie attaque ; coup recu : etourdissement
//     raccourci pour pouvoir arreter l'attaque suivante ;
//  1. spam a l'aveugle (un appui toutes les 0,25 / 0,5 / 0,75 / 1 s, sans viser) : le Veilleur meurt, Normal et Difficile, phases I a III ;
//  2. un seul appui un peu trop tot (0,05 / 0,1 / 0,2 s avant l'ouverture de l'action, Normal, sinon jeu parfait) : au plus un coup ;
//  3. joueur parfait (appui 0,06 s avant chaque impact) : aucun coup recu, phase gagnee, Normal et Difficile ;
//  4. illusions (phase I, Normal et Difficile, une orbe illusoire seule) : un joueur qui l'ignore ne prend aucun coup ; un joueur qui
//     l'esquive puis esquive son retour non plus ; un joueur qui l'esquive et laisse passer son retour prend un coup.
//     Regle de serie (30 octobre) : esquiver une illusion n'est pas une faute de serie (pat.ok reste vrai) ; seule la reception du coup
//     de retour casse la serie (pat.ok faux) ;
//  5. premier faisceau du Phare (BEACON_LEARN) : attente du maintien, glissement sans degat, delai de securite (voir plus bas).
const launch=require('./launch');const bot1=require('./ch1-bot'),bot2=require('./ch2-bot');
const which=process.argv[2]||'all',errs=[],near=(a,b)=>Math.abs(a-b)<.02;
const PH=[[1,'I'],[2,'II'],[3,'III']],dist=H=>{const c={};H.forEach(h=>c[h]=(c[h]||0)+1);return JSON.stringify(c)};
(async()=>{
 if(which==='ch1'||which==='all'){
  const {open,run}=bot1;
  const b=await launch(),{pg,errs:perr}=await open(b);
  // 0. regles
  for(const ph of [1,2,3]){
   await pg.reload();await pg.waitForTimeout(150);
   const R=await pg.evaluate(ph=>{const T=window.__t;T.applyDiff('normal');T.goPhase(ph);if(ph===1||T.getPaused())T.start();
    const S=()=>T.getR()||T.getQ()||T.getG(),step=s=>{for(let i=0;i<Math.round(s*60);i++)T.adv(1/60)};
    for(let i=0;i<60*8&&S().mode!=='play';i++)T.adv(1/60);
    const o={mode:S().mode};{const b=S().boss;b.s='idle';b.t=0;b.wait=1e9}step(.2);   // le Colosse attend : aucune attaque pendant la mesure
    
    const st=()=>({s:S().pl.s,t:+S().pl.t.toFixed(3),deny:+S().pl.deny.toFixed(3)});
    T.press();o.press=st();
    step(.1);T.press();o.denyAct=st();
    step(.3);o.recover=st();T.press();o.denyRec=st();
    step(.75);o.ready=st();
    // coup recu : etourdissement raccourci par l'attaque suivante (phases II et III : table d'attaque, ecart 0,3 s)
    if(ph>1){const P=S();P.atk={kind:'x',t:0,hits:[{k:'fall',at:.3,ok:null,done:false},{k:'fall',at:9,ok:null,done:false}],end:9,miss:0,cn:null};
     T.LB.hero.hurt(P.pl,.3,{g:ph===2?'dodge':'block',min:ph===3?.22:.14});o.hurt={s:P.pl.s,rd:+P.pl.rd.toFixed(3)}}
    else{T.LB.hero.hurt(S().pl,99,{g:'block',dur:.3});o.hurt={s:S().pl.s,rd:+S().pl.rd.toFixed(3)}}
    return o},ph);
   console.log('regles phase',['','I','II','III'][ph],JSON.stringify(R));
   const tag='Ch1 phase '+['','I','II','III'][ph]+' : ';
   if(R.mode!=='play')errs.push(tag+'le combat ne demarre pas ('+R.mode+')');
   if(R.press.s!=='act'||R.press.t!==0)errs.push(tag+'appui en ready sans action '+JSON.stringify(R.press));
   if(R.denyAct.s!=='act'||!near(R.denyAct.deny,.25)||!near(R.denyAct.t,.1))errs.push(tag+'appui pendant l\'action : '+JSON.stringify(R.denyAct));
   if(R.recover.s!=='recover')errs.push(tag+'pas de recuperation apres l\'action : '+JSON.stringify(R.recover));
   if(R.denyRec.s!=='recover'||!near(R.denyRec.deny,.25)||R.denyRec.t!==R.recover.t)errs.push(tag+'appui pendant la recuperation : '+JSON.stringify(R.denyRec));
   if(R.ready.s!=='ready')errs.push(tag+'pas de retour a ready apres 0,333 + 0,7 s : '+JSON.stringify(R.ready));
   if(R.hurt.s!=='hurt'||(ph>1&&!near(R.hurt.rd,ph===3?.22:.14))||(ph===1&&!near(R.hurt.rd,.3)))errs.push(tag+'coup recu : '+JSON.stringify(R.hurt));
   // lisible par le dessin : le retour d'un appui refuse est la lanterne rouge (LB.DENY_COL), pas la barre
  }
  // 1. phase I : un coup bloque renvoie a ready
  {const rb=[];for(let seed=1;seed<=6;seed++){const r=await run(pg,{dk:'normal',phase:1,sigma:0,seed,maxT:120});rb.push(...r.rebound)}
   const bad=rb.filter(s=>s!=='ready').length;console.log('phase I, coup simple bloque -> etat du Veilleur au rebond :',JSON.stringify(rb.reduce((c,s)=>(c[s]=(c[s]||0)+1,c),{})));
   if(!rb.length)errs.push('Ch1 phase I : aucun coup simple bloque observe');
   if(bad)errs.push('Ch1 phase I : '+bad+'/'+rb.length+' coups bloques ne renvoient pas a ready')}
  // 1b. Epreuve : tous les PV rendus entre les phases (4 PV de depart, Normal et Difficile) ; Chapitre II : tests/trial.js ch2
  for(const dk of ['tn','th']){
   await pg.reload();await pg.waitForTimeout(150);
   const r=await pg.evaluate(dk=>{const T=window.__t,out={};T.applyDiff(dk);T.goPhase(1);T.start();
    for(let i=0;i<60*6&&T.getG().mode!=='play';i++)T.adv(1/60);
    out.max=T.RUN.max;const G=T.getG();G.php=2;G.p2=true;G.mode='won';G.endIn=.05;for(let i=0;i<30&&!T.getQ();i++)T.adv(1/60);out.p2=T.getQ()?T.getQ().php:null;
    const Q=T.getQ();Q.php=3;Q.mode='lake';Q.endIn=.05;for(let i=0;i<10;i++)T.adv(1/60);T.start();for(let i=0;i<5;i++)T.adv(1/60);out.p3=T.getR()?T.getR().php:null;
    const R=T.getR();R.php=4;return out},dk);
   console.log('Epreuve',dk,JSON.stringify(r));
   if(r.max!==4||r.p2!==4||r.p3!==4)errs.push('Ch1 Epreuve '+dk+' : '+JSON.stringify(r)+' (4 PV max, PV pleins a chaque phase attendus)')}
  // 2. spam a l'aveugle
  for(const ph of [1,2,3]){const out=[];
   for(const sp of [.25,.5,.75,1]){const r=await run(pg,{dk:'normal',phase:ph,spam:sp,sigma:0,aim:-1,seed:3,maxT:300});out.push(sp+' s : '+r.res+' en '+r.t+' s, boss '+r.boss);
    if(r.res!=='dead')errs.push('Ch1 spam '+sp+' s, phase '+['','I','II','III'][ph]+' : '+r.res+' (le Veilleur devrait mourir)')}
   console.log('spam normal phase',['','I','II','III'][ph],out.join(' ; '))}
  // 3. joueur parfait
  for(const dk of ['normal','hard'])for(const ph of [1,2,3]){const r=await run(pg,{dk,phase:ph,sigma:0,seed:4,maxT:400});
   console.log('joueur parfait',dk.padEnd(6),'phase',['','I','II','III'][ph],r.res,r.hits+' coups recus',r.blocks+' arrets');
   if(ph>1&&(r.hits||r.res!=='win'))errs.push('Ch1 joueur parfait : '+dk+' phase '+ph+' '+r.res+', '+r.hits+' coups');
   if(ph===1&&!r.blocks)errs.push('Ch1 joueur parfait : '+dk+' phase I : aucun blocage')}
  errs.push(...perr);await b.close();
 }
 if(which==='ch2'||which==='all'){
  // PH : numeros affiches (frise) ; interne : I = 2 (la Voix), II = 1 (le Roi)
  const {open,run}=bot2;const b=await launch(),{pg,errs:perr}=await open(b);
  // 0. regles
  for(const [ph,nm] of PH){
   const R=await pg.evaluate(ph=>{const T=__t,o={};T.startRun('normal',true);T.jumpPhase(ph);
    for(let i=0;i<60*20&&T.S.mode!=='card';i++)T.step(1/60);T.go();
    const S=T.S,step=s=>{for(let i=0;i<Math.round(s*60);i++)T.step(1/60)},anim=()=>S.phase===2?S.dodgeT:S.guardT,st=()=>({s:S.pl.s,t:+S.pl.t.toFixed(3),deny:+S.pl.deny.toFixed(3),anim:anim()});
    S.threats=[];S.pat=null;S.nextAt=1e9;step(.1);
    T.down();T.up();o.press=st();o.pressAt=T.gt;
    step(.1);T.down();T.up();o.denyAct=st();
    step(.3);o.recover=st();T.down();T.up();o.denyRec=st();
    step(.75);o.ready=st();
    if(ph===3){T.down();step(1.2);o.held=st();T.up();step(1/60);o.released=st();step(.8)}
    S.pl.s='ready';S.pl.t=0;T.down();T.up();
    const g=T.gt;S.threats=[{k:'orb',t0:g,ti:g+.1,real:false,pat:{ths:[],ok:true}}];S.pat=null;step(.15);const bk=S.threats.find(x=>x.k==='back');o.fool={s:S.pl.s,t:+S.pl.t.toFixed(3),back:bk?+(bk.ti-bk.t0).toFixed(3):null};
    step(1.5);S.threats=[];const g2=T.gt;S.threats=[{k:'orb',t0:g2,ti:g2+.05,real:true,pat:{ths:[],ok:true}},{k:'orb',t0:g2,ti:g2+.45,real:true,pat:{ths:[],ok:true}}];
    step(.08);o.hurt={s:S.pl.s,rd:+S.pl.rd.toFixed(3),hits:S.hits};return o},ph);
   console.log('regles phase',nm.padEnd(3),JSON.stringify(R));
   const tag='phase '+nm+' : ';
   if(R.press.s!=='act'||!near(R.press.anim,R.pressAt))errs.push(tag+'appui en ready sans action ni animation '+JSON.stringify(R.press));
   if(R.denyAct.s!=='act'||R.denyAct.anim!==R.press.anim||!near(R.denyAct.deny,.25)||!near(R.denyAct.t,.1))errs.push(tag+'appui pendant l\'action : '+JSON.stringify(R.denyAct));
   if(R.recover.s!=='recover')errs.push(tag+'pas de recuperation apres l\'action : '+JSON.stringify(R.recover));
   if(R.denyRec.s!=='recover'||R.denyRec.anim!==R.press.anim||!near(R.denyRec.deny,.25)||R.denyRec.t!==R.recover.t)errs.push(tag+'appui pendant la recuperation : '+JSON.stringify(R.denyRec));
   if(R.ready.s!=='ready')errs.push(tag+'pas de retour a ready apres 0,333 + 0,7 s : '+JSON.stringify(R.ready));
   if(ph===3&&(R.held.s!=='act'||R.released.s!=='recover'))errs.push(tag+'garde tenue '+JSON.stringify(R.held)+' puis relachee '+JSON.stringify(R.released));
   // reflet esquive : pas de recuperation en plus (l'action continue), et un retour programme apres action + recuperation + fenetre (0,333 + 0,7 + 0,45 s en Normal)
   if(ph===1&&(R.fool.s!=='act'||!(R.fool.back>.333+.7)))errs.push(tag+'reflet esquive : '+JSON.stringify(R.fool)+' (action qui continue et retour apres plus de 1,033 s attendus)');
   if(R.hurt.s!=='hurt'||!(R.hurt.rd<=.38&&R.hurt.rd>=.14))errs.push(tag+'coup recu : '+JSON.stringify(R.hurt))}
  // 1. spam a l'aveugle
  for(const dk of ['normal','hard'])for(const [ph,nm] of PH){const out=[];
   for(const sp of [.25,.5,.75,1]){const r=await run(pg,{dk,phase:ph,spam:sp,seed:3,maxT:300});out.push(sp+' s : '+r.res+' en '+r.t+' s, boss '+r.boss);
    if(r.res!=='dead')errs.push('spam '+sp+' s, '+dk+', phase '+nm+' : '+r.res+' (le Veilleur devrait mourir)')}
   console.log('spam',dk.padEnd(6),'phase',nm.padEnd(3),out.join(' ; '))}
  // 2. un appui un peu trop tot
  let all=[];
  for(const [ph,nm] of PH){const H=[];for(const d of [.05,.1,.2])for(let n=1;n<=8;n++)H.push((await run(pg,{dk:'normal',phase:ph,sigma:0,aim:.06,seed:n,early:{n,d}})).hits);
   all=all.concat(H);console.log('un appui trop tot, Normal, phase',nm.padEnd(3),'PV perdus -> nombre de cas :',dist(H))}
  const bad=all.filter(h=>h>1).length;console.log('plus d\'un coup :',bad+'/'+all.length);
  if(bad)errs.push('un appui trop tot coute plus d\'un coup dans '+bad+' cas sur '+all.length);
  // 3. joueur parfait
  for(const dk of ['normal','hard'])for(const [ph,nm] of PH){const r=await run(pg,{dk,phase:ph,sigma:0,aim:.06,seed:4});
   console.log('joueur parfait',dk.padEnd(6),'phase',nm.padEnd(3),r.res,r.hits+' coups recus');
   if(r.hits||!['cleared','win'].includes(r.res))errs.push('joueur parfait : '+dk+' phase '+nm+' '+r.res+', '+r.hits+' coups')}
  // 4. illusions
  for(const dk of ['normal','hard'])for(const mode of ['ignore','esquive+retour','esquive seule']){
   const r=await pg.evaluate(([dk,mode])=>{const T=__t;T.startRun(dk,true);T.jumpPhase(1);for(let i=0;i<60*20&&T.S.mode!=='card';i++)T.step(1/60);T.go();
    const S=T.S;for(let i=0;i<6;i++)T.step(1/60);S.threats=[];S.pat=null;S.cnt=null;S.nextAt=1e9;for(let i=0;i<90;i++)T.step(1/60);
    const g=T.gt,pat={ths:[],ok:true,perf:0,nReal:0},th={k:'orb',t0:g,tl:g+.45,ti:g+1.3,real:false,src:0,pat};pat.ths.push(th);S.threats=[th];S.pat=pat;
    const h0=S.hits;let pressed=false,pressedBack=false,back=null,end=g+2.5;
    for(let i=0;i<60*6&&T.gt<end;i++){const t=T.gt;
     if(mode!=='ignore'&&!pressed&&t>=th.ti-.06){pressed=true;T.down();T.up()}
     if(!back)back=S.threats.find(x=>x.k==='back')||null;
     if(back){end=back.ti+.15;if(mode==='esquive+retour'&&!pressedBack&&t>=back.ti-.06){pressedBack=true;T.down();T.up()}}
     T.step(1/60)}
    return{hits:S.hits-h0,back:!!back,clean:pat.ok,delay:back?+(back.ti-back.t0).toFixed(3):null}},[dk,mode]);
   console.log('illusion',dk.padEnd(6),mode.padEnd(15),JSON.stringify(r));
   const want=mode==='esquive seule'?1:0;
   if(r.hits!==want)errs.push('illusion '+dk+' '+mode+' : '+r.hits+' coup(s), '+want+' attendu(s)');
   if(r.clean!==(want===0))errs.push('illusion '+dk+' '+mode+' : serie '+(r.clean?'propre':'cassee')+', '+(want===0?'propre':'cassee')+' attendue');
   if(mode==='ignore'&&r.back)errs.push('illusion '+dk+' ignoree : un retour a ete lance');
   if(mode!=='ignore'&&!r.back)errs.push('illusion '+dk+' '+mode+' : pas de retour')}
  // 5. premier faisceau du Phare (BEACON_LEARN) : Facile et Normal, il attend le maintien (dome affiche en entier), puis glisse sans degat ; sans maintien, apres 7 s il passe
  //    sans degat et se relance une fois (a nouveau 7 s d'attente, puis plus rien) ; Difficile : inchange (pas d'attente, coup recu).
  for(const dk of ['easy','normal','hard'])for(const mode of ['hold','timeout']){
   const r=await pg.evaluate(([dk,mode])=>{const T=__t;T.startRun(dk,true);T.jumpPhase(3);for(let i=0;i<60*20&&T.S.mode!=='card';i++)T.step(1/60);T.go();
    const S=T.S,step=s=>{for(let i=0;i<Math.round(s*60);i++)T.step(1/60)},o={};S.threats=[];S.pat=null;S.nextAt=1e9;S.hp=S.hpMax=99;step(.1);
    const ts=T.gt+1,D=1.2,th={k:'beam',t0:ts-1,dark:.3,ts,D,dir:-1,ta:ts+D*.622,tb:ts+D*.798,real:true,hold:true};
    th.pat=S.pat={ths:[th],ok:true,perf:0,nReal:0};S.threats.push(th);
    step(4.5);o.waits=!!S.learn.th;o.stillWaiting=(step(2.5),!!S.learn.th&&!th.done);o.hitsWait=S.hits;
    if(mode==='hold'){T.down();step(.6);o.released=!S.learn.th&&S.learn.ok;step(1.2);o.res=th.res;o.hits=S.hits;T.up()}
    else{step(3.3);o.misses=S.learn.misses;o.safe=th.safe;o.cl=S.threats.filter(t=>t.k==='beam'&&t!==th&&!t.done).length;step(2.4);o.res=th.res;o.again=!!S.learn.th&&S.learn.th!==th;step(6.8);o.misses2=S.learn.misses;step(1.2);o.hits=S.hits;o.end=!S.learn.th}
    return o},[dk,mode]);
   const tag='faisceau '+dk+' '+mode+' : ';
   if(dk==='hard'){if(r.waits)errs.push(tag+'Difficile ne doit pas attendre');continue}
   if(!r.waits||!r.stillWaiting)errs.push(tag+'le faisceau doit attendre le maintien');
   if(r.hitsWait)errs.push(tag+'coup recu pendant l\'attente');
   if(mode==='hold'){if(!r.released)errs.push(tag+'pas repris au maintien');if(r.res!=='ok'||r.hits)errs.push(tag+'doit glisser sans degat ('+r.res+', '+r.hits+' coup)')}
   else{if(r.misses!==1||!r.safe||r.cl!==1)errs.push(tag+'delai de securite : '+JSON.stringify([r.misses,r.safe,r.cl]));if(r.res==='hit'||r.hits)errs.push(tag+'doit passer sans degat');
    if(!r.again||r.misses2!==2||!r.end)errs.push(tag+'relance une seule fois : '+JSON.stringify([r.again,r.misses2,r.end]))}}
  errs.push(...perr);await b.close();
 }
 console.log('errs',errs);process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
