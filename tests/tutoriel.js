// Ecran « Tutoriel » du hub (site/src/js/09-tuto.js, LB.tuto) : onze entrees ; fermee = cadenas et « Chapitre N » dans la carte, « Accessible dans le Chapitre N » au-dessus, jamais vide ; les cinq gestes du Chapitre I ouverts des le debut ; un chapitre
// termine ouvre les siennes ; un geste deja note reste ouvert ; clic, fleches et Echap ; une image absente de site/img/ ou une erreur de page echoue ;
// ferme : canvas libere ; tient dans l'ecran a 1280x720, 915x412 et 740x360, FR et EN.
// Phrase de commande de chaque geste : au clavier, au doigt et a la manette, FR et EN, et avec « Tenir en deux appuis ».
// Usage : node tutoriel.js (python3 build/build_site.py avant). Sortie attendue : errs []
const http=require('http'),fs=require('fs'),path=require('path'),launch=require('./launch');
const SITE=path.resolve(__dirname,'../site'),errs=[],check=(c,m)=>{if(!c)errs.push(m)};
const TYPE={'.html':'text/html; charset=utf-8','.css':'text/css','.webp':'image/webp'};
const server=http.createServer((q,r)=>{const f=path.join(SITE,decodeURIComponent(q.url.split('?')[0]));
 if(!f.startsWith(SITE)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const OUVERTES=[5,5,7,8,9,10,11],CHAP=['I','I','I','I','I','II','II','III','IV','V','VI'];
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await launch(),url='http://127.0.0.1:'+server.address().port+'/index.html?back=1';
 const ouvre=async(tag,[w,h],lang,keys)=>{const tel=h<500,ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:tel,isMobile:tel}),pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push(tag+' : '+e.message));pg.on('response',r=>{if(r.status()>=400)errs.push(tag+' : '+r.status()+' '+r.url())});
  await pg.addInitScript(k=>{for(const n in k)localStorage.setItem(n,k[n])},{'lb-lang':lang,...keys});await pg.goto(url);await pg.click('#tutoBtn');await pg.waitForSelector('.tu-li button');return{ctx,pg}};
 const etat=pg=>pg.evaluate(()=>({L:[...document.querySelectorAll('.tu-li button')].map(e=>[!e.classList.contains('off'),e.textContent.trim()]),titre:document.querySelector('.tu-tx h3').textContent,p:document.querySelector('.tu-tx p').textContent,
  cmd:document.querySelector('.tu-cmd').hidden,sel:document.querySelector('.tu-li [aria-pressed=true]').dataset.id}));
 const FIN=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['lb-ch'+(i+1)+'-end','1']).concat([['lb-hub-sept','1']]));   // la scène de la septième tour (27 s, boutons du hub inertes) est déjà vue : elle a son test, hub-septieme.js
 for(let n=0;n<=6;n++){const fr=n%2===0,tag='chapitre '+n+' fini',{ctx,pg}=await ouvre(tag,[1280,720],fr?'fr':'en',FIN(n)),e=await etat(pg);
  check(e.L.length===11&&e.L.filter(x=>x[0]).length===OUVERTES[n],tag+' : entrees ouvertes '+e.L.filter(x=>x[0]).length);
  e.L.forEach(([ok,t],i)=>check(ok?t.length>2:t===(fr?'Chapitre ':'Chapter ')+CHAP[i],tag+' : entree '+i+' « '+t+' »'));
  check(!e.cmd&&e.sel==='block',tag+' : commande');await ctx.close()}
 // un geste reussi sans avoir fini le chapitre ; clic, fleches, Echap, canvas libere
 {const tag='gestes',{ctx,pg}=await ouvre(tag,[1280,720],'fr',{'lb-tuto':'["jump","dodge"]'});let e=await etat(pg);check(e.sel==='block'&&e.titre==='Bloquer',tag+' : premiere entree ouverte '+e.sel);
  check(e.L[2][1]==='Riposter'&&e.L[4][1]==='Trop tôt',tag+' : Riposter ou Trop tôt fermes sur une ancienne sauvegarde');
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
 // la phrase de commande de chaque geste, selon ce que le joueur a en main : clavier / souris, doigt, manette
 {const GESTE={block:[/au moment du coup/,/as the hit lands/],dodge:[/au moment du coup/,/as the hit lands/],parfait:[/dernier instant/,/very last moment/],tot:[/un appui/,/one press/],riposte:[/Aucun appui/,/Nothing to press/],still:[/N'appuie pas/,/Do not press/],
   hold:[/Maintiens.*fin du coup/,/Hold.*until the attack is over/],release:[/relâche quand la boule/,/let go when the ball/],jump:[/au bord/,/reach the edge/],pierce:[/point faible/,/weak spot/],hammer:[/vite et plusieurs fois/,/quickly, over and over/]},
   SANS=['tot','riposte','still'],MOT={pc:[/^Clique|^Maintiens le clic/,/^Click|^Hold the mouse/],tel:[/l'écran/,/the screen/],pad:[/\bA\b/,/\bA\b/]},
   DEUX={hold:[/pour tenir, puis recommence après le coup/,/to hold, then (press|tap) again after the attack/],release:[/puis recommence quand la boule/,/then (press|tap) again when the ball/]};
  for(const main of['pc','tel','pad'])for(const [l,lang] of['fr','en'].entries())for(const deux of[false,true]){const tag='commande '+main+' '+lang+(deux?' deux appuis':''),tel=main==='tel';
   const ctx=await b.newContext({viewport:tel?{width:915,height:412}:{width:1280,height:720},hasTouch:tel,isMobile:tel}),pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+' : '+e.message));
   await pg.addInitScript(k=>{for(const n in k)localStorage.setItem(n,k[n])},{'lb-lang':lang,...(deux?{'lb-deux':'1'}:{}),...FIN(6)});
   if(main==='pad')await pg.addInitScript(()=>{const B=Array.from({length:17},()=>({pressed:false}));window.__pad=(i,on)=>{B[i].pressed=on};navigator.getGamepads=()=>[{buttons:B,axes:[0,0]}]});
   await pg.goto(url);await pg.click('#tutoBtn');await pg.waitForSelector('.tu-li button');
   if(main==='pad'){await pg.evaluate(()=>{window.dispatchEvent(new Event('gamepadconnected'));__pad(15,true)});await pg.waitForTimeout(150);await pg.evaluate(()=>__pad(15,false));await pg.waitForTimeout(100)}
   for(const id in GESTE){const t=await pg.evaluate(id=>{const x=document.querySelector('.tu-li [data-id='+id+']');x.click();return document.querySelector('.tu-cmd').lastElementChild.textContent.trim()},id);
    const attendu=deux&&DEUX[id]?DEUX[id]:GESTE[id];check(attendu[l].test(t),tag+' : '+id+' « '+t+' »');
    if(!SANS.includes(id))check(MOT[main][l].test(t),tag+' : '+id+' ne parle pas de la bonne commande « '+t+' »')}
   await ctx.close()}}
 // cartes fermees (tutoriel et cour) : le texte tient dans sa carte, a gauche comme a droite, FR et EN, a toutes les tailles
 for(const lang of['fr','en'])for(const v of[[1280,720],[1920,1080],[1000,700],[915,412],[740,360],[640,360]]){const tag='cartes fermees '+v.join('x')+' '+lang,{ctx,pg}=await ouvre(tag,v,lang,{});
  const large=s=>pg.evaluate(async s=>{await document.fonts.ready;const L=[...document.querySelectorAll(s+' button')];return{n:L.filter(e=>e.matches('.off')).length,hors:L.filter(e=>{const c=e.getBoundingClientRect(),R=document.createRange();R.selectNodeContents(e);return[...R.getClientRects()].some(r=>r.width&&(r.left<c.left+1||r.right>c.right-1||r.top<c.top+2||r.bottom>c.bottom-2))}).map(e=>e.textContent)}},s);
  let o=await large('#htuto .tu-li');check(o.n===6&&!o.hors.length,tag+' : '+JSON.stringify(o));
  await pg.click('.tu-go');await pg.waitForTimeout(150);await pg.evaluate(()=>document.querySelector('#hcour').classList.add('co-ouv'));
  o=await large('#hcour .co-g');check(o.n&&!o.hors.length,tag+' cour : '+JSON.stringify(o));await ctx.close()}
 // chaque scene une fois, dans l'ecran, sans debordement
 for(const [v,lang] of [[[1280,720],'fr'],[[915,412],'en'],[[740,360],'fr'],[[740,360],'en']]){const tag=v.join('x')+' '+lang,{ctx,pg}=await ouvre(tag,v,lang,FIN(v[0]===915?1:6));await pg.waitForTimeout(500);
  for(const id of await pg.evaluate(()=>[...document.querySelectorAll('.tu-li button')].map(x=>x.dataset.id))){await pg.click('.tu-li [data-id='+id+']');await pg.waitForTimeout(120);
   const o=await pg.evaluate(()=>{const r=document.querySelector('#htuto .hsbox').getBoundingClientRect(),f=document.querySelector('.tu-li').getBoundingClientRect();return{in:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&f.bottom<=r.bottom,
    axe:Math.abs((r.left+r.right)/2-innerWidth/2),larges:[...document.querySelectorAll('.tu-li button,.tu-tx')].filter(e=>e.scrollWidth>e.clientWidth+1).length}});
   check(o.in&&o.axe<=1&&!o.larges,tag+' '+id+' : '+JSON.stringify(o))}
  await ctx.close()}
 console.log('errs',errs);await b.close();server.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
