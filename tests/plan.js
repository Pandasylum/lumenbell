// Plan des tests : la seule liste de ce que la CI lance, et quand. Un test nouveau s'ajoute ici, nulle part ailleurs (contrôle : --verif, lancé par la CI).
// Les groupes rangent les tests par sujet (et se lancent en local) ; la CI, elle, les répartit en lots de même durée.
// Usage (depuis tests/, après python3 build/build_site.py et python3 build/build_test.py) :
//   node plan.js --cibles < liste de fichiers modifiés   -> cibles touchées (shared ch1 ch2 ch3 hub textes, ou nom d'un test)
//   node plan.js --lots "<cibles>"                       -> numéros des lots à lancer, en JSON (matrice de tests.yml) : les tests sont répartis sur les machines d'après durees.json
//   node plan.js --lot <n> "<cibles>"                    -> lance le lot n
//   node plan.js --herite                                -> sur la CI d'une PR : les tests déjà verts à la CI d'avant, qu'aucun fichier changé ne touche (JSON ; vide au moindre doute)
//   node plan.js --durees < journaux de la CI            -> met durees.json à jour (test neuf ou durée qui a changé ; sans cela il compte 90 s)
//   node plan.js --lance "<groupe>" "<cibles>"           -> lance le groupe : durée de chaque test, sortie complète en cas d'échec, tous les échecs d'un coup
//   node plan.js --verif                                 -> échoue si un fichier de tests/ n'est ni dans le plan ni dans OUTILS, ou si le plan cite un fichier absent
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');

