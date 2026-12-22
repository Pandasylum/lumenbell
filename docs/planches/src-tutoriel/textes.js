// tire les textes de tuto.js pour le tableau de la planche
const fs=require('fs');const s=fs.readFileSync(__dirname+'/tuto.js','utf8');const g=(a,b)=>{const i=s.indexOf(a);return s.slice(i+a.length,s.indexOf(b,i))};
const TX=eval('('+g('const TX=','\nconst CMD').replace(/;$/,'')+')'),CMD=eval('('+g('const CMD=','\nconst FERME').replace(/;$/,'')+')'),G=eval('('+g('const G=','\nconst TX').replace(/;$/,'')+')');
const CH={block:'I',dodge:'I',riposte:'I',parfait:'I',tot:'I',still:'II',hold:'II',release:'III',jump:'IV'};
const AV={block:['Bloquer',"Un seul appui, à l'instant juste : le coup s'arrête net."],dodge:['Esquiver',"Un seul appui, à l'instant juste : tu glisses hors de sa trajectoire."],hold:['Tenir',"Maintiens l'appui : ton blocage tient, un dôme t'enveloppe."],release:['Relâcher',"Maintiens l'appui, puis relâche au moment du contact : le coup est repoussé."],still:['Rester en place',"Parfois, l'esquive est une erreur de jugement : sache rester en place."]};
process.stdout.write('const TEXTES='+JSON.stringify(Object.keys(TX).map(id=>({av:AV[id],en:[TX[id][0][0],TX[id][1][0]],fr:[TX[id][0][1],TX[id][1][1]],ch:CH[id],...(CMD[id]||CMD[G[id]])})))+';');
