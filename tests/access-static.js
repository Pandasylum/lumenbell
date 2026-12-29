// Un futur sort n'oublie pas une option d'accessibilité (shared/js/05-access.js). Lecture des sources seule, sans navigateur.
//   node access-static.js           -> sortie attendue : errs []
//   node access-static.js --write   -> note les tremblements d'objet acceptés (tests/access-static.json), après les avoir relus un par un
// 1. secousses : un décalage à haute fréquence sur une ligne sans le réglage (ni variable qui le porte) est nouveau -> échec ;
// 2. éclairs : un voile clair sur tout l'écran, d'opacité variable, passe par LB.access.voile() ; la foudre passe par LB.matiere (adoucie à la source) ;
// 3. deux appuis : chaque chapitre dit à LB.input ce qui se tient (le Chapitre I n'a aucun tenir) ; la cour d'entraînement a son verrou ;
// 4. aide visuelle : chaque chapitre dessine la frise commune. Daltonien : dôme et flèche sont des pièces communes (LB.drawDome, LB.tenir, LB.flecheRoche).
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..'),BASE=path.join(__dirname,'access-static.json'),errs=[];
const liste=d=>fs.existsSync(path.join(ROOT,d))?fs.readdirSync(path.join(ROOT,d)).filter(f=>f.endsWith('.js')).sort().map(f=>d+'/'+f):[];
const CH=fs.readdirSync(path.join(ROOT,'chapters')).filter(c=>fs.existsSync(path.join(ROOT,'chapters',c,'src/js')));
const FICHIERS=[...liste('shared/js'),...CH.flatMap(c=>liste('chapters/'+c+'/src/js')),...liste('site/src/js')];
const lis=f=>fs.readFileSync(path.join(ROOT,f),'utf8');

/* 1 */
const TREMBLE=/translate\([^;]{0,90}?(?:Math\.(?:sin|cos|random)|\b(?:sin|cos|Sn|Cs|rand)\()\(?[^;()]{0,24}(?:\*\s*[0-9]{2,3}\b|\))[^;]{0,50}/g;
const PORTE=/access\.get\('shake'\)|bouge5\(\)|\bsh\b|if\(sh[)&]|\bsh\*/;
const vus=[];for(const f of FICHIERS)for(const l of lis(f).split('\n'))if(!PORTE.test(l))for(const m of l.match(TREMBLE)||[])vus.push(f+' :: '+m);
/* 2 */
const CLAIR=s=>[...s.matchAll(/rgba?\((\d+),(\d+),(\d+)|#([0-9a-f]{6})\b/gi)].some(([,r,g,b,h])=>(h?[0,2,4].reduce((n,i)=>n+parseInt(h.slice(i,i+2),16),0):+r+ +g+ +b)>600);
const PLEIN=/(globalAlpha\*?=[^;]{0,70};[^{}]{0,60}?)?fillStyle=(`[^`]{0,90}`|'[^;]{0,90}?);?[^{};]{0,20};?fillRect\(([^;]*)\)/g;
for(const f of FICHIERS)lis(f).split('\n').forEach((l,i)=>{for(const m of l.matchAll(PLEIN)){const [tout,alpha,style,args]=m;
  if(!/\bW\b|^(960|800|1[0-9]{3})/.test((args.split(',')[2]||'').trim())||!(alpha||/\$\{|'\+/.test(style))||!CLAIR(style))continue;
  if(!/voile\(\)|\brm\(\)|\bfl\b/.test(l))vus.push('éclair :: '+f+' :: '+tout.slice(0,110))}});
if(process.argv.includes('--write')){fs.writeFileSync(BASE,JSON.stringify(vus.sort(),null,1)+'\n');console.log(vus.length,'notés')}
else{const reste=JSON.parse(fs.readFileSync(BASE,'utf8'));for(const v of vus){const i=reste.indexOf(v);if(i>=0)reste.splice(i,1);else errs.push('réglage oublié ? '+v.slice(0,160)+" (écran : LB.access.get('shake') ou LB.access.voile() ; objet seul : --write)")}}

if(!/al=o\.al\*LB\.access\.foudre\(\)/.test(lis('shared/js/29-matiere-foudre.js')))errs.push('foudre : LB.matiere.foudre ne suit plus « Éclairs réduits »');

/* 3 et 4 */
for(const c of CH){const s=liste('chapters/'+c+'/src/js').map(lis).join('\n');
  if(!/LB\.cue\.track\(/.test(s))errs.push(c+' : aide visuelle, la frise (LB.cue.track) n’est jamais dessinée');
  if(c!=='ch1-ember-bridge'&&!/LB\.input\.bind\(\{[^\n]*tenue/.test(s))errs.push(c+' : deux appuis, LB.input.bind sans tenu / tenue')}
if(!/J\.verrou=LB\.access\.get\('deux'\)/.test(lis('site/src/js/09-cour-jeu.js')))errs.push('cour d’entraînement : deux appuis oublié');
console.log('errs',JSON.stringify(errs,null,1));process.exitCode=errs.length?1:0;
