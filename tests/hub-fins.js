// Le hub après la fin du Chapitre VII (site/src/js/09-hub-fins.js ; décision docs/decisions/2026-12-28-hub-apres-la-fin.md). Usage : node hub-fins.js (python3 build/build_site.py avant). Sortie attendue : errs []
// La VII est fermée dans site/ : le test sert le hub du site, puis une copie où HUB_ESSAI vaut true, avec un crochet (window.__h). La boucle est figée, T est donné.
// 1. jeu public : rien de tout cela, ni dessin, ni réglage, ni image demandée.   2. chaque fin, trois tailles et mouvement réduit : l'image se peint sans erreur, et une image peinte par zones est la même que l'image entière (pas de couture).
// 3. une fin vue : son hub, pas de réglage ; deux : le réglage, ces deux-là seulement, il change le hub et se garde ; ancienne sauvegarde ; clé abîmée ; Chapitre VI sacrifié ; réinitialiser.
const path=require('path'),fs=require('fs'),launch=require('./launch');
const ROOT=path.resolve(__dirname,'..'),errs=[],ok=(c,m)=>{if(!c)errs.push(m)};
const change=(s,a,b)=>{if(s.split(a).length!==2)throw Error('repère du hub introuvable : '+a);return s.replace(a,()=>b)};
const PUB=change(fs.readFileSync(path.join(ROOT,'site/index.html'),'utf8'),'try{HB.draw()}catch(e){}',"try{HB.draw()}catch(e){console.error('dessin du hub : '+e.message)}");
let ESSAI=change(PUB,'const HUB_ESSAI=false;','const HUB_ESSAI=true;');
ESSAI=change(ESSAI,'LB.hubStart=start;','LB.hubStart=start;window.__h={FIN7,RV,reset,settings,etats:()=>shown,peint(t){T=t;HB.draw()}};');
ESSAI=change(ESSAI,'function frame(now){const dt=','function frame(now){if(window.__fige)return;const dt=');
const TYPE={'.html':'text/html; charset=utf-8','.webp':'image/webp'};
const srv=require('http').createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/site/essai.html'?'site/index.html':u);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'text/javascript'});r.end(u==='/site/essai.html'?ESSAI:u==='/site/index.html'?PUB:fs.readFileSync(f))});
const FINI={'lb-hub-sept':'1','lb-hub-lit':'[1,2,3,4,5,6,7]','lb-ch6-choix':'sceller'};for(let i=1;i<=7;i++)FINI['lb-ch'+i+'-end']='1';
const vues=(...L)=>({'lb-ch7-fins':JSON.stringify(L),'lb-ch7-fin':L[L.length-1],'lb-ch7-hub':L[L.length-1]});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const B='http://127.0.0.1:'+srv.address().port+'/site/',b=await launch();
  const ouvre=async(tag,keys,o={})=>{const ctx=await b.newContext({viewport:o.vp||{width:915,height:412},locale:'fr-FR',reducedMotion:o.doux?'reduce':'no-preference'}),vu=[];
    await ctx.addInitScript(k=>{for(const a in k)localStorage.setItem(a,k[a])},{...FINI,...keys});const pg=await ctx.newPage();
    pg.on('pageerror',e=>errs.push(tag+' : '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(tag+' : '+m.text())});pg.on('request',r=>vu.push(r.url()));
    await pg.goto(B+(o.page||'essai.html'));await pg.click('#gateBtn');await pg.waitForTimeout(500);return{pg,ctx,vu}};
  const etat=pg=>pg.evaluate(()=>{const r=document.querySelector('.hsrow[data-id="fin7"]');__h.settings(true);const o={v:__h.FIN7.v,hub:localStorage.getItem('lb-ch7-hub'),ligne:!!r&&!r.hidden,choix:r?[...r.querySelectorAll('.hsmenu button')].filter(x=>!x.hidden).map(x=>x.dataset.v).join():''};__h.settings(false);return o});

  // 1. jeu public
  {const {pg,ctx,vu}=await ouvre('public',vues('partager','briser'),{page:'index.html'});await pg.click('#setBtn');
    ok(await pg.evaluate(()=>!document.querySelector('[data-id="fin7"]')&&!/Premier|Réveiller/.test(document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g,''))),'public : le réglage se voit');ok(!vu.some(u=>/habitants/.test(u)),'public : image des habitants demandée');await ctx.close()}

  // 2. dessin
  for(const [nom,o] of [['téléphone',{}],['affiche',{vp:{width:1000,height:563}}],['debout',{vp:{width:412,height:800}}],['réduit',{doux:1}]]){const {pg,ctx,vu}=await ouvre(nom,vues('partager','briser','porter'),o);
    const r=await pg.evaluate(async([L,doux])=>{window.__fige=true;const cv=document.querySelector('#hub canvas'),pris=()=>cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,O=[];let avant=null;
      for(const f of L){__h.FIN7.prend(f);__h.peint(1040);if(f==='partager')await new Promise(k=>setTimeout(k,600));__h.peint(1040);__h.peint(1040);const a=pris();for(let i=0;i<6;i++)__h.peint(1040);const z=pris();let n=0,d=0;
        for(let i=0;i<a.length;i+=4){if(Math.abs(a[i]-z[i])+Math.abs(a[i+1]-z[i+1])+Math.abs(a[i+2]-z[i+2])>30)n++;if(avant&&Math.abs(a[i]-avant[i])>12)d++}O.push([f,__h.FIN7.v,+(n/a.length*400).toFixed(3),avant?+(d/a.length*400).toFixed(1):100]);avant=a}return O},[['partager','briser','porter'],o.doux]);
    console.log(nom,JSON.stringify(r));for(const [f,v,n,d] of r){ok(v===f,nom+' '+f+' : montre '+v);ok(n<.05,nom+' '+f+' : couture entre les zones, '+n+' % des points');ok(d>5,nom+' '+f+' : même image que la précédente, '+d+' %')}
    ok(vu.some(u=>/habitants\.webp$/.test(u)),nom+' : habitants pas demandés');await ctx.close()}

  // 3. ce qui est vu, ce qui se choisit
  const cas=async(tag,keys,att)=>{const {pg,ctx}=await ouvre(tag,keys),e=await etat(pg);for(const k in att)ok(e[k]===att[k],tag+' : '+k+' = '+e[k]+', attendu '+att[k]);return{pg,ctx}};
  for(const [t,k,a] of [['rien de vu',{'lb-ch7-end':'0'},{v:'',ligne:false}],['une fin',vues('porter'),{v:'porter',ligne:false}],['ancienne sauvegarde',{'lb-ch7-fin':'briser'},{v:'briser',ligne:false}],['clé abîmée',{'lb-ch7-fins':'{oups','lb-ch7-hub':'autre','lb-ch7-fin':'partager'},{v:'partager',ligne:false}],['fin pas vue',{...vues('briser'),'lb-ch7-hub':'porter'},{v:'briser'}]])await(await cas(t,k,a)).ctx.close();
  {const tag='deux fins',{pg,ctx}=await cas(tag,vues('porter','partager'),{v:'partager',ligne:true,choix:'partager,porter'});
    await pg.click('#setBtn');await pg.click('.hsrow[data-id="fin7"] .hschoix');await pg.click('.hsrow[data-id="fin7"] [data-v="porter"]');const e=await etat(pg);ok(e.v==='porter'&&e.hub==='porter',tag+' : le choix '+JSON.stringify(e));
    ok(await pg.evaluate(()=>[1,2,3,4,5,6].map(n=>__h.RV.L(n)).join())==='1,0.16,1,0.16,0.16,1',tag+' : tours gardées');
    const z=await pg.evaluate(()=>{__h.reset();return[__h.FIN7.v,localStorage.getItem('lb-ch7-fins'),localStorage.getItem('lb-ch7-hub')]});ok(z.join()===',,',tag+' : réinitialisation '+z);await ctx.close()}
  {const tag='VI sacrifié',{pg,ctx}=await cas(tag,{...vues('porter'),'lb-ch6-choix':'sacrifier'},{v:'porter'});ok(await pg.evaluate(()=>__h.RV.L(6))===.16,tag+' : la VI reste allumée');await ctx.close()}
  await b.close();srv.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
