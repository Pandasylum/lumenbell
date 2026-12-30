// Braises d'accueil du Hub (site/src/js/09-hub-braises.js ; planche docs/planches/hub-braises-tour-i.html). Usage : node hub-braises.js (python3 build/build_site.py avant). Sortie attendue : errs []
// Temps simulé : la boucle est figée, la scène avance par pas. 1. sauvegarde neuve : 4 étincelles, à chaque arrivée la plaque de la tour I (contour, mot, largeur selon le mot), finie en 3,1 s ; 2. un appui sur la plaque ouvre la carte de la tour I ;
// 3. tour I déjà ouverte : aucune plaque ; 4. tour III débloquée et jamais ouverte : petite gerbe sans plaque, courte ; ouverte : rien ; 5. téléphone et PC.
const path=require('path'),fs=require('fs'),launch=require('./launch');
const ROOT=path.resolve(__dirname,'..'),errs=[],ok=(c,m)=>{if(!c)errs.push(m)};
const change=(s,a,b)=>{if(s.split(a).length!==2)throw Error('repère du hub introuvable : '+a);return s.replace(a,()=>b)};
let S=fs.readFileSync(path.join(ROOT,'site/index.html'),'utf8');
S=change(S,'LB.hubStart=start;','LB.hubStart=start;window.__h={vfx,open,carte:()=>card,T:()=>T,adv(d){T+=d;HB.draw()},BR:()=>{const b=BRAISES.on();return b&&{n:b.n,box:b.box,petit:!!b.petit,at:b.at,mot:b.label,slots:b.slots&&b.slots.length,vol:b.petit&&b.petit.length}},count:()=>VFX_T.spark.count};');
S=change(S,'function frame(now){const dt=','function frame(now){if(window.__fige)return;const dt=');
const srv=require('http').createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/e.html'){r.writeHead(200,{'content-type':'text/html; charset=utf-8'});return r.end(S)}const f=path.join(ROOT,'site',u);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200);r.end(fs.readFileSync(f))});
const FINI=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['lb-ch'+(i+1)+'-end','1']));
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const B='http://127.0.0.1:'+srv.address().port+'/e.html',b=await launch();
  const ouvre=async(tag,keys,lit,vp)=>{const ctx=await b.newContext({viewport:vp||{width:915,height:412},locale:'fr-FR'});
    await ctx.addInitScript(o=>{if(!localStorage.getItem('__i')){localStorage.setItem('lb-lang','fr');localStorage.setItem('__i','1');for(const a in o)localStorage.setItem(a,o[a])}},{...keys,'lb-hub-lit':JSON.stringify(lit)});
    const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+' : '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(tag+' : '+m.text())});
    await pg.goto(B);await pg.click('#gateBtn');await pg.waitForTimeout(1200);await pg.evaluate(()=>{window.__fige=true});return{pg,ctx}};
  // avance jusqu'à une arrivée d'étincelle (au plus 12 s simulées) ; renvoie l'état des braises
  const attend=(pg,max=12)=>pg.evaluate(m=>{for(let i=0;i<m/.04;i++){__h.adv(.04);const b=__h.BR();if(b)return b}return null},max);
  const dure=pg=>pg.evaluate(()=>{const t0=__h.T();let n=0;while(__h.BR()&&n++<400)__h.adv(.04);return +(__h.T()-t0).toFixed(2)});
  for(const [tag,vp] of [['tel',{width:915,height:412}],['pc',{width:1280,height:720}]]){
    // 1. neuve : quatre arrivées, quatre plaques, ni plus ni moins
    {const {pg,ctx}=await ouvre(tag+' neuve',{},[],vp);ok(await pg.evaluate(()=>__h.count())===4,tag+' : quatre étincelles');let nb=0;
      for(let i=0;i<6;i++){const e=await attend(pg,9);if(!e)break;nb++;
        ok(e.n===1&&!e.petit&&e.mot==='Entrer'&&e.slots>35&&e.slots<110&&e.box[2]>=95&&e.box[2]<=125,tag+' : plaque '+JSON.stringify(e));
        const d=await dure(pg);ok(d>2.5&&d<3.4,tag+' : durée de la plaque '+d)}
      ok(nb===4,tag+' : '+nb+' arrivées au lieu de 4');
      // 2. un appui sur la plaque ouvre la tour I
      await ctx.close()}
    {const {pg,ctx}=await ouvre(tag+' appui',{},[],vp);const e=await attend(pg);await pg.evaluate(()=>__h.adv(1.2));
      const x=e.box[0]+e.box[2]/2,y=e.box[1]+e.box[3]/2;await pg.mouse.click(x,y);await pg.waitForTimeout(100);
      ok(await pg.evaluate(()=>__h.carte())===1,tag+' : un appui sur la plaque n\'ouvre pas la tour I');ok(!(await pg.evaluate(()=>{__h.adv(.04);return __h.BR()})),tag+' : la plaque reste une fois la carte ouverte');await ctx.close()}
    // 3. tour I déjà ouverte
    {const {pg,ctx}=await ouvre(tag+' vue',{'lb-ch1-intro':'1'},[],vp);const e=await attend(pg,9);ok(!e,tag+' : plaque sur une tour déjà ouverte '+JSON.stringify(e));await ctx.close()}
    // 4. tour III : petite gerbe, sans plaque ni mot ; ouverte : rien
    {const {pg,ctx}=await ouvre(tag+' III',FINI(2),[1,2],vp);const e=await attend(pg,9);ok(e&&e.n===3&&e.petit&&!e.box&&!e.mot&&e.vol>=10,tag+' : gerbe '+JSON.stringify(e));const d=await dure(pg);ok(d>.6&&d<1.1,tag+' : durée de la gerbe '+d);await ctx.close()}
    {const {pg,ctx}=await ouvre(tag+' III vue',{...FINI(2),'lb-ch3-intro':'1'},[1,2],vp);ok(!(await attend(pg,9)),tag+' : gerbe sur une tour déjà ouverte');await ctx.close()}
  }
  await b.close();srv.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
