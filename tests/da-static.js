// Cliquet DA (docs/DA-REGLES.md) : le rendu du Chapitre I fait foi. Statique, sans navigateur.
// Compte, par fichier source de chapitre (chapters/*/src/js/*.js), les dégradés (createLinear/RadialGradient)
// et les halos (glow…(, shadowBlur=, composite 'screen'). Échec si un fichier dépasse son plafond de tests/da-baseline.json
// ou si un nouveau fichier en contient. Le plafond ne monte jamais sans décision (docs/decisions) : il baisse seulement.
// Usage : node da-static.js [--update|--init]   (--update : abaisse les plafonds, refuse de les relever ; --init : crée le fichier)
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),BASE=path.join(__dirname,'da-baseline.json');
const count=src=>({grad:(src.match(/create(?:Linear|Radial)Gradient/g)||[]).length,
 halo:(src.match(/\bglow\w*\(|shadowBlur\s*=|globalCompositeOperation\s*=\s*['"]screen['"]/g)||[]).length});
const now={};
for(const ch of fs.readdirSync(path.join(root,'chapters'))){const d=path.join(root,'chapters',ch,'src/js');if(!fs.existsSync(d))continue;
 for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js'))){const c=count(fs.readFileSync(path.join(d,f),'utf8'));if(c.grad||c.halo)now[`${ch}/${f}`]=c}}
const base=fs.existsSync(BASE)?JSON.parse(fs.readFileSync(BASE,'utf8')):{};
const errs=[],lower=[];
for(const [k,c] of Object.entries(now)){const b=base[k]||{grad:0,halo:0};
 for(const m of ['grad','halo']){if(c[m]>b[m])errs.push(`DA : ${k} a ${c[m]} ${m==='grad'?'dégradés':'halos'} (plafond ${b[m]}). Le C1 fait foi : aplats, pinceau, liseré, calque pré-rendu (docs/DA-REGLES.md).`);if(c[m]<b[m])lower.push(k)}}
for(const k of Object.keys(base))if(!now[k])lower.push(k);
if(process.argv.includes('--init')){fs.writeFileSync(BASE,JSON.stringify(now,null,1)+'\n');console.log('da-baseline.json créé');process.exit(0)}
if(process.argv.includes('--update')){if(errs.length){console.log(errs.join('\n'));console.log('--update refuse de relever un plafond : écrire une décision (docs/decisions) puis éditer le JSON à la main.');process.exit(1)}
 fs.writeFileSync(BASE,JSON.stringify(now,null,1)+'\n');console.log('da-baseline.json mis à jour');process.exit(0)}
if(errs.length){console.log(errs.join('\n'));process.exit(1)}
console.log('da-static OK'+(lower.length?` (plafonds abaissables : node da-static.js --update)`:''));
