// C7 : une seule copie de chaque morceau de dessin que les fichiers fabriqués du chapitre répètent mot pour mot (10-montee.js, 10-kit7.js, 11-premier.js, 13-umbryn.js, 14-umbryn2.js, 14-umbryn-final.js, 60-menu-dessin.js, 62-films-dessin.js).
// Usage : ACORN=<dossier de node_modules/acorn, avec eslint-scope à côté> node tools/c7_doublons.js            range les répétitions dans 09-pieces7.js
//                                                                       node tools/c7_doublons.js --deplie     remet chaque morceau à sa place (à lancer avant de comparer ou de retoucher à la main)
//                                                                       node tools/c7_doublons.js --verif      échoue si une répétition a échappé au rangement
// Une pièce est une fabrique : C7C.nom(ce qu'elle cite) rend un exemplaire neuf, avec ses propres calques et son propre état. Rien n'est partagé que le texte.
// Un morceau n'est pris que si le résultat est le même à coup sûr : mêmes mots, et tout ce qu'il cite est déjà fait à cet endroit et ne change plus jamais. À la fin, l'outil déplie sa sortie et la compare à l'entrée : un seul mot d'écart l'arrête, sans rien écrire.
// Appelé à la fin de c7_kit.py, c7_films.py et c7_menu.py.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),A=process.env.ACORN||'acorn',acorn=require(A),scope=require(process.env.ACORN?path.join(A,'../eslint-scope'):'eslint-scope');
const J=path.join(__dirname,'../chapters/ch7-the-first-bell/src/js/'),PF='09-pieces7.js',F=['10-montee.js','10-kit7.js','11-premier.js','13-umbryn.js','14-umbryn2.js','14-umbryn-final.js','60-menu-dessin.js','62-films-dessin.js'];
const MIN=+process.env.MIN||400,OPT=process.argv[2]||'';
const TETE="/* ---------- les pièces de dessin que plusieurs fichiers du chapitre répétaient : une seule copie de chacune ----------\n   Fabriqué par tools/c7_doublons.js, ne pas retoucher ici. C7C.nom(ce qu'elle cite) rend un exemplaire neuf : seul le texte est partagé, jamais l'état. */\nconst C7C={};\n";
const lis=(t,o)=>acorn.parse(t,{ecmaVersion:2022,...o});
const chaque=(n,f,p)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){for(const x of n)chaque(x,f,p);return}if(n.type)f(n,p);const q=n.type?n:p;for(const k in n)if(k!=='type'&&k!=='range'&&k!=='parent')chaque(n[k],f,q)};
const remplace=(t,L)=>{L.sort((a,b)=>a[0]-b[0]);let o='',i=0;for(const [s,e,x] of L){if(s<i)throw new Error('chevauchement');o+=t.slice(i,s)+x;i=e}return o+t.slice(i)};
const iife=n=>n.type==='CallExpression'&&!n.arguments.length&&n.callee.type==='ArrowFunctionExpression'&&!n.callee.params.length&&!n.callee.async&&n.callee.body.type==='BlockStatement';
const appelC=n=>n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.object.name==='C7C'?n.callee.property.name:null;
/* ---- déplier : C7C.x(a,b) redevient le texte de la pièce (les noms passés sont ceux qu'elle cite) ---- */
function pieces(t){const P={};if(t)for(const s of lis(t).body)if(s.type==='ExpressionStatement'){const e=s.expression,b=e.right.body,x=t.slice(b.start,b.end);P[e.left.property.name]={fn:b.type==='FunctionExpression'&&b.id?b.id.name:null,t:b.type==='BlockStatement'?`(()=>${x})()`:x}}return P}
function deplie(t,P){for(;;){const L=[];chaque(lis(t),(n,p)=>{if(n.type==='VariableDeclaration'&&n.declarations.length===1&&n.declarations[0].init){const d=n.declarations[0],q=appelC(d.init);if(q&&P[q].fn&&P[q].fn===d.id.name)L.push([n.start,n.end,P[q].t]),d.init.vu=1}const q=appelC(n);if(q&&!n.vu)L.push([n.start,n.end,P[q].t])});if(!L.length)return t;t=remplace(t,L)}}
const nu=t=>JSON.stringify(lis(t),(k,v)=>k==='start'||k==='end'?undefined:typeof v==='bigint'?''+v:v instanceof RegExp?''+v:v);
/* ---- ce qu'on lit d'un fichier : ses morceaux, et si chacun peut partir ---- */
function analyse(f,t){const toks=[],a=lis(t,{ranges:true,onToken:toks});const debut=new Map(toks.map((k,i)=>[k.start,i])),fin=new Map(toks.map((k,i)=>[k.end,i]));
  const sm=scope.analyze(a,{ecmaVersion:2022,sourceType:'script',childVisitorKeys:null,fallback:'iteration'}),refs=[],vars=[];
  for(const s of sm.scopes){for(const r of s.references)refs.push(r);for(const v of s.variables)vars.push(v)}refs.sort((x,y)=>x.identifier.start-y.identifier.start);
  const pere=new Map();chaque(a,(n,p)=>pere.set(n,p));
  const page=v=>!v||v.scope.type==='global';
  const fixe=v=>v._f!==undefined?v._f:(v._f=!v.references.some(r=>r.isWrite()&&!r.init)&&v.defs.length===1);
  /* le bloc où v est déclaré, et le rang de son instruction */
  const bloc=n=>{let e=n,p=pere.get(e);while(p&&!((p.type==='BlockStatement'||p.type==='Program')&&p.body.includes(e))){e=p;p=pere.get(e)}return p?{b:p,i:p.body.indexOf(e),e}:null};
  /* les fonctions levées d'un bloc que ce qui précède le rang i peut déjà appeler */
  const memo=new Map(),leve=(b,i)=>{const c=memo.get(b)||new Map();memo.set(b,c);if(c.has(i))return c.get(i);const G=new Map(b.body.filter(s=>s.type==='FunctionDeclaration').map(s=>[s.id.name,s])),R=new Set(),pile=b.body.slice(0,i).filter(s=>s.type!=='FunctionDeclaration');
    while(pile.length){const s=pile.pop();for(const r of dans(s)){const g=r.resolved&&r.resolved.defs[0]&&r.resolved.defs[0].node;if(g&&g.type==='FunctionDeclaration'&&G.get(g.id.name)===g&&!R.has(g)){R.add(g);pile.push(g)}}}c.set(i,R);return R};
  const dans=n=>{let lo=0,hi=refs.length;while(lo<hi){const m=lo+hi>>1;if(refs[m].identifier.start<n.start)lo=m+1;else hi=m}const L=[];while(lo<refs.length&&refs[lo].identifier.end<=n.end)L.push(refs[lo++]);return L};
  const pret=(v,n)=>{/* v est-il fait, pour toujours, quand le morceau n se fait ? */if(!fixe(v))return'change';const d=v.defs[0];if(d.type==='FunctionName')return d.node.type==='FunctionDeclaration'?null:d.node.start<=n.start&&d.node.end>=n.end?null:'autre';if(d.type==='Parameter')return null;if(d.type!=='Variable')return'autre';if(d.node.end>n.start)return'apres';
    const B=bloc(d.node);let e=n,p=pere.get(e);while(p&&p!==B.b){e=p;p=pere.get(e)}if(p&&e.type==='FunctionDeclaration'&&leve(B.b,B.i).has(e))return'leve';return null};
  const U=[],refus={};
  chaque(a,(n,p)=>{if(n.end-n.start<MIN)return;let g=null;if(iife(n))g='bloc';else if(n.type==='FunctionDeclaration')g='fonction';else if(n.type==='ArrowFunctionExpression'&&!(p&&p.type==='CallExpression'&&p.callee===n&&iife(p)))g='fleche';else if(n.type==='ObjectExpression')g='objet';else if(n.type==='ArrayExpression')g='liste';if(!g)return;
    if(f===PF&&p&&p.type==='ArrowFunctionExpression'&&pere.get(p).type==='AssignmentExpression')return;/* la pièce elle-même */
    const i=debut.get(n.start),j=fin.get(n.end),K=toks.slice(i,j+1).map(k=>t.slice(k.start,k.end));if(K.join('').length<MIN)return;
    const h=crypto.createHash('md5').update(g+K.join('\x01')).digest('hex');let non=null;const libres=new Set();
    let ici=0;chaque(n,(m,q)=>{if(m.type==='ThisExpression'||m.type==='Identifier'&&m.name==='arguments'||m.type==='AwaitExpression'||m.type==='Super')ici=1});if(ici)non='this';
    for(const r of dans(n)){const v=r.resolved;if(page(v))continue;const d=v.defs[0];if(v.scope.block.start>=n.start&&v.scope.block.end<=n.end&&!(v.scope.block===n&&g==='fonction'&&false))continue;if(g==='fonction'&&d&&d.node===n)continue;const m=pret(v,n);if(m)non=non||m+' '+v.name;libres.add(v.name)}
    if(g==='fonction'){const v=vars.find(v=>v.defs[0]&&v.defs[0].node===n&&v.scope.block!==n),B=bloc(n)||{};if(!v||!fixe(v))non=non||'fonction reposée';else if(!pere.get(n)||!['Program','BlockStatement'].includes(pere.get(n).type))non=non||'place';else if(v.references.some(r=>r.identifier.start<n.start)||leve(B.b,pere.get(n).body.indexOf(n)).has(n))non=non||'levée'}
    if(f==='10-montee.js'||f==='10-kit7.js'||1){const x=t.slice(n.start,n.end);if(/\bCH6=|function chaine\(|^function chaine/.test(x)&&process.env.CHAINES!=='1')non=non||'chaîne'}
    let nom=n.id?n.id.name:p&&p.type==='VariableDeclarator'&&p.id.name||p&&p.type==='AssignmentExpression'&&(p.left.name||p.left.property&&p.left.property.name)||p&&p.type==='Property'&&p.key.name||g==='fleche'&&'trace'||g;
    U.push({f,g,n,h,non,k:[...libres].sort().join(','),nom,txt:t.slice(n.start,n.end),long:K.join('').length})});
  return U}
const range=(T)=>{/* T : fichier -> texte déplié */const O={...T,[PF]:''},noms=new Set();let passe=0;const refus=new Map();
  for(;;){const U=[];for(const f of [PF,...F])if(O[f])U.push(...analyse(f,O[f]));const G=new Map();for(const u of U){if(!G.has(u.h))G.set(u.h,[]);G.get(u.h).push(u)}
    const pris={},touche=u=>(pris[u.f]||[]).some(p=>p[0]<u.n.end&&p[1]>u.n.start),L=[];refus.clear();
    for(const l of [...G.values()].filter(l=>l.length>1).sort((a,b)=>b[0].long-a[0].long)){const K=new Map();for(const u of l){if(u.non){const q=u.non.split(' ')[0];refus.set(q,(refus.get(q)||0)+u.long);if(process.env.VOIR&&u.long>+process.env.VOIR)console.log(passe,u.f,u.nom,u.long,u.non);continue}if(touche(u))continue;if(!K.has(u.k))K.set(u.k,[]);K.get(u.k).push(u)}
      for(const [k,m] of K){if(m.length<2)continue;const cout=k.length+m[0].nom.length+12;if((m.length-1)*m[0].long-m.length*cout-cout<150)continue;for(const u of m)(pris[u.f]=pris[u.f]||[]).push([u.n.start,u.n.end]);L.push([k,m])}}
    if(!L.length)break;passe++;const R={};let neuf='';
    for(const [k,m] of L){const u=m[0];let nom=u.nom.replace(/_+$/,'')||'piece',i=1;const b=nom;while(noms.has(nom))nom=b+'_'+(++i);noms.add(nom);
      const x=u.g==='bloc'?u.txt.slice(u.n.callee.body.start-u.n.start,u.n.callee.body.end-u.n.start):u.g==='objet'?`(${u.txt})`:u.txt;neuf+=`C7C.${nom}=(${k})=>${x};\n`;
      for(const v of m)(R[v.f]=R[v.f]||[]).push([v.n.start,v.n.end,v.g==='fonction'?`const ${v.n.id.name}=C7C.${nom}(${k});`:`C7C.${nom}(${k})`])}
    for(const f in R)O[f]=remplace(O[f],R[f]);O[PF]=O[PF]?O[PF]+neuf:TETE+neuf;console.log('passe',passe,':',L.length,'pièces')}
  console.log('pièces :',noms.size,'· laissés sur place :',[...refus].map(([k,v])=>k+' '+(v/1024|0)+' Ko').join(', '));return O};
const T={},brut={};let P={};if(fs.existsSync(J+PF))P=pieces(fs.readFileSync(J+PF,'utf8'));
for(const f of F){brut[f]=fs.readFileSync(J+f,'utf8');T[f]=deplie(brut[f],P)}
const poids=o=>Object.values(o).reduce((n,t)=>n+Buffer.byteLength(t),0);
if(OPT==='--deplie'){for(const f of F)fs.writeFileSync(J+f,T[f]);fs.writeFileSync(J+PF,TETE);console.log('déplié :',poids(T));process.exit()}
const O=range(T),Q=pieces(O[PF]);for(const f of F)if(nu(deplie(O[f],Q))!==nu(T[f]))throw new Error('écart de texte : '+f);
console.log('déplié, la sortie redonne l’entrée mot pour mot :',F.length,'fichiers ·',poids(T),'->',poids(O),'octets');
if(OPT==='--verif'){const a=fs.existsSync(J+PF)?fs.readFileSync(J+PF,'utf8'):'';if(a!==O[PF]||F.some(f=>brut[f]!==O[f])){console.error('ÉCHEC : une répétition n’est pas rangée, lancer node tools/c7_doublons.js');process.exit(1)}console.log('OK')}
else if(OPT!=='--essai')for(const f of [PF,...F])fs.writeFileSync(J+f,O[f]);
