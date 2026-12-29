// Voix de la Veilleuse (LB.heroine) : un seul son du joueur a une voix (encaisser, le grognement du coup reçu) ; sa version femme existe,
// est declaree dans les 7 chapitres comme encaisser, est creditee, et la substitution tient en un endroit (shared/js/12-audio.js). Statique, quelques ms.
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..');
const errs=[];const ok=(c,m)=>{if(!c){errs.push(m);console.log('KO',m)}else console.log('ok',m)};
const ch=fs.readdirSync(path.join(R,'chapters')).filter(d=>/^ch\d/.test(d));
ok(ch.length===7,'7 chapitres');
for(const d of ch){const j=JSON.parse(fs.readFileSync(path.join(R,'chapters',d,'chapter.json'),'utf8')).sounds,h=j.encaisser,f=j['encaisser-f'];
  ok(!!h&&!!f&&f.fichier==='encaisser-c1-f'&&f.groupe===h.groupe,d+' : encaisser-f declare comme encaisser (meme groupe)')}
const mp3=path.join(R,'shared/sounds/encaisser-c1-f.mp3');ok(fs.existsSync(mp3)&&fs.statSync(mp3).size<8000,'fichier femme present et leger');
const cr=JSON.parse(fs.readFileSync(path.join(R,'tools/son/cc0/credits.json'),'utf8'));ok(cr['encaisser-c1-f']&&cr['encaisser-c1-f'].id===464673,'licence dans credits.json');
const au=fs.readFileSync(path.join(R,'shared/js/12-audio.js'),'utf8');ok(/FEMME=\{'encaisser':'encaisser-f'\}/.test(au)&&/LB\.heroine&&LB\.heroine\(\)&&FEMME\[n\]/.test(au),'substitution dans LB.audio.play, selon LB.heroine()');
const st=fs.readFileSync(path.join(R,'shared/js/16-hero.js'),'utf8');ok(/touche:\[\['encaisser'/.test(st),'les chapitres jouent toujours le nom encaisser (un seul endroit)');
console.log(errs.length?'ECHEC':'OK');process.exit(errs.length?1:0);
