// Demo gratuite (itch.io) : la construit (LB_DEMO=1, build/demo.py contrôle qu'aucun chapitre exclu n'y est), puis ouvre le hub et les deux chapitres,
// vérifie le zip (limites itch.io : 1000 fichiers, chemins de 240 caractères au plus, index.html à la racine), fait jouer les robots des tests : le Chapitre I en entier
// (3 phases) et le II (la Voix, l'Ancien, l'entrée coupée de la phase III) jusqu'à l'écran « Acheter le jeu », sans rien forcer ; puis ouvre Hub, C1, C2 en FR et EN, sur PC et sur téléphone.
// Usage : node tests/demo.js   (depuis la racine du dépôt ; écrit dans build/out/demo/, site/ n'est pas touché)
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),launch=require('./launch');
const R=path.resolve(__dirname,'..'),S=path.join(R,'build/out/demo/site'),errs=[];
execFileSync('python3',['build/build_site.py'],{cwd:R,env:{...process.env,LB_DEMO:'1',LB_DEMO_BOUTIQUE:'https://example.invalid/boutique'},stdio:'inherit'});
const zip=execFileSync('unzip',['-Z1',path.join(R,'build/out/demo/lumenbell-demo.zip')],{encoding:'utf8'}).split('\n').filter(Boolean);
if(zip.length>1000)errs.push('zip : '+zip.length+' fichiers');
if(zip.some(f=>f.length>240))errs.push('zip : chemin trop long');
if(!zip.includes('index.html'))errs.push('zip : pas d\'index.html à la racine');
if(zip.some(f=>/^ch[3-9]\//.test(f)||/nuit\.js|habitants/.test(f)))errs.push('zip : fichier d\'un chapitre exclu');
// l'écran de fin : une copie du chapitre II avec un crochet sur enterPhase (la page publiée n'en a pas)
{const t=fs.readFileSync(path.join(S,'ch2/index.html'),'utf8'),i=t.lastIndexOf('})();');
 if(i<0||!t.includes('function finDemo'))errs.push('ch2 : écran de fin absent');
 fs.writeFileSync(path.join(S,'ch2/test.html'),t.slice(0,i)+'window.__d={entre:()=>enterPhase(3,{first:true}),S:()=>S};\n'+t.slice(i))}
// le Chapitre I de la demo avec les crochets du bot (ceux de build/build_test.py, qui fabrique la copie de test du jeu complet)
execFileSync('python3',['build/build_test.py'],{cwd:R});
{const T=fs.readFileSync(path.join(R,'build/out/test.html'),'utf8'),hook=T.slice(T.indexOf('function adv(dt)'),T.lastIndexOf('</script>')).trimEnd()+'\n';
 const f=path.join(S,'ch1/index.html'),t=fs.readFileSync(f,'utf8'),tail='LB.loop.add(frame);\n})();';
 if(t.split(tail).length!==2)errs.push('ch1 : fin du script introuvable');
 fs.writeFileSync(path.join(S,'ch1/test.html'),t.replace(tail,()=>hook).replace("LB.cine.create({key:'intro',","LB.cine.create({key:'intro',testSeen:true,"))}
try{execFileSync('node',['tests/ch1-bot.js','2','--check'],{cwd:R,env:{...process.env,CH1_TEST:path.join(S,'ch1/test.html')},stdio:'inherit'})}catch(e){errs.push('robot du Chapitre I : échec')}
process.env.CH2_DIST=path.join(S,'ch2/index.html');
(async()=>{
 {const b=await launch(),bot=require('./ch2-bot'),{pg,errs:e2}=await bot.open(b);
  for(const [dk,sigma] of [['normal',.04],['hard',.03]]){
   await pg.reload();await pg.waitForTimeout(300);
   const r=await bot.run(pg,{dk,sigma,seed:1000}),fin=await pg.evaluate(()=>!!window.__fin);
   if(!fin||r.hits>2)errs.push(`robot du Chapitre II (${dk}) : ${r.res}, ${r.hits} coups, écran de fin ${fin?'atteint':'absent'}`);
   console.log('robot C2',dk,r.res,'coups reçus',r.hits,'écran de fin',fin)}
  errs.push(...e2);await b.close()}
 const b=await launch();
 for(const [lang,nom,vp,mob] of [['fr','pc',{width:1280,height:720},false],['en','tel',{width:844,height:390},true]]){
  const ctx=await b.newContext({viewport:vp,isMobile:mob,hasTouch:mob}),p=await ctx.newPage(),tag=`${nom} ${lang} : `;
  p.on('pageerror',e=>errs.push(tag+e.message));
  const ext=[];p.on('request',r=>{const u=r.url();if(!/^(file|data|blob):/.test(u))ext.push(u)});
  await p.goto('file://'+S+'/index.html');await p.waitForTimeout(1200);
  await p.getByText(lang==='fr'?'Français':'English',{exact:true}).first().click();await p.waitForTimeout(2500);
  await p.evaluate(l=>{const b=[...document.querySelectorAll('button')].find(e=>e.offsetParent&&(e.innerText.trim()||e.getAttribute('aria-label')||'').trim()===l);if(b)b.click()},lang==='fr'?'Le Veilleur':'The Watcher, a man');await p.waitForTimeout(3500);
  const hub=await p.evaluate(()=>document.body.innerText);
  if(!/(Tutoriel|Tutorial)/.test(hub))errs.push(tag+'hub : bouton du Tutoriel absent');
  {const m=await p.evaluate(()=>{const b=document.getElementById('buyBtn'),t=document.getElementById('demoTag');return{b:b&&b.offsetParent?b.innerText.trim():'',t:t?t.innerText.trim():''}});   // le Hub de la demo : la mention et le bouton d'achat
   if(!(lang==='fr'?/^acheter le jeu$/i:/^buy the game$/i).test(m.b))errs.push(tag+'hub : bouton Acheter absent ('+m.b+')');
   if(!(lang==='fr'?/^démo$/i:/^demo$/i).test(m.t))errs.push(tag+'hub : mention Démo absente ('+m.t+')');
   await p.evaluate(()=>{window.__ouvre=[];window.open=(...a)=>{window.__ouvre.push(a);return null}});await p.click('#buyBtn');   // le lien : espionné, aucune page ne s'ouvre
   const o=await p.evaluate(()=>window.__ouvre[0]||null);
   if(!o||!/example\.invalid\/boutique/.test(o[0])||o[2]!=='noopener')errs.push(tag+'hub : le bouton Acheter n\'ouvre pas la boutique ('+JSON.stringify(o)+')')}
  const carte=()=>p.evaluate(()=>!!document.getElementById('lbCarte'));
  await p.waitForTimeout(6000);   /* la carte s'ouvre seule a la 1re arrivee : on la laisse, puis on la ferme et on la rouvre au bouton */
  if(await carte()){await p.keyboard.press('Escape');await p.waitForTimeout(1500)}
  if(await carte())errs.push(tag+'carte : ne se ferme pas');
  await p.click('#mapBtn');await p.waitForTimeout(6000);
  if(!(await carte()))errs.push(tag+'carte : le bouton Carte ne l\'ouvre pas');
  if(process.env.DEMO_SHOTS)await p.screenshot({path:process.env.DEMO_SHOTS+'/demo-carte-'+tag.replace(/\W/g,'')+'.png'});
  await p.keyboard.press('Escape');await p.waitForTimeout(2500);
  await p.click('#setBtn');await p.waitForTimeout(1200);
  if(!/(Crédits|Credits)/.test(await p.evaluate(()=>document.body.innerText)))errs.push(tag+'réglages : bouton Crédits absent');
  const tout=await p.evaluate(()=>document.documentElement.outerHTML);
  if(/Umbryn|Great White|Grand Blanc|seven towers/i.test(tout))errs.push(tag+'hub : un secret est dans la page');
  await p.goto('file://'+S+'/ch1/index.html');await p.waitForTimeout(2500);
  if(!/(Ember Bridge)/.test(await p.evaluate(()=>document.body.innerText)))errs.push(tag+'C1 : menu absent');
  await p.goto('file://'+S+'/ch2/test.html');await p.waitForTimeout(3000);
  await p.getByText('Normal',{exact:true}).first().click();await p.waitForTimeout(1200);
  for(let i=0;i<30;i++){if(await p.evaluate(()=>window.__d.S().mode)==='play')break;await p.keyboard.press('Space');await p.waitForTimeout(600)}
  await p.evaluate(()=>window.__d.entre());   // l'entrée de la phase III : 6,6 s dans le noir, puis l'écran d'achat (la cinématique se regarde en entier la première fois)
  let m='';for(let i=0;i<40;i++){await p.waitForTimeout(500);m=await p.evaluate(()=>window.__d.S().mode);if(m==='card')break}
  await p.waitForTimeout(1500);
  const fin=await p.evaluate(()=>document.body.innerText);
  if(!(lang==='fr'?/Acheter le jeu[\s\S]*Revenir aux tours/:/Buy the game[\s\S]*Back to the towers/).test(fin))errs.push(tag+'écran de fin absent : '+fin.slice(0,120).replace(/\n/g,' '));
  if(ext.length)errs.push(tag+'requête externe : '+ext[0]);
  await ctx.close();
 }
 await b.close();
 for(const f of ['ch1/test.html','ch2/test.html'])fs.rmSync(path.join(S,f),{force:true});
 console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0);
})().catch(e=>{console.log(e);process.exit(1)});
