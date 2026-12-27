// C7 : dans un dessin fabriqué, chaque image dessinée passe par vu_ (mémoire du final, tools/c7_umbryn3.py). Usage : node c7_vues.js fichier
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),F=process.argv[2],s=fs.readFileSync(F,'utf8'),L=[];
const va=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(va);if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.property.name==='drawImage'){const a=n.arguments[0];if(a.type==='SpreadElement')throw Error('drawImage(...) : premier argument caché');L.push([a.start,'vu_('],[a.end,')'])}for(const k in n)if(k!=='type')va(n[k])};
va(acorn.parse(s,{ecmaVersion:2022}));
let r='',i=0;for(const [p,t] of L.map((x,j)=>[...x,j]).sort((a,b)=>a[0]-b[0]||a[2]-b[2])){r+=s.slice(i,p)+t;i=p}
fs.writeFileSync(F,r+s.slice(i));console.log('images suivies :',L.length/2);
