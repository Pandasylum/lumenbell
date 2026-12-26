// C6 : porte dans le jeu les plans de films6.js (cinématiques validées, docs/planches/src-c6-scenes), sans les recopier à la main.
// Usage : ACORN=<dossier de node_modules/acorn> node tools/c6_scenes.js 6,7        (numéros des plans ; 6 et 7 = entrée et fin de la phase I, 8 à 10 = phase II, 11 à 14 = phase III)
// Fabrique la planche (build.py cines), en garde seulement ce que ces plans appellent, et écrit chapters/ch6-the-breach/src/js/19-y-scenes.js. Ne pas retoucher ce fichier à la main : ajouter un numéro ici et relancer.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),acorn=require(process.env.ACORN||'acorn');
const R=path.resolve(__dirname,'..'),PL=(process.argv[2]||'6,7').split(',').map(Number),T=path.join(require('os').tmpdir(),'c6-cines.html');
execFileSync('python3',[R+'/docs/planches/src-c6-scenes/build.py','cines',T,'--sans-son']);
const s=fs.readFileSync(T,'utf8'),i=s.lastIndexOf('/*',s.lastIndexOf('la matière du spectacle')),a=s.indexOf('/* ---------- LB.vortex',i),j=s.indexOf('{fenteCiel,creuxCiel,coudeB,T6,RU6,DN}=S6;',a),e=s.indexOf('\n})();',s.indexOf('return{D6,TI,S6,sons',j));
let src=s.slice(i,a)+'\n'+s.slice(s.indexOf('\n',j)+1,e);
const une=(x,y,n)=>{const k=src.split(x).length-1;if(k!==(n||1))throw new Error(k+' × '+x.slice(0,70));src=src.split(x).join(y)};
// ce que le jeu fait déjà : le dernier contre se joue en combat, la scène reprend après lui
// il s'arrête à sa place de combat : le combat commence sans qu'il change de place
// les toiles de contre-jour : libere() doit les voir
if(PL.includes(6))une('D6.PX+lp(-545,-340,u)*s','D6.PX+lp(-545,185-D6.PX,u)*s');
if(PL.includes(7))une("if(t1<COUPE[7]){film(c,[[0,1.02,520,270],[Z,1,480,270],[Z+3,1,480,270],[COUPE[7],1.12,590,290]],t1,2);contreUl(c,1,t1-Z,t1+3);return}",'');
if(PL.includes(10))une("if(t0<OF){film(c,[[0,1.02,520,270],[Z,1,480,270],[Z+2.6,1,480,270],[OF,1.2,640,262]],t0,2);contreUl(c,2,t0-Z,t0+3);voile(c,'#05030b',S(t0,OF-.35,OF));return}",'');
une("[...S6.restes6([[S6.PORTE_L(),{xc:740,xf:740}]]),Lx_(1,S6.LUMIERES_F())]","S6.restes6([[S6.PORTE_L(),{xc:740,xf:740}],[S6.GARDIENS_F(),{}],[S6.LUMIERES_F(),{}]])");
// les deux corps qui se brisent : cuits à leur première image (préparée pendant l'ultime), vidés par libere()
const I14=x=>{const k=src.indexOf('CEL.'+x+'=cellules(L_.'+x+','),z=src.indexOf(';',k),b=src.indexOf('L_.'+x+'=plein(');if(k<0||b<0)throw new Error('CEL.'+x);return'cellules('+src.slice(b+6,src.indexOf(';L_.',b))+src.slice(k+('CEL.'+x+'=cellules(L_.'+x).length,z)};
if(PL.includes(14))une('const CEL={},','const CEL_={},CEL={get co(){return CEL_.co=CEL_.co||'+I14('co')+'},get rs(){return CEL_.rs=CEL_.rs||'+I14('rs')+'}},');
if(PL.includes(14))une("Lx_(3,S6.BRECHE_J())","Object.assign(S6.BRECHE_J(),{xc:653.2,xf:653.2})");
if(PL.includes(10))une('Lx_(2,S6.CHAINES_F())','...S6.restes6([[S6.CHAINES_F(),{xf:780}]])');// là où il s'abat, à la fin de l'ultime
une("=>{if(a>0){const z=1+a*2.200/540","=>{if(a>0&&!LB.motion.reduced()){const z=1+a*2.200/540");
if(PL.includes(14)){const k=src.indexOf('if(t1<COUPE[14]){'),z=src.indexOf('return}',k);if(k<0||z<0)throw new Error('COUPE[14]');src=src.slice(0,k)+src.slice(z+7);
  for(const x of [".5*choc(t,A,.18)",".98*Math.pow(1-cl((t1-COUPE[14]-.03)/.6),1.6)"])une("voile(c,'#efe0ff',"+x,"voile(c,'#efe0ff',LB.access.voile()*"+x)}
