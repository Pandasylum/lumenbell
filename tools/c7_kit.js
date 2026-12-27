// C7 : une seule copie du kit de dessin que le Premier et les trois parties de l'Umbryn partagent. Appelé par c7_kit.py. Usage : ACORN=… node c7_kit.js dossier sortie P,U,D,F
// Chaque dessin arrive en deux morceaux bruts, avant l'arbre : <n>.haut.js (les outils) et <n>.bas.js (le combat, dans un bloc : ses noms cachent ceux du haut), et ses racines <n>.rac.
// Une déclaration entre dans le kit si deux dessins au moins ont exactement la même, et tout ce qu'elle cite aussi. Un dessin qui en a une autre version garde la sienne, et tout ce qui la cite.
// C7K_() rend un exemplaire neuf : les dessins partagent le texte, jamais l'état (calques, teinte de nuit). Sortie : kit.js et, par dessin, <n>.js, dont l'arbre (c6_arbre.js) n'a gardé que ce qui sert.
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),{garde,noms,N}=require('./c6_arbre.js');
const [DOS,SOR,LISTE]=process.argv.slice(2),IDS=LISTE.split(','),lis=t=>acorn.parse(t,{ecmaVersion:2022}).body,dit=(...a)=>console.log(...a);
const chaque=(n,f)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){for(const x of n)chaque(x,f);return}if(n.type)f(n);for(const k in n)if(k!=='type')chaque(n[k],f)};
const change=n=>{const o=new Set();chaque(n,z=>{if(z.type==='AssignmentExpression')for(const x of z.left.type==='MemberExpression'?[]:noms(z.left))o.add(x);if(z.type==='UpdateExpression'&&z.argument.type==='Identifier')o.add(z.argument.name)});return o};
/* une déclaration qui agit sur le dehors en se faisant (K6.chaine=…, Object.assign(SORTS,…)) */
const agit=n=>{let r=false;const va=(z,dans)=>{if(!z||typeof z!=='object')return;if(Array.isArray(z)){z.forEach(x=>va(x,dans));return}
    if(/Function/.test(z.type||'')&&!z.appel)return;
    if(z.type==='CallExpression'&&/Function/.test(z.callee.type)){z.callee.appel=1;const I=new Set(dans);for(const s of z.callee.body.body||[])if(s.type==='VariableDeclaration')s.declarations.forEach(d=>noms(d.id).forEach(x=>I.add(x)));else if(s.id)I.add(s.id.name);va(z.callee.body,I);z.arguments.forEach(a=>va(a,dans));return}
    const rac=m=>{while(m&&m.type==='MemberExpression')m=m.object;return m&&m.type==='Identifier'?m.name:null};
    if(z.type==='AssignmentExpression'){const x=z.left.type==='MemberExpression'?rac(z.left):z.left.type==='Identifier'?z.left.name:null;if(x&&!dans.has(x))r=true}
    if(z.type==='CallExpression'&&z.callee.type==='MemberExpression'&&z.callee.object.name==='Object'&&z.callee.property.name==='assign'){const x=rac(z.arguments[0]);if(x&&!dans.has(x))r=true}
    for(const k in z)if(k!=='type'&&k!=='appel')va(z[k],dans)};va(n,new Set());return r};
/* un module : (()=>{…})() */const module_=u=>{const d=u.noeud.init;return u.genre!=='function'&&d&&d.type==='CallExpression'&&d.callee.type==='ArrowFunctionExpression'&&!d.callee.params.length&&d.callee.body.type==='BlockStatement'};
const lit=(id,niv)=>{const t=fs.readFileSync(`${DOS}/${id}.${niv}.js`,'utf8'),U=[];for(const st of lis(t)){const u=(o,n,x,k)=>U.push({niv,n:o,noeud:n,txt:x,genre:k,cite:[...N(n)].filter(x=>x[0]!=='.'),change:change(n),agit:k==='libre'||agit(n)});
    if(st.type==='VariableDeclaration')for(const d of st.declarations)u(noms(d.id),d,t.slice(d.start,d.end),st.kind);else if(st.type==='FunctionDeclaration')u([st.id.name],st,t.slice(st.start,st.end),'function');else if(st.type!=='EmptyStatement')u([],st,t.slice(st.start,st.end),'libre')}return U};
/* les X=… de premier rang d'une déclaration, ou rien si X change aussi ailleurs dedans */
const poses=(u,x)=>{const C=u.genre==='libre'?[u.noeud]:module_(u)?u.noeud.init.callee.body.body:[],L=C.filter(z=>z.type==='ExpressionStatement').flatMap(z=>z.expression.type==='SequenceExpression'?z.expression.expressions:[z.expression]).filter(z=>z.type==='AssignmentExpression'&&z.operator==='='&&z.left.name===x);
  let n=0;chaque(u.noeud,z=>{if(z.type==='AssignmentExpression'&&z.left.type!=='MemberExpression'&&noms(z.left).includes(x)||z.type==='UpdateExpression'&&z.argument.name===x)n++});return L.length&&n===L.length?L:null};
