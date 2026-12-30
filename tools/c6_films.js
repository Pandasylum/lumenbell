// C6 : porte dans le jeu les plans de l'intro et de la fin (cinématiques validées, docs/planches/src-c6-scenes), sans les recopier à la main.
// Usage : ACORN=<dossier de node_modules/acorn> node tools/c6_films.js
// Fabrique la planche (build.py cines), en garde seulement ce que ces plans appellent, et écrit chapters/ch6-the-breach/src/js/19-x-films.js. Ne pas retoucher ce fichier à la main : changer la planche ou cet outil, et relancer.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),acorn=require(process.env.ACORN||'acorn'),{garde,matiere}=require('./c6_arbre.js');
const R=path.resolve(__dirname,'..'),PL=[0,1,2,3,4,5,15,16,17,18,19,20,21,22],T=path.join(require('os').tmpdir(),'c6-cines-films.html');
execFileSync('python3',[R+'/docs/planches/src-c6-scenes/build.py','cines',T,'--sans-son']);
const s=fs.readFileSync(T,'utf8'),i=s.lastIndexOf('/*',s.lastIndexOf('la matière du spectacle')),a=s.indexOf('/* ---------- LB.vortex',i),j=s.indexOf('{fenteCiel,creuxCiel,coudeB,T6,RU6,DN}=S6;',a),e=s.indexOf('\n})();',s.indexOf('return{D6,TI,S6,sons',j));
// la rue de l'intro : les maisons à volume, dans leur propre fuite
const r0=s.indexOf('const T6R=',a),r1=s.indexOf('\nreturn{RUE,rempart,q3,longue,pignon}};',r0),T6R=s.slice(r0,s.indexOf('};',r1)+2);
let src=s.slice(i,a)+'\n'+T6R+'\n'+s.slice(s.indexOf('\n',j)+1,e);
const une=(x,y,n)=>{const k=src.split(x).length-1;if(k!==(n||1))throw new Error(k+' × '+x.slice(0,70));src=src.split(x).join(y)};
src=matiere(src);
une('S6.T6R(','T6R(',2);
une("=>{if(a>0){const z=1+a*2.200/540","=>{if(a>0&&!LB.motion.reduced()&&LB.access.get('shake')){const z=1+a*2.200/540");
une("voile(c,'#fff2d8',q>0?.22*","voile(c,'#fff2d8',q>0?LB.access.voile()*.22*");
// P6.init ne cuit que ce qu'on lui nomme ; R6 sait rendre ses maisons
une("function init(){Q.aV=","function init(V){if(V.base){Q.aV=");une("Q.an1=anneau(31,.44);Q.an2=anneau(57,.3);","}if(V.l3){Q.an1=anneau(31,.44);Q.an2=anneau(57,.3);F.t1=plein(c=>D6.brFond(c,1))}");
une("Q.lune=lune(150);Q.luneR=lune(172);","if(V.lune)Q.lune=lune(150);if(V.l2)Q.luneR=lune(172);");
// les traces du septième coup : leur place est celle du contre de l'ultime (phase III), écrite ici pour ne pas dépendre de ses plans
une("Lx_(3,S6.BRECHE_J())","Object.assign(S6.BRECHE_J(),{xc:653.208,xf:653.208})");une("  F.q0=plein(","  if(V.l1){F.q0=plein(");une("F.q1=plein(c=>D6.porteFond(c,1));","F.q1=plein(c=>{D6.porteFond(c,1);D6.fondV(c)})}");
une("  F.s0=plein(","  if(V.l2){F.s0=plein(");une("F.s2=plein(c=>D6.rempFond(c,2));F.t1=plein(c=>D6.brFond(c,1));","F.s2=plein(c=>D6.rempFond(c,2))}");
for(const n of ['chaine','ruine'])une("  mk('"+n+"',","  if(V."+n+")mk('"+n+"',");for(const n of ['griffe','branche']){const a=src.indexOf("  mk('"+n+"',"),b=src.indexOf('\n',a);src=src.slice(0,a)+(n==='branche'?'}':'')+src.slice(b+1)}
{const a=src.indexOf('const R6=('),b=src.indexOf('\nreturn{',a);if(a<0||b<0)throw new Error('R6');src=src.slice(0,b)+"\nconst rend=()=>{for(const m of M||[]){LB.mem.zero(m.L);for(const v of m.V||[])v&&LB.mem.zero(v.L)}for(const L of [...(RV||[]),FU])LB.mem.zero(L);M=DAL=RV=FU=null};\nreturn{rend,"+src.slice(b+8)}
une('return{H2,ez,S01,nuage','return{LC,H2,ez,S01,nuage');
// la brèche derrière eux ne bouge presque pas : elle passe par le calque de fond_ (c6_films_prep.js)
une("()=>P6.breche(c,t*.4,","c=>P6.breche(c,t*.4,",3);une("const abime=(c,n,f,d,t)=>{const q=lieu(n);q.peint(c,f);q.traces(c,d,t)}","const abime=(c,n,f,d,t)=>fond_(c,t,c=>{const q=lieu(n);q.peint(c,()=>f(c));q.traces(c,d,t)})");

