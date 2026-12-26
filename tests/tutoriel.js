// Ecran « Tutoriel » du hub (site/src/js/09-tuto.js, LB.tuto) : onze entrees ; fermee = « Accessible dans le Chapitre N », jamais vide ; Bloquer ouvert des le debut ; un chapitre
// termine ouvre les siennes ; un geste deja note reste ouvert ; clic, fleches et Echap ; une image absente de site/img/ ou une erreur de page echoue ;
// ferme : canvas libere ; tient dans l'ecran a 1280x720, 915x412 et 740x360, FR et EN.
// Usage : node tutoriel.js (python3 build/build_site.py avant). Sortie attendue : errs []
const http=require('http'),fs=require('fs'),path=require('path'),launch=require('./launch');
const SITE=path.resolve(__dirname,'../site'),errs=[],check=(c,m)=>{if(!c)errs.push(m)};
const TYPE={'.html':'text/html; charset=utf-8','.css':'text/css','.webp':'image/webp'};
const server=http.createServer((q,r)=>{const f=path.join(SITE,decodeURIComponent(q.url.split('?')[0]));
 if(!f.startsWith(SITE)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const OUVERTES=[1,5,7,8,9,10,11],CHAP=['I','I','I','I','I','II','II','III','IV','V','VI'];
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await launch(),url='http://127.0.0.1:'+server.address().port+'/index.html?back=1';
 const ouvre=async(tag,[w,h],lang,keys)=>{const tel=h<500,ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:tel,isMobile:tel}),pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push(tag+' : '+e.message));pg.on('response',r=>{if(r.status()>=400)errs.push(tag+' : '+r.status()+' '+r.url())});
  await pg.addInitScript(k=>{for(const n in k)localStorage.setItem(n,k[n])},{'lb-lang':lang,...keys});await pg.goto(url);await pg.click('#tutoBtn');await pg.waitForSelector('.tu-li button');return{ctx,pg}};
 const etat=pg=>pg.evaluate(()=>({L:[...document.querySelectorAll('.tu-li button')].map(e=>[!e.classList.contains('off'),e.textContent.trim()]),titre:document.querySelector('.tu-tx h3').textContent,p:document.querySelector('.tu-tx p').textContent,
  cmd:document.querySelector('.tu-cmd').hidden,sel:document.querySelector('.tu-li [aria-pressed=true]').dataset.id}));
 const FIN=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['lb-ch'+(i+1)+'-end','1']));
 for(let n=0;n<=6;n++){const fr=n%2===0,tag='chapitre '+n+' fini',{ctx,pg}=await ouvre(tag,[1280,720],fr?'fr':'en',FIN(n)),e=await etat(pg);
  check(e.L.length===11&&e.L.filter(x=>x[0]).length===OUVERTES[n],tag+' : entrees ouvertes '+e.L.filter(x=>x[0]).length);
  e.L.forEach(([ok,t],i)=>check(ok?t.length>2:t===(fr?'Accessible dansle Chapitre ':'Available inChapter ')+CHAP[i],tag+' : entree '+i+' « '+t+' »'));
  check(!e.cmd&&e.sel==='block',tag+' : commande');await ctx.close()}
 // un geste reussi sans avoir fini le chapitre ; clic, fleches, Echap, canvas libere
 {const tag='gestes',{ctx,pg}=await ouvre(tag,[1280,720],'fr',{'lb-tuto':'["jump","dodge"]'});let e=await etat(pg);check(e.sel==='block'&&e.titre==='Bloquer',tag+' : premiere entree ouverte '+e.sel);
  await pg.click('.tu-li [data-id=jump]');e=await etat(pg);check(e.titre==='Sauter'&&/saut long/.test(e.p),tag+' : Sauter');
  for(let i=0;i<3;i++)await pg.keyboard.press('ArrowRight');e=await etat(pg);check(e.sel==='block',tag+' : fleche droite '+e.sel);
  await pg.click('.tu-li [data-id=hold]');e=await etat(pg);check(e.titre==='À débloquer'&&e.p==='Accessible dans le Chapitre II'&&e.cmd,tag+' : entree fermee '+e.p);await pg.keyboard.press('ArrowRight');await pg.keyboard.press('ArrowRight');
  check((await etat(pg)).sel==='jump',tag+' : fleches');
  await pg.waitForFunction(()=>{const c=document.querySelector('.tu-sc canvas');return c.getContext('2d').getImageData(c.width>>1,c.height>>1,1,1).data[3]===255},null,{timeout:8000}).catch(()=>errs.push(tag+' : scene non dessinee'));
  await pg.keyboard.press('Escape');await pg.waitForFunction(()=>document.querySelector('.tu-sc canvas').width===1,null,{timeout:5000}).catch(()=>errs.push(tag+' : canvas garde ecran ferme'));
  check(await pg.evaluate(()=>localStorage.getItem('lb-tuto'))==='["jump","dodge"]',tag+' : la scene a note un geste');await ctx.close()}
 // Percer et Marteler se jouent dans la cour : leur scene se dessine, ne note rien, et la cour s'ouvre puis se referme par-dessus
 {const tag='scenes de la cour',{ctx,pg}=await ouvre(tag,[1280,720],'fr',{'lb-tuto':'["pierce","hammer"]'});
  for(const id of['pierce','hammer']){await pg.click('.tu-li [data-id='+id+']');await pg.waitForFunction(()=>{const c=document.querySelector('.tu-sc canvas');return c.width>1&&c.getContext('2d').getImageData(c.width>>1,c.height>>1,1,1).data[3]===255},null,{timeout:8000}).catch(()=>errs.push(tag+' : '+id+' non dessinee'));
   await pg.click('.tu-go');check(await pg.evaluate(id=>!!document.querySelector('#hcour:not([hidden]) [data-g='+id+'][aria-pressed=true]'),id),tag+' : '+id+' ne mene pas a la cour');await pg.keyboard.press('Escape');await pg.waitForTimeout(150)}
  check(await pg.evaluate(()=>localStorage.getItem('lb-tuto'))==='["pierce","hammer"]',tag+' : une scene a note un geste');await ctx.close()}
 // chaque scene une fois, dans l'ecran, sans debordement
 for(const [v,lang] of [[[1280,720],'fr'],[[915,412],'en'],[[740,360],'fr'],[[740,360],'en']]){const tag=v.join('x')+' '+lang,{ctx,pg}=await ouvre(tag,v,lang,FIN(v[0]===915?1:6));await pg.waitForTimeout(500);
  for(const id of await pg.evaluate(()=>[...document.querySelectorAll('.tu-li button')].map(x=>x.dataset.id))){await pg.click('.tu-li [data-id='+id+']');await pg.waitForTimeout(120);
   const o=await pg.evaluate(()=>{const r=document.querySelector('#htuto .hsbox').getBoundingClientRect(),f=document.querySelector('.tu-li').getBoundingClientRect();return{in:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&f.bottom<=r.bottom,
    axe:Math.abs((r.left+r.right)/2-innerWidth/2),larges:[...document.querySelectorAll('.tu-li button,.tu-tx')].filter(e=>e.scrollWidth>e.clientWidth+1).length}});
   check(o.in&&o.axe<=1&&!o.larges,tag+' '+id+' : '+JSON.stringify(o))}
  await ctx.close()}
 console.log('errs',errs);await b.close();server.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
