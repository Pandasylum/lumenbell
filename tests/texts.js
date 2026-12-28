// Textes des chapitres, sans navigateur : node tests/texts.js ch1|ch2|ch3|ch4|ch5|commun [--write]. Sortie attendue : errs []
// 1. definition _(en, fr) commune (shared/js/08-lang.js) reprise par le chapitre ;
// 2. liste de reference docs/textes/chN.md : tous les appels _(en, fr) (et cartons {d, en, fr}) de site/chN/index.html,
//    dans l'ordre du script, doivent redonner exactement ce fichier. Apres un changement de texte voulu :
//    node tests/texts.js chN --write, relire le diff, committer avec la source ;
//    `commun` = les appels LB._(en, fr) du code partage (shared/), lus dans site/ch1 (identiques dans les trois chapitres) ;
// 3. FR et EN identiques en structure (chaine vide des deux cotes ou d'aucun, meme nombre de phrases,
//    de « · » et de « … », meme ponctuation finale) ;
// 4. Chapitre II seulement, cahier des charges (chapters/ch2-silent-bells/CH2-SPEC.md) : chaque texte valide (intro, panneaux, forme II, outro),
//    chaque titre de phase et chaque nom de boss est un appel _(en, fr) du dist, mot pour mot ; les textes « À supprimer » et
//    les anciens noms (galerie, fonderie, lac gele, Ember Bridge · Chapitre II, modes d'emploi...) n'apparaissent plus.
// 5. Chapitre IV, tant que ses phases II, III et ses films ne sont pas codés : docs/textes/ch4.md est la liste validée par Kevin, écrite à la main ; tout texte du jeu doit y être, mot pour mot (jamais de --write).
const fs=require('fs'),path=require('path');const {ROOT,script,calls,lit,specTexts}=require('./ch2-lib');
const CH=process.argv[2];
if(!['ch1','ch2','ch3','ch4','ch5','ch6','ch7','commun'].includes(CH)){console.log('usage : node tests/texts.js ch1|ch2|ch3|ch4|ch5|ch6|ch7|commun [--write]');process.exit(2)}
const DIST=process.env.CH2_DIST&&CH==='ch2'?process.env.CH2_DIST:path.join(ROOT,'site',CH==='commun'?'ch1':CH,'index.html');
const REF=path.join(ROOT,'docs/textes',CH+'.md');
const TITLE=CH==='commun'?'du code partagé (tous les chapitres)':'du Chapitre '+{ch1:'I',ch2:'II',ch3:'III',ch4:'IV',ch5:'V',ch6:'VI',ch7:'VII'}[CH];
const errs=[];
const code=script(fs.readFileSync(DIST,'utf8'));
// _(en, fr) commune a la serie (shared/js/08-lang.js), reprise par le chapitre
if(!/LB\._=\(en,fr\)=>LB\.elle\(LB\.lang\.cur==='fr'\?fr:en\);/.test(code)||!/const _=LB\._;/.test(code))errs.push('definition _(en,fr) absente du dist');
// appels _(en, fr) + cartons {d, en, fr} (duree en secondes), dans l'ordre du script
const Q="(?:'(?:[^'\\\\\\n]|\\\\.)*'|\"(?:[^\"\\\\\\n]|\\\\.)*\"|`(?:[^`\\\\]|\\\\.)*`)";
const SC=new RegExp('\\{[^{}]*?\\bd:\\s*([\\d.]+)[^{}]*?\\ben:\\s*('+Q+')\\s*,\\s*fr:\\s*('+Q+')[^{}]*?\\}','g');
// LB._(...) = code partage : liste a part (commun), hors des listes de chapitre
const SHARED=at=>code.startsWith('LB._(',at-3);
const C=calls(code.replace(/LB\._\(/g,'   _(')).filter(c=>(CH==='commun')===SHARED(c.at));
for(const c of C)if(c.args.length!==2)errs.push('appel a '+c.args.length+' arguments: '+code.slice(c.at,c.at+60));
const rows=C.map(c=>({at:c.at,args:c.args,d:''}));
if(CH!=='commun')for(const m of code.matchAll(SC))rows.push({at:m.index,args:[m[2],m[3]],d:m[1]});
// Chapitre III : les legendes d'intro et d'outro (berceuse comprise) sont des couples [anglais, francais] de la table CAP (80-cine.js), pas des appels _()
if(CH==='ch3'){const m=code.match(/const CAP=(\{[\s\S]*?\]\]\});/);
 if(!m)errs.push('table CAP (legendes des films) introuvable');
 else Object.values(Function('return '+m[1])()).flat().forEach((c,i)=>{if(c[0]||c[1])rows.push({at:m.index+i/1000,args:[JSON.stringify(c[0]),JSON.stringify(c[1])],d:''})})}
