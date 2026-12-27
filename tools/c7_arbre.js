// C7 : ne garde du moteur réuni par c7_montee.py que ce que ses racines appellent (c6_arbre.js). Usage : node c7_arbre.js entrée sortie racine,racine
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),{garde}=require('./c6_arbre.js');
const [,,E,S,RA]=process.argv,txt='(()=>{'+fs.readFileSync(E,'utf8')+'\n})()';
const A=acorn.parse(txt,{ecmaVersion:2022}),B=A.body[0].expression.callee.body.body,g=garde(B,RA.split(','),txt,1);
fs.writeFileSync(S,`/* ---------- la montée : les six salles, leurs géants, leurs combos et leurs fins ----------
   Fabriqué par tools/c7_montee.py d'après les planches validées (docs/planches/src-c7-montee-combos), ne pas retoucher ici. */
const C7M=(()=>{'use strict';
${g.txt}
return ${RA.split(',').length>1?'{'+RA+'}':RA}})();
`);console.log('gardé :',g.txt.length,'sur',txt.length);
