/* Démo : réduit le script du Chapitre II à sa phase I (la Voix). Appelé par build/demo.py ; le jeu complet ne passe jamais ici, les sources ne changent pas.
   Entrée (stdin) : {js, sources: [[nom, texte]], ombre, phare, planche: {n, im, colonnes, w, h, t0}, boutique}. Sortie (stdout) : le script réduit.
   1. la phase devient une constante (S.phase vaut 2, la Voix ; S.form vaut 1) ; 2. les tables rangées par phase, par sort ou par scène perdent les autres entrées ;
   3. l'enchaînement s'arrête à la mort de la Voix, sur l'écran de fin ; 4. rollup retire tout ce que plus rien n'appelle ; 5. les membres et les noms devenus inutiles partent, et on recommence.
   Chaque retrait exige de trouver sa cible : une source qui bouge arrête le build. Le contrôle final est dans demo.py. */
import {rollup} from 'rollup';
import {parseAst} from 'rollup/parseAst';
process.stdin.setEncoding('utf8');let lu='';for await(const m of process.stdin)lu+=m;
const IN=JSON.parse(lu);
const stop=m=>{console.error('demo, Chapitre II : '+m);process.exit(1)};
let js=IN.js;

/* ---------- outils ---------- */
const parse=s=>parseAst(s,{allowReturnOutsideFunction:true});
function visite(n,f,pere,cle){if(!n||typeof n.type!=='string')return;if(f(n,pere,cle)===false)return;
  for(const k in n){const v=n[k];if(Array.isArray(v))for(const x of v)visite(x,f,n,k);else if(v&&typeof v==='object'&&typeof v.type==='string')visite(v,f,n,k)}}
/* retouches [début, fin, texte] ; une retouche contenue dans une autre est ignorée */
function retouche(s,L){L.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let o='',p=0;for(const[a,b,t]of L){if(a<p)continue;o+=s.slice(p,a)+t;p=b}return o+s.slice(p)}
/* remplace un texte qui doit apparaître exactement une fois */
function rem(old,neuf){const n=js.split(old).length-1;if(n!==1)stop(`${n} occurrence(s) au lieu d'une : ${old.slice(0,90)}`);js=js.replace(old,()=>neuf)}
const corps=ast=>{let f=ast.body[0].expression;if(f.type==='CallExpression')f=f.callee;return f.body.body};
function decl(ast,nom){for(const n of corps(ast)){if(n.type==='FunctionDeclaration'&&n.id.name===nom)return n;if(n.type==='VariableDeclaration')for(const d of n.declarations)if(d.id.name===nom)return d}stop('introuvable : '+nom)}
/* le corps d'une fonction de tête, réécrit */
function fonction(nom,texte){const f=decl(parse(js),nom);js=js.slice(0,f.start)+texte+js.slice(f.end)}
const noms=n=>n.type==='VariableDeclaration'?n.declarations.flatMap(d=>d.id.type==='Identifier'?[d.id.name]:[]):n.id?[n.id.name]:[];
const cleDe=p=>p.key&&!p.computed?String(p.key.name??p.key.value):null;
/* retire des entrées d'un objet, en gardant l'ordre et les virgules */
const sansProps=(o,L)=>L.map(p=>{const i=o.properties.indexOf(p),d=o.properties[i+1];return d?[p.start,d.start,'']:[i?o.properties[i-1].end:p.start,p.end,'']});
/* tables : 'SP' ou 'SHOCK.tint' ; garde : les clés (ou rangs d'une liste) à garder */
function table(chemin,garde){const ast=parse(js),[nom,...suite]=chemin.split('.');let o=decl(ast,nom).init;
  for(const k of suite){o=o.properties&&o.properties.find(p=>cleDe(p)===k)?.value;if(!o)stop('table introuvable : '+chemin)}
  if(o.type==='ArrayExpression')js=retouche(js,o.elements.map((e,i)=>garde.includes(i)||!e?null:[e.start,e.end,'null']).filter(Boolean));
  else{const g=garde.map(String),L=o.properties.filter(p=>!g.includes(cleDe(p)));if(!L.length)stop('rien à retirer : '+chemin);
    for(const k of g)if(!o.properties.some(p=>cleDe(p)===k))stop(`clé absente : ${chemin}.${k}`);
    if(L.length===o.properties.length)js=js.slice(0,o.start)+'{}'+js.slice(o.end);
    else js=js.slice(0,o.start)+'{'+o.properties.filter(p=>!L.includes(p)).map(p=>js.slice(p.start,p.end)).join(',')+'}'+js.slice(o.end)}}
