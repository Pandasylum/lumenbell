// Musique des scènes de phase (shared/js/41-scene-musique.js), en temps simulé, sur le C4 : elle part avec la scène, tient jusqu'à la fin, se tait au combat,
// quand la scène est passée, et ne part jamais en Épreuve. Sortie attendue : errs []
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge,avance}=require('./horloge');
const errs=[],ok=(c,m)=>{console.log(c?'ok':'KO',m);if(!c)errs.push(m)};
(async()=>{const b=await launch(),ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={};for(const k of ['unl','end','intro','outro'])localStorage.setItem('lb-ch4-'+k,k==='unl'?'3':'1')});
  const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto('file://'+path.resolve(__dirname,'../site/ch4/index.html'));await avance(pg,400);await pg.keyboard.press('Shift');
  const joue=()=>pg.evaluate(()=>window.__lbTest.chap.LB.scene.musique||null),entre=(d,ph)=>pg.evaluate(([d,ph])=>{const Z=window.__lbTest.chap;Z.commence(d,true);if(ph>1)Z.entre(ph)},[d,ph]);
  await entre('normal',2);await avance(pg,1000);ok(await joue()==='p2in','entrée : la musique de la scène part');
  for(let i=0;i<120&&await pg.evaluate(()=>document.documentElement.classList.contains('lb-scene'));i++){ok(await joue()==='p2in','scène, '+i/2+' s : elle tient');await avance(pg,500)}
  await avance(pg,400);ok(await joue()===null,'combat : elle se tait');
  await entre('normal',2);await avance(pg,1000);await pg.click('#skip');await avance(pg,300);ok(await joue()===null,'scène passée : elle se tait');
  await pg.evaluate(()=>{const Z=window.__lbTest.chap;Z.menu();for(const d of ['trial','tn'])document.querySelector('#menu [data-diff='+d+']').click()});await avance(pg,400);await pg.evaluate(()=>window.__lbTest.chap.entre(2,true));await avance(pg,600);ok(await pg.evaluate(()=>window.__lbTest.chap.S().d.trial),'partie en Épreuve');ok(await joue()===null,'Épreuve : aucune musique de scène');
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
