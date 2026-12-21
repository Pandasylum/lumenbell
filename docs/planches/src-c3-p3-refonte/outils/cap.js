// node cap.js page.html out_prefix 'setupJS' "t1,t2,.." [hero] ; times in s after setup ; crop optional env CROP=x,y,w,h ; W/H env
const {chromium}=require('playwright');const fs=require('fs');
const [,,page,out,setup,times]=process.argv;const T=times.split(',').map(Number);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:+(process.env.VW||1000),height:+(process.env.VH||700)},deviceScaleFactor:+(process.env.DPR||1)});
pg.on('pageerror',e=>console.log('ERR',e.message));pg.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await pg.addInitScript(()=>{try{localStorage.setItem('lb-ch3-unl','3');localStorage.setItem('lb-ch3-intro','1')}catch(e){}
 let now=1000,q=[],id=0;window.__real=performance.now.bind(performance);performance.now=()=>now;window.requestAnimationFrame=f=>{q.push([++id,f]);return id};window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};
 window.__step=dt=>{now+=dt*1000;const r=q;q=[];for(const [,f] of r)f(now)}});
await pg.goto('file://'+page);await pg.waitForTimeout(400);/*PREP*/await pg.evaluate(()=>{for(let i=0;i<5;i++)__step(1/60);0});await pg.waitForTimeout(60);
const strip=await pg.evaluate(async([setup,T])=>{for(let i=0;i<5;i++)__step(1/60);await __ev(setup);await new Promise(r=>setTimeout(r,20));let t=0;const c=document.getElementById('c'),o=[];const st=1/60;
 for(const x of T){while(t<x-1e-6){const d=Math.min(x-t>.45?1/30:st,x-t);__step(d);if(window.__pl)window.__pl.tick();t+=d}o.push(c.toDataURL('image/jpeg',.92))}return o},[setup,T]);
strip.forEach((d,i)=>fs.writeFileSync(out+'-'+String(i).padStart(2,'0')+'.jpg',Buffer.from(d.split(',')[1],'base64')));
await b.close()})();