src=src.split("voile(c,'#efe0ff',.34*choc").join("voile(c,'#efe0ff',LB.access.voile()*.34*choc");
// le village de l'intro : son « loin » porte le même nom que celui des plans de combat, et ferait garder toute la rue
if(Math.min(...PL)>5)une('function loin(c,pl){const P=n=>','function loinVillage(c,pl){const P=n=>');
// comme au combat : les vrais contreforts du rempart
une('F.q1=plein(c=>D6.porteFond(c,1))','F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)})');
const LIEU_DE={7:'porte',8:'rempart1',9:'rempart1B',10:'rempart2',12:'dalle',13:'dalle',14:'breche'},US_DE={7:['doyen'],8:['roi1'],9:['roi1B'],10:['roi2'],11:['selle'],12:['terre'],13:['terre','mons'],14:['doyen','terre','mons2']};
une("lanternCol:'#ffe066'",'lanternCol:LB.BRAND.lantern',6);
/* ---- secoue l'arbre : une déclaration reste si son nom est cité par ce qui reste (prudent : un homonyme garde tout) ---- */
const directs=n=>{const L=[];for(const st of n.type==='Program'||n.type==='BlockStatement'?n.body:n.type==='ForStatement'?[n.init]:/^For(Of|In)/.test(n.type)?[n.left]:[])if(st){if(st.type==='VariableDeclaration')L.push(...st.declarations.flatMap(d=>noms(d.id)));else if(st.type==='FunctionDeclaration')L.push(st.id.name)}return L};
const ids=(n,o,out)=>{if(!n||typeof n.type!=='string')return;if(n.type==='Identifier'){out.add(n.name);return}
  if(n.type==='MemberExpression'){ids(n.object,o,out);if(n.computed)ids(n.property,o,out);else out.add('.'+n.property.name);return}
  if(n.type==='Property'){if(n.computed)ids(n.key,o,out);ids(n.value,o,out);if(!n.computed&&n.key.name)out.add('.'+n.key.name);return}
  const caches=/Function/.test(n.type)?n.params.flatMap(noms):directs(n),L=caches.length?new Set():out;
  for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>ids(x,o,L));else if(v&&typeof v==='object')ids(v,o,L)}
  if(L!==out){for(const x of caches)L.delete(x);for(const x of L)out.add(x)}};
const noms=p=>p.type==='Identifier'?[p.name]:p.type==='ObjectPattern'?p.properties.flatMap(q=>noms(q.value)):p.type==='ArrayPattern'?p.elements.flatMap(q=>q?noms(q):[]):p.type==='AssignmentPattern'?noms(p.left):[];
const N=n=>{const o=new Set();ids(n,0,o);return o};
function garde(corps,racines,txt){/* corps : instructions d'un bloc ; rend le texte gardé */
  const U=[];for(const st of corps){if(st.type==='VariableDeclaration')for(const d of st.declarations){if(d.id.type==='ObjectPattern')for(const q of d.id.properties)U.push({st,d,q,n:noms(q.value),r:N(d.init),txt:null});else U.push({st,d,n:noms(d.id),r:null,node:d.init})}
    else if(st.type==='FunctionDeclaration')U.push({st,n:[st.id.name],r:null,node:st});else U.push({st,n:[],r:null,node:st,libre:1})}
  const veux=new Set(racines),pris=new Set();let bouge=true;
  const module_=u=>u.node&&u.node.type==='CallExpression'&&u.node.callee.type==='ArrowFunctionExpression'&&u.node.callee.body.type==='BlockStatement'&&u.node.callee.body.body.some(z=>z.type==='ReturnStatement'&&z.argument&&z.argument.type==='ObjectExpression');
  while(bouge){bouge=false;for(const u of U){if(pris.has(u)||!(u.libre||u.n.some(x=>veux.has(x))))continue;pris.add(u);bouge=true;u.mod=module_(u);if(u.mod)continue;if(u.q)veux.add('.'+u.q.key.name);for(const x of u.r||N(u.node))veux.add(x)}
    for(const u of pris)if(u.mod){const b=u.node.callee.body.body,ret=b.find(z=>z.type==='ReturnStatement').argument,P=ret.properties.filter(p=>veux.has('.'+p.key.name)||p.key.name==='init'),k=P.map(p=>p.key.name).join();if(u.k===k)continue;u.k=k;bouge=true;
      const rac=new Set(P.flatMap(p=>[...N(p.value)])),g=garde(b.filter(z=>z.type!=='ReturnStatement'),rac,txt);u.txt=`(()=>{${g.txt}\nreturn{${P.map(p=>txt.slice(p.start,p.end)).join(',')}}})()`;for(const x of g.veux)veux.add(x)}}
  const L=[];let av=null;for(const st of corps){const us=U.filter(u=>u.st===st&&pris.has(u));if(!us.length)continue;
    const c=txt.slice(av==null?st.start:av,st.start);
    if(st.type!=='VariableDeclaration'){L.push(txt.slice(st.start,st.end));continue}
    const D=[],vu=new Set();for(const u of us){if(vu.has(u.d))continue;vu.add(u.d);if(u.q)D.push('{'+us.filter(z=>z.d===u.d).map(z=>txt.slice(z.q.start,z.q.end)).join(',')+'}='+txt.slice(u.d.init.start,u.d.init.end));else D.push(txt.slice(u.d.id.start,u.d.id.end)+(u.d.init?'='+(u.txt||txt.slice(u.d.init.start,u.d.init.end)):''))}
    L.push(st.kind+' '+D.join(',\n ')+';')}
  return{txt:L.join('\n'),veux}}