const P={};for(const id of IDS){const L=[...lit(id,'haut'),...lit(id,'bas')],ou={haut:new Map(),bas:new Map()};for(const u of L)for(const x of u.n)ou[u.niv].set(x,u);
  P[id]={L,ou,rac:fs.readFileSync(`${DOS}/${id}.rac`,'utf8').split(',')};for(const u of L){u.cle=u.niv+'|'+(u.genre==='let'?'const':u.genre)+'|'+u.txt;u.vers=x=>u.niv==='bas'&&ou.bas.get(x)||ou.haut.get(x)||null}
  const modif=new Set();for(const u of L)for(const x of u.change){const v=u.vers(x);if(v&&v.genre!=='const'&&u.cite.includes(x)){/* X=… posé par une instruction du dessin ou d'un de ses modules, hors de toute fonction : il passe par MET_, le kit suit */const e=v.niv==='bas'&&u.niv==='bas'&&poses(u,x);
    if(e){v.relais=x;u.pose=[...(u.pose||[]),...e.map(e=>[x,v,e])]}else v.mobile=true}}}
/* les noms relayés d'un dessin le sont dans le kit */const RELAIS=new Set()
/* les versions : la plus répandue de chaque nom, présente dans deux dessins au moins */
let kit=new Map();{const V=new Map();for(const id of IDS)for(const u of P[id].L){const k=u.niv+':'+(u.n[0]||u.txt)/* une instruction sans nom : seulement si les quatre l'ont */;if(!V.has(k))V.set(k,new Map());const m=V.get(k);m.set(u.cle,[...(m.get(u.cle)||[]),id])}
  for(const m of V.values()){const [c,l]=[...m].sort((a,b)=>b[1].length-a[1].length)[0];if(l.length>1)kit.set(c,null)}}
const aux=c=>IDS.map(id=>P[id].L.find(u=>u.cle===c));
let prend={};for(;;){const noK={haut:new Set(),bas:new Set()};for(const c of kit.keys())for(const x of aux(c).find(Boolean).n)noK[c.split('|')[0]].add(x);
  const dansKit=(niv,x)=>niv==='bas'&&noK.bas.has(x)?'bas':noK.haut.has(x)?'haut':null;
  for(const id of IDS){const S=new Set(P[id].L.filter(u=>kit.has(u.cle)));for(let b=true;b;){b=false;for(const u of [...S]){const ko=u.cite.some(x=>{const v=u.vers(x),k=dansKit(u.niv,x);return v===u?false:v?!S.has(v)||k!==v.niv:!!k});if(ko){S.delete(u);b=true}}
      /* un nom qui change de valeur ne sort pas du kit : tout ce qui le cite doit y être */for(const u of P[id].L)if(!S.has(u))for(const x of u.cite){const v=u.vers(x);if(v&&v!==u&&v.mobile&&S.has(v)){S.delete(v);b=true}}}
    prend[id]=S}
  const reste=new Map([...kit.keys()].filter(c=>{const n=IDS.filter(id=>[...prend[id]].some(u=>u.cle===c)).length,u=aux(c).find(Boolean);return n>1&&(!u.agit||n===IDS.length||module_(u))}).map(c=>[c,null]));
  if(reste.size===kit.size)break;kit=reste}
/* le kit dans l'ordre d'origine : celui du premier dessin, les déclarations qu'il n'a pas après leurs voisines */
const ordre=[];for(const id of IDS){let av=null;for(const u of P[id].L){if(!kit.has(u.cle))continue;const i=ordre.findIndex(o=>o.cle===u.cle);if(i<0){const j=av?ordre.findIndex(o=>o.cle===av):-1;ordre.splice(j+1,0,u)}av=u.cle}}
for(const id of IDS)for(const u of prend[id])if(u.relais&&!u.mobile)RELAIS.add(u.cle);
const texte=u=>RELAIS.has(u.cle)&&u.genre==='const'?'let '+u.txt+';':u.genre==='function'||u.genre==='libre'?u.txt.replace(/;?$/,u.genre==='libre'?';':''):u.genre+' '+u.txt+';';
const arbre=(t,rac)=>{const x='(()=>{'+t+'\n})()';return garde(acorn.parse(x,{ecmaVersion:2022}).body[0].expression.callee.body.body,rac,x,1)};
const veut=new Set(),sortie={};
for(const id of IDS){const {L,ou,rac}=P[id],S=prend[id],de=(n)=>L.filter(u=>u.niv===n&&!S.has(u)).map(u=>{let t=u.txt;for(const [x,v,e] of (u.pose||[]).filter(p=>S.has(p[1])).sort((a,b)=>b[2].start-a[2].start)){const o=u.noeud.start;t=t.slice(0,e.right.start-o)+`MET_.${x}(`+t.slice(e.right.start-o,e.right.end-o)+')'+t.slice(e.right.end-o)}return texte({...u,txt:t})}).join('\n');
  const b=arbre(de('bas'),rac),/* un nom du bas cache celui du haut */h=arbre(de('haut'),[...b.veux].filter(x=>!ou.bas.has(x)));const pris={haut:[],bas:[]};
  for(const n of ['haut','bas'])for(const u of S)if(u.niv===n)for(const x of u.n)if((h.veux.has(x)&&n==='haut')||b.veux.has(x)||rac.includes(x)){if(n==='haut'&&!h.veux.has(x)&&ou.bas.has(x)||n==='bas'&&!b.veux.has(x)&&!rac.includes(x))continue;pris[n].push(x);veut.add(n+':'+x)}
  for(const x of [...h.veux,...b.veux])if(x[0]==='.')veut.add(x);sortie[id]={h:h.txt,b:b.txt,pris,pts:[...h.veux,...b.veux].filter(x=>x[0]==='.')}}
