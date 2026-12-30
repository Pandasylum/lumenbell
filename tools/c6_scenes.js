// C6 : porte dans le jeu les plans de films6.js (cinématiques validées, docs/planches/src-c6-scenes), sans les recopier à la main.
// Usage : ACORN=<dossier de node_modules/acorn> node tools/c6_scenes.js        (tous les plans du jeu ; une liste, 6,7 par exemple, n'écrit que ceux-là : pour un essai seulement ; 6 et 7 = entrée et fin de la phase I, 8 à 10 = phase II, 11 à 14 = phase III)
// Fabrique la planche (build.py cines), en garde seulement ce que ces plans appellent, et écrit chapters/ch6-the-breach/src/js/19-y-scenes.js. Ne pas retoucher ce fichier à la main : ajouter un numéro ici et relancer.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),acorn=require(process.env.ACORN||'acorn'),{garde,matiere}=require('./c6_arbre.js');
const R=path.resolve(__dirname,'..'),PL=(process.argv[2]||'6,7,8,9,10,11,12,13,14,24').split(',').map(Number),T=path.join(require('os').tmpdir(),'c6-cines.html');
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
if(PL.includes(14))une("Lx_(3,S6.BRECHE_J())","Object.assign(S6.BRECHE_J(),{xc:653.2,xf:653.2})");
if(PL.includes(10))une('Lx_(2,S6.CHAINES_F())','...S6.restes6([[S6.CHAINES_F(),{xf:780}]])');// là où il s'abat, à la fin de l'ultime
une("=>{if(a>0){const z=1+a*2.200/540","=>{if(a>0&&!LB.motion.reduced()&&LB.access.get('shake')){const z=1+a*2.200/540");
if(PL.includes(14)){const k=src.indexOf('if(t1<COUPE[14]){'),z=src.indexOf('return}',k);if(k<0||z<0)throw new Error('COUPE[14]');src=src.slice(0,k)+src.slice(z+7);
  for(const x of [".5*choc(t,A,.18)",".98*Math.pow(1-cl((t1-COUPE[14]-.03)/.6),1.6)"])une("voile(c,'#efe0ff',"+x,"voile(c,'#efe0ff',LB.access.voile()*"+x)}
// la lumière qui avale l'image en ouvrant puis en quittant le tunnel (plan 10) : réglage « éclairs réduits »
src=src.replace("voile(c,'#efe0ff',.6*Math.pow(","voile(c,'#efe0ff',LB.access.voile()*.6*Math.pow(").replace("voile(c,'#efe0ff',Math.max(.6*","voile(c,'#efe0ff',LB.access.voile()*Math.max(.6*");
src=src.split("voile(c,'#efe0ff',.34*choc").join("voile(c,'#efe0ff',LB.access.voile()*.34*choc");
src=matiere(src);
// le village de l'intro : son « loin » porte le même nom que celui des plans de combat, et ferait garder toute la rue
if(Math.min(...PL)>5)une('function loin(c,pl){const P=n=>','function loinVillage(c,pl){const P=n=>');
// comme au combat : les vrais contreforts du rempart
une('F.q1=plein(c=>D6.porteFond(c,1))','F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)})');
const LIEU_DE={7:'porte',8:'rempart1',9:'rempart1B',10:'rempart2',12:'dalle',13:'dalle',14:'breche'},US_DE={7:['doyen'],8:['roi1'],9:['roi1B'],10:['roi2'],11:['selle'],12:['terre'],13:['terre','mons'],14:['doyen','terre','mons2']};
une("lanternCol:'#ffe066'",'lanternCol:LB.BRAND.lantern',6);
// un objet { clé: … } dont on ne garde que certaines clés
const filtre=(nom,clefs)=>{const A=acorn.parse('(()=>{'+src+'})()',{ecmaVersion:2022}),b=A.body[0].expression.callee.body.body;for(const st of b)if(st.type==='VariableDeclaration')for(const d of st.declarations)if(d.id.name===nom){const o=6;if(d.init.type==='ArrayExpression'){src=src.slice(0,d.init.start-o)+'{'+d.init.elements.map((x,k)=>clefs.includes(k)?k+':'+src.slice(x.start-o,x.end-o):0).filter(Boolean).join(',\n')+'}'+src.slice(d.init.end-o);return}
    src=src.slice(0,d.init.start-o)+'{'+d.init.properties.filter(p=>clefs.includes(p.key.name!=null?p.key.name:p.key.value)).map(p=>src.slice(p.start-o,p.end-o)).join(',')+'}'+src.slice(d.init.end-o);return}throw new Error(nom)};