// un objet { clé: … } dont on ne garde que certaines clés
const filtre=(nom,clefs)=>{const A=acorn.parse('(()=>{'+src+'})()',{ecmaVersion:2022}),b=A.body[0].expression.callee.body.body;for(const st of b)if(st.type==='VariableDeclaration')for(const d of st.declarations)if(d.id.name===nom){const o=6;if(d.init.type==='ArrayExpression'){src=src.slice(0,d.init.start-o)+'{'+d.init.elements.map((x,k)=>clefs.includes(k)?k+':'+src.slice(x.start-o,x.end-o):0).filter(Boolean).join(',\n')+'}'+src.slice(d.init.end-o);return}
    src=src.slice(0,d.init.start-o)+'{'+d.init.properties.filter(p=>clefs.includes(p.key.name!=null?p.key.name:p.key.value)).map(p=>src.slice(p.start-o,p.end-o)).join(',')+'}'+src.slice(d.init.end-o);return}throw new Error(nom)};
filtre('N',PL);filtre('RESTES',PL.map(k=>LIEU_DE[k]));filtre('USES',PL.flatMap(k=>US_DE[k]||[]));
// P6 : ne cuire que les calques de ces plans
if(Math.max(...PL)<8){let k=src.indexOf('  F.s0=plein(');src=src.slice(0,k)+src.slice(src.indexOf('\nreturn{V,raccord',k)).replace(/^\n/,'}\n').replace(/^/,'');src=src.replace("Q.an1=anneau(31,.44);Q.an2=anneau(57,.3);",'').replace(";Q.luneR=lune(172)",'')}
// et, avec plusieurs phases, seulement ceux de la phase jouée (init(n)) : 1 la porte (vue aussi de l'entrée de la II), 2 le rempart, 3 la brèche (vue aussi de la fin de la II)
if(Math.max(...PL)>=8){une('function init(){Q.aV=','function init(n){Q.aV=');une('  F.q0=plein(','  if(n<3){F.q0=plein(');une(';F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)});',';F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)})}');une('  F.s0=plein(','  if(n===2){F.s0=plein(');une('F.s2=plein(c=>D6.rempFond(c,2));F.t1=','F.s2=plein(c=>D6.rempFond(c,2))}if(n>1)F.t1=')}
const txt='(()=>{'+src+'})()',A=acorn.parse(txt,{ecmaVersion:2022}),g=garde(A.body[0].expression.callee.body.body.filter(z=>z.type!=='ReturnStatement'&&!/^(FILMS|for)/.test(txt.slice(z.start,z.start+5))),['N','voile','S'],txt);
const S6=[...new Set((g.txt.match(/S6\.[A-Za-z0-9_]+/g)||[]).map(x=>x.slice(3)))];
const H=`/* ---------- les scènes de phase, portées des cinématiques validées (docs/planches/src-c6-scenes) : plans ${PL.join(', ')} ----------
   Fabriqué par tools/c6_scenes.js, ne pas retoucher ici. draw(c, n, t) : le plan n à t secondes, comme dans la planche. */
const SCENES_F=(()=>{const S6={${S6.map(x=>({carcasse:'carcasse:VD.carcasse',VI:'VI:P3.restes.verre',JO:'JO:P3.restes.jour',R1:'R1:P2.R1'})[x]||x).join(',')}};
`;
g.txt=g.txt.replace('return{H2,ez,S01,nuage','return{LC,H2,ez,S01,nuage');if(!g.txt.includes('return{LC,'))throw new Error('M6 : LC');
fs.writeFileSync(R+'/chapters/ch6-the-breach/src/js/19-y-scenes.js',H+g.txt+`
const D_={${PL.map(k=>k+':'+(+/\bd:([\d.]+)/.exec('')||0)).join(',')}};
/* libere : ses calques rendus (le Roi et le Monstre compris si roi) ; init les refait */
return{*init(n){MO.init();yield;RS.init();P6.init(n);yield;DY.init()},libere(roi){const vide=(o,L)=>{for(const k of L||Object.keys(o))delete o[k]};M6.LC.forEach(LB.mem.zero);M6.LC.length=0;${PL.includes(14)?'for(const k in CEL_){LB.mem.zero(CEL_[k].L);delete CEL_[k]}':''}for(const o of [P6.Q,D6.F])for(const k of o===D6.F?['q0','qn','q1','s0','s1','s2','t1']:Object.keys(o))if(o[k]&&o[k].getContext)LB.mem.zero(o[k]);for(const o of [P6.Q,US,LIEUX,...(roi?[RS.Q,MO.Q]:[])])vide(o);vide(D6.F,['q0','qn','q1','s0','s1','s2','t1'])},draw(c,n,t,d){VIE.cine=1;c.save();N[n](c,cl(t/d),t,LB.lang.cur);c.restore();VIE.cine=0;D6.vign(c,.42)}}})();
`.replace(/const D_=.*\n/,''));
console.log(g.txt.length,S6.join(' '));
