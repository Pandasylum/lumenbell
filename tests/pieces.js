// Pièces validées et pièces communes : une seule façon de dessiner chaque chose. Statique, sans navigateur (job « site » de tests.yml).
//   node pieces.js              -> échoue si un dessin refait une pièce du catalogue, ou si un chapitre contourne une pièce commune
//   node pieces.js --liste      -> le catalogue et les dessins locaux connus, par famille
//   node pieces.js --update     -> baisse les plafonds quand des copies ont disparu ; refuse de les monter
// Un dessin du catalogue s'écrit fichier#fonction, ou fichier seul s'il ne contient que cela ; « attend » : la PR qui doit l'apporter.
// Données : tests/pieces.json. Page à lire : docs/catalogue/README.md. Rien de ce qui existe n'est corrigé ici : les écarts connus sont comptés, seuls les neufs échouent.
// 1. familles   : une fonction neuve qui porte le nom d'une pièce (pilier, chaîne, feu…) et qui dessine. Au jeu : toutes les familles. Aux sources des planches : les matières et les fers (une planche a le droit de proposer un bâtiment).
// 2. feu        : trois couleurs de feu à la suite (sombre, orange, jaune), quel que soit le nom donné à la fonction.
// 3. cerne      : le même tracé repassé, d'abord large et noir, puis plus fin et clair : le contour noir refusé par Kevin.
// 4. commun     : chaque pièce de shared/ est employée par tous les chapitres, sauf ceux que la table cite ; une pièce neuve s'y inscrit. Un chapitre neuf doit employer tout ce que la moitié des autres emploient.
// 5. contourne  : les façons connues de passer à côté d'une pièce commune, comptées par chapitre.
// Pas vu : une copie sous un nom sans rapport et sans couleurs de feu, un tracé dont la couleur est calculée, et si le dessin est beau.
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),BASE=path.join(__dirname,'pieces.json');
/* le code sans ses commentaires, lignes gardées */
const nu=s=>s.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/(^|[\s;{}])\/\/[^\n]*/g,'$1');
/* fonctions nommées d'un fichier : [{n, l, b}] nom, ligne, corps */
function fonctions(s){const L=[],re=/(?:\bfunction\s+([A-Za-z_$][\w$]*)\s*\(|(?:^|[\s,;{(])([A-Za-z_$][\w$]*)\s*[=:]\s*(?:function\s*\(|(?:\([^()]*(?:\([^()]*\)[^()]*)*\)|[A-Za-z_$][\w$]*)\s*=>)|(?:^|[\n,{])\s*([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*(?=\{))/g;let m;
  while(m=re.exec(s)){const n=m[1]||m[2]||m[3];if(/^(if|for|while|switch|catch|function|return)$/.test(n))continue;let i=re.lastIndex;
    if(m[1]||/function\s*\($/.test(m[0])){let d=1;while(i<s.length&&d){if(s[i]==='(')d++;else if(s[i]===')')d--;i++}}
    while(/\s/.test(s[i]))i++;const a=i;let d=0,q=null;const bloc=s[i]==='{';
    for(;i<s.length;i++){const c=s[i];if(q){if(c==='\\')i++;else if(c===q)q=null;continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}
      if('([{'.includes(c))d++;else if(')]}'.includes(c)){if(--d<0)break;if(!d&&bloc){i++;break}}else if(!d&&(c===','||c===';'))break}
    L.push({n,l:s.slice(0,m.index).split('\n').length+(/^\n/.test(m[0])?1:0),b:s.slice(a,i)})}
  return L}
const DESSINE=/\.(fill|stroke|drawImage|beginPath|fillRect)\(|\btrait\(|\bpoly\(/;
/* familles : racines des noms, en français et en anglais. Le nom commence par la racine ou la porte après une minuscule : chaine, chaineT, grosseChaine ; jamais porter, tourne, feuille */
const FAM={pilier:'piliers?|colonnes?|pilastres?|pillar|column',arc:'arches?|arcades?|voutes?|ogives?|vault',tour:'tour|tourelle|donjon|tower',porte:'portes?|portail|vantaux|vantail|battants?|gate|door',escalier:'escaliers?|marches|stairs?',
  fers:'chaines?|maillons?|anneaux?|crochets?|ferrures?|menottes?|cadenas|boulet|chains?|links?|hook|shackle',feu:'flammes?|feux?|fournaise|brasier|foyer|torche|flames?|fire',explosion:'explosions?|explose|deflagration|boom|blast',
  vague:'vagues?|deferlante|waves?',givre:'givre|glaces?|glacons?|cristal|cristaux|ice|frost',ronce:'ronces?|lianes?|epines|vines?|thorns?',foudre:'eclairs?|foudre|lightning|bolt',vortex:'vortex|tourbillon',plaie:'plaies?|blessures?|wounds?',mains:'mains?|poings?|doigts|hands?|fist'};
const MATIERES=['fers','feu','explosion','vague','givre','ronce','foudre','vortex'];
const RE={};for(const [k,v] of Object.entries(FAM)){const maj=v.split('|').map(x=>x[0].toUpperCase()+x.slice(1)).join('|');RE[k]=new RegExp(`^(?:${v})(?:[A-Z0-9_]\\w*)?$|(?:^|[a-z0-9_])(?:${maj})(?:[A-Z0-9_]\\w*)?$`)}
const famille=n=>Object.keys(RE).find(k=>RE[k].test(n));
/* rampe de feu : trois couleurs chaudes qui se suivent, dont une sombre, une orange et une jaune */
const COUL=/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b|\[\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\]|rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/g;
const ton=([r,g,b])=>r<g||g<b-12||r-b<60?null:r>=88&&r<=200&&g<r*.42?'sombre':r>195&&g>=r*.32&&g<r*.66&&b<g*.75?'orange':r>225&&g>=r*.66&&g<r*.95&&b<g*.85?'jaune':null;
function rampes(s){const T=[];for(const m of s.matchAll(COUL)){const c=m[1]?(m[1].length===3?[...m[1]].map(x=>parseInt(x+x,16)):[0,2,4].map(i=>parseInt(m[1].substr(i,2),16))):[+(m[2]||m[5]),+(m[3]||m[6]),+(m[4]||m[7])];const t=ton(c);if(t)T.push([m.index,t])}
  let n=0;for(let i=0;i<T.length;i++){const F=T.filter(([p])=>p>=T[i][0]&&p<T[i][0]+260);if(new Set(F.map(x=>x[1])).size===3){n++;i+=F.length-1}}return n}
/* cerne : couleur sombre écrite dans le code, trait large, puis le même tracé repassé plus clair et plus fin */
const clair=e=>{let m;if(m=/^T\(\s*['"]\w+['"]\s*,\s*([\d.]+)/.exec(e))return+m[1];if(m=/^['"]#([0-9a-fA-F]{3,6})['"]/.exec(e)){const h=m[1].length===3?[...m[1]].map(x=>x+x).join(''):m[1];return(.3*parseInt(h.slice(0,2),16)+.59*parseInt(h.slice(2,4),16)+.11*parseInt(h.slice(4,6),16))/255}
  if(m=/^['"]rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/.exec(e))return m[4]!=null&&+m[4]<.6?null:(.3*m[1]+.59*m[2]+.11*m[3])/255;return null};
function cernes(b){let n=0,sty=null,w=1,avant=null;
  for(const m of b.matchAll(/strokeStyle\s*=\s*([^;]+)|lineWidth\s*=\s*([\d.]+)|\.(beginPath|stroke|restore)\(/g)){if(m[1])sty=clair(m[1].trim());else if(m[2])w=+m[2];else if(m[3]==='beginPath')avant=null;
    else if(m[3]==='stroke'){if(avant&&sty!=null&&avant.c<=.14&&sty-avant.c>=.18&&w<avant.w)n++;avant=sty==null?null:{c:sty,w}}}
  for(const m of b.matchAll(/of\s*\[\[\s*([\d.]+)\s*,\s*([\d.]+)[^\]]*\]\s*,\s*\[\s*([\d.]+)\s*,\s*([\d.]+)/g))if(+m[2]<=.14&&+m[4]-m[2]>=.18&&+m[3]<+m[1]&&+m[1]>1&&/strokeStyle/.test(b.slice(m.index,m.index+400)))n++;
  return n}
/* tube doré : une bande repassée d'un reflet clair continu, plus mince, décalé vers le haut ; boule : un rond, puis un point tout clair dessus */
const TUBE=/\.map\([^;]{0,60}-\s*w\s*\*\s*\.\d+\]\)\s*,[^;]{0,60}\+\s*\.\d+\)\s*,\s*w\s*\*\s*\.\d+|\.arc\([^)]*\);\s*\w+\.fill\(\);\s*\w+\.fillStyle\s*=\s*\w+\([^;)]*,\s*1\);\s*\w+\.fillRect\(/g,tubes=s=>(s.match(TUBE)||[]).length;
const lit=f=>nu(fs.readFileSync(path.join(ROOT,f),'utf8'));
const jsDe=d=>{const D=path.join(ROOT,d);return fs.existsSync(D)?fs.readdirSync(D).filter(f=>f.endsWith('.js')).sort().map(f=>d+'/'+f):[]};
const chapitres=()=>fs.readdirSync(path.join(ROOT,'chapters')).filter(c=>/^ch\d-/.test(c)).map(c=>[c.slice(0,3),`chapters/${c}/src/js`]);
/* un accord : {date, mots, decision}, et les mots se lisent bien dans la décision */
const cite=a=>!!(a&&a.mots&&a.decision&&fs.existsSync(path.join(ROOT,a.decision))&&fs.readFileSync(path.join(ROOT,a.decision),'utf8').replace(/\s+/g,' ').toLowerCase().includes(a.mots.toLowerCase()));
/* ce que le code contient aujourd'hui : dessins {fichier ou dossier de planche:{famille:n}}, feu, cerne ; les pièces du catalogue ne comptent pas */
function releve(J){const D={},feu={},cerne={},tube={},ou={},cat=new Set([...Object.values(J.catalogue).flatMap(p=>p.dessin),...Object.keys(J.neuves||{})]),source=new Set([...cat].map(x=>x.split('#')[0]));
  const jeu=[...chapitres().flatMap(([,d])=>jsDe(d)),...jsDe('shared/js'),...jsDe('site/src/js')],pl=fs.readdirSync(path.join(ROOT,'docs/planches')).filter(d=>/^src-/.test(d)).flatMap(d=>jsDe('docs/planches/'+d).map(f=>[f,'docs/planches/'+d]));
  for(const [f,k] of [...jeu.map(f=>[f,f]),...pl]){const s=lit(f),planche=k!==f,tb=tubes(s);if(tb)tube[k]=(tube[k]||0)+tb;
    if(cat.has(f))continue;for(const x of fonctions(s)){const fam=famille(x.n),id=f+'#'+x.n;const c=cernes(x.b);if(c){const ici=fonctions(x.b).reduce((a,y)=>a+cernes(y.b),0),n=Math.max(0,c-ici);if(n&&!cat.has(id)){cerne[k]=(cerne[k]||0)+n;(ou['cerne '+k]=ou['cerne '+k]||[]).push(`${x.n}:${x.l}`)}}
      if(!fam||cat.has(id)||planche&&!MATIERES.includes(fam)||x.b.length<=120||!DESSINE.test(x.b))continue;(D[k]=D[k]||{})[fam]=(D[k][fam]||0)+1;(ou[fam+' '+k]=ou[fam+' '+k]||[]).push(`${x.n} (${f.split('/').pop()}:${x.l})`)}
    const r=source.has(f)||/\bLB\.matiere\b/.test(s)?0:rampes(s);   /* qui emploie la matière commune lui donne ses couleurs */
    if(r)feu[k]=(feu[k]||0)+r}
  return{dessins:D,feu,cerne,tube,ou}}
/* pièces communes : LB.nom défini dans shared/, employé par LB.nom ou const {nom}=LB */
function commun(){const S=jsDe('shared/js').map(lit).join('\n'),API=[...new Set([...S.matchAll(/\bLB\.([a-z]\w*)\s*=(?!=)/g)].map(m=>m[1]))].sort(),C=Object.fromEntries(chapitres().map(([id,d])=>[id,jsDe(d).map(lit).join('\n')])),sans={};
  for(const a of API){const r=new RegExp(`\\bLB\\.${a}\\b|\\{[^{}]*\\b${a}\\b[^{}]*\\}\\s*=\\s*LB\\b`);sans[a]=Object.keys(C).filter(c=>!r.test(C[c]))}
  return{sans,C}}
function controle(J){const errs=[],bas=[],note=[],R=releve(J);
  for(const [k,p] of Object.entries(J.catalogue)){if(!cite(p.accord))errs.push(`catalogue, ${k} : les mots de Kevin ne sont pas dans la décision citée`);if(p.image&&!fs.existsSync(path.join(ROOT,p.image)))errs.push(`catalogue, ${k} : image ${p.image} absente`);
    for(const d of p.dessin){const [f,n]=d.split('#');if(!fs.existsSync(path.join(ROOT,f))||n&&!new RegExp(`\\b${n}\\b`).test(lit(f)))(p.attend?note:errs).push(`catalogue, ${k} : ${d} ${p.attend?'pas encore là ('+p.attend+')':"n'existe plus"}`)}}
  for(const [d,a] of Object.entries(J.neuves||{}))if(!cite(a))errs.push(`neuves, ${d} : les mots de Kevin ne sont pas dans ${a.decision}`);
  const plafond=(quoi,nous,eux,dit)=>{for(const [k,n] of Object.entries(nous)){const m=(eux||{})[k]||0;if(n>m)errs.push(dit(k,n,m));else if(n<m)bas.push(quoi+' '+k)}for(const k of Object.keys(eux||{}))if(!(k in nous))bas.push(quoi+' '+k)};
  for(const fam of Object.keys(FAM)){const de=X=>Object.fromEntries(Object.entries(X||{}).filter(([,v])=>v[fam]).map(([k,v])=>[k,v[fam]])),piece=Object.entries(J.catalogue).filter(([,p])=>p.famille===fam);
    plafond(fam,de(R.dessins),de(J.dessins),(k,n,m)=>`${k} : ${n} dessin(s) « ${fam} » (connus : ${m}) : ${R.ou[fam+' '+k].join(', ')}. ${piece.length?'Reprendre '+piece.map(([,p])=>p.dessin.join(', ')).join(' ou '):'Reprendre le dessin du chapitre voisin'} (docs/catalogue/README.md), ou inscrire le dessin neuf dans « neuves » avec les mots de Kevin`)}
  plafond('feu',R.feu,J.feu,(k,n,m)=>`${k} : ${n} rampe(s) de feu écrite(s) sur place (connues : ${m}). Tout le feu du jeu a un seul dessin : docs/catalogue/README.md`);
  plafond('cerne',R.cerne,J.cerne,(k,n,m)=>`${k} : ${n} tracé(s) cerné(s) de noir (connus : ${m}) : ${R.ou['cerne '+k].join(', ')}. Pas de contour noir : la matière fait le bord (docs/DA-REGLES.md)`);
  plafond('tube',R.tube,J.tube,(k,n,m)=>`${k} : ${n} tube(s) ou boule(s) dorés (connus : ${m}). La dorure a un seul dessin : LB.laiton (shared/js/33-laiton.js), filet et clous prennent les mêmes arguments (docs/DA-REGLES.md)`);
  const {sans,C}=commun();
  for(const [a,L] of Object.entries(sans)){const c=J.commun[a];if(c==null){errs.push(`LB.${a} : pièce commune neuve, à inscrire dans « commun » (tests/pieces.json) avec les chapitres qui ne s'en servent pas${L.length?' (aujourd\'hui : '+L.join(' ')+')':''}`);continue}
    const eux=c.split(' ').filter(Boolean);for(const x of L)if(c!=='interne'&&!eux.includes(x)&&(J.chapitres.includes(x)||eux.length<=J.chapitres.length/2))errs.push(`${x} : n'emploie pas LB.${a}, que les autres emploient. La brancher, ou écrire pourquoi dans tests/pieces.json`);
    if(c!=='interne'&&c&&eux.some(x=>!L.includes(x)))bas.push('commun '+a)}
  for(const a of Object.keys(J.commun))if(!(a in sans))bas.push('commun '+a);
  C.hub=jsDe('site/src/js').map(lit).join('\n');
  for(const r of J.contourne){const re=new RegExp(r.motif,'g');for(const c of Object.keys(C)){if(r.pas&&r.pas.includes(c))continue;const n=(C[c].match(re)||[]).length,m=(r.connus||{})[c];
      if(r.doit){if(!n&&m==null)errs.push(`${c} : ${r.dit}`);else if(n&&m!=null)bas.push('contourne '+c)}else if(n>(m??r.max??0))errs.push(`${c} : ${r.dit} (${n}, connus : ${m??r.max??0})`);else if(m!=null&&n<m)bas.push('contourne '+c)}}
  return{errs,bas,note,R,sans}}
module.exports={cite,nu,fonctions,famille,rampes,cernes,tubes,releve,commun,controle,FAM,MATIERES};
if(require.main===module){const a=process.argv[2],J=JSON.parse(fs.readFileSync(BASE,'utf8')),t=Date.now(),{errs,bas,note,R,sans}=controle(J);
  if(a==='--liste'){for(const [k,p] of Object.entries(J.catalogue))console.log(`${k} (${p.famille}) : ${p.dessin.join(', ')}`);for(const [k,l] of Object.entries(R.ou).sort())console.log('  '+k+' : '+l.join(', '))}
  else if(a==='--init'&&!J.dessins){Object.assign(J,{dessins:R.dessins,feu:R.feu,cerne:R.cerne,tube:R.tube});for(const [k,L] of Object.entries(sans))if(J.commun[k]==null)J.commun[k]=L.length===chapitres().length?'interne':L.join(' ');fs.writeFileSync(BASE,JSON.stringify(J,null,1)+'\n')}
  else if(a==='--update'&&!errs.length){const bas2=(eux,nous)=>{for(const k of Object.keys(eux))if(typeof eux[k]==='object'){bas2(eux[k],nous[k]||{});if(!Object.keys(eux[k]).length)delete eux[k]}else if(!nous[k])delete eux[k];else eux[k]=Math.min(eux[k],nous[k])};
    bas2(J.dessins,R.dessins);bas2(J.feu,R.feu);bas2(J.cerne,R.cerne);bas2(J.tube||={},R.tube);for(const k of Object.keys(J.commun))if(!(k in sans))delete J.commun[k];else if(J.commun[k]!=='interne')J.commun[k]=sans[k].join(' ');fs.writeFileSync(BASE,JSON.stringify(J,null,1)+'\n');console.log('plafonds baissés ; « contourne » se corrige à la main')}
  else{if(note.length)console.log(note.length+' dessin(s) du catalogue attendu(s) : '+[...new Set(note.map(x=>x.replace(/^catalogue, (\S+) .*\((.*)\)$/,'$1 ($2)')))].join(', '));console.log('errs',JSON.stringify(errs,null,1));if(bas.length)console.log(`${bas.length} plafond(s) à baisser : node pieces.js --update`);console.log((Date.now()-t)+' ms');process.exitCode=errs.length?1:0}}