const rk=n=>[...veut].filter(x=>x.startsWith(n+':')).map(x=>x.slice(n.length+1)),pts=[...veut].filter(x=>x[0]==='.');
const auBas=new Set(ordre.filter(u=>u.niv==='bas').flatMap(u=>u.n)),sousB=b=>[...b.veux].filter(x=>!auBas.has(x));
const bk=arbre(ordre.filter(u=>u.niv==='bas').map(texte).join('\n'),[...rk('bas'),...pts]),hk=arbre(ordre.filter(u=>u.niv==='haut').map(texte).join('\n'),[...rk('haut'),...sousB(bk),...pts]);
/* un module du kit qu'un dessin n'appelle pas, ou dont il a le sien, ne se fait pas chez lui : SANS_ le nomme (ses calques, et ce qu'il change aux matières) */
const fait={};{const du=n=>ordre.filter(u=>u.niv===n).map(texte).join('\n');for(const id of IDS){const {pris,pts}=sortie[id],b=arbre(du('bas'),[...pris.bas,...pts]),h=arbre(du('haut'),[...pris.haut,...sousB(b),...pts]);fait[id]={haut:h.txt,bas:b.txt}}}
const module_de=x=>new RegExp('(?<=(?:const|let|,)\\s*)'+x.replace('$','\\$')+'=\\(\\(\\)=>\\{');
const sans={},saute=(t,niv)=>{for(const u of ordre.filter(u=>u.niv===niv&&module_(u))){const x=u.n[0],r=module_de(x),L=IDS.filter(id=>!r.test(fait[id][niv])||![...prend[id]].some(v=>v.cle===u.cle)),i=t.search(r);if(!L.length||i<0)continue;for(const id of L)(sans[id]=sans[id]||[]).push(x);const j=t.indexOf('{',i)+1;t=t.slice(0,j)+`if(SANS_.includes('${x}'))return{};`+t.slice(j)}return t};
hk.txt=saute(hk.txt,'haut');bk.txt=saute(bk.txt,'bas');
fs.writeFileSync(SOR+'/kit.js',`const H_=(()=>{\n${hk.txt}\nconst B_=(()=>{\n${bk.txt}\nreturn{${rk('bas')},MET_:{${[...RELAIS].map(c=>aux(c).find(Boolean).n[0]).filter(x=>rk('bas').includes(x)).map(x=>`${x}:v=>${x}=v`)}}}})();\nreturn{B_,${rk('haut')}}})();\nreturn H_;`);
/* ce que ce dessin réassigne */function prets(id){return [...prend[id]].filter(u=>u.relais&&!u.mobile&&sortie[id].pris.bas.includes(u.n[0])).map(u=>u.n[0])}
let tot=hk.txt.length+bk.txt.length;dit('kit :',kit.size,'déclarations,',tot);
for(const id of IDS){const {h,b,pris}=sortie[id];fs.writeFileSync(`${SOR}/${id}.js`,`const P_={};\nconst K_=C7K_(/*OUTILS*/,${JSON.stringify(sans[id]||[]).replace(/"/g,"'")});\nconst {${pris.haut}}=K_;\n${h}\n{const {${[...pris.bas.filter(x=>!prets(id).includes(x)),...(prets(id).length?['MET_']:[])]}}=K_.B_;${prets(id).length?`let {${prets(id)}}=K_.B_;`:''}\n${b}\nObject.assign(P_,{${P[id].rac}});}\n`);tot+=h.length+b.length;dit(id,'à lui :',h.length+b.length,'· du kit :',pris.haut.length+pris.bas.length,'noms')}
dit('en tout :',tot);
if(process.env.VOIR)for(const id of IDS){const M=new Map();dit('== '+id);for(const u of P[id].L.filter(u=>!prend[id].has(u)&&u.n.length&&u.txt.length>2500)){const a=IDS.filter(j=>j!==id&&P[j].ou[u.niv].has(u.n[0])).map(j=>j+(P[j].ou[u.niv].get(u.n[0]).txt===u.txt?'=':'≠'));if(a.length)dit(u.n[0],u.txt.length,a.join(' '),'cite',u.cite.filter(x=>{const v=u.vers(x);return v&&v!==u&&!prend[id].has(v)}).slice(0,12).join())}}
