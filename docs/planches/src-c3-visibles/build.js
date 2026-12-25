// node build.js [sortie] : la planche, bâtie sur le vrai jeu (site/ch3/index.html). Rien d'ici ne va dans le jeu avant validation.
const fs=require('fs'),path=require('path'),{chapitre,R}=require('../../../tools/timings/page_chapitre.js');
let s=chapitre('ch3','\n'+fs.readFileSync(path.join(__dirname,'planche.js'),'utf8'));
for(const [a,b] of require('./accroches.js')){const n=s.split(a).length-1;if(n!==1)throw new Error(n+' fois : '+a.slice(0,90));s=s.replace(a,()=>b)}
s=s.replace('<!--POLICES-->',()=>'<style>'+fs.readFileSync(path.join(R,'site/fonts.css'),'utf8')+'</style>').replace(/<title>[^<]*<\/title>/,'<title>Chapitre III · Défauts visibles repris</title><meta name="claude:search" content="Planche avant / après de cinq scènes animées du chapitre III d\'un jeu : bras de racines qui sortent de terre, ronces qui poussent puis brûlent, onde de feu, cloche prise par les racines. On choisit une scène, on compare, on clique dans la barre du temps, on met en pause ou au ralenti.">');
const o=process.argv[2]||path.join(__dirname,'../c3-visibles.html');fs.writeFileSync(o,s);console.log(o,s.length);
