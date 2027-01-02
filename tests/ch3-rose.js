// Rose touchée du Chapitre III (phase I) : elle rend elle-même son épine, et aucun lancer ne disparaît (décision docs/decisions/2026-12-22-c3-sorts-lisibles.md).
// Usage : node tests/ch3-rose.js. Un bot touche chaque rose et bloque le reste. Attendu à chaque rose touchée : l'épine de la rose 0,9 s après elle, puis les coups suivants du même sort, tous joués,
// le premier 0,9 s au moins après cette épine ; jamais deux coups à moins de 0,55 s l'un de l'autre jusque-là.
// Le dernier assaut (sort foret) n'a plus de rose depuis ses nouveaux sorts : il doit être joué et n'en porter aucune (une rose qui y reviendrait devrait être vérifiée ici comme les autres). Temps simulé (horloge.js), rendu presque pas peint (leger.js).
const path=require('path');const launch=require('./launch'),leger=require('./leger'),{horloge,avance,attends}=require('./horloge');
(async()=>{const b=await launch(),errs=[];
const ctx=await b.newContext({viewport:{width:640,height:440}});await horloge(ctx);await leger(ctx,{calques:false});const pg=await ctx.newPage();
pg.on('pageerror',e=>errs.push(e.message));await pg.addInitScript(()=>{window.__lbTest={skip:6}});
await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await avance(pg,800);
await pg.click('#menu [data-diff=normal]');await pg.click('#mphP [data-ph="1"]');await avance(pg,36000);await attends(pg,'#go');await require('./lis').bouton(pg,ms=>avance(pg,ms));await pg.click('#go');await avance(pg,300);
await pg.evaluate(()=>{const T=window.__lbTest.c3;let st='idle',since=0,last=null,pv0=0,roses=false;window.__series=new Map();window.__foret=null;
  setInterval(()=>{const S=T.S(),gt=T.gt();if(S.mode!=='play')return;S.hp=99;pv0=pv0||S.bossHp;S.bossHp=roses?Math.max(S.bossHp,1):pv0;   /* les sorts sont tirés au sort : le boss garde ses PV tant qu'une rose du sort « roses » n'est pas touchée */
    for(const r of S.th)if(r.g==='rose'&&r.res==='err'){window.__series.set(r,r.ser);if(r.sp==='roses')roses=true}
    if(!window.__foret){const F=S.th.filter(t=>t.sp==='foret');if(F.length)window.__foret=F.map(t=>t.g)}
    const nx=S.th.filter(t=>!t.res).sort((a,c)=>a.ti-c.ti)[0];
    if(st==='tap'&&gt-since>.08){T.up();st='idle';return}
    if(st==='hold'&&nx&&nx.g==='rel'&&(nx.learn?nx.plein:gt>=nx.ti-.005)){T.up();st='idle';return}
    if(st!=='idle'||!nx||nx===last)return;
    if(nx.g==='rel'){if(nx.learn||(nx.hs!=null?gt>=nx.hs:nx.ti-gt<=.6)){T.down();st='hold';since=gt;last=nx}}
    else if(nx.ti-gt<=.16){T.down();st='tap';since=gt;last=nx}},16)});
let L=[],foret=null;const lire=()=>pg.evaluate(()=>[...window.__series].map(([r,ser])=>({sp:r.sp,fin:ser!==window.__lbTest.c3.S().ser,th:ser.th.filter(x=>x.ti>=r.ti).sort((a,b)=>a.ti-b.ti).map(x=>({k:x.k,sp:x.sp,seed:!!x.seed,res:x.res,d:x.ti-r.ti}))})).filter(x=>x.fin));
for(let i=0;i<400&&!(L.some(x=>x.sp==='roses')&&L.some(x=>x.sp==='sentier')&&foret);i++){await avance(pg,1000);L=await lire();foret=await pg.evaluate(()=>window.__foret)}
for(const x of L){const n=x.sp+' '+x.th.map(t=>t.k+t.d.toFixed(2)+':'+t.res).join(' '),bk=x.th.find(t=>t.k==='back'),su=x.th.filter(t=>t.sp===x.sp&&t.d>0&&t.k!=='back');console.log(n);
  if(!bk||Math.abs(bk.d-.9)>.01)errs.push("l'épine de la rose ne part pas 0,9 s après : "+n);
  else if(!su.length||su[0].d<bk.d+.89)errs.push('le lancer suivant manque ou arrive trop tôt : '+n);
  if(x.th.some(t=>t.res!=='ok'&&t.res!=='err'))errs.push('un coup sauté ou manqué : '+n);
  for(let i=1;i<x.th.length;i++)if(x.th[i].d-x.th[i-1].d<.55)errs.push('deux coups trop proches : '+n)}
if(!foret)errs.push("le dernier assaut (foret) n'a pas été joué");else if(foret.includes('rose'))errs.push('une rose au dernier assaut : la vérifier ici');
for(const s of ['roses','sentier'])if(!L.some(x=>x.sp===s))errs.push('aucune rose touchée dans : '+s);
console.log('errs',errs);await b.close();process.exit(errs.length?1:0)})();
