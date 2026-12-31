// Budget de dessin : combien de poses et de points une image demande au pire, dans chaque combat (repos, sorts, rages, ultimes). Une pose coûte à peu près le même prix quelle que soit sa taille :
// ce sont les milliers de petites qui font saccader, sur PC comme sur téléphone (docs/decisions/2026-12-29-rythme-cines.md).
//   node tests/budget.js ch3 [1 2 3]    -> phases nommées, ou toutes ; échoue si une image dépasse MAX, ou le plafond connu de la phase (CONNUS)
//   DETAIL=1 : ce qui remplit l'image la plus chargée, fonction par fonction.
// Rien n'est peint à l'écran et le temps est simulé : le compte ne dépend pas de la machine.
const path=require('path'),R=path.resolve(__dirname,'..');const launch=require('./launch'),{horloge,avance}=require('./horloge'),{copie,FINS}=require('./squelette-page');
const MAX={poses:1500,points:14000},HZ=10,
 /* dépassements connus, à faire baisser, jamais monter. recalés le 31 déc. sur la mesure de main : ch1 2, ch2 3, ch5 2, ch5 3, ch6 2, ch6 3. ch5 2 : 2356 poses et 14000 points hors échauffement du coup final, un dessin à blanc restant compté à chaque image préparée (docs/decisions/2026-12-31-budgets-recales.md) */CONNUS={'ch1 2':{poses:1975,points:14904},'ch1 3':{poses:1539},'ch2 2':{poses:1762,points:15041},'ch2 3':{poses:2889,points:30056},'ch3 2':{poses:1565},'ch4 1':{poses:1667},'ch5 2':{poses:4479,points:18912},'ch5 3':{poses:1995,points:14383},'ch6 1':{points:19314},'ch6 2':{poses:2377},'ch6 3':{poses:2325},'ch7 1':{poses:2414},'ch7 2':{poses:2174,points:17918},'ch7 3':{poses:3296,points:30381},'ch7 3.5':{poses:4421,points:34698}};