/* retire les instructions de tête choisies par ok(noeud, texte) */
function sansInstr(quoi,n,ok){const L=corps(parse(js)).filter(x=>ok(x,js.slice(x.start,x.end)));if(L.length!==n)stop(`${quoi} : ${L.length} instruction(s) au lieu de ${n}`);js=retouche(js,L.map(x=>[x.start,x.end,'']))}

/* ---------- 0. les fichiers qui ne servent qu'aux phases II et III et à l'outro (liste : demo.py) ---------- */
const partis=new Set();
for(const[nom,t]of IN.sources){if(js.split(t).length!==2)stop('source introuvable telle quelle : '+nom);js=js.replace(t,()=>'')}
/* leurs noms de tête : aucun ne doit rester appelé (vérifié à la fin) */
{const a=new Set(corps(parse(IN.js)).flatMap(noms)),b=new Set(corps(parse(js)).flatMap(noms));for(const n of a)if(!b.has(n))partis.add(n)}
js=js.replace(/\bDEC\.RECIFS\.passe\(\)/g,'false');   // l'entrée de la phase III : elle ne joue jamais ici

/* ---------- 1. la phase est une constante ---------- */
{const L=[];visite(parse(js),(n,p,c)=>{if(n.type!=='MemberExpression'||n.computed||n.object.type!=='Identifier'||n.object.name!=='S')return;
  const v={phase:'2',form:'1'}[n.property.name];if(!v||p.type==='AssignmentExpression'&&c==='left'||p.type==='UpdateExpression')return;L.push([n.start,n.end,v])});
if(L.length<80)stop('S.phase presque absent');js=retouche(js,L)}

/* ---------- 2. tables ---------- */
table('PH',[2]);table('DEFEAT',[1]);table('GESTURE',[2]);table('MAT2',[2]);table('R_CNT',[2,'rage','next','ferme']);table('RIPOSTE_FX.tail',[2]);
table('SHOCK.tint',[2]);table('SHOCK',['shake','hitstop','flash','rage','flashDecay','ringLife','recoilPx','recoilDecay','hurt','final','hit','tint']);
table('CUE_Y',[2]);table('ACT_DY',[2]);table('CINE_LEN',[2]);table('RAGE_CRY',[2]);table('RHY.rage',[2]);table('DYN_T',['k','lisse','teinte','voix','cam','creux']);
table('SP',['wail','mirror','dance','orb','volley','tear','room','pres','rageEcho','reply','echo']);table('SND_MAX',['voix-rage','voix-cri','fade']);
table('CINE_D',['intro']);table('SCENE2_NEXT',['intro']);table('WX',['eau','G','V','cap']);table('BEACON_FX',['direct']);
rem("say([null,_('The Rust Elder collapses.',\"L'Ancien de Rouille s'effondre.\"),_('The Hollow Voice\\'s mirror shatters.','Le miroir de la Voix Creuse éclate.'),_('The lantern goes dark.','La lanterne s\\'éteint.')][2])","say(_('The Hollow Voice\\'s mirror shatters.','Le miroir de la Voix Creuse éclate.'))");
rem("[null,'impactLight','throw','thunder'][2]","'throw'");rem("[null,'bellHit','crackGlass'][2]","'crackGlass'");
rem("const ORDER=[2,1,3];","const ORDER=[2];");
/* musique : le menu et la Voix ; plus de paliers ni d'ambiance de cale */
{const a=js.indexOf('const MFILE2={'),b=js.indexOf(']};',a)+3;if(a<0)stop('MFILE2');js=js.slice(0,a)+"const MFILE2={4:{n:'musique-menu',P:64},2:{n:'musique-p1',P:38.4}};"+js.slice(b)}
{const a=js.indexOf('    if(cur===3&&tierSrc){'),z='ftr=fStart(f,MVOL2.theme,true)}}}',b=js.indexOf(z,a);if(a<0||b<0)stop('paliers');js=js.slice(0,a)+js.slice(b+z.length)}
rem("if(id===3&&tierSrc)flv=rise=tierSrc()|0;","");rem("const BEDS={1:'ambiance-ancien'}","const BEDS={}");
{const L=corps(parse(js)).filter(n=>n.type==='ExpressionStatement'&&js.slice(n.start,n.start+14)==='MUSIC.tierSrc(');if(L.length!==1)stop('tierSrc');js=retouche(js,[[L[0].start,L[0].end,'']])}
fonction('scene2Game',"function scene2Game(){return['phase1',['menu']]}");
rem("EPI.playing()?'outro':'menu'","'menu'");rem("S.mode==='epilogue'?'outro':","");
/* sorts */
rem("[P1,P2,P3][id-1]","P2");rem("f2?P3b:P2","P2");
rem("id===3&&!f2?'':[null,_('Funeral toll','Glas funèbre'),_('Chorus of reflections','Chœur des reflets'),_('Implosion','Implosion')][id]","_('Chorus of reflections','Chœur des reflets')");
rem("sorts:['harpoon','wave','sweep','spike','kwave','bolt','chunk','whip','beam']","sorts:[]");
/* dessin */
rem("[bg1,RAGE.salle,bg3][ph-1]();","RAGE.salle();");
/* La Veilleuse (03-veilleuse.js) : les phrases des défaites des phases II et III partent, celles de la Voix restent */
{const a=js.indexOf('  ["Terrassé dans la cale."'),fin='"The sea takes the Watcher and keeps her."]]);',b=js.indexOf(fin);if(a<0||b<a)stop('03-veilleuse : phrases des phases II et III');
 js=js.slice(0,a).replace(/,\s*$/,'')+']);'+js.slice(b+fin.length)}