// les trous et les marques d'un lieu, taillés d'avance, un par image : sinon tous sur la première image de la fin
if(PL.includes(14))une('if(D)D.pieces(c,-99)}}}return q}','if(D)D.pieces(c,-99)},*cuit(){if(D)yield*D.cuit();const c=LB.prep.toile();for(const Q of R){auLieu6(n==='breche'?3:1,()=>{c.save();Q.marque(c,12,{t:0,Pt:()=>({x:Q.xf}),P:{x:Q.xf},coeur:[Q.xf,GY-170]});c.restore()});yield}}}}return q}');
filtre('N',PL);filtre('RESTES',PL.map(k=>LIEU_DE[k]));filtre('USES',PL.flatMap(k=>US_DE[k]||[]));
// P6 ne cuit que les calques de la phase jouée (init(n)) : 1 la porte (vue aussi de l'entrée de la II), 2 le rempart, 3 la brèche (vue aussi de la fin de la II)
{une('function init(){Q.aV=','function* init(n){Q.aV=');une(';Q.an2=anneau(57,.3);',';yield;Q.an2=anneau(57,.3);yield;');une('morceaux6();/*','if(n>1&&!PORTE6){FAIT6=FAIT6||decoupe6();while(!FAIT6.next().done)yield}/*');/* la porte n'éclate qu'à la fin de la II : rien à préparer en I ; ses morceaux se découpent trois par image */une('const morceaux6=()=>{if(PORTE6)return PORTE6;','let FAIT6=null;const morceaux6=()=>{if(!PORTE6){FAIT6=FAIT6||decoupe6();while(!FAIT6.next().done);}return PORTE6};function* decoupe6(){');une('return PORTE6=R.map((','yield;const O_=[],UN=(');une('x1-x0>40?9:7}})};','x1-x0>40?9:7}};for(let i=0;i<R.length;i++){O_.push(UN(R[i],i));if(i%3===2)yield}PORTE6=O_}');une('  F.q0=plein(','  if(n<3){F.q0=plein(');une(';F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)});',';F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)})}');une('  F.s0=plein(','  if(n===2){F.s0=plein(');une('F.s2=plein(c=>D6.rempFond(c,2));F.t1=','F.s2=plein(c=>D6.rempFond(c,2))}if(n>1)F.t1=')}
// une étape par calque plein cadre (LB.prep), jamais deux dans la même image
for(const x of ['F.q0=plein(c=>D6.porteFond(c,0),1);','F.s0=plein(c=>D6.rempFond(c,0),1);','F.s1=plein(c=>D6.rempFond(c,1));'])une(x,x+'yield;');une('F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)})','F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)});yield');
une("LB.vol.nues(c,x,y,w,h,s,a,b,k,1)},1);F.q1","LB.vol.nues(c,x,y,w,h,s,a,b,k,1)},1);yield;F.q1");une('if(n>1)F.t1=plein(c=>D6.brFond(c,1));','yield;if(n>1)F.t1=plein(c=>D6.brFond(c,1));yield;');
const txt='(()=>{'+src+'})()',A=acorn.parse(txt,{ecmaVersion:2022}),g=garde(A.body[0].expression.callee.body.body.filter(z=>z.type!=='ReturnStatement'&&!/^(FILMS|for)/.test(txt.slice(z.start,z.start+5))),['N','voile','S',...(PL.includes(14)?['coques6','lieu']:[])],txt);
const S6=[...new Set((g.txt.match(/S6\.[A-Za-z0-9_]+/g)||[]).map(x=>x.slice(3)))];
const H=`/* ---------- les scènes de phase, portées des cinématiques validées (docs/planches/src-c6-scenes) : plans ${PL.join(', ')} ----------
   Fabriqué par tools/c6_scenes.js, ne pas retoucher ici. draw(c, n, t) : le plan n à t secondes, comme dans la planche. */
const SCENES_F=(()=>{const S6={${S6.map(x=>({carcasse:'carcasse:VD.carcasse',VI:'VI:P3.restes.verre',JO:'JO:P3.restes.jour',R1:'R1:P2.R1'})[x]||x).join(',')}};
`;
g.txt=g.txt.replace('return{H2,ez,S01,nuage','return{LC,H2,ez,S01,nuage').replace('bouffee,toile,','bouffee,');if(!g.txt.includes('return{LC,'))throw new Error('M6 : LC');
fs.writeFileSync(R+'/chapters/ch6-the-breach/src/js/19-y-scenes.js',H+g.txt+`
const D_={${PL.map(k=>k+':'+(+/\bd:([\d.]+)/.exec('')||0)).join(',')}};
/* libere : ses calques rendus (le Roi et le Monstre compris si roi) ; init les refait */
return{*init(n){if(!MO.Q.cu)yield*MO.initP();yield;RS.init();yield;yield*P6.init(n);DY.init()},${PL.includes(14)?'/* les deux coques de la fin, puis les trous et les marques de la brèche, cuits avant la scène ; n : le plan qui vient */*coques(n){if(n===14){yield*coques6();yield*lieu("breche").cuit()}else yield*lieu("porte").cuit();/* un calque neuf se peint vraiment à sa première pose : une par image */const c=LB.prep.toile();for(const L of [P6.Q.an1,P6.Q.an2,...["t1","fel","fpl","ft","fp","b0","bc","b1","b2",...(n===10?["p0","p1","p2","q0","qn","q1"]:[])].map(k=>D6.F[k])])if(L){c.drawImage(L,0,0);yield}if(n===10){/* pas dechirure : ses lueurs prennent la taille de leur première pose */c.save();creuxCiel(c,D6.DE,0,1,1);c.restore();yield;LB.fx.onde(c,600,GY,60,10,.2,12,["#6a4aa0","#eadcff"],0);yield;/* sa chute, dessinée une fois à blanc : ses murs se peignent un par étape, puis chaque pièce du roi reçoit ses entailles */const F=US.roi2||USES.roi2(),V=new Set;US.roi2=I=>{V.add(I);return I};try{yield*LB.prep.parPieces(()=>{c.save();PS.chute(c,0);c.restore()})}finally{US.roi2=F}for(const I of V){const E=F(I);if(E!==I){LB.prep.peint(E,true);yield}}}},':''}libere(roi){const vide=(o,L)=>{for(const k of L||Object.keys(o))delete o[k]};M6.LC.forEach(LB.mem.zero);M6.LC.length=0;${PL.includes(14)?'for(const k in COQ_){for(const l of ["L","Lp","L2","Lv"])LB.mem.zero(COQ_[k][l]);COQ_[k].Q.forEach(q=>LB.mem.zero(q.I));delete COQ_[k]}':''}for(const o of [P6.Q,D6.F])for(const k of o===D6.F?['q0','qn','q1','s0','s1','s2','t1']:Object.keys(o))if(o[k]&&o[k].getContext)LB.mem.zero(o[k]);for(const o of [P6.Q,US,LIEUX,...(roi?[RS.Q,MO.Q]:[])])vide(o);vide(D6.F,['q0','qn','q1','s0','s1','s2','t1'])},draw(c,n,t,d){VIE.cine=1;c.save();N[n](c,cl(t/d),t,LB.lang.cur);c.restore();VIE.cine=0;D6.vign(c,.42)}}})();
`.replace(/const D_=.*\n/,''));
console.log(g.txt.length,S6.join(' '));
