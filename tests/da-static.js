// Cliquet DA (docs/DA-REGLES.md) : le rendu du Chapitre I fait foi. Statique, sans navigateur.
// Compte, par fichier source de chapitre (chapters/*/src/js/*.js), les halos (glow…(, shadowBlur=, composite 'screen').
// Les dégradés ne sont plus comptés : le C1 en emploie lui-même pour le corps des masses. Échec si un fichier dépasse son plafond de tests/da-baseline.json
// ou si un nouveau fichier en contient. Le plafond ne monte jamais sans décision (docs/decisions) : il baisse seulement.
// Usage : node da-static.js [--update|--init]   (--update : abaisse les plafonds, refuse de les relever ; --init : crée le fichier)
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),BASE=path.join(__dirname,'da-baseline.json');
const count=src=>({halo:(src.match(/\bglow\w*\(|shadowBlur\s*=|globalCompositeOperation\s*=\s*['"]screen['"]/g)||[]).length});
const now={};
for(const ch of fs.readdirSync(path.join(root,'chapters'))){const d=path.join(root,'chapters',ch,'src/js');if(!fs.existsSync(d))continue;
 for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js'))){const c=count(fs.readFileSync(path.join(d,f),'utf8'));if(c.halo)now[`${ch}/${f}`]=c}}
const base=fs.existsSync(BASE)?JSON.parse(fs.readFileSync(BASE,'utf8')):{};
const errs=[],lower=[];
for(const [k,c] of Object.entries(now)){const b=base[k]||{halo:0};
 for(const m of ['halo']){if(c[m]>b[m])errs.push(`DA : ${k} a ${c[m]} halos (plafond ${b[m]}). Pas de nouveau grand halo : lumière chaude unique, lueur en petit sprite (docs/DA-REGLES.md). Plafond relevable seulement par une décision.`);if(c[m]<b[m])lower.push(k)}}
for(const k of Object.keys(base))if(!now[k])lower.push(k);
if(process.argv.includes('--init')){fs.writeFileSync(BASE,JSON.stringify(now,null,1)+'\n');console.log('da-baseline.json créé');process.exit(0)}
if(process.argv.includes('--update')){if(errs.length){console.log(errs.join('\n'));console.log('--update refuse de relever un plafond : écrire une décision (docs/decisions) puis éditer le JSON à la main.');process.exit(1)}
 fs.writeFileSync(BASE,JSON.stringify(now,null,1)+'\n');console.log('da-baseline.json mis à jour');process.exit(0)}
if(errs.length){console.log(errs.join('\n'));process.exit(1)}
console.log('da-static OK'+(lower.length?` (plafonds abaissables : node da-static.js --update)`:''));
