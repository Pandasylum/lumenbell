// Carte des Flèches (site/src/js/08-carte.js), sur site/ : elle s'ouvre seule au Hub à la toute première arrivée (tour I) puis quand une tour vient de s'ouvrir, une fois par tour ; la fête de la tour (lb-hub-lit)
// attend qu'elle se retire ; un appui passe ; quittée en route, elle se rejoue ; ancienne sauvegarde : rien en retard ; jamais avant une intro. Bouton « Carte » : ouverte et refermée par la flèche, Échap et le retour.
// Secrets : site/carte.js ne porte que l'image validée (empreinte) et les six zones, avec la liste exacte des noms (la tour du centre est prêtée par le Hub, une fois montrée). Usage : node tests/carte.js. Sortie attendue : errs []
const path=require('path'),fs=require('fs'),crypto=require('crypto');const {chromium}=require('playwright');
const SITE=path.resolve(__dirname,'..','site'),url=r=>'file://'+path.join(SITE,r);
const errs=[],veut=(ok,quoi)=>{if(!ok)errs.push(quoi)};
/* ---------- secrets ---------- */
const FOND='f009b95116154b17f87fb9b75d56dd4cad3836d4b0b0a27b06547747af21bdc2';   // image validée (soie peinte, Kevin, 28 déc., « Ça rend bien ») : la changer demande son accord
const NOMS='Marvorin,Aelwid,Deffro,Kroazen,Golau,Gevail,Distaw,Lanv,Cuan,Argoll,Karow,Suantry,Uminn,Hrim,Fonn,Folsk,Trygd,Auden,Naust,Skarth,Vaka,Reyk';
{const w={};new Function('window',fs.readFileSync(path.join(SITE,'carte.js'),'utf8'))(w);const C=w.LB_CARTE;
 veut(Object.keys(C).join()==='fond,brume,data','carte.js : clés');
 veut(crypto.createHash('sha256').update(Buffer.from(C.fond.split(',')[1],'base64')).digest('hex')===FOND,'carte.js : image différente de la validée');
 veut(Object.keys(C.brume).join()==='1,2,3,4,5,6'&&Object.keys(C.data.legs).join()==='1,2,3,4,5,6','carte.js : pas six zones');
 veut(C.data.noms.map(n=>[].concat(n[1])[0].replace('Flèche ','')).join()===NOMS,'carte.js : liste des noms');}
(async()=>{
 const br=await chromium.launch({args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
 const page=async save=>{const ctx=await br.newContext({viewport:{width:873,height:393},hasTouch:true,isMobile:true}),p=await ctx.newPage();p.on('pageerror',e=>errs.push('pageerror '+String(e).slice(0,160)));
  await p.addInitScript(s=>{if(sessionStorage.x)return;sessionStorage.x=1;localStorage.setItem('lb-lang','fr');for(const k in s)localStorage.setItem(k,s[k])},save||{});return p};
 const etat=p=>p.evaluate(()=>({carte:!!document.getElementById('lbCarte'),lit:localStorage.getItem('lb-hub-lit'),vue:localStorage.getItem('lb-ch1-carte'),du:[1,2].map(n=>localStorage.getItem('lb-ch'+n+'-carte-du')||'').join()}));
 const prete=p=>p.waitForFunction(()=>{const c=document.querySelector('#lbCarte canvas');return c&&c.width>300},null,{timeout:20000});
 const arrive=async p=>{await p.waitForSelector('html.lb-ready #gateBtn',{state:'visible'});await p.click('#gateBtn')};
 const hub=async save=>{const p=await page(save);await p.goto(url('index.html'));await arrive(p);return p};
 {const p=await hub();await prete(p);   // toute première arrivée
  await p.reload();await arrive(p);await prete(p);veut((await etat(p)).carte,'tour I : quittée en route, elle se rejoue');
  await p.locator('#lbCarte').tap();await p.waitForTimeout(900);let e=await etat(p);veut(!e.carte&&e.vue==='1','tour I : un appui passe '+JSON.stringify(e));
  await p.reload();await arrive(p);await p.waitForTimeout(2500);veut(!(await etat(p)).carte,'tour I : une seule fois');await p.context().close()}
 for(const save of [{'eb-intro':'1'},{'lb-ch1-intro':'1'},{'lb-ch1-end':'1','lb-hub-lit':'[1]'}]){const p=await hub(save);await p.waitForTimeout(2500);veut(!(await etat(p)).carte,'ancienne sauvegarde sans carte '+JSON.stringify(save));await p.context().close()}
 {const p=await hub({'lb-ch1-intro':'1','lb-ch1-end':'1'});await prete(p);let e=await etat(p);veut(e.du.endsWith(',1')&&!(e.lit||'').includes('1'),'tour II : la carte avant la fête '+JSON.stringify(e));
  await p.keyboard.press('Escape');await p.waitForTimeout(900);e=await etat(p);veut(!e.carte&&e.lit==='[1]'&&e.du.endsWith(',0'),'tour II : puis la fête '+JSON.stringify(e));await p.context().close()}
 {const p=await page();await p.goto(url('ch1/index.html'));await p.waitForTimeout(800);await p.locator('button:has-text("À la loyale")').first().tap();await p.waitForTimeout(700);await p.locator('button:has-text("Phase I"):visible').first().tap();await p.waitForTimeout(900);
  veut(await p.evaluate(()=>!document.getElementById('lbCarte')&&!document.getElementById('cine').hidden),'ch1 : intro directe, pas de carte');await p.context().close()}
 {const p=await hub({'lb-ch1-intro':'1'});await p.waitForTimeout(1500);
  const ouverte=()=>p.evaluate(()=>!!document.getElementById('lbCarte'));
  await p.locator('#mapBtn').tap();await prete(p);await p.keyboard.press('Escape');await p.waitForTimeout(400);veut(!(await ouverte()),'bouton : Échap referme');
  await p.locator('#mapBtn').tap();await prete(p);await p.goBack();await p.waitForTimeout(400);veut(!(await ouverte())&&p.url().endsWith('index.html'),'bouton : retour referme et reste au Hub');
  await p.locator('#mapBtn').tap();await prete(p);await p.locator('#lbCarte button').tap();await p.waitForTimeout(400);veut(!(await ouverte()),'bouton : la flèche referme');
  await p.context().close()}
 await br.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