/* réveils de rage (52-rages.js) : la Voix seule ; l'Ancien et le Phare partent, et ce qu'ils accrochaient aux autres boss avec eux */
{const a=js.indexOf("  /* ---- l'Ancien ---- */"),b=js.indexOf("  /* devant tout : l'eau, le gong, l'air qui plie */");if(a<0||b<a)stop('rages : sections Ancien et Phare');
 js=js.slice(0,a)+"  const ROU=['#2a1610','#6d3820','#b0703c'];\n"+js.slice(b)}
rem("if(2===2){eau(u);const v=u-E2;for(const d of[0,.24])if(v>d&&v<d+.5)plie(bossCore().x-215-1000*(v-d),70,8*(1-(v-d)/.5))}else if(2===1)gong(u);else if(1===1){const v=u-E3;if(v>0&&v<.45)plie(NV.TX-60-1700*v,80,11*(1-v/.45))}","{eau(u);const v=u-E2;for(const d of[0,.24])if(v>d&&v<d+.5)plie(bossCore().x-215-1000*(v-d),70,8*(1-(v-d)/.5))}");
rem("if(c&&c.k===1)return kingCounterFx(c);","");
fonction('drawCounter',"function drawCounter(){RV.contre()}");
{const f=decl(parse(js),'drawStill'),t=js.slice(f.start,f.end),i=t.indexOf('else if(id===1)');if(i<0)stop('drawStill');js=js.slice(0,f.start)+t.slice(0,i)+'}'+js.slice(f.end)}
sansInstr('sons de scène',5,(n,t)=>/^CSFX\['(3:out|3:p2)'\]=/.test(t)||/^WX\.(elder|elderCounter|film)=/.test(t));
{const d=decl(parse(js),'CSFX');js=js.slice(0,d.init.start)+'{}'+js.slice(d.init.end)}
rem("{const M=CINE_A.mort;","{const M=null;");   // la suite de ce bloc part avec CINE_A, ci-dessous
sansInstr('gestes de l\'Ancien',1,(n,t)=>t.startsWith('{const M=null;'));
{const f=decl(parse(js),'cineSfx');js=retouche(js,[[f.start,f.end,"function cineSfx(t,key){const L=CSFX[key];if(!L)return;L.forEach((c,i)=>{if(t>=c[0]&&once('fx'+i))MUSIC.fx(c[1])})}"]])}
/* outils communs aux phases : de la lame d'eau (34-p2-boss.js) et du dôme (49-sur-dome.js), la Voix ne prend que sa vague */
rem("const lameDraw=LAMEFX.draw,lameWave=LAMEFX.wave,lameOn=LAMEFX.on;","const lameOn=LAMEFX.on;");
{const r=decl(parse(js),'LAMEFX').init.callee.body.body.at(-1);if(r.type!=='ReturnStatement')stop('LAMEFX');js=js.slice(0,r.start)+'return{on};'+js.slice(r.end)}
rem("return{souffle,coupe,cloches,reste,porteur,centre,H,sur,rayon,geant,leve,racle,roue,vague,larmes,rouille,lameFond,retard,avant}","return{reste,larmes,avant}");
/* intro et menu : ce qu'on y aperçoit du Phare et du Sans-nom est une image déjà cuite (tools/demo-cuire.js), pas le dessin des boss */
{const Z=IN.planche;
rem("x.translate(PH[0],PH[1]);x.scale(PH[2],PH[2]);DK.phare(x,{s:-1,nu:1,pal:['#051d26','#12434c','#4d948d'],rim:'#d2f7e4',jo:'#03141b',lis:'190,240,222',toit:['#041a22','#0e3a44','#3f827e'],bois:['#04141b','#0f333b','#336f6e']});","if(DEMO_IM.phare.complete&&DEMO_IM.phare.naturalWidth)x.drawImage(DEMO_IM.phare,660,0,320,470);");
rem("X().sansFond(q,px,py,r,still()?0:T,1,1,{lum:0});",`DEMO_IM.nom(q,px,py,r,still()?0:T);`);
{const a=js.indexOf('  const chauffeSN=()=>'),b=js.indexOf('\n',a);if(a<0)stop('chauffeSN');js=js.slice(0,a)+"  const chauffeSN=()=>{};"+js.slice(b)}
{const a=js.indexOf('  function pieces(){const {sansFond,K,G,TX'),z='return{sansFond,decombres}}',b=js.indexOf(z,a);if(a<0||b<0)stop('pieces');js=js.slice(0,a)+js.slice(b+z.length)}
rem("let PI=null;const X=()=>PI||(PI=pieces());","");rem("cour='';PI=null;","cour='';");rem(",PLANS,X,seg,",",PLANS,seg,");rem("outro:(i,t)=>cine('outro',i,t),","");rem("const PLANS={intro:[],outro:[]}","const PLANS={intro:[]}");
rem("const W=960,H=540,GY=430,HX=230,HY=GY-70;",`const W=960,H=540,GY=430,HX=230,HY=GY-70;
const DEMO_IM=(()=>{const im=s=>{const e=new Image();e.src=s;return e},phare=im('${IN.phare}'),o=im('${IN.ombre}'),Z=${JSON.stringify(Z)};
  const une=(c,k,x,y,r)=>c.drawImage(o,k%Z.col*Z.w,Math.floor(k/Z.col)*Z.h,Z.w,Z.h,x-r*Z.dx,y-r*Z.dy,r*Z.lx,r*Z.ly);
  return{phare,nom(c,x,y,r,t){if(!o.complete||!o.naturalWidth)return;const u=Math.max(0,Math.min(Z.n-1,(t-Z.t0)*Z.im)),k=Math.floor(u),f=u-k,a=c.globalAlpha;c.globalAlpha=a*(1-f);une(c,k,x,y,r);if(f>0){c.globalCompositeOperation='lighter';c.globalAlpha=a*f;une(c,k+1,x,y,r)}c.globalAlpha=a}}})();`)}