// le rempart en deux temps, pour le menu : arriere = ce qui est derrière le parapet, avant = le parapet et ce qui est devant
une("D6.rempart(c,t,{...o,fond:c=>{loin(c,14,F.s0)","const fond_r=c=>{loin(c,14,F.s0)");une("if(o.vide)o.vide(c)}})}","if(o.vide)o.vide(c)};if(o.arriere)fond_r(c);else D6.rempart(c,t,{...o,fond:o.avant?()=>{}:fond_r})}");
src=src.replace(/lanternCol:'#ffe066'/g,'lanternCol:LB.BRAND.lantern');
// la rue se cuit maison par maison, une par image
une("const init=()=>{K6.R.pc6=","const init=function*(){K6.R.pc6=");une("M=[...GA.map((_,i)=>cuit(G,i,1)),...DR.map((_,i)=>cuit(D,i,0))].sort(","const N_=[];for(const [T_,L,g] of [[G,GA,1],[D,DR,0]])for(let i=0;i<L.length;i++){N_.push(cuit(T_,i,g));yield}M=N_.sort(");
const AST=()=>acorn.parse('(()=>{'+src+'})()',{ecmaVersion:2022}).body[0].expression.callee.body.body,o6=6;
const filtre=(nom,clefs)=>{for(const st of AST())if(st.type==='VariableDeclaration')for(const d of st.declarations)if(d.id.name===nom){
  const L=d.init.type==='ArrayExpression'?d.init.elements.map((x,k)=>clefs.includes(k)?k+':'+src.slice(x.start-o6,x.end-o6):0).filter(Boolean):d.init.properties.filter(p=>clefs.includes(p.key.name!=null?p.key.name:p.key.value)).map(p=>src.slice(p.start-o6,p.end-o6));
  src=src.slice(0,d.init.start-o6)+'{'+L.join(',\n')+'}'+src.slice(d.init.end-o6);return}throw new Error(nom)};
filtre('N',PL);filtre('RESTES',['breche']);filtre('USES',['doyen']);
// ce que chaque plan demande : écrit ici, avant de secouer l'arbre, pour que rien d'autre ne soit gardé
const PREP=fs.readFileSync(__dirname+'/c6_films_prep.js','utf8');src+='\n'+PREP;
const txt='(()=>{'+src+'})()',A=acorn.parse(txt,{ecmaVersion:2022}),g=garde(A.body[0].expression.callee.body.body.filter(z=>z.type!=='ReturnStatement'&&!/^(FILMS|for)/.test(txt.slice(z.start,z.start+5))),['N','PREPARE','DESSINE','SUIVRE','MENU6','S'],txt);
const S6=[...new Set((g.txt.match(/S6\.[A-Za-z0-9_]+/g)||[]).map(x=>x.slice(3)))];
fs.writeFileSync(R+'/chapters/ch6-the-breach/src/js/19-x-films.js',`/* ---------- l'intro et la fin, portées des cinématiques validées (docs/planches/src-c6-scenes) : plans ${PL.join(', ')} ----------
   Fabriqué par tools/c6_films.js, ne pas retoucher ici. draw(c, n, t, d) : le plan n à t secondes, comme dans la planche ; prepare(n) : cuit d'avance ce que le plan n demande, une étape par yield ; suivre(c, t) : le fond du carton « à suivre » ; menu : le rempart du menu. */
const FILMS_F=(()=>{const S6={${S6.map(x=>({carcasse:'carcasse:VD.carcasse',VI:'VI:()=>restes6([[VITRAIL_L(),{xf:760}]])[0]',JO:'JO:()=>restes6([[JOUR_L(),{xf:650}]])[0]'})[x]||x).join(',')}};
`+g.txt+`
return{ordre:ordre_,prepare:PREPARE,draw:DESSINE,suivre:SUIVRE,menu:MENU6}})();
`);
console.log(g.txt.length,S6.join(' '));
