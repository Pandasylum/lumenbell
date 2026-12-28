// Secoue l'arbre d'une planche : ne garde d'un bloc de code que ce que ses racines appellent. Partagé par c6_scenes.js et c6_films.js.
/* ---- secoue l'arbre : une déclaration reste si son nom est cité par ce qui reste (prudent : un homonyme garde tout) ---- */
const directs=n=>{const L=[];for(const st of n.type==='Program'||n.type==='BlockStatement'?n.body:n.type==='ForStatement'?[n.init]:/^For(Of|In)/.test(n.type)?[n.left]:[])if(st){if(st.type==='VariableDeclaration')L.push(...st.declarations.flatMap(d=>noms(d.id)));else if(st.type==='FunctionDeclaration')L.push(st.id.name)}return L};
const ids=(n,o,out)=>{if(!n||typeof n.type!=='string')return;if(n.type==='Identifier'){out.add(n.name);return}
  if(n.type==='MemberExpression'){ids(n.object,o,out);if(n.computed)ids(n.property,o,out);else out.add('.'+n.property.name);return}
  if(n.type==='Property'){if(n.computed)ids(n.key,o,out);ids(n.value,o,out);if(!n.computed&&n.key.name)out.add('.'+n.key.name);return}
  const caches=/Function/.test(n.type)?n.params.flatMap(noms):directs(n),L=caches.length?new Set():out;
  for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>ids(x,o,L));else if(v&&typeof v==='object')ids(v,o,L)}
  if(L!==out){for(const x of caches)L.delete(x);for(const x of L)out.add(x)}};
const noms=p=>p.type==='Identifier'?[p.name]:p.type==='RestElement'?noms(p.argument):p.type==='ObjectPattern'?p.properties.flatMap(q=>noms(q.value||q)):p.type==='ArrayPattern'?p.elements.flatMap(q=>q?noms(q):[]):p.type==='AssignmentPattern'?noms(p.left):[];
const N=n=>{const o=new Set();ids(n,0,o);return o};
function garde(corps,racines,txt,profond){/* corps : instructions d'un bloc ; rend le texte gardé. profond : un module dans un module sait aussi ce que l'extérieur lui demande (c7_arbre.js) */
  const U=[];for(const st of corps){if(st.type==='VariableDeclaration')for(const d of st.declarations){if(d.id.type==='ObjectPattern')for(const q of d.id.properties)U.push({st,d,q,n:noms(q.value),r:N(d.init),txt:null});else U.push({st,d,n:noms(d.id),r:null,node:d.init})}
    else if(st.type==='FunctionDeclaration')U.push({st,n:[st.id.name],r:null,node:st});else U.push({st,n:[],r:null,node:st,libre:1})}
  const veux=new Set(racines),pris=new Set();let bouge=true;
  const module_=u=>u.node&&u.node.type==='CallExpression'&&u.node.callee.type==='ArrowFunctionExpression'&&!u.node.callee.params.length&&u.node.callee.body.type==='BlockStatement'&&u.node.callee.body.body.some(z=>z.type==='ReturnStatement'&&z.argument&&z.argument.type==='ObjectExpression'&&z.argument.properties.every(p=>p.type==='Property'&&p.key.name));
  /* un module qui change un objet du dehors (K6.chaine=…) compte même si personne ne le nomme */const dehors_=u=>{if(!module_(u))return 0;const B=u.node.callee.body,I=new Set(directs(B));return B.body.some(z=>z.type==='ExpressionStatement'&&z.expression.type==='AssignmentExpression'&&z.expression.left.type==='MemberExpression'&&z.expression.left.object.type==='Identifier'&&!I.has(z.expression.left.object.name))};
  if(profond)for(const u of U)if(!u.q&&dehors_(u)){u.libre=1;console.log('change le dehors :',u.n.join())}
  while(bouge){bouge=false;for(const u of U){if(pris.has(u)||!(u.libre||u.n.some(x=>veux.has(x))))continue;pris.add(u);bouge=true;u.mod=module_(u);if(u.mod)continue;if(u.q)veux.add('.'+u.q.key.name);for(const x of u.r||N(u.node))veux.add(x)}
    for(const u of pris)if(u.mod){const b=u.node.callee.body.body,ret=b.find(z=>z.type==='ReturnStatement').argument,P=ret.properties.filter(p=>veux.has('.'+p.key.name)||p.key.name==='init'),dehors=profond?[...veux].filter(x=>x[0]==='.'):[],k=P.map(p=>p.key.name).join()+dehors.length;if(u.k===k)continue;u.k=k;bouge=true;
      const rac=new Set([...dehors,...P.flatMap(p=>[...N(p.value)])]),g=garde(b.filter(z=>z.type!=='ReturnStatement'),rac,txt,profond);u.txt=`(()=>{${g.txt}\nreturn{${P.map(p=>txt.slice(p.start,p.end)).join(',')}}})()`;for(const x of g.veux)veux.add(x)}}
  const L=[];let av=null;for(const st of corps){const us=U.filter(u=>u.st===st&&pris.has(u));if(!us.length)continue;
    const c=txt.slice(av==null?st.start:av,st.start);
    if(st.type!=='VariableDeclaration'){L.push(txt.slice(st.start,st.end));continue}
    const D=[],vu=new Set();for(const u of us){if(vu.has(u.d))continue;vu.add(u.d);if(u.q)D.push('{'+us.filter(z=>z.d===u.d).map(z=>txt.slice(z.q.start,z.q.end)).join(',')+'}='+txt.slice(u.d.init.start,u.d.init.end));else D.push(txt.slice(u.d.id.start,u.d.id.end)+(u.d.init?'='+(u.txt||txt.slice(u.d.init.start,u.d.init.end)):''))}
    L.push(st.kind+' '+D.join(',\n ')+';')}
  return{txt:L.join('\n'),veux}}