/* ---------- 3. l'enchaînement ---------- */
fonction('phaseCleared',`function phaseCleared(){
  MUSIC.stop();LB.feats.won(2,1,{hp:S.hp,final:false});
  const kf=S.mode==='ko'?(k=>({P:Object.assign({},VA.pose(0,0,k,false)),ko:k}))(clamp((gt-S.koT)/2,0,1)):null;
  playCine(2,'out',finDemo);S.koFrom=kf;
}`);
fonction('clearedCard',`function finDemo(){S.mode='card';S.still=2;const url=${JSON.stringify(IN.boutique)};
  showCard({title:' ',desc:_('The rest of the road is in the full game.','La suite du chemin est dans le jeu complet.'),go:_('Buy the game','Acheter le jeu'),
    onGo:()=>{if(url)window.open(url,'_blank','noopener')},onMenu:()=>LB.toHub(2)});
  const E=LB.card.el;E.title.textContent='';E.ov.classList.add('demofin');
  /* planche docs/planches/demo-fin.html, B : texte centré sans cadre, bouton doré, bouton bleu nuit, barres et en-tête effacés */
  const st=document.createElement('style');st.textContent='#ov.demofin .card{justify-items:center;text-align:center;max-width:min(94vw,680px);gap:14px}#ov.demofin .card::before,#ov.demofin .card::after{display:none}'+
    '#ov.demofin #ovTitle{color:#a6e3cc}#ov.demofin #ovDesc{color:#f0e8df}#ov.demofin .cbtns{margin-top:12px;gap:18px}#ov.demofin #go{--lis:#ffdf98;--ink:#1c1626}#ov.demofin #goMenu{--matter:#26304f;--lis:#8f9fe0;color:#f0e8df}'+
    'body:has(#ov.demofin) :is(.bars,.top,.controls){visibility:hidden}';document.head.append(st);
  [_('The Voice is silent.','La Voix s’est tue.'),_('The watch goes on.','La veille continue.')].forEach((t,i)=>{const b=document.createElement('span');b.style.display='inline-block';b.textContent=t;if(i)E.title.append(' ');E.title.append(b)});
  E.menu.textContent=_('Back to the towers','Revenir aux tours');try{E.menu.focus({preventScroll:true})}catch(e){}   /* un appui de trop en fin de combat n'ouvre pas la boutique */
}`);
fonction('retryPhase',"function retryPhase(){LB.feats.phase(2,1,featRun());S.hp=S.hpMax;S.bossHp=S.bossMax;resetPhaseState();S.learn=learnFresh();S.form=1;S.mode='card';hud();beginPlay()}");
rem("S.bossMax=id===3?S.d.bd.hp3:S.d.bd.hp;","S.bossMax=S.d.bd.hp;");
rem("onOutro:()=>{ensureAudio();replayEpilogue()},","");
rem("const TRIAL_OPEN=true;","const TRIAL_OPEN=false;");rem("const endSeen=LB.endSeen;","const endSeen=()=>false;");   // l'Épreuve enchaîne les trois phases : elle reste fermée, comme avant la vraie fin

