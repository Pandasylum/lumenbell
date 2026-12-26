/* node docs/planches/src-marteler/build.js : fabrique docs/planches/c6-marteler-lisible.html à partir du jeu (site/), du banc et de l'après */
/* planche figée : validée et codée le 26 déc. 2026, elle ne se refait plus sur le jeu actuel (apres.js remplace du code de la PR 683) */
/* le jeu lu est celui de la PR 683 (LB.marteler au Chapitre VI) : une fois fusionnée, rien à dire ; avant, SITE=<sa copie>/site/ node build.js */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),l=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const met=(h,k,v)=>h.split(k).join(v);let h=l('page.html');h=met(h,'/*FONTS*/',fs.readFileSync(path.join(__dirname,'../../../site/fonts.css'),'utf8'));h=met(h,'/*BAS*/',l('bas.html'));h=met(h,'/*PAGE*/',l('page.js'));h=met(h,'/*JEU*/',zlib.gzipSync(require('./pose.js')(),{level:9}).toString('base64'));
const o=path.join(__dirname,'../c6-marteler-lisible.html');fs.writeFileSync(o,h);console.log(o,h.length);