rows.sort((a,b)=>a.at-b.at);
// 6. la Veilleuse : chaque « avant » de LB.elle.mots (03-veilleuse.js du chapitre) est un texte du jeu, mot pour mot ; sinon il resterait au masculin sans que rien le dise.
//    Un texte neuf qui parle du héros (il, lui, « Touché ») demande sa ligne dans ce fichier : le test ne peut pas le deviner.
let nElle=0;if(CH!=='commun'){const T=new Set(rows.flatMap(c=>c.args.map(lit)));for(const m of code.matchAll(/LB\.elle\.mots\((\[\[[\s\S]*?\]\])\);/g))for(const [a,b] of JSON.parse(m[1])){nElle++;if(!T.has(a)&&!code.includes("'"+a+"'")&&!code.includes('"'+a+'"'))errs.push('LB.elle.mots : texte absent du jeu '+JSON.stringify(a));if(a===b)errs.push('LB.elle.mots : rien ne change dans '+JSON.stringify(a))}}
const cell=a=>{const v=lit(a);return v===null?'`'+a.replace(/`/g,"'")+'`':v===''?'*(vide)*':v.replace(/\|/g,'\\|').replace(/\n/g,' ')};
const md='# Textes '+TITLE+' (EN / FR)\n\n'+
 'Genere par `node tests/texts.js '+CH+' --write` depuis `site/'+(CH==='commun'?'ch1':CH)+'/index.html` : tous les appels `_(en, fr)`'+(CH==='ch1'?' et les cartons `{d, en, fr}` (durée en secondes, après le numéro)':'')+(CH==='ch3'?' et les légendes des films (table `CAP`)':'')+', dans l\'ordre du script. '+
 '`node tests/texts.js '+CH+'` echoue si le jeu ne redonne pas exactement ce fichier. Texte en `code` : argument calcule (pas une chaine simple). '+
 'Les onomatopees (identiques dans les deux langues) ne passent pas par `_()`.\n\n'+
 '| # | Anglais | Français |\n|---|---|---|\n'+rows.map((c,i)=>'| '+(i+1)+(c.d?' ('+c.d+' s)':'')+' | '+cell(c.args[0])+' | '+cell(c.args[1])+' |').join('\n')+'\n';
if(CH==='ch4'){const ref=fs.readFileSync(REF,'utf8'),V=new Set([...ref.matchAll(/^\| \d+ \| (.*?) \| (.*?) \|$/gm)].map(m=>m[1]+'¦'+m[2])),MODELE=new Set(['Trial by Frost¦Épreuve du givre','Chapter¦Chapitre']);   // MODELE : nom de l'épreuve proposé à Kevin
 for(const c of ['ch1','ch2','ch3'])for(const m of fs.readFileSync(path.join(ROOT,'docs/textes',c+'.md'),'utf8').matchAll(/^\| \d+ \| (.*?) \| (.*?) \|$/gm))V.add(m[1]+'¦'+m[2]);   // boutons et bilans : les mots des autres chapitres
 for(const c of rows){const a=lit(c.args[0]),b=lit(c.args[1]);if(a===null||b===null||!a.trim())continue;const k=a.trim()+'¦'+b.trim();if(!V.has(k)&&!MODELE.has(k))errs.push('texte absent de la liste validée : '+JSON.stringify([a,b]))}}
else if(process.argv.includes('--write')){fs.mkdirSync(path.dirname(REF),{recursive:true});fs.writeFileSync(REF,md);console.log('ecrit',path.relative(ROOT,REF),rows.length,'couples')}
else{const ref=fs.existsSync(REF)?fs.readFileSync(REF,'utf8'):'';
 if(ref!==md){const a=ref.split('\n'),b=md.split('\n');let n=0;
  for(let i=0;i<Math.max(a.length,b.length)&&n<12;i++)if(a[i]!==b[i]){errs.push(CH+'.md ligne '+(i+1)+': attendu '+JSON.stringify(a[i])+' ; dist '+JSON.stringify(b[i]));n++}}}
// structure FR / EN
const shape=s=>{const t=s.replace(/[\s  »”"']+$/,'');return{empty:!s.trim(),dots:(s.match(/·/g)||[]).length,ell:(s.match(/…|\.\.\./g)||[]).length,
 sent:(t.match(/[.!?…](?=\s|$)/g)||[]).length,end:(t.match(/[.!?…:]$/)||[''])[0]}};
// phrases validées par Kevin dont l'anglais lie deux phrases françaises (docs/decisions)
const LIBRES=['No map showed this tower, yet all the others stood around it.'];
let nLit=0;
for(const c of rows){const en=lit(c.args[0]),fr=lit(c.args[1]);if(en===null||fr===null)continue;nLit++;
 const a=shape(en),b=shape(fr);
 for(const k of CH==='ch4'||CH==='ch5'||LIBRES.includes(en)?['empty','dots','ell','end']:['empty','dots','ell','sent','end'])if(a[k]!==b[k]){errs.push('structure ('+k+'): '+JSON.stringify(en)+' / '+JSON.stringify(fr));break}}
// cahier des charges (Chapitre II seulement)
if(CH==='ch2'){const sp=specTexts(),have=new Set(rows.map(c=>JSON.stringify([lit(c.args[0]),lit(c.args[1])])));
 const need=[...sp.pairs,...sp.titles,...sp.bosses];
 for(const pr of need)if(!have.has(JSON.stringify(pr)))errs.push('cahier des charges : couple absent '+JSON.stringify(pr));
 const OLD=[...sp.removed,"n’est plus le Roi","no longer the King",'Silence the toll','Do not trust your eyes','Put out the beacon',
  'galerie','Gallery','fonderie','Foundry','lac gelé','Frozen Lake','marais','marsh','Marsh of Bells','bâton','staff','Ember Bridge',
  'fondu leurs cloches','melted their bells','Le bouton','The button','MAINTIENS','TOUCHE ','HOLD the','TAP ','Mêmes commandes','Same controls',
  'Forme II','Form II','Les étoiles se rallument','stars shine again','Respire, observe','read the tells'];
 // tout en capitales (MAINTIENS, TAP...) : casse exacte ; sinon sans tenir compte de la casse
 const has=(v,o)=>o===o.toUpperCase()?v.includes(o):v.toLowerCase().includes(o.toLowerCase());
 const html=fs.readFileSync(DIST,'utf8'),page=html.slice(html.indexOf('<body>'),html.indexOf('<script>'));
 for(const c of rows)for(const a of c.args){const v=lit(a);if(v===null)continue;for(const o of OLD)if(has(v,o))errs.push('texte retire encore present ('+o+') : '+JSON.stringify(v))}
 for(const o of OLD)if(has(page.replace(/<[^>]*>/g,' '),o))errs.push('texte retire encore present dans la page ('+o+')');
 console.log('cahier des charges :',sp.pairs.length,'textes,',sp.titles.length,'titres,',sp.bosses.length,'noms ;',OLD.length,'textes retires controles')}
console.log(CH,'couples',rows.length,'dont',nLit,'litteraux ;',nElle,'accords ; reference',path.relative(ROOT,REF));
console.log('errs',errs);process.exitCode=errs.length?1:0;