/* ---------- 4 et 5. retirer ce que plus rien n'appelle ---------- */
const TABLES=['SND_FX','SFX_START','SFX_MID','SFX_HIT','SFX_HOLD','SFX_AVANT','SFX_EAU','SHOCK.hit'];
async function secoue(s){
  const b=await rollup({input:'c2',onwarn(){},plugins:[{name:'c2',resolveId:i=>i,load:()=>s}],treeshake:{propertyReadSideEffects:false,unknownGlobalSideEffects:false}});
  const{output}=await b.generate({format:'es'});await b.close();return output[0].code}
/* noms lus quelque part : membres .x, clés d'une décomposition {x}, chaînes de texte */
function lus(ast){const M=new Map(),plus=(k,n)=>{let L=M.get(k);if(!L)M.set(k,L=[]);L.push(n)};
  visite(ast,(n,p,c)=>{
    if(n.type==='MemberExpression'&&!n.computed&&!(p.type==='AssignmentExpression'&&c==='left'&&p.operator==='='))plus(n.property.name,n.start);
    else if(n.type==='ObjectPattern')for(const q of n.properties){if(q.key)plus(cleDe(q)??'',n.start)}
    else if(n.type==='Literal'&&typeof n.value==='string'&&!(p.type==='Property'&&c==='key'))plus(n.value,n.start);
    else if(n.type==='TemplateElement')plus(n.value.cooked,n.start)});return M}
