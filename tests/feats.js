// Hauts faits, lot 2 (shared/js/31-feats.js) : conditions, compteurs et cumulatifs. Usage : node feats.js (python3 build/build_test.py avant). Sortie attendue : errs []
// Page : build/out/test.html (Chapitre I, LB exposé par window.__t) ; chaque cas repart de LB.feats.reset(). Les règles viennent de docs/decisions/2026-12-14-hauts-faits.md :
//  - « sans être touché » : Normal ou plus seulement ; un essai remet les coups à zéro (tout se refait en réessayant) ; genres de coups (boule, vague, reflet) ;
//  - cumulatifs à paliers (flèches, coups arrêtés 100 / 500 / 1 000, Difficile, Épreuves) ; série de 50 coups d'affilée (Normal ou plus, brisée par un coup reçu) ;
//  - Épreuve : sans être touché, sans appui refusé, Revenant (tomber en phase III puis réussir la même Épreuve) ; défaites cumulées (20) avant la victoire ;
//  - Toute l'histoire (intro et outro vus sans Passer) ; Toutes les cloches se rééteint quand un chapitre ajoute des hauts faits ; état vidé par reset().
const path=require('path');const launch=require('./launch');
(async()=>{const b=await launch(),errs=[];
const pg=await (await b.newContext({viewport:{width:1100,height:760}})).newPage();pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(__dirname,'../build/out/test.html'));await pg.waitForTimeout(300);
const R=await pg.evaluate(()=>{const LB=window.__t.LB,F=LB.feats,out=[],ck=(c,m)=>out.push([!!c,m]);
  const got=id=>F.state().got[id]||0,n=k=>F.state().n[k]||0,fresh=()=>{F.reset();F.newRun()};
  const stops=(k,g)=>{for(let i=0;i<k;i++)F.gesture(g||'block')};
  // « sans être touché » : Normal ou plus, remis à zéro à chaque essai
  fresh();F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:4});ck(got('1-bell')&&got('1-whip'),'P3 propre en Normal : Pour qui sonne le glas et Fouette, cocher !');
  fresh();F.phase(1,3,{dk:'normal'});F.hit('whip');F.won(1,3,{hp:3});ck(!got('1-bell')&&!got('1-whip')&&got('1-crucible'),'un coup de fouet ruine les deux, et donne Père Fouettard');
  fresh();F.phase(1,3,{dk:'normal'});F.hit('sword');F.won(1,3,{hp:3});ck(!got('1-bell')&&got('1-whip'),'un autre coup ruine Pour qui sonne le glas seulement');
  fresh();F.phase(1,3,{dk:'easy'});F.won(1,3,{hp:6});ck(!got('1-bell')&&!got('1-whip'),'Facile : rien');
  fresh();F.phase(1,3,{dk:'hard'});F.won(1,3,{hp:3});ck(got('1-bell'),'Difficile compte');
  fresh();F.phase(1,3,{dk:'normal'});F.hit();F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:4});ck(got('1-bell'),'un nouvel essai remet les coups à zéro');
  // Je suis un grand garçon : les 3 phases du C1 sans aide, dans le désordre, tous modes ; aide allumée en cours d'essai = l'essai ne compte pas
  fresh();F.phase(1,3,{dk:'easy'});F.won(1,3,{hp:6});F.phase(1,1,{dk:'hard'});F.won(1,1,{hp:3});ck(!got('1-grown'),'grand garçon : 2 phases sur 3');
  F.phase(1,2,{dk:'normal'});LB.help.enable();F.won(1,2,{hp:4});ck(!got('1-grown'),'grand garçon : aide allumée en plein essai, ne compte pas');
  LB.store.set(LB.key('help'),'0');LB.help.mount();LB.help.use({});F.phase(1,2,{dk:'normal'});F.won(1,2,{hp:4});ck(got('1-grown'),'grand garçon : 3 phases acquises (en réessayant)');
  // sorts par phase (Normal ou Difficile, jamais Facile) et critiques cumulés
  fresh();F.phase(1,2,{dk:'normal'});F.hit('rock');F.won(1,2,{hp:3});ck(got('1-wave')&&!got('1-arch'),'Fonderie : un rocher ne ruine pas Pas de vague');
  fresh();F.phase(1,2,{dk:'hard'});F.hit('wave');F.won(1,2,{hp:3});ck(!got('1-wave')&&got('1-arch'),'Fonderie : une vague ruine Pas de vague et donne Bain de pieds');
  fresh();F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:4});ck(got('1-whip'),'Clocher propre : le fouet claque dans le vide');
  fresh();F.phase(2,3,{dk:'hard'});F.hit('lbeam');F.won(2,3,{hp:3});ck(!got('2-beam'),'Phare : un faisceau ruine Hors du faisceau');
  fresh();F.phase(3,1,{dk:'normal'});F.hit('liane');F.won(3,1,{hp:3});ck(!got('3-vine'),'C3 : une liane ruine Lâche-moi les lianes');
  fresh();F.phase(3,3,{dk:'easy'});F.won(3,3,{hp:6});ck(!got('3-seed'),'Facile : pas de haut fait de sort');
  fresh();F.phase(3,3,{dk:'normal'});F.hit('ronce');F.won(3,3,{hp:4});ck(got('3-seed'),'C3 souche : un autre sort ne ruine pas Rien n’a germé');
  fresh();F.crit();ck(got('L-crit')===1,'1er critique : Coup double');for(let i=0;i<9;i++)F.crit();ck(got('L-crit')===2,'10 critiques : Double ration');for(let i=0;i<40;i++)F.crit();ck(got('L-crit')===3,'50 critiques : Quitte ou double');
  fresh();F.phase(2,1,{dk:'normal'});F.spoil('fooled');F.won(2,1,{hp:4});ck(!got('2-eye'),'Pas dupe : un reflet esquivé la ruine');
  fresh();F.phase(2,1,{dk:'normal'});F.hit('orb');F.won(2,1,{hp:3});ck(got('2-eye'),'Pas dupe : un coup reçu ne la ruine pas');
  fresh();F.phase(2,2,{dk:'normal'});F.hit('wave');F.won(2,2,{hp:3});ck(!got('2-nowet')&&!got('2-harpoon'),'une vague ruine Même pas mouillé et Pas une tache de rouille');
  fresh();F.phase(2,2,{dk:'normal'});F.hit('harpoon');F.won(2,2,{hp:3});ck(got('2-nowet')&&!got('2-harpoon'),'un harpon ruine seulement Pas une tache de rouille');
  fresh();F.phase(3,2,{dk:'normal'});F.hit('fouet');F.won(3,2,{hp:3});ck(!got('3-staff')&&!got('3-nostaff')&&got('3-ball'),'un fouet ruine Élagué et Pas de bras, pas Pas de strike');
  fresh();F.phase(3,2,{dk:'normal'});F.hit('boule');F.won(3,2,{hp:3});ck(!got('3-ball')&&!got('3-staff')&&got('3-nostaff'),'une boule ruine Pas de strike');
  fresh();F.phase(3,1,{dk:'normal'});F.won(3,1,{hp:4});F.phase(3,3,{dk:'normal'});F.won(3,3,{hp:4,final:true});ck(got('3-nine')&&got('3-stump')&&got('3-antlers'),'Neuf ombres, Bois mort et fin du chapitre III');
  fresh();F.phase(2,3,{dk:'normal'});F.award('2-head');F.award('2-lowtide');ck(got('2-head')&&got('2-lowtide'),'award : Normal');
  fresh();F.phase(2,3,{dk:'easy'});F.award('2-head');ck(!got('2-head'),'award : pas en Facile');
  // une seule vie
  fresh();F.phase(1,1,{dk:'easy'});F.won(1,1,{hp:1});ck(got('V-thread'),'À un souffle : toute difficulté');
  // défaites cumulées
  fresh();F.add('def-1-2',19);F.phase(1,2,{dk:'normal'});F.won(1,2,{hp:3});ck(!got('L-relit'),'19 défaites : pas encore');
  F.lost(1,2);ck(got('k-fall')&&n('def-1-2')===20,'une défaite : Même les Veilleurs tombent, compteur à 20');F.phase(1,2,{dk:'easy'});F.won(1,2,{hp:3});ck(got('L-relit'),'la lanterne se rallume toujours : après 20 défaites, toute difficulté');
  fresh();F.add('def-1-1',25);F.phase(1,2,{dk:'normal'});F.won(1,2,{hp:3});ck(!got('L-relit'),'les défaites comptent contre le même boss seulement');
  // coups arrêtés : cumulatif et série
  fresh();F.phase(1,1,{dk:'normal'});stops(99);ck(!got('L-tally')&&n('tally')===99,'99 coups : pas de palier');F.gesture('block');ck(got('L-tally')===1,'100 coups : palier 1');
  F.gesture('still');ck(n('tally')===100,'un reflet laissé passer ne compte pas');ck(got('k-mirror'),'… mais il valide sa compétence');
  F.add('tally',399);F.gesture('dodge');ck(got('L-tally')===2,'500 coups : palier 2');F.add('tally',499);F.gesture('hold');ck(got('L-tally')===3,'1 000 coups : palier 3');F.add('tally',1499);F.gesture('block');ck(got('L-tally')===4,'2 500 coups : palier 4');
  // parfaits : cumulatif (25 / 100 / 250 / 500), 10 dans la même phase (Normal ou plus), dégâts du critique plafonnés au seuil de rage
  fresh();F.phase(1,1,{dk:'normal'});for(let i=0;i<25;i++)F.perfect();ck(got('L-perfect')===1,'25 parfaits : palier 1');F.add('perfects',74);F.perfect();ck(got('L-perfect')===2,'100 parfaits : palier 2');
  F.add('perfects',149);F.perfect();F.add('perfects',249);F.perfect();ck(got('L-perfect')===4,'500 parfaits : palier 4');
  ck(LB.perfSeries(3,3)&&!LB.perfSeries(3,2)&&!LB.perfSeries(0,0),'critique = série entière parfaite');
  ck(LB.hitDmg(1,true)===2&&LB.hitDmg(1,false)===1,'critique : 2 dégâts, sinon 1');
  ck(LB.bossDmg(6,[5],2)===1&&LB.bossDmg(7,[5],2)===2&&LB.bossDmg(5,[5],2)===2&&LB.bossDmg(2,[5],2)===1&&LB.bossDmg(1,[5],2)===1&&LB.bossDmg(11,[10,5],2)===1&&LB.bossDmg(10,[10,5],2)===2,'les dégâts s\'arrêtent au PV de la rage, jamais en dessous');

  fresh();F.phase(1,1,{dk:'normal'});stops(49);ck(!got('V-series'),'49 d\'affilée : non');F.gesture('block');ck(got('V-series'),'50 d\'affilée : Longue série');
  fresh();F.phase(1,1,{dk:'normal'});stops(30);F.hit();stops(49);ck(!got('V-series'),'un coup reçu remet la série à zéro');stops(1);ck(got('V-series'),'… 50 depuis ce coup');
  fresh();F.phase(1,1,{dk:'easy'});stops(60);ck(!got('V-series'),'série : pas en Facile');
  fresh();F.phase(1,1,{dk:'normal'});stops(30);F.phase(1,2,{dk:'normal'});stops(20);ck(got('V-series'),'la série continue d\'une phase à l\'autre');
  // fins de chapitre et cumulatifs
  fresh();F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:4,final:true});ck(got('1-flame')&&got('L-spires')===1&&!got('1-horns')&&!got('L-glass'),'fin du chapitre I en Normal : fanal et une flèche');
  F.phase(2,3,{dk:'hard'});F.won(2,3,{hp:3,final:true});ck(got('2-tower')&&got('2-jelly')&&got('L-spires')===2&&got('L-glass')===1,'fin du chapitre II en Difficile : deux flèches, un palier de Difficile');
  F.phase(2,3,{dk:'hard'});F.won(2,3,{hp:3,final:true});ck(got('L-spires')===2&&got('L-glass')===1,'finir deux fois le même chapitre ne monte pas les paliers');
  F.phase(3,3,{dk:'hard'});F.won(3,3,{hp:3,final:true});ck(got('L-spires')===3&&got('L-glass')===2&&got('3-roots'),'chapitre III en Difficile : trois flèches, deux paliers');
  // Épreuves
  fresh();F.phase(1,1,{dk:'normal',trial:true});F.phase(1,2,{dk:'normal',trial:true});F.phase(1,3,{dk:'normal',trial:true});F.won(1,3,{hp:2,final:true});
  ck(got('1-trialF')&&got('L-trials')===1&&got('L-cloak')&&got('L-lantern')&&!got('V-revenant'),'Épreuve du feu propre : épreuve, cape intacte, lanterne sans rouge');
  fresh();F.phase(1,1,{dk:'normal',trial:true});F.hit('ball');F.phase(1,2,{dk:'normal',trial:true});F.denied();F.phase(1,3,{dk:'normal',trial:true});F.won(1,3,{hp:1,final:true});
  ck(got('1-trialF')&&!got('L-cloak')&&!got('L-lantern')&&got('V-thread'),'Épreuve avec un coup et un appui refusé : ni cape intacte ni lanterne');
  fresh();F.phase(1,1,{dk:'normal',trial:true});F.phase(1,3,{dk:'normal',trial:true});F.hit('x');F.lost(1,3);F.phase(1,1,{dk:'normal',trial:true});F.phase(1,3,{dk:'normal',trial:true});F.won(1,3,{hp:2,final:true});
  ck(got('V-revenant')&&got('L-cloak'),'Revenant : tomber en phase III, repartir, réussir ; la dernière traversée seule compte pour la cape');
  fresh();F.phase(1,3,{dk:'normal',trial:true});F.lost(1,3);F.newRun();F.phase(1,1,{dk:'normal',trial:true});F.phase(1,3,{dk:'normal',trial:true});F.won(1,3,{hp:2,final:true});ck(!got('V-revenant'),'Revenant : une nouvelle partie du menu repart de zéro');
  fresh();F.phase(1,3,{dk:'normal'});F.lost(1,3);F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:2,final:true});ck(!got('V-revenant')&&!got('1-trialF'),'hors Épreuve : ni Revenant ni épreuve');
  fresh();F.phase(1,1,{dk:'normal',trial:true});F.phase(1,3,{dk:'normal',trial:true});F.denied();F.won(1,3,{hp:2,final:true});ck(!got('L-lantern'),'appui refusé en Épreuve compté');
  fresh();F.phase(1,1,{dk:'normal'});F.denied();F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:2,final:true});ck(!n('denied'),'appui refusé hors Épreuve : sans effet');
  // Toute l'histoire : intro et outro vus sans Passer
  fresh();F.tale('intro');F.tale('outro');ck(!got('V-tale')&&n('tale1intro')===1&&n('tale1outro')===1,'un seul chapitre : pas encore Toute l\'histoire');
  F.add('tale2intro',1);F.add('tale2outro',1);F.add('tale3intro',1);ck(!got('V-tale'),'il manque l\'outro du chapitre III');F.add('tale3outro',1);F.tale('outro');ck(got('V-tale'),'tout vu : Toute l\'histoire');
  fresh();{const c=LB.cine.create({tale:'outro',scenes:[{d:.2,draw(){}}]});c.play();c.skip();ck(!n('tale1outro'),'Passer : l\'outro n\'est pas compté');
   c.play();c.step(100,false);ck(n('tale1outro')===1,'vu jusqu\'au bout : compté')}
  // Toutes les cloches : tous les autres, tous paliers ; se rééteint quand un chapitre en ajoute
  fresh();{const s={got:{},n:{}};for(const f of LB.FEATS)if(f.id!=='L-allbells'&&f.id!=='V-chimes'&&f.id!=='V-vigil')s.got[f.id]=f.tiers?f.tiers.length:1;localStorage.setItem('lb-feats',JSON.stringify(s));
   ck(!got('L-allbells'),'toutes sauf Veille : pas Toutes les cloches');F.unlock('V-vigil');ck(got('L-allbells'),'la dernière allume Toutes les cloches (Carillon de nuit exclu : pas de septième tour)');
   LB.FEATS.push({id:'3-test',grp:3,g:'flame',t:{en:'t',fr:'t'},h:{en:'t',fr:'t'}});F.sync();ck(!got('L-allbells')&&got('V-vigil'),'un chapitre de plus : elle se rééteint, le reste est gardé');
   F.unlock('3-test');ck(got('L-allbells'),'… et se rallume avec le nouveau haut fait');LB.FEATS.pop();F.sync()}
  // gagnés en se trompant (toute difficulté), appuis refusés, pause
  fresh();F.phase(1,1,{dk:'easy'});F.hit('ball');ck(got('1-boulet'),'la boule en pleine cape : Quel boulet !');F.phase(2,1,{dk:'easy'});F.spoil('fooled');ck(got('2-miroir'),'reflet esquivé : Miroir, mon beau miroir');
  F.phase(3,2,{dk:'easy'});F.hit('ball');ck(!got('3-strike'),'un autre genre ne compte pas');F.hit('boule');ck(got('3-strike'),'la boule du C3 : Strike !');
  fresh();F.phase(1,1,{dk:'easy'});for(let i=0;i<4;i++)F.denied();F.phase(1,2,{dk:'easy'});F.denied();ck(!got('V-tortue'),'4 appuis refusés puis une autre phase : non');for(let i=0;i<4;i++)F.denied();ck(got('V-tortue'),'5 dans la même phase : Rien ne sert de courir');
  // Chapitre IV : rien n'en existe tant que sa tour est fermée ; ouverte, ses hauts faits et ses paliers comptent
  fresh();ck(F.tours()===3&&!F.liste().some(f=>/^4-/.test(f.id))&&F.paliers(LB.FEATS.find(f=>f.id==='L-spires'))===3&&F.compte().all===65,'tour IV fermée : 65 cloches, trois paliers de chapitres');
  {const g={};for(const f of LB.FEATS)g[f.grp]=(g[f.grp]||0)+1;ck([1,2,3,4,5,6,7].every(c=>g[c]===12)&&g.k===11&&g.L===10&&g.V===15,'rangement : 12 par chapitre '+JSON.stringify(g))}
  {const s={got:{},n:{}};for(const f of LB.FEATS)if(!/^[4-9]-|L-allbells|V-chimes|V-ici|V-vigil/.test(f.id))s.got[f.id]=f.tiers?F.paliers(f):1;localStorage.setItem('lb-feats',JSON.stringify(s));F.unlock('V-vigil');
   ck(got('L-allbells'),'tour IV fermée : Toutes les cloches se gagne sans elle');F.tours(4);ck(!got('L-allbells')&&F.compte().all===79,'la tour IV s\'ouvre : elle se rééteint, 79 cloches')}
  fresh();F.phase(4,2,{dk:'normal'});F.spoil('feinte');F.won(4,2,{hp:4});ck(got('4-repos')&&!got('4-piege'),'C4 P2 : une feinte crue ruine C\'est un piège !');
  fresh();F.phase(4,3,{dk:'normal'});F.spoil('souvenir');F.won(4,3,{hp:4,final:true});ck(got('4-oups')&&!got('4-libere')&&got('4-hiver')&&!got('4-bateau'),'C4 P3 : un souvenir repoussé');
  fresh();F.phase(4,3,{dk:'hard'});F.won(4,3,{hp:4,final:true});ck(got('4-libere')&&got('4-bateau')&&F.titre(LB.FEATS.find(f=>f.id==='4-mordu'))===LB._('Locked','À débloquer'),'C4 en Difficile ; le Grand Blanc reste caché');
  // Chapitres V et VI : 12 cloches chacun, Percer, Marteler et « Je connais le kung-fu » dans Compétences
  F.tours(5);ck(F.compte().all===92&&F.paliers(LB.FEATS.find(f=>f.id==='L-spires'))===5,'tour V ouverte : 92 cloches '+F.compte().all);F.tours(6);ck(F.compte().all===106&&F.paliers(LB.FEATS.find(f=>f.id==='L-trials'))===6,'tour VI ouverte : 106 cloches '+F.compte().all);F.tours(7);ck(F.compte().all===120&&['L-spires','L-glass','L-trials'].every(i=>F.paliers(LB.FEATS.find(f=>f.id===i))===7),'septième tour : 120 cloches, Carillon de nuit et Vous êtes ici compris '+F.compte().all);F.tours(6);
  fresh();F.phase(5,1,{dk:'normal'});F.hit('hold');F.spoil('s-vague');F.won(5,1,{hp:3});ck(got('5-cendrillon')&&got('5-baton')&&!got('5-vieux')&&!got('5-deux'),'C5 P1 : la vague reçue ruine Nouvelle vague, pas le bâton');
  fresh();F.phase(5,1,{dk:'normal'});F.spoil('s-chaine');F.hit('baton');F.won(5,1,{hp:3});ck(got('5-vieux')&&got('5-deux')&&!got('5-baton'),'C5 P1 : un coup de bâton donne Coup de vieux');
  fresh();F.phase(5,2,{dk:'normal'});F.hit('saut');F.won(5,2,{hp:3});ck(!got('5-marche')&&got('5-goliath'),'C5 P2 : un saut raté ne ruine pas La barre est haute');
  fresh();F.phase(5,2,{dk:'normal'});F.spoil('s-barre');F.won(5,2,{hp:3});ck(!got('5-goliath')&&got('5-marche'),'C5 P2 : la barre reçue');
  fresh();F.phase(6,1,{dk:'normal'});F.spoil('s-cle');F.won(6,1,{hp:3});ck(got('6-nu')&&got('6-boomer'),'C6 P1 : un coup de clé donne Clé de bras');
  fresh();F.phase(6,1,{dk:'normal'});F.spoil('s-encensoir');F.won(6,1,{hp:3});ck(!got('6-boomer'),'C6 P1 : l’encensoir reçu');
  fresh();F.phase(6,3,{dk:'normal'});F.spoil('mou');F.won(6,3,{hp:3});ck(!got('6-dragon'),'C6 P3 : un martèlement raté');F.phase(6,3,{dk:'normal'});F.won(6,3,{hp:3});ck(got('6-dragon'),'… réussi au nouvel essai');
  fresh();F.phase(6,2,{dk:'normal'});F.hit('bouge');F.won(6,2,{hp:3});ck(got('6-soleil')&&!got('6-silence')&&got('6-echec'),'C6 P2 : bouger sous son regard');
  fresh();for(const c of[5,6]){F.phase(c,3,{dk:'hard',trial:true});F.won(c,3,{hp:3,final:true})}ck(['5-poussiere','5-cendres','5-trialC','6-porte','6-esperance','6-trialO'].every(got)&&got('L-spires')===2,'fins, Difficile et Épreuves du C5 et du C6');
  fresh();F.vu('6-choix','sceller',['sceller','sacrifier']);F.vu('6-choix','sceller',['sceller','sacrifier']);ck(!got('6-choix'),'une seule fin vue');F.vu('6-choix','sacrifier',['sceller','sacrifier']);ck(got('6-choix'),'les deux fins vues');
  fresh();{const G=['k-guard','k-dodge','k-dome','k-return','k-riposte','4-saut','4-bond','5-percer','6-marteler'];G.slice(1).forEach(k=>F.unlock(k));ck(!got('6-kungfu'),'huit gestes sur neuf');F.unlock(G[0]);ck(got('6-kungfu'),'les neuf gestes : Je connais le kung-fu')}
  // Chapitre VII
  F.tours(7);fresh();F.phase(7,2,{dk:'normal'});F.won(7,2,{hp:2});ck(got('7-premier'),'C7 P2 propre : Le premier sera le dernier');
  fresh();F.phase(7,2,{dk:'hard'});F.spoil('feinte');F.hit('tap');F.won(7,2,{hp:2});ck(got('7-avril')&&!got('7-premier'),'C7 : une feinte crue');
  fresh();F.phase(7,3,{dk:'hard'});F.spoil('fils');ck(got('7-pantin'),'C7 : pris par les fils');
  fresh();F.lost(7,1);F.lost(7,2);ck(!got('7-chutes'),'deux phases sur trois');F.lost(7,3);ck(got('7-chutes'),'Jamais deux sans trois');
  {const N=['partager','briser','porter'];fresh();F.vu('7-fins','briser',N);F.vu('7-fins','porter',N);ck(!got('7-fins'),'deux fins sur trois');F.vu('7-fins','partager',N);ck(got('7-fins'),'La totale')}
  fresh();F.phase(7,3,{dk:'hard',trial:true});F.won(7,3,{hp:2,final:true});ck(['7-mot','7-gateau','7-trialL'].every(got),'C7 : fin, Difficile, Épreuve');
  localStorage.removeItem('lb-feats-tours');
  // aucun haut fait ne se bloque : une vieille sauvegarde, un compteur déjà passé, une partie déjà finie laissent tout gagnable
  fresh();F.add('tally',2600);F.gesture('block');ck(got('L-tally')===4,'compteur déjà au-delà du dernier palier : gagné au coup suivant');F.add('perfects',700);F.perfect();ck(got('L-perfect')===4,'parfaits : pareil');F.add('crits',60);F.crit();ck(got('L-crit')===3,'critiques : pareil');
  F.tours(6);{const g={};for(const k of['k-guard','k-dodge','k-dome','k-return','k-riposte','4-saut','4-bond','5-percer','6-marteler'])g[k]=1;localStorage.setItem('lb-feats',JSON.stringify({got:g,n:{}}));F.unlock('k-riposte');ck(got('6-kungfu'),'les neuf gestes gagnés avant l\'ajout : la cloche vient au geste suivant')}
  /* 29 déc. : les cinq cloches de plus des Veillées */
  fresh();F.tours(7);F.lost(1,1,{bossHp:2});F.lost(1,1);ck(!got('V-presque'),'tombé avec plus d’un point de vie au boss : rien');F.lost(1,1,{bossHp:1});ck(got('V-presque'),'tombé à un point de vie du boss : Si près du but');
  fresh();F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:3,final:true});ck(got('1-flame')&&!got('V-bis'),'premier chapitre fini : pas encore la reprise');F.phase(1,3,{dk:'normal'});F.won(1,3,{hp:3,final:true});ck(got('V-bis'),'un chapitre déjà fini, refini : la cloche sonne');
  fresh();for(let i=0;i<9;i++)F.cour('bravo');ck(!got('V-fan'),'Fan club : neuf applaudissements, pas encore');F.cour('bravo');ck(got('V-fan'),'Fan club : dix, cumulés');
  fresh();for(let i=0;i<4;i++)F.cour('non');ck(!got('V-etages'),'quatre soupirs du maître, pas encore');F.cour('non');ck(got('V-etages'),'cinq soupirs du maître : Pas la lumière à tous les étages');
  fresh();F.tours(7);F.carte(6);ck(!got('V-ici'),'carte ouverte avant la dernière tour : rien');F.carte(7);ck(got('V-ici'),'carte ouverte, dernière tour allumée : Vous êtes ici');F.tours(6);
  {const g={};for(const f of LB.FEATS)if(!/L-allbells|V-chimes/.test(f.id))g[f.id]=f.tiers?F.paliers(f):1;localStorage.setItem('lb-feats',JSON.stringify({got:g,n:{}}));F.tours(6);ck(got('L-allbells'),'tout gagné sauf Toutes les cloches : le hub la rallume')}
  {const g={};for(const f of LB.FEATS)if(!/L-allbells|V-chimes/.test(f.id))g[f.id]=f.tiers?f.tiers.length:1;localStorage.setItem('lb-feats',JSON.stringify({got:g,n:{}}));F.tours(7);ck(!got('L-allbells'),'sept tours : sans Carillon de nuit, pas la dernière cloche');F.unlock('V-chimes');ck(got('L-allbells'),'Carillon de nuit l’allume')}
  fresh();for(const c of[1,2,3,4,5,6]){F.add('fin'+c,1);F.phase(c,3,{dk:'hard',trial:true});F.won(c,3,{hp:1,final:true})}ck(got('L-spires')===6&&got('L-glass')===6&&got('L-trials')===6,'chapitres déjà finis : les rejouer donne tous les paliers');
  /* tout ce qui demande de ne pas être touché se refait : un essai raté, puis un essai propre de la même phase */
  fresh();for(const c of[1,2,3,4,5,6,7])for(const p of[1,2,3]){for(const k of['s-vague','s-barre','s-encensoir','s-pierres','ball','wave','whip','lbeam','beam','fooled','lame','liane','boule','fouet','semis','feinte','souvenir','hold','saut','baton','bouge','mou'])F.spoil(k);F.phase(c,p,{dk:'normal'});F.hit('tap');F.lost(c,p);F.phase(c,p,{dk:'normal'});F.won(c,p,{hp:3,final:p===3})}
  ck(['7-premier','6-dragon','1-bell','1-spiked','1-wave','1-whip','2-eye','2-harpoon','2-nowet','2-beam','3-nine','3-staff','3-stump','3-vine','3-ball','3-nostaff','3-seed','4-freres','4-repos','4-piege','4-libere','5-vieux','5-baton','5-goliath','5-marche','6-boomer','6-echec','6-silence'].every(got),'après une défaite, un essai propre suffit partout');
  localStorage.removeItem('lb-feats-tours');
  // réinitialisation
  fresh();stops(5);F.reset();ck(!Object.keys(F.state().got).length&&!Object.keys(F.state().n).length,'reset : cloches et compteurs effacés');
  return out});
