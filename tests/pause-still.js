// Pause figée (LB.still) : node tests/pause-still.js [ch1|ch2|ch3|ch4|ch5|all]
// Pour chaque chapitre : un combat en cours, P (pause) → après 1 s, la scène n'est plus redessinée (0 dessin du canevas principal sur 2 s) ;
// Reprendre → le dessin repart ; une pause + redimensionnement → le canevas est redessiné (non vide). Sortie attendue : OK partout, errs [].
const path=require('path');const launch=require('./launch');
const w=process.argv[2]||'all',list=w==='all'?['ch1','ch2','ch3','ch4','ch5','ch6','ch7']:[w];
const KEYS={ch1:{'lb-ch1-unl':'3'},ch2:{'db-unl':'3'},ch3:{'lb-ch3-unl':'3'},ch4:{'lb-ch4-unl':'3'},ch5:{'lb-ch5-unl':'3'},ch6:{'lb-ch6-unl':'3'},ch7:{'lb-ch7-unl':'3'}};
(async()=>{const b=await launch();let bad=0;
for(const id of list){
  const ctx=await b.newContext({viewport:{width:1100,height:760}}),pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript(k=>{for(const a in k)localStorage.setItem(a,k[a])},KEYS[id]);
  await pg.addInitScript(()=>{window.__n=0;const m=document.getElementById?null:null;
    for(const f of['drawImage','fillRect','stroke','fill']){const o=CanvasRenderingContext2D.prototype[f];CanvasRenderingContext2D.prototype[f]=function(){if(this.canvas&&this.canvas.id==='c')window.__n++;return o.apply(this,arguments)}}});
  await pg.goto('file://'+path.resolve(__dirname,'../site/'+id+'/index.html'));await pg.waitForTimeout(1500);
  await pg.evaluate(()=>{const d=document.querySelector('#menu [data-diff=normal]');if(d){d.click();document.querySelector('#mphP [data-ph="1"]').click()}});await pg.waitForTimeout(300);
  for(let i=0;i<40;i++){/* d'un seul tenant : une carte apparue entre le contrôle et un vrai Entrée se validait toute seule, le combat courait sans joueur et le Veilleur était déjà tombé au moment de la pause */
    const s=await pg.evaluate(()=>{const g=document.getElementById('go');if(g&&g.offsetParent!==null)return true;for(const t of['keydown','keyup'])(document.activeElement||document.body).dispatchEvent(new KeyboardEvent(t,{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));const k=document.getElementById('skip');k&&!k.hidden&&k.click();return false});if(s)break;await pg.waitForTimeout(300)}
  await require('./lis').bouton(pg);await pg.evaluate(()=>{const g=document.getElementById('go');g&&g.click()});await pg.waitForTimeout(1500);
  const pau=()=>pg.evaluate(()=>{const p=document.getElementById('pause');return !!p&&!p.hidden});
  const dans=async v=>{for(let i=0;i<8;i++){await pg.waitForTimeout(250);if(await pau()===!!v)return true}return false};   // le voile suit l'appui, plus tard sur une machine lente : on l'attend avant la touche suivante
  for(let i=0;i<60;i++){await pg.keyboard.press('p');if(await dans(1)){await pg.keyboard.press('p');await dans(0);break}   // attend la fin des cinématiques d'entrée
    await pg.keyboard.press('Enter');await pg.evaluate(()=>{const k=document.getElementById('skip');k&&!k.hidden&&k.click()});await pg.waitForTimeout(250)}
  const cnt=async ms=>{const a=await pg.evaluate(()=>window.__n);await pg.waitForTimeout(ms);return (await pg.evaluate(()=>window.__n))-a};
  const run=await cnt(1000);
  await pg.keyboard.press('p');await dans(1);await pg.waitForTimeout(1000);
  const frozen=await cnt(2000);
  const pv=await pg.evaluate(()=>{const p=document.getElementById('pause');return !!p&&!p.hidden});
  await pg.setViewportSize({width:900,height:640});await pg.waitForTimeout(600);
  const px=await pg.evaluate(()=>{const c=document.getElementById('c'),x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4*97)if(d[i])n++;return n});
  await pg.keyboard.press('p');await pg.waitForTimeout(300);
  const back=await cnt(1000);
  const ok=run>0&&pv&&frozen<=5&&px>50&&back>0&&!errs.length;if(!ok)bad++;
  console.log(id,ok?'OK':'KO','jeu',run,'pause (2 s)',frozen,'voile',pv,'redimensionné : pixels',px,'reprise',back,'errs',JSON.stringify(errs));await ctx.close()}
await b.close();process.exit(bad?1:0)})();