// ce que le jeu peint mieux que la planche : le pan de mur du premier plan prend les pierres taillées du chapitre, le tunnel ses nuées molles (K6.taille et D6.tourbillon, 28 déc. 2026)
function matiere(s){const une=(x,y)=>{if(s.split(x).length!==2)throw new Error('matiere : '+x.slice(0,70));s=s.split(x).join(y)};
  une("poly(c,[[a+1.5,y+1.5],[b-e-1.5,y+(fin?4:1.5)],[b-1.5,y+h-1],[a+1.5,y+h-1]],T('pierre',v));","K6.taille(c,[[a+1.5,y+1.5],[b-e-1.5,y+(fin?4:1.5)],[b-1.5,y+h-1],[a+1.5,y+h-1]],0,0,v+.03,1,j*31+i*7);");
  /* l'escalier du mur (plan 24), absent des films de l'intro et de la fin */if(s.includes('const volee=(c,a,b)=>')){
    une("[x-3+PF[0],y+PF[1]],[x-3+PF[0],y+DY+PF[1]]],T('pierre',.2+.03*(i%3)));","[x-3+PF[0],y+PF[1]],[x-3+PF[0],y+DY+PF[1]]],T('pierre',.1));K6.taille(c,[[x-3+PF[0],y+PF[1]],[x-3,y],[x-3,y+DY],[x-3+PF[0],y+DY+PF[1]]],0,0,.2+.03*(i%3),-1,i*17+3);");
    une("[x+DX+PF[0],y+PF[1]],[x-3+PF[0],y+PF[1]]],T('pierre',.56+.05*(i%3)));","[x+DX+PF[0],y+PF[1]],[x-3+PF[0],y+PF[1]]],T('pierre',.3));K6.taille(c,[[x-3+PF[0],y+PF[1]],[x+DX+PF[0],y+PF[1]],[x+DX,y],[x-3,y]],0,0,.5+.05*(i%3),-1,i*19+7);");
    une("poly(c,[[X+o,Y],[X+o+w,Y],[X+o+w-2,Y+h],[X+o+2,Y+h]],T('pierre',.3+.05*H2(i,o+3)));","K6.taille(c,[[X+o,Y],[X+o+w,Y],[X+o+w-2,Y+h],[X+o+2,Y+h]],0,0,.3+.05*H2(i,o+3),-1,i*23+o);")}
  /* le balcon de la fin : les montants de la porte sont un mur qu'on lit, son épaisseur en pierres d'angle au jour du ciel */if(s.includes('les montants de la porte, ouverte')){
    une("(x)=>.1+.14*(k?(x-a)/(b-a):1-(x-a)/(b-a)),k+61)","(x)=>.17+.2*Math.pow(k?(x-a)/(b-a):1-(x-a)/(b-a),1.6),k+61)");
    une("poly(c,[[x,540],[x,-10],[x+s*40,-10],[x+s*40,540]],T('pierre',.3));for(let i=0;i<9;i++){const y=30+i*60,u=(540-y)/550,l=x,w=40;ligne(c,[[l,y],[l+s*w,y+10*(1-u)-4]],T('ombre',.05,.7),1.4);if(i%2)poly(c,[[l,y],[l+s*w,y+10*(1-u)-4],[l+s*w,y+58],[l,y+60]],T('pierre',.36,.6))}","poly(c,[[x,540],[x,-10],[x+s*40,-10],[x+s*40,540]],T('pierre',.12));const fy=(y,d)=>y+(300-y)*.085*d;for(let i=0,y=-34;y<560;i++){const h=42+16*H2(i,k+301),m=i%2?.36:.64,v=.4+.06*(H2(i,k+307)-.5);for(const [d0,d1,z] of [[0,m,-.07],[m,1,.05]]){const X0=x+s*40*d0+.7,X1=x+s*40*d1-.7,A=[X0,fy(y+.8,d0)],Z=[X1,fy(y+.8,d1)],V=[X1,fy(y+h-.8,d1)],U=[X0,fy(y+h-.8,d0)];K6.taille(c,s>0?[A,Z,V,U]:[[X1-1.4*0,Z[1]],[X0,A[1]],[X0,U[1]],[X1,V[1]]],0,0,v+z,s,i*29+k*7+(d0?3:0))}y+=h}/* l'ombre du mur gagne l'intérieur */c.fillStyle=lg(c,x,0,x+s*40,0,[[0,'rgba(6,4,18,.42)'],[1,'rgba(6,4,18,0)']]);c.fillRect(Math.min(x,x+s*40),-10,40,550);")}
  /* les pierres du tunnel sont des morceaux du mur ; seules les plus proches, floues de vitesse, restent des éclats */une("c.rotate(i+t*(H2(i,67)-.5)*(o.tour||1.1));","{const w=i+t*(H2(i,67)-.5)*(o.tour||1.1);if(i%3&&s<44&&!o.av){RU6.volante(c,s,w,i,x,y,.42,'pierre');c.restore();continue}c.rotate(w)}");
  const i=s.indexOf('const r=rn(seed);for(let j=5;j>=0;j--)',s.indexOf('function anneau(seed,v)')),j=s.indexOf('/* bords fondus',i);if(i<0||j<0)throw new Error('matiere : anneau');
  return s.slice(0,i)+"D6.tourbillon(c,0,0,{s:seed,sx:1,sy:1,r0:180,pas:46,n:6,v,boite:[-450,-450,900,900]});D6.courant(c,{s:seed+2,r0:150,r1:450,v:v*2.4,n:1});\n  "+s.slice(j)}
module.exports={garde,matiere,noms,N};
