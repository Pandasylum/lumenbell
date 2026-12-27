// C7 : ne garde du moteur réuni par c7_montee.py ou c7_premier.py que ce que ses racines appellent (c6_arbre.js). Usage : node c7_arbre.js [options] entrée sortie racine,racine
// --bloc : la sortie est un bout de code nu ; sinon un module, réglé par --objet, --titre, --source, --planche (par défaut, la montée)
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),{garde}=require('./c6_arbre.js');
const O={objet:'C7M',titre:'la montée : les six salles, leurs géants, leurs combos et leurs fins',source:'tools/c7_montee.py',planche:'docs/planches/src-c7-montee-combos'},L=process.argv.slice(2);let bloc=false;
while(L[0].startsWith('--')){const n=L.shift().slice(2);if(n==='bloc')bloc=true;else O[n]=L.shift()}
const [E,S,RA]=L,txt='(()=>{'+fs.readFileSync(E,'utf8')+'\n})()';
const A=acorn.parse(txt,{ecmaVersion:2022}),B=A.body[0].expression.callee.body.body,g=garde(B,RA.split(','),txt,1);
fs.writeFileSync(S,bloc?g.txt:`/* ---------- ${O.titre} ----------
   Fabriqué par ${O.source} d'après les planches validées (${O.planche}), ne pas retoucher ici. */
const ${O.objet}=(()=>{'use strict';
${g.txt}
return ${RA.split(',').length>1?'{'+RA+'}':RA}})();
`);console.log('gardé :',g.txt.length,'sur',txt.length);
