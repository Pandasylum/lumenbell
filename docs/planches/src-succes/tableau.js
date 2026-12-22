/* tableau unique : ancien et nouveau texte, FR et EN, condition */
const T=require('./textes.js'),O=Object.fromEntries(require('./old.json').map(f=>[f.id,f])),e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const G={k:'Compétences',1:'Chapitre I · Ember Bridge',2:'Chapitre II · Silent Bells',3:'Chapitre III · Hollow Roots',4:'Chapitre IV · Frostbound',L:'Longue haleine',V:'Veillées'};let g=null,h='';
const L=(t,k)=>t.tiers?t.tiers.map(x=>x[k]).join(' · '):t.t[k];
for(const t of T){const o=O[t[0]],x=t[7]||{},P=String(x.p||t[0][0]),n={t:{en:t[1],fr:t[2]},h:{en:t[3],fr:t[4]},tiers:x.tiers&&x.tiers.map(q=>({en:q[0],fr:q[1]}))};
 if(P!==g){g=P;h+=`<tr class="gr"><th colspan="4" id="g-${g}">${G[g]} (${T.filter(q=>String(q[7]&&q[7].p||q[0][0])===g).length})</th></tr>`}
 const c=(z,l)=>`<b>${e(L(z,l))}</b><br>${e(z.h[l])}`,q=x.q?' '+x.q.map(v=>String(v).replace(/\B(?=(\d{3})+$)/g,' ')).join(', ')+'.':'';
 h+=`<tr><td class="a">${o?c(o,'fr')+'<div class="en">'+c(o,'en')+'</div>':'<i>Nouveau</i>'}</td><td>${c(n,'fr')}${x.s?'<br><i>Caché tant qu’il n’est pas gagné.</i>':''}</td><td>${c(n,'en')}</td><td>${e(t[6])}${q}<div class="en">${e(t[5])}</div></td></tr>\n`}
process.stdout.write(h);