const fonc=n=>n&&/^(Arrow)?Function/.test(n.type);
function menage(){const ast=parse(js),M=lus(ast),B=corps(ast),L=[];
  /* la partie du chapitre commence après le commun (const $=LB.$) : le commun n'est jamais touché ici */
  const i0=B.findIndex(n=>n.type==='VariableDeclaration'&&n.declarations[0].id.name==='$');if(i0<0)stop('début du chapitre');
  const libre=k=>k!=null&&!M.has(k),simple=v=>fonc(v)||v.type==='Identifier';
  for(const n of B.slice(i0)){
    visite(n,(o,p,c)=>{
      if(o.type==='ObjectExpression'){const rend=p.type==='ReturnStatement'||p.type==='CallExpression'&&c==='arguments'&&js.slice(p.callee.start,p.callee.end)==='Object.assign';
        const D=o.properties.filter(q=>q.type==='Property'&&libre(cleDe(q))&&(fonc(q.value)||rend&&simple(q.value)));if(D.length&&D.length<o.properties.length)L.push(...sansProps(o,D))}
      if(o.type==='ExpressionStatement'&&o.expression.type==='AssignmentExpression'&&o.expression.operator==='='&&o.expression.left.type==='MemberExpression'&&!o.expression.left.computed&&o.expression.left.object.type==='Identifier'&&libre(o.expression.left.property.name)&&fonc(o.expression.right))L.push([o.start,o.end,';'])})}
  for(const t of TABLES){const[nom,k]=t.split('.');let o=decl(ast,nom).init;if(k)o=o.properties.find(p=>cleDe(p)===k).value;
    const D=o.properties.filter(q=>{const c=cleDe(q),u=x=>(M.get(x)||[]).some(a=>a<o.start||a>o.end);return!(u(c)||nom==='SND_FX'&&c.startsWith('fx:')&&u(c.slice(3)))});
    if(D.length===o.properties.length)L.push([o.start,o.end,'{}']);else L.push(...sansProps(o,D))}
  if(!L.length)return false;const a=js.length;js=retouche(js,L);return js.length<a}
/* deux entrées voisines retirées d'un même objet peuvent laisser une virgule de tête : on la reprend */
const propre=s=>{for(let k=0;k<3;k++)s=s.replace(/\{\s*,/g,'{');return s};
for(let i=0;i<12;i++){js=await secoue(js);if(!menage())break;try{parse(js)}catch(e){js=propre(js)}}
js=await secoue(js);
/* un nom parti encore lu : ni membre, ni clé, ni variable locale du même nom */
{const ast=parse(js),lu=new Map(),local=new Set();visite(ast,(n,p,c)=>{if(n.type!=='Identifier'||!partis.has(n.name)||p.type==='MemberExpression'&&c==='property'&&!p.computed||p.type==='Property'&&c==='key'&&!p.shorthand)return;
  if(p.type==='VariableDeclarator'&&c==='id'||c==='params'||p.type==='Property'&&c==='value'||p.type==='ArrayPattern'||/^Function/.test(p.type)&&c==='id'||p.type==='AssignmentPattern'&&c==='left')local.add(n.name);else lu.set(n.name,js.slice(Math.max(0,n.start-50),n.start+40).replace(/\n/g,' '))});
const L=[...lu].filter(([n])=>!local.has(n));if(L.length)stop('noms retirés encore lus\n  '+L.map(x=>x.join(' : ')).join('\n  '))}
/* un membre posé par un fichier retiré (« DEC.RECIFS= ») et par lui seul : le lire planterait en jeu */
{const poses=new Set();for(const[,t]of IN.sources)for(const m of t.matchAll(/(?<![\w$.])([A-Z][\w$]*)\.([A-Z][\w$]*)\s*=(?!=)/g))poses.add(m[1]+'.'+m[2]);
const lu=new Set(),la=new Set();visite(parse(js),(n,p,c)=>{if(n.type!=='MemberExpression'||n.computed||n.object.type!=='Identifier')return;const k=n.object.name+'.'+n.property.name;if(!poses.has(k))return;(p.type==='AssignmentExpression'&&c==='left'?la:lu).add(k)});
const L=[...lu].filter(k=>!la.has(k));if(L.length)stop('membres retirés encore lus\n  '+L.join('\n  '))}
if(!/^\s*\(\(\)=>\{/.test(js))stop('forme inattendue en sortie');
/* les commentaires partent tous (build/strip.py laisse ceux de fin de ligne) : hors des chaînes, gabarits et expressions régulières, « // » et « /* » ne sont rien d'autre */
{const plein=[];visite(parse(js),n=>{if(n.type==='Literal'||n.type==='TemplateElement')plein.push([n.start,n.end])});plein.sort((a,b)=>a[0]-b[0]);
const L=[];let k=0;for(let i=0;i<js.length;i++){while(k<plein.length&&plein[k][1]<=i)k++;if(k<plein.length&&i>=plein[k][0]){i=plein[k][1]-1;continue}
  if(js[i]!=='/')continue;const s=js[i+1],z=s==='/'?js.indexOf('\n',i):s==='*'?js.indexOf('*/',i)+2:0;if(z){L.push([i,z,s==='*'?' ':'']);i=z-1}}
js=retouche(js,L).replace(/[ \t]+$/gm,'').replace(/\n{2,}/g,'\n');parse(js)}
process.stdout.write(js);