/* chaque haut fait a une condition quelque part dans le code : dans 31-feats.js hors de la table, ou dans un chapitre, le hub, un module commun */
{const fs=require('fs'),R0=path.resolve(__dirname,'..'),lit=d=>fs.readdirSync(d).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(d+'/'+f,'utf8')).join('\n'),[tab,code]=fs.readFileSync(R0+'/shared/js/31-feats.js','utf8').split('\n];\n');
 const src=code+fs.readdirSync(R0+'/chapters').filter(c=>/^ch\d/.test(c)).map(c=>lit(R0+'/chapters/'+c+'/src/js')).join('\n')+lit(R0+'/site/src/js')+fs.readdirSync(R0+'/shared/js').filter(f=>f!=='31-feats.js'&&f.endsWith('.js')).map(f=>fs.readFileSync(R0+'/shared/js/'+f,'utf8')).join('\n');
 const sans=[...tab.matchAll(/^ *\{id:"([^"]+)"/gm)].map(m=>m[1]).filter(id=>!src.includes("'"+id+"'"));R.push([!sans.length,'chaque haut fait a sa condition dans le code '+sans.join(' ')])}
let bad=0;for(const [ok,m] of R){if(!ok){bad++;errs.push(m)}console.log(ok?'OK ':'KO ',m)}
console.log(R.length-bad+' / '+R.length);console.log('errs',JSON.stringify(errs));await b.close();process.exit(errs.length?1:0)})();