/* [commande, cibles]. Cible « shared » : tout se lance. En local, les tests passent l'un après l'autre ; sur la CI, deux de front (voir FRONT plus bas). */
const DIF=['easy','normal','hard'];
const GROUPES=[
 {nom:'Chapitre I',t:[['smoke.js ch1','ch1'],['texts.js ch1','ch1 textes'],['fonts-offline.js','ch1 hub'],['input.js ch1','ch1'],['feats.js','ch1'],['title.js ch1','ch1'],['ch1-musique.js','ch1'],['ch1-ultimes.js','ch1']]},
 {nom:'Chapitre II',t:[['smoke.js ch2','ch2'],['ch2-musique.js','ch2'],['enchainements.js ch2','ch2'],['texts.js ch2','ch2 textes']]},
 {nom:'Chapitre II · sorts, titre, annonces',t:[['input.js ch2','ch2'],['ch2-retouches3.js','ch2'],['ch2-p2-maquette.js','ch2'],['trial.js ch2','ch2'],['title.js ch2','ch2'],
  ...['fr','en'].flatMap(l=>['normal','hard'].map(d=>[`announce.js --ch2 --lang ${l} --diff ${d}`,'ch2']))]},
 {nom:'Chapitre III · phase I',t:[...DIF.map(d=>['ch3-p1.js '+d,'ch3']),['ch3-trial.js','ch3'],['ch3-rose.js','ch3'],['enchainements.js ch3','ch3'],['texts.js ch3','ch3 textes']]},
 {nom:'Chapitre III · phase II',t:DIF.map(d=>['ch3-p2.js '+d,'ch3'])},
 {nom:'Chapitre III · phase III',t:[...DIF.map(d=>['ch3-p3.js '+d,'ch3']),['ch3-vortex.js','ch3'],['ch3-musique.js','ch3']]},
 {nom:'Chapitre IV · phase I',t:[['enchainements.js ch4','ch4'],...DIF.map(d=>['ch4-p1.js '+d,'ch4']),['texts.js ch4','ch4 textes']]},
 {nom:'Chapitre IV · phase II',t:DIF.map(d=>['ch4-p2.js '+d,'ch4'])},
 {nom:'Chapitre IV · phase III',t:DIF.map(d=>['ch4-p3.js '+d,'ch4'])},
 {nom:'Chapitre V · phase III',t:DIF.map(d=>['ch5-p3.js '+d,'ch5'])},
 {nom:'Chapitre V · phase II',t:DIF.map(d=>['ch5-p2.js '+d,'ch5'])},
 {nom:'Chapitre V · phase I',t:[['enchainements.js ch5','ch5'],...DIF.map(d=>['ch5-p1.js '+d,'ch5']),['texts.js ch5','ch5 textes']]},
 {nom:'Chapitre V · intro et fin',t:[['ch5-cines.js intro','ch5'],['ch5-cines.js outro','ch5']]},
 {nom:'Chapitre V · d’une traite',t:DIF.map(d=>['ch5-parcours.js '+d,'ch5'])},
 {nom:'Chapitre VI · phase I',t:[['enchainements.js ch6','ch6'],...DIF.map(d=>['ch6-p1.js '+d,'ch6']),['ch6-films.js','ch6'],['texts.js ch6','ch6 textes']]},
 {nom:'Chapitre VI · d’une traite',t:DIF.map(d=>['ch6-parcours.js '+d,'ch6'])},
 {nom:'Chapitre VI · coudes',t:[1,2,3].map(p=>['ch6-coudes.js '+p,'ch6'])},
 {nom:'Chapitre VI · phase II',t:DIF.map(d=>['ch6-p2.js '+d,'ch6'])},
 {nom:'Chapitre VI · phase III',t:DIF.map(d=>['ch6-p3.js '+d,'ch6'])},
 {nom:'Chapitre VII · la montée',t:[...DIF.map(d=>['ch7-p1.js '+d,'ch7']),['texts.js ch7','ch7 textes']]},
 {nom:'Chapitre VII · le Premier',t:[['enchainements.js ch7','ch7'],...DIF.map(d=>['ch7-p2.js '+d,'ch7'])]},
 {nom:'Chapitre VII · l’Umbryn',t:DIF.flatMap(d=>[['ch7-p3.js '+d,'ch7'],['ch7-p3b.js '+d,'ch7']])},
 {nom:'Chapitre VII · le final de l’Umbryn',t:DIF.flatMap(d=>[['ch7-p3-final.js '+d,'ch7'],['ch7-p3-entier.js '+d,'ch7']]).concat([['ch7-fins.js','ch7']])},
 {nom:'Démo gratuite',t:[['demo.js','demo ch1 ch2 hub'],['demo-crazy.js','demo ch1 ch2 hub']]},
 {nom:'Menus',t:[['menu-layout.js',''],['journal.js',''],['sauvegardes.js',''],['bouton-pret.js',''],['phrases-monde.js',''],['menu-title.js',''],...['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>['phases.js '+c,c]),...['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>['bords.js '+c,c])]},
 {nom:'Premier lancement',t:['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>['premier-lancement.js '+c,c])},
 {nom:'Cinématiques',t:[['cine.js','']]},
 {nom:'Annonces et aide',t:[['announce.js --shared','ch1'],['help.js','']]},
 {nom:'Son et clavier',t:[['audio.js',''],['voix-veilleuse.js',''],['pause-son.js',''],['keys.js','ch1 ch2'],['manette.js',''],['access.js',''],['access-static.js',''],['cadence.js',''],['scene-musique.js','ch4'],...['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>['touches.js '+c,c]),['squelette.js sons','']]},
 {nom:'Entrées et Épreuve',t:[['trial.js menu',''],['inputs.js',''],['texts.js commun','textes']]},
 {nom:'Sauvegarde PC',t:[['sauvegarde-pc.js','']]},
 {nom:'Hub',t:[['hub.js','hub'],['hub-septieme.js','hub'],['hub-braises.js','hub'],['hub-fins.js','hub']]},
 {nom:'Hub · parcours',t:[['tutoriel.js','hub'],['cour.js','hub'],['hub-site.js','hub'],['hub-launch.js 8','hub'],['depart.js','hub ch7'],['carte.js','hub'],['pose-carte.js','hub ch1'],['couches-carte.js','hub ch1']]},
 {nom:'Calques',t:['ch1','ch2','ch3','ch4','ch5','ch6','ch7','hub'].map(c=>['calques.js '+c,c])},
 {nom:'Calques libérés',t:['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>['calques-oubli.js '+c,c])},
 {nom:'Pause et allers-retours',t:['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].flatMap(c=>[['pause-still.js '+c,c],['mem-roundtrip.js '+c,c]])},
 /* un chapitre en deux morceaux, pour qu'aucun test ne tienne une machine à lui seul : les règles des scènes, puis les mesures de toutes les scènes (les deux font le « squelette.js chN » complet) */
 ...['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>({nom:'Squelette · '+c,t:['scenes','menu phase1 phase2 phase3 intro outro'].map(s=>[`squelette.js ${c} ${s}`,c])})),
 {nom:'Images de référence',t:['ch1','ch2','ch3','ch4'].map(c=>['references.js '+c,c])},   // C5, C6 : une ligne chacun dès que leurs images sont prises
 {nom:'Tenirs et vortex',t:[...['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].map(c=>['tenirs.js '+c,c]),['tenirs.js modele','modele']]},
 {nom:'Squelette · modèle',t:[['squelette.js modele','modele']]},
 {nom:'Robot du Chapitre II (manuel)',manuel:'bot',t:[['ch2-bot.js 100 --check','bot']]}
,
 /* AVANT CHAQUE APK OU .EXE, à la main (jamais dans la CI d'une PR : environ 1 h de machines) : chaque contre et chaque fin de phase, 7 chapitres, 3 difficultés. `gh workflow run tests.yml -f scopes=contres`, ou Actions > Tests > Run workflow, cibles « contres » */
 /* dans une PR : le seul chapitre touché, en Difficile (toutes les rages) ; jamais dans la série complète (shared), qui doit rester vers 9 min */
 {nom:'Contres et fins · chapitre touché',touche:true,t:[...['ch1','ch2','ch3','ch4','ch5','ch6'].map(c=>[`contres.js ${c} hard`,c]),...['1 2 3 4','5 6 7 fins'].map(p=>[`contres.js ch7 hard ${p}`,'ch7'])]},
 {nom:'Sauts et budget · chapitre touché',touche:true,t:['ch1','ch2','ch3','ch4','ch5','ch6','ch7'].flatMap(c=>['1','2','3',...(c==='ch7'?['3.5']:[])].flatMap(p=>[[`sauts.js ${c} ${p}`,c],[`budget.js ${c} ${p}`,c]]))},
 {nom:'Contres et fins (manuel)',manuel:'contres',t:[...['ch1','ch2','ch3','ch4','ch5','ch6'].flatMap(c=>DIF.map(d=>[`contres.js ${c} ${d}`,'contres'])),...DIF.flatMap(d=>['1 2 3 4','5 6 7 fins'].map(p=>[`contres.js ch7 ${d} ${p}`,'contres']))]}
];
/* Fichiers de tests/ qui ne sont pas des tests de la CI : aides communes et outils lancés à la main. */
const AIDES=['launch.js','leger.js','lis.js','horloge.js','ch6-robot.js','ch7-robot.js','succes.js','lockscroll.js','ch2-lib.js','boss-diff-static.js','plan.js','squelette-page.js','froid.js'];
const OUTILS={'da-static.js':'job « site » de tests.yml, sans navigateur','pieces.js':'job « site » et visuel.yml, sans navigateur','ch1-bot.js':'bot de réglage, long','visual-shots.js':'captures','draw-cost.js':'mesure du dessin','mem-probe.js':'mesure de la mémoire',
 'soak-probe.js':'mesure longue durée','mem-ab.js':'comparaison de rendu avant et après','da3-compare.js':'comparaison du décor du Phare'};

const fichierDe=cmd=>cmd.split(' ')[0];
/* un chapitre peut assembler la source d'un autre (parts.txt : ../../chN-…) : elle change, il se teste aussi */
const CHAP=path.join(__dirname,'../chapters'),empruntent=f=>fs.readdirSync(CHAP).filter(c=>/^ch\d-/.test(c)&&fs.existsSync(path.join(CHAP,c,'src/parts.txt'))&&fs.readFileSync(path.join(CHAP,c,'src/parts.txt'),'utf8').split('\n').includes('../../'+f.replace(/^chapters\//,''))).map(c=>c.slice(0,3));
function cibles(fichiers){const C=new Set();
  for(const f of fichiers){let m;
    if(/^site\/ch\d\//.test(f))continue;   // régénéré depuis les sources, vérifié par le job « site »
    if(m=/^chapters\/(ch\d)-/.exec(f)){C.add(m[1]);for(const c of empruntent(f))C.add(c)}
    else if(/^docs\/textes\//.test(f))C.add('textes');
    else if(/^tools\//.test(f))/^tools\/(modele-chapitre\/|nouveau_chapitre\.py)/.test(f)&&C.add('modele');
    else if(/^tests\/squelette/.test(f))C.add('squelette.js');   // contrôle ou écarts connus modifiés : ses groupes
    else if(/^tests\/pieces\./.test(f))continue;   // statique, joué par le job « site »
    else if(/^tests\/references/.test(f))C.add('references.js');   // une image ou une scène : ce contrôle seul
    else if(/^site\//.test(f))C.add('hub');
    else if(/^(pc\/main\.js|apk\/capacitor)/.test(f))C.add('depart.js');   // qui ouvre la signature de lancement
    else if((m=/^tests\/([\w-]+\.js)$/.exec(f))&&!AIDES.includes(m[1]))C.add(m[1]);   // un test modifié : lui seul
    else if(/^(shared|build|tests|\.github)\//.test(f))C.add('shared')}
  return[...C]}
/* cible inconnue du plan (nouveau chapitre sans test) : tout se lance */
const lus=s=>{const L=s.split(/\s+/).filter(Boolean),connus=new Set(GROUPES.flatMap(g=>g.t.flatMap(([c,q])=>[fichierDe(c),...q.split(' ')])));
  return new Set(L.some(c=>c!=='shared'&&!connus.has(c)&&!OUTILS[c])?[...L,'shared']:L)};
const choisis=(g,C)=>g.t.filter(([cmd,q])=>g.manuel?C.has(g.manuel):g.touche&&C.has('shared')?false:C.has('shared')||C.has(fichierDe(cmd))||q.split(' ').some(c=>c&&C.has(c))).map(x=>x[0]);

/* Lots de la CI : un test seul n'occupe que la moitié des cœurs d'une machine (il attend surtout des minuteries), il en passe donc FRONT à la fois ; ceux qui mesurent le temps
   ou qui sont capricieux (SEUL) passent d'abord, un par un. 18 machines : GitHub en donne 20 à la fois, les deux restantes pour les autres travaux (planches, résultat).
   Chaque test, du plus long au plus court, va à la machine la moins chargée ; durees.json vient de la CI, donc avec deux tests de front. */
const MACHINES=18,FRONT=2,INCONNU=90,SEUL=['audio.js','keys.js','menu-layout.js','manette.js','scene-musique.js','premier-lancement.js'];
const durees=()=>{try{return require('./durees.json')}catch(e){return{}}};
const seul=c=>SEUL.includes(fichierDe(c));
/* SAUF : les tests repris verts de la CI d'avant (--herite) */
const repris=()=>{try{return new Set(JSON.parse(process.env.SAUF||'[]'))}catch(e){return new Set()}};
function lots(C){const D=durees(),sauf=repris(),T=GROUPES.flatMap(g=>choisis(g,C)).filter(c=>!sauf.has(c)).map(c=>{const d=D[c]??INCONNU;return[c,seul(c)?d:d/FRONT,d]}).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1));
  if(!T.length)return[];
  const n=Math.max(1,Math.min(MACHINES,T.length,Math.ceil(T.reduce((s,[,p])=>s+p,0)/Math.max(...T.map(x=>x[2]),60)))),   /* au moins une : un seul test de 0 s laissait aucun lot */
    L=Array.from({length:n},()=>({s:0,t:[]}));
  for(const [c,p] of T){const l=L.reduce((a,b)=>b.s<a.s?b:a);l.s+=p;l.t.push(c)}
  return L.map(l=>l.t)}
/* ---------- relance partielle ----------
   Une CI de PR déjà passée vaut encore pour un test si, depuis, ni le jeu ni ce qui le joue n'a bougé : on compare l'arbre qu'elle a testé (sa base et sa tête fusionnées) à celui d'aujourd'hui.
   Au moindre doute, série complète. docs/decisions/2026-12-28-relance-partielle.md */
/* les tests qu'un fichier changé oblige à rejouer ; null : tous (jeu, outil des tests, CI, ou fichier que rien ne range) */
function rejouer(fichiers){const C=new Set(),plan=new Set(GROUPES.flatMap(g=>g.t.map(([c])=>fichierDe(c)))),
    requis=new Set(fs.readdirSync(__dirname).filter(f=>f.endsWith('.js')).flatMap(f=>[...fs.readFileSync(path.join(__dirname,f),'utf8').matchAll(/require\('\.\/([\w-]+?)(?:\.js)?'\)/g)].map(m=>m[1]+'.js')));
  for(const f of fichiers){let m;
    if(/^tools\/(modele-chapitre\/|nouveau_chapitre\.py)/.test(f))C.add('modele');
    else if(/^docs\/textes\//.test(f))C.add('textes');
    else if(f==='chapters/ch2-silent-bells/CH2-SPEC.md')C.add('ch2');
    else if(/\.md$/.test(f)||/^docs\//.test(f)||/^tools\//.test(f)&&!/^tools\/timings\//.test(f))continue;   // aucun test d'un lot ne les lit
    else if(/^tests\/references(\.json$|\/)/.test(f))C.add('references.js');
    else if(f==='tests/squelette-ecarts.json')C.add('squelette.js');
    else if((m=/^tests\/([\w-]+\.js)$/.exec(f))&&plan.has(m[1])&&!AIDES.includes(m[1])&&!requis.has(m[1]))C.add(m[1]);
    else return null}
  return C}
/* verts : ce que la CI d'avant a réussi (ou repris) ; on garde ceux que les fichiers changés ne touchent pas */
function garde(verts,fichiers){const C=rejouer(fichiers);if(!C)return[];const touche=new Set(GROUPES.flatMap(g=>choisis(g,C)));return verts.filter(c=>!touche.has(c))}
function herite(){const cp=require('child_process'),dit=t=>console.error('relance : '+t),{GITHUB_REPOSITORY:depot,BRANCHE:branche,GITHUB_RUN_ID:ici}=process.env,
    gh=u=>cp.execFileSync('gh',['api',`repos/${depot}/actions/${u}`],{maxBuffer:1<<28}).toString(),git=(...a)=>cp.execFileSync('git',a,{cwd:path.join(__dirname,'..'),maxBuffer:1<<28}).toString().trim();
  const avant=JSON.parse(gh(`workflows/tests.yml/runs?branch=${encodeURIComponent(branche)}&event=pull_request&per_page=30`)).workflow_runs
    .filter(r=>r.id<+ici&&r.head_repository&&r.head_repository.full_name===depot&&r.conclusion!=='skipped').sort((a,b)=>b.id-a.id)[0];
  if(!avant){dit('aucune CI avant celle-ci : série complète');return[]}
  if(!['success','failure'].includes(avant.conclusion)){dit(`CI ${avant.id} ${avant.conclusion||'pas finie'} : série complète`);return[]}
  const J=JSON.parse(gh(`runs/${avant.id}/jobs?per_page=100`)),plan=J.jobs.find(j=>j.name==='Lots à lancer');
  if(!plan||plan.conclusion!=='success'||J.jobs.length!==J.total_count||J.jobs.some(j=>!['success','failure','skipped'].includes(j.conclusion))){dit(`CI ${avant.id} incomplète : série complète`);return[]}
  /* un journal porte des codes de couleur : un gh récent refuse de le rendre sans cette option, un plus ancien ne la connaît pas */
  const journal=j=>{const u=`repos/${depot}/actions/jobs/${j.id}/logs`,lit=(...o)=>cp.execFileSync('gh',['api',...o,u],{maxBuffer:1<<28,stdio:['ignore','pipe','pipe']}).toString();try{return lit('--allow-escape-sequences')}catch(e){return lit()}},P=journal(plan),arbre=/^\S+Z TESTE ([0-9a-f]{40}) ([0-9a-f]{40})\s*$/m.exec(P),deja=/^\S+Z HERITE (\[.*\])\s*$/m.exec(P);
  if(!arbre||!deja){dit(`CI ${avant.id} sans trace de ce qu'elle a testé : série complète`);return[]}
  const verts=new Set(JSON.parse(deja[1]));for(const j of J.jobs)if(/^Lot \d+$/.test(j.name)&&j.conclusion!=='skipped')for(const m of journal(j).matchAll(/^\S+Z (?:##\[group\]|::group::)ok · (.+?) · \d+ s\s*$/gm))verts.add(m[1]);
  const fichiers=git('-c','core.quotepath=off','diff','--no-renames','--name-only',git('merge-tree','--write-tree',arbre[1],arbre[2]),'HEAD').split('\n').filter(Boolean);
  const sauf=garde([...verts],fichiers);
  dit(`depuis la CI ${avant.id}, ${fichiers.length} fichier(s) changé(s) : ${sauf.length?sauf.length+' test(s) verts repris':'série complète'} (${fichiers.slice(0,8).join(' ')}${fichiers.length>8?' …':''})`);return sauf}

function lance(cmd){return new Promise(ok=>{const t0=Date.now(),sortie=[];const p=spawn(process.execPath,cmd.split(' '),{cwd:__dirname});
  p.stdout.on('data',d=>sortie.push(d));p.stderr.on('data',d=>sortie.push(d));
  p.on('close',code=>ok({cmd,code,s:Math.round((Date.now()-t0)/1000),txt:Buffer.concat(sortie).toString()}))})}
async function passe(cmds,front=1){const ko=[];
  const file=async(L,n)=>{const reste=[...L];await Promise.all(Array.from({length:n},async()=>{for(let cmd;cmd=reste.shift();){const r=await lance(cmd);
    console.log(`::group::${r.code?'ÉCHEC':'ok'} · ${r.cmd} · ${r.s} s\n${r.txt}\n::endgroup::`);if(r.code)ko.push(r)}}))};
  if(front>1){await file(cmds.filter(seul),1);await file(cmds.filter(c=>!seul(c)),front)}else await file(cmds,1);
  for(const r of ko)console.log(`\n::error::${r.cmd} (code ${r.code})\n${r.txt.split('\n').slice(-40).join('\n')}`);
  return ko.length?1:0}
function groupe(nom,C){const g=GROUPES.find(g=>g.nom===nom);if(!g)throw new Error('groupe inconnu : '+nom);return passe(choisis(g,C))}
function note(journal){const D=durees(),vu={};for(const m of journal.matchAll(/(?:ok|ÉCHEC) · (.+?) · (\d+) s\b/g))if(m[0].startsWith('ok'))vu[m[1]]=Math.max(vu[m[1]]||0,+m[2]);
  Object.assign(D,vu);fs.writeFileSync(path.join(__dirname,'durees.json'),JSON.stringify(Object.fromEntries(Object.entries(D).sort()),null,0).replace(/,"/g,',\n"')+'\n');
  console.log(Object.keys(vu).length+' durées notées');return 0}
function verif(){const errs=[],plan=new Set(GROUPES.flatMap(g=>g.t.map(([c])=>fichierDe(c)))),la=fs.readdirSync(__dirname).filter(f=>f.endsWith('.js'));
  for(const f of la)if(!plan.has(f)&&!AIDES.includes(f)&&!OUTILS[f])errs.push(f+' : ni dans le plan, ni dans OUTILS (tests/plan.js)');
  for(const f of [...plan,...AIDES,...Object.keys(OUTILS)])if(!fs.existsSync(path.join(__dirname,f)))errs.push(f+' : cité par le plan, absent');
  for(const c of fs.readdirSync(path.join(__dirname,'../chapters'))){const id=c.slice(0,3);if(/^ch\d$/.test(id)&&!GROUPES.some(g=>g.t.some(([,q])=>q.split(' ').includes(id))))errs.push(c+' : aucun test dans le plan');
    if(/^ch\d$/.test(id)&&!GROUPES.some(g=>g.t.some(([t])=>t==='tenirs.js '+id)))errs.push(c+' : « tenirs.js '+id+' » absent du plan (docs/GRAMMAIRE-SORTS.md, contrôle automatique)')}
  console.log('errs',errs);return errs.length?1:0}

module.exports={rejouer,garde,cibles};
if(require.main===module)(async()=>{const [quoi,a,b]=process.argv.slice(2);
  if(quoi==='--cibles')console.log(cibles(fs.readFileSync(0,'utf8').split('\n').filter(Boolean)).join(' '));
  else if(quoi==='--lots')console.log(JSON.stringify(lots(lus(a||'')).map((_,i)=>i+1)));
  else if(quoi==='--lot'){const l=lots(lus(b||'shared'))[a-1];if(!l)throw new Error('lot inconnu : '+a);process.exitCode=await passe(l,FRONT)}
  else if(quoi==='--herite'){let s=[];try{s=herite()}catch(e){console.error('relance : impossible ('+e.message.split('\n')[0]+') : série complète')}console.log(JSON.stringify(s))}
  else if(quoi==='--durees')process.exitCode=note(fs.readFileSync(0,'utf8'));
  else if(quoi==='--lance')process.exitCode=await groupe(a,lus(b||'shared'));
  else if(quoi==='--verif')process.exitCode=verif();
  else{console.log('voir l\'en-tête de tests/plan.js');process.exitCode=2}})();
