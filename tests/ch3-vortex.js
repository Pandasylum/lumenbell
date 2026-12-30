// Test du tenir à vortex (phase III du Chapitre III, planche c3-tenir-vortex, 13 déc. 2026) sur site/ch3/index.html, en Normal.
// Usage : node tests/ch3-vortex.js [ok|tot|none|tard ...] [--shots dossier] (défaut : les quatre). Pour chaque cas, le bot attend une tenue à vortex (th.vtx) et joue :
//   ok   : tient chargé puis relâche dans la fenêtre de parade -> réussite, aucun PV perdu ;
//   tot  : tient chargé puis relâche bien avant la fenêtre -> le dôme se brise, puis la boule retombe sur lui, 1 PV (docs/GRAMMAIRE-SORTS.md) ;
//   tard : prend la garde 0,5 s après le début de la tenue (0,25 s si le souffle passe sur lui ; grâce : TENIR.grace, TENIR.passe) -> aucun vortex, le dôme éclate dès l'appui, 1 PV (Kevin, 23 déc. 2026 : un vrai tenir, pas un appui au dernier moment) ;
//   avant les cas : chaque tenir, dans les trois difficultés, laisse au moins TENIR.marge s avant la fatigue quand la garde est prise dès l'appel sonore ;
//   none : ne tient pas -> aucun vortex, 1 PV, le dôme ne casse pas (le sort frappe).
// Sortie attendue : une ligne par cas avec pass true, puis errs [].
const path=require('path');const launch=require('./launch'),leger=require('./leger'),{horloge,avance,attends}=require('./horloge');
const args=process.argv.slice(2),si=args.indexOf('--shots'),shots=si>=0?args[si+1]:null;
(async()=>{const b=await launch();const errs=[],out=[];let fat=false;
for(const cas of (args.filter(a=>!a.startsWith('--')&&a!==shots).length?args.filter(a=>!a.startsWith('--')&&a!==shots):['ok','tot','none','tard'])){
 /* les sorts sont tirés au hasard : une partie sur trente environ ne présente aucune tenue à vortex en 40 s de jeu. Le cas n'a alors rien mesuré : on rouvre une partie, trois au plus.
    Un résultat obtenu n'est jamais rejoué : s'il est mauvais, le test échoue */
 for(let partie=1,r=null;partie<=3&&!r;partie++){
  const ctx=await b.newContext({viewport:{width:960,height:540}});await horloge(ctx);if(!shots)await leger(ctx,{calques:false});const pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push(cas+' : '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(cas+' : console '+m.text())});
  await pg.addInitScript(()=>{window.__lbTest={skip:6};try{localStorage.setItem('lb-ch3-unl','3')}catch(e){}});
  await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await avance(pg,800);
  if(!fat){fat=true;const L=await pg.evaluate(()=>{const c=window.__lbTest.c3;return{t:c.tenirs(),m:c.marge}}),mal=L.t.filter(x=>!(x[3]>=L.m-1e-6));out.push('fatigue '+L.t.length+' tenirs, reste au moins '+Math.min(...L.t.map(x=>x[3]))+' s pass '+(L.t.length>0&&!mal.length));if(!L.t.length||mal.length)errs.push('fatigue : '+JSON.stringify(mal));
    /* même durée en Normal et en Difficile, jamais plus longue en Facile (un tenir propre au Difficile n'a pas de pair) */
    const D={};for(const [nm,dk,d] of L.t)((D[nm]=D[nm]||{})[dk]=(D[nm][dk]||[])).push(d);const dif=Object.entries(D).filter(([,q])=>q.normal&&String(q.normal)!==String(q.hard)||q.easy&&q.normal&&q.easy.some((d,i)=>d>q.normal[i]));out.push('durées Normal = Difficile pass '+!dif.length);if(dif.length)errs.push('durées : '+JSON.stringify(dif));console.log(JSON.stringify(D))}
  await pg.click('#menu [data-diff=normal]');await pg.click('#mphP [data-ph="1"]');await avance(pg,36000);
  await pg.$eval('#phases [data-ph="3"]',e=>e.click());await attends(pg,'#go');await require('./lis').bouton(pg,ms=>avance(pg,ms));
  await pg.click('#go');await require('./lis').combat(pg,ms=>avance(pg,ms));await avance(pg,300);   // le texte, puis la scène d'entrée, vue en entier la première fois
  await pg.evaluate(cas=>{const T=window.__lbTest.c3;let tg=null,st='idle',done=null,hp0=0,cr0=null,shot=0;window.__vr=null;window.__shot=0;
    window.__bot=setInterval(()=>{const S=T.S(),gt=T.gt(),act=.333;if(window.__vr)return;if(!tg)S.hp=Math.max(S.hp,3);   // le bot ne meurt pas (PV remontés hors du cas mesuré)
      if(!tg){if(st!=='idle'){T.up();st='idle'}
        const open=S.th.filter(t=>!t.res).sort((a,c)=>a.ti-c.ti),nx=open[0];if(!nx)return;
        if(nx.g==='rel'&&nx.vtx&&gt>=nx.hs-.05&&gt<nx.ti-act-.5){tg=nx;hp0=S.hp;cr0=S.crush;if(cas!=='none'&&cas!=='tard'){T.down();st='hold'}return}
        /* le reste : joué proprement, pour avancer jusqu'à une tenue à vortex */
        const start=t=>t.g==='tap'?t.ti-act*.5:t.g==='pass'?t.ti-t.w-.05:t.vtx?t.hs+.05:t.ti-.6;
        if(st==='tap'&&gt-window.__since>.08){T.up();st='idle';return}
        if(st==='hold2'&&gt>=window.__until){T.up();st='idle';return}
        if(st!=='idle'||gt<start(nx)||nx===window.__last)return;window.__last=nx;window.__since=gt;
        if(nx.g==='tap'){T.down();st='tap'}else{T.down();st='hold2';window.__until=nx.g==='pass'?((S.th.find(t=>t.g==='rel'&&t.ser===nx.ser&&t.ti>nx.ti)||{ti:nx.ti+.03}).ti-.005):nx.ti-.005}
        return}
      if(st==='hold'&&tg.vx!=null&&!shot&&gt>=tg.ti-act+.05){shot=1;window.__shot=1}
      if(cas==='tot'&&st==='hold'&&tg.vx!=null&&gt>=tg.vx+.2){T.up();st='idle'}
      if(cas==='tard'&&st==='idle'&&!tg.tapF&&gt>=tg.hs+(tg.pa?.25:.5)){tg.tapF=1;T.down();st='hold'}
      if((cas==='ok'||cas==='tard')&&st==='hold'&&gt>=tg.ti-act*.5){T.up();st='idle'}
      if(tg.res&&!done){done=gt}
      if(done&&gt>=done+.35)window.__vr={sp:tg.sp,res:tg.res,tot:tg.tot!=null,vx:tg.vx!=null,dhp:hp0-S.hp,crush:S.crush!==cr0&&!!S.crush&&S.crush.ser===tg.ser}},8)},cas);
  let shotDone=false;for(let i=0;i<400&&!r;i++){await avance(pg,100);
    if(shots&&!shotDone&&await pg.evaluate(()=>window.__shot)){shotDone=true;await pg.evaluate(()=>{window.__lbTest.skip=0});await avance(pg,20);await pg.locator('#c').screenshot({path:path.join(shots,'vortex-plein.png')})}
    r=await pg.evaluate(()=>window.__vr)}
  if(!r&&partie<3){console.log(cas+' : aucune tenue à vortex dans la partie '+partie+', nouvelle partie');await pg.close();continue}
  if(shots&&r){await avance(pg,150);await pg.locator('#c').screenshot({path:path.join(shots,'vortex-'+cas+'.png')})}
  const want={ok:x=>x.res==='ok'&&x.vx&&x.dhp===0,tot:x=>x.res==='miss'&&x.tot&&x.vx&&x.dhp===1&&x.crush,none:x=>x.res==='miss'&&!x.vx&&x.dhp===1&&!x.crush,tard:x=>x.res==='miss'&&!x.vx&&x.dhp===1&&x.crush}[cas];
  out.push(cas+' '+JSON.stringify(r)+' pass '+!!(r&&want(r)));if(!(r&&want(r)))errs.push(cas+' : résultat inattendu');await pg.close();break}}
console.log(out.join('\n'));console.log('errs',errs);await b.close();process.exit(errs.length?1:0)})();