/* PV du boss, puis temps joué (s) : repos et sorts, première rage, ultime */
const TEMPS=[[99,14],['rage',12],[1,16]];
const [id,...ph]=process.argv.slice(2),F=FINS[id];
(async()=>{const b=await launch(),page=copie(path.join(process.env.SITE||R+'/site',id,'index.html'),id+'-budget'+ph.join('')),ko=[];
  const joue=async n=>{const ctx=await b.newContext({viewport:{width:1280,height:720},locale:'fr-FR'}),errs=[];
    await ctx.addInitScript(id=>{for(const k of ['intro','end','cine-p1in','cine-p2in','cine-p3in','cine-1in','cine-2in','cine-3in'])localStorage.setItem('lb-'+id+'-'+k,'1');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3')},id);
    await ctx.addInitScript(()=>{window.__mkLB=()=>({});let g=7;Math.random=()=>{g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
      const P=CanvasRenderingContext2D.prototype,B=window.__bud={po:0,pt:0,ou:{},seuil:1e9};
      const qui=()=>{const n=Error.stackTraceLimit;Error.stackTraceLimit=14;const k=(new Error().stack.split('\n').slice(3).map(s=>(s.match(/at (?:Object\.)?([\w$.]+) \(/)||[])[1]).filter(s=>s&&!/^(Array|CanvasR|cx\.|Proxy|poly)/.test(s))).slice(0,6).join('<');Error.stackTraceLimit=n;return k};
      for(const f of ['fill','stroke','drawImage']){const v=P[f];P[f]=function(...a){if(this.canvas.isConnected){B.po++;if(B.po>B.seuil){const k=qui();B.ou[k]=(B.ou[k]||0)+1}if(f!=='drawImage'||(a[0].tagName!=='CANVAS'||a[0].width&&a[0].height))return}return v.apply(this,a)}}
      for(const f of ['lineTo','quadraticCurveTo','bezierCurveTo','arc','ellipse','rect']){const v=P[f];P[f]=function(...a){if(this.canvas.isConnected){B.pt++;if(B.seuil&&(B.po>B.seuil||B.pt>B.pmax)){const k='points '+qui();B.ou[k]=(B.ou[k]||0)+1}}return v.apply(this,a)}}});
    await horloge(ctx,HZ);const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto('file://'+page);await avance(pg,400);
    const vu=s=>pg.evaluate(s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.getClientRects().length>0},s),clic=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden)e.click()},s),ded=c=>pg.evaluate(c=>__dedans(c),c);
    await clic('#menu [data-diff=normal]');await clic('#mphP [data-ph="'+Math.floor(n)+'"]');await avance(pg,1500);if(n%1)await ded(F.va(n));if(F.charge)await pg.waitForTimeout(F.charge);for(let i=0;F.pret&&i<40&&!await ded(F.pret);i++)await pg.waitForTimeout(250);
    for(let i=0;i<80;i++){if(await vu('#skip'))await clic('#skip');else if(await vu('#ov'))await clic('#go');else if(i>2)break;await avance(pg,250)}
    const O=id==='ch1'?'(R||Q||G)':'S',pv=id==='ch1'?'bhp':'bossHp',rage=await ded('('+(id==='ch1'?'DIFF':'S.d')+".bd||{}).rages3?"+(n>=3?'5':'5')+':5').catch(()=>5);
    const L=[];for(const [hp,s] of TEMPS){const r=await pg.evaluate(async([hp,s,vie,O,pv,rage,HZ,M])=>{const B=__bud,L=[];try{__dedans(vie);__dedans(O+'.'+pv+'='+(hp==='rage'?rage:hp))}catch(e){return{err:e.message}}
        for(let t=0;t<s;t+=1/HZ){B.po=B.pt=0;B.ou={};B.seuil=M.detail?0:M.poses;B.pmax=M.detail?0:M.points;await __avance(1000/HZ);try{__dedans(vie);if(hp===99)__dedans(O+'.'+pv+'=99')}catch(e){}const tr=Object.entries(B.ou).sort((x,y)=>y[1]-x[1]).slice(0,M.detail?16:3).map(x=>x[1]+' '+x[0]);
          let q='';try{q=__dedans('(()=>{const S_='+O+',a=S_.atk||S_.sort||S_.cast||S_.sg;return a&&(a.kind||a.k||a.id||a.n||a.nom)||S_.boss&&S_.boss.s||""})()')}catch(e){}L.push([t,B.po,B.pt,tr,String(q)])}
        return{L}},[hp,s,F.vie,O,pv,rage,HZ,{...MAX,detail:!!process.env.DETAIL}]);if(r.err){errs.push(r.err);break}
      const pire=i=>r.L.reduce((m,x)=>x[i]>m[i]?x:m,r.L[0]),A=pire(1),C=pire(2),med=r.L.map(x=>x[1]).sort((x,y)=>x-y)[r.L.length>>1];
      console.log(`${id} phase ${n} | ${hp===99?'sorts ':hp===1?'ultime':'rage  '} | médiane ${med} | poses ${A[1]} (${A[0].toFixed(1)} s ${A[4]}) | points ${C[2]} (${C[0].toFixed(1)} s ${C[4]})`+[...new Set(process.env.DETAIL?A[3].filter(x=>!/ points /.test(x)):[...A[3],...C[3]])].map(x=>'\n      '+x).join(''));L.push(...r.L)}
    const po=Math.max(...L.map(x=>x[1])),pt=Math.max(...L.map(x=>x[2])),K=CONNUS[id+' '+n]||{};if(po>(K.poses||MAX.poses))ko.push(`${id} phase ${n} : ${po} poses dans une image, ${K.poses||MAX.poses} au plus`);if(pt>(K.points||MAX.points))ko.push(`${id} phase ${n} : ${pt} points dans une image, ${K.points||MAX.points} au plus`);
    if(errs.length)console.log('  erreurs',[...new Set(errs)].slice(0,3));await ctx.close()};
  for(const n of ph.length?ph.map(Number):[1,2,3].concat(id==='ch7'?[3.5]:[]))try{await joue(n)}catch(e){ko.push(id+' phase '+n+' : '+e.message.split('\n')[0])}
  await b.close();if(ko.length){console.log(ko.join('\n'));process.exit(1)}console.log('budget OK')})();
