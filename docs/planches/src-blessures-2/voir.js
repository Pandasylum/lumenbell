// voir.js page sortie x y l h 'état1' 'état2' ... : chaque état est une expression, une vignette par état, cadrée en repère du jeu (960 x 540)
const {chromium}=require('playwright');const [,,pg,out,x,y,l,h,...E]=process.argv;(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:3});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,400)));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;window.__lbTest={}});await p.goto('file://'+pg);await p.waitForTimeout(400);
 const r=await p.evaluate(([x,y,l,h,E])=>{const Z=__ev;Z("applyDiff('normal');RUN.on=false;menuEl.hidden=true");const cv=Z('cv'),W=Math.min(900,l*3.2),n=E.length,q=Math.min(n,3),c=document.createElement('canvas');c.width=q*W;c.height=Math.ceil(n/q)*W*h/l;const g=c.getContext('2d');
  E.forEach((e,i)=>{Z(e+';0');const k=cv.width/960;g.drawImage(cv,x*k,y*k,l*k,h*k,i%q*W,Math.floor(i/q)*W*h/l,W,W*h/l)});return c.toDataURL('image/jpeg',.9)},[+x,+y,+l,+h,E]).catch(e=>(console.log(e.message.slice(0,600)),null));
 if(r)require('fs').writeFileSync(out,Buffer.from(r.split(',')[1],'base64'));await b.close()})()
